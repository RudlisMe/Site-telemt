const translations = {
  ru: {
    nav_features: 'Возможности', nav_how: 'Как работает', nav_support: 'Поддержка', download_short: 'Скачать',
    hero_eyebrow: 'Бесплатное iOS-приложение', hero_title: 'Собственный Telegram proxy без терминала',
    hero_text: 'Telemt Installer помогает установить и управлять Telemt MTProxy на вашем VPS через простой iOS-интерфейс. Введите данные сервера, нажмите Install и получите готовую Telegram-ссылку.',
    cta_appstore: 'Скачать в App Store', cta_how: 'Как это работает', badge_free: 'Бесплатно', badge_ios: 'Для iOS', badge_no_terminal: 'Без Terminal',
    problem_kicker: 'Задача', problem_title: 'Telemt мощный, но установка требует терминала',
    problem_text: 'Оригинальный Telemt устанавливается через командную строку: нужно подключаться к VPS, запускать install-скрипт, задавать параметры и получать Telegram-ссылку вручную. Telemt Installer делает этот процесс понятным для обычного пользователя.',
    pain_1_title: 'Нужен SSH и терминал', pain_1_text: 'Не каждый пользователь хочет работать с командами.', pain_2_title: 'Много параметров', pain_2_text: 'Порт, TLS-домен, secret, режимы proxy и пользователи.', pain_3_title: 'Ссылки вручную', pain_3_text: 'Нужно правильно получить и отправить proxy-ссылку.',
    features_kicker: 'Возможности', features_title: 'Все действия — в приложении', features_text: 'Введите данные VPS, установите Telemt, создайте пользователей и делитесь готовыми Telegram-ссылками.',
    feature_1_title: 'Подключение к VPS', feature_1_text: 'IP-адрес, root-логин и пароль — без ручного SSH.', feature_2_title: 'Установка Telemt', feature_2_text: 'Автоматизация установки без ввода команд.', feature_3_title: 'Proxy-пользователи', feature_3_text: 'Отдельные пользователи для людей или групп.', feature_4_title: 'Telegram-ссылки', feature_4_text: 'Готовые ссылки подключения и быстрая отправка.',
    how_kicker: 'Как это работает', how_title: 'От VPS до Telegram-ссылки за несколько шагов', step_1: 'Подготовьте VPS', step_2: 'Введите IP и root-доступ', step_3: 'Нажмите Install', step_4: 'Создайте пользователя', step_5: 'Поделитесь ссылкой',
    telemt_title: 'Работает на open-source Telemt', telemt_text: 'Telemt Installer использует open-source проект Telemt — MTProxy-сервер для Telegram, написанный на Rust + Tokio. Приложение переносит технический сценарий установки и управления в понятный интерфейс.', telemt_cta: 'Открыть GitHub проекта',
    free_title: 'Бесплатно', free_text: 'Без подписок и тарифов. Нужен только ваш VPS.', ios_title: 'iOS сейчас', ios_text: 'Первая версия приложения будет доступна для iPhone.', mac_title: 'macOS позже', mac_text: 'В будущем планируется версия для компьютера.',
    faq_title: 'Частые вопросы', faq_1_q: 'Что нужно для работы приложения?', faq_1_a: 'Собственный VPS, IP-адрес сервера, root-логин и пароль.', faq_2_q: 'Нужно ли работать с терминалом?', faq_2_a: 'Нет. Идея приложения — заменить ручные команды понятными действиями в интерфейсе.', faq_3_q: 'Telemt Installer предоставляет proxy-сервер?', faq_3_a: 'Нет. Пользователь использует свой VPS, а приложение помогает установить и настроить Telemt.', faq_4_q: 'Можно ли поделиться proxy-ссылкой?', faq_4_a: 'Да. После создания пользователя можно получить ссылку и отправить ее другим людям.', faq_5_q: 'Приложение платное?', faq_5_a: 'Нет, приложение бесплатное.',
    final_title: 'Запустите собственный Telegram proxy без терминала', final_text: 'Скачайте Telemt Installer в App Store, подключите VPS и получите готовую Telegram-ссылку в несколько шагов.', telegram_channel: 'Telegram-канал'
  },
  en: {
    nav_features: 'Features', nav_how: 'How it works', nav_support: 'Support', download_short: 'Download',
    hero_eyebrow: 'Free iOS app', hero_title: 'Your own Telegram proxy without Terminal',
    hero_text: 'Telemt Installer helps you install and manage Telemt MTProxy on your VPS through a simple iOS app. Enter your server details, tap Install, and get a ready-to-use Telegram proxy link.',
    cta_appstore: 'Download on the App Store', cta_how: 'How it works', badge_free: 'Free', badge_ios: 'For iOS', badge_no_terminal: 'No Terminal',
    problem_kicker: 'Problem', problem_title: 'Telemt is powerful, but setup usually requires Terminal',
    problem_text: 'The original Telemt setup is command-line based: connect to a VPS, run the installer, configure parameters, and retrieve the Telegram proxy link manually. Telemt Installer turns this flow into a clear app-based experience.',
    pain_1_title: 'SSH and Terminal', pain_1_text: 'Not every user wants to work with commands.', pain_2_title: 'Many parameters', pain_2_text: 'Port, TLS domain, secret, proxy modes, and users.', pain_3_title: 'Manual links', pain_3_text: 'You need to generate and share the proxy link correctly.',
    features_kicker: 'Features', features_title: 'Everything happens inside the app', features_text: 'Add VPS details, install Telemt, create users, and share ready-to-use Telegram links.',
    feature_1_title: 'VPS connection', feature_1_text: 'IP address, root login, and password — without manual SSH.', feature_2_title: 'Telemt installation', feature_2_text: 'Automated installation without terminal commands.', feature_3_title: 'Proxy users', feature_3_text: 'Separate users for people or groups.', feature_4_title: 'Telegram links', feature_4_text: 'Ready-to-use proxy links with easy sharing.',
    how_kicker: 'How it works', how_title: 'From VPS to Telegram link in a few steps', step_1: 'Prepare your VPS', step_2: 'Enter IP and root access', step_3: 'Tap Install', step_4: 'Create a user', step_5: 'Share the link',
    telemt_title: 'Powered by open-source Telemt', telemt_text: 'Telemt Installer is built around the open-source Telemt project — an MTProxy server for Telegram written in Rust + Tokio. The app moves the technical installation and management flow into a clear interface.', telemt_cta: 'Open GitHub project',
    free_title: 'Free', free_text: 'No subscriptions or pricing plans. You only need your own VPS.', ios_title: 'iOS now', ios_text: 'The first version will be available for iPhone.', mac_title: 'macOS later', mac_text: 'A desktop version is planned for the future.',
    faq_title: 'FAQ', faq_1_q: 'What do I need to use the app?', faq_1_a: 'Your own VPS, server IP address, root login, and password.', faq_2_q: 'Do I need Terminal?', faq_2_a: 'No. The app is designed to replace manual terminal commands with clear app actions.', faq_3_q: 'Does Telemt Installer provide a proxy server?', faq_3_a: 'No. You use your own VPS, and the app helps install and configure Telemt.', faq_4_q: 'Can I share a proxy link?', faq_4_a: 'Yes. After creating a user, you can generate and share a Telegram proxy link.', faq_5_q: 'Is the app paid?', faq_5_a: 'No, the app is free.',
    final_title: 'Launch your own Telegram proxy without Terminal', final_text: 'Download Telemt Installer from the App Store, connect your VPS, and get a Telegram proxy link in a few steps.', telegram_channel: 'Telegram channel'
  }
};

function setLang(lang) {
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang;
  document.title = lang === 'en'
    ? 'Telemt Installer — your own Telegram proxy without Terminal'
    : 'Telemt Installer — собственный Telegram proxy без терминала';
  document.querySelector('meta[name="description"]').setAttribute('content', lang === 'en'
    ? 'A free iOS app for installing and managing Telemt MTProxy on your VPS. Create users and share Telegram proxy links without using Terminal.'
    : 'Бесплатное iOS-приложение для установки и управления Telemt MTProxy на вашем VPS. Создавайте пользователей и делитесь Telegram proxy-ссылками без работы с терминалом.');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang button').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  localStorage.setItem('telemt-lang', lang);
}

document.querySelectorAll('.lang button').forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));
setLang(localStorage.getItem('telemt-lang') || 'ru');

const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.mobile-menu');
menuBtn.addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
