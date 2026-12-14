document.addEventListener('DOMContentLoaded', async ()=>{
	// if user not authorized, open settings automatically
	try{
		if(typeof getServer === 'function'){
			const s = await getServer()
			if(!s || !s.token){ location.href = 'settings.html'; return }
		}
	}catch(e){ /* fallthrough to UI if check fails */ }
	const openSettings = document.getElementById('openSettings')
	if(openSettings) openSettings.addEventListener('click', ()=>{ location.href = 'settings.html' })
		const headerRefresh = document.getElementById('headerRefresh')
		if(headerRefresh){
			headerRefresh.addEventListener('click', async ()=>{
				// try to immediately update currentHost display too
				if(typeof getCurrentTabHost === 'function'){
					try{ const h = await getCurrentTabHost(); const el = document.getElementById('currentHost'); if(el) el.textContent = h || '-' }catch(e){}
				}
				// also reload active tab to reflect changes
				try{ chrome.tabs.query({active:true,currentWindow:true}, tabs=>{ if(tabs && tabs[0] && tabs[0].id) chrome.tabs.reload(tabs[0].id) }) }catch(e){}
			})
		}

        // Explicit commands only: never poll the panel for core status.
        const coreButtons = [document.getElementById('coreStart'), document.getElementById('coreStop'), document.getElementById('coreStatus')]
        let coreRequestPending = false
        async function controlCore(method){
            if(coreRequestPending) return
            coreRequestPending = true
            coreButtons.forEach(button=>{ button.disabled = true })
            const status = document.getElementById('status')
            status.textContent = t('core_pending')
            try{
                const s = await getServer()
                if(!s.token) throw new Error(t('session_expired'))
                const data = await callApi(s.serverUrl, s.token, method === 'GET' ? 'touch' : 'v2ray', method)
                if(typeof data?.running !== 'boolean') throw new Error(t('invalid_panel'))
                status.textContent = t(data.networkPaused ? 'core_paused' : data.running ? 'core_running' : 'core_stopped')
            }catch(e){
                status.textContent = t('core_command_failed') + e.message
            }finally{
                coreRequestPending = false
                coreButtons.forEach(button=>{ button.disabled = false })
            }
        }
        coreButtons[0].addEventListener('click', ()=>controlCore('POST'))
        coreButtons[1].addEventListener('click', ()=>controlCore('DELETE'))
        coreButtons[2].addEventListener('click', ()=>controlCore('GET'))

		// --- Per-site proxy switch ---
		const proxySiteToggle = document.getElementById('proxySiteToggle')
		const proxyHint = document.getElementById('proxyHint')

		function sendMsg(msg){
			return new Promise(res=>{ try{ chrome.runtime.sendMessage(msg, r=>res(r)) }catch(e){ res(null) } })
		}

		async function refreshProxyUi(){
			if(!proxySiteToggle) return
			let host = ''
			try{ if(typeof getCurrentTabHost === 'function') host = await getCurrentTabHost() }catch(e){}
			const r = await sendMsg({type:'PROXY_GET_CONFIG'})
			const cfg = (r && r.cfg) || {}
			const list = Array.isArray(cfg.proxy_domains) ? cfg.proxy_domains : []
			const hLow = String(host || '').toLowerCase().replace(/^www\./, '')
			const inList = !!host && list.some(d=>{
				const dd = String(d || '').trim().toLowerCase()
				return dd && (hLow === dd || hLow.endsWith('.' + dd))
			})
			proxySiteToggle.dataset.host = host || ''
			proxySiteToggle.checked = !!inList
			proxySiteToggle.disabled = !host
			if(proxyHint){
				if(!host) proxyHint.textContent = t('proxy_hint_no_host') || ''
				else if(!cfg.proxy_enabled && inList) proxyHint.textContent = t('proxy_hint_disabled') || ''
				else if(inList) proxyHint.textContent = (t('proxy_via') || 'via') + ' ' + cfg.proxy_host + ':' + cfg.proxy_port
				else proxyHint.textContent = ''
			}
		}

		if(proxySiteToggle){
			proxySiteToggle.addEventListener('change', async ()=>{
				const host = proxySiteToggle.dataset.host
				if(!host){ proxySiteToggle.checked = false; return }
				proxySiteToggle.disabled = true
				const r = await sendMsg({type:'PROXY_TOGGLE_DOMAIN', host})
				proxySiteToggle.disabled = false
				const status = document.getElementById('status')
				if(r && r.ok){
					if(status) status.textContent = r.added ? (t('proxy_site_added') || '') : (t('proxy_site_removed') || '')
					try{ chrome.tabs.query({active:true,currentWindow:true}, tabs=>{ if(tabs && tabs[0] && tabs[0].id) chrome.tabs.reload(tabs[0].id) }) }catch(e){}
				} else {
					proxySiteToggle.checked = !proxySiteToggle.checked
				}
				await refreshProxyUi()
			})
		}
		refreshProxyUi()

		// open panel button
		const openPanel = document.getElementById('openPanel')
		if(openPanel){
			openPanel.addEventListener('click', async ()=>{
				try{
					const s = await getServer()
					const url = panelUrl(s.serverUrl) + '/'
					chrome.tabs.create({url})
				}catch(e){ window.open('http://192.168.1.1:2017/') }
			})
		}
})
