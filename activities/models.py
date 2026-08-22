from django.db import models

from trips.models import Stop


class Activity(models.Model):
    stop = models.ForeignKey(Stop, on_delete=models.CASCADE, related_name="activities")
    name = models.CharField(max_length=200)
    cost = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name
