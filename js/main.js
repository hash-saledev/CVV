/**
 * Interactive Multilingual CV — Liudmyla Kyrpa
 * Vanilla ES6+ | Default Language: Spanish (es) | ES / EN / RU / UK | Print-to-PDF Ready
 */

'use strict';

const STORAGE_KEY = 'cv_preferred_language';
const DEFAULT_LANG = 'es';
const SUPPORTED_LANGS = ['es', 'en', 'ru', 'uk'];

/**
 * Unified translations dictionary.
 * Edit or add text here to update any language across the entire CV.
 */
const translations = {
  es: {
    meta: {
      title: 'LIUDMYLA KYRPA | Currículum Vitae',
      description:
        'Currículum profesional de Liudmyla Kyrpa. Experiencia en cocina, hostelería, atención al cliente y trabajo en equipo. Disponible en España.'
    },
    aria: {
      langSwitcher: 'Selector de idioma',
      downloadPdf: 'Descargar currículum en PDF',
      cvSheet: 'Currículum Vitae',
      sidebar: 'Información personal, perfil e idiomas',
      copyPhone: 'Copiar teléfono',
      whatsapp: 'Abrir chat de WhatsApp',
      copyEmail: 'Copiar correo electrónico'
    },
    ui: {
      downloadPdf: 'Descargar PDF',
      copied: 'Copiado al portapapeles'
    },
    profile: {
      firstName: 'LIUDMYLA',
      lastName: 'KYRPA'
    },
    sidebar: {
      aboutTitle: 'SOBRE MÍ',
      aboutText:
        'Soy una persona comunicativa, amable y responsable. Me gusta trabajar en equipo, aprender cosas nuevas y adaptarme a diferentes situaciones. Disfruto viajando, conociendo nuevas culturas y relacionándome con otras personas. Tengo una actitud positiva y muchas ganas de seguir desarrollándome profesionalmente.',
      personalTitle: 'CONTACTO',
      languagesTitle: 'IDIOMAS'
    },
    personal: {
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo electrónico'
    },
    languages: {
      spanish: { name: 'Español', level: 'B1' },
      english: { name: 'Inglés', level: 'A1' },
      ukrainian: { name: 'Ucraniano', level: 'Nativo' },
      russian: { name: 'Ruso', level: 'Nativo' }
    },
    sections: {
      experience: 'EXPERIENCIA LABORAL',
      education: 'EDUCACIÓN',
      courses: 'FORMACIÓN COMPLEMENTARIA',
      skills: 'HABILIDADES'
    },
    exp: {
      item0: {
        date: '2025–2026',
        title: 'Ayudante de cocina y sala — RIU',
        desc: 'Apoyo en las tareas de cocina y sala.'
      },
      item1: {
        date: '2024',
        title: 'Ayudante de cocina — Restaurante Sawade',
        desc: 'Preparación y corte de ingredientes, apoyo en la elaboración de platos fríos y calientes y mantenimiento de la limpieza de la cocina.'
      },
      item2: {
        date: '2019–2022',
        title: 'Lavaplatos — Restaurante Sabalan',
        desc: 'Limpieza de vajilla, utensilios y equipos de cocina. Mantenimiento del orden y cumplimiento de las normas de higiene.'
      },
      item3: {
        date: '2015–2019',
        title: 'Camarera — Restaurante en Ucrania',
        desc: 'Atención al cliente, gestión de pedidos, cobros y preparación de la zona de comedor.'
      },
      item4: {
        date: '2013–2015',
        title: 'Ayudante de cocina / Marmitón — Restaurante en Ucrania',
        desc: 'Preparación de ingredientes, apoyo al cocinero, limpieza y realización de tareas auxiliares de cocina.'
      },
      item5: {
        date: '2010–2012',
        title: 'Asesora comercial — Empresa en Ucrania',
        desc: 'Asesoramiento a clientes, gestión de pedidos, búsqueda de nuevos clientes, negociación y seguimiento comercial.'
      }
    },
    edu: {
      item1: 'Educación secundaria profesional',
      item2: 'Educación secundaria completa'
    },
    courses: {
      c1: { name: 'Ayudante de cocina — Centro de Formación Surge (2023)', hours: '84 horas' },
      c2: { name: 'Seguridad en el trabajo de cocina', hours: '60 horas' },
      c3: { name: 'Español conversacional intensivo', hours: '200 horas' }
    },
    skills: {
      s1: 'Trabajo en equipo',
      s2: 'Comunicación interpersonal',
      s3: 'Responsabilidad y compromiso',
      s4: 'Atención al detalle',
      s5: 'Organización y gestión del tiempo'
    }
  },

  en: {
    meta: {
      title: 'LIUDMYLA KYRPA | Curriculum Vitae',
      description:
        'Professional CV of Liudmyla Kyrpa. Experience in kitchen work, hospitality, customer service, and teamwork. Available in Spain.'
    },
    aria: {
      langSwitcher: 'Language switcher',
      downloadPdf: 'Download CV as PDF',
      cvSheet: 'Curriculum Vitae',
      sidebar: 'Personal details, profile, and languages',
      copyPhone: 'Copy phone number',
      whatsapp: 'Open WhatsApp chat',
      copyEmail: 'Copy email address'
    },
    ui: {
      downloadPdf: 'Download PDF',
      copied: 'Copied to clipboard'
    },
    profile: {
      firstName: 'LIUDMYLA',
      lastName: 'KYRPA'
    },
    sidebar: {
      aboutTitle: 'ABOUT ME',
      aboutText:
        'I am a friendly, communicative and responsible person. I enjoy teamwork, learning new things and adapting to different situations. I love travelling, discovering new cultures and meeting people. I have a positive attitude and a strong desire to continue developing professionally.',
      personalTitle: 'CONTACT',
      languagesTitle: 'LANGUAGES'
    },
    personal: {
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email'
    },
    languages: {
      spanish: { name: 'Spanish', level: 'B1' },
      english: { name: 'English', level: 'A1' },
      ukrainian: { name: 'Ukrainian', level: 'Native' },
      russian: { name: 'Russian', level: 'Native' }
    },
    sections: {
      experience: 'WORK EXPERIENCE',
      education: 'EDUCATION',
      courses: 'ADDITIONAL TRAINING',
      skills: 'SKILLS'
    },
    exp: {
      item0: {
        date: '2025–2026',
        title: 'Kitchen and Restaurant Assistant — RIU',
        desc: 'Support with kitchen and dining room tasks.'
      },
      item1: {
        date: '2024',
        title: 'Kitchen Assistant — Sawade Restaurant',
        desc: 'Preparing and cutting ingredients, assisting with hot and cold dishes, and maintaining kitchen cleanliness.'
      },
      item2: {
        date: '2019–2022',
        title: 'Dishwasher — Sabalan Restaurant',
        desc: 'Cleaning tableware, utensils, and kitchen equipment. Maintaining order and adhering to hygiene standards.'
      },
      item3: {
        date: '2015–2019',
        title: 'Waitress — Restaurant in Ukraine',
        desc: 'Customer service, order management, processing payments, and preparing the dining area.'
      },
      item4: {
        date: '2013–2015',
        title: 'Kitchen Assistant / Kitchen Porter — Restaurant in Ukraine',
        desc: 'Preparing ingredients, assisting the chef, cleaning, and performing auxiliary kitchen tasks.'
      },
      item5: {
        date: '2010–2012',
        title: 'Sales Advisor — Company in Ukraine',
        desc: 'Advising clients, managing orders, finding new customers, negotiating, and commercial follow-up.'
      }
    },
    edu: {
      item1: 'Secondary vocational education',
      item2: 'Complete secondary education'
    },
    courses: {
      c1: { name: 'Kitchen Assistant — Centro de Formación Surge (2023)', hours: '84 hours' },
      c2: { name: 'Kitchen Workplace Safety', hours: '60 hours' },
      c3: { name: 'Intensive Conversational Spanish', hours: '200 hours' }
    },
    skills: {
      s1: 'Teamwork',
      s2: 'Interpersonal communication',
      s3: 'Responsibility and commitment',
      s4: 'Attention to detail',
      s5: 'Organization and time management'
    }
  },

  ru: {
    meta: {
      title: 'LIUDMYLA KYRPA | Резюме',
      description:
        'Профессиональное резюме Liudmyla Kyrpa. Опыт работы на кухне, в сфере гостеприимства, обслуживания клиентов и работы в команде. Доступна в Испании.'
    },
    aria: {
      langSwitcher: 'Выбор языка',
      downloadPdf: 'Скачать резюме в PDF',
      cvSheet: 'Резюме',
      sidebar: 'Личные данные, информация о себе и языки',
      copyPhone: 'Скопировать телефон',
      whatsapp: 'Открыть чат WhatsApp',
      copyEmail: 'Скопировать email'
    },
    ui: {
      downloadPdf: 'Скачать PDF',
      copied: 'Скопировано в буфер обмена'
    },
    profile: {
      firstName: 'LIUDMYLA',
      lastName: 'KYRPA'
    },
    sidebar: {
      aboutTitle: 'О СЕБЕ',
      aboutText:
        'Я общительная, доброжелательная и ответственная. Люблю работать в коллективе, узнавать новое и адаптироваться к разным ситуациям. Мне нравится путешествовать, знакомиться с новыми культурами и общаться с людьми. Отличаюсь позитивным настроем и желанием профессионально развиваться.',
      personalTitle: 'КОНТАКТЫ',
      languagesTitle: 'ЯЗЫКИ'
    },
    personal: {
      addressLabel: 'Адрес',
      phoneLabel: 'Телефон',
      emailLabel: 'Электронная почта'
    },
    languages: {
      spanish: { name: 'Испанский', level: 'B1' },
      english: { name: 'Английский', level: 'A1' },
      ukrainian: { name: 'Украинский', level: 'Родной' },
      russian: { name: 'Русский', level: 'Родной' }
    },
    sections: {
      experience: 'ОПЫТ РАБОТЫ',
      education: 'ОБРАЗОВАНИЕ',
      courses: 'ДОПОЛНИТЕЛЬНОЕ ОБРАЗОВАНИЕ',
      skills: 'НАВЫКИ'
    },
    exp: {
      item0: {
        date: '2025–2026',
        title: 'Помощник кухни и зала — RIU',
        desc: 'Помощь в выполнении задач на кухне и в зале.'
      },
      item1: {
        date: '2024',
        title: 'Помощник повара — Ресторан Sawade',
        desc: 'Подготовка и нарезка ингредиентов, помощь в приготовлении холодных и горячих блюд, поддержание чистоты на кухне.'
      },
      item2: {
        date: '2019–2022',
        title: 'Мойщик посуды — Ресторан Sabalan',
        desc: 'Мытьё посуды, кухонного инвентаря и оборудования. Поддержание порядка и соблюдение санитарных норм.'
      },
      item3: {
        date: '2015–2019',
        title: 'Официант — Ресторан в Украине',
        desc: 'Обслуживание гостей, приём заказов, расчёт клиентов и подготовка обеденного зала.'
      },
      item4: {
        date: '2013–2015',
        title: 'Помощник повара / Кухонный работник — Ресторан в Украине',
        desc: 'Подготовка ингредиентов, помощь повару, уборка и выполнение вспомогательных кухонных задач.'
      },
      item5: {
        date: '2010–2012',
        title: 'Менеджер по продажам — Компания в Украине',
        desc: 'Консультирование клиентов, оформление заказов, поиск новых клиентов, ведение переговоров и сопровождение сделок.'
      }
    },
    edu: {
      item1: 'Среднее профессиональное образование',
      item2: 'Среднее-полное образование'
    },
    courses: {
      c1: { name: 'Помощник повара — Centro de Formación Surge (2023)', hours: '84 часа' },
      c2: { name: 'Безопасность труда на кухне', hours: '60 часов' },
      c3: { name: 'Интенсивный разговорный испанский язык', hours: '200 часов' }
    },
    skills: {
      s1: 'Работа в команде',
      s2: 'Межличностное общение',
      s3: 'Ответственность и надёжность',
      s4: 'Внимательность к деталям',
      s5: 'Организованность и управление временем'
    }
  },

  uk: {
    meta: {
      title: 'LIUDMYLA KYRPA | Резюме',
      description:
        'Професійне резюме Liudmyla Kyrpa. Досвід роботи на кухні, у сфері гостинності, обслуговування клієнтів та роботи в команді. Доступна в Іспанії.'
    },
    aria: {
      langSwitcher: 'Вибір мови',
      downloadPdf: 'Завантажити резюме у PDF',
      cvSheet: 'Резюме',
      sidebar: 'Особисті дані, інформація про себе та мови',
      copyPhone: 'Скопіювати телефон',
      whatsapp: 'Відкрити чат WhatsApp',
      copyEmail: 'Скопіювати email'
    },
    ui: {
      downloadPdf: 'Завантажити PDF',
      copied: 'Скопійовано в буфер обміну'
    },
    profile: {
      firstName: 'LIUDMYLA',
      lastName: 'KYRPA'
    },
    sidebar: {
      aboutTitle: 'ПРО МЕНЕ',
      aboutText:
        'Я товариська, доброзичлива та відповідальна. Люблю працювати в колективі, дізнаватися нове та адаптуватися до різних ситуацій. Мені подобається подорожувати, знайомитися з новими культурами та спілкуватися з людьми. Відзначаюся позитивним настроєм і бажанням професійно розвиватися.',
      personalTitle: 'КОНТАКТИ',
      languagesTitle: 'МОВИ'
    },
    personal: {
      addressLabel: 'Адреса',
      phoneLabel: 'Телефон',
      emailLabel: 'Електронна пошта'
    },
    languages: {
      spanish: { name: 'Іспанська', level: 'B1' },
      english: { name: 'Англійська', level: 'A1' },
      ukrainian: { name: 'Українська', level: 'Рідна' },
      russian: { name: 'Російська', level: 'Рідна' }
    },
    sections: {
      experience: 'ДОСВІД РОБОТИ',
      education: 'ОСВІТА',
      courses: 'ДОДАТКОВА ОСВІТА ТА КУРСИ',
      skills: 'НАВИЧКИ'
    },
    exp: {
      item0: {
        date: '2025–2026',
        title: 'Помічник кухні та залу — RIU',
        desc: 'Допомога у виконанні завдань на кухні та в залі.'
      },
      item1: {
        date: '2024',
        title: 'Помічник кухаря — Ресторан Sawade',
        desc: 'Підготовка та нарізання інгредієнтів, допомога у приготуванні холодних і гарячих страв, підтримання чистоти на кухні.'
      },
      item2: {
        date: '2019–2022',
        title: 'Мийник посуду — Ресторан Sabalan',
        desc: 'Миття посуду, кухонного інвентарю та обладнання. Підтримання порядку та дотримання санітарних норм.'
      },
      item3: {
        date: '2015–2019',
        title: 'Офіціант — Ресторан в Україні',
        desc: 'Обслуговування гостей, прийом замовлень, розрахунок клієнтів та підготовка обідньої зали.'
      },
      item4: {
        date: '2013–2015',
        title: 'Помічник кухаря / Кухонний працівник — Ресторан в Україні',
        desc: 'Підготовка інгредієнтів, допомога кухарю, прибирання та виконання допоміжних кухонних завдань.'
      },
      item5: {
        date: '2010–2012',
        title: 'Менеджер з продажу — Компанія в Україні',
        desc: 'Консультування клієнтів, оформлення замовлень, пошук нових клієнтів, ведення переговорів та супровід угод.'
      }
    },
    edu: {
      item1: 'Середня професійна освіта',
      item2: 'Повна загальна середня освіта'
    },
    courses: {
      c1: { name: 'Помічник кухаря — Centro de Formación Surge (2023)', hours: '84 години' },
      c2: { name: 'Безпека праці на кухні', hours: '60 годин' },
      c3: { name: 'Інтенсивна розмовна іспанська мова', hours: '200 годин' }
    },
    skills: {
      s1: 'Робота в команді',
      s2: 'Міжособистісне спілкування',
      s3: 'Відповідальність та відданість справі',
      s4: 'Уважність до деталей',
      s5: 'Організованість та управління часом'
    }
  }
};

let currentLang = DEFAULT_LANG;
let toastTimer = null;

/**
 * Resolve a dot-separated key (e.g., "exp.item1.title") from a translation object.
 */
function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

/**
 * Read saved language from localStorage.
 * Always defaults to Spanish ('es') on first visit.
 */
function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return DEFAULT_LANG;
}

/**
 * Save selected language to localStorage.
 */
function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

/**
 * Apply translations to the DOM for the specified language.
 */
function applyTranslations(lang) {
  currentLang = lang;
  const dict = translations[lang] || translations[DEFAULT_LANG];

  document.documentElement.lang = lang;
  document.title = dict.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', dict.meta.description);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', dict.meta.title);
  }

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', dict.meta.description);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = getNestedValue(dict, key);
    if (value !== null) {
      el.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    const value = getNestedValue(dict, key);
    if (value !== null) {
      el.setAttribute('aria-label', value);
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

/**
 * Switch language with a subtle transition animation.
 */
function switchLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) {
    return;
  }

  const sheet = document.querySelector('.cv-sheet');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  saveLanguage(lang);

  if (!sheet || prefersReducedMotion) {
    applyTranslations(lang);
    return;
  }

  sheet.classList.add('is-translating');
  window.setTimeout(() => {
    applyTranslations(lang);
    sheet.classList.remove('is-translating');
  }, 110);
}

/**
 * Show a temporary toast notification.
 */
function showToast(message) {
  const toast = document.getElementById('copyToast');
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
}

/**
 * Copy text to clipboard with fallback for non-HTTPS contexts.
 */
function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        resolve();
      } else {
        reject(new Error('Copy command failed'));
      }
    } catch (err) {
      document.body.removeChild(textarea);
      reject(err);
    }
  });
}

/**
 * Initialize IntersectionObserver for scroll reveal animations.
 */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Initialize application.
 */
function init() {
  const initialLang = getInitialLanguage();
  applyTranslations(initialLang);

  // Language switcher click handlers
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (currentLang !== targetLang) {
        switchLanguage(targetLang);
      }
    });
  });

  // Copy contact buttons
  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      if (!value) {
        return;
      }
      copyToClipboard(value)
        .then(() => {
          const dict = translations[currentLang] || translations[DEFAULT_LANG];
          showToast(dict.ui.copied);
        })
        .catch(() => {
          // Silently ignore if clipboard is blocked
        });
    });
  });

  // PDF Download via native browser print
  const pdfBtn = document.getElementById('downloadPdfBtn');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      window.print();
    });
  }

  initScrollAnimations();
}

document.addEventListener('DOMContentLoaded', init);
