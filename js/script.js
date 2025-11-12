// EcoSaúde - Script principal

console.log('🌱 EcoSaúde - Site carregado com sucesso!');

// Função para rolagem suave
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona smooth scrolling para todos os links
    const links = document.querySelectorAll('a[href^="#"]');
    
    for (const link of links) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Animação para os cards
    const animateOnScroll = function() {
        const cards = document.querySelectorAll('.problem-item, .feature-card');
        
        cards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (cardPosition < screenPosition) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Configura animação inicial
    const cards = document.querySelectorAll('.problem-item, .feature-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Executa uma vez ao carregar
});

// Função para mostrar mensagem de sucesso
function showSuccessMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--verde-principal);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}
// EcoSaúde - Script simplificado para Pontos de Coleta

console.log('📍 Página de Pontos de Coleta carregada!');

document.addEventListener('DOMContentLoaded', function() {
    initializeCardInteractions();
    initializeSmoothAnimations();
});

// Interações com os Cards
function initializeCardInteractions() {
    const collectionCards = document.querySelectorAll('.collection-card');
    
    collectionCards.forEach(card => {
        card.addEventListener('click', function() {
            // Feedback visual ao clicar no card
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Animações suaves
function initializeSmoothAnimations() {
    const cards = document.querySelectorAll('.collection-card, .tip-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Adiciona animação CSS
const style = document.createElement('style');
style.textContent = `
    .collection-card, .tip-card {
        transition: all 0.3s ease !important;
    }
`;
document.head.appendChild(style);
// EcoSaúde - Script para Página de Pesquisa Simplificada

console.log('📊 Página de Pesquisa Simplificada carregada!');

document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    initializeCharacterCounters();
    initializeAnimations();
    initializeChartAnimations();
});

// Inicializa o formulário
function initializeForm() {
    const form = document.getElementById('research-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });
    
    // Animações para os cards de opção
    const optionCards = document.querySelectorAll('.option-card');
    optionCards.forEach(card => {
        card.addEventListener('click', function() {
            // Feedback visual
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Contadores de caracteres para textareas
function initializeCharacterCounters() {
    const textareas = document.querySelectorAll('textarea');
    
    textareas.forEach(textarea => {
        const counterId = textarea.id + '-count';
        const counter = document.getElementById(counterId);
        
        if (counter) {
            // Atualiza contador inicial
            counter.textContent = textarea.value.length;
            
            // Atualiza enquanto digita
            textarea.addEventListener('input', function() {
                const length = this.value.length;
                counter.textContent = length;
                
                // Altera cor baseada no número de caracteres
                if (length > 400) {
                    counter.style.color = '#FF6B6B';
                    counter.style.fontWeight = 'bold';
                } else if (length > 300) {
                    counter.style.color = '#FFA500';
                    counter.style.fontWeight = 'bold';
                } else {
                    counter.style.color = '';
                    counter.style.fontWeight = '';
                }
            });
        }
    });
}

// Animações de entrada
function initializeAnimations() {
    // Animação para os cards do formulário
    const formCards = document.querySelectorAll('.form-section-card');
    const resultsCards = document.querySelectorAll('.results-card, .chart-card, .conclusion-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.animation = 'slideInUp 0.6s ease-out';
            }
        });
    }, { threshold: 0.1 });
    
    // Aplica animação aos cards do formulário
    formCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Aplica animação aos cards de resultados
    resultsCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Animações para os gráficos
function initializeChartAnimations() {
    const chartFills = document.querySelectorAll('.chart-fill');
    
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0%';
                
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                    entry.target.style.transition = 'width 1.5s ease-in-out';
                }, 300);
            }
        });
    }, { threshold: 0.5 });
    
    chartFills.forEach(chart => {
        chartObserver.observe(chart);
    });
}

// Validação do formulário
function validateForm() {
    const requiredFields = document.querySelectorAll('input[required], select[required]');
    let isValid = true;
    let firstInvalidField = null;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            markFieldInvalid(field);
            isValid = false;
            
            if (!firstInvalidField) {
                firstInvalidField = field;
            }
        } else {
            markFieldValid(field);
        }
    });
    
    // Rola até o primeiro campo inválido
    if (firstInvalidField) {
        firstInvalidField.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        firstInvalidField.focus();
    }
    
    return isValid;
}

function markFieldInvalid(field) {
    field.style.borderColor = '#FF6B6B';
    field.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
    field.style.background = '#fff5f5';
}

function markFieldValid(field) {
    field.style.borderColor = '#4CAF50';
    field.style.boxShadow = '0 0 0 3px rgba(76, 175, 80, 0.1)';
    field.style.background = '#f8fff8';
}

// Envio do formulário
function submitForm() {
    const form = document.getElementById('research-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Feedback visual de envio
    submitBtn.innerHTML = '<span class="btn-icon">⏳</span> Enviando...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.8';
    
    // Simulação de envio (substituir por AJAX real)
    setTimeout(() => {
        showSuccessMessage();
        form.reset();
        resetCharacterCounters();
        resetFormStyles();
        
        // Restaura botão
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
        }, 1000);
        
    }, 2000);
}

function resetCharacterCounters() {
    const counters = document.querySelectorAll('.char-count span');
    counters.forEach(counter => {
        counter.textContent = '0';
        counter.style.color = '';
        counter.style.fontWeight = '';
    });
}

function resetFormStyles() {
    const fields = document.querySelectorAll('input, textarea, select');
    fields.forEach(field => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
        field.style.background = '';
    });
}

function showSuccessMessage() {
    // Remove mensagem anterior se existir
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Cria nova mensagem
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 20px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
        animation: slideInRight 0.5s ease-out;
        border-left: 4px solid #2E7D32;
        max-width: 400px;
    `;
    messageDiv.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 1.5rem;">🎉</span>
            <div>
                <strong style="display: block; margin-bottom: 5px;">Obrigado pela participação!</strong>
                <span style="font-size: 0.9rem; opacity: 0.9;">Sua resposta foi registrada com sucesso e ajudará a melhorar nossa cidade.</span>
            </div>
        </div>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remove a mensagem após 5 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOutRight 0.5s ease-in';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 500);
    }, 5000);
}

// Adiciona animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { 
            transform: translateX(100%); 
            opacity: 0; 
        }
        to { 
            transform: translateX(0); 
            opacity: 1; 
        }
    }
    
    @keyframes slideOutRight {
        from { 
            transform: translateX(0); 
            opacity: 1; 
        }
        to { 
            transform: translateX(100%); 
            opacity: 0; 
        }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .success-message {
        animation: slideInRight 0.5s ease-out;
    }
    
    /* Efeito de pulso para elementos importantes */
    .form-header {
        animation: pulse 2s ease-in-out;
    }
`;
document.head.appendChild(style);

// Melhoria de acessibilidade - foco nos campos
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('option-card')) {
            focusedElement.style.outline = '2px solid var(--verde-principal)';
            focusedElement.style.outlineOffset = '2px';
        }
    }
});

// Remove o outline quando o mouse é usado
document.addEventListener('mousedown', function() {
    const optionCards = document.querySelectorAll('.option-card');
    optionCards.forEach(card => {
        card.style.outline = 'none';
    });
});

console.log('✅ Script de pesquisa inicializado com sucesso!');