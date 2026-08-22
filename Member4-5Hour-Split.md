# GlobeTrotter (Django) — Member 4: 5-Hour Work Split

Scope: Community + Profile + Admin + Calendar + AI Features
Branch: `feature/yourname-community-admin-calendar-ai`

Push a commit at the end of **every hour**, even if a piece is incomplete —
commit what works, note TODOs in the commit body if needed. This gives you
5 visible, attributable commits by end of session.

---

## Hour 1 — Setup + Profile (Screen 12)

**Do:**
- Pull `main`, confirm Member 1's skeleton (`accounts` app, `lib`/base templates, auth) is in place
- Create branch: `git checkout -b feature/yourname-community-admin-calendar-ai`
- Scaffold new apps: `python manage.py startapp community`, `startapp calendar_app`, `startapp ai_features`
- Add all three to `INSTALLED_APPS` in `globetrotter/settings.py`
- Add `Profile` model to `accounts/models.py` (OneToOne to User: bio, photo, language_pref, is_admin), run `makemigrations` + `migrate`
- `accounts/forms.py` → `ProfileForm`
- `accounts/views.py` → `profile_view`, `profile_edit`
- `accounts/templates/accounts/profile.html` — display + edit fields
- `accounts/urls.py` → `profile/`, `profile/edit/`

**Push:**
```
feat(setup): scaffold community, calendar_app, ai_features apps
feat(profile): add profile model, view and edit form
```

---

## Hour 2 — Community: Models + Feed

**Do:**
- `community/models.py` — `Post`, `Comment`; migrate
- `community/forms.py` — `PostForm`, `CommentForm`
- `community/views.py` — `feed(request)` with `?sort=` and `?q=` query params
- `community/templates/community/feed.html` — search bar, filter/sort controls, post list (htmx `hx-get` for live filtering)
- `community/urls.py`, wire into `globetrotter/urls.py` under `community/`

**Push:**
```
feat(community): add post/comment models and migrations
feat(community): add feed view with search, sort and filter
```

---

## Hour 3 — Community: Post Detail + Comments + Calendar

**Do:**
- `community/views.py` → `post_detail`, `create_post`, `like_post` (htmx POST), `add_comment` (htmx POST)
- `community/templates/community/post_detail.html`, `post_form.html`
- `calendar_app/views.py` → `month_view(request)` querying `Trip`/`Stop` for the logged-in user, grouped by date
- `calendar_app/templates/calendar_app/calendar.html` — month grid with trip/stop chips, prev/next nav
- `calendar_app/urls.py`, wire into `globetrotter/urls.py` under `calendar/`

**Push:**
```
feat(community): add post detail, create post and comments
feat(calendar): add month view with trip events
```

---

## Hour 4 — Admin Dashboard

**Do:**
- `dashboard_admin/decorators.py` → `@admin_required` (checks `request.user.profile.is_admin`)
- `dashboard_admin/views.py` → `analytics(request)` (stat cards + top cities/activities via ORM `annotate`/`Count`), `user_management(request)` (list/search/toggle-active)
- `dashboard_admin/templates/dashboard_admin/analytics.html` — stat cards + Chart.js charts
- `dashboard_admin/templates/dashboard_admin/user_management.html` — user table
- `dashboard_admin/urls.py`, wire into `globetrotter/urls.py` under `admin-dashboard/`

**Push:**
```
feat(admin): add analytics dashboard with stats and charts
feat(admin): add user management table
```

---

## Hour 5 — AI Features + Polish + Merge

**Do:**
- `ai_features/services.py` — `get_activity_suggestions()`, `get_budget_estimate()` (Anthropic API calls)
- `ai_features/views.py` — `suggest_activities` and `estimate_budget` JSON endpoints
- `ai_features/urls.py` — `api/suggest-activities/`, `api/estimate-budget/`
- `static/js/ai_suggestions.js` — reusable fetch()/htmx helper, document request/response JSON shape in a comment block for Member 2/3
- Polish pass: empty states (no posts, no trips on calendar, no admin data), htmx loading indicators, confirm `@login_required`/`@admin_required` actually block correctly
- Merge:
  ```bash
  git add .
  git commit -m "feat(ai): add suggest-activities and estimate-budget endpoints"
  git push origin feature/yourname-community-admin-calendar-ai
  git checkout main
  git pull
  git merge feature/yourname-community-admin-calendar-ai
  git push origin main
  ```

**Push:**
```
feat(ai): add suggest-activities and estimate-budget endpoints
fix(polish): add empty states and loading indicators across community/admin/calendar
```

---

## Quick Reference Table

| Hour | Focus | Key Commit |
|---|---|---|
| 1 | Setup + Profile | `feat(profile): add profile model, view and edit form` |
| 2 | Community models + feed | `feat(community): add feed view with search, sort and filter` |
| 3 | Community detail/comments + Calendar | `feat(calendar): add month view with trip events` |
| 4 | Admin dashboard | `feat(admin): add analytics dashboard with stats and charts` |
| 5 | AI features + polish + merge to main | `feat(ai): add suggest-activities and estimate-budget endpoints` |

**If you fall behind:** drop Hour 4's `user_management` table or Hour 5's polish
pass first — the core screens (Profile, Community feed, Calendar, one AI
endpoint) matter more for the demo than admin user management.
