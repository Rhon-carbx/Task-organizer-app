from django.shortcuts import render

def home(request):
    return render(request, 'users/home.html')

def login(request):
    return render(request, 'login.html')

def sign_up(request):
    return render(request, 'sign_up.html')


