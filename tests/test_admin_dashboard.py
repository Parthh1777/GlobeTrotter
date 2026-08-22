from django.test import TestCase, Client
from django.contrib.auth import get_user_model
from django.urls import reverse

User = get_user_model()

class AdminDashboardTests(TestCase):
    def setUp(self):
        self.regular_user = User.objects.create_user(username="regular", password="password123")
        self.admin_user = User.objects.create_superuser(username="adminuser", password="password123", email="admin@example.com")
        self.client = Client()

    def test_regular_user_access_denied(self):
        self.client.login(username="regular", password="password123")
        response = self.client.get(reverse('dashboard_admin:analytics'))
        self.assertEqual(response.status_code, 302)
        self.assertRedirects(response, reverse('accounts:profile'))

    def test_admin_user_analytics_and_toggle(self):
        self.client.login(username="adminuser", password="password123")
        response = self.client.get(reverse('dashboard_admin:analytics'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Admin Analytics")

        toggle_resp = self.client.post(reverse('dashboard_admin:toggle_user_status', args=[self.regular_user.id]))
        self.assertEqual(toggle_resp.status_code, 302)
        self.regular_user.refresh_from_db()
        self.assertFalse(self.regular_user.is_active)
