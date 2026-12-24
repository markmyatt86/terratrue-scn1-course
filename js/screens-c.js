/* Screens C: Scenario 2 (supply chain disruption). Same pieces as Scenario 1, with the Scenario 2 content.
   Screens: s2title, s2msg (Jake's Teams message), s2setup, s2call, s2timecard, s2chat (receiving schedule), s2coach, s2selfcheck, s2end. */
(function () {
  'use strict';
  const { ui, V } = TT;
  const LABEL = 'Scenario 2 · Supply chain disruption';

  // Jake's Teams message (verbatim from the storyboard).
  const MSG_BODY =
    '<p style="margin:0;">Hey Alex, two containers for the Med launch are tied up at customs. We hit a snag with the invoice, but the fixed paperwork is over to the broker. Customs still hasn’t given us the green light, so ETA is still TBD.</p>' +
    '<p style="margin:16px 0 0;">Can you loop Sofia in? Let her know we’re still in limbo, and have her put Friday’s 9:00 a.m. Milan slot on hold till we’ve got a confirmed ETA. I’ll give you a heads-up so you can pass it along.</p>';

  // ---------- Scenario 2 title: the portal with the next milestone ----------
  TT.register('s2title', function () {
    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(false) +
      ui.monitor(ui.portalBar('Alex Parker') + ui.portHero() +
        '<div style="position:absolute;left:48px;top:90px;width:560px;display:flex;flex-direction:column;gap:12px;">' +
        '<span style="font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">MEDITERRANEAN LAUNCH</span>' +
        '<div style="padding:16px 20px;border-radius:8px;border:1px solid #D8CDBD;background:#FFFFFF;display:flex;flex-direction:column;gap:4px;"><span style="font-size:18px;line-height:1.4;">Next milestone · Milan shipment receiving</span><span style="font-size:22px;line-height:1.3;font-weight:bold;color:#18354B;">Scheduled for Friday at 9:00 a.m. Milan time</span></div>' +
        '<h1 style="margin:28px 0 0;font-size:46px;line-height:1.15;color:#18354B;letter-spacing:-0.4px;animation:ttCardIn 700ms 200ms ease both;">Scenario 2 ·<br>Supply Chain Disruption</h1></div>') +
      '<div aria-hidden="true" style="position:absolute;left:960px;top:382px;width:314px;height:239px;">' + ui.img('device-phone.png', 'left:0;top:0;width:314px;height:239px;' + ui.SHADOW) + ui.phoneDisplayIdle() + '</div>' +
      ui.continueDesk('go', 636, { right: 48 }) + '</div>');
    TT.handle('go', () => TT.go('s2msg'));
    TT.later(() => { const b = document.querySelector('[data-act="go"]'); if (b) b.focus({ preventScroll: true }); }, 700);
  });

  // ---------- Jake's Teams message and the call setup (one desk screen, several views) ----------
  function teamsReader() {
    return '<div style="position:absolute;inset:0;z-index:5;background:#F4F1EB;">' + ui.courseBar(LABEL) +
      '<article aria-label="Teams message from Jake Thompson" style="position:absolute;left:48px;top:88px;width:1184px;height:608px;box-sizing:border-box;display:flex;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;overflow:hidden;">' +
      '<div style="width:320px;flex:none;box-sizing:border-box;padding:24px 32px 32px;border-right:1px solid #D8CDBD;display:flex;flex-direction:column;gap:24px;">' +
      '<button type="button" data-act="closeMsg" class="tt-btn tt-secondary" style="align-self:flex-start;">' + ui.ICON_CLOSE + 'Close message</button>' +
      '<h2 style="margin:0;font-size:26px;line-height:1.15;color:#18354B;">Customs delay</h2>' +
      '<div style="display:flex;flex-direction:column;gap:12px;"><div style="display:flex;align-items:center;gap:12px;">' + ui.avatar('jake', 44) +
      '<div style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Operations Manager</span></div></div>' +
      '<span style="font-size:18px;line-height:1.4;">Teams message</span></div></div>' +
      '<div style="flex:1;min-width:0;box-sizing:border-box;padding:28px 48px;overflow:auto;"><div style="max-width:760px;font-size:22px;line-height:1.4;color:#293B43;">' + MSG_BODY + '</div></div></article></div>';
  }
  function setupCards() {
    return '<div aria-hidden="true" style="position:absolute;left:0;right:0;top:58px;bottom:0;background:rgba(24,53,75,.45);"></div>' +
      '<section aria-label="Meeting with Sofia Rossi" style="position:absolute;left:24px;top:74px;width:600px;box-sizing:border-box;padding:24px;border-radius:8px;background:#FFFFFF;box-shadow:0 10px 28px rgba(24,53,75,.25);display:flex;flex-direction:column;gap:14px;animation:ttToastIn 450ms ease both;">' +
      '<div style="display:flex;align-items:center;gap:12px;"><span style="flex:1;font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">MEDITERRANEAN SHIPMENT UPDATE</span><span style="display:flex;align-items:center;gap:8px;font-size:18px;line-height:1.4;"><span aria-hidden="true" style="width:10px;height:10px;border-radius:5px;background:#247C80;"></span>Ready to join</span></div>' +
      '<div style="display:flex;align-items:center;gap:14px;">' + ui.avatar('sofia', 56) + '<span style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:22px;line-height:1.2;font-weight:bold;color:#18354B;">Sofia Rossi</span><span style="font-size:18px;line-height:1.4;">Supply Chain Specialist · Milan</span></span></div>' +
      '<div style="height:1px;background:#D8CDBD;"></div><div style="display:flex;flex-direction:column;gap:6px;"><span style="font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">YOUR OBJECTIVE</span>' +
      '<p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;">Tell Sofia what’s been done to fix the paperwork, what’s still uncertain about the shipment, and what the Milan team should do about Friday’s receiving slot.</p></div>' +
      '<div style="display:flex;align-items:center;gap:10px;margin-top:4px;">' + ui.ICON_MIC(24, '#18354B') + '<span style="flex:1;font-size:18px;line-height:1.4;">You’ll speak directly with Sofia.</span><button type="button" data-act="join" class="tt-btn tt-primary">Join meeting</button></div></section>' +
      '<aside aria-label="Project resources" style="position:absolute;left:648px;top:74px;width:256px;box-sizing:border-box;padding:16px;border-radius:8px;background:#FFFFFF;box-shadow:0 10px 28px rgba(24,53,75,.25);display:flex;flex-direction:column;gap:12px;animation:ttToastIn 450ms 150ms ease both;">' +
      '<span style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Project resources</span><span style="font-size:18px;line-height:1.4;">Available during the call</span></span>' +
      '<button type="button" data-act="openMsg" class="tt-res" style="padding:10px;">' + ui.avatar('jake', 36) + '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Teams message · Customs delay</span></span></button></aside>';
  }
  function toast() {
    return '<div role="status" aria-live="polite" style="position:absolute;left:552px;top:74px;width:360px;box-sizing:border-box;padding:16px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;box-shadow:0 10px 28px rgba(24,53,75,.22);display:flex;flex-direction:column;gap:12px;animation:ttToastIn 400ms ease both;">' +
      '<div style="display:flex;gap:12px;align-items:flex-start;">' + ui.avatar('jake', 36) + '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span style="font-size:18px;line-height:1.4;">Teams · New message</span><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Operations Manager</span></span></div>' +
      '<button type="button" data-act="openMsg" class="tt-btn tt-secondary" style="align-self:flex-end;">Open message</button></div>';
  }
  const PROMPTS = { toast: 'Jake sent you a message. Open it.', read: 'You’ve read Jake’s message. Continue when you’re ready.', setup: 'Read your objective, then join the meeting.' };

  function desk(arg, name) {
    const view = arg.view || 'toast', reader = !!arg.reader;
    const portal = '<div style="position:absolute;left:48px;top:90px;width:472px;display:flex;flex-direction:column;gap:12px;">' +
      '<span style="font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">MEDITERRANEAN LAUNCH</span>' +
      '<h2 style="margin:0;font-size:32px;line-height:1.15;color:#18354B;">Shipment update</h2>' +
      '<p style="margin:4px 0 0;font-size:24px;line-height:1.4;color:#293B43;">Next milestone · Milan shipment receiving. Scheduled for Friday at 9:00 a.m. Milan time.</p></div>';
    const prompt = PROMPTS[view] && view !== 'setup' ? '<div aria-live="polite" style="position:absolute;left:1008px;top:136px;width:240px;"><p style="margin:0;box-sizing:border-box;padding:16px;border-radius:8px;background:#FFFFFF;box-shadow:0 8px 20px rgba(24,53,75,.18);font-size:22px;line-height:1.4;color:#293B43;">' + PROMPTS[view] + '</p></div>' : '';
    const phone = '<div aria-hidden="true" style="position:absolute;left:960px;top:382px;width:314px;height:239px;">' + ui.img('device-phone.png', 'left:0;top:0;width:314px;height:239px;' + ui.SHADOW) + ui.phoneDisplayIdle() + '</div>';
    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(false) +
      ui.monitor(ui.portalBar('Alex Parker') + ui.portHero() + portal + (view === 'setup' ? setupCards() : '') + (view === 'toast' ? toast() : '')) +
      prompt + phone + (view === 'read' && !reader ? ui.continueDesk('toSetup', 636, { right: 48 }) : '') + (reader ? teamsReader() : '') + '</div>');
    TT.handle('openMsg', () => TT.redraw(name, { view: view, reader: true }));
    TT.handle('closeMsg', () => TT.redraw(name, { view: view === 'toast' ? 'read' : view }));
    TT.handle('toSetup', () => TT.go('s2setup'));
    TT.handle('join', () => TT.go('s2call'));
    if (reader) TT.later(() => { const b = document.querySelector('[data-act="closeMsg"]'); if (b) b.focus({ preventScroll: true }); }, 50);
  }
  TT.register('s2msg', arg => desk(arg, 's2msg'));
  TT.register('s2setup', arg => desk({ view: 'setup', reader: arg.reader }, 's2setup'));

  // ---------- Live call with Sofia (Scenario 2) ----------
  TT.register('s2call', function (arg) {
    const state = { phase: 'live', resource: false };
    const voiceMode = TT.CONFIG.embedMode === 'voice-embedded';
    let voiceOn = false;
    if (!arg.afterRetry) { TT.resetSofia2Vars(); TT.setVar('S2_Retried', false); }
    TT.host.simState = null; // Maya must never see Scenario 1's transcript
    TT.handle('voiceToggle', () => {
      const f = document.querySelector('iframe[data-embed="sofia"]'); if (!f) return;
      voiceOn = !voiceOn;
      f.contentWindow.postMessage({ type: voiceOn ? 'SIM_VOICE_START' : 'SIM_VOICE_END' }, TT.CONFIG.origin);
      TT.log('page → sofia ' + (voiceOn ? 'SIM_VOICE_START' : 'SIM_VOICE_END'));
      const b = document.getElementById('voiceBtn');
      if (b) { b.textContent = voiceOn ? 'End call' : 'Start call'; b.nextElementSibling.nextSibling.nodeValue = voiceOn ? 'In call' : 'Ready'; }
    });
    function resourcesHtml() {
      if (!state.resource) {
        return '<div style="padding:20px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;display:flex;flex-direction:column;gap:12px;"><div style="display:flex;flex-direction:column;gap:2px;"><h2 style="margin:0;font-size:20px;line-height:1.2;color:#18354B;">Project resources</h2><span style="font-size:18px;line-height:1.4;">Available during the call</span></div>' +
          '<button type="button" id="resItem" data-act="openRes" class="tt-res" style="padding:12px;">' + ui.avatar('jake', 36) + '<span style="flex:1;display:flex;flex-direction:column;gap:2px;min-width:0;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Teams message · Customs delay</span></span><span aria-hidden="true" style="flex:none;color:#18354B;">' + ui.ICON_MAIL + '</span></button></div>';
      }
      return '<div style="flex:1;min-height:0;display:flex;flex-direction:column;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;overflow:hidden;height:608px;">' +
        '<div style="flex:none;padding:12px 16px;display:flex;align-items:center;gap:16px;border-bottom:1px solid #D8CDBD;"><button type="button" id="resBack" data-act="closeRes" class="tt-btn tt-secondary" style="flex:none;">' + ui.ICON_BACK + 'Resources</button>' +
        '<div style="display:flex;flex-direction:column;gap:2px;min-width:0;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Operations Manager · Teams message</span></div></div>' +
        '<div tabindex="0" class="tt-scroll" aria-label="Jake Thompson’s Teams message" style="flex:1;min-height:0;overflow-y:auto;padding:20px;background:#F4F1EB;"><div style="padding:14px 18px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;font-size:22px;line-height:1.4;display:flex;flex-direction:column;gap:14px;"><b style="font-size:20px;line-height:1.2;color:#18354B;">Customs delay</b>' +
        MSG_BODY.replace(/margin:16px 0 0;/g, 'margin:0;') + '</div></div></div>';
    }
    function surfaceHtml() {
      const box = 'position:absolute;inset:0;box-sizing:border-box;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:0 96px;';
      if (state.phase === 'ended') return '<div role="status" style="' + box + '"><h2 style="margin:0;font-size:28px;line-height:1.15;color:#18354B;">Meeting complete</h2><p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;">Your call with Sofia Rossi has ended.</p></div>';
      if (state.phase === 'retry') return '<div role="status" style="' + box + '"><h2 style="margin:0;font-size:28px;line-height:1.15;color:#18354B;">The call didn’t go through</h2><p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;">Something went wrong with the connection. Let’s try the call again.</p></div>';
      return '<iframe data-embed="sofia" title="Call with Sofia Rossi" allow="microphone; autoplay" src="' + TT.embedUrl('sofia', 2) + '" style="position:absolute;inset:0;width:720px;height:556px;"></iframe>';
    }
    function paintAll() {
      const ended = state.phase === 'ended';
      TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.courseBar(LABEL, ui.continueBar('noop', true)) +
        '<div style="position:absolute;left:48px;top:88px;width:720px;height:608px;display:flex;flex-direction:column;gap:4px;">' +
        '<div style="height:48px;flex:none;display:flex;align-items:center;gap:12px;">' + ui.avatar('sofia', 44) +
        '<span style="flex:1;min-width:0;display:flex;flex-direction:column;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Mediterranean shipment update</span><span style="font-size:18px;line-height:1.2;">Sofia Rossi · Supply Chain Specialist, Milan</span></span>' +
        '<span style="display:flex;align-items:center;gap:12px;font-size:18px;line-height:1.4;flex:none;">' +
        (voiceMode && state.phase === 'live' ? '<button type="button" id="voiceBtn" data-act="voiceToggle" class="tt-btn tt-primary">' + (voiceOn ? 'End call' : 'Start call') + '</button>' : '') +
        '<span aria-hidden="true" style="width:10px;height:10px;border-radius:5px;background:' + (ended ? 'transparent' : '#247C80') + ';border:2px solid ' + (ended ? '#293B43' : '#247C80') + ';box-sizing:border-box;"></span>' + (ended ? 'Call ended' : (voiceMode && !voiceOn ? 'Ready' : 'In call')) + '</span></div>' +
        '<div aria-label="Call with Sofia Rossi" style="position:relative;width:720px;height:556px;flex:none;box-sizing:border-box;">' + surfaceHtml() + '</div></div>' +
        '<aside id="resCol" aria-label="Project resources" style="position:absolute;left:792px;top:88px;width:440px;height:608px;display:flex;flex-direction:column;">' + resourcesHtml() + '</aside></div>');
    }
    function paintResources(focusId) { document.getElementById('resCol').innerHTML = resourcesHtml(); const f = document.getElementById(focusId); if (f) f.focus({ preventScroll: true }); }
    paintAll();
    TT.handle('openRes', () => { state.resource = true; paintResources('resBack'); });
    TT.handle('closeRes', () => { state.resource = false; paintResources('resItem'); });

    let handled = false;
    const off = TT.onVar((name, value) => {
      if (name === 'S2_Sim_Complete' && value === true && !handled && state.phase === 'live') { handled = true; TT.later(checkOutcome, 1500); }
    });
    TT.cleanupOnLeave(off);
    function outcome() { return { paperwork: V.S2_Paperwork, release: V.S2_CustomsRelease, arrival: V.S2_ArrivalTime, slot: V.S2_FridaySlot, followUp: V.S2_FollowUp === true }; }
    function checkOutcome() {
      TT.log('OUTCOME CHECK (Scn 2): ' + JSON.stringify(outcome()) + ' → ' + (TT.s2Valid(outcome()) ? 'valid' : 'INVALID'));
      if (TT.s2Valid(outcome())) { state.phase = 'ended'; paintAll(); TT.later(() => TT.go('s2timecard'), 2500); }
      else if (!V.S2_Retried) {
        TT.setVar('S2_Retried', true); state.phase = 'retry'; paintAll();
        TT.later(() => { TT.resetSofia2Vars(); TT.redraw('s2call', { afterRetry: true }); }, 3500);
      } else TT.go('s2coach', { noChat: true }); // second failure: skip the schedule, Maya debriefs from the transcript
    }
    if (TT.CONFIG.debug) window.__checkOutcome2 = checkOutcome;
  });

  // ---------- Time card ----------
  TT.register('s2timecard', function () {
    TT.paint('<div style="position:absolute;inset:0;background:#18354B;color:#FFFFFF;"><div role="status" aria-live="polite" style="position:absolute;left:160px;right:160px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:20px;">' +
      '<span aria-hidden="true" style="display:block;height:4px;border-radius:2px;background:#247C80;animation:ttRule 700ms ease-out both;"></span>' +
      '<h1 style="margin:0;font-size:46px;line-height:1.15;letter-spacing:-0.4px;animation:ttCardIn 700ms 150ms ease-out both;">A few minutes later</h1>' +
      '<p style="margin:0;font-size:28px;line-height:1.3;font-weight:bold;color:#F4F1EB;animation:ttCardIn 700ms 350ms ease-out both;">Milan</p></div></div>');
    TT.later(() => TT.go('s2chat'), 2500);
  });

  // ---------- Milan receiving schedule (Sofia updates it after the call) ----------
  // Takes the place of a Teams chat: the learner sees what Sofia understood as entries on the warehouse schedule.
  // The screen keeps the id 's2chat' so routing and ?screen= links stay the same.
  TT.register('s2chat', function () {
    const o = { paperwork: V.S2_Paperwork, release: V.S2_CustomsRelease, arrival: V.S2_ArrivalTime, slot: V.S2_FridaySlot, followUp: V.S2_FollowUp === true };
    // Save the outcome and the cost so Maya's coaching cannot change them.
    const c = TT.s2Cost(o.slot);
    TT.setVar('Saved_S2_FridaySlot', o.slot);
    TT.setVar('Saved_S2_Shipment', [o.paperwork, o.release, o.arrival, o.followUp].join('|'));
    TT.setVar('Saved_S2_ReceivingCost', c.cost);
    TT.setVar('Saved_S2_DaysLate', c.days);

    const UNSURE = 'Not clear · Sofia will check with Alex';
    const rows = [
      ['Shipment', '2 containers · Mediterranean launch'],
      ['Invoice paperwork', o.paperwork === 'sent' ? 'Corrected version sent to the broker' : 'Not confirmed as sent to the broker'],
      ['Customs', o.release === 'pending' ? 'Waiting for release' : o.release === 'released' ? 'Released' : UNSURE],
      ['Arrival time', o.arrival === 'unconfirmed' ? 'Not confirmed yet' : UNSURE]
    ];
    const SLOT = {
      accurate: { tag: 'Postponed', what: 'Slot free for other work', edge: '#247C80', fill: '#E2F0EF' },
      unresolved: { tag: 'Not decided', what: '2 containers, still on the schedule', edge: '#8A5A00', fill: '#FAEFD6' },
      incorrect: { tag: 'Booked', what: '2 containers · team and dock reserved', edge: '#9B3426', fill: '#F8E3DF' }
    };
    const s = SLOT[o.slot] || SLOT.unresolved;
    const appear = ms => 'animation:ttMsgIn 500ms ' + ms + 'ms ease both;';
    const label = 'font-size:18px;line-height:1.3;font-weight:bold;letter-spacing:1px;color:#18354B;';

    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' +
      '<img src="assets/port-temp.png" alt="" aria-hidden="true" style="position:absolute;left:-40px;top:-40px;width:1360px;height:800px;object-fit:cover;object-position:50% 45%;filter:blur(18px);display:block;">' +
      '<div aria-hidden="true" style="position:absolute;inset:0;background:rgba(24,53,75,.62);"></div>' +
      '<section aria-labelledby="sch-title" style="position:absolute;left:24px;top:16px;width:1232px;height:628px;border-radius:8px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 40px rgba(24,53,75,.35);display:flex;flex-direction:column;">' +
      '<div style="flex:none;height:58px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;gap:12px;background:#18354B;color:#FFFFFF;">' +
      '<h1 id="sch-title" style="margin:0;font-size:20px;line-height:1.2;">Milan warehouse · Receiving schedule</h1><span style="flex:1;"></span>' +
      '<span style="display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:8px;background:rgba(255,255,255,.16);font-size:18px;line-height:1.3;font-weight:bold;">Updated by Sofia Rossi</span></div>' +
      '<div style="flex:1;min-height:0;display:flex;">' +
      '<div style="flex:1;min-width:0;box-sizing:border-box;padding:24px 32px;display:flex;flex-direction:column;">' +
      '<dl style="margin:0;">' + rows.map((r, i) => '<div style="display:flex;gap:24px;padding:13px 0;border-bottom:1px solid #D8CDBD;' + appear(200 + i * 250) + '"><dt style="flex:none;width:200px;font-size:18px;line-height:1.4;color:#293B43;">' + r[0] + '</dt><dd style="margin:0;flex:1;font-size:22px;line-height:1.4;color:#18354B;">' + r[1] + '</dd></div>').join('') + '</dl>' +
      '<div style="margin-top:28px;' + appear(1500) + '"><h2 style="margin:0 0 10px;' + label + '">FRIDAY · RECEIVING SLOT</h2>' +
      '<div style="display:flex;align-items:center;gap:24px;box-sizing:border-box;min-height:112px;padding:20px 24px;border-radius:8px;background:' + s.fill + ';border:2px solid ' + s.edge + ';">' +
      '<span style="flex:none;font-size:32px;line-height:1.15;font-weight:bold;color:#18354B;">9:00 a.m.</span>' +
      '<span style="flex:1;font-size:22px;line-height:1.4;color:#18354B;">' + s.what + '</span>' +
      '<span style="flex:none;padding:8px 18px;border-radius:8px;background:' + s.edge + ';color:#FFFFFF;font-size:22px;line-height:1.3;font-weight:bold;">' + s.tag + '</span></div></div></div>' +
      '<aside aria-label="Notes on the schedule" style="flex:none;width:400px;box-sizing:border-box;padding:24px 28px;background:#F4F1EB;border-left:1px solid #D8CDBD;display:flex;flex-direction:column;gap:24px;">' +
      '<div><h2 style="margin:0 0 10px;' + label + '">SOFIA’S NOTE</h2><p id="sofiaNote" style="margin:0;padding:16px;border-radius:8px;background:#18354B;color:#FFFFFF;font-size:22px;line-height:1.4;"></p></div>' +
      '<div id="marcoBlock" style="visibility:hidden;"><h2 style="margin:0 0 4px;' + label + '">REPLY</h2><p style="margin:0 0 8px;font-size:18px;line-height:1.4;color:#293B43;"><b style="color:#18354B;">Marco Ferrari</b> · Receiving Supervisor</p><p id="marcoNote" style="margin:0;padding:16px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;color:#18354B;font-size:22px;line-height:1.4;"></p></div>' +
      '</aside></div></section><div id="contWrap"></div></div>');

    // Sofia's note and then Marco's reply type in live. The box keeps its final size while typing,
    // screen readers get the whole sentence at once, and reduced motion shows the text straight away.
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function typeInto(id, text, done) {
      const p = document.getElementById(id);
      p.setAttribute('aria-label', text);
      const shown = document.createElement('span'), rest = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true'); rest.setAttribute('aria-hidden', 'true');
      rest.style.visibility = 'hidden';
      p.textContent = ''; p.append(shown, rest);
      let n = still ? text.length : 0;
      (function step() {
        shown.textContent = text.slice(0, n); rest.textContent = text.slice(n);
        if (n >= text.length) { done(); return; }
        n += 1; TT.later(step, 35);
      })();
    }
    const reply = TT.s2Closing(o.slot);
    document.getElementById('marcoNote').textContent = reply;
    typeInto('sofiaNote', TT.s2FridayReply(o), () => TT.later(() => {
      document.getElementById('marcoBlock').style.visibility = 'visible';
      typeInto('marcoNote', reply, () => TT.later(() => {
        document.getElementById('contWrap').innerHTML = ui.continueDesk('toCoach', 660);
      }, 600));
    }, still ? 0 : 900));
    TT.handle('toCoach', () => TT.go('s2coach'));
  });

  // ---------- Maya's debrief (Scenario 2) ----------
  TT.register('s2coach', function (arg) {
    const noChatNote = arg && arg.noChat ? '<p role="note" style="margin:0;padding:12px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;font-size:18px;line-height:1.4;color:#18354B;">The receiving schedule isn’t available this time. If Maya asks about it, say you didn’t see it.</p>' : '';
    TT.setVar('S2_Coach_Loaded', false);
    TT.setVar('S2_Coach_Complete', false);
    const steps = ['Reflect on the call', 'Feedback on up to two points', 'Practice, if needed', 'One takeaway for your next conversation'];
    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(true) +
      '<section aria-label="Coaching session with Maya" style="position:absolute;left:24px;top:24px;width:1232px;height:608px;border-radius:8px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 40px rgba(24,53,75,.35);display:flex;flex-direction:column;">' +
      '<div style="flex:none;height:58px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;gap:12px;background:#18354B;color:#FFFFFF;"><span aria-hidden="true" style="width:32px;height:32px;flex:none;border-radius:16px;background-color:#ECE7DF;background-image:url(\'assets/portrait-maya.png\');background-size:170%;background-position:50% 52%;box-shadow:0 0 0 1px rgba(255,255,255,.5);"></span>' +
      '<h1 style="margin:0;font-size:20px;line-height:1.2;font-weight:bold;">Maya</h1><span style="font-size:18px;line-height:1.3;flex:1;">· Communications Coach</span><span style="font-size:18px;line-height:1.3;">Scenario 2 · Reflect</span></div>' +
      '<div style="flex:1;min-height:0;display:flex;"><div style="flex:1;min-width:0;box-sizing:border-box;padding:16px 24px;">' +
      '<iframe data-embed="maya" title="Coaching with Maya" allow="microphone; autoplay" src="' + TT.embedUrl('coach', 2) + '" style="width:884px;height:518px;"></iframe></div>' +
      '<aside aria-label="In this session" style="flex:none;width:300px;box-sizing:border-box;padding:20px;background:#F4F1EB;border-left:1px solid #D8CDBD;display:flex;flex-direction:column;gap:14px;animation:ttSlideIn 500ms 300ms ease both;">' +
      '<h2 style="margin:0;font-size:18px;line-height:1.4;letter-spacing:1px;color:#18354B;">IN THIS SESSION</h2><ol style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;">' +
      steps.map((t, i) => '<li style="display:flex;gap:10px;align-items:flex-start;"><span aria-hidden="true" style="flex:none;width:26px;height:26px;margin-top:1px;box-sizing:border-box;border-radius:13px;border:2px solid #18354B;color:#18354B;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:bold;line-height:1;">' + (i + 1) + '</span><span style="font-size:20px;line-height:1.4;color:#293B43;">' + t + '</span></li>').join('') +
      '</ol>' + noChatNote + '<p style="margin:auto 0 0;padding-top:14px;border-top:1px solid #D8CDBD;font-size:18px;line-height:1.4;color:#293B43;">Maya has the transcript of your call with Sofia. To reread it, select Simulation transcript.</p></aside></div></section>' +
      '<div id="contWrap"></div></div>');
    let shown = false;
    function showContinue() { if (shown) return; shown = true; document.getElementById('contWrap').innerHTML = ui.continueDesk('toNext', 652); }
    const off = TT.onVar((n, v) => { if (n === 'S2_Coach_Complete' && v === true) showContinue(); });
    TT.cleanupOnLeave(off);
    TT.later(showContinue, TT.CONFIG.coachBackupMs);
    TT.later(() => { if (!V.S2_Coach_Loaded) TT.go('s2selfcheck'); }, TT.CONFIG.coachLoadCheckMs);
    TT.handle('toNext', () => TT.go('s2end'));
    if (TT.CONFIG.debug) window.__showContinue = showContinue;
  });

  // ---------- Self-check (Scenario 2 variant: Done · Not yet known · What to do) ----------
  TT.register('s2selfcheck', function () {
    const points = [['Done', 'The corrected invoice paperwork has been sent to the broker.'], ['Not yet known', 'Customs hasn’t released the containers, so the arrival time isn’t confirmed.'], ['What to do', 'Postpone Friday’s 9:00 a.m. receiving slot until the arrival time is confirmed. Alex will pass on the arrival time.']];
    const qs = ['Did you make clear that sending the paperwork is not the same as customs releasing the containers?', 'Did you check what Sofia planned to tell the receiving team?'];
    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(true) +
      '<section aria-labelledby="sc-title" style="position:absolute;left:24px;top:24px;width:1232px;height:608px;border-radius:8px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 40px rgba(24,53,75,.35);display:flex;flex-direction:column;">' +
      '<div style="flex:none;height:58px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;gap:12px;background:#18354B;color:#FFFFFF;"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"></rect><path d="M9 4V3h6v1"></path><path d="M8.5 13l2.5 2.5 4.5-5"></path></svg>' +
      '<h1 id="sc-title" style="margin:0;font-size:20px;line-height:1.2;">Self-check</h1><span style="width:1px;height:20px;background:rgba(255,255,255,.4);"></span><span style="font-size:18px;line-height:1.3;">Scenario 2 · Supply chain disruption</span></div>' +
      '<div style="flex:1;min-height:0;display:flex;"><div style="flex:1;min-width:0;box-sizing:border-box;padding:32px 40px;display:flex;flex-direction:column;gap:24px;">' +
      '<p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;animation:ttMsgIn 500ms ease both;">Maya can’t give feedback this time because the transcript of your conversation couldn’t be loaded. Think back to what you told Sofia, and compare it with what she needed to understand.</p>' +
      '<div style="display:flex;flex-direction:column;gap:4px;"><h2 style="margin:0 0 8px;font-size:18px;line-height:1.4;letter-spacing:1px;color:#18354B;">WHAT SOFIA NEEDED TO UNDERSTAND</h2>' +
      points.map((p, i) => '<div style="display:flex;gap:24px;align-items:baseline;padding:14px 0;border-top:1px solid #D8CDBD;animation:ttMsgIn 500ms ' + (400 + i * 250) + 'ms ease both;"><span style="flex:none;width:168px;font-size:18px;line-height:1.4;font-weight:bold;color:#247C80;">' + p[0] + '</span><span style="flex:1;font-size:22px;line-height:1.4;color:#18354B;">' + p[1] + '</span></div>').join('') + '</div></div>' +
      '<aside aria-label="Ask yourself" style="flex:none;width:380px;box-sizing:border-box;padding:32px 28px;background:#F4F1EB;border-left:1px solid #D8CDBD;display:flex;flex-direction:column;gap:16px;animation:ttSlideIn 500ms 1200ms ease both;"><h2 style="margin:0;font-size:18px;line-height:1.4;letter-spacing:1px;color:#18354B;">ASK YOURSELF</h2>' +
      '<ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:16px;">' + qs.map(q => '<li style="display:flex;gap:12px;align-items:flex-start;padding:16px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;"><span aria-hidden="true" style="flex:none;width:28px;height:28px;border-radius:14px;background:#247C80;color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;line-height:1;">?</span><span style="font-size:22px;line-height:1.4;color:#18354B;">' + q + '</span></li>').join('') + '</ul></aside></div></section>' +
      '<div style="animation:ttMsgIn 400ms 1800ms ease both;opacity:0;animation-fill-mode:both;">' + ui.continueDesk('toNext', 652) + '</div></div>');
    TT.handle('toNext', () => TT.go('s2end'));
  });

  // ---------- Temporary end card (Scenario 3 is not built yet) ----------
  TT.register('s2end', function () {
    TT.paint('<div style="position:absolute;inset:0;background:#18354B;color:#FFFFFF;"><div role="status" style="position:absolute;left:160px;right:160px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:20px;">' +
      '<span aria-hidden="true" style="display:block;height:4px;width:96px;border-radius:2px;background:#247C80;"></span>' +
      '<h1 style="margin:0;font-size:46px;line-height:1.15;letter-spacing:-0.4px;">Scenario 3 comes next</h1>' +
      '<p style="margin:0;font-size:28px;line-height:1.3;font-weight:bold;color:#F4F1EB;">Not built yet. This is where Scenario 2 ends.</p>' +
      '<div><button type="button" data-act="again" class="tt-btn tt-secondary">Start again</button></div></div></div>');
    TT.handle('again', () => location.reload());
  });
})();
