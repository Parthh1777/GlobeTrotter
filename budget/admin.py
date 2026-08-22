from django.contrib import admin

from .models import BudgetItem, ExpenseSplit

admin.site.register(BudgetItem)
admin.site.register(ExpenseSplit)
