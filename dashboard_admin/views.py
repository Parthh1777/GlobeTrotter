from django.contrib.auth import get_user_model
from django.db.models import Count, Sum
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from budget.models import BudgetItem
from trips.models import Stop, Trip

User = get_user_model()


class InsightsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        trips = Trip.objects.filter(owner=request.user)
        total_budget = (
            BudgetItem.objects.filter(trip__owner=request.user).aggregate(
                total=Sum("amount")
            )["total"]
            or 0
        )
        by_status = list(
            trips.values("status").annotate(count=Count("id")).order_by()
        )
        return Response(
            {
                "trips": trips.count(),
                "stops": Stop.objects.filter(trip__owner=request.user).count(),
                "total_budget": total_budget,
                "by_status": by_status,
            }
        )
