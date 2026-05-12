from django.shortcuts import render, redirect
from .models import Contact
from django.contrib import messages

def home(request):

    return render(request, 'website/index.html')


def about(request):

    return render(request, 'website/about.html')


def services(request):

    return render(request, 'website/services.html')


def portfolio(request):

    return render(request, 'website/portfolio.html')


def contact(request):

    if request.method == 'POST':

        name = request.POST.get('name')
        email = request.POST.get('email')
        message = request.POST.get('message')

        Contact.objects.create(
            name=name,
            email=email,
            message=message
        )

        messages.success(request, "Your message has been sent successfully!")

        return redirect('/contact/')

    return render(request, 'website/contact.html')