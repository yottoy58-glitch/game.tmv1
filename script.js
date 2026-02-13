// ===== GLOBAL VARIABLES =====
let gameState = {
    playerName: '',
    currentSubject: '',
    questionCount: 0,
    currentQuestionIndex: 0,
    score: 0,
    questions: [],
    startTime: 0,
    endTime: 0,
    soundEnabled: true,
    theme: 'dark' // 'dark' or 'neon'
};

let timerInterval;
let timeLeft = 20;

// DOM Elements
const pages = {
    home: document.getElementById('homePage'),
    subject: document.getElementById('subjectPage'),
    questionCount: document.getElementById('questionCountPage'),
    game: document.getElementById('gamePage'),
    result: document.getElementById('resultPage'),
    stats: document.getElementById('statsPage')
};

const elements = {
    playerName: document.getElementById('playerName'),
    currentScore: document.getElementById('currentScore'),
    timerText: document.getElementById('timerText'),
    timerProgress: document.getElementById('timerProgress'),
    questionProgress: document.getElementById('questionProgress'),
    questionText: document.getElementById('questionText'),
    optionButtons: document.querySelectorAll('.option-button'),
    feedbackOverlay: document.getElementById('feedbackOverlay'),
    feedbackIcon: document.getElementById('feedbackIcon'),
    feedbackText: document.getElementById('feedbackText')
};

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        this.init();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        // Create initial particles
        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
        this.animate();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Wrap around edges
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.y > this.canvas.height) particle.y = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(127, 0, 255, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize particle system
const particleSystem = new ParticleSystem();
window.addEventListener('resize', () => particleSystem.resize());

// ===== QUESTION DATABASE =====
const questionDatabase = {
    computer: computerQuestions,
    science: scienceQuestions,
    math: mathQuestions,
    social: socialQuestions,
    english: englishQuestions
};

// ===== UTILITY FUNCTIONS =====
function showPage(pageName) {
    // Hide all pages
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
    });
    
    // Show requested page
    pages[pageName].classList.add('active');
}

function playSound(soundId) {
    if (!gameState.soundEnabled) return;
    
    const sound = document.getElementById(soundId);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Sound play error:', e));
    }
}

function updateScore(points) {
    gameState.score += points;
    elements.currentScore.textContent = gameState.score;
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getRandomQuestions(subject, count) {
    const subjectQuestions = questionDatabase[subject];
    const shuffled = shuffleArray(subjectQuestions);
    return shuffled.slice(0, count);
}

// ===== IQ ASSESSMENT =====
function calculateIQ(score, maxScore) {
    const percentage = (score / maxScore) * 100;
    
    if (percentage >= 90) return { score: Math.floor(110 + (percentage - 90) * 1.5), message: "คุณมีความสามารถในการคิดวิเคราะห์ระดับสูงมาก" };
    if (percentage >= 70) return { score: Math.floor(100 + (percentage - 70)), message: "คุณมีความสามารถในการคิดวิเคราะห์ระดับดี" };
    if (percentage >= 40) return { score: Math.floor(90 + (percentage - 40) * 0.33), message: "คุณมีความสามารถในการคิดวิเคราะห์ระดับปานกลาง" };
    return { score: Math.floor(80 + percentage * 0.33), message: "คุณมีศักยภาพในการพัฒนาทักษะการคิดวิเคราะห์" };
}

// ===== TIMER SYSTEM =====
function startTimer() {
    timeLeft = 20;
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function updateTimerDisplay() {
    elements.timerText.textContent = timeLeft;
    
    // Update progress bar
    const progress = (timeLeft / 20) * 100;
    elements.timerProgress.style.background = `conic-gradient(var(--primary-color) ${progress * 3.6}deg, transparent ${progress * 3.6}deg)`;
    
    // Change color based on time remaining
    if (timeLeft <= 5) {
        elements.timerText.style.color = '#ff0000';
        elements.timerText.style.textShadow = '0 0 15px #ff0000';
    } else if (timeLeft <= 10) {
        elements.timerText.style.color = '#ff9900';
        elements.timerText.style.textShadow = '0 0 15px #ff9900';
    } else {
        elements.timerText.style.color = 'var(--text-color)';
        elements.timerText.style.textShadow = '0 0 10px var(--primary-color)';
    }
}

function stopTimer() {
    clearInterval(timerInterval);
}

// ===== GAME LOGIC =====
function startGame() {
    gameState.startTime = Date.now();
    gameState.currentQuestionIndex = 0;
    gameState.score = 0;
    
    // Get questions
    gameState.questions = getRandomQuestions(gameState.currentSubject, gameState.questionCount);
    
    // Update UI
    updateScore(0);
    showPage('game');
    showQuestion();
    startTimer();
}

function showQuestion() {
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    // Update progress
    elements.questionProgress.textContent = `${gameState.currentQuestionIndex + 1}/${gameState.questionCount}`;
    
    // Display question
    elements.questionText.textContent = question.question;
    
    // Display options
    elements.optionButtons.forEach((button, index) => {
        const optionText = button.querySelector('.option-text');
        optionText.textContent = question.options[index];
        
        // Reset button styles
        button.classList.remove('selected', 'correct', 'incorrect');
        button.disabled = false;
        
        // Add event listener
        button.onclick = () => selectAnswer(index);
    });
}

function selectAnswer(selectedOption) {
    const question = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = selectedOption === question.correctAnswer;
    
    // Disable all buttons
    elements.optionButtons.forEach(btn => btn.disabled = true);
    
    // Show feedback
    elements.optionButtons[selectedOption].classList.add(isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
        // Highlight correct answer
        elements.optionButtons[question.correctAnswer].classList.add('correct');
        playSound('correctSound');
        
        // Calculate score with time bonus
        const timeBonus = Math.floor(timeLeft * 0.5);
        updateScore(10 + timeBonus);
        
        showFeedback('✅', 'คำตอบถูกต้อง!');
    } else {
        // Show correct answer
        elements.optionButtons[question.correctAnswer].classList.add('correct');
        playSound('wrongSound');
        
        // Screen shake effect
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 500);
        
        showFeedback('❌', 'คำตอบผิด! คำตอบที่ถูกคือ ' + question.options[question.correctAnswer]);
    }
    
    // Move to next question after delay
    setTimeout(() => {
        gameState.currentQuestionIndex++;
        if (gameState.currentQuestionIndex < gameState.questionCount) {
            showQuestion();
            startTimer();
        } else {
            endGame();
        }
    }, 2000);
}

function handleTimeUp() {
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    // Disable all buttons
    elements.optionButtons.forEach(btn => btn.disabled = true);
    
    // Show correct answer
    elements.optionButtons[question.correctAnswer].classList.add('correct');
    playSound('wrongSound');
    
    showFeedback('⏰', 'หมดเวลา! คำตอบที่ถูกคือ ' + question.options[question.correctAnswer]);
    
    // Move to next question after delay
    setTimeout(() => {
        gameState.currentQuestionIndex++;
        if (gameState.currentQuestionIndex < gameState.questionCount) {
            showQuestion();
            startTimer();
        } else {
            endGame();
        }
    }, 2000);
}

function showFeedback(icon, text) {
    elements.feedbackIcon.textContent = icon;
    elements.feedbackText.textContent = text;
    elements.feedbackOverlay.classList.add('active');
    
    setTimeout(() => {
        elements.feedbackOverlay.classList.remove('active');
    }, 1500);
}

function endGame() {
    stopTimer();
    gameState.endTime = Date.now();
    
    // Calculate results
    const totalTime = Math.floor((gameState.endTime - gameState.startTime) / 1000);
    const maxScore = gameState.questionCount * 10;
    const iqResult = calculateIQ(gameState.score, maxScore);
    
    // Update statistics
    updateStatistics(gameState.score, totalTime);
    
    // Display results
    document.getElementById('resultPlayerName').textContent = gameState.playerName;
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('timeUsed').textContent = formatTime(totalTime);
    document.getElementById('iqScore').textContent = iqResult.score;
    document.getElementById('iqMessage').textContent = iqResult.message;
    
    // Create chart
    createResultChart(maxScore);
    
    // Special effect for high scores
    if ((gameState.score / maxScore) * 100 >= 80) {
        document.getElementById('iqScore').classList.add('blink');
        playSound('gameOverSound');
    }
    
    showPage('result');
}

// ===== STATISTICS =====
function updateStatistics(score, time) {
    let stats = JSON.parse(localStorage.getItem('quizStats')) || {
        topScore: 0,
        topScorePlayer: '',
        playCount: 0,
        totalScore: 0
    };
    
    stats.playCount++;
    stats.totalScore += score;
    
    if (score > stats.topScore) {
        stats.topScore = score;
        stats.topScorePlayer = gameState.playerName;
    }
    
    localStorage.setItem('quizStats', JSON.stringify(stats));
}

function loadStatistics() {
    const stats = JSON.parse(localStorage.getItem('quizStats')) || {
        topScore: 0,
        topScorePlayer: '-',
        playCount: 0,
        totalScore: 0
    };
    
    const averageScore = stats.playCount > 0 ? Math.round(stats.totalScore / stats.playCount) : 0;
    
    document.getElementById('topScore').textContent = stats.topScore;
    document.getElementById('topScorePlayer').textContent = stats.topScorePlayer;
    document.getElementById('playCount').textContent = stats.playCount;
    document.getElementById('averageScore').textContent = averageScore || '-';
}

// ===== CHART CREATION =====
function createResultChart(maxScore) {
    const ctx = document.getElementById('resultChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['คะแนนของคุณ', 'คะแนนเต็ม'],
            datasets: [{
                label: 'คะแนน',
                data: [gameState.score, maxScore],
                backgroundColor: [
                    'rgba(0, 255, 157, 0.7)',
                    'rgba(127, 0, 255, 0.7)'
                ],
                borderColor: [
                    'rgba(0, 255, 157, 1)',
                    'rgba(127, 0, 255, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: maxScore
                }
            }
        }
    });
}

// ===== HELPER FUNCTIONS =====
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} นาที ${secs} วินาที`;
}

// ===== EVENT LISTENERS =====
document.getElementById('startGameBtn').addEventListener('click', () => {
    const name = elements.playerName.value.trim();
    if (!name) {
        alert('กรุณาใส่ชื่อของคุณ');
        return;
    }
    
    gameState.playerName = name;
    showPage('subject');
});

document.getElementById('selectSubjectBtn').addEventListener('click', () => {
    const name = elements.playerName.value.trim();
    if (!name) {
        alert('กรุณาใส่ชื่อของคุณ');
        return;
    }
    
    gameState.playerName = name;
    showPage('subject');
});

document.getElementById('viewStatsBtn').addEventListener('click', () => {
    loadStatistics();
    showPage('stats');
});

// Subject selection
document.querySelectorAll('.subject-card').forEach(card => {
    card.addEventListener('click', () => {
        gameState.currentSubject = card.dataset.subject;
        showPage('questionCount');
    });
});

// Question count selection
document.querySelectorAll('.count-btn').forEach(button => {
    button.addEventListener('click', () => {
        gameState.questionCount = parseInt(button.dataset.count);
        startGame();
    });
});

// Navigation buttons
document.getElementById('backToHomeBtn').addEventListener('click', () => showPage('home'));
document.getElementById('backToSubjectBtn').addEventListener('click', () => showPage('subject'));
document.getElementById('backToHomeFromResultBtn').addEventListener('click', () => showPage('home'));
document.getElementById('backToHomeFromStatsBtn').addEventListener('click', () => showPage('home'));
document.getElementById('playAgainBtn').addEventListener('click', () => showPage('subject'));

// Share functionality
document.getElementById('shareResultBtn').addEventListener('click', () => {
    const text = `ฉันทำคะแนน ${gameState.score} คะแนนในเกม TMV ตอบคำถาม ชุมนุม ICT! ลองเล่นดูสิ!`;
    if (navigator.share) {
        navigator.share({
            title: 'TMV ตอบคำถาม ชุมนุม ICT',
            text: text
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text).then(() => {
            alert('คัดลอกลิงก์แล้ว!');
        });
    }
});

// Theme toggle
document.getElementById('themeToggle').addEventListener('click', () => {
    const body = document.body;
    const icon = document.querySelector('.theme-icon');
    
    if (gameState.theme === 'dark') {
        body.classList.add('neon-theme');
        gameState.theme = 'neon';
        icon.textContent = '☀️';
    } else {
        body.classList.remove('neon-theme');
        gameState.theme = 'dark';
        icon.textContent = '🌙';
    }
    
    // Save theme preference
    localStorage.setItem('quizTheme', gameState.theme);
});

// Sound toggle
document.getElementById('soundToggle').addEventListener('click', () => {
    gameState.soundEnabled = !gameState.soundEnabled;
    const icon = document.querySelector('.sound-icon');
    icon.textContent = gameState.soundEnabled ? '🔊' : '🔇';
    
    // Save sound preference
    localStorage.setItem('quizSound', gameState.soundEnabled);
});

// ===== INITIALIZATION =====
function init() {
    // Load saved preferences
    const savedTheme = localStorage.getItem('quizTheme') || 'dark';
    const savedSound = localStorage.getItem('quizSound') === 'true';
    
    gameState.theme = savedTheme;
    gameState.soundEnabled = savedSound;
    
    // Apply theme
    if (savedTheme === 'neon') {
        document.body.classList.add('neon-theme');
        document.querySelector('.theme-icon').textContent = '☀️';
    }
    
    // Apply sound setting
    if (!savedSound) {
        document.querySelector('.sound-icon').textContent = '🔇';
    }
    
    // Focus on name input
    elements.playerName.focus();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Game error:', e.error);
    // Could show user-friendly error message here
});