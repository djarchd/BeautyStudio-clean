/* ==========================================================================
   HOME PAGE — BeautyStudio
   Демонстрація застосування дизайн-системи
   ========================================================================== */

import type { App } from '../main';
import { getAppRoutePath } from '../utils/basePath';

// App instance is available on window.app after bootstrap
declare global {
  interface Window {
    app: App;
  }
}

// ============================================================================
// Page Content
// ============================================================================

export function renderHomePage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'bg-primary';
  section.innerHTML = `
    <!-- HERO -->
    <section class="hero" aria-labelledby="hero-title">
      <div
        class="hero-media parallax-slow will-change-transform"
        role="img"
        aria-label="Затишний інтер'єр BeautyStudio для спокійного відпочинку"
      ></div>
      <div class="hero-text-backing" aria-hidden="true"></div>

      <div class="container hero-content">
        <span class="hero-badge">BeautyStudio · простір турботи</span>
        <h1 id="hero-title" class="hero-title">Час для себе</h1>
        <p class="hero-description">
          Догляд за обличчям і тілом, масаж та манікюр — уважно, спокійно,
          у вашому ритмі.
        </p>
        <div class="hero-actions">
          <a href="/contact#booking" class="btn btn-primary btn-lg">
            Запланувати візит
            <span class="btn-icon" aria-hidden="true">${ICONS.arrowRight}</span>
          </a>
          <a href="/services" class="btn btn-secondary btn-lg">Послуги та ціни</a>
        </div>
      </div>
    </section>

    <!-- PHILOSOPHY -->
    <section class="section section-lg bg-primary" aria-labelledby="philosophy-title">
      <div class="container">
        <header class="section-header" style="max-width: 48rem; margin-inline: auto; text-align: center; margin-bottom: var(--space-16);">
          <span class="section-badge">Наш підхід</span>
          <h2 id="philosophy-title" class="section-title">
            Краса починається
            <span class="display-italic">з турботи</span>
          </h2>
          <p class="section-description">
            Для нас хороший догляд — це коли вам комфортно на кожному етапі.
            Ми вислухаємо ваші побажання, допоможемо зорієнтуватися в процедурах
            і подбаємо про атмосферу, в якій легко видихнути.
          </p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-reveal home-approach-grid" style="max-width: var(--container-max); margin-inline: auto;">
          <article class="scroll-reveal home-approach-card">
            <span class="home-approach-index" aria-hidden="true">01</span>
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M12 6v6l4 2"></path></svg>
            </div>
            <h3 class="service-title">Ваш темп — наш орієнтир</h3>
            <p class="service-description">Без зайвої метушні: пояснимо кожен етап і залишимо простір для спокійного відпочинку.</p>
          </article>

          <article class="scroll-reveal home-approach-card" style="animation-delay: 100ms;">
            <span class="home-approach-index" aria-hidden="true">02</span>
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <h3 class="service-title">Увага до деталей</h3>
            <p class="service-description">Підкажемо, які засоби використовуємо, та допоможемо обрати комфортний формат догляду.</p>
          </article>

          <article class="scroll-reveal home-approach-card" style="animation-delay: 200ms;">
            <span class="home-approach-index" aria-hidden="true">03</span>
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </div>
            <h3 class="service-title">Турбота без шаблонів</h3>
            <p class="service-description">Уважно ставимося до ваших побажань і підбираємо послугу під ваш настрій та запит.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ATMOSPHERE -->
    <section class="home-atmosphere" aria-labelledby="home-atmosphere-title">
      <div class="home-atmosphere-media">
        <img
          src="/images/hero-beauty.webp"
          alt=""
          loading="lazy"
          width="1680"
          height="945"
        >
      </div>
      <div class="home-atmosphere-copy">
        <span class="overline home-overline">BeautyStudio · простір тиші</span>
        <h2 id="home-atmosphere-title">Тут можна <span class="display-italic">видихнути</span></h2>
        <p>
          Залиште щоденну метушню за дверима. Цей час — для спокою, турботи
          про себе й відчуття власного ритму.
        </p>
        <a href="/about" class="home-atmosphere-link">
          Відчути атмосферу студії
          <span aria-hidden="true">${ICONS.arrowRight}</span>
        </a>
      </div>
    </section>

    <!-- SIGNATURE RITUALS -->
    <section class="section section-lg bg-primary home-rituals" aria-labelledby="rituals-title">
      <div class="container">
        <header class="section-header home-section-header">
          <span class="section-badge">Ритуали BeautyStudio</span>
          <h2 id="rituals-title" class="section-title">Оберіть свій ритуал</h2>
          <p class="section-description">
            Кілька способів сповільнитися — оберіть той, що пасує саме вам.
          </p>
        </header>

        <div class="home-rituals-grid">
          ${[
            {
              category: 'Обличчя',
              key: 'face',
              title: '«Пробудження»',
              description:
                'Делікатне очищення, зволоження та масаж обличчя — щоб освіжити шкіру й подарувати собі паузу.',
              duration: '120 хв',
              price: 'від 3 900 ₴',
              action: 'Догляд за обличчям',
            },
            {
              category: 'Тіло',
              key: 'body',
              title: '«Глибоке дихання»',
              description:
                'М’який масаж і обгортання з морськими водоростями для відчуття легкості та відпочинку.',
              duration: '150 хв',
              price: 'від 3 400 ₴',
              action: 'Догляд за тілом',
            },
            {
              category: 'Обличчя',
              key: 'face',
              title: '«Сяйво»',
              description:
                'Зволожувальний догляд із маскою та сироваткою, підібраними відповідно до потреб шкіри.',
              duration: '90 хв',
              price: 'від 4 800 ₴',
              action: 'Догляд за обличчям',
            },
            {
              category: 'Масаж',
              key: 'massage',
              title: '«Тиша»',
              description:
                'Розслаблювальний масаж, теплі олії та спокійна музика — час, присвячений тільки собі.',
              duration: '180 хв',
              price: 'від 10 000 ₴',
              action: 'Масаж та відновлення',
            },
          ]
            .map(
              (ritual, i) => `
            <article class="home-ritual-card scroll-reveal" style="animation-delay: ${i * 80}ms;">
              <span class="home-ritual-category">${ritual.category}</span>
              <h3 class="home-ritual-title">${ritual.title}</h3>
              <p class="home-ritual-description">${ritual.description}</p>
              <dl class="home-ritual-meta">
                <div>
                  <dt>Тривалість</dt>
                  <dd>${ritual.duration}</dd>
                </div>
                <div>
                  <dt>Вартість</dt>
                  <dd>${ritual.price}</dd>
                </div>
              </dl>
              <a class="home-ritual-link" href="/services?category=${ritual.key}">
                ${ritual.action}
                <span aria-hidden="true">${ICONS.arrowRight}</span>
              </a>
            </article>
          `
            )
            .join('')}
        </div>

        <p class="home-rituals-note">Вартість орієнтовна — точну суму узгодимо перед записом.</p>
      </div>
    </section>

    <!-- MASTERS PREVIEW -->
    <section class="section section-lg bg-elevated" aria-labelledby="masters-title">
      <div class="container">
        <header class="section-header">
          <span class="section-badge">Наша команда</span>
          <h2 id="masters-title" class="section-title">Знайомтеся <span class="display-italic">з майстрами</span></h2>
          <p class="section-description">Люди, які люблять свою справу й допоможуть зробити ваш візит приємним від першої хвилини.</p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 home-masters-grid" style="max-width: var(--container-max); margin-inline: auto;">
          ${[
            {
              name: 'Олена Волкова',
              role: 'Догляд за обличчям',
              exp: '15 років',
              category: 'face',
              services: 'Послуги з догляду за обличчям',
              photo: '/images/Professional Facial Care Specialist Portrait.png',
            },
            {
              name: 'Анастасія Козлова',
              role: 'Догляд за тілом',
              exp: '9 років',
              category: 'body',
              services: 'Послуги з догляду за тілом',
              photo: '/images/Анастасія Козлова — догляд за тілом.png',
            },
            {
              name: 'Дмитро Соколов',
              role: 'Масаж',
              exp: '12 років',
              category: 'massage',
              services: 'Послуги масажу',
              photo: '/images/Дмитро Соколов — Професійний масажист.png',
            },
            {
              name: 'Анна Козіна',
              role: 'Брови та естетика',
              exp: '6 років',
              category: 'face',
              services: 'Послуги з оформлення брів',
              photo: '/images/Professional Brow Studio Portrait.png',
            },
          ]
            .map(
              (master, i) => `
            <article class="card home-master-card scroll-reveal" style="animation-delay: ${i * 100}ms;">
              <div class="card-media home-master-media">
                <img src="${master.photo}" alt="" loading="lazy" width="600" height="750">
              </div>
              <div class="card-padded home-master-content">
                <h3 class="home-master-name">${master.name}</h3>
                <p class="home-master-specialization">${master.role}</p>
                <dl class="home-master-meta">
                  <div>
                    <dt>Досвід</dt>
                    <dd>${master.exp}</dd>
                  </div>
                </dl>
                <a class="home-master-link" href="/services?category=${master.category}">
                  ${master.services}
                  <span aria-hidden="true">${ICONS.arrowRight}</span>
                </a>
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div style="text-align: center; margin-top: var(--space-12);">
          <a href="/masters" class="btn btn-primary btn-lg">Познайомитися з командою</a>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section section-lg bg-dark" aria-labelledby="reviews-title">
      <div class="container">
        <header class="section-header section-header-dark">
          <span class="section-badge">Враження гостей</span>
        <h2 id="reviews-title" class="section-title">Моменти, <span class="display-italic">які залишаються</span></h2>
        </header>

        <div class="home-reviews-grid" style="max-width: var(--container-max); margin-inline: auto;">
          ${[
            {
              text: 'Тут легко видихнути й нарешті побути наодинці з собою. Дуже уважний майстер і приємна атмосфера — саме те, чого мені бракувало.',
              author: 'Ірина',
              role: 'Гостя BeautyStudio',
              photo: '/images/testimonials/t1.webp',
            },
            {
              text: 'Обрала масаж і залишилася дуже задоволена. Спокійний простір, турботливе ставлення та відчуття, ніби цей час справді належить тільки мені.',
              author: 'Софія',
              role: 'Гостя BeautyStudio',
              photo: '/images/testimonials/t2.webp',
            },
            {
              text: 'Подарунковий сертифікат став чудовим приводом познайомитися зі студією. Тепер планую наступний візит — хочеться повторити це відчуття спокою.',
              author: 'Марія',
              role: 'Гостя BeautyStudio',
              photo: '/images/testimonials/t3.webp',
            },
          ]
            .map(
              (review, i) => `
            <article class="testimonial-card scroll-reveal" style="animation-delay: ${i * 100}ms;">
              <div class="testimonial-text">${ICONS.quote}</div>
              <p class="testimonial-text" style="font-family: var(--font-display); font-style: italic;">${review.text}</p>
              <div class="testimonial-author">
                <img src="${review.photo}" alt="" class="testimonial-avatar" loading="lazy" width="200" height="200">
                <div>
                  <div class="testimonial-name">${review.author}</div>
                  <div class="testimonial-role">${review.role}</div>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section section-lg bg-primary" aria-labelledby="cta-title">
      <div class="container" style="text-align: center; max-width: 48rem;">
        <h2 id="cta-title" class="section-title">Готові обрати свій догляд?</h2>
        <p class="section-description" style="margin-bottom: var(--space-10);">
          Розкажіть, чого вам хочеться, — допоможемо підібрати послугу й зручний час.
        </p>
        <div class="flex flex-wrap justify-center gap-4 home-final-actions">
          <a href="/contact#booking" class="btn btn-primary btn-lg">
            Записатися на візит
            <span class="btn-icon" aria-hidden="true">${ICONS.arrowRight}</span>
          </a>
          <a href="/services" class="btn btn-secondary btn-lg">Переглянути послуги</a>
        </div>
      </div>
    </section>
  `;

  return section;
}

// ============================================================================
// ICONS (duplicate from main.ts for standalone usage)
// ============================================================================

const ICONS: Record<string, string> = {
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
  clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  quote: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 2v9c0 3 2.5 4.5 5 4.5z"></path><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 2v9c0 3 2.5 4.5 5 4.5z"></path></svg>`,
};

// ============================================================================
// Page Initialization
// ============================================================================

export function initHomePage(): void {
  window.app?.setPageTitle('Простір турботи про себе');
  window.app?.setHeaderDarkMode(false); // Header stays light on all pages

  const main = document.getElementById('main');
  if (main) {
    main.innerHTML = '';
    main.appendChild(renderHomePage());

    // Re-observe scroll reveal elements (all variants)
    const scrollReveal = window.app?.scrollReveal;
    if (scrollReveal) {
      main
        .querySelectorAll(
          '.scroll-reveal, .scroll-reveal-slow, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up'
        )
        .forEach(el => {
          scrollReveal.observe(el as HTMLElement);
        });
    }
  }
}

// Auto-init if this is the home page
if (getAppRoutePath() === '/' || getAppRoutePath() === '/index.html') {
  document.addEventListener('DOMContentLoaded', initHomePage);
}
