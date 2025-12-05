// Opções de resposta para adivinhas (sempre as mesmas)
const riddleAnswers = ["Crosta", "Manto", "Núcleo externo", "Núcleo interno"];

// Função auxiliar para criar perguntas de adivinhas
function createRiddleQuestion(question, correctAnswer) {
    const correctIndex = riddleAnswers.indexOf(correctAnswer);
    if (correctIndex === -1) {
        console.error('Resposta não encontrada:', correctAnswer, 'Pergunta:', question);
    }
    return {
        question: question,
        answers: [...riddleAnswers],
        correct: correctIndex
    };
}

// Perguntas do Quiz - Apenas Adivinhas
const questions = {
    'adivinhas-facil': [
        createRiddleQuestion("Sou a camada onde você vive e pisa todos os dias. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou a camada mais fina da Terra. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou o \"chão\" de todos os continentes e oceanos. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou quente e espesso, mas não sou o núcleo. Quem sou?", "Manto"),
        createRiddleQuestion("Sou feito de rocha quente que se movimenta devagar. Quem sou?", "Manto"),
        createRiddleQuestion("Sou responsável pelo movimento das placas tectônicas. Quem sou?", "Manto"),
        createRiddleQuestion("Sou líquido e muito quente, feito de ferro e níquel. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Sou uma camada que gera o campo magnético da Terra. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Sou tão quente que o metal fica derretido dentro de mim. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Sou sólido, mesmo sendo o mais quente de todos. Quem sou?", "Núcleo interno"),
        createRiddleQuestion("Sou a camada mais profunda da Terra. Quem sou?", "Núcleo interno"),
        createRiddleQuestion("Sou uma bola sólida de ferro e níquel. Quem sou?", "Núcleo interno")
    ],
    'adivinhas-medio': [
        createRiddleQuestion("Sou rígida em alguns lugares, rachada em outros, e flutuo sobre o manto. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou a camada que libera magma em erupções. Quem sou?", "Manto"),
        createRiddleQuestion("Sou a maior camada da Terra em volume. Quem sou?", "Manto"),
        createRiddleQuestion("Estou entre o manto e o núcleo interno. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Sou líquido e fico girando como uma sopa metálica quente. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Sou sólido por causa da pressão gigantesca, mesmo estando super quente. Quem sou?", "Núcleo interno"),
        createRiddleQuestion("Sou dividida em placas que se encaixam como um quebra-cabeça. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou tão espesso que represento mais da metade do planeta. Quem sou?", "Manto")
    ],
    'adivinhas-dificil': [
        createRiddleQuestion("Sou responsável pelo vulcanismo e pelo calor que vem de dentro da Terra. Quem sou?", "Manto"),
        createRiddleQuestion("Sou a camada que derrete meteoros antes de chegarem ao solo. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou quase todo feito de ferro derretido em movimento constante. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Sou tão denso que minha pressão é maior que a de qualquer outro lugar da Terra. Quem sou?", "Núcleo interno"),
        createRiddleQuestion("Sou a camada que inicia ondas sísmicas que revelam como é o interior do planeta. Quem sou?", "Núcleo interno"),
        createRiddleQuestion("Sou o responsável por mover continentes ao longo de milhões de anos. Quem sou?", "Manto"),
        createRiddleQuestion("Sou estreita nos continentes e muito mais fina nos oceanos. Quem sou?", "Crosta"),
        createRiddleQuestion("Sou um mar metálico em movimento, criando correntes elétricas e magnéticas. Quem sou?", "Núcleo externo"),
        createRiddleQuestion("Mesmo sendo sólido, posso vibrar durante grandes terremotos. Quem sou?", "Núcleo interno"),
        createRiddleQuestion("Sou a camada que separa a vida da rocha derretida logo abaixo. Quem sou?", "Crosta")
    ]
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let currentDifficulty = 'adivinhas-facil';
let answerSelected = false;

function startQuiz(difficulty) {
    currentDifficulty = difficulty;
    currentQuestions = [...questions[difficulty]];
    currentQuestionIndex = 0;
    score = 0;
    answerSelected = false;
    
    // Verificar se há perguntas
    if (!currentQuestions || currentQuestions.length === 0) {
        console.error('Nenhuma pergunta encontrada para:', difficulty);
        return;
    }
    
    // Embaralhar perguntas
    shuffleArray(currentQuestions);
    
    // Mostrar tela do quiz
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('quizScreen').classList.remove('hidden');
    document.getElementById('resultScreen').classList.add('hidden');
    
    // Atualizar badge de dificuldade
    const badge = document.getElementById('difficultyBadge');
    if (difficulty === 'adivinhas-facil') {
        badge.textContent = 'Adivinhas - Fácil';
        badge.className = 'difficulty-badge adivinhas-facil';
    } else if (difficulty === 'adivinhas-medio') {
        badge.textContent = 'Adivinhas - Médio';
        badge.className = 'difficulty-badge adivinhas-medio';
    } else if (difficulty === 'adivinhas-dificil') {
        badge.textContent = 'Adivinhas - Difícil';
        badge.className = 'difficulty-badge adivinhas-dificil';
    }
    
    showQuestion();
}

function showQuestion() {
    if (!currentQuestions || currentQuestions.length === 0) {
        console.error('Nenhuma pergunta disponível');
        return;
    }
    
    if (currentQuestionIndex >= currentQuestions.length) {
        console.error('Índice de pergunta inválido');
        return;
    }
    
    answerSelected = false;
    const question = currentQuestions[currentQuestionIndex];
    
    if (!question) {
        console.error('Pergunta não encontrada no índice:', currentQuestionIndex);
        return;
    }
    
    // Atualizar número da pergunta
    document.getElementById('questionNumber').textContent = 
        `${currentQuestionIndex + 1} / ${currentQuestions.length}`;
    
    // Atualizar barra de progresso
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Mostrar pergunta
    document.getElementById('questionText').textContent = question.question;
    
    // Criar botões de resposta
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    if (!question.answers || question.answers.length === 0) {
        console.error('Nenhuma resposta disponível para a pergunta');
        return;
    }
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        answersContainer.appendChild(button);
    });
    
    // Esconder botão próximo
    document.getElementById('nextButton').classList.add('hidden');
}

function selectAnswer(selectedIndex) {
    if (answerSelected) return;
    
    answerSelected = true;
    const question = currentQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    
    // Desabilitar todos os botões
    buttons.forEach(btn => btn.classList.add('disabled'));
    
    // Marcar resposta correta e incorreta
    buttons[question.correct].classList.add('correct');
    
    if (selectedIndex !== question.correct) {
        buttons[selectedIndex].classList.add('incorrect');
    } else {
        score++;
    }
    
    // Mostrar botão próximo
    document.getElementById('nextButton').classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    // Esconder tela do quiz
    document.getElementById('quizScreen').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');
    
    // Mostrar pontuação
    document.getElementById('scoreNumber').textContent = score;
    document.getElementById('scoreTotal').textContent = ` / ${currentQuestions.length}`;
    
    // Mensagem baseada na pontuação
    const percentage = (score / currentQuestions.length) * 100;
    let title = '';
    let text = '';
    
    if (percentage === 100) {
        title = '🎉 Perfeito!';
        text = 'Você acertou todas as perguntas! Você é um expert em geologia!';
    } else if (percentage >= 80) {
        title = '🌟 Excelente!';
        text = 'Você tem um ótimo conhecimento sobre as camadas da Terra!';
    } else if (percentage >= 60) {
        title = '👍 Bom trabalho!';
        text = 'Você conhece bem as camadas da Terra, mas pode melhorar!';
    } else if (percentage >= 40) {
        title = '📚 Continue estudando!';
        text = 'Você acertou algumas perguntas. Continue aprendendo!';
    } else {
        title = '💪 Não desista!';
        text = 'Continue estudando sobre as camadas da Terra!';
    }
    
    document.getElementById('resultTitle').textContent = title;
    document.getElementById('scoreText').textContent = text;
}

function restartQuiz() {
    // Voltar para tela inicial
    document.getElementById('startScreen').classList.remove('hidden');
    document.getElementById('quizScreen').classList.add('hidden');
    document.getElementById('resultScreen').classList.add('hidden');
    
    // Resetar variáveis
    currentQuestionIndex = 0;
    score = 0;
    answerSelected = false;
}

// Função para embaralhar array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

