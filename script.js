// Greek Language Exercise App
class GreekExerciseApp {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.streak = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.totalQuestions = 10;
        this.currentDifficulty = 'beginner';
        this.selectedAnswer = null;
        this.isAnswered = false;
        
        this.questions = this.generateQuestions();
        this.initializeEventListeners();
    }

    generateQuestions() {
        const questionSets = {
            beginner: [
                {
                    type: 'translation',
                    question: 'What does "Γεια σας" mean in English?',
                    options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
                    correct: 0,
                    explanation: '"Γεια σας" is a formal way to say "Hello" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'How do you say "Thank you" in Greek?',
                    options: ['Ευχαριστώ', 'Συγνώμη', 'Παρακαλώ', 'Αντίο'],
                    correct: 0,
                    explanation: '"Ευχαριστώ" means "Thank you" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'What is the Greek word for "water"?',
                    options: ['Νερό', 'Ψωμί', 'Γάλα', 'Καφές'],
                    correct: 0,
                    explanation: '"Νερό" is the Greek word for "water".'
                },
                {
                    type: 'translation',
                    question: 'How do you say "Good morning" in Greek?',
                    options: ['Καλημέρα', 'Καλησπέρα', 'Καληνύχτα', 'Καλό απόγευμα'],
                    correct: 0,
                    explanation: '"Καλημέρα" means "Good morning" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'What does "Ναι" mean?',
                    options: ['Yes', 'No', 'Maybe', 'Never'],
                    correct: 0,
                    explanation: '"Ναι" means "Yes" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'How do you say "house" in Greek?',
                    options: ['Σπίτι', 'Αυτοκίνητο', 'Βιβλίο', 'Τραπέζι'],
                    correct: 0,
                    explanation: '"Σπίτι" is the Greek word for "house".'
                },
                {
                    type: 'translation',
                    question: 'What is the Greek word for "family"?',
                    options: ['Οικογένεια', 'Φίλος', 'Δάσκαλος', 'Γιατρός'],
                    correct: 0,
                    explanation: '"Οικογένεια" means "family" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'How do you say "I love you" in Greek?',
                    options: ['Σ\' αγαπώ', 'Σε μισώ', 'Σε θυμάμαι', 'Σε βλέπω'],
                    correct: 0,
                    explanation: '"Σ\' αγαπώ" means "I love you" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'What does "Παρακαλώ" mean?',
                    options: ['Please', 'Thank you', 'Sorry', 'Excuse me'],
                    correct: 0,
                    explanation: '"Παρακαλώ" means "Please" in Greek.'
                },
                {
                    type: 'translation',
                    question: 'How do you say "food" in Greek?',
                    options: ['Φαγητό', 'Νερό', 'Αέρας', 'Φωτιά'],
                    correct: 0,
                    explanation: '"Φαγητό" is the Greek word for "food".'
                }
            ],
            intermediate: [
                {
                    type: 'grammar',
                    question: 'Which is the correct form of "I am" in Greek?',
                    options: ['Είμαι', 'Είσαι', 'Είναι', 'Είμαστε'],
                    correct: 0,
                    explanation: '"Είμαι" is the first person singular form of "to be" in Greek.'
                },
                {
                    type: 'grammar',
                    question: 'What is the plural form of "σπίτι" (house)?',
                    options: ['Σπίτια', 'Σπίτιες', 'Σπίτους', 'Σπίτων'],
                    correct: 0,
                    explanation: '"Σπίτια" is the plural form of "σπίτι" (house).'
                },
                {
                    type: 'translation',
                    question: 'What does "Καλησπέρα" mean?',
                    options: ['Good evening', 'Good morning', 'Good night', 'Good afternoon'],
                    correct: 0,
                    explanation: '"Καλησπέρα" means "Good evening" in Greek.'
                },
                {
                    type: 'grammar',
                    question: 'Which article goes with "άντρας" (man)?',
                    options: ['Ο', 'Η', 'Το', 'Οι'],
                    correct: 0,
                    explanation: '"Ο" is the masculine definite article used with "άντρας".'
                },
                {
                    type: 'translation',
                    question: 'How do you say "I don\'t understand" in Greek?',
                    options: ['Δεν καταλαβαίνω', 'Δεν ξέρω', 'Δεν θυμάμαι', 'Δεν μπορώ'],
                    correct: 0,
                    explanation: '"Δεν καταλαβαίνω" means "I don\'t understand" in Greek.'
                },
                {
                    type: 'grammar',
                    question: 'What is the feminine form of "καλός" (good)?',
                    options: ['Καλή', 'Καλό', 'Καλοί', 'Καλές'],
                    correct: 0,
                    explanation: '"Καλή" is the feminine form of "καλός" (good).'
                },
                {
                    type: 'translation',
                    question: 'What does "Πού είσαι;" mean?',
                    options: ['Where are you?', 'How are you?', 'What are you?', 'When are you?'],
                    correct: 0,
                    explanation: '"Πού είσαι;" means "Where are you?" in Greek.'
                },
                {
                    type: 'grammar',
                    question: 'Which is correct: "Εγώ είμαι..." or "Εγώ είναι..."?',
                    options: ['Εγώ είμαι', 'Εγώ είναι', 'Both are correct', 'Neither is correct'],
                    correct: 0,
                    explanation: '"Εγώ είμαι" is correct. The verb must agree with the subject.'
                },
                {
                    type: 'translation',
                    question: 'How do you say "I am hungry" in Greek?',
                    options: ['Πεινάω', 'Διψάω', 'Κουράζομαι', 'Χαίρομαι'],
                    correct: 0,
                    explanation: '"Πεινάω" means "I am hungry" in Greek.'
                },
                {
                    type: 'grammar',
                    question: 'What is the correct way to say "the woman"?',
                    options: ['Η γυναίκα', 'Ο γυναίκα', 'Το γυναίκα', 'Οι γυναίκα'],
                    correct: 0,
                    explanation: '"Η γυναίκα" is correct. "Γυναίκα" is feminine, so it takes the feminine article "η".'
                }
            ],
            advanced: [
                {
                    type: 'grammar',
                    question: 'What is the correct form of "I will go" in Greek?',
                    options: ['Θα πάω', 'Θα πάς', 'Θα πάει', 'Θα πάμε'],
                    correct: 0,
                    explanation: '"Θα πάω" is the first person singular future form of "to go".'
                },
                {
                    type: 'translation',
                    question: 'What does "Αυτό είναι πολύ ενδιαφέρον" mean?',
                    options: ['This is very interesting', 'This is very boring', 'This is very difficult', 'This is very easy'],
                    correct: 0,
                    explanation: '"Αυτό είναι πολύ ενδιαφέρον" means "This is very interesting".'
                },
                {
                    type: 'grammar',
                    question: 'Which is the correct past tense of "τρώω" (I eat)?',
                    options: ['Έφαγα', 'Τρώω', 'Θα φάω', 'Τρώει'],
                    correct: 0,
                    explanation: '"Έφαγα" is the past tense form of "τρώω" (I eat).'
                },
                {
                    type: 'translation',
                    question: 'How do you say "I have been studying Greek for two years" in Greek?',
                    options: ['Μαθαίνω ελληνικά δύο χρόνια', 'Μάθακα ελληνικά δύο χρόνια', 'Θα μάθω ελληνικά δύο χρόνια', 'Μαθαίνω ελληνικά εδώ και δύο χρόνια'],
                    correct: 3,
                    explanation: '"Μαθαίνω ελληνικά εδώ και δύο χρόνια" expresses ongoing action with duration.'
                },
                {
                    type: 'grammar',
                    question: 'What is the correct subjunctive form of "να πάω" (to go)?',
                    options: ['Να πάω', 'Να πάς', 'Να πάει', 'All are correct'],
                    correct: 3,
                    explanation: 'All forms are correct subjunctive forms depending on the subject.'
                },
                {
                    type: 'translation',
                    question: 'What does "Αν είχα χρόνο, θα ταξίδευα" mean?',
                    options: ['If I had time, I would travel', 'If I have time, I will travel', 'When I had time, I traveled', 'If I will have time, I would travel'],
                    correct: 0,
                    explanation: 'This is a conditional sentence expressing a hypothetical situation.'
                },
                {
                    type: 'grammar',
                    question: 'Which is the correct passive voice form of "γράφω" (I write)?',
                    options: ['Γράφομαι', 'Γράφτηκα', 'Θα γραφτώ', 'All are correct'],
                    correct: 3,
                    explanation: 'All are correct passive forms in different tenses.'
                },
                {
                    type: 'translation',
                    question: 'How do you say "I wish I could speak Greek fluently" in Greek?',
                    options: ['Εύχομαι να μπορούσα να μιλάω ελληνικά άπταιστα', 'Θα ήθελα να μπορούσα να μιλάω ελληνικά άπταιστα', 'Αν μπορούσα να μιλάω ελληνικά άπταιστα', 'All are correct'],
                    correct: 3,
                    explanation: 'All expressions convey the same meaning with slightly different nuances.'
                },
                {
                    type: 'grammar',
                    question: 'What is the correct form of "I would have gone" in Greek?',
                    options: ['Θα είχα πάει', 'Θα πήγαινα', 'Θα πάω', 'Θα είχα πάει'],
                    correct: 0,
                    explanation: '"Θα είχα πάει" is the past conditional form.'
                },
                {
                    type: 'translation',
                    question: 'What does "Αν και δεν μιλάω ελληνικά καλά, προσπαθώ να βελτιωθώ" mean?',
                    options: ['Although I don\'t speak Greek well, I try to improve', 'If I don\'t speak Greek well, I will try to improve', 'Because I don\'t speak Greek well, I try to improve', 'When I don\'t speak Greek well, I try to improve'],
                    correct: 0,
                    explanation: '"Αν και" means "although" and introduces a concessive clause.'
                }
            ]
        };

        return questionSets[this.currentDifficulty] || questionSets.beginner;
    }

    initializeEventListeners() {
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startExercise();
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextQuestion();
        });

        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartExercise();
        });

        document.getElementById('new-exercise-btn').addEventListener('click', () => {
            this.newExercise();
        });

        // Difficulty selection
        document.querySelectorAll('input[name="difficulty"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.currentDifficulty = e.target.value;
            });
        });
    }

    startExercise() {
        this.currentDifficulty = document.querySelector('input[name="difficulty"]:checked').value;
        this.questions = this.generateQuestions();
        this.resetGame();
        
        document.getElementById('welcome-screen').classList.add('hidden');
        document.getElementById('exercise-screen').classList.remove('hidden');
        
        this.showQuestion();
    }

    resetGame() {
        this.currentQuestion = 0;
        this.score = 0;
        this.streak = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.selectedAnswer = null;
        this.isAnswered = false;
        
        this.updateScore();
        this.updateProgress();
    }

    showQuestion() {
        const question = this.questions[this.currentQuestion];
        const questionText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const feedback = document.getElementById('feedback');
        
        // Hide feedback
        feedback.classList.add('hidden');
        
        // Show question
        questionText.textContent = question.question;
        
        // Clear previous options
        optionsContainer.innerHTML = '';
        
        // Create options
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('button');
            optionElement.className = 'glass rounded-2xl p-6 text-left text-white hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:shadow-xl border border-white/20';
            optionElement.innerHTML = `
                <div class="flex items-center">
                    <div class="w-8 h-8 glass rounded-lg mr-4 flex items-center justify-center text-sm font-bold border border-white/20">
                        ${String.fromCharCode(65 + index)}
                    </div>
                    <span class="text-lg">${option}</span>
                </div>
            `;
            optionElement.addEventListener('click', () => this.selectAnswer(index));
            optionsContainer.appendChild(optionElement);
        });
        
        this.isAnswered = false;
        this.selectedAnswer = null;
    }

    selectAnswer(answerIndex) {
        if (this.isAnswered) return;
        
        this.selectedAnswer = answerIndex;
        this.isAnswered = true;
        
        const question = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('#options-container button');
        
        // Disable all options
        options.forEach(option => {
            option.disabled = true;
            option.classList.add('opacity-50', 'cursor-not-allowed');
        });
        
        // Check if correct
        const isCorrect = answerIndex === question.correct;
        
        if (isCorrect) {
            options[answerIndex].classList.add('bg-green-500/20', 'border-green-400', 'ring-2', 'ring-green-400');
            this.score += 10;
            this.streak++;
            this.correctAnswers++;
        } else {
            options[answerIndex].classList.add('bg-red-500/20', 'border-red-400', 'ring-2', 'ring-red-400');
            options[question.correct].classList.add('bg-green-500/20', 'border-green-400', 'ring-2', 'ring-green-400');
            this.streak = 0;
            this.incorrectAnswers++;
        }
        
        // Show feedback
        this.showFeedback(isCorrect, question.explanation);
        this.updateScore();
    }

    showFeedback(isCorrect, explanation) {
        const feedback = document.getElementById('feedback');
        const feedbackContent = document.getElementById('feedback-content');
        
        feedback.classList.remove('hidden');
        
        const icon = isCorrect ? 'fas fa-check-circle' : 'fas fa-times-circle';
        const message = isCorrect ? 'Excellent!' : 'Not quite right';
        const colorClass = isCorrect ? 'text-green-400' : 'text-red-400';
        const bgClass = isCorrect ? 'from-green-500 to-emerald-600' : 'from-red-500 to-pink-600';
        
        feedbackContent.innerHTML = `
            <div class="inline-flex items-center justify-center w-16 h-16 glass rounded-full mb-4 border border-white/20">
                <i class="${icon} text-2xl ${colorClass}"></i>
            </div>
            <div class="text-2xl font-bold ${colorClass} mb-4">${message}</div>
            <div class="text-gray-300 leading-relaxed">${explanation}</div>
        `;
    }

    nextQuestion() {
        this.currentQuestion++;
        
        if (this.currentQuestion >= this.totalQuestions) {
            this.showResults();
        } else {
            this.updateProgress();
            this.showQuestion();
        }
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.totalQuestions) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;
        document.getElementById('progress-text').textContent = `${this.currentQuestion + 1} / ${this.totalQuestions}`;
    }

    updateScore() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('streak').textContent = this.streak;
    }

    showResults() {
        document.getElementById('exercise-screen').classList.add('hidden');
        document.getElementById('results-screen').classList.remove('hidden');
        
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('correct-answers').textContent = this.correctAnswers;
        document.getElementById('incorrect-answers').textContent = this.incorrectAnswers;
    }

    restartExercise() {
        document.getElementById('results-screen').classList.add('hidden');
        document.getElementById('welcome-screen').classList.remove('hidden');
    }

    newExercise() {
        this.currentDifficulty = document.querySelector('input[name="difficulty"]:checked').value;
        this.questions = this.generateQuestions();
        this.resetGame();
        
        document.getElementById('results-screen').classList.add('hidden');
        document.getElementById('exercise-screen').classList.remove('hidden');
        
        this.showQuestion();
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new GreekExerciseApp();
});
