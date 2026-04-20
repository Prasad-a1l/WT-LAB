from django.shortcuts import render
from django.core.mail import send_mail

def home(request):
    return render(request,'contact.html')

def send_email(request):

    if request.method == "POST":

        name = request.POST['name']
        email = request.POST['email']
        message = request.POST['message']

        send_mail(
            'Contact Form Message',
            message,
            email,
            ['yourgmail@gmail.com'],
        )

        return render(request,'success.html')