// ==============================
// FUNÇÕES DE SCROLL E INTERAÇÃO
// ==============================

// Rolagem suave global para todos os links com hash
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId && targetId !== '#') {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    }
  });
});

// ==============================
// NAVEGAÇÃO FIXA AO ROLAR
// ==============================
function stickyNavbar() {
  const navbar = document.querySelector('header');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }
  });
}

// ==============================
// BOTÃO "VOLTAR AO TOPO"
// ==============================
function scrollTopButton() {
  const btn = document.createElement('button');
  btn.classList.add('scroll-top');
  btn.innerHTML = '↑';
  document.body.appendChild(btn);
  btn.style.display = 'none';

  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 400 ? 'block' : 'none';
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ==============================
// ANIMAÇÕES SUAVES AO ROLAR
// ==============================
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');

  const checkVisibility = () => {
    for (let i = 0; i < reveals.length; i++) {
      const elementTop = reveals[i].getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elementTop < windowHeight - 100) {
        reveals[i].classList.add('active');
      } else {
        reveals[i].classList.remove('active');
      }
    }
  };

  window.addEventListener('scroll', checkVisibility);
  checkVisibility();
}

// ==============================
// MENU MOBILE (HAMBÚRGUER)
// ==============================
function mobileMenu() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const toggle = document.createElement('div');
  toggle.classList.add('menu-toggle');
  toggle.innerHTML = '<span></span><span></span><span></span>';
  nav.parentNode.insertBefore(toggle, nav);

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    toggle.classList.toggle('open');
  });

  // Fecha o menu ao clicar em um link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      toggle.classList.remove('open');
    });
  });
}

// ==============================
// FORMULÁRIO DE CONTATO
// ==============================
function formValidation() {
  const form = document.querySelector('.contact-form form');
  if (!form) return;

  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const messageInput = form.querySelector('textarea[name="message"]');
  const feedback = document.createElement('div');
  feedback.classList.add('form-feedback');
  form.appendChild(feedback);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.textContent = '';
    feedback.style.color = '#e63946';

    if (!nameInput.value || !emailInput.value || !messageInput.value) {
      feedback.textContent = 'Por favor, preencha todos os campos.';
      return;
    }

    if (!validateEmail(emailInput.value)) {
      feedback.textContent = 'Por favor, insira um e-mail válido.';
      return;
    }

    // Simulação de envio bem-sucedido
    feedback.style.color = '#2a9d8f';
    feedback.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    form.reset();
  });
}

// ==============================
// ANIMAÇÃO PARA ELEMENTOS (reveal)
// ==============================
// Adicione a classe `.reveal` em qualquer elemento que queira animar
// e o CSS fará o resto. Exemplo: fade-up ou slide-in.

// ==============================
// INICIALIZAÇÃO GLOBAL
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  stickyNavbar();
  scrollTopButton();
  revealOnScroll();
  mobileMenu();
  formValidation();
});
