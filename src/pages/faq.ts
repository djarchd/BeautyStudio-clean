/* ==========================================================================
   FAQ PAGE — BeautyStudio
   ========================================================================== */

import type { App } from '../main';
import { getAppRoutePath } from '../utils/basePath';

declare global {
  interface Window {
    app: App;
  }
}

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'services',
    title: 'Послуги та вартість',
    items: [
      {
        question: 'Які послуги є в BeautyStudio?',
        answer:
          'У каталозі представлені догляд за обличчям і тілом, масаж, манікюр та педикюр. Переглянути напрями можна на сторінці послуг.',
      },
      {
        question: 'Як обрати процедуру?',
        answer:
          'Перегляньте опис напрямів і процедур у каталозі. Якщо не впевнені, з чого почати, обговоріть побажання з майстром перед візитом.',
      },
      {
        question: 'Чи остаточні ціни, вказані на сайті?',
        answer:
          'Ціни в каталозі орієнтовні. Остаточну вартість потрібно підтвердити перед записом.',
      },
    ],
  },
  {
    id: 'visit',
    title: 'Запис та перший візит',
    items: [
      {
        question: 'Як записатися на процедуру?',
        answer:
          'Сторінка контактів містить демонстраційну форму: вона не надсилає запит і не створює запис. Тож заповнення форми не підтверджує візит.',
      },
      {
        question: 'Де знаходиться студія?',
        answer:
          'На сайті вказана лише центральна частина міста. Точну адресу поки не опубліковано.',
      },
      {
        question: 'Де дізнатися про перенесення або скасування запису?',
        answer:
          'Правила перенесення та скасування наразі не опубліковані. Перед реальним запуском власнику сайту потрібно додати актуальні умови та контакт для уточнень.',
      },
    ],
  },
  {
    id: 'gift-cards',
    title: 'Подарункові сертифікати',
    items: [
      {
        question: 'Чи можна купити сертифікат онлайн?',
        answer:
          'Ні. Онлайн-оплата та автоматичне оформлення сертифікатів наразі недоступні. Суми на сторінці сертифікатів наведені для демонстрації.',
      },
    ],
  },
];

function renderFaqGroup(group: FaqGroup): string {
  const items = group.items
    .map(
      item => `
        <details class="faq-item">
          <summary>${item.question}<span class="faq-toggle" aria-hidden="true"></span></summary>
          <div class="faq-answer"><p>${item.answer}</p></div>
        </details>
      `
    )
    .join('');

  return `
    <section class="faq-group" aria-labelledby="faq-${group.id}">
      <h2 id="faq-${group.id}">${group.title}</h2>
      <div class="faq-list">${items}</div>
    </section>
  `;
}

export function renderFaqPage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'faq-page bg-primary';
  section.innerHTML = `
    <header class="section section-sm bg-dark faq-hero" aria-labelledby="faq-page-title">
      <div class="container">
        <span class="section-badge">FAQ</span>
        <h1 id="faq-page-title" class="section-title">
          Відповіді<br><span class="display-italic">на запитання</span>
        </h1>
        <p class="faq-hero-lead">
          Коротко про послуги, вартість і те, як зараз працює демонстраційний сайт.
        </p>
      </div>
    </header>

    <section class="section section-lg bg-primary" aria-labelledby="faq-content-title">
      <div class="container faq-content">
        <h2 id="faq-content-title" class="sr-only">Часті запитання</h2>
        ${FAQ_GROUPS.map(renderFaqGroup).join('')}
      </div>
    </section>

    <section class="section section-sm bg-elevated faq-cta" aria-labelledby="faq-cta-title">
      <div class="container">
        <h2 id="faq-cta-title">Не знайшли відповідь?</h2>
        <p>Перегляньте каталог послуг або відкрийте сторінку контактів.</p>
        <div class="faq-cta-actions">
          <a href="/services" class="btn btn-primary">
            До послуг <span class="btn-icon" aria-hidden="true">→</span>
          </a>
          <a href="/contact" class="btn btn-secondary">Контакти</a>
        </div>
      </div>
    </section>
  `;

  return section;
}

export function initFaqPage(): void {
  window.app?.setPageTitle('Поширені запитання');
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderFaqPage());
}

if (getAppRoutePath() === '/faq') {
  document.addEventListener('DOMContentLoaded', initFaqPage);
}
