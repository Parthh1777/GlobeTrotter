# pyrefly: ignore [missing-import]
from django.contrib import admin

from .models import Profile

admin.site.register(Profile)
