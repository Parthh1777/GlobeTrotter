from django.urls import path
from . import views

app_name = 'ai_features'

urlpatterns = [
    path('api/suggest-activities/', views.suggest_activities, name='suggest_activities'),
    path('api/estimate-budget/', views.estimate_budget, name='estimate_budget'),
]
