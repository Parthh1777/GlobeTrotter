from rest_framework.routers import DefaultRouter

from .views import StopViewSet, TripViewSet

router = DefaultRouter()
router.register("trips", TripViewSet, basename="trip")
router.register("stops", StopViewSet, basename="stop")

urlpatterns = router.urls
