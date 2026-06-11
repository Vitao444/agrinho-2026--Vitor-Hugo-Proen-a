// ===============================
// HORTA WILLIE DAVIDS - script.js
// ===============================

// MENU SUAVE AO CLICAR
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const alvo = document.querySelector(this.getAttribute('href'));

    alvo.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// EFEITO NAS IMAGENS DA GALERIA
const imagens = document.querySelectorAll('.fotos img');

imagens.forEach(img => {
  img.addEventListener('mouseenter', () => {
    img.style.transform = 'scale(1.08)';
    img.style.boxShadow = '0 8px 20px rgba(0,0,0,0.3)';
  });

  img.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
    img.style.boxShadow = 'none';
  });
});

// ANIMAÇÃO AO ROLAR A PÁGINA
const secoes = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  secoes.forEach(secao => {
    const topo = secao.getBoundingClientRect().top;

    if (topo < window.innerHeight - 100) {
      secao.style.opacity = '1';
      secao.style.transform = 'translateY(0)';
    }
  });
});

// CONFIGURAÇÃO INICIAL DAS SEÇÕES
secoes.forEach(secao => {
  secao.style.opacity = '0';
  secao.style.transform = 'translateY(50px)';
  secao.style.transition = 'all 0.8s ease';
});

// MENSAGEM DE BOAS-VINDAS
window.addEventListener('load', () => {
  setTimeout(() => {
    alert('Bem-vindo ao projeto da Horta Escolar Willie Davids 🌱');
  }, 500);
});
