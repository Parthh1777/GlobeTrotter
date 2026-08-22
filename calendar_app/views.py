from django.shortcuts import render
from django.contrib.auth.decorators import login_required
import calendar
from datetime import date, datetime
from trips.models import Trip, Stop

@login_required
def month_view(request, year=None, month=None):
    today = date.today()
    current_year = int(year) if year else today.year
    current_month = int(month) if month else today.month

    if current_month < 1:
        current_month = 12
        current_year -= 1
    elif current_month > 12:
        current_month = 1
        current_year += 1

    cal = calendar.Calendar(firstweekday=6)
    month_days = cal.monthdatescalendar(current_year, current_month)

    user_trips = Trip.objects.filter(user=request.user)
    user_stops = Stop.objects.filter(trip__user=request.user)

    calendar_matrix = []
    for week in month_days:
        week_data = []
        for day in week:
            day_trips = [t for t in user_trips if t.start_date and t.end_date and t.start_date <= day <= t.end_date]
            day_stops = [s for s in user_stops if s.arrival_date and s.departure_date and s.arrival_date <= day <= s.departure_date]

            week_data.append({
                'date': day,
                'is_current_month': day.month == current_month,
                'is_today': day == today,
                'trips': day_trips,
                'stops': day_stops,
            })
        calendar_matrix.append(week_data)

    if current_month == 1:
        prev_year, prev_month = current_year - 1, 12
    else:
        prev_year, prev_month = current_year, current_month - 1

    if current_month == 12:
        next_year, next_month = current_year + 1, 1
    else:
        next_year, next_month = current_year, current_month + 1

    context = {
        'year': current_year,
        'month': current_month,
        'month_name': calendar.month_name[current_month],
        'calendar_matrix': calendar_matrix,
        'prev_year': prev_year,
        'prev_month': prev_month,
        'next_year': next_year,
        'next_month': next_month,
    }

    if request.headers.get('HX-Request'):
        return render(request, 'calendar_app/partials/calendar_grid.html', context)

    return render(request, 'calendar_app/calendar.html', context)
