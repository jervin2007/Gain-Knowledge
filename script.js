

let questions = [
{
    q: "Capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi"
},
{
    q: "Largest planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Jupiter"
},
{
    q: "Who discovered gravity?",
    options: ["Newton", "Einstein", "Galileo", "Tesla"],
    answer: "Newton"
},
{
    q: "Which gas do plants absorb?",
    options: ["Oxygen", "CO2", "Nitrogen", "Hydrogen"],
    answer: "CO2"
},
{
    q: "National animal of India?",
    options: ["Lion", "Tiger", "Elephant", "Leopard"],
    answer: "Tiger"
},
{
    q: "Fastest land animal?",
    options: ["Lion", "Tiger", "Cheetah", "Leopard"],
    answer: "Cheetah"
},
{
    q: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text", "Hyper Tool", "None"],
    answer: "Hyper Text Markup Language"
},
{
    q: "Capital of Tamil Nadu?",
    options: ["Madurai", "Chennai", "Salem", "Coimbatore"],
    answer: "Chennai"
},
{
    q: "Smallest prime number?",
    options: ["1", "2", "3", "5"],
    answer: "2"
},
{
    q: "Which is largest ocean?",
    options: ["Atlantic", "Indian", "Pacific", "Arctic"],
    answer: "Pacific"
}
];

let userAnswers = [];

window.onload = function() {
    let name = localStorage.getItem("user");
    document.getElementById("Welcome").innerText = "Welocome Hii!! " + name;

    let form = document.getElementById("quizForm");

    questions.forEach((q, i) => {
        let html = `<p>${i+1}. ${q.q}</p>`;
        q.options.forEach(opt => {
            html += `<input type="radio" name="q${i}" value="${opt}"> ${opt}<br>`;
        });
        form.innerHTML += html;
    });
};

function submitQuiz() {
    let score = 0;
    let resultData = [];

    questions.forEach((q, i) => {
        let selected = document.querySelector(`input[name="q${i}"]:checked`);
        let userAns = selected ? selected.value : "Not Answered";

        if(userAns === q.answer) score++;

        resultData.push({
            question: q.q,
            correct: q.answer,
            user: userAns
        });
    });

    localStorage.setItem("result", JSON.stringify(resultData));
    localStorage.setItem("score", score);

    window.location.href = "result.html";
}
