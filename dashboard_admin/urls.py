from django.urls import path
from . import views

app_name = 'dashboard_admin'

urlpatterns = [
    path('insights/', views.InsightsView.as_view(), name='api-insights'),
    path('analytics/', views.analytics, name='analytics'),
    path('users/', views.user_management, name='user_management'),
    path('users/<int:user_id>/toggle/', views.toggle_user_status, name='toggle_user_status'),
]
