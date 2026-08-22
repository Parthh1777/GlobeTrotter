from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
import json
from .services import get_activity_suggestions, get_budget_estimate

@csrf_exempt
@require_http_methods(["GET", "POST"])
def suggest_activities(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            city = data.get("city", "Paris")
            interests = data.get("interests", "general")
            budget_level = data.get("budget_level", "moderate")
        except json.JSONDecodeError:
            city = request.POST.get("city", "Paris")
            interests = request.POST.get("interests", "general")
            budget_level = request.POST.get("budget_level", "moderate")
    else:
        city = request.GET.get("city", "Paris")
        interests = request.GET.get("interests", "general")
        budget_level = request.GET.get("budget_level", "moderate")

    suggestions = get_activity_suggestions(city, interests, budget_level)
    return JsonResponse({
        "status": "success",
        "city": city,
        "suggestions": suggestions
    })

@csrf_exempt
@require_http_methods(["GET", "POST"])
def estimate_budget(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            destination = data.get("destination", "Tokyo")
            duration_days = int(data.get("duration_days", 5))
            travel_style = data.get("travel_style", "moderate")
        except (json.JSONDecodeError, ValueError):
            destination = request.POST.get("destination", "Tokyo")
            duration_days = int(request.POST.get("duration_days", 5))
            travel_style = request.POST.get("travel_style", "moderate")
    else:
        destination = request.GET.get("destination", "Tokyo")
        duration_days = int(request.GET.get("duration_days", 5))
        travel_style = request.GET.get("travel_style", "moderate")

    budget_info = get_budget_estimate(destination, duration_days, travel_style)
    return JsonResponse({
        "status": "success",
        "budget": budget_info
    })
