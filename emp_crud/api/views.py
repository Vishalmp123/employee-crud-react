from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from api.models import *
from api.serializers import *
from rest_framework.parsers import MultiPartParser, FormParser

# Create your views here.


class EmployeeViewSets(ModelViewSet):
    queryset=Employee.objects.all()
    serializer_class=EmployeeSerializers
    parser_classes = (MultiPartParser, FormParser)

    def get_serializer_context(self):
        return {'request': self.request}