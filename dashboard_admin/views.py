from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import get_user_model
from django.db.models import Count, Q, Sum
from django.contrib import messages
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from .decorators import admin_required
from trips.models import Trip, Stop
from community.models import Post, Comment
from budget.models import BudgetItem

User = get_user_model()

class InsightsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_trips = Trip.objects.filter(user=request.user) if hasattr(Trip, 'user') else Trip.objects.all()
        total_budget = (
            BudgetItem.objects.aggregate(total=Sum("amount"))["total"] or 0
        )
        return Response(
            {
                "trips": user_trips.count(),
                "stops": Stop.objects.count(),
                "total_budget": total_budget,
            }
        )

@admin_required
def analytics(request):
    total_users = User.objects.count()
    total_trips = Trip.objects.count()
    total_posts = Post.objects.count()
    total_comments = Comment.objects.count()

    top_cities = Stop.objects.values('city_name').annotate(stop_count=Count('id')).order_by('-stop_count')[:5]
    recent_users = User.objects.order_by('-date_joined')[:5]

    context = {
        'total_users': total_users,
        'total_trips': total_trips,
        'total_posts': total_posts,
        'total_comments': total_comments,
        'top_cities': top_cities,
        'recent_users': recent_users,
        'chart_labels': [c['city_name'] for c in top_cities] or ['Paris', 'Tokyo', 'New York', 'London', 'Rome'],
        'chart_data': [c['stop_count'] for c in top_cities] or [12, 19, 8, 15, 10],
    }

    return render(request, 'dashboard_admin/analytics.html', context)

@admin_required
def user_management(request):
    query = request.GET.get('q', '')
    users = User.objects.all().order_by('-date_joined')

    if query:
        users = users.filter(
            Q(username__icontains=query) |
            Q(email__icontains=query) |
            Q(first_name__icontains=query) |
            Q(last_name__icontains=query)
        )

    context = {
        'users': users,
        'query': query,
    }

    if request.headers.get('HX-Request'):
        return render(request, 'dashboard_admin/partials/user_table.html', context)

    return render(request, 'dashboard_admin/user_management.html', context)

@admin_required
def toggle_user_status(request, user_id):
    user_to_toggle = get_object_or_404(User, id=user_id)
    if user_to_toggle != request.user:
        user_to_toggle.is_active = not user_to_toggle.is_active
        user_to_toggle.save()
        messages.success(request, f"Updated status for {user_to_toggle.username}.")
    else:
        messages.warning(request, "You cannot deactivate your own account.")

    if request.headers.get('HX-Request'):
        return render(request, 'dashboard_admin/partials/user_row.html', {'target_user': user_to_toggle})

    return redirect('dashboard_admin:user_management')
