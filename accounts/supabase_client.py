"""
accounts/supabase_client.py
Lazily initializes the Supabase client once per process using credentials
stored in Django settings (which read from .env via python-decouple).
"""

from django.conf import settings
from supabase import create_client, Client

_client: Client | None = None


def get_supabase() -> Client:
    """Return a shared Supabase client instance."""
    global _client
    if _client is None:
        url = settings.SUPABASE_URL
        key = settings.SUPABASE_ANON_KEY
        if not url or not key:
            raise RuntimeError(
                "SUPABASE_URL and SUPABASE_ANON_KEY must be set in .env"
            )
        _client = create_client(url, key)
    return _client
