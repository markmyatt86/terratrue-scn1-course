/* Start-up and the developer panel (press the ` key, or open the page with ?debug=1). */
(function () {
  'use strict';
  const dev = document.getElementById('dev');
  function refresh() {
    if (!dev.classList.contains('on')) return;
    const jump = ['title', 'desk', 'call', 'timecard', 'chat', 'coach', 'selfcheck', 'next'];
    const fakes = [
      ['both accurate', 'accurate', 'accurate'], ['space ok, owner unclear', 'accurate', 'owner_unclear'], ['layout wrong', 'accurate', 'incorrect'],
      ['space wrong', 'incorrect', 'accurate'], ['both wrong', 'incorrect', 'incorrect'], ['space unresolved', 'unresolved', 'accurate'], ['invalid (empty)', '', '']
    ];
    dev.innerHTML = '<b>Screen:</b> ' + TT.current + '<h4>Jump to</h4>' + jump.map(j => '<button data-j="' + j + '">' + j + '</button>').join('') +
      '<h4>Fake Sofia outcome, then chat</h4>' + fakes.map((f, i) => '<button data-f="' + i + '">' + f[0] + '</button>').join('') +
      '<h4>Variables</h4><div class="v">' + Object.entries(TT.V).map(([k, v]) => k + ' = ' + JSON.stringify(v)).join('\n') + '</div>' +
      '<h4>Log</h4><div class="v">' + TT.logLines.slice(-25).join('\n') + '</div>';
    dev.querySelectorAll('[data-j]').forEach(b => b.onclick = () => TT.go(b.dataset.j, b.dataset.j === 'desk' ? { view: 's1-start' } : {}, true));
    dev.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = fakes[+b.dataset.f]; TT.setVar('S1_SpaceCheck', f[1]); TT.setVar('S1_LayoutApproval', f[2]); TT.setVar('S1_Sim_Complete', true); TT.go('chat', {}, true); });
  }
  TT.devRefresh = refresh;
  document.addEventListener('keydown', e => { if (e.key === '`') { dev.classList.toggle('on'); refresh(); } });
  if (TT.CONFIG.debug) dev.classList.add('on');
  setInterval(() => { if (dev.classList.contains('on')) refresh(); }, 2000);

  TT.fit();
  const startAt = new URLSearchParams(location.search).get('screen');
  TT.enter(startAt || 'title', startAt === 'desk' ? { view: 's1-start' } : {});
})();
