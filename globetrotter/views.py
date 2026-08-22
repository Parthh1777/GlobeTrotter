from django.shortcuts import render


def home_view(request):
    """
    Renders the GlobeTrotter landing / home view.
    """
    return render(request, 'home.html')
