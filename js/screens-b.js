/* Screens B: time card (T6), Teams chat (T7), Maya's debrief (T8), self-check (T12), end card. */
(function () {
  'use strict';
  const { ui, V } = TT;

  // ---------- T6 Time card ----------
  TT.register('timecard', function () {
    TT.paint('<div style="position:absolute;inset:0;background:#18354B;color:#FFFFFF;"><div role="status" aria-live="polite" style="position:absolute;left:160px;right:160px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:20px;">' +
      '<span aria-hidden="true" style="display:block;height:4px;border-radius:2px;background:#247C80;animation:ttRule 700ms ease-out both;"></span>' +
      '<h1 style="margin:0;font-size:46px;line-height:1.15;letter-spacing:-0.4px;animation:ttCardIn 700ms 150ms ease-out both;">A few minutes later</h1>' +
      '<p style="margin:0;font-size:28px;line-height:1.3;font-weight:bold;color:#F4F1EB;animation:ttCardIn 700ms 350ms ease-out both;">Milan</p></div></div>');
    TT.later(() => TT.go('chat'), 2500);
  });

  // ---------- T7 Teams-style chat (Sofia's view, Milan Retail Team) ----------
  TT.register('chat', function () {
    // At slide start: save the outcomes and the cost so Maya's coaching cannot change them.
    const space = V.S1_SpaceCheck, layout = V.S1_LayoutApproval;
    TT.setVar('Saved_S1_SpaceCheck', space);
    TT.setVar('Saved_S1_LayoutApproval', layout);
    TT.setVar('Saved_S1_RetailCost', TT.retailCost(space, layout));

    const R = { name: 'Giulia Bianchi', role: 'Retail Coordinator', initials: 'GB' }; // placeholder name (style guide)
    const them = text => ({ mine: false, who: R.name, sender: R.name, role: R.role, initials: R.initials, text });
    const me = text => ({ mine: true, who: 'sofia', sender: 'Sofia Rossi', photo: true, text });
    const all = [them('What can we start on the launch displays today?'), me(TT.SOFIA_SPACE[space]), them('Can we approve the layout now?'), me(TT.SOFIA_LAYOUT[layout]), them(TT.closingMessage(space, layout))];

    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' +
      '<img src="assets/port-temp.png" alt="" aria-hidden="true" style="position:absolute;left:-40px;top:-40px;width:1360px;height:800px;object-fit:cover;object-position:50% 45%;filter:blur(18px);display:block;">' +
      '<div aria-hidden="true" style="position:absolute;inset:0;background:rgba(24,53,75,.62);"></div>' +
      '<section aria-label="Milan Retail Team chat" style="position:absolute;left:24px;top:16px;width:1232px;height:628px;border-radius:8px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 40px rgba(24,53,75,.35);display:flex;flex-direction:column;">' +
      '<div style="flex:none;height:58px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;gap:12px;background:#18354B;color:#FFFFFF;"><span style="font-size:18px;line-height:1.3;font-weight:bold;">Chat</span><span style="width:1px;height:20px;background:rgba(255,255,255,.4);"></span>' +
      '<span aria-hidden="true" style="width:32px;height:32px;flex:none;border-radius:6px;background:#247C80;color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:bold;line-height:1;box-shadow:0 0 0 1px rgba(255,255,255,.5);">MR</span>' +
      '<h1 style="margin:0;font-size:20px;line-height:1.2;">Milan Retail Team</h1><span style="flex:1;font-size:18px;line-height:1.3;">Group chat</span>' +
      '<span style="display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:8px;background:rgba(255,255,255,.16);font-size:18px;line-height:1.3;font-weight:bold;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>Sofia’s view · Milan</span></div>' +
      '<div style="flex:1;min-height:0;display:flex;"><div role="log" aria-live="polite" aria-label="Messages" tabindex="0" class="tt-scroll" style="flex:1;min-width:0;overflow-y:auto;box-sizing:border-box;padding:10px 24px 12px;display:flex;flex-direction:column-reverse;">' +
      '<div id="msgList" style="flex:none;display:flex;flex-direction:column;"></div></div></div></section>' +
      '<div id="contWrap"></div></div>');

    const list = document.getElementById('msgList');
    function node(m, i) {
      const prev = all[i - 1], next = all[i + 1];
      const startsGroup = !prev || prev.who !== m.who, endsGroup = !next || next.who !== m.who;
      const d = document.createElement('div');
      d.style.cssText = 'align-self:' + (m.mine ? 'flex-end' : 'flex-start') + ';margin-top:' + (i === 0 ? 0 : (startsGroup ? 42 : 8)) + 'px;max-width:1100px;display:flex;flex-direction:' + (m.mine ? 'row-reverse' : 'row') + ';gap:10px;align-items:flex-end;animation:ttMsgIn 400ms ease both;';
      const av = m.photo ? 'background-color:#ECE7DF;background-image:url(\'assets/portrait-sofia-rossi.png\');background-size:170%;background-position:50% 57%;' : 'background-color:#293B43;';
      d.innerHTML = '<span aria-hidden="true" style="width:32px;height:32px;flex:none;border-radius:16px;' + av + 'color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:bold;line-height:1;visibility:' + (endsGroup ? 'visible' : 'hidden') + ';">' + (m.photo ? '' : m.initials) + '</span>' +
        '<div style="display:flex;flex-direction:column;align-items:' + (m.mine ? 'flex-end' : 'flex-start') + ';gap:2px;min-width:0;">' +
        (startsGroup ? '<span style="font-size:18px;line-height:1.2;color:#293B43;"><b style="color:#18354B;">' + m.sender + '</b>' + (m.role ? ' · ' + m.role : '') + '</span>' : '') +
        '<p style="margin:0;padding:10px 16px;border-radius:8px;background:' + (m.mine ? '#18354B' : '#F4F1EB') + ';border:1px solid ' + (m.mine ? '#18354B' : '#D8CDBD') + ';color:' + (m.mine ? '#FFFFFF' : '#18354B') + ';font-size:22px;line-height:1.4;"></p></div>';
      d.querySelector('p').textContent = m.text;
      return d;
    }
    function typingNode(m, i) {
      const d = document.createElement('div'); d.id = 'typing'; d.setAttribute('aria-label', 'Typing');
      d.style.cssText = 'align-self:' + (m.mine ? 'flex-end' : 'flex-start') + ';margin:' + (i ? '42px ' : '0 ') + (m.mine ? '42px 0 0' : '0 0 42px') + ';display:flex;gap:6px;padding:14px 16px;border-radius:8px;background:#F4F1EB;border:1px solid #D8CDBD;';
      d.innerHTML = [0, .2, .4].map(x => '<span style="width:8px;height:8px;border-radius:4px;background:#18354B;animation:ttDot 1.2s ' + x + 's infinite;"></span>').join('');
      return d;
    }
    all.forEach((m, i) => {
      TT.later(() => { list.appendChild(typingNode(m, i)); }, 600 + i * 2200);
      TT.later(() => {
        const t = document.getElementById('typing'); if (t) t.remove();
        list.appendChild(node(m, i));
        if (i === all.length - 1) {
          document.getElementById('contWrap').innerHTML = ui.continueDesk('toCoach', 660);
        }
      }, 1600 + i * 2200);
    });
    TT.handle('toCoach', () => TT.go('coach'));
  });

  // ---------- T8 Maya's debrief ----------
  TT.register('coach', function () {
    TT.setVar('S1_Coach_Loaded', false);
    TT.setVar('S1_Coach_Complete', false);
    const steps = ['Reflect on the call', 'Feedback on up to two points', 'Practice, if needed'];
    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(true) +
      '<section aria-label="Coaching session with Maya" style="position:absolute;left:24px;top:24px;width:1232px;height:608px;border-radius:8px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 40px rgba(24,53,75,.35);display:flex;flex-direction:column;">' +
      '<div style="flex:none;height:58px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;gap:12px;background:#18354B;color:#FFFFFF;"><span aria-hidden="true" style="width:32px;height:32px;flex:none;border-radius:16px;background-color:#ECE7DF;background-image:url(\'assets/portrait-maya.png\');background-size:170%;background-position:50% 52%;box-shadow:0 0 0 1px rgba(255,255,255,.5);"></span>' +
      '<h1 style="margin:0;font-size:20px;line-height:1.2;font-weight:bold;">Maya</h1><span style="font-size:18px;line-height:1.3;flex:1;">· Communications Coach</span><span style="font-size:18px;line-height:1.3;">Scenario 1 · Reflect</span></div>' +
      '<div style="flex:1;min-height:0;display:flex;"><div style="flex:1;min-width:0;box-sizing:border-box;padding:16px 24px;">' +
      '<iframe data-embed="maya" title="Coaching with Maya" allow="microphone; autoplay" src="' + TT.embedUrl('coach') + '" style="width:884px;height:518px;"></iframe></div>' +
      '<aside aria-label="In this session" style="flex:none;width:300px;box-sizing:border-box;padding:20px;background:#F4F1EB;border-left:1px solid #D8CDBD;display:flex;flex-direction:column;gap:14px;animation:ttSlideIn 500ms 300ms ease both;">' +
      '<h2 style="margin:0;font-size:18px;line-height:1.4;letter-spacing:1px;color:#18354B;">IN THIS SESSION</h2><ol style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;">' +
      steps.map((t, i) => '<li style="display:flex;gap:10px;align-items:flex-start;"><span aria-hidden="true" style="flex:none;width:26px;height:26px;margin-top:1px;box-sizing:border-box;border-radius:13px;border:2px solid #18354B;color:#18354B;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:bold;line-height:1;">' + (i + 1) + '</span><span style="font-size:20px;line-height:1.4;color:#293B43;">' + t + '</span></li>').join('') +
      '</ol><p style="margin:auto 0 0;padding-top:14px;border-top:1px solid #D8CDBD;font-size:18px;line-height:1.4;color:#293B43;">Maya has the transcript of your call with Sofia. To reread it, select Simulation transcript.</p></aside></div></section>' +
      '<div id="contWrap"></div></div>');

    let shown = false;
    function showContinue() { if (shown) return; shown = true; document.getElementById('contWrap').innerHTML = ui.continueDesk('toNext', 652); }
    const off = TT.onVar((n, v) => { if (n === 'S1_Coach_Complete' && v === true) showContinue(); });
    TT.cleanupOnLeave(off);
    TT.later(showContinue, TT.CONFIG.coachBackupMs);
    TT.later(() => { if (!V.S1_Coach_Loaded) TT.go('selfcheck'); }, TT.CONFIG.coachLoadCheckMs);
    TT.handle('toNext', () => TT.go('next'));
    if (TT.CONFIG.debug) window.__showContinue = showContinue;
  });

  // ---------- T12 Self-check (technical fallback) ----------
  TT.register('selfcheck', function () {
    const points = [['Start now', 'The Milan retail team can check how much display space is available.'], ['Wait', 'They don’t approve the layout until the final display requirements arrive.'], ['Next week', 'Chicago will send the final display requirements to Sofia.']];
    const qs = ['Did you make clear what the team could start now and what had to wait?', 'Did you check what Sofia planned to tell the retail team?'];
    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(true) +
      '<section aria-labelledby="sc-title" style="position:absolute;left:24px;top:24px;width:1232px;height:608px;border-radius:8px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 40px rgba(24,53,75,.35);display:flex;flex-direction:column;">' +
      '<div style="flex:none;height:58px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;gap:12px;background:#18354B;color:#FFFFFF;"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"></rect><path d="M9 4V3h6v1"></path><path d="M8.5 13l2.5 2.5 4.5-5"></path></svg>' +
      '<h1 id="sc-title" style="margin:0;font-size:20px;line-height:1.2;">Self-check</h1><span style="width:1px;height:20px;background:rgba(255,255,255,.4);"></span><span style="font-size:18px;line-height:1.3;">Scenario 1 · Global launch kickoff</span></div>' +
      '<div style="flex:1;min-height:0;display:flex;"><div style="flex:1;min-width:0;box-sizing:border-box;padding:32px 40px;display:flex;flex-direction:column;gap:24px;">' +
      '<p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;animation:ttMsgIn 500ms ease both;">Maya can’t give feedback this time because the transcript of your conversation couldn’t be loaded. Think back to what you told Sofia, and compare it with what she needed to understand.</p>' +
      '<div style="display:flex;flex-direction:column;gap:4px;"><h2 style="margin:0 0 8px;font-size:18px;line-height:1.4;letter-spacing:1px;color:#18354B;">WHAT SOFIA NEEDED TO UNDERSTAND</h2>' +
      points.map((p, i) => '<div style="display:flex;gap:24px;align-items:baseline;padding:14px 0;border-top:1px solid #D8CDBD;animation:ttMsgIn 500ms ' + (400 + i * 250) + 'ms ease both;"><span style="flex:none;width:168px;font-size:18px;line-height:1.4;font-weight:bold;color:#247C80;">' + p[0] + '</span><span style="flex:1;font-size:22px;line-height:1.4;color:#18354B;">' + p[1] + '</span></div>').join('') + '</div></div>' +
      '<aside aria-label="Ask yourself" style="flex:none;width:380px;box-sizing:border-box;padding:32px 28px;background:#F4F1EB;border-left:1px solid #D8CDBD;display:flex;flex-direction:column;gap:16px;animation:ttSlideIn 500ms 1200ms ease both;"><h2 style="margin:0;font-size:18px;line-height:1.4;letter-spacing:1px;color:#18354B;">ASK YOURSELF</h2>' +
      '<ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:16px;">' + qs.map(q => '<li style="display:flex;gap:12px;align-items:flex-start;padding:16px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;"><span aria-hidden="true" style="flex:none;width:28px;height:28px;border-radius:14px;background:#247C80;color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;line-height:1;">?</span><span style="font-size:22px;line-height:1.4;color:#18354B;">' + q + '</span></li>').join('') + '</ul></aside></div></section>' +
      '<div style="animation:ttMsgIn 400ms 1800ms ease both;opacity:0;animation-fill-mode:both;">' + ui.continueDesk('toNext', 652) + '</div></div>');
    TT.handle('toNext', () => TT.go('next'));
  });

  // ---------- Temporary end card (Scenario 2 is not built yet) ----------
  TT.register('next', function () {
    TT.paint('<div style="position:absolute;inset:0;background:#18354B;color:#FFFFFF;"><div role="status" style="position:absolute;left:160px;right:160px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:20px;">' +
      '<span aria-hidden="true" style="display:block;height:4px;width:96px;border-radius:2px;background:#247C80;"></span>' +
      '<h1 style="margin:0;font-size:46px;line-height:1.15;letter-spacing:-0.4px;">Scenario 2 comes next</h1>' +
      '<p style="margin:0;font-size:28px;line-height:1.3;font-weight:bold;color:#F4F1EB;">Not built yet. This is where Scenario 1 ends.</p>' +
      '<div><button type="button" data-act="again" class="tt-btn tt-secondary">Start again</button></div></div></div>');
    TT.handle('again', () => location.reload());
  });
})();
