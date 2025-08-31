const questions = [
    {
        question: "Which is largest desert in the world?",
        answers: [
            {text: "Kalahari", correct: false},
            {text: "Gobi", correct: false},
            {text: "Sahara", correct: false},
            {text: "Antarctica", correct: true},
        ]
    },
    {
        question: "Which is smallest continent in the world?",
        answers: [
            {text: "Asia", correct: false},
            {text: "Arctic", correct: false},
            {text: "Australia", correct: true},
            {text: "Africa", correct: false},
        ]
    },
    {
    question: "Which planet is known as the Red Planet?",
    answers: [
        {text: "Earth", correct: false},
        {text: "Mars", correct: true},
        {text: "Jupiter", correct: false},
        {text: "Venus", correct: false},
    ]
},
{
    question: "Who painted the Mona Lisa?",
    answers: [
        {text: "Pablo Picasso", correct: false},
        {text: "Leonardo da Vinci", correct: true},
        {text: "Vincent van Gogh", correct: false},
        {text: "Michelangelo", correct: false},
    ]
},
{
    question: "Which gas do plants absorb from the atmosphere?",
    answers: [
        {text: "Oxygen", correct: false},
        {text: "Carbon Dioxide", correct: true},
        {text: "Nitrogen", correct: false},
        {text: "Helium", correct: false},
    ]
},
{
    question: "Which is the tallest mountain in the world?",
    answers: [
        {text: "K2", correct: false},
        {text: "Mount Everest", correct: true},
        {text: "Kangchenjunga", correct: false},
        {text: "Makalu", correct: false},
    ]
},
{
    question: "How many continents are there in the world?",
    answers: [
        {text: "5", correct: false},
        {text: "6", correct: false},
        {text: "7", correct: true},
        {text: "8", correct: false},
    ]
},
{
    question: "Which is the fastest land animal?",
    answers: [
        {text: "Lion", correct: false},
        {text: "Cheetah", correct: true},
        {text: "Horse", correct: false},
        {text: "Tiger", correct: false},
    ]
},
{
    question: "What is the capital city of Japan?",
    answers: [
        {text: "Seoul", correct: false},
        {text: "Tokyo", correct: true},
        {text: "Kyoto", correct: false},
        {text: "Beijing", correct: false},
    ]
},
{
    question: "Which ocean is the largest?",
    answers: [
        {text: "Atlantic Ocean", correct: false},
        {text: "Indian Ocean", correct: false},
        {text: "Pacific Ocean", correct: true},
        {text: "Arctic Ocean", correct: false},
    ]
}

]

const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0
    score = 0
    nextButton.innerHTML = "Next"
    showQuestion()
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button")
        button.innerHTML = answer.text
        button.classList.add("btn")
        answerButtons.appendChild(button)
        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
    })
}

function resetState(){
    nextButton.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct")
        score++;
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        button.disabled = true
    })
    nextButton.style.display = "block"
}

function showScore(){
    resetState()
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"
}

function handleNextButton(){
    currentQuestionIndex++
    if(currentQuestionIndex < questions.length){
        showQuestion()
    }else{
        showScore()
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

const toggleBtn = document.getElementById("dark-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        toggleBtn.innerHTML = "☀️ Light Mode";
    } else {
        toggleBtn.innerHTML = "🌙 Dark Mode";
    }
});


startQuiz()
