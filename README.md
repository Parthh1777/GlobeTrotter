# GlobeTrotter

GlobeTrotter is a travel planning application built with Django and HTMX.

## Prerequisites

- Python 3.10+
- PostgreSQL (or Supabase Postgres connection)

## Local Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Parthh1777/GlobeTrotter.git
   cd GlobeTrotter
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment Variables:**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env  # On Windows, you can just manually copy and rename the file
     ```
   - Open `.env` and fill in your actual database credentials (`DATABASE_URL`, e.g., Supabase PostgreSQL connection string) and `SECRET_KEY`.

5. **Run Database Migrations:**
   ```bash
   python manage.py migrate
   ```

6. **Create a Superuser (Optional, for accessing the Admin panel):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run the Development Server:**
   ```bash
   python manage.py runserver
   ```

The application will now be running at [http://127.0.0.1:8000/](http://127.0.0.1:8000/).