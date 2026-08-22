from django.db import models

from trips.models import Trip


class BudgetItem(models.Model):
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE, related_name="budget_items")
    category = models.CharField(max_length=120)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    color = models.CharField(max_length=20, blank=True)

    def __str__(self):
        return f"{self.category}: {self.amount}"


class ExpenseSplit(models.Model):
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE, related_name="splits")
    label = models.CharField(max_length=200)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    participants = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.label}: {self.amount}"

    @property
    def per_person(self):
        count = len(self.participants) or 1
        return round(float(self.amount) / count, 2)
