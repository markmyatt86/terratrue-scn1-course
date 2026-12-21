/* Start-up and the developer panel (press the ` key, or open the page with ?debug=1). */
(function () {
  'use strict';
  const dev = document.getElementById('dev');
  function refresh() {
    if (!dev.classList.contains('on')) return;
    const jump = ['title', 'desk', 'call', 'timecard', 'chat', 'coach', 'selfcheck', 's2title', 's2msg', 's2setup', 's2call', 's2timecard', 's2chat', 's2coach', 's2selfcheck', 's2end'];
    // Scenario 2 fakes: paperwork, release, arrival, slot, follow-up
    const fakes2 = [
      ['S2 all accurate', 'sent', 'pending', 'unconfirmed', 'accurate', true], ['S2 postpone, no follow-up', 'sent', 'pending', 'unconfirmed', 'accurate', false],
      ['S2 release pending only', 'unclear', 'pending', 'unconfirmed', 'accurate', false], ['S2 slot unresolved', 'unclear', 'unclear', 'unclear', 'unresolved', false],
      ['S2 released, keep slot', 'sent', 'released', 'unconfirmed', 'incorrect', false], ['S2 released, arrival unclear, keep', 'sent', 'released', 'unclear', 'incorrect', false],
      ['S2 invalid (empty)', '', '', '', '', false]
    ];
    const fakes = [
      ['both accurate', 'accurate', 'accurate'], ['space ok, owner unclear', 'accurate', 'owner_unclear'], ['layout wrong', 'accurate', 'incorrect'],
      ['space wrong', 'incorrect', 'accurate'], ['both wrong', 'incorrect', 'incorrect'], ['space unresolved', 'unresolved', 'accurate'], ['invalid (empty)', '', '']
    ];
    const lastCheck = TT.logLines.filter(l => /OUTCOME CHECK/.test(l)).slice(-1)[0] || 'none yet';
    dev.innerHTML = '<button data-copy="1" style="font-weight:bold;">Copy report</button> <span id="copied"></span><br><b>Screen:</b> ' + TT.current + '<br><b>Last outcome check:</b> ' + lastCheck + '<h4>Jump to</h4>' + jump.map(j => '<button data-j="' + j + '">' + j + '</button>').join('') +
      '<h4>Fake Sofia outcome, then chat</h4>' + fakes.map((f, i) => '<button data-f="' + i + '">' + f[0] + '</button>').join('') +
      '<h4>Fake Sofia Scn 2 outcome, then chat</h4>' + fakes2.map((f, i) => '<button data-g="' + i + '">' + f[0] + '</button>').join('') +
      '<h4>Variables</h4><div class="v">' + Object.entries(TT.V).map(([k, v]) => k + ' = ' + JSON.stringify(v)).join('\n') + '</div>' +
      '<h4>Log</h4><div class="v">' + TT.logLines.slice(-25).join('\n') + '</div>';
    dev.querySelector('[data-copy]').onclick = () => {
      const txt = 'Screen: ' + TT.current + '\nVARIABLES\n' + Object.entries(TT.V).map(([k, v]) => k + ' = ' + JSON.stringify(v)).join('\n') + '\n\nLOG (last 60)\n' + TT.logLines.slice(-60).join('\n');
      const done = ok => { const c = document.getElementById('copied'); if (c) c.textContent = ok ? ' copied: paste it into the chat' : ' copy failed'; };
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => done(true), () => { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); done(ok); });
    };
    dev.querySelectorAll('[data-j]').forEach(b => b.onclick = () => TT.go(b.dataset.j, b.dataset.j === 'desk' ? { view: 's1-start' } : {}, true));
    dev.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const f = fakes2[+b.dataset.g]; ['S2_Paperwork', 'S2_CustomsRelease', 'S2_ArrivalTime', 'S2_FridaySlot'].forEach((n, i) => TT.setVar(n, f[i + 1])); TT.setVar('S2_FollowUp', f[5]); TT.setVar('S2_Sim_Complete', true); TT.go('s2chat', {}, true); });
    dev.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = fakes[+b.dataset.f]; TT.setVar('S1_SpaceCheck', f[1]); TT.setVar('S1_LayoutApproval', f[2]); TT.setVar('S1_Sim_Complete', true); TT.go('chat', {}, true); });
  }
  TT.devRefresh = refresh;
  document.addEventListener('keydown', e => { if (e.key === '`' || e.key === 'F2') { dev.classList.toggle('on'); refresh(); } });
  if (TT.CONFIG.debug) dev.classList.add('on');
  setInterval(() => { if (dev.classList.contains('on')) refresh(); }, 2000);

  TT.fit();
  const startAt = new URLSearchParams(location.search).get('screen');
  TT.enter(startAt || 'title', startAt === 'desk' ? { view: 's1-start' } : {});
})();
