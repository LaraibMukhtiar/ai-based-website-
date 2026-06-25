/* =========================================================
   SoulSync - Conversational AI Assistant (English Only)
   Frontend Rule-Based Mental Health Chat Engine
========================================================= */


/* =========================================================
   DOM ELEMENTS
========================================================= */

const userInput = document.getElementById("userInput");
const predictBtn = document.getElementById("predictBtn");

const moodResult = document.getElementById("moodResult");
const scoreResult = document.getElementById("scoreResult");
const adviceResult = document.getElementById("adviceResult");


/* =========================================================
   KEYWORD DATABASE (EMOTION DETECTION)
========================================================= */

const emotions = {
    happy: ["happy", "good", "great", "amazing", "excited", "joy"],
    sad: ["sad", "lonely", "cry", "depressed", "down", "upset"],
    stress: ["stress", "anxious", "pressure", "worried", "tired", "overwhelmed"],
    angry: ["angry", "mad", "frustrated", "irritated"]
};


/* =========================================================
   SIMPLE QUESTION DETECTION
========================================================= */

function isQuestion(text) {
    return text.trim().endsWith("?") || text.toLowerCase().includes("what") ||
           text.toLowerCase().includes("why") || text.toLowerCase().includes("how");
}


/* =========================================================
   TEXT CLEANING
========================================================= */

function tokenize(text) {
    return text.toLowerCase().replace(/[^a-z\s]/g, "").split(" ");
}


/* =========================================================
   EMOTION DETECTOR
========================================================= */

function detectEmotion(text) {

    const words = tokenize(text);

    let scores = {
        happy: 0,
        sad: 0,
        stress: 0,
        angry: 0
    };

    for (let w of words) {

        if (emotions.happy.includes(w)) scores.happy++;
        if (emotions.sad.includes(w)) scores.sad++;
        if (emotions.stress.includes(w)) scores.stress++;
        if (emotions.angry.includes(w)) scores.angry++;
    }

    let maxEmotion = "neutral";
    let maxScore = 0;

    for (let key in scores) {
        if (scores[key] > maxScore) {
            maxScore = scores[key];
            maxEmotion = key;
        }
    }

    return maxEmotion;
}


/* =========================================================
   AI RESPONSE ENGINE (ENGLISH ONLY)
========================================================= */

function generateResponse(text, emotion) {

    let response = "";


    /* =========================
       QUESTION HANDLING
    ========================= */

    if (isQuestion(text)) {

        response =
`I understand your question.

Here is my response:

Please reflect on your situation carefully and try to break your problem into smaller parts. If it is emotional or mental stress, take a short break, breathe slowly, and focus on one step at a time.

If the issue is academic or personal, try to approach it calmly instead of overthinking.

Guidance:
1. Think clearly before reacting
2. Take short breaks
3. Avoid overloading your mind
4. Focus on one solution at a time`;

        return response;
    }


    /* =========================
       EMOTION: SAD
    ========================= */

    if (emotion === "sad") {

        response =
`I am really sorry that you are feeling sad right now.

Here is some guidance to help you:

1. Drink water and stay hydrated
2. Take a short walk outside
3. Write your thoughts in a journal
4. Talk to someone you trust
5. Avoid staying alone for too long

Remember: Feelings are temporary, and this moment will pass.`;
    }


    /* =========================
       EMOTION: STRESS
    ========================= */

    else if (emotion === "stress") {

        response =
`It looks like you are under stress or pressure.

Here is what you can do:

1. Try deep breathing (4-7-8 technique)
2. Take a short break from screens
3. Divide your work into small tasks
4. Do not try to handle everything at once
5. Drink tea or relax your body

You are not incapable — you are just overwhelmed.`;
    }


    /* =========================
       EMOTION: HAPPY
    ========================= */

    else if (emotion === "happy") {

        response =
`That is wonderful to hear.

Here are some positive habits to continue:

1. Be grateful for what you have
2. Share your happiness with others
3. Keep doing what makes you feel good
4. Maintain your healthy routine

Keep this positive energy going.`;
    }


    /* =========================
       EMOTION: ANGRY
    ========================= */

    else if (emotion === "angry") {

        response =
`It seems like you are feeling angry or frustrated.

Here is what may help:

1. Take a deep breath before reacting
2. Step away from the situation for a few minutes
3. Go for a short walk
4. Do not respond in the heat of emotion

Calm mind leads to better decisions.`;
    }


    /* =========================
       DEFAULT RESPONSE
    ========================= */

    else {

        response =
`I understand what you are saying.

Try to observe your thoughts without judging them. Sometimes our mind needs rest more than answers.

Guidance:
1. Stay calm
2. Reflect on your feelings
3. Take small breaks
4. Focus on the present moment`;
    }

    return response;
}


/* =========================================================
   MAIN ANALYSIS FUNCTION
========================================================= */

function analyze(text) {

    const emotion = detectEmotion(text);

    let score = 0;

    if (emotion === "happy") score = 3;
    if (emotion === "sad") score = -3;
    if (emotion === "stress") score = -4;
    if (emotion === "angry") score = -2;


    moodResult.innerText = "Detected Emotion: " + emotion.toUpperCase();
    scoreResult.innerText = "Score: " + score;

    adviceResult.innerText = generateResponse(text, emotion);
}


/* =========================================================
   BUTTON EVENT
========================================================= */

predictBtn.addEventListener("click", function () {

    const text = userInput.value.trim();

    if (!text) {

        moodResult.innerText = "No input detected";
        scoreResult.innerText = "Score: 0";

        adviceResult.innerText =
            "Please enter your thoughts so I can help you.";

        return;
    }

    analyze(text);
});