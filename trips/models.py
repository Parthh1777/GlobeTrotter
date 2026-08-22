from django.conf import settings
from django.db import models
import uuid

class Trip(models.Model):
    STATUS_CHOICES = [
        ("planning", "planning"),
        ("upcoming", "upcoming"),
        ("past", "past"),
    ]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="trips")
    name = models.CharField(max_length=200)
    title = models.CharField(max_length=200, blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    description = models.TextField(blank=True)
    cover_photo = models.ImageField(upload_to="trips/", blank=True, null=True)
    cover = models.URLField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="planning")
    uuid = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name or self.title or f"Trip #{self.id}"

class Stop(models.Model):
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE, related_name="stops")
    city_name = models.CharField(max_length=150)
    city = models.CharField(max_length=120, blank=True)
    country = models.CharField(max_length=120, blank=True)
    blurb = models.TextField(blank=True)
    arrival_date = models.DateField(null=True, blank=True)
    departure_date = models.DateField(null=True, blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    budget = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    image = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'arrival_date']

    def __str__(self):
        return f"{self.city_name or self.city} ({self.trip.name})"
