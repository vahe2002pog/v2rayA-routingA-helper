const i18n = {
  en: {
    // settings
    settings_title: 'Settings & Auth',
    server_url: 'Server URL',
    username_password: 'Username / Password',
    user_placeholder: 'User',
    pass_placeholder: 'Pass',
    login: 'Login',
    logged_as: 'Logged as',
    logout: 'Logout',
    language: 'Language',
    back: 'Back',
    login_ok: 'Login OK',
    logged_out: 'Logged out',
    login_failed: 'Login failed: ',
    // popup
    proxy_stop: 'Stop',
    proxy_start: 'Start',
    core_pending: 'Sending command...',
    core_status: 'Status',
    core_running: 'Core running',
    core_stopped: 'Core stopped',
    core_paused: 'Waiting for network',
    session_expired: 'Sign in again in Settings',
    invalid_panel: 'Check panel URL',
    first_account: 'Create an account in the panel first',
    wrong_credentials: 'Wrong username or password',
    panel_timeout: 'Panel timeout. Check Status.',
    panel_unreachable: 'Panel unreachable. Check address and network.',
    core_command_failed: 'Could not confirm command result: ',
    current_host: 'Current host:',
    show_domains_title: 'Show contacted domains',
    reload_title: 'Reload',
    open_panel_title: 'Open panel',
    settings_title_btn: 'Settings',
    // rules
    save_failed: 'Save failed: ',
    no_domains: 'No domains recorded for this tab',
    cannot_read_domains: 'Cannot read domains: ',
    refreshing_domains: 'Refreshing domains...',
    refresh_failed: 'Refresh failed: ',
    contacted_domains: 'Contacted domains',
    no_domains_list: '(no domains)',
    copy_domain: 'Copy domain to clipboard',
    close: 'Close',
    // browser proxy
    proxy_site_add: 'Proxy this site',
    proxy_site_remove: 'Unproxy this site',
    proxy_site_added: 'Added to proxy list',
    proxy_site_removed: 'Removed from proxy list',
    proxy_browser_section: 'Browser proxy',
    proxy_browser_enable: 'Enable browser proxy',
    proxy_browser_host: 'Proxy host',
    proxy_browser_port: 'Proxy port',
    proxy_browser_scheme: 'Protocol',
    proxy_browser_mode: 'Mode',
    proxy_mode_include: 'Only listed domains',
    proxy_mode_all: 'All traffic',
    proxy_browser_domains: 'Proxied domains (one per line)',
    proxy_save: 'Save proxy settings',
    proxy_saved: 'Proxy settings saved',
    proxy_on: 'Proxy: ON',
    proxy_off: 'Proxy: OFF',
    proxy_this_site: 'Proxy this site',
    proxy_hint_no_host: 'No host to toggle',
    proxy_hint_disabled: 'Browser proxy is disabled in settings',
    proxy_via: 'via',
  },
  ru: {
    core_pending: 'Отправка команды...',
    core_status: 'Статус',
    core_running: 'Ядро запущено',
    core_stopped: 'Ядро остановлено',
    core_paused: 'Ожидание сети',
    session_expired: 'Войдите заново в настройках',
    invalid_panel: 'Проверьте адрес панели',
    first_account: 'Сначала создайте аккаунт в панели',
    wrong_credentials: 'Неверный логин или пароль',
    panel_timeout: 'Панель не ответила за 8 с. Проверьте статус.',
    panel_unreachable: 'Панель недоступна. Проверьте адрес и сеть.',
    core_command_failed: 'Не удалось подтвердить результат команды: ',
    // settings
    settings_title: 'Настройки',
    server_url: 'URL сервера',
    username_password: 'Логин / Пароль',
    user_placeholder: 'Логин',
    pass_placeholder: 'Пароль',
    login: 'Войти',
    logged_as: 'Вы вошли как',
    logout: 'Выйти',
    language: 'Язык',
    back: 'Назад',
    login_ok: 'Вход выполнен',
    logged_out: 'Вы вышли',
    login_failed: 'Ошибка входа: ',
    // popup
    proxy_stop: 'Стоп',
    proxy_start: 'Старт',
    current_host: 'Текущий хост:',
    show_domains_title: 'Показать домены',
    reload_title: 'Обновить',
    open_panel_title: 'Открыть панель',
    settings_title_btn: 'Настройки',
    // rules
    save_failed: 'Ошибка сохранения: ',
    no_domains: 'Нет доменов для этой вкладки',
    cannot_read_domains: 'Не удалось прочитать домены: ',
    refreshing_domains: 'Обновление доменов...',
    refresh_failed: 'Ошибка обновления: ',
    contacted_domains: 'Запрошенные домены',
    no_domains_list: '(нет доменов)',
    copy_domain: 'Копировать домен',
    close: 'Закрыть',
    // browser proxy
    proxy_site_add: 'Проксировать сайт',
    proxy_site_remove: 'Убрать из прокси',
    proxy_site_added: 'Добавлено в список прокси',
    proxy_site_removed: 'Удалено из списка прокси',
    proxy_browser_section: 'Прокси браузера',
    proxy_browser_enable: 'Включить прокси браузера',
    proxy_browser_host: 'Хост прокси',
    proxy_browser_port: 'Порт прокси',
    proxy_browser_scheme: 'Протокол',
    proxy_browser_mode: 'Режим',
    proxy_mode_include: 'Только указанные домены',
    proxy_mode_all: 'Весь трафик',
    proxy_browser_domains: 'Домены через прокси (по одному на строке)',
    proxy_save: 'Сохранить настройки прокси',
    proxy_saved: 'Настройки прокси сохранены',
    proxy_on: 'Прокси: ВКЛ',
    proxy_off: 'Прокси: ВЫКЛ',
    proxy_this_site: 'Проксировать сайт',
    proxy_hint_no_host: 'Нет хоста для переключения',
    proxy_hint_disabled: 'Прокси браузера отключён в настройках',
    proxy_via: 'через',
  }
}

let currentLang = 'en'

function t(key){
  const dict = i18n[currentLang] || i18n.en
  return dict[key] || (i18n.en[key] || key)
}

function applyLang(lang){
  currentLang = lang
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n')
    const val = t(key)
    if(val) el.textContent = val
  })
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder')
    const val = t(key)
    if(val) el.placeholder = val
  })
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    const key = el.getAttribute('data-i18n-title')
    const val = t(key)
    if(val) el.title = val
  })
}

function loadLang(cb){
  chrome.storage.local.get(['lang'], r=>{
    const lang = (r && r.lang) || 'en'
    applyLang(lang)
    if(cb) cb(lang)
  })
}
