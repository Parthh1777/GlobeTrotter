/**
 * GlobeTrotter AI Suggestions Helper
 * API Endpoints:
 * 1. POST /ai/api/suggest-activities/
 *    Request JSON: { "city": "Tokyo", "interests": "food, culture", "budget_level": "moderate" }
 *    Response JSON: { "status": "success", "city": "Tokyo", "suggestions": [ { "name": "...", "category": "...", "estimated_cost_usd": 25.0, "duration_hours": 2.5, "description": "..." } ] }
 * 
 * 2. POST /ai/api/estimate-budget/
 *    Request JSON: { "destination": "Rome", "duration_days": 7, "travel_style": "moderate" }
 *    Response JSON: { "status": "success", "budget": { "destination": "Rome", "total_estimated_usd": 840.0, "daily_average_usd": 120.0, "breakdown": { "accommodation": 336.0, "food_and_dining": 210.0, "activities_and_tours": 168.0, "local_transport": 126.0 } } }
 */

async function fetchActivitySuggestions(city, interests = "general", budgetLevel = "moderate") {
    try {
        const response = await fetch('/ai/api/suggest-activities/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ city, interests, budget_level: budgetLevel })
        });
        return await response.json();
    } catch (error) {
        console.error("AI activity suggestions error:", error);
        return null;
    }
}

async function fetchBudgetEstimate(destination, durationDays = 5, travelStyle = "moderate") {
    try {
        const response = await fetch('/ai/api/estimate-budget/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ destination, duration_days: durationDays, travel_style: travelStyle })
        });
        return await response.json();
    } catch (error) {
        console.error("AI budget estimation error:", error);
        return null;
    }
}
