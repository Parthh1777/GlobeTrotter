from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Activity
from .serializers import ActivitySerializer


class ActivityViewSet(viewsets.ModelViewSet):
    serializer_class = ActivitySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Activity.objects.filter(stop__trip__owner=self.request.user)
        stop_id = self.request.query_params.get("stop")
        if stop_id:
            qs = qs.filter(stop_id=stop_id)
        return qs
