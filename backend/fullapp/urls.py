from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import *
from rest_framework_simplejwt.views import (TokenObtainPairView, TokenRefreshView)

router = DefaultRouter()

router.register('assets',AssetViewSet)
router.register('inventory',InventoryViewSet)
router.register('assignment',AssignmentViewSet)
router.register('tickets',TicketsViewSet)

urlpatterns = [
    path('login/',TokenObtainPairView.as_view()),
    path('refresh/',TokenRefreshView.as_view()),
    path('dashboard/',DashboardAPI.as_view()),

]

urlpatterns += router.urls
