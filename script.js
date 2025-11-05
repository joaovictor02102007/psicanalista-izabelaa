// Variáveis para controlar o comportamento do header
let lastScrollY = window.scrollY; // Armazena a última posição de scroll

// 1. Navegação Suave (Smooth Scroll)
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); 

        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth' 
        });
    });
});

// 2. Ação do Botão "Agende sua Consulta"
const callToActionButton = document.querySelector('.call-to-action');

if (callToActionButton) { 
    callToActionButton.addEventListener('click', () => {
        document.querySelector('#contato').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// 3. Validação e Simulação de Envio do Formulário de Contato
const contactForm = document.getElementById('contactForm');

// Referências para o Alerta Personalizado
const customAlert = document.getElementById('customAlert');
const customAlertMessage = document.getElementById('customAlertMessage');
const closeAlertBtn = document.querySelector('.close-alert-btn');

// Função para exibir mensagem de erro no campo
function showError(input, message) {
    const formGroup = input.parentElement;
    const errorMessageSpan = formGroup.querySelector('.error-message');
    formGroup.classList.add('invalid');
    errorMessageSpan.textContent = message;
    input.setAttribute('aria-invalid', 'true');
}

// Função para limpar mensagem de erro no campo
function clearError(input) {
    const formGroup = input.parentElement;
    const errorMessageSpan = formGroup.querySelector('.error-message');
    formGroup.classList.remove('invalid');
    errorMessageSpan.textContent = '';
    input.setAttribute('aria-invalid', 'false');
}

// Função para mostrar o alerta personalizado
function showCustomAlert(message) { 
    customAlertMessage.textContent = message;
    customAlert.classList.add('show');

    // Adiciona listener para fechar ao clicar fora
    customAlert.addEventListener('click', function handler(e) {
        if (e.target === customAlert) { // Se o clique foi no fundo escuro
            hideCustomAlert();
            customAlert.removeEventListener('click', handler); // Remove o listener para não acumular
        }
    });
}

// Função para esconder o alerta personalizado
function hideCustomAlert() {
    customAlert.classList.remove('show');
}

// Listener para o botão de fechar do alerta (o 'x')
if (closeAlertBtn) {
    closeAlertBtn.addEventListener('click', hideCustomAlert);
}

// Listener para a tecla ESC para fechar o alerta
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && customAlert.classList.contains('show')) {
        hideCustomAlert();
    }
});


// Adiciona listeners para validação em tempo real nos campos do formulário
if (contactForm) {
    const nameInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const messageTextarea = document.getElementById('mensagem');

    // Validação ao digitar
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') {
            clearError(nameInput);
        }
    });

    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() !== '' && emailInput.checkValidity()) {
            clearError(emailInput);
        }
    });

    messageTextarea.addEventListener('input', () => {
        if (messageTextarea.value.trim() !== '') {
            clearError(messageTextarea);
        }
    });

    // Evento de envio do formulário
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Impede o envio padrão do formulário

        let isValid = true;

        // Validação do Nome
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Por favor, digite seu nome.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Validação do E-mail
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Por favor, digite seu e-mail.');
            isValid = false;
        } else if (!emailInput.checkValidity()) { // Valida formato de email
            showError(emailInput, 'Por favor, digite um e-mail válido.');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Validação da Mensagem
        if (messageTextarea.value.trim() === '') {
            showError(messageTextarea, 'Por favor, digite sua mensagem.');
            isValid = false;
        } else {
            clearError(messageTextarea);
        }

        if (isValid) {
            // Se o formulário é válido, mostra o alerta de sucesso
            showCustomAlert('Mensagem enviada com sucesso!'); 
            console.log('Dados do Formulário Enviados:', {
                nome: nameInput.value.trim(),
                email: emailInput.value.trim(),
                telefone: document.getElementById('telefone').value.trim(),
                mensagem: messageTextarea.value.trim()
            });

            contactForm.reset(); // Limpa o formulário após o "envio"
            
        } else {
            // Se houver erros, rola para o primeiro campo com erro para o usuário ver
            const firstInvalidField = document.querySelector('.form-group.invalid input, .form-group.invalid textarea');
            if (firstInvalidField) {
                firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
}

// 4. Script: Fechar a Div Hero (Mensagem de Boas-Vindas)
const closeHeroButton = document.querySelector('.close-hero-btn');
const mainHeroSection = document.getElementById('mainHero');

if (closeHeroButton && mainHeroSection) {
    closeHeroButton.addEventListener('click', () => {
        mainHeroSection.classList.add('closed'); 
    });
}

// 5. SCRIPT: Esconder/Mostrar Header ao Rolar
const header = document.querySelector('header'); // Seleciona o header

window.addEventListener('scroll', () => {
    // Pega a posição atual do scroll vertical
    const currentScrollY = window.scrollY;

    // Condição para esconder o header:
    // 1. Se estiver rolando para baixo (currentScrollY > lastScrollY)
    // 2. E se o scroll passou de um certo ponto (ex: 100px para não esconder imediatamente ao carregar)
    // 3. E o header ainda não está escondido
    if (currentScrollY > lastScrollY && currentScrollY > 100 && !header.classList.contains('hidden')) {
        header.classList.add('hidden');
    } 
    // Condição para mostrar o header:
    // 1. Se estiver rolando para cima (currentScrollY < lastScrollY)
    // 2. E o header está escondido
    else if (currentScrollY < lastScrollY && header.classList.contains('hidden')) {
        header.classList.remove('hidden');
    }

    // Atualiza a última posição de scroll
    lastScrollY = currentScrollY;
});

// 6. SCRIPT: Expandir/Contrair Seção "Sobre Mim"
const toggleAboutButton = document.querySelector('.toggle-about-btn');
const aboutMoreContent = document.querySelector('.about-more-content');

if (toggleAboutButton && aboutMoreContent) {
    let isContentVisible = false; 
    
    function toggleAboutSection() {
        if (isContentVisible) {
            aboutMoreContent.classList.remove('visible-content');
            aboutMoreContent.classList.add('hidden-content');
            toggleAboutButton.innerHTML = 'Ver Mais <i class="fas fa-chevron-down"></i>'; 
            toggleAboutButton.classList.remove('active'); 
        } else {
            aboutMoreContent.classList.remove('hidden-content');
            aboutMoreContent.classList.add('visible-content');
            toggleAboutButton.innerHTML = 'Ver Menos <i class="fas fa-chevron-up"></i>'; 
            toggleAboutButton.classList.add('active'); 
        }
        isContentVisible = !isContentVisible; 
    }

    toggleAboutButton.addEventListener('click', toggleAboutSection);
}
 document.getElementById('contactForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário
           const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;
        const telefone = document.getElementById('telefone').value;
             // Monta a mensagem
        const mensagemWhatsApp = `
            Nova mensagem do formulário:
            Nome: ${nome}
            Email: ${email}
            Mensagem: ${mensagem}
            Telefone: ${telefone}
        `;

        // Codifica a mensagem para a URL
        const mensagemCodificada = encodeURIComponent(mensagemWhatsApp);

        // Seu número de WhatsApp (substitua pelo seu número real, incluindo o código do país)
        const numeroWhatsApp = '5581986276500'; // Exemplo: número do pernambuco

        // Constrói a URL do WhatsApp
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;

        // Abre o WhatsApp
        window.open(urlWhatsApp, '_blank');
    }); 