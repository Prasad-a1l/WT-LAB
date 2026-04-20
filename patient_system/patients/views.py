from django.shortcuts import render, redirect
from .models import Patient, Appointment, MedicalHistory
from django.core.cache import cache


def login_view(request):

    if request.method == "POST":
        email = request.POST['email']
        password = request.POST['password']

        try:
            patient = Patient.objects.get(email=email, password=password)
            request.session['patient_id'] = patient.id
            return redirect('dashboard')

        except Patient.DoesNotExist:
            return render(request,'login.html',{'error':'Invalid Login'})

    return render(request,'login.html')


def dashboard(request):

    if 'patient_id' not in request.session:
        return redirect('login')

    pid = request.session['patient_id']

    cache_key = f"dashboard_{pid}"
    data = cache.get(cache_key)

    if not data:

        patient = Patient.objects.get(id=pid)
        appointments = Appointment.objects.filter(patient=patient)
        history = MedicalHistory.objects.filter(patient=patient)

        data = {
            'patient': patient,
            'appointments': appointments,
            'history': history
        }

        cache.set(cache_key,data,60)

    return render(request,'dashboard.html',data)


def logout_view(request):
    request.session.flush()
    return redirect('login')