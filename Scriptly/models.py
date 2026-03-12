from django.db import models
from django.contrib.auth.models import User  # Add this line


class JournalEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)  # Or use Django’s built-in User later
    content = models.TextField()
    sentiment_score = models.FloatField(null=True, blank=True)  # For NLP analysis later
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Entry by {self.user.username} on {self.created_at}"

class Journal(models.Model):
    title = models.CharField(max_length=255)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE,null=True)
    def __str__(self):
        return self.title
    