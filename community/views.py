from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.db.models import Q, Count
from django.http import HttpResponse
from .models import Post, Comment
from .forms import PostForm, CommentForm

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

def post_detail(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    comments = post.comments.all()
    comment_form = CommentForm()

    context = {
        'post': post,
        'comments': comments,
        'comment_form': comment_form,
        'is_liked': request.user.is_authenticated and post.likes.filter(id=request.user.id).exists()
    }
    return render(request, 'community/post_detail.html', context)

@login_required
def create_post(request):
    if request.method == 'POST':
        form = PostForm(request.POST, request.FILES, user=request.user)
        if form.is_valid():
            post = form.save(commit=False)
            post.user = request.user
            post.save()
            return redirect('community:feed')
    else:
        form = PostForm(user=request.user)
    
    return render(request, 'community/post_form.html', {'form': form})

@login_required
def like_post(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    if post.likes.filter(id=request.user.id).exists():
        post.likes.remove(request.user)
        liked = False
    else:
        post.likes.add(request.user)
        liked = True

    if request.headers.get('HX-Request'):
        context = {'post': post, 'is_liked': liked}
        return render(request, 'community/partials/like_button.html', context)

    return redirect('community:post_detail', post_id=post.id)

@login_required
def add_comment(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    if request.method == 'POST':
        form = CommentForm(request.POST)
        if form.is_valid():
            comment = form.save(commit=False)
            comment.post = post
            comment.user = request.user
            comment.save()

            if request.headers.get('HX-Request'):
                comments = post.comments.all()
                return render(request, 'community/partials/comment_list.html', {'comments': comments})

    return redirect('community:post_detail', post_id=post.id)
