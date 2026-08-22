import logging
from django.conf import settings
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout, get_user_model
from django.contrib.auth.decorators import login_required
from django.db.models import Q
from django.shortcuts import redirect, render
from django.urls import NoReverseMatch
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt

from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .forms import LoginForm, ProfileForm, SignupForm
from .models import Profile
from .serializers import ProfileSerializer, RegisterSerializer, UserSerializer

logger = logging.getLogger(__name__)
User = get_user_model()

# REST API Views
@method_decorator(csrf_exempt, name='dispatch')
class RegisterView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []  # No auth needed for registration

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {"token": token.key, "user": UserSerializer(user).data},
            status=status.HTTP_201_CREATED,
        )

@method_decorator(csrf_exempt, name='dispatch')
class ApiLoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []  # No auth needed for login

    def post(self, request):
        identifier = (request.data.get("username") or request.data.get("email") or "").strip()
        password = request.data.get("password") or ""
        
        # Look up user by username OR email (case-insensitive)
        match = User.objects.filter(Q(username__iexact=identifier) | Q(email__iexact=identifier)).first()
        username = match.username if match else identifier
        
        user = authenticate(username=username, password=password)
        if not user:
            return Response(
                {"detail": "Invalid credentials. Please check your username/email and password."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "user": UserSerializer(user).data})

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

    def patch(self, request):
        profile, _ = Profile.objects.get_or_create(user=request.user)
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(UserSerializer(request.user).data)

class ApiLogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# HTML Views
def _get_supabase():
    try:
        from .supabase_client import get_supabase
        return get_supabase()
    except Exception as exc:
        logger.warning("Supabase client unavailable: %s", exc)
        return None

def _redirect_authenticated(request):
    try:
        return redirect('dashboard')
    except NoReverseMatch:
        return redirect('accounts:profile')

def signup_view(request):
    if request.user.is_authenticated:
        return _redirect_authenticated(request)

    if request.method == 'POST':
        form = SignupForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            password = form.cleaned_data['password1']

            sb = _get_supabase()
            if sb:
                try:
                    sb.auth.sign_up({'email': email, 'password': password})
                except Exception as exc:
                    logger.warning("Supabase sign_up failed for %s: %s", email, exc)

            user = form.save()
            login(request, user)
            messages.success(request, f'Welcome to GlobeTrotter, {user.username}! 🌍')
            return _redirect_authenticated(request)
        else:
            messages.error(request, 'Please correct the errors below.')
    else:
        form = SignupForm()

    return render(request, 'accounts/signup.html', {'form': form})

def login_view(request):
    if request.user.is_authenticated:
        return _redirect_authenticated(request)

    if request.method == 'POST':
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')

            user = authenticate(request, username=username, password=password)
            if user is not None:
                sb = _get_supabase()
                if sb and user.email:
                    try:
                        resp = sb.auth.sign_in_with_password(
                            {'email': user.email, 'password': password}
                        )
                        if resp.session:
                            request.session['supabase_access_token'] = resp.session.access_token
                            request.session['supabase_refresh_token'] = resp.session.refresh_token
                    except Exception as exc:
                        logger.warning("Supabase sign_in failed for %s: %s", user.email, exc)

                login(request, user)
                messages.success(request, f'Welcome back, {user.username}! ✈️')
                next_url = request.GET.get('next')
                if next_url:
                    return redirect(next_url)
                return _redirect_authenticated(request)
            else:
                messages.error(request, 'Invalid username or password.')
        else:
            messages.error(request, 'Invalid username or password.')
    else:
        form = LoginForm(request)

    return render(request, 'accounts/login.html', {'form': form})

def logout_view(request):
    sb = _get_supabase()
    if sb:
        access_token = request.session.get('supabase_access_token')
        if access_token:
            try:
                sb.auth.sign_out()
            except Exception as exc:
                logger.warning("Supabase sign_out failed: %s", exc)

    logout(request)
    messages.info(request, 'You have been logged out. Safe travels! 👋')
    return redirect('accounts:login')

@login_required
def profile_view(request):
    profile, _ = Profile.objects.get_or_create(user=request.user)
    if request.method == 'POST':
        form = ProfileForm(request.POST, request.FILES, instance=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, 'Profile updated successfully.')
            return redirect('accounts:profile')
        else:
            messages.error(request, 'Please correct the errors below.')
    else:
        form = ProfileForm(instance=request.user)

    return render(request, 'accounts/profile.html', {'form': form, 'profile': profile})

@login_required
def profile_edit(request):
    return redirect('accounts:profile')
