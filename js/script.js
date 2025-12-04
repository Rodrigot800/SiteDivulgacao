
document.addEventListener('DOMContentLoaded', function() {
  
    initMenuMobile();
    initScrollSuave();
    initTabsProgramacao();
    initFormularioInscricao();
    initFormularioContato();
    initAnimacoesScroll();
});


function initMenuMobile() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            
            
            const spans = menuToggle.querySelectorAll('span');
            if (nav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
       
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}


function initScrollSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            
            if (href === '#' || href === '') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}


function initTabsProgramacao() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const diaContents = document.querySelectorAll('.dia-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetDay = this.getAttribute('data-day');
            
          
            tabButtons.forEach(btn => btn.classList.remove('active'));
            diaContents.forEach(content => content.classList.remove('active'));
            
          
            this.classList.add('active');
            const targetContent = document.getElementById(targetDay);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}


function initFormularioInscricao() {
    const formInscricao = document.getElementById('formInscricao');
    
    if (formInscricao) {
      
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length <= 10) {
                    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                } else {
                    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
                }
                
                e.target.value = value;
            });
        }
        
       
        formInscricao.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormularioInscricao()) {
                enviarFormularioInscricao();
            }
        });
    }
}



function validarFormularioInscricao() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const categoria = document.getElementById('categoria').value;
    
    if (nome === '') {
        mostrarErro('Por favor, preencha o nome completo.');
        return false;
    }
    
    if (email === '' || !validarEmail(email)) {
        mostrarErro('Por favor, insira um e-mail válido.');
        return false;
    }
    
    if (telefone === '' || telefone.replace(/\D/g, '').length < 10) {
        mostrarErro('Por favor, insira um telefone válido.');
        return false;
    }
    
    if (categoria === '') {
        mostrarErro('Por favor, selecione uma categoria.');
        return false;
    }
    
    return true;
}

function enviarFormularioInscricao() {
    const formData = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        categoria: document.getElementById('categoria').value,
        instituicao: document.getElementById('instituicao').value,
        observacoes: document.getElementById('observacoes').value
    };
    
    
    console.log('Dados da Inscrição:', formData);
    
    mostrarSucesso('Inscrição realizada com sucesso! Obrigado por se juntar ao Natal Solidário 2025. Você receberá um e-mail de confirmação em breve.');
    
    
    document.getElementById('formInscricao').reset();
}

function initFormularioContato() {
    const formContato = document.getElementById('formContato');
    
    if (formContato) {
        formContato.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormularioContato()) {
                enviarFormularioContato();
            }
        });
    }
}

function validarFormularioContato() {
    const nome = document.getElementById('contato-nome').value.trim();
    const email = document.getElementById('contato-email').value.trim();
    const assunto = document.getElementById('contato-assunto').value.trim();
    const mensagem = document.getElementById('contato-mensagem').value.trim();
    
    if (nome === '') {
        mostrarErro('Por favor, preencha o nome.');
        return false;
    }
    
    if (email === '' || !validarEmail(email)) {
        mostrarErro('Por favor, insira um e-mail válido.');
        return false;
    }
    
    if (assunto === '') {
        mostrarErro('Por favor, preencha o assunto.');
        return false;
    }
    
    if (mensagem === '') {
        mostrarErro('Por favor, escreva uma mensagem.');
        return false;
    }
    
    return true;
}

function enviarFormularioContato() {
    const formData = {
        nome: document.getElementById('contato-nome').value,
        email: document.getElementById('contato-email').value,
        assunto: document.getElementById('contato-assunto').value,
        mensagem: document.getElementById('contato-mensagem').value
    };
    
    console.log('Mensagem de Contato:', formData);
    
    mostrarSucesso('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    
   
    document.getElementById('formContato').reset();
}


function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function mostrarErro(mensagem) {
    criarNotificacao(mensagem, 'erro');
}

function mostrarSucesso(mensagem) {
    criarNotificacao(mensagem, 'sucesso');
}

function criarNotificacao(mensagem, tipo) {
    
    const notificacaoExistente = document.querySelector('.notificacao');
    if (notificacaoExistente) {
        notificacaoExistente.remove();
    }
    
   
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao notificacao-${tipo}`;
    notificacao.textContent = mensagem;
    
    
    notificacao.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${tipo === 'sucesso' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notificacao);
    
   
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notificacao.remove();
        }, 300);
    }, 5000);
}


function initAnimacoesScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
   
    const elementosAnimacao = document.querySelectorAll(
        '.stat-item, .palestrante-card, .atividade, .sobre-text'
    );
    
    elementosAnimacao.forEach(elemento => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(20px)';
        elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(elemento);
    });
}


window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});


const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

