from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from django.views.generic import RedirectView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('accounts.urls')),
    path('api/', include('trips.urls')),
    path('api/', include('activities.urls')),
    path('api/', include('budget.urls')),
    path('community/', include(('community.urls', 'community'), namespace='community')),
    path('calendar/', include(('calendar_app.urls', 'calendar_app'), namespace='calendar_app')),
    path('admin-dashboard/', include(('dashboard_admin.urls', 'dashboard_admin'), namespace='dashboard_admin')),
    path('ai/', include(('ai_features.urls', 'ai_features'), namespace='ai_features')),
    path('', RedirectView.as_view(pattern_name='accounts:login'), name='home'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
