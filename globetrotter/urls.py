from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/", include("trips.urls")),
    path("api/", include("activities.urls")),
    path("api/", include("budget.urls")),
    path("api/", include("dashboard_admin.urls")),
]
