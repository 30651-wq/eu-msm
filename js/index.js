// Banco de respostas irônicas baseadas no seu perfil e ações
const logsDoSistema = {
    step1: [
        "> Analisando dados: Gustavo Zansavio, 16 anos. Jovem demais para saber o que é um disquete.",
        "> Status acadêmico: Sobrevivendo ao 2º ano do Ensino Médio de TI.",
        "> Desbloqueando módulo de Experiência Externa..."
    ],
    step2: [
        "> Registro Unicamp confirmado. Nível de intelecto subiu +10 pontos.",
        "> Usuário impressionado com a palestra da Unicamp. Compreensível.",
        "> Carregando inventário de habilidades do técnico..."
    ],
    step3: [
        "> Lógica de programação carregada. Rodando teste de sanidade no visitante.",
        "> Sistemas e Web prontos. Última barreira de segurança desfeita.",
        "> Liberando credenciais finais de contato..."
    ],
    irritado: [
        "> Você está mexendo muito o mouse. Ansiedade detetada.",
        "> Clicar freneticamente não vai fazer o código compilar mais rápido.",
        "> Atenção: Gustavo está estudando agora, não o faça perder tempo."
    ]
};

// Controle do Cursor Customizado Inteligente
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Detecta hover para aumentar o cursor nos elementos certos
const updateInteractions = () => {
    document.querySelectorAll('button, a, .skill-card').forEach(elem => {
        elem.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        elem.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
};
updateInteractions();

// Injeta texto dinâmico estilo hacker na tela lateral
function printLog(messages) {
    const container = document.getElementById('terminal-log');
    messages.forEach((msg, i) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.className = 'system-output';
            p.innerText = msg;
            container.appendChild(p);
            container.scrollTop = container.scrollHeight;
        }, i * 500);
    });
}

// Provocação se o usuário ficar muito tempo sem fazer nada
let tempoOcioso = setTimeout(() => {
    printLog(["> Alerta: Visitante paralisado. Ficou em choque com o currículo do Gustavo?"]);
}, 7000);

// Reseta cronômetro de provocação se ele interagir
document.addEventListener('click', () => {
    clearTimeout(tempoOcioso);
});

// Gerenciador de Passos/Seções
function validateStep(currentStep) {
    const currentSection = document.querySelector(`.step-section[data-step="${currentStep}"]`);
    const nextSection = document.querySelector(`.step-section[data-step="${currentStep + 1}"]`);
    const statusText = document.getElementById('status-text');

    if (nextSection) {
        // Dispara diálogos sarcásticos no terminal baseados na seção
        if (currentStep === 1) {
            printLog(logsDoSistema.step1);
            statusText.innerText = "VERIFICANDO HISTÓRICO ESCOLAR...";
        } else if (currentStep === 2) {
            printLog(logsDoSistema.step2);
            statusText.innerText = "MÓDULO UNICAMP VALIDADO";
        } else if (currentStep === 3) {
            printLog(logsDoSistema.step3);
            statusText.innerText = "FASE FINAL: CONTATO DIRETO";
        }

        // Animação de transição limpa e futurista
        currentSection.classList.remove('active');
        setTimeout(() => {
            currentSection.classList.add('locked');
            nextSection.classList.remove('locked');
            setTimeout(() => {
                nextSection.classList.add('active');
                updateInteractions(); // Atualiza os hovers nos novos elementos injetados
            }, 50);
        }, 400);
    }
}

// Microinterações secretas nas habilidades para zoar o visitante
document.querySelectorAll('.skill-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
        const skill = card.getAttribute('data-skill');
        if (skill === 'logica') printLog(["> Se IF/ELSE resolvesse a vida, Gustavo já estaria rico."]);
        if (skill === 'web') printLog(["> Alerta de CSS: Centralizar uma DIV ainda é o maior desafio humano."]);
        if (skill === 'hardware') printLog(["> Você tentou desligar e ligar de novo antes de entrar no site?"]);
    });
});