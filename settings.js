async function login(){
  const server = document.getElementById('serverUrl').value || 'http://192.168.1.1:2017'
  const username = document.getElementById('username').value
  const password = document.getElementById('password').value
  const status = document.getElementById('status')
  const loginButton = document.getElementById('btnLogin')
  if(loginButton.disabled) return
  loginButton.disabled = true
  status.textContent = ''
  try{
    const url = panelUrl(server)
    const data = await callApi(url, null, 'login', 'POST', {username, password})
    if(typeof data?.token !== 'string' || !data.token) throw new Error(t('invalid_panel'))
    await setServer({serverUrl: url, token: data.token, username})
    document.getElementById('password').value = ''
    await storage.remove(['settings_draft_serverUrl','settings_draft_username'])
    status.textContent = t('login_ok')
    setTimeout(()=>{ location.href = 'popup.html' }, 400)
  }catch(e){ status.textContent = t('login_failed') + e.message }
  finally{ loginButton.disabled = false }
}

window.onload = async ()=>{
  const s = await getServer()
  await storage.remove('settings_draft_password')
  const draft = await storage.get(['settings_draft_serverUrl','settings_draft_username'])
  const address = document.getElementById('serverUrl')
  address.value = (!s.token && draft.settings_draft_serverUrl) || s.serverUrl || defaultPanel
  address.readOnly = !!s.token
  document.getElementById('username').value = (!s.token && draft.settings_draft_username) || s.username || ''
  document.getElementById('password').onkeydown = e=>{ if(e.key === 'Enter') login() }
  // toggle UI if already logged in
  if(s && s.token){
    document.getElementById('authInputs').style.display = 'none'
    document.getElementById('loggedIn').style.display = 'block'
    document.getElementById('loggedName').textContent = s.username || ''
  } else {
    document.getElementById('authInputs').style.display = 'block'
    document.getElementById('loggedIn').style.display = 'none'
  }
  document.getElementById('btnLogin').onclick = login
  document.getElementById('btnLogout').onclick = async ()=>{
    await storage.remove(['token','username'])
    address.readOnly = false
    document.getElementById('username').value = ''
    document.getElementById('authInputs').style.display = 'block'
    document.getElementById('loggedIn').style.display = 'none'
    document.getElementById('status').textContent = t('logged_out')
  }
  document.getElementById('btnBack').onclick = ()=>{ location.href = 'popup.html' }

  // --- Browser proxy settings ---
  function sendMsg(msg){ return new Promise(res=>{ try{ chrome.runtime.sendMessage(msg, r=>res(r)) }catch(e){ res(null) } }) }
  const proxyEnabled = document.getElementById('proxyEnabled')
  const proxyHost = document.getElementById('proxyHost')
  const proxyPort = document.getElementById('proxyPort')
  const proxyScheme = document.getElementById('proxyScheme')
  const proxyDomains = document.getElementById('proxyDomains')
  const proxyStatus = document.getElementById('proxyStatus')
  const btnSaveProxy = document.getElementById('btnSaveProxy')

  async function loadProxy(){
    const r = await sendMsg({type:'PROXY_GET_CONFIG'})
    if(!r || !r.ok) return
    const cfg = r.cfg || {}
    if(proxyEnabled) proxyEnabled.checked = !!cfg.proxy_enabled
    if(proxyHost) proxyHost.value = cfg.proxy_host || '192.168.1.1'
    if(proxyPort) proxyPort.value = cfg.proxy_port || 20171
    if(proxyScheme) proxyScheme.value = cfg.proxy_scheme || 'http'
    if(proxyDomains) proxyDomains.value = (cfg.proxy_domains || []).join('\n')
  }
  loadProxy()

  if(btnSaveProxy) btnSaveProxy.onclick = async ()=>{
    if(proxyStatus) proxyStatus.textContent = ''
    const domains = (proxyDomains.value || '')
      .split(/\r?\n/).map(s=>s.trim().toLowerCase()).filter(Boolean)
    const patch = {
      proxy_enabled: !!proxyEnabled.checked,
      proxy_host: (proxyHost.value || '192.168.1.1').trim(),
      proxy_port: parseInt(proxyPort.value, 10) || 20171,
      proxy_scheme: proxyScheme ? (proxyScheme.value || 'http') : 'http',
      proxy_domains: domains
    }
    const r = await sendMsg({type:'PROXY_SET_CONFIG', patch})
    if(proxyStatus) proxyStatus.textContent = (r && r.ok) ? t('proxy_saved') : ((r && r.error) || t('save_failed'))
  }

  // Language picker
  const langBtns = document.querySelectorAll('.lang-btn')
  function setActiveLang(lang){
    langBtns.forEach(b=>{
      b.classList.toggle('active', b.dataset.lang === lang)
    })
    applyLang(lang)
  }
  storage.get(['lang'], r=>{
    setActiveLang((r && r.lang) || 'en')
  })
  langBtns.forEach(b=>{
    b.addEventListener('click', ()=>{
      const lang = b.dataset.lang
      storage.set({lang})
      setActiveLang(lang)
    })
  })
  // autosave settings inputs to storage so they are not lost on popup close
  const serverEl = document.getElementById('serverUrl')
  const userEl = document.getElementById('username')
  if(serverEl) serverEl.addEventListener('input', ()=>{ const o={settings_draft_serverUrl: serverEl.value}; storage.set(o) })
  if(userEl) userEl.addEventListener('input', ()=>{ const o={settings_draft_username: userEl.value}; storage.set(o) })
}
