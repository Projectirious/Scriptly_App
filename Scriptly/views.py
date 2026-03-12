from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib.auth import login
from .forms import CustomUserCreationForm
from .models import Journal
##from analysis.models import JournalAnalysis
from transformers import pipeline
#from django.contrib.auth.models import User

from textblob import TextBlob




# Load HuggingFace pipeline once
#sentiment_analyzer = pipeline("sentiment-analysis")




# ----------------- AUTH + HOME -----------------

@login_required
def submit_journal(request):

    if request.method == "POST":

        text = request.POST.get("journalInput")

        analysis = TextBlob(text)
        polarity = analysis.sentiment.polarity

        if polarity > 0.2:
            mood = "Positive"
            suggestion = "Keep maintaining your positive mindset."
        elif polarity < -0.2:
            mood = "Negative"
            suggestion = "You may be feeling stressed. Try relaxation or talking to someone."
        else:
            mood = "Neutral"
            suggestion = "Try journaling more to understand your emotions."

        emergency = False
        if polarity < -0.6:
            emergency = True

        Journal.objects.create(
            user=request.user,
            title="Journal Entry",
            content=text
        )

        emotions = {
            "Mood": mood,
            "Score": round(polarity,2)
        }

        return render(request, "journal.html", {
            "emotions": emotions,
            "suggestion": suggestion,
            "emergency": emergency
        })

    return render(request, "journal.html")  
    
@login_required
def home(request):
    return render(request, 'home.html')  # This should extend base.html


def register_view(request):
    if request.method == "POST":
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)  # Auto login after registration
            return redirect('home')
    else:
        form = CustomUserCreationForm()
    
    return render(request, "registration/register.html", {"form": form})


# ----------------- DASHBOARD -----------------

def dashboard(request):
    # Example: dummy data (later can come from DB)
    moods = [
        {"day": "Mon", "mood": "😊", "score": 4},
        {"day": "Tue", "mood": "😐", "score": 3},
        {"day": "Wed", "mood": "😔", "score": 2},
        {"day": "Thu", "mood": "😊", "score": 4},
        {"day": "Fri", "mood": "😁", "score": 5},
        {"day": "Sat", "mood": "😐", "score": 3},
        {"day": "Sun", "mood": "😃", "score": 4},
    ]
    mood_scores = [4, 3, 2, 4, 5, 3, 4]
    return render(request, "dashboard.html", {"moods": moods, "mood_scores": mood_scores})


# ----------------- STATIC PAGES -----------------

def weekly_reports(request):
    return render(request, "weekly_reports.html")


def resources(request):
    return render(request, "resources.html")


def analyzer(request):
    return render(request, "analyzer.html")


# ----------------- JOURNAL + ANALYSIS -----------------

@login_required
def journal_view(request):

    emotions = {}
    emergency = False
    suggestion = ""

    if request.method == "POST":

        content = request.POST.get("journalInput", "").strip()

        if content:

            analysis = TextBlob(content)
            polarity = analysis.sentiment.polarity

            # Determine mood
            if polarity > 0.2:
                mood = "Positive"
                suggestion = "Keep maintaining your positive mindset."

            elif polarity < -0.2:
                mood = "Negative"
                suggestion = "You may be feeling stressed. Consider relaxation or talking to someone."

            else:
                mood = "Neutral"
                suggestion = "Try journaling more to understand your emotions."

            # Emergency detection
            if polarity < -0.6:
                emergency = True

            # Save journal
            Journal.objects.create(
                user=request.user,
                title="Journal Entry",
                content=content
            )

            # Emotion display
            emotions = {
                "Mood": mood,
                "Score": round(polarity, 2)
            }

    journals = Journal.objects.filter(user=request.user)

    return render(
        request,
        "journal.html",
        {
            "emotions": emotions,
            "journals": journals,
            "emergency": emergency,
            "suggestion": suggestion
        }
    )