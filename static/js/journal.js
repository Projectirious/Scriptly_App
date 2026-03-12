// Simple emotion keyword-based analysis for demo
/*function analyzeEmotion(text) {
    const emotions = [
        { name: "HAPPY", keywords: ["happy", "great", "joy", "excited", "amazing", "good"] },
        { name: "SAD", keywords: ["sad", "down", "upset", "unhappy", "cry", "bad"] },
        { name: "ANGRY", keywords: ["angry", "frustrated", "irritated", "mad", "furious"] },
        { name: "ANXIOUS", keywords: ["anxious", "worried", "nervous", "panic", "afraid"] },
        { name: "TIRED", keywords: ["tired", "exhausted", "sleepy", "drained"] }
    ];

    let counts = {};
    emotions.forEach(e => counts[e.name] = 0);

    const lowerText = text.toLowerCase();

    // Count matching keywords in journal text
    emotions.forEach(e => {
        e.keywords.forEach(k => {
            if (lowerText.includes(k)) counts[e.name]++;
        });
    });

    // Calculate percentages
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    let percents = {};
    if (total === 0) {
        emotions.forEach(e => percents[e.name] = 0);
    } else {
        emotions.forEach(e => {
            percents[e.name] = Math.round((counts[e.name] / total) * 100);
        });
    }
    return percents;
}

// On submit, analyze and display emotion percentages
function submitJournal() {
    const journalText = document.getElementById('journalInput').value.trim();
    if (!journalText) {
        alert("Please write something before submitting your journal.");
        return;
    }

    const percents = analyzeEmotion(journalText);

    let sortedEmotions = Object.entries(percents)
        .filter(([_, percent]) => percent > 0)
        .sort((a, b) => b[1] - a[1]);

    if (sortedEmotions.length === 0) {
        sortedEmotions = [["HAPPY", 0]];
    }

    const emotionListDiv = document.getElementById('emotionList');
    emotionListDiv.innerHTML = sortedEmotions
        .map(([name, percent]) => <div class="emotion">${name}: ${percent}%</div>)
        .join("");
}*/