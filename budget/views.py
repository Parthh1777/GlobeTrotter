from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import BudgetItem, ExpenseSplit
from .serializers import BudgetItemSerializer, ExpenseSplitSerializer


class BudgetItemViewSet(viewsets.ModelViewSet):
    serializer_class = BudgetItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = BudgetItem.objects.filter(trip__owner=self.request.user)
        trip_id = self.request.query_params.get("trip")
        if trip_id:
            qs = qs.filter(trip_id=trip_id)
        return qs


class ExpenseSplitViewSet(viewsets.ModelViewSet):
    serializer_class = ExpenseSplitSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = ExpenseSplit.objects.filter(trip__owner=self.request.user)
        trip_id = self.request.query_params.get("trip")
        if trip_id:
            qs = qs.filter(trip_id=trip_id)
        return qs
