document.addEventListener('DOMContentLoaded', () => {


    /* -------------------------------
        MENU MOBILE
    --------------------------------*/
    const menuBtn = document.getElementById('menuBtn');
    const menuMobile = document.getElementById('menuMobile');
 
    menuBtn?.addEventListener('click', () => {
      const hidden = menuMobile.classList.toggle('hidden');
      menuMobile.setAttribute('aria-hidden', hidden ? 'true' : 'false');
    });
 
    /* -------------------------------
        TEMA (localStorage)
    --------------------------------*/
    const themeToggle = document.getElementById('themeToggle');
    const THEME_KEY = 'portfolio_theme';
    const saved = localStorage.getItem(THEME_KEY);
 
    function applyTheme(theme) {
      if (theme === 'light') {
        document.body.classList.add('light');
        themeToggle.textContent = '☀️';
      } else {
        document.body.classList.remove('light');
        themeToggle.textContent = '🌙';
      }
    }
 
    applyTheme(saved || 'dark');
 
    themeToggle?.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light');
      localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
      themeToggle.textContent = isLight ? '☀️' : '🌙';
    });
 
    /* -------------------------------
        SURPRESA CRIATIVA
    --------------------------------*/
    const btnCriativo = document.getElementById('btnCriativo');
    const textoCriativo = document.getElementById('textoCriativo');
    const frases = [
      'Ideias + execução = produtos que funcionam 🚀',
      'Vamos construir algo memorável? ✨',
      'Código limpo, UI afiada e performance em primeiro lugar.',
      'Design não é detalhe — é a primeira impressão.'
    ];
 
    btnCriativo?.addEventListener('click', () => {
      textoCriativo.textContent = frases[Math.floor(Math.random() * frases.length)];
    });
 
    /* -------------------------------
        CARROSSEL
    --------------------------------*/
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carPrev');
    const nextBtn = document.getElementById('carNext');
 
    if (track) {
      const items = Array.from(track.children);
      let index = 0;
 
      function itemWidth() {
        const el = track.querySelector('.carousel-item');
        if (!el) return 0;
        const gap = 18;
        return el.getBoundingClientRect().width + gap;
      }
 
      function update() {
        const w = itemWidth();
        track.style.transform = `translateX(${-index * w}px)`;
      }
 
      nextBtn?.addEventListener('click', () => {
        index = (index + 1) % track.children.length;
        update();
      });
 
      prevBtn?.addEventListener('click', () => {
        index = (index - 1 + track.children.length) % track.children.length;
        update();
      });
 
      window.addEventListener('resize', update);
      setTimeout(update, 60);
    }
 
    /* -------------------------------
        FORM SIMULADO
    --------------------------------*/
    const form = document.getElementById('contactForm');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Mensagem enviada (simulada). Obrigado! ✉️');
      form.reset();
    });
 
    /* -------------------------------
        PESQUISA (simulação)
    --------------------------------*/
    const searchBar = document.querySelector('.search-bar');
 
    searchBar?.addEventListener('submit', (e) => {
      e.preventDefault();
 
      const q = document.getElementById('searchInput').value.trim();
 
      if (q.length < 1) {
        alert("Digite algo para buscar.");
        return;
      }
 
      alert(`Busca realizada por: "${q}" (simulação)`);
    });
  });
