/* Screens A: title (T1), desk and meeting setup (T2, T3, T4), live call (T5). */
(function () {
  'use strict';
  const { ui } = TT;

  // ---------- T1 Title and badge reader ----------
  TT.register('title', function () {
    TT.paint(
      '<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(false) +
      ui.monitor(
        '<div id="tScreen" style="position:absolute;left:0;top:0;width:928px;height:512px;filter:blur(6px);transition:filter 750ms ease;">' + ui.portHero() + ui.portalBar() + '</div>' +
        '<div id="tTitle" style="position:absolute;left:48px;top:98px;width:568px;opacity:0;transform:scale(.9);transform-origin:left top;transition:opacity 750ms ease,transform 750ms ease;pointer-events:none;">' +
        '<h1 style="margin:0;font-size:46px;line-height:1.15;font-weight:bold;color:#18354B;letter-spacing:-0.4px;"><span style="display:block;">TerraTrue Global Launch:</span><span style="display:block;">Leading Communication</span><span style="display:block;">Across Cultures</span></h1>' +
        '<p id="tChallenge" style="margin:20px 0 0;width:540px;font-size:24px;line-height:1.4;color:#293B43;opacity:0;transition:opacity 500ms ease 1000ms;">Can you keep Chicago and Milan aligned—or will hidden communication gaps put the Mediterranean launch at risk?</p>' +
        '<div id="tButton" style="margin-top:28px;display:flex;opacity:0;transition:opacity 400ms ease 1500ms;"><button type="button" id="tEnter" data-act="enter" tabindex="-1" class="tt-btn tt-primary tt-large">Enter launch portal<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button></div></div>' +
        '<div id="tLock" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:rgba(24,53,75,.45);transition:opacity 750ms ease;pointer-events:none;">' +
        '<div style="width:72px;height:72px;border-radius:36px;border:2px solid #FFFFFF;display:flex;align-items:center;justify-content:center;background:#18354B;"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg></div>' +
        '<div style="width:520px;box-sizing:border-box;padding:20px 28px;border-radius:8px;background:#18354B;color:#FFFFFF;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;"><span style="font-size:24px;line-height:1.15;font-weight:bold;">System locked</span>' +
        '<p style="margin:0;font-size:22px;line-height:1.4;">Place your ID badge on the reader to access the Global Launch Portal.</p><p id="badge-hint" style="margin:0;font-size:18px;line-height:1.4;">Keyboard: focus the badge and press Enter.</p></div></div>'
      ) +
      // idle phone
      '<div aria-hidden="true" style="position:absolute;left:960px;top:382px;width:314px;height:239px;">' + ui.img('device-phone.png', 'left:0;top:0;width:314px;height:239px;' + ui.SHADOW) + ui.phoneDisplayIdle() + '</div>' +
      // reader
      '<div id="reader" style="position:absolute;left:92px;top:575px;width:210px;height:138px;">' + ui.img('device-reader.png', 'left:0;top:0;width:210px;height:138px;' + ui.SHADOW) +
      '<div id="rLight" aria-hidden="true" style="position:absolute;left:78px;top:12px;width:52px;height:4px;border-radius:2px;background:#247C80;box-shadow:0 0 12px #247C80;animation:ttPulse 1.6s ease-in-out infinite;"></div>' +
      '<div id="rText" style="position:absolute;left:24px;top:25px;width:161px;height:43px;background:#18354B;display:flex;align-items:center;justify-content:center;color:#FFFFFF;font-size:20px;line-height:1.2;font-weight:bold;white-space:nowrap;">Ready</div></div>' +
      // badge
      '<div id="badge" role="button" tabindex="0" aria-label="Alex Parker’s ID badge. Drag it onto the badge reader, or press Enter to place it on the reader." aria-describedby="badge-hint" style="position:absolute;left:755px;top:532px;width:261px;height:239px;border-radius:12px;cursor:grab;touch-action:none;z-index:3;transition:transform 300ms ease;">' +
      ui.img('device-badge.png', 'left:0;top:0;width:261px;height:239px;pointer-events:none;' + ui.SHADOW) +
      '<div aria-hidden="true" style="position:absolute;left:15px;top:83px;width:231px;height:32px;box-sizing:border-box;padding:0 14px;border-radius:5px 5px 0 0;background:#18354B;color:#FFFFFF;display:flex;align-items:center;font-size:22px;line-height:1.15;font-weight:bold;letter-spacing:-0.2px;">TerraTrue</div>' +
      '<div style="position:absolute;left:29px;top:120px;width:200px;display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Alex Parker</span><span style="width:190px;font-size:18px;line-height:1.15;color:#293B43;">Senior Project Coordinator</span></div></div>' +
      '</div>');

    const $ = id => document.getElementById(id);
    const badge = $('badge'), reader = $('reader');
    let unlocked = false, drag = null, x = 0, y = 0;
    const scale = () => document.getElementById('stage').getBoundingClientRect().width / 1280;
    const place = (t) => { badge.style.transition = t ? 'transform 300ms ease' : 'none'; };
    const move = (rot) => { badge.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (rot || 0) + 'deg)'; };

    function chime() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        [880, 1320].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = f; o.type = 'sine';
          g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.12);
          g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.12 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.12 + 0.3);
          o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.12); o.stop(ctx.currentTime + i * 0.12 + 0.35);
        });
      } catch (e) {}
    }
    function unlock() {
      if (unlocked) return; unlocked = true;
      place(true); x = -688; y = -42; move(0); chime();
      $('rText').textContent = 'Access granted'; $('rLight').style.animation = 'none';
      TT.later(function () {
        x = 0; y = 0; move(0);
        $('tScreen').style.filter = 'none'; $('tLock').style.opacity = 0;
        const t = $('tTitle'); t.style.opacity = 1; t.style.transform = 'scale(1)'; t.style.pointerEvents = 'auto';
        $('tChallenge').style.opacity = 1; $('tButton').style.opacity = 1; $('tEnter').tabIndex = 0;
        badge.style.cursor = 'default'; badge.tabIndex = -1;
        TT.later(() => $('tEnter').focus({ preventScroll: true }), 600);
      }, 500);
    }
    badge.addEventListener('pointerdown', e => {
      if (unlocked) return; badge.setPointerCapture(e.pointerId);
      drag = { cx: e.clientX, cy: e.clientY, x0: x, y0: y, k: scale() }; place(false); move(-2); badge.style.cursor = 'grabbing';
    });
    badge.addEventListener('pointermove', e => { if (!drag) return; x = drag.x0 + (e.clientX - drag.cx) / drag.k; y = drag.y0 + (e.clientY - drag.cy) / drag.k; move(-2); });
    badge.addEventListener('pointerup', () => {
      if (!drag) return; drag = null;
      const b = badge.getBoundingClientRect(), r = reader.getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      if (cx > r.left && cx < r.right && cy > r.top && cy < r.bottom) unlock();
      else { place(true); x = 0; y = 0; move(0); badge.style.cursor = 'grab'; }
    });
    badge.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !unlocked) { e.preventDefault(); unlock(); } });
    TT.handle('enter', () => TT.go('desk', { view: 's1-start' }));
    if (TT.CONFIG.debug) window.__unlockTitle = unlock;
  });

  // ---------- T2 / T3 / T4 Desk, Jake's email and meeting setup ----------
  const PROMPTS = {
    's1-start': 'Select the phone to play Jake’s voicemail.',
    's1-email': 'Jake sent you a recap. Open his email.',
    's1-meeting': 'Sofia is ready. Open the meeting.',
    's1-setup': 'Read your objective, then join the meeting.'
  };
  function toast(view) {
    const t = {
      's1-email': ['jake', 'Email', 'Jake Thompson', 'Milan kickoff – quick recap', 'Open email', 'openEmail'],
      's1-meeting': ['sofia', 'Meeting · Ready to join', 'Sofia Rossi', 'Mediterranean launch kickoff', 'Open meeting', 'openMeeting']
    }[view];
    if (!t) return '';
    return '<div role="status" aria-live="polite" style="position:absolute;left:552px;top:74px;width:360px;box-sizing:border-box;padding:16px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;box-shadow:0 10px 28px rgba(24,53,75,.22);display:flex;flex-direction:column;gap:12px;animation:ttToastIn 400ms ease both;">' +
      '<div style="display:flex;gap:12px;align-items:flex-start;">' + ui.avatar(t[0], 36) + '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span style="font-size:18px;line-height:1.4;">' + t[1] + '</span><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">' + t[2] + '</span><span style="font-size:18px;line-height:1.4;">' + t[3] + '</span></span></div>' +
      '<button type="button" data-act="' + t[5] + '" class="tt-btn tt-secondary" style="align-self:flex-end;">' + t[4] + '</button></div>';
  }
  function setupCards() {
    return '<div aria-hidden="true" style="position:absolute;left:0;right:0;top:58px;bottom:0;background:rgba(24,53,75,.45);"></div>' +
      '<section aria-label="Meeting with Sofia Rossi" style="position:absolute;left:24px;top:74px;width:600px;box-sizing:border-box;padding:24px;border-radius:8px;background:#FFFFFF;box-shadow:0 10px 28px rgba(24,53,75,.25);display:flex;flex-direction:column;gap:14px;animation:ttToastIn 450ms ease both;">' +
      '<div style="display:flex;align-items:center;gap:12px;"><span style="flex:1;font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">MEDITERRANEAN LAUNCH KICKOFF</span><span style="display:flex;align-items:center;gap:8px;font-size:18px;line-height:1.4;"><span aria-hidden="true" style="width:10px;height:10px;border-radius:5px;background:#247C80;"></span>Ready to join</span></div>' +
      '<div style="display:flex;align-items:center;gap:14px;">' + ui.avatar('sofia', 56) + '<span style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:22px;line-height:1.2;font-weight:bold;color:#18354B;">Sofia Rossi</span><span style="font-size:18px;line-height:1.4;">Supply Chain Specialist · Milan</span></span></div>' +
      '<div style="height:1px;background:#D8CDBD;"></div><div style="display:flex;flex-direction:column;gap:6px;"><span style="font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">YOUR OBJECTIVE</span>' +
      '<p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;">Explain to Sofia what the Milan retail team can do now, what they need to wait before doing, and when Chicago will send Sofia the final display requirements.</p></div>' +
      '<div style="display:flex;align-items:center;gap:10px;margin-top:4px;">' + ui.ICON_MIC(24, '#18354B') + '<span style="flex:1;font-size:18px;line-height:1.4;">You’ll speak directly with Sofia.</span><button type="button" data-act="join" class="tt-btn tt-primary">Join meeting</button></div></section>' +
      '<aside aria-label="Project resources" style="position:absolute;left:648px;top:74px;width:256px;box-sizing:border-box;padding:16px;border-radius:8px;background:#FFFFFF;box-shadow:0 10px 28px rgba(24,53,75,.25);display:flex;flex-direction:column;gap:12px;animation:ttToastIn 450ms 150ms ease both;">' +
      '<span style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Project resources</span><span style="font-size:18px;line-height:1.4;">Available during the call</span></span>' +
      '<button type="button" data-act="openEmail" class="tt-res" style="padding:10px;">' + ui.avatar('jake', 36) + '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Email · Kickoff recap</span></span></button></aside>';
  }

  TT.register('desk', function (arg) {
    const view = arg.view || 's1-start';
    const reader = !!arg.reader;
    const fresh = view === 's1-start', playing = view === 's1-voicemail';
    const voicemailActive = fresh || playing;
    const portal = '<div style="position:absolute;left:48px;top:90px;width:472px;display:flex;flex-direction:column;gap:12px;">' +
      '<span style="font-size:18px;line-height:1.4;font-weight:bold;letter-spacing:1px;color:#18354B;">MEDITERRANEAN LAUNCH</span>' +
      '<h2 style="margin:0;font-size:32px;line-height:1.15;color:#18354B;">Milan kickoff</h2>' +
      '<p style="margin:4px 0 0;font-size:24px;line-height:1.4;color:#293B43;">Your first call is with Sofia Rossi, your supply chain colleague in Milan. You’ll discuss what the retail team can start preparing for the launch.</p></div>';
    const captions = !playing ? '' :
      '<div role="region" aria-label="Voicemail captions" style="position:absolute;left:24px;right:24px;bottom:24px;box-sizing:border-box;padding:14px 20px 16px;border-radius:8px;background:#18354B;color:#FFFFFF;display:flex;flex-direction:column;gap:6px;">' +
      '<div style="display:flex;align-items:center;gap:12px;"><span style="flex:1;font-size:18px;line-height:1.4;font-weight:bold;">Jake Thompson · Voicemail</span><button type="button" data-act="skipVoicemail" class="tt-skip on-dark">Skip</button></div>' +
      '<p aria-live="polite" style="margin:0;font-size:22px;line-height:1.4;">Hey Alex, Jake here. Can you connect with Sofia before Milan gets moving on the retail setup? I sent you a quick recap for the call. Thanks.</p>' +
      '<div aria-hidden="true" style="height:4px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden;"><div id="vmBar" style="height:4px;background:#FFFFFF;animation:ttCaption 7s linear both;"></div></div></div>';
    const light = voicemailActive ? '#247C80' : 'transparent';
    const phone = '<button type="button" class="tt-phone" data-act="playVoicemail" ' + (fresh ? '' : 'disabled') + ' aria-label="' + (fresh ? 'Desk phone: 1 new voicemail from Jake Thompson. Select to play.' : 'Desk phone: no new voicemail') + '" style="position:absolute;left:960px;top:382px;width:314px;height:239px;padding:0;border:0;border-radius:12px;background:transparent;cursor:' + (fresh ? 'pointer' : 'default') + ';">' +
      ui.img('device-phone.png', 'left:0;top:0;width:314px;height:239px;' + ui.SHADOW) +
      '<span aria-hidden="true" style="position:absolute;left:190px;top:20px;width:35px;height:4px;border-radius:2px;background:' + light + ';box-shadow:0 0 10px ' + light + ';animation:' + (fresh ? 'ttPulse 1.6s ease-in-out infinite' : 'none') + ';"></span>' +
      '<span class="tt-phone-display" style="position:absolute;left:127px;top:32px;width:157px;height:74px;box-sizing:border-box;padding:4px 6px;background:#18354B;color:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;">' +
      '<span style="font-size:' + (voicemailActive ? 16 : 22) + 'px;line-height:1.15;font-weight:bold;letter-spacing:' + (voicemailActive ? 0 : -0.2) + 'px;">' + (fresh ? '1 NEW VOICEMAIL' : playing ? 'PLAYING' : 'TerraTrue') + '</span>' +
      '<span style="font-size:' + (voicemailActive ? 16 : 18) + 'px;line-height:1.15;">' + (voicemailActive ? 'JAKE THOMPSON' : 'Food &amp; Beverage') + '</span></span></button>';
    const prompt = PROMPTS[view] ? '<div aria-live="polite" style="position:absolute;left:1008px;top:136px;width:240px;"><p style="margin:0;box-sizing:border-box;padding:16px;border-radius:8px;background:#FFFFFF;box-shadow:0 8px 20px rgba(24,53,75,.18);font-size:22px;line-height:1.4;color:#293B43;">' + PROMPTS[view] + '</p></div>' : '';

    TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.deskScene(false) +
      ui.monitor(ui.portalBar('Alex Parker') + ui.portHero() + portal + (view === 's1-setup' ? setupCards() : '') + toast(view) + captions) +
      prompt + phone + (reader ? ui.emailReader() : '') + '</div>');

    const back = () => TT.redraw('desk', { view: view });
    TT.handle('playVoicemail', () => { if (!fresh) return; TT.redraw('desk', { view: 's1-voicemail' }); });
    if (playing) {
      // Voicemail audio: drop the recording at assets/voicemail.mp3. Without the file (or if the browser
      // blocks playback) the captions run on their own for about 7 seconds, as before.
      const next = () => TT.redraw('desk', { view: 's1-email' });
      const fallback = TT.later(next, 7200);
      const audio = new Audio('assets/voicemail.mp3');
      TT.cleanupOnLeave(() => { audio.pause(); audio.removeAttribute('src'); audio.load(); });
      audio.addEventListener('loadedmetadata', () => {
        if (!isFinite(audio.duration)) return;
        clearTimeout(fallback);
        const bar = document.getElementById('vmBar');
        if (bar) bar.style.animationDuration = audio.duration + 's';
      });
      audio.addEventListener('playing', () => TT.log('voicemail audio playing'));
      audio.addEventListener('ended', () => { TT.log('voicemail audio ended'); TT.later(next, 600); });
      audio.addEventListener('error', () => TT.log('voicemail audio not available, captions only'));
      audio.play().catch(() => TT.log('voicemail audio could not start, captions only'));
    }
    TT.handle('skipVoicemail', () => TT.redraw('desk', { view: 's1-email' }));
    TT.handle('openEmail', () => TT.redraw('desk', { view: view, reader: true }));
    TT.handle('closeEmail', () => TT.redraw('desk', { view: view === 's1-email' ? 's1-meeting' : view }));
    TT.handle('openMeeting', () => TT.redraw('desk', { view: 's1-setup' }));
    TT.handle('join', () => TT.go('call'));
    if (reader) TT.later(() => { const b = document.querySelector('[data-act="closeEmail"]'); if (b) b.focus({ preventScroll: true }); }, 50);
  });

  // ---------- T5 Live call with Sofia ----------
  TT.register('call', function (arg) {
    const V = TT.V;
    const state = { phase: 'live', resource: false };
    const voiceMode = TT.CONFIG.embedMode === 'voice-embedded';
    let voiceOn = false;
    // Start or end the voice call inside Sofia's frame (the embed answers with SIM_CONTROL_ACK).
    TT.handle('voiceToggle', () => {
      const f = document.querySelector('iframe[data-embed="sofia"]');
      if (!f) return;
      voiceOn = !voiceOn;
      f.contentWindow.postMessage({ type: voiceOn ? 'SIM_VOICE_START' : 'SIM_VOICE_END' }, TT.CONFIG.origin);
      TT.log('page → sofia ' + (voiceOn ? 'SIM_VOICE_START' : 'SIM_VOICE_END'));
      const b = document.getElementById('voiceBtn');
      if (b) { b.textContent = voiceOn ? 'End call' : 'Start call'; b.nextElementSibling.nextSibling.nodeValue = voiceOn ? 'In call' : 'Ready'; }
    });
    const retried = !!arg.afterRetry;
    function resourcesHtml() {
      if (!state.resource) {
        return '<div style="padding:20px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;display:flex;flex-direction:column;gap:12px;"><div style="display:flex;flex-direction:column;gap:2px;"><h2 style="margin:0;font-size:20px;line-height:1.2;color:#18354B;">Project resources</h2><span style="font-size:18px;line-height:1.4;">Available during the call</span></div>' +
          '<button type="button" id="resItem" data-act="openRes" class="tt-res" style="padding:12px;">' + ui.avatar('jake', 36) + '<span style="flex:1;display:flex;flex-direction:column;gap:2px;min-width:0;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Email · Milan kickoff – quick recap</span></span><span aria-hidden="true" style="flex:none;color:#18354B;">' + ui.ICON_MAIL + '</span></button></div>';
      }
      return '<div style="flex:1;min-height:0;display:flex;flex-direction:column;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;overflow:hidden;height:608px;">' +
        '<div style="flex:none;padding:12px 16px;display:flex;align-items:center;gap:16px;border-bottom:1px solid #D8CDBD;"><button type="button" id="resBack" data-act="closeRes" class="tt-btn tt-secondary" style="flex:none;">' + ui.ICON_BACK + 'Resources</button>' +
        '<div style="display:flex;flex-direction:column;gap:2px;min-width:0;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Operations Manager · Email</span></div></div>' +
        '<div tabindex="0" class="tt-scroll" aria-label="Jake Thompson’s email" style="flex:1;min-height:0;overflow-y:auto;padding:20px;background:#F4F1EB;"><div style="padding:14px 18px;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;font-size:22px;line-height:1.4;display:flex;flex-direction:column;gap:14px;"><b style="font-size:20px;line-height:1.2;color:#18354B;">Milan kickoff – quick recap</b>' +
        ui.EMAIL_BODY.replace(/margin:16px 0 0;/g, 'margin:0;') + '</div></div></div>';
    }
    function surfaceHtml() {
      if (state.phase === 'ended') {
        return '<div role="status" style="position:absolute;inset:0;box-sizing:border-box;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:0 96px;">' +
          '<span aria-hidden="true" style="width:80px;height:80px;border-radius:40px;background:#F4F1EB;display:flex;align-items:center;justify-content:center;"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#18354B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 14.5c4.7-4.6 12.3-4.6 17 0l-2.1 2.6-3.6-1.4-.4-2.6a10 10 0 0 0-4.8 0l-.4 2.6-3.6 1.4z"></path></svg></span>' +
          '<h2 style="margin:0;font-size:28px;line-height:1.15;color:#18354B;">Meeting complete</h2><p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;">Your call with Sofia Rossi has ended.</p></div>';
      }
      if (state.phase === 'retry') {
        return '<div role="status" style="position:absolute;inset:0;box-sizing:border-box;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:0 96px;">' +
          '<h2 style="margin:0;font-size:28px;line-height:1.15;color:#18354B;">The call didn’t go through</h2><p style="margin:0;font-size:22px;line-height:1.4;color:#293B43;">Something went wrong with the connection. Let’s try the call again.</p></div>';
      }
      return '<iframe data-embed="sofia" title="Call with Sofia Rossi" allow="microphone; autoplay" src="' + TT.embedUrl('sofia') + '" style="position:absolute;inset:0;width:720px;height:556px;"></iframe>';
    }
    function paintAll() {
      const ended = state.phase === 'ended';
      TT.paint('<div style="position:absolute;inset:0;background:#F4F1EB;">' + ui.courseBar('Scenario 1 · Global launch kickoff', ui.continueBar('noop', true)) +
        '<div style="position:absolute;left:48px;top:88px;width:720px;height:608px;display:flex;flex-direction:column;gap:4px;">' +
        '<div style="height:48px;flex:none;display:flex;align-items:center;gap:12px;">' + ui.avatar('sofia', 44) +
        '<span style="flex:1;min-width:0;display:flex;flex-direction:column;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Mediterranean launch kickoff</span><span style="font-size:18px;line-height:1.2;">Sofia Rossi · Supply Chain Specialist, Milan</span></span>' +
        '<span style="display:flex;align-items:center;gap:12px;font-size:18px;line-height:1.4;flex:none;">' +
        (voiceMode && state.phase === 'live' ? '<button type="button" id="voiceBtn" data-act="voiceToggle" class="tt-btn tt-primary">' + (voiceOn ? 'End call' : 'Start call') + '</button>' : '') +
        '<span aria-hidden="true" style="width:10px;height:10px;border-radius:5px;background:' + (ended ? 'transparent' : '#247C80') + ';border:2px solid ' + (ended ? '#293B43' : '#247C80') + ';box-sizing:border-box;"></span>' + (ended ? 'Call ended' : (voiceMode && !voiceOn ? 'Ready' : 'In call')) + '</span></div>' +
        '<div aria-label="Call with Sofia Rossi" style="position:relative;width:720px;height:556px;flex:none;box-sizing:border-box;">' + surfaceHtml() + '</div></div>' +
        '<aside id="resCol" aria-label="Project resources" style="position:absolute;left:792px;top:88px;width:440px;height:608px;display:flex;flex-direction:column;">' + resourcesHtml() + '</aside></div>');
    }
    // Only the resources column is redrawn when it opens or closes, so the call never reloads.
    function paintResources(focusId) {
      document.getElementById('resCol').innerHTML = resourcesHtml();
      const f = document.getElementById(focusId); if (f) f.focus({ preventScroll: true });
    }
    paintAll();
    TT.handle('openRes', () => { state.resource = true; paintResources('resBack'); });
    TT.handle('closeRes', () => { state.resource = false; paintResources('resItem'); });

    // Detect the end of the call, then check the data.
    let handled = false;
    const off = TT.onVar((name, value) => {
      if (name === 'S1_Sim_Complete' && value === true && !handled && state.phase === 'live') {
        handled = true;
        TT.later(checkOutcome, 1500); // the last variables of the call are written just before completion
      }
    });
    TT.cleanupOnLeave(off);
    function checkOutcome() {
      if (TT.outcomeValid(V.S1_SpaceCheck, V.S1_LayoutApproval)) {
        state.phase = 'ended'; paintAll();
        TT.later(() => TT.go('timecard'), 2500);
      } else if (!V.S1_Retried) {
        TT.setVar('S1_Retried', true);
        state.phase = 'retry'; paintAll();
        TT.later(() => { TT.resetSofiaVars(); TT.redraw('call', { afterRetry: true }); }, 3500);
      } else {
        TT.go('selfcheck');
      }
    }
    if (TT.CONFIG.debug) window.__checkOutcome = checkOutcome;
  });
})();
