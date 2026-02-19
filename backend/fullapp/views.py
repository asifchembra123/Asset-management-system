from re import search
from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import *
from .serializers import * 
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
    


class AssetViewSet(viewsets.ModelViewSet):
    queryset = Asset.objects.all()
    serializer_class = AssetSerializer

    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ['status','type']
    search_fields = ['name','serial_number']


class InventoryViewSet(viewsets.ModelViewSet):
    queryset = Inventory.objects.all()
    serializer_class = InventorySerializer

    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ['item_type']
    search_fields = ['item_type']



class AssignmentViewSet(viewsets.ModelViewSet):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer

    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ['employee','asset']
    


class TicketsViewSet(viewsets.ModelViewSet):
    queryset = Tickets.objects.all()
    serializer_class = TicketsSerializer

    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ['status','technician']
    search_fields = ['issue']


# dashboard
class DashboardAPI(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = {
            'total_assets':Asset.objects.count(),
            'open_tickets':Tickets.objects.filter(status='open').count(),
        }

        return Response(data)