from django.shortcuts import render
from django.db.models import Q, Count
from .models import Post

def feed(request):
    query = request.GET.get('q', '')
    sort_by = request.GET.get('sort', 'recent')

    posts = Post.objects.all()

    if query:
        posts = posts.filter(
            Q(title__icontains=query) | 
            Q(content__icontains=query) | 
            Q(user__username__icontains=query)
        )

    if sort_by == 'popular':
        posts = posts.annotate(like_count=Count('likes')).order_by('-like_count', '-created_at')
    else:
        posts = posts.order_by('-created_at')

    context = {
        'posts': posts,
        'query': query,
        'sort_by': sort_by,
    }

    if request.headers.get('HX-Request'):
        return render(request, 'community/partials/post_list.html', context)

    return render(request, 'community/feed.html', context)
