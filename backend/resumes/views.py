from django.shortcuts import render
from rest_framework import viewsets
from .models import Resume
from .serializers import ResumeSerializer


# Create your views here.


class ResumeViewSet(viewsets.ModelViewSet):
    queryset = Resume.objects.all().order_by('-updated_at')
    serializer_class = ResumeSerializer
