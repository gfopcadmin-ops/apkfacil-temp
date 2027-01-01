(function(){
  const L = CFG.labels || {};
  const m = boot();
  const U = ['C','F','K'], uname = {C:'°C',F:'°F',K:'K'};
  m.innerHTML = `<div class="card">
    <div class="field"><label>${esc(L.value||'')}</label><input type="text" inputmode="decimal" id="v" value="100"></div>
    <div class="field"><label>${esc(L.from||'')}</label><div class="seg" id="fu">${U.map((u,i)=>`<button data-v="${u}" class="${i===0?'on':''}">${uname[u]}</button>`).join('')}</div></div>
    <div class="field"><label>${esc(L.to||'')}</label><div class="seg" id="tu">${U.map((u,i)=>`<button data-v="${u}" class="${i===1?'on':''}">${uname[u]}</button>`).join('')}</div></div>
    <button class="btn ghost" id="swap">⇅ ${esc(L.swap||'')}</button>
  </div>
  <div class="card">
    <div class="result"><div class="lbl">${esc(T('result'))}</div><div class="big" id="big">—</div><div class="sub" id="sub"></div></div>
    <table class="t" id="tbl"></table>
  </div>`;
  let from = 'C', to = 'F';
  const seg = (id, cb) => $$('#'+id+' button').forEach(b => b.onclick = function(){ $$('#'+id+' button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); cb(b.dataset.v); });
  seg('fu', v => { from = v; calc(); }); seg('tu', v => { to = v; calc(); });
  function toC(v,u){ return u === 'C' ? v : u === 'F' ? (v - 32) * 5 / 9 : v - 273.15; }
  function fromC(c,u){ return u === 'C' ? c : u === 'F' ? c * 9 / 5 + 32 : c + 273.15; }
  function calc(){
    const v = parseFloat(String($('#v').value).replace(',','.')), big = $('#big'), sub = $('#sub'), tbl = $('#tbl');
    if(!isFinite(v)){ big.textContent = '—'; sub.textContent = T('err'); tbl.innerHTML=''; return; }
    const c = toC(v, from), out = fromC(c, to);
    big.innerHTML = num(out, 2) + ' <small>' + uname[to] + '</small>';
    sub.textContent = num(v, 2) + ' ' + uname[from] + ' = ' + num(out, 2) + ' ' + uname[to];
    const map = {C: c, F: fromC(c, 'F'), K: fromC(c, 'K')};
    tbl.innerHTML = '<thead><tr><th>' + esc(L.all||'') + '</th><th>' + esc(T('result')) + '</th></tr></thead><tbody>' + U.map(u => `<tr><td>${uname[u]}</td><td><b>${num(map[u], 2)} ${uname[u]}</b></td></tr>`).join('') + '</tbody>';
  }
  $('#v').addEventListener('input', calc);
  $('#swap').onclick = function(){ const t = from; from = to; to = t; $$('#fu button').forEach(b => b.classList.toggle('on', b.dataset.v === from)); $$('#tu button').forEach(b => b.classList.toggle('on', b.dataset.v === to)); calc(); };
  calc();
})();
