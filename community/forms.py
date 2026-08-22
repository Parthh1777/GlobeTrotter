from django import forms
from .models import Post, Comment
from trips.models import Trip

class PostForm(forms.ModelForm):
    def __init__(self, *args, **kwargs):
        user = kwargs.pop('user', None)
        super().__init__(*args, **kwargs)
        if user:
            self.fields['trip'].queryset = Trip.objects.filter(user=user)
        self.fields['trip'].empty_label = "-- Select optional linked trip --"

    class Meta:
        model = Post
        fields = ['title', 'trip', 'content', 'image']
        widgets = {
            'title': forms.TextInput(attrs={
                'class': 'w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-slate-400',
                'placeholder': 'Give your travel story a title...'
            }),
            'trip': forms.Select(attrs={
                'class': 'w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none'
            }),
            'content': forms.Textarea(attrs={
                'rows': 5,
                'class': 'w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-slate-400',
                'placeholder': 'Share your trip highlights, recommendations, or tips...'
            }),
        }

class CommentForm(forms.ModelForm):
    class Meta:
        model = Comment
        fields = ['content']
        widgets = {
            'content': forms.TextInput(attrs={
                'class': 'w-full px-4 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-slate-400',
                'placeholder': 'Write a comment...'
            })
        }
