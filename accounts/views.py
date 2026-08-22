"""
accounts/views.py
Django auth views that mirror sign-up / sign-in / sign-out to Supabase Auth
in addition to managing the local Django session.
"""

import logging

from django.conf import settings
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render
from django.urls import NoReverseMatch

from .forms import LoginForm, ProfileForm, SignupForm
from .models import Profile

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _get_supabase():
    """Return the shared Supabase client, or None if not configured."""
    try:
        from .supabase_client import get_supabase
        return get_supabase()
    except Exception as exc:
        logger.warning("Supabase client unavailable: %s", exc)
        return None


def _redirect_authenticated(request):
    """Redirect an already-authenticated user to dashboard or profile."""
    try:
        return redirect('dashboard')
    except NoReverseMatch:
        return redirect('accounts:profile')


# ---------------------------------------------------------------------------
# Signup
# ---------------------------------------------------------------------------

def signup_view(request):
    if request.user.is_authenticated:
        return _redirect_authenticated(request)

    if request.method == 'POST':
        form = SignupForm(request.POST)
        if form.is_valid():
            email    = form.cleaned_data['email']
            password = form.cleaned_data['password1']

            # 1) Mirror registration to Supabase Auth
            sb = _get_supabase()
            if sb:
                try:
                    sb.auth.sign_up({'email': email, 'password': password})
                    logger.info("Supabase: signed up %s", email)
                except Exception as exc:
                    # Non-fatal: local account still created
                    logger.warning("Supabase sign_up failed for %s: %s", email, exc)

            # 2) Save user locally and start Django session
            user = form.save()
            login(request, user)
            messages.success(request, f'Welcome to GlobeTrotter, {user.username}! 🌍')
            return _redirect_authenticated(request)
        else:
            messages.error(request, 'Please correct the errors below.')
    else:
        form = SignupForm()

    return render(request, 'accounts/signup.html', {'form': form})


# ---------------------------------------------------------------------------
# Login
# ---------------------------------------------------------------------------

def login_view(request):
    if request.user.is_authenticated:
        return _redirect_authenticated(request)

    if request.method == 'POST':
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')

            # 1) Django authentication (local DB)
            user = authenticate(request, username=username, password=password)
            if user is not None:
                # 2) Mirror sign-in to Supabase Auth (using email)
                sb = _get_supabase()
                if sb and user.email:
                    try:
                        resp = sb.auth.sign_in_with_password(
                            {'email': user.email, 'password': password}
                        )
                        # Store Supabase access token in session for later use
                        if resp.session:
                            request.session['supabase_access_token'] = resp.session.access_token
                            request.session['supabase_refresh_token'] = resp.session.refresh_token
                        logger.info("Supabase: signed in %s", user.email)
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


# ---------------------------------------------------------------------------
# Logout
# ---------------------------------------------------------------------------

def logout_view(request):
    # 1) Mirror sign-out to Supabase
    sb = _get_supabase()
    if sb:
        access_token = request.session.get('supabase_access_token')
        if access_token:
            try:
                sb.auth.sign_out()
                logger.info("Supabase: signed out session token")
            except Exception as exc:
                logger.warning("Supabase sign_out failed: %s", exc)

    # 2) Clear Django session
    logout(request)
    messages.info(request, 'You have been logged out. Safe travels! 👋')
    return redirect('accounts:login')


# ---------------------------------------------------------------------------
# Profile
# ---------------------------------------------------------------------------

@login_required
def profile_view(request):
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

    return render(request, 'accounts/profile.html', {'form': form})


@login_required
def profile_edit(request):
    return redirect('accounts:profile')
