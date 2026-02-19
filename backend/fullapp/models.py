from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.
class User(AbstractUser):
    role = models.CharField(max_length=20,choices=[('admin','Admin'),('employee','Employee')])


class Asset(models.Model):
    name = models.CharField(max_length=100)
    type = models.CharField(max_length=50)
    serial_number = models.CharField(max_length=100,unique=True)
    status = models.CharField(max_length=50,choices=[('available','Available'),('assigned','Assigned'),('repair','Under Repair')])
    purchase_date = models.DateField()

    def __str__(self):
        return self.name

class Inventory(models.Model):
    item_type = models.CharField(max_length=100)
    quantity = models.IntegerField()
    threshold = models.IntegerField()


class Assignment(models.Model):
    asset = models.ForeignKey(Asset,on_delete=models.CASCADE)
    employee = models.ForeignKey(User,on_delete=models.CASCADE)
    date_assigned = models.DateField()
    date_returned = models.DateField(null=True,blank=True)


class Tickets(models.Model):
    asset = models.ForeignKey(Asset,on_delete=models.CASCADE)
    issue = models.TextField()
    status = models.CharField(max_length=20,choices=[('open','Open'),('progress','In Progress'),('closed','Closed')])
    technician = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)


