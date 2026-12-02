// =========================================================================
// CARGA DE CONTENIDOS DESDE ARCHIVOS JSON LOCALES
// =========================================================================

async function loadJSONContent(fileName) {
  try {
    const response = await fetch(`./content/${fileName}.json?v=${Date.now()}`);
    if (response.ok) {
      const data = await response.json();
      return Array.isArray(data) ? data : (data.items || data);
    }
  } catch (error) {
    console.error(`Error cargando ./content/${fileName}.json:`, error);
  }
  return null;
}

// =========================================================================
// 1. MENÚ RESPONSIVE DESPLEGABLE EN MÓVIL
// =========================================================================
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navbar = document.getElementById('navbar');

  if (hamburgerBtn && navbar) {
    const navLinks = navbar.querySelectorAll('a');

    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      navbar.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navbar.classList.remove('active');
      });
    });
  }
}

// =========================================================================
// 2. BADGE DE MES Y AÑO EN AGENDA
// =========================================================================
function updateDateBadge() {
  const badgeElement = document.getElementById('current-month-badge');
  if (!badgeElement) return;

  const fechaActual = new Date();
  let mes = fechaActual.toLocaleDateString('es-ES', { month: 'long' });
  const anio = fechaActual.getFullYear();
  mes = mes.charAt(0).toUpperCase() + mes.slice(1);

  badgeElement.textContent = `${mes} ${anio}`;
}

// =========================================================================
// 3. RENDERIZADO DE NOTICIA DESTACADA
// =========================================================================
async function renderNews() {
  const featuredContainer = document.getElementById('featured-news-container');
  if (!featuredContainer) return;

  const noticiasDestacadas = await loadJSONContent('noticias_destacadas');
  const visibles = (Array.isArray(noticiasDestacadas) ? noticiasDestacadas : [])
    .filter(item => item && item.visible !== false);

  featuredContainer.innerHTML = '';
  visibles.forEach(item => {
    const wrapper = document.createElement('div');
    wrapper.style.marginBottom = '24px';
    wrapper.innerHTML = featuredCardHTML(item);

    featuredContainer.appendChild(wrapper);

    const featCard = wrapper.querySelector('.card-featured');
    const featBtn = featCard.querySelector('.js-trigger-expand-featured');
    const featContent = featCard.querySelector('.expanded-content-featured');
    const featLabel = featCard.querySelector('.btn-label');
    const featIcon = featCard.querySelector('.btn-icon');

    if (featBtn && featContent) {
      featBtn.addEventListener('click', () => {
        const isOpening = featContent.style.display === 'none' || !featContent.style.display;
        if (isOpening) {
          featContent.style.display = 'block';
          featLabel.textContent = 'MENOS INFORMACIÓN';
          featIcon.style.transform = 'rotate(180deg)';
        } else {
          featContent.style.display = 'none';
          featLabel.textContent = 'MÁS INFORMACIÓN';
          featIcon.style.transform = 'rotate(0deg)';
        }
      });
    }
  });
}
// =========================================================================
// 4. RENDERIZADO DE NOTICIAS SECUNDARIAS (Multi-archivo independiente)
// =========================================================================
async function renderSecondaryNews() {
  const secondaryContainer = document.getElementById('secondary-news-container') || document.querySelector('.news-sidebar');
  if (!secondaryContainer) return;

  try {
    const noticias = await loadJSONContent('noticias_secundarias');
    const listaNoticias = (Array.isArray(noticias) ? noticias : [])
      .filter(item => item && item.visible !== false);

    secondaryContainer.innerHTML = '';

    listaNoticias.forEach(item => {
      secondaryContainer.innerHTML += secondaryCardHTML(item);
    });

    // Desplegables de información
    const allCards = secondaryContainer.querySelectorAll('.news-card');
    allCards.forEach(card => {
      const triggerBtn = card.querySelector('.js-trigger-expand');
      const expandedContent = card.querySelector('.expanded-content');
      const label = card.querySelector('.btn-label');
      const icon = card.querySelector('.btn-icon');

      if (triggerBtn && expandedContent) {
        triggerBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpening = expandedContent.style.display === 'none' || !expandedContent.style.display;

          if (isOpening) {
            expandedContent.style.display = 'block';
            if (label) label.textContent = 'MENOS INFORMACIÓN';
            if (icon) icon.style.transform = 'rotate(180deg)';
            card.classList.add('is-expanded');
          } else {
            expandedContent.style.display = 'none';
            if (label) label.textContent = 'MÁS INFORMACIÓN';
            if (icon) icon.style.transform = 'rotate(0deg)';
            card.classList.remove('is-expanded');
          }
        });
      }
    });

  } catch (error) {
    console.error("Error al cargar las noticias secundarias:", error);
  }
}

// =========================================================================
// 5. RENDERIZADO DE CLASES Y TALLERES
// =========================================================================
async function renderClasses() {
  const container = document.getElementById('classes-container');
  if (!container) return;

  const data = await loadJSONContent('clases');
  const classList = (Array.isArray(data) ? data : []).filter(item => item && item.visible !== false);

  if (classList.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">Pronto habrá nuevas clases.</p>';
    return;
  }

  classList.sort((a, b) => (parseInt(a.order) || 1) - (parseInt(b.order) || 1));

  container.innerHTML = classList.map(item => classCardHTML(item)).join('');
}

// =========================================================================
// 6. BANNER INTERACTIVO
// =========================================================================
function initQuoteBanner() {
  const banner = document.getElementById('quoteBanner');
  const quoteTarget = document.getElementById('typeitQuote');

  if (!banner || !quoteTarget) return;

  let typeitInstance = null;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        banner.classList.add('is-visible');

        if (typeof TypeIt !== 'undefined' && !typeitInstance) {
          quoteTarget.innerHTML = '';

          typeitInstance = new TypeIt('#typeitQuote', {
            lifeLike: false,
            speed: 0,
            cursorChar: '|',
          })
          .type("U").pause(40).type("n").pause(15).type(" ").pause(22).type("e").pause(28)
          .type("s").pause(12).type("p").pause(20).type("a").pause(38).type("c").pause(15)
          .type("i").pause(22).type("o").pause(12).type(" ").pause(18).type("p").pause(16)
          .type("a").pause(20).type("r").pause(16).type("a").pause(10).type(" ").pause(26)
          .type("s").pause(14).type("o").pause(24).type("l").pause(32).type("t").pause(15)
          .type("a").pause(11).type("r").pause(20).type("t").pause(16).type("e").pause(18)
          .type(" ").pause(26).type("y").pause(10).type(" ").pause(22).type("d").pause(26)
          .type("i").pause(20).type("s").pause(24).type("f").pause(26).type("r").pause(18)
          .type("u").pause(30).type("t").pause(26).type("a").pause(10).type("r").pause(12)
          .type(" ").pause(28).type("e").pause(25).type("l").pause(10).type(" ").pause(24)
          .type("p").pause(20).type("r").pause(10).type("o").pause(30).type("c").pause(15)
          .type("e").pause(30).type("s").pause(16).type("o").pause(55).type(",").pause(16)
          .break({ delay: 35 })
          .type("d").pause(16).type("o").pause(20).type("n").pause(16).type("d").pause(15)
          .type("e").pause(14).type(" ").pause(45).type("b").pause(20).type("a").pause(24)
          .type("i").pause(26).type("l").pause(16).type("a").pause(26).type("r").pause(10)
          .type(" ").pause(26).type("s").pause(15).type("i").pause(25).type("n").pause(14)
          .type(" ").pause(28).type("p").pause(16).type("r").pause(22).type("e").pause(28)
          .type("s").pause(10).type("i").pause(20).type("o").pause(16).type("n").pause(15)
          .type("e").pause(30).type("s").pause(26).type(".").pause(110)
          .exec(async () => {
            const cursor = banner.querySelector('.ti-cursor');
            if (cursor) cursor.style.opacity = '0.3';
          })
          .go();

          observer.unobserve(banner);
        }
      }
    });
  }, { threshold: 0.3 });

  observer.observe(banner);
}

// =========================================================================
// RENDERIZADO DE GALERÍA MULTIMEDIA
// =========================================================================
async function renderGallery() {
  const container = document.getElementById('gallery-container') || document.querySelector('.gallery-grid');
  if (!container) return;

  try {
    const items = await loadJSONContent('galeria');

    const visibles = (Array.isArray(items) ? items : []).filter(item => item && item.visible !== false);

    if (visibles.length > 0) {
      container.innerHTML = visibles.map(item => {
        const src = item.file_url || item.image;
        if (!src) return '';

        const isVideo = item.media_type === 'video' || src.match(/\.(mp4|webm|mov|ogg)$/i);
        const layoutClass = item.layout_type || 'item-1';
        const title = item.title || 'Tango Natalia Vicente';
        const captionText = item.caption || '';

        return `
          <figure class="gallery-item ${layoutClass}">
            ${isVideo ? `
              <video src="${src}" autoplay loop muted playsinline controlslist="nodownload"></video>
            ` : `
              <img src="${src}" alt="${title}" loading="lazy">
            `}
            ${captionText ? `<figcaption class="gallery-caption">${captionText}</figcaption>` : ''}
          </figure>
        `;
      }).join('');
    } else {
      container.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">No hay multimedia disponible.</p>';
    }
  } catch (e) {
    console.error("Error al cargar la galería:", e);
  }
}

// =========================================================================
// INICIALIZACIÓN GENERAL DE LA WEB
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  updateDateBadge();
  renderNews();
  renderSecondaryNews();
  renderGallery(); 
  renderClasses();
  initQuoteBanner();
});