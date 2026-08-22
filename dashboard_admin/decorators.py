from django.shortcuts import redirect
from django.contrib import messages
from functools import wraps

def admin_required(view_func):
    @wraps(view_func)
    def _wrapped_view(request, *args, **kwargs):
        if not request.user.is_authenticated:
            return redirect('accounts:login')
        is_admin_user = request.user.is_staff or request.user.is_superuser or (
            hasattr(request.user, 'profile') and request.user.profile.is_admin
        )
        if not is_admin_user:
            messages.error(request, 'Access denied: Admin privileges required.')
            return redirect('accounts:profile')
        return view_func(request, *args, **kwargs)
    return _wrapped_view
