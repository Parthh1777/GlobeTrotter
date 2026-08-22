from django.test import TestCase, Client
from django.contrib.auth import get_user_model
from django.urls import reverse
from community.models import Post, Comment

User = get_user_model()

class CommunityTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="traveler1", password="password123")
        self.client = Client()

    def test_create_post_and_feed(self):
        self.client.login(username="traveler1", password="password123")
        response = self.client.post(reverse('community:create_post'), {
            'title': 'Amazing Trip to Kyoto',
            'content': 'Visited historic temples and bamboo forests.'
        })
        self.assertEqual(response.status_code, 302)
        self.assertEqual(Post.objects.count(), 1)

        post = Post.objects.first()
        self.assertEqual(post.title, 'Amazing Trip to Kyoto')

        feed_response = self.client.get(reverse('community:feed'))
        self.assertEqual(feed_response.status_code, 200)
        self.assertContains(feed_response, 'Amazing Trip to Kyoto')

    def test_like_and_comment(self):
        post = Post.objects.create(user=self.user, title="Test Story", content="Test Content")
        self.client.login(username="traveler1", password="password123")

        like_resp = self.client.post(reverse('community:like_post', args=[post.id]))
        self.assertEqual(like_resp.status_code, 302)
        self.assertEqual(post.likes.count(), 1)

        comment_resp = self.client.post(reverse('community:add_comment', args=[post.id]), {
            'content': 'Great post!'
        })
        self.assertEqual(comment_resp.status_code, 302)
        self.assertEqual(Comment.objects.count(), 1)
        self.assertEqual(Comment.objects.first().content, 'Great post!')
