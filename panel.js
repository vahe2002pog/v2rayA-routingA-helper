// Shared by settings and popup. Only user actions initiate API requests.
const storage = chrome.storage.local
const defaultPanel = 'http://192.168.1.1:2017'
function getServer(){ return storage.get(['serverUrl','token','username']) }
function setServer(values){ return storage.set(values) }

function panelUrl(value){
  let url
  try { url = new URL(String(value || '').trim() || defaultPanel) }
  catch { throw new Error(t('invalid_panel')) }
  if(!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
    throw new Error(t('invalid_panel'))
  return url.origin + url.pathname.replace(/\/+$/, '').replace(/\/api$/, '')
}

async function callApi(server, token, path, method, body){
  const url = panelUrl(server) + '/api/' + path
  const headers = {Accept:'application/json'}
  if(body) headers['Content-Type'] = 'application/json'
  if(token) headers.Authorization = token.replace(/^Bearer\s+/i, '')
  const controller = new AbortController()
  const timer = setTimeout(()=>controller.abort(), 8000)
  try {
    const r = await fetch(url, {
      method, headers, body: JSON.stringify(body), signal: controller.signal,
      redirect:'error', credentials:'omit', cache:'no-store'
    })
    let response
    try { response = await r.json() }
    catch(e){ if(e.name === 'AbortError') throw e }
    if(token && (r.status === 401 || response?.errorCode === 'SESSION_INVALID' || response?.code === 'UNAUTHORIZED')){
      const current = await getServer()
      if(current.token === token && panelUrl(current.serverUrl) === panelUrl(server))
        await storage.remove('token')
      throw new Error(t('session_expired'))
    }
    if(response?.data?.first) throw new Error(t('first_account'))
    if(response?.errorCode === 'WRONG_CREDENTIALS') throw new Error(t('wrong_credentials'))
    if(!r.ok || response?.code !== 'SUCCESS'){
      const message = response?.message
      throw new Error(typeof message === 'string' && message ? message :
        (r.ok ? t('invalid_panel') : 'HTTP ' + r.status))
    }
    return response.data
  } catch(e) {
    if(e.name === 'AbortError') throw new Error(t('panel_timeout'))
    if(e instanceof TypeError) throw new Error(t('panel_unreachable'))
    throw e
  } finally { clearTimeout(timer) }
}
