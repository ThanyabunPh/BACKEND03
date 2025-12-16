from django.shortcuts import render

# Create your views here.
from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello, world. You're at the myapp index.")

def profile(request):
# This view automatically looks for myapp/profile.html
    return render(request, 'myapp/profile.html', {
        'student_name': 'Mallika Kliangkhlao',
        'student_major': 'Computer Engineering Student',
    })