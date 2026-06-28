const KEY = 'patchwave-v1'
const RINGS = [
  { id: 'pilot', name: 'Pilot Ring', pct: 5, desc: 'Canary hosts — first to patch' },
  { id: 'dev', name: 'Development', pct: 15, desc: 'Non-prod dev/test' },
  { id: 'staging', name: 'Staging', pct: 20, desc: 'Pre-prod validation' },
  { id: 'production', name: 'Production', pct: 60, desc: 'Production fleet' },
]

let state = JSON.parse(localStorage.getItem(KEY) || 'null') || {
  campaign: 'June 2026 — Security Updates',
  kb: 'KB5034441',
  servers: [
    { id: '1', host: 'pilot-web-01.corp.example.com', ring: 'pilot', os: 'Windows Server', status: 'done' },
    { id: '2', host: 'dev-app-03.corp.example.com', ring: 'dev', os: 'Ubuntu', status: 'done' },
    { id: '3', host: 'stg-sql-01.corp.example.com', ring: 'staging', os: 'Windows Server', status: 'pending' },
    { id: '4', host: 'prod-web-12.corp.example.com', ring: 'production', os: 'Windows Server', status: 'pending' },
    { id: '5', host: 'prod-web-13.corp.example.com', ring: 'production', os: 'Windows Server', status: 'pending' },
    { id: '6', host: 'prod-db-02.corp.example.com', ring: 'production', os: 'RHEL', status: 'failed' },
  ],
}

function save() { localStorage.setItem(KEY, JSON.stringify(state)) }

function render() {
  document.getElementById('campaign-name').value = state.campaign
  document.getElementById('campaign-kb').value = state.kb || ''
  const total = state.servers.length
  const done = state.servers.filter((s) => s.status === 'done').length
  const failed = state.servers.filter((s) => s.status === 'failed').length
  const pending = total - done - failed
  document.getElementById('stats').innerHTML = `
    <div class="stat"><div class="val">${total}</div><div class="lbl">Total servers</div></div>
    <div class="stat"><div class="val" style="color:var(--accent)">${done}</div><div class="lbl">Patched</div></div>
    <div class="stat"><div class="val" style="color:var(--warn)">${pending}</div><div class="lbl">Pending</div></div>
    <div class="stat"><div class="val" style="color:var(--danger)">${failed}</div><div class="lbl">Failed</div></div>
    <div class="stat"><div class="val">${total ? Math.round(done / total * 100) : 0}%</div><div class="lbl">Compliance</div></div>
  `
  document.getElementById('rings').innerHTML = RINGS.map((ring) => {
    const srvs = state.servers.filter((s) => s.ring === ring.id)
    const ringDone = srvs.filter((s) => s.status === 'done').length
    const pct = srvs.length ? Math.round(ringDone / srvs.length * 100) : 0
    return `<div class="ring">
      <h3>${ring.name} <span class="tag">${srvs.length} hosts</span></h3>
      <p style="font-size:.78rem;color:var(--muted)">${ring.desc}</p>
      <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
      <p style="font-size:.75rem;color:var(--muted)">${pct}% complete</p>
      <ul class="server-list">${srvs.map((s) => `
        <li>
          <span>${s.host}<br><small style="color:var(--muted)">${s.os}</small></span>
          <span>
            <select data-id="${s.id}" class="status-sel" style="font-size:.72rem;padding:.2rem">
              <option value="pending" ${s.status==='pending'?'selected':''}>Pending</option>
              <option value="done" ${s.status==='done'?'selected':''}>Done</option>
              <option value="failed" ${s.status==='failed'?'selected':''}>Failed</option>
            </select>
            <button class="btn btn-secondary" style="font-size:.7rem;padding:.15rem .4rem;margin-left:.25rem" data-del="${s.id}">×</button>
          </span>
        </li>`).join('') || '<li style="color:var(--muted)">No servers</li>'}
      </ul>
    </div>`
  }).join('')
  document.querySelectorAll('.status-sel').forEach((sel) => {
    sel.addEventListener('change', () => {
      const s = state.servers.find((x) => x.id === sel.dataset.id)
      if (s) { s.status = sel.value; save(); render() }
    })
  })
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.servers = state.servers.filter((s) => s.id !== btn.dataset.del)
      save(); render()
    })
  })
}

document.getElementById('btn-add-srv').addEventListener('click', () => {
  const host = document.getElementById('srv-host').value.trim()
  if (!host) return
  state.servers.push({
    id: Date.now().toString(),
    host,
    ring: document.getElementById('srv-ring').value,
    os: document.getElementById('srv-os').value,
    status: 'pending',
  })
  document.getElementById('srv-host').value = ''
  save(); render()
})

document.getElementById('btn-save-campaign').addEventListener('click', () => {
  state.campaign = document.getElementById('campaign-name').value
  state.kb = document.getElementById('campaign-kb').value
  save(); render()
})

document.getElementById('btn-export').addEventListener('click', () => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }))
  a.download = 'patchwave-export.json'
  a.click()
})

render()
