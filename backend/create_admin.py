"""
Helper script to create a default admin user non-interactively.
Run: .\venv\Scripts\python.exe create_admin.py
"""
import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
import django
django.setup()
from django.contrib.auth import get_user_model

User = get_user_model()
username = os.environ.get('DEFAULT_ADMIN_USERNAME', 'admin')
email = os.environ.get('DEFAULT_ADMIN_EMAIL', 'admin@example.com')
password = os.environ.get('DEFAULT_ADMIN_PASSWORD', 'adminpass')

if not User.objects.filter(username=username).exists():
    User.objects.create_superuser(username, email, password, role='admin')
    print('Created superuser:', username)
else:
    print('Superuser already exists:', username)
