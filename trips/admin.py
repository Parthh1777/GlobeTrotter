from django.contrib import admin

from .models import Stop, Trip


class StopInline(admin.TabularInline):
    model = Stop
    extra = 0


@admin.register(Trip)
class TripAdmin(admin.ModelAdmin):
    list_display = ["title", "owner", "status", "created_at"]
    list_filter = ["status"]
    inlines = [StopInline]


admin.site.register(Stop)
