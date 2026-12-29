;(function () {
  var LOCALES = ['zh-TW', 'en', 'ja', 'ko', 'es', 'fr', 'de', 'pt', 'ru', 'ar', 'id', 'vi', 'th']
  var RETURN_TEXT = {
    'zh-CN': { app: '返回 APP', h5: '返回网页版', site: '返回官网首页' },
    'zh-TW': { app: '返回 APP', h5: '返回網頁版', site: '返回官網首頁' },
    en: { app: 'Back to app', h5: 'Back to web version', site: 'Back to official site' },
    ja: { app: 'アプリに戻る', h5: 'Web版に戻る', site: '公式サイトに戻る' },
    ko: { app: '앱으로 돌아가기', h5: '웹 버전으로 돌아가기', site: '공식 사이트로 돌아가기' },
    es: { app: 'Volver a la app', h5: 'Volver a la versión web', site: 'Volver al sitio oficial' },
    fr: { app: "Retour à l'application", h5: 'Retour à la version web', site: 'Retour au site officiel' },
    de: { app: 'Zurück zur App', h5: 'Zurück zur Webversion', site: 'Zurück zur offiziellen Website' },
    pt: { app: 'Voltar ao app', h5: 'Voltar à versão web', site: 'Voltar ao site oficial' },
    ru: { app: 'Назад в приложение', h5: 'Назад к веб-версии', site: 'Назад на официальный сайт' },
    ar: { app: 'العودة إلى التطبيق', h5: 'العودة إلى نسخة الويب', site: 'العودة إلى الموقع الرسمي' },
    id: { app: 'Kembali ke Aplikasi', h5: 'Kembali ke Versi Web', site: 'Kembali ke Beranda Situs Resmi' },
    vi: { app: 'Quay lại APP', h5: 'Quay lại bản web', site: 'Quay lại trang chủ trang web chính thức' },
    th: { app: 'กลับไปแอป', h5: 'กลับไปเวอร์ชันเว็บ', site: 'กลับไปหน้าแรกเว็บไซต์ทางการ' }
  }
  var scriptUrl = document.currentScript && document.currentScript.src ? document.currentScript.src : window.location.href
  var base = new URL('.', scriptUrl).pathname
  var params = new URLSearchParams(window.location.search)
  var theme = params.get('theme')
  if (theme === 'dark' || theme === 'light') {
    try {
      window.localStorage.setItem('starlight-theme', theme)
    } catch (e) {}
    document.documentElement.dataset.theme = theme
  }
  var lang = params.get('lang')
  var path = window.location.pathname
  var rest = path.indexOf(base) === 0 ? path.slice(base.length) : null
  if (lang && rest !== null && (lang === 'zh-CN' || LOCALES.indexOf(lang) >= 0)) {
    var segments = rest.split('/')
    var current = LOCALES.indexOf(segments[0]) >= 0 ? segments[0] : 'zh-CN'
    if (current !== lang) {
      var tail = current === 'zh-CN' ? rest : segments.slice(1).join('/')
      var target = base + (lang === 'zh-CN' ? '' : lang + '/') + tail
      window.location.replace(target + window.location.search + window.location.hash)
      return
    }
  }
  function setupReturnBar() {
    var bar = document.querySelector('[data-manual-return]')
    if (!bar) return
    var link = bar.querySelector('[data-manual-return-link]')
    var pageLang = document.documentElement.lang || 'zh-CN'
    var text = RETURN_TEXT[pageLang] || RETURN_TEXT.en
    var from = params.get('from')
    if (from === 'app') {
      link.textContent = '‹ ' + text.app
      link.href = '#'
      link.addEventListener('click', function (event) {
        event.preventDefault()
        if (window.history.length > 1) {
          window.history.back()
        } else {
          try {
            window.close()
          } catch (e) {}
        }
      })
    } else if (from === 'h5') {
      var ret = params.get('return') || ''
      var valid = ret.charAt(0) === '/' && ret.charAt(1) !== '/' && ret.indexOf('\\') < 0
      link.textContent = '‹ ' + text.h5
      link.href = valid ? ret : new URL('../', new URL('.', scriptUrl)).href
    } else {
      link.textContent = '‹ ' + text.site
      link.href = new URL('../', new URL('.', scriptUrl)).href
    }
    var header = document.querySelector('header.header .title-wrapper') || document.querySelector('header.header')
    if (header) {
      bar.classList.add('manual-return-in-header')
      header.insertBefore(bar, header.firstChild)
    }
    bar.hidden = false
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupReturnBar)
  } else {
    setupReturnBar()
  }
})()
