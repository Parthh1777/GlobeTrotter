from django.urls import path
from . import views

app_name = 'accounts'

urlpatterns = [
    path('signup/', views.signup_view, name='signup'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('profile/', views.profile_view, name='profile'),
    path('profile/edit/', views.profile_edit, name='profile_edit'),
    path('register/', views.RegisterView.as_view(), name='api-register'),
    path('api-login/', views.ApiLoginView.as_view(), name='api-login'),
    path('api-logout/', views.ApiLogoutView.as_view(), name='api-logout'),
    path('me/', views.MeView.as_view(), name='api-me'),
]
