# Backend (Django REST API)

Quick scaffold implementing:
- User registration with password hashing
- JWT authentication (Simple JWT)
- Role-based access (User / Admin)
- CRUD for `Task` entity with owner permissions

Setup (quick):

1. Create virtualenv and install:

   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt

2. Run migrations and create superuser:

   python manage.py migrate
   python manage.py createsuperuser

3. Run server:

   python manage.py runserver

Notes:
- Default DB is sqlite for quick testing. To use MySQL, update `DATABASES` in `backend/settings.py` and install `PyMySQL`.
- API endpoints:
  - POST /api/auth/register/  -> register (username, email, password, role)
  - POST /api/auth/login/     -> {"username","password"} returns access/refresh
  - /api/tasks/               -> CRUD (JWT auth required)

Scalability note:
- Use separate auth service (microservice) for large scale, Redis for caching sessions/data, and deploy behind load balancer with horizontal scaling. Use connection pooling for DB and async workers for heavy tasks.
