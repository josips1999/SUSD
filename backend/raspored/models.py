from django.db import models
from django.conf import settings

class Team(models.Model):

    name = models.CharField(max_length=100)
    sport = models.CharField(max_length=50)

    def __str__(self):
        return self.name


class Tournament(models.Model):
    name = models.CharField(max_length=150)
    

    def __str__(self):
        return self.name

class Event(models.Model):
    tournament = models.ForeignKey(Tournament, on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    date = models.DateField()
    location = models.CharField(max_length=150, null= True, blank=True)



    def __str__(self):
        return self.name

class Match(models.Model):
    event = models.ForeignKey(Event, on_delete=models.CASCADE)
    referee = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, 
        blank=True,
    )
    home_team = models.ForeignKey(Team, related_name='home_matches', on_delete=models.RESTRICT)
    away_team = models.ForeignKey(Team, related_name='away_matches', on_delete=models.RESTRICT)
    home_score = models.PositiveIntegerField(null=True, blank=True)
    away_score = models.PositiveIntegerField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=[('scheduled', 'Scheduled'),('in_progress', 'In_progress'), ('finished', 'Finished')], default='scheduled')

    class Meta:
        constraints = [
            models.CheckConstraint(condition=~models.Q(home_team=models.F('away_team')), 
                name='prevent_same_team_match',
                violation_error_message = "Home team and away team cannot be the same.",
            ),
        ]

    def __str__(self):
        return f"{self.home_team} - {self.away_team}"

class Schedule(models.Model):
    match = models.OneToOneField(Match, on_delete=models.CASCADE)
    start_time = models.DateTimeField()
    end_time = models.DateTimeField( null= True, blank=True)

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(end_time__isnull=True) | models.Q(end_time__gt=models.F('start_time')),
                name='chk_schedules_time',
                violation_error_message='End must be after the start of the game.',
            ),
        ]

    def __str__(self):
        return f"{self.match} ({self.start_time})"