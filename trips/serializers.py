from rest_framework import serializers

from activities.models import Activity
from .models import Stop, Trip


class ActivityInlineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = ["id", "name", "cost", "order"]


class StopSerializer(serializers.ModelSerializer):
    activities = ActivityInlineSerializer(many=True, read_only=True)

    class Meta:
        model = Stop
        fields = [
            "id", "trip", "city", "country", "blurb", "date_range",
            "start_date", "end_date", "budget", "image", "order", "activities",
        ]
        read_only_fields = ["trip"]


class TripSerializer(serializers.ModelSerializer):
    stops = StopSerializer(many=True, read_only=True)
    stops_count = serializers.SerializerMethodField()

    class Meta:
        model = Trip
        fields = [
            "id", "title", "date_range", "start_date", "end_date",
            "cover", "status", "created_at", "stops", "stops_count",
        ]
        read_only_fields = ["created_at"]

    def get_stops_count(self, obj):
        return obj.stops.count()
