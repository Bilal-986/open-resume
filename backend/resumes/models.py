from django.db import models


class Resume(models.Model):
    title = models.CharField(max_length=200, blank=True, default="")
    data = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return self.title or f"Resume {self.pk}"
