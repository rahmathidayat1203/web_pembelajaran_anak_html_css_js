// Game Data with specific, accurate animal images from internet
const useLocalAssets = (location.hostname === 'localhost' || location.protocol === 'file:') && !/jsfiddle\.net/.test(location.host);
const LOCAL_IMAGES = {
    Rabbit: 'assets/images/rabbit.jpg',
    Lion: 'assets/images/lion.jpg',
    Bear: 'assets/images/bear.jpg',
    Elephant: 'assets/images/elephant.jpg',
    Eagle: 'assets/images/eagle.jpg',
    Pig: 'assets/images/pig.jpg',
    Giraffe: 'assets/images/giraffe.jpg',
    Tiger: 'assets/images/tiger.jpg',
    Raccoon: 'assets/images/raccoon.jpg',
    Deer: 'assets/images/deer.jpg',
    Wolf: 'assets/images/wolf.jpg',
    Crow: 'assets/images/crow.jpg',
    Koala: 'assets/images/koala.jpg',
    Shark: 'assets/images/shark.jpg',
    Chicken: 'assets/images/chicken.jpg',
    Cow: 'assets/images/cow.jpg',
    Snake: 'assets/images/snake.jpg',
    Monkey: 'assets/images/monkey.jpg'
};
const REMOTE_IMAGES = {
    Rabbit: 'https://commons.wikimedia.org/wiki/Special:FilePath/Young_wild_rabbit.JPG',
    Lion: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg',
    Bear: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tired_brown_bear_050701.JPG',
    Elephant: 'https://commons.wikimedia.org/wiki/Special:FilePath/Elephant.jpg',
    Eagle: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bald_Eagle_Fuerstenfeldbruck_2014_-2.JPG',
    Pig: 'https://commons.wikimedia.org/wiki/Special:FilePath/Domestic_pig_(Sus_scrofa_domesticus)_(27690399411).jpg',
    Giraffe: 'https://loremflickr.com/600/600/giraffe',
    Tiger: 'https://loremflickr.com/600/600/tiger',
    Raccoon: 'https://loremflickr.com/600/600/raccoon',
    Deer: 'https://loremflickr.com/600/600/deer',
    Wolf: 'https://loremflickr.com/600/600/wolf',
    Crow: 'https://loremflickr.com/600/600/crow',
    Koala: 'https://loremflickr.com/600/600/koala',
    Shark: 'https://loremflickr.com/600/600/shark',
    Chicken: 'https://loremflickr.com/600/600/chicken',
    Cow: 'https://loremflickr.com/600/600/cow',
    Snake: 'https://loremflickr.com/600/600/snake',
    Monkey: 'https://loremflickr.com/600/600/monkey'
};
function img(name) { return (useLocalAssets ? LOCAL_IMAGES[name] : REMOTE_IMAGES[name]); }
const animalData = {
    level1: [
        { id: 1, name: 'Rabbit',   category: 'herbivore', image: img('Rabbit') },
        { id: 2, name: 'Lion',     category: 'carnivore', image: img('Lion') },
        { id: 3, name: 'Bear',     category: 'omnivore',  image: img('Bear') },
        { id: 4, name: 'Elephant', category: 'herbivore', image: img('Elephant') },
        { id: 5, name: 'Eagle',    category: 'carnivore', image: img('Eagle') },
        { id: 6, name: 'Pig',      category: 'omnivore',  image: img('Pig') }
    ],
    level2: [
        { id: 7, name: 'Giraffe',  category: 'herbivore', image: img('Giraffe') },
        { id: 8, name: 'Tiger',    category: 'carnivore', image: img('Tiger') },
        { id: 9, name: 'Raccoon',  category: 'omnivore',  image: img('Raccoon') },
        { id: 10, name: 'Deer',    category: 'herbivore', image: img('Deer') },
        { id: 11, name: 'Wolf',    category: 'carnivore', image: img('Wolf') },
        { id: 12, name: 'Crow',    category: 'omnivore',  image: img('Crow') }
    ],
    level3: [
        { id: 13, name: 'Koala',   category: 'herbivore', image: img('Koala') },
        { id: 14, name: 'Shark',   category: 'carnivore', image: img('Shark') },
        { id: 15, name: 'Chicken', category: 'omnivore',  image: img('Chicken') },
        { id: 16, name: 'Cow',     category: 'herbivore', image: img('Cow') },
        { id: 17, name: 'Snake',   category: 'carnivore', image: img('Snake') },
        { id: 18, name: 'Monkey',  category: 'omnivore',  image: img('Monkey') }
    ]
};

// Game State
let gameState = {
    currentLevel: 1,
    currentQuestionIndex: 0,
    score: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    startTime: null,
    timerInterval: null,
    questions: [],
    answered: false,
    streak: 0,
    achievements: {
        first: false,
        streak: false,
        perfect: false,
        master: false
    }
};

// DOM Elements
const startScreen = document.getElementById('startScreen');
const gameContainer = document.getElementById('gameContainer');
const animalImage = document.getElementById('animalImage');
const animalName = document.getElementById('animalName');
const questionNumber = document.getElementById('questionNumber');
const currentQuestion = document.getElementById('currentQuestion');
const totalQuestions = document.getElementById('totalQuestions');
const progressFill = document.getElementById('progressFill');
const progressPercentage = document.getElementById('progressPercentage');
const feedbackMessage = document.getElementById('feedbackMessage');
const feedbackIcon = document.getElementById('feedbackIcon');
const feedbackText = document.getElementById('feedbackText');
const nextBtn = document.getElementById('nextBtn');
const resultModal = document.getElementById('resultModal');
const levelElement = document.getElementById('level');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');

// Start Game
function startGame() {
    startScreen.classList.add('hidden');
    gameContainer.classList.add('active');
    initLevel(1);
    startTimer();
}

// Initialize Level
function initLevel(level) {
    gameState.currentLevel = level;
    gameState.currentQuestionIndex = 0;
    gameState.correctAnswers = 0;
    gameState.answered = false;
    gameState.streak = 0;
    
    levelElement.textContent = level;
    
    const animals = animalData[`level${level}`];
    gameState.questions = [...animals].sort(() => Math.random() - 0.5);
    gameState.totalQuestions = gameState.questions.length;
    
    totalQuestions.textContent = gameState.totalQuestions;
    
    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    questionNumber.textContent = gameState.currentQuestionIndex + 1;
    currentQuestion.textContent = gameState.currentQuestionIndex + 1;
    
    const progress = ((gameState.currentQuestionIndex) / gameState.totalQuestions) * 100;
    progressFill.style.width = `${progress}%`;
    progressPercentage.textContent = `${Math.round(progress)}%`;
    
    animalImage.style.opacity = '0';
    setTimeout(() => {
        animalImage.src = question.image;
        animalName.textContent = question.name;
        animalImage.style.opacity = '1';
    }, 300);
    
    feedbackMessage.classList.remove('show', 'correct', 'incorrect');
    nextBtn.classList.remove('show');
    gameState.answered = false;
    
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct', 'incorrect');
    });
}

// Check Answer
function checkAnswer(answer) {
    if (gameState.answered) return;
    
    gameState.answered = true;
    const question = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = answer === question.category;
    
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.disabled = true;
    });
    
    document.querySelectorAll('.answer-btn').forEach(btn => {
        const btnAnswer = btn.classList.contains('herbivore-btn') ? 'herbivore' :
                         btn.classList.contains('carnivore-btn') ? 'carnivore' : 'omnivore';
        
        if (btnAnswer === question.category) {
            btn.classList.add('correct');
        } else if (btnAnswer === answer && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    if (isCorrect) {
        gameState.correctAnswers++;
        gameState.score += 100;
        gameState.streak++;
        
        showFeedback(true, `Excellent! ${question.name} is a ${question.category}. Great job!`);
        
        checkAchievements();
    } else {
        gameState.streak = 0;
        gameState.score = Math.max(0, gameState.score - 50);
        
        showFeedback(false, `Not quite! ${question.name} is actually a ${question.category}, not a ${answer}. Keep learning!`);
    }
    
    scoreElement.textContent = gameState.score;
    
    setTimeout(() => {
        nextBtn.classList.add('show');
    }, 1000);
}

// Show Feedback
function showFeedback(isCorrect, message) {
    feedbackMessage.className = 'feedback-message show ' + (isCorrect ? 'correct' : 'incorrect');
    feedbackIcon.innerHTML = isCorrect ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-times-circle"></i>';
    feedbackText.textContent = message;
}

// Next Question
function nextQuestion() {
    gameState.currentQuestionIndex++;
    
    if (gameState.currentQuestionIndex < gameState.totalQuestions) {
        loadQuestion();
    } else {
        showLevelResult();
    }
}

// Show Level Result
function showLevelResult() {
    const percentage = (gameState.correctAnswers / gameState.totalQuestions) * 100;
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const correctAnswersElement = document.getElementById('correctAnswers');
    const totalQuestionsResult = document.getElementById('totalQuestionsResult');
    const finalScore = document.getElementById('finalScore');
    const resultStars = document.getElementById('resultStars');
    const resultMessage = document.getElementById('resultMessage');
    const resultBtn = document.getElementById('resultBtn');
    
    correctAnswersElement.textContent = gameState.correctAnswers;
    totalQuestionsResult.textContent = gameState.totalQuestions;
    finalScore.textContent = gameState.score;
    
    if (percentage === 100) {
        resultIcon.className = 'result-icon success';
        resultIcon.innerHTML = '<i class="fas fa-trophy"></i>';
        resultTitle.textContent = 'Perfect Level!';
        resultMessage.textContent = 'Incredible! You got all questions correct! You\'re becoming an animal expert!';
    } else if (percentage >= 70) {
        resultIcon.className = 'result-icon success';
        resultIcon.innerHTML = '<i class="fas fa-star"></i>';
        resultTitle.textContent = 'Great Job!';
        resultMessage.textContent = `Well done! You got ${gameState.correctAnswers} out of ${gameState.totalQuestions} correct! Keep up the good work!`;
    } else {
        resultIcon.className = 'result-icon poor';
        resultIcon.innerHTML = '<i class="fas fa-redo"></i>';
        resultTitle.textContent = 'Keep Practicing!';
        resultMessage.textContent = `You got ${gameState.correctAnswers} out of ${gameState.totalQuestions} correct. Don\'t give up, try again!`;
    }
    
    const stars = Math.round(percentage / 20);
    resultStars.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        if (i < stars) {
            resultStars.innerHTML += '<i class="fas fa-star"></i>';
        } else {
            resultStars.innerHTML += '<i class="far fa-star"></i>';
        }
    }
    
    if (percentage >= 70 && gameState.currentLevel < 3) {
        resultBtn.textContent = 'Next Level';
        resultBtn.onclick = () => {
            resultModal.classList.remove('show');
            initLevel(gameState.currentLevel + 1);
        };
    } else if (percentage >= 70 && gameState.currentLevel === 3) {
        resultBtn.textContent = 'Complete Game';
        resultBtn.onclick = () => {
            resultModal.classList.remove('show');
            showGameComplete();
        };
    } else {
        resultBtn.textContent = 'Try Again';
        resultBtn.onclick = () => {
            resultModal.classList.remove('show');
            initLevel(gameState.currentLevel);
        };
    }
    
    resultModal.classList.add('show');
}

// Show Game Complete
function showGameComplete() {
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    const resultBtn = document.getElementById('resultBtn');
    
    resultIcon.className = 'result-icon success';
    resultIcon.innerHTML = '<i class="fas fa-crown"></i>';
    resultTitle.textContent = 'Quiz Master!';
    resultMessage.textContent = `Amazing achievement! You\'ve completed all levels with a total score of ${gameState.score}! You\'re now an Animal Food Expert! 🎉`;
    resultBtn.textContent = 'Play Again';
    resultBtn.onclick = resetGame;
    
    resultModal.classList.add('show');
}

// Check Achievements
function checkAchievements() {
    if (!gameState.achievements.first && gameState.correctAnswers === 1) {
        gameState.achievements.first = true;
        unlockAchievement('achievement1');
    }
    
    if (!gameState.achievements.streak && gameState.streak >= 3) {
        gameState.achievements.streak = true;
        unlockAchievement('achievement2');
    }
    
    if (!gameState.achievements.perfect && 
        gameState.currentQuestionIndex === gameState.totalQuestions - 1 && 
        gameState.correctAnswers === gameState.totalQuestions) {
        gameState.achievements.perfect = true;
        unlockAchievement('achievement3');
    }
    
    if (!gameState.achievements.master && 
        gameState.currentLevel === 3 && 
        gameState.currentQuestionIndex === gameState.totalQuestions - 1 && 
        (gameState.correctAnswers / gameState.totalQuestions) >= 0.7) {
        gameState.achievements.master = true;
        unlockAchievement('achievement4');
    }
}

// Unlock Achievement
function unlockAchievement(id) {
    const achievement = document.getElementById(id);
    achievement.classList.add('unlocked');
}

// Reset Game
function resetGame() {
    resultModal.classList.remove('show');
    gameState = {
        currentLevel: 1,
        currentQuestionIndex: 0,
        score: 0,
        correctAnswers: 0,
        totalQuestions: 0,
        startTime: null,
        timerInterval: null,
        questions: [],
        answered: false,
        streak: 0,
        achievements: {
            first: false,
            streak: false,
            perfect: false,
            master: false
        }
    };
    
    scoreElement.textContent = '0';
    timerElement.textContent = '0:00';
    
    document.querySelectorAll('.achievement').forEach(a => {
        a.classList.remove('unlocked');
    });
    
    initLevel(1);
}

// Timer Functions
function startTimer() {
    gameState.startTime = Date.now();
    gameState.timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Handle Result Action
function handleResultAction() {
}

// Initialize game on load
window.addEventListener('load', () => {
});