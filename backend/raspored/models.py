from django.db import models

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
    home_matches = models.ForeignKey(Team, related_name='team1_matches', on_delete=models.CASCADE)
    away_matches = models.ForeignKey(Team, related_name='team2_matches', on_delete=models.CASCADE)
    score1 = models.IntegerField(null=True, blank=True)
    score2 = models.IntegerField(null=True, blank=True)