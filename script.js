// State management
let currentPhase = 1;
let completedExercises = 0;
let independentScore = 0;
let answeredIndependent = new Set();
let independentAnswers = {};

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Shuffle all choice buttons in guided and independent practice
function shuffleAllChoices() {
    // Shuffle guided practice choices
    document.querySelectorAll('.step-container .choices, .exercise-container .choices').forEach(choicesContainer => {
        const buttons = Array.from(choicesContainer.querySelectorAll('.choice-btn'));
        shuffleArray(buttons);
        buttons.forEach(btn => choicesContainer.appendChild(btn));
    });

    // Shuffle independent practice choices
    document.querySelectorAll('.independent-problem .choices').forEach(choicesContainer => {
        const buttons = Array.from(choicesContainer.querySelectorAll('.choice-btn'));
        shuffleArray(buttons);
        buttons.forEach(btn => choicesContainer.appendChild(btn));
    });
}

// Phase navigation
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase++;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase--;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

function updatePhaseDots() {
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

// Exercise 1 functions - Identifying from a Table (Proportional)
function checkStep1Ex1(answer) {
    const resultEl = document.getElementById('ex1-result1');
    const buttons = document.querySelectorAll('#ex1-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 10/2 = 5';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step1').classList.remove('active');
            document.getElementById('ex1-step2').classList.remove('hidden');
            document.getElementById('ex1-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Try again. 10 ÷ 2 = 5';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex1(answer) {
    const resultEl = document.getElementById('ex1-result2');
    const buttons = document.querySelectorAll('#ex1-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 20/4 = 5';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step2').classList.remove('active');
            document.getElementById('ex1-step3').classList.remove('hidden');
            document.getElementById('ex1-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '20 ÷ 4 = 5';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex1(answer) {
    const resultEl = document.getElementById('ex1-result3');
    const buttons = document.querySelectorAll('#ex1-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 30/6 = 5';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step3').classList.remove('active');
            document.getElementById('ex1-step4').classList.remove('hidden');
            document.getElementById('ex1-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '30 ÷ 6 = 5';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex1(answer) {
    const resultEl = document.getElementById('ex1-result4');
    const buttons = document.querySelectorAll('#ex1-step4 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! All ratios are equal (5), so it\'s proportional!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step4').classList.remove('active');
            document.getElementById('ex1-step5').classList.remove('hidden');
            document.getElementById('ex1-step5').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'When all ratios are equal, the relationship is proportional.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 2 functions - Non-Proportional Table
function checkStep1Ex2(answer) {
    const resultEl = document.getElementById('ex2-result1');
    const buttons = document.querySelectorAll('#ex2-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 4/1 = 4';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step1').classList.remove('active');
            document.getElementById('ex2-step2').classList.remove('hidden');
            document.getElementById('ex2-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '4 ÷ 1 = 4';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex2(answer) {
    const resultEl = document.getElementById('ex2-result2');
    const buttons = document.querySelectorAll('#ex2-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 6/2 = 3';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step2').classList.remove('active');
            document.getElementById('ex2-step3').classList.remove('hidden');
            document.getElementById('ex2-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '6 ÷ 2 = 3';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex2(answer) {
    const resultEl = document.getElementById('ex2-result3');
    const buttons = document.querySelectorAll('#ex2-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 4 ≠ 3, so the ratios are different.';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step3').classList.remove('active');
            document.getElementById('ex2-step4').classList.remove('hidden');
            document.getElementById('ex2-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '4 and 3 are different numbers.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex2(answer) {
    const resultEl = document.getElementById('ex2-result4');
    const buttons = document.querySelectorAll('#ex2-step4 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Unequal ratios means NOT proportional.';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step4').classList.remove('active');
            document.getElementById('ex2-step5').classList.remove('hidden');
            document.getElementById('ex2-step5').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'For proportional relationships, all ratios must be equal.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 3 functions - Identifying from an Equation
function checkStep1Ex3(answer) {
    const resultEl = document.getElementById('ex3-result1');
    const buttons = document.querySelectorAll('#ex3-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! y = 4(0) + 3 = 3';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step1').classList.remove('active');
            document.getElementById('ex3-step2').classList.remove('hidden');
            document.getElementById('ex3-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'y = 4(0) + 3 = 0 + 3 = 3';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex3(answer) {
    const resultEl = document.getElementById('ex3-result2');
    const buttons = document.querySelectorAll('#ex3-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! y = 7(0) = 0. This passes through the origin!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step2').classList.remove('active');
            document.getElementById('ex3-step3').classList.remove('hidden');
            document.getElementById('ex3-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'y = 7(0) = 0';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex3(answer) {
    const resultEl = document.getElementById('ex3-result3');
    const buttons = document.querySelectorAll('#ex3-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! y = 0 - 5 = -5';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step3').classList.remove('active');
            document.getElementById('ex3-step4').classList.remove('hidden');
            document.getElementById('ex3-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'y = 0 - 5 = -5';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex3(answer) {
    const resultEl = document.getElementById('ex3-result4');
    const buttons = document.querySelectorAll('#ex3-step4 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! y = 7x passes through (0,0) - it\'s proportional!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step4').classList.remove('active');
            document.getElementById('ex3-step5').classList.remove('hidden');
            document.getElementById('ex3-step5').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Only y = 7x has form y = kx and passes through origin.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 4 functions - Real-World Application
function checkStep1Ex4(answer) {
    const resultEl = document.getElementById('ex4-result1');
    const buttons = document.querySelectorAll('#ex4-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 0 pounds × $2 = $0';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step1').classList.remove('active');
            document.getElementById('ex4-step2').classList.remove('hidden');
            document.getElementById('ex4-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '0 pounds at $2/pound = $0';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex4(answer) {
    const resultEl = document.getElementById('ex4-result2');
    const buttons = document.querySelectorAll('#ex4-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 3 pounds × $2 = $6';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step2').classList.remove('active');
            document.getElementById('ex4-step3').classList.remove('hidden');
            document.getElementById('ex4-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '3 × $2 = $6';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex4(answer) {
    const resultEl = document.getElementById('ex4-result3');
    const buttons = document.querySelectorAll('#ex4-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Cost = $2 × pounds, or y = 2x';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step3').classList.remove('active');
            document.getElementById('ex4-step4').classList.remove('hidden');
            document.getElementById('ex4-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'y = 2x (cost = rate × quantity)';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex4(answer) {
    const resultEl = document.getElementById('ex4-result4');
    const buttons = document.querySelectorAll('#ex4-step4 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! y = 2x passes through origin with no initial fee.';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step4').classList.remove('active');
            document.getElementById('ex4-step5').classList.remove('hidden');
            document.getElementById('ex4-step5').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'y = 2x is proportional (form y = kx, no added constant).';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Complete exercise and show next
function completeExercise(exerciseNum) {
    completedExercises++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises complete
        document.getElementById('phase3Next').disabled = false;
    }
}

// Correct answers for all 20 questions
const correctAnswers = {
    1: 'y = 5x',
    2: '(0, 0)',
    3: 'Constant of proportionality',
    4: '4',
    5: 'Yes (all ratios = 4)',
    6: 'All proportional relationships are linear',
    7: 'No (has initial fee)',
    8: '0',
    9: 'No (5 ≠ 3.5)',
    10: 'Yes (same as y = 3x)',
    11: '100 miles',
    12: 'Yes (y = kx form)',
    13: '8',
    14: 'No (doesn\'t pass through origin)',
    15: '30',
    16: 'Has a non-zero y-intercept',
    17: 'y = 3x',
    18: '3',
    19: 'Yes (k can be negative)',
    20: 'Yes (y = 12x, no extra fees)'
};

const TOTAL_QUESTIONS = 20;

// Independent practice
function checkIndependent(questionNum, answer) {
    if (answeredIndependent.has(questionNum)) return;

    answeredIndependent.add(questionNum);
    const resultEl = document.getElementById(`ind${questionNum}-result`);
    const buttons = document.querySelectorAll(`.independent-problem:nth-child(${questionNum + 1}) .choice-btn`);

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        independentScore++;
        resultEl.textContent = '✓ Correct!';
        resultEl.className = 'result-inline correct';
        independentAnswers[questionNum] = { correct: true };
    } else {
        resultEl.textContent = `✗ Correct answer: ${correctAnswers[questionNum]}`;
        resultEl.className = 'result-inline incorrect';
        independentAnswers[questionNum] = { correct: false };
    }

    document.getElementById('independentScore').textContent = independentScore;

    if (answeredIndependent.size === TOTAL_QUESTIONS) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
        document.getElementById('phase4Next').disabled = false;
        updateFinalResults();
    }
}

// Update final results in Phase 5
function updateFinalResults() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/${4 + TOTAL_QUESTIONS}`;
}

// Print functions
function printWorksheet() {
    window.print();
}

function printResults() {
    // Prepare print content
    let resultsHTML = '';

    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const answered = independentAnswers[i];
        const status = answered ? (answered.correct ? '✓ Correct' : '✗ Incorrect') : 'Not answered';
        resultsHTML += `<p>Question ${i}: ${status} (Answer: ${correctAnswers[i]})</p>`;
    }

    document.getElementById('printIndependentResults').innerHTML = resultsHTML;
    document.getElementById('printFinalScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    document.getElementById('printPercentage').textContent = `${Math.round((independentScore/TOTAL_QUESTIONS) * 100)}%`;
    document.getElementById('printResults').style.display = 'block';

    window.print();
}

// Restart lesson
function restartLesson() {
    // Reset state
    currentPhase = 1;
    completedExercises = 0;
    independentScore = 0;
    answeredIndependent = new Set();
    independentAnswers = {};

    // Reset UI
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset guided practice - all exercises have 5 steps
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exercise${i}`).style.display = i === 1 ? 'block' : 'none';

        for (let j = 1; j <= 5; j++) {
            const stepEl = document.getElementById(`ex${i}-step${j}`);
            if (stepEl) {
                if (j === 1) {
                    stepEl.classList.add('visible', 'active');
                    stepEl.classList.remove('hidden');
                } else {
                    stepEl.classList.remove('visible', 'active');
                    stepEl.classList.add('hidden');
                }
            }

            const resultEl = document.getElementById(`ex${i}-result${j}`);
            if (resultEl) {
                resultEl.textContent = '';
                resultEl.className = 'result-badge';
            }
        }

        const buttons = document.querySelectorAll(`#exercise${i} .choice-btn`);
        buttons.forEach(btn => btn.disabled = false);
    }

    document.getElementById('phase3Next').disabled = true;

    // Reset independent practice
    document.getElementById('independentScore').textContent = '0';
    document.querySelectorAll('.independent-problem .choice-btn').forEach(btn => btn.disabled = false);
    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const resultEl = document.getElementById(`ind${i}-result`);
        if (resultEl) {
            resultEl.textContent = '';
            resultEl.className = 'result-inline';
        }
    }
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase4Next').disabled = true;

    updateProgress();
    updatePhaseDots();
    shuffleAllChoices();
    window.scrollTo(0, 0);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updatePhaseDots();
    shuffleAllChoices();

    // Add click handlers to phase dots
    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const phase = parseInt(this.getAttribute('data-phase'));
            if (phase <= currentPhase || this.classList.contains('completed')) {
                document.getElementById(`phase${currentPhase}`).classList.remove('active');
                currentPhase = phase;
                document.getElementById(`phase${currentPhase}`).classList.add('active');
                updateProgress();
                updatePhaseDots();
                window.scrollTo(0, 0);
            }
        });
    });
});
