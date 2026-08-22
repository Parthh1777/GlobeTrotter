from rest_framework import serializers

from .models import BudgetItem, ExpenseSplit


class BudgetItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = BudgetItem
        fields = ["id", "trip", "category", "amount", "color"]


class ExpenseSplitSerializer(serializers.ModelSerializer):
    per_person = serializers.ReadOnlyField()

    class Meta:
        model = ExpenseSplit
        fields = ["id", "trip", "label", "amount", "participants", "per_person", "created_at"]
        read_only_fields = ["created_at"]
