from django.contrib import admin

from .models import Team, Tournament, Event
admin.site.register(Tournament)
admin.site.register(Team)
admin.site.register(Event)


# Register your models here.
