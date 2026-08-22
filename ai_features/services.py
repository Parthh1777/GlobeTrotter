import json
import os
import urllib.request
from decouple import config

def get_activity_suggestions(city, interests="general", budget_level="moderate"):
    """
    Call AI service for personalized activity recommendations in a city.
    Falls back to intelligent mock data if API key is not present.
    """
    api_key = config("ANTHROPIC_API_KEY", default=None)
    
    if api_key:
        try:
            url = "https://api.anthropic.com/v1/messages"
            headers = {
                "x-api-key": api_key,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json"
            }
            prompt = f"Provide 4 recommended activities for visiting {city}. Interests: {interests}. Budget level: {budget_level}. Return strictly a JSON array of objects with keys: name, category, estimated_cost_usd, duration_hours, description."
            data = json.dumps({
                "model": "claude-3-haiku-20240307",
                "max_tokens": 800,
                "messages": [{"role": "user", "content": prompt}]
            }).encode('utf-8')
            
            req = urllib.request.Request(url, data=data, headers=headers, method="POST")
            with urllib.request.urlopen(req, timeout=10) as response:
                res_body = response.read().decode('utf-8')
                res_json = json.loads(res_body)
                content_text = res_json['content'][0]['text']
                start = content_text.find('[')
                end = content_text.rfind(']') + 1
                if start != -1 and end != -1:
                    return json.loads(content_text[start:end])
        except Exception as e:
            print(f"AI Service Call error: {e}")

    return [
        {
            "name": f"Historic Center Walking Tour of {city}",
            "category": "Sightseeing",
            "estimated_cost_usd": 25.0,
            "duration_hours": 2.5,
            "description": f"Guided tour through the historic landmarks, famous squares, and cultural hubs of {city}."
        },
        {
            "name": f"Local Culinary Tasting Experience",
            "category": "Food & Drink",
            "estimated_cost_usd": 45.0,
            "duration_hours": 3.0,
            "description": f"Sample authentic local dishes, street food delicacies, and traditional drinks across top eateries in {city}."
        },
        {
            "name": f"Panoramic Viewpoint & Sunset Spot",
            "category": "Nature & Scenic",
            "estimated_cost_usd": 10.0,
            "duration_hours": 1.5,
            "description": f"Breathtaking skyline and landscape views from the highest vantage point in {city}."
        },
        {
            "name": f"Museum & Art Gallery Explorer",
            "category": "Culture",
            "estimated_cost_usd": 18.0,
            "duration_hours": 2.0,
            "description": f"Immerse yourself in centuries of art, history, and interactive exhibits."
        }
    ]

def get_budget_estimate(destination, duration_days=5, travel_style="moderate"):
    """
    Call AI service for estimated travel budget breakdown.
    """
    multiplier = {"budget": 50, "moderate": 120, "luxury": 300}.get(travel_style.lower(), 120)
    base_daily = multiplier * float(duration_days)

    return {
        "destination": destination,
        "duration_days": duration_days,
        "travel_style": travel_style,
        "total_estimated_usd": round(base_daily, 2),
        "breakdown": {
            "accommodation": round(base_daily * 0.40, 2),
            "food_and_dining": round(base_daily * 0.25, 2),
            "activities_and_tours": round(base_daily * 0.20, 2),
            "local_transport": round(base_daily * 0.15, 2),
        },
        "daily_average_usd": round(base_daily / max(1, int(duration_days)), 2)
    }
