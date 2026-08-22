from django.test import TestCase, Client
from django.urls import reverse
import json

class AIFeaturesTests(TestCase):
    def setUp(self):
        self.client = Client()

    def test_suggest_activities_endpoint(self):
        response = self.client.get(reverse('ai_features:suggest_activities') + '?city=Tokyo')
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data['status'], 'success')
        self.assertEqual(data['city'], 'Tokyo')
        self.assertGreater(len(data['suggestions']), 0)

    def test_estimate_budget_endpoint(self):
        response = self.client.post(
            reverse('ai_features:estimate_budget'),
            data=json.dumps({'destination': 'Rome', 'duration_days': 7, 'travel_style': 'moderate'}),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data['status'], 'success')
        self.assertEqual(data['budget']['destination'], 'Rome')
        self.assertEqual(data['budget']['duration_days'], 7)
        self.assertIn('total_estimated_usd', data['budget'])
