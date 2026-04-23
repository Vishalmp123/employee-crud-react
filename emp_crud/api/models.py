from django.db import models

# Create your models here.
class Employee(models.Model):
    name=models.CharField(max_length=100)
    age=models.PositiveIntegerField()
    email=models.EmailField()
    designation=models.CharField(max_length=200)
    picture=models.ImageField(upload_to='employee_image')