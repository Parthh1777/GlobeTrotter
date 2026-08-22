from django.test import TestCase, Client
from django.contrib.auth import get_user_model
from django.urls import reverse
from datetime import date
from trips.models import Trip, Stop

User = get_user_model()

class CalendarTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="explorer", password="password123")
        self.client = Client()
        self.trip = Trip.objects.create(
            user=self.user,
            name="Euro Summer",
            start_date=date(2026, 7, 1),
            end_date=date(2026, 7, 15)
        )
        self.stop = Stop.objects.create(
            trip=self.trip,
            city_name="Paris",
            arrival_date=date(2026, 7, 1),
            departure_date=date(2026, 7, 5)
        )

    def test_calendar_month_view(self):
        self.client.login(username="explorer", password="password123")
        response = self.client.get(reverse('calendar_app:month_view_date', args=[2026, 7]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "July 2026")
        self.assertContains(response, "Euro Summer")
        self.assertContains(response, "Paris")
