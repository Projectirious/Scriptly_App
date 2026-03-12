from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path('', views.home, name='home'),  # Home page (login required)
    path('login/', auth_views.LoginView.as_view(template_name='registration/login.html'), name='login'),
    path('logout/', auth_views.LogoutView.as_view(next_page='login'), name='logout'),
    path('register/', views.register_view, name='register'),
    path('dashboard/', views.dashboard, name='dashboard'),
    #path('journal/', views.journal, name='journal'),
    path('weekly-reports/', views.weekly_reports, name='weekly_reports'),
    path('resources/', views.resources, name='resources'),
    path('analyzer/', views.analyzer, name='analyzer'),
    path('journal/', views.journal_view, name='journal'),
    path("journal/submit/", views.submit_journal, name="submit_journal"),

]