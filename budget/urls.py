from rest_framework.routers import DefaultRouter

from .views import BudgetItemViewSet, ExpenseSplitViewSet

router = DefaultRouter()
router.register("budget-items", BudgetItemViewSet, basename="budgetitem")
router.register("splits", ExpenseSplitViewSet, basename="expensesplit")

urlpatterns = router.urls
