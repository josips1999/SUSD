from django.contrib import admin

from .models import Team, Tournament, Event, Match, Schedule
admin.site.register(Tournament)
admin.site.register(Team)
admin.site.register(Event)
admin.site.register(Match)
admin.site.register(Schedule)


# Register your models here.
