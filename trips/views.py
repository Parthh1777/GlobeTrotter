from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Stop, Trip
from .serializers import StopSerializer, TripSerializer


class TripViewSet(viewsets.ModelViewSet):
    serializer_class = TripSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Trip.objects.filter(owner=self.request.user).prefetch_related(
            "stops__activities"
        )

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class StopViewSet(viewsets.ModelViewSet):
    serializer_class = StopSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Stop.objects.filter(trip__owner=self.request.user)
        trip_id = self.request.query_params.get("trip")
        if trip_id:
            qs = qs.filter(trip_id=trip_id)
        return qs.prefetch_related("activities")

    def perform_create(self, serializer):
        trip = serializer.validated_data.get("trip") or self._trip_from_request()
        serializer.save(trip=trip)

    def _trip_from_request(self):
        trip_id = self.request.data.get("trip")
        return Trip.objects.get(id=trip_id, owner=self.request.user)
