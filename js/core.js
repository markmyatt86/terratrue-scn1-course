/* Core: configuration, course variables, devlin.ai host duties, outcome rules, navigation.
   Host duties are what Storyline's bridge.js does for the embeds (see webcourse/README.md). */
(function () {
  'use strict';
  const qs = new URLSearchParams(location.search);

  const CONFIG = {
    // Voice is the real design. Use ?mode=text to test with the text version.
    embedMode: qs.get('mode') === 'text' ? 'embedded' : 'voice-embedded',
    sofiaKey: 'a2574c5a6dd6ca4d0508ae2c875edd48',
    mayaKey: '72b7c14ef6e5f1fa3aea7a549eba3a28',
    origin: 'https://devlin.ai',
    coachBackupMs: 10 * 60 * 1000,   // Continue appears on Maya's slide after this time even if she never completes (to be confirmed)
    coachLoadCheckMs: 20 * 1000,     // if Maya has not loaded by then, show the self-check
    debug: qs.get('debug') === '1'
  };

  // ---- Course variables (names as in the Storyline checklist) ----
  const V = {
    S1_SpaceCheck: '', S1_LayoutApproval: '', S1_Sim_Complete: false,
    S1_Coach_Complete: false, S1_Coach_Loaded: false,
    Saved_S1_SpaceCheck: '', Saved_S1_LayoutApproval: '', Saved_S1_RetailCost: 0,
    S1_Retried: false
  };
  const listeners = [];
  function onVar(fn) { listeners.push(fn); return () => { const i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); }; }
  function setVar(name, value, fromEmbed) {
    V[name] = value;
    log((fromEmbed ? 'embed → ' : 'course → ') + name + ' = ' + JSON.stringify(value));
    listeners.slice().forEach(fn => { try { fn(name, value); } catch (e) { console.error(e); } });
  }

  // ---- Log (shown in the dev panel) ----
  const logLines = [];
  function log(line) { logLines.push(new Date().toLocaleTimeString() + ' ' + line); if (logLines.length > 300) logLines.shift(); if (window.TT && TT.devRefresh) TT.devRefresh(); }

  // ---- devlin.ai host duties ----
  const host = { courseSession: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())), learnerId: null, coachSessions: {}, simState: null, frames: new Set() };
  function reply(source, msg) { try { source.postMessage(msg, '*'); } catch (e) {} }
  window.addEventListener('message', function (ev) {
    if (ev.origin !== CONFIG.origin || !ev.data || !ev.data.type) return;
    const d = ev.data;
    switch (d.type) {
      case 'COURSE_SESSION_GET': reply(ev.source, { type: 'COURSE_SESSION_VALUE', value: host.courseSession }); break;
      case 'LEARNER_ID_GET': reply(ev.source, { type: 'LEARNER_ID_VALUE', value: host.learnerId }); break;
      case 'LEARNER_ID_SET': if (!host.learnerId) host.learnerId = d.value; reply(ev.source, { type: 'LEARNER_ID_VALUE', value: host.learnerId }); break;
      case 'COACH_SESSION_GET': reply(ev.source, { type: 'COACH_SESSION_VALUE', key: d.key, value: host.coachSessions[d.key] || null }); break;
      case 'COACH_SESSION_SET': host.coachSessions[d.key] = d.value; break;
      case 'COACH_SESSION_CLEAR': delete host.coachSessions[d.key]; break;
      case 'SIM_STATE_UPDATE':
        host.simState = d.state;
        document.querySelectorAll('iframe[data-embed]').forEach(f => { if (f.contentWindow) reply(f.contentWindow, { type: 'SIM_STATE_RELAY', state: host.simState }); });
        break;
      case 'SIM_STATE_GET': reply(ev.source, { type: 'SIM_STATE_RELAY', state: host.simState }); break;
      case 'SIM_SET_VAR': setVar(d.name, d.value, true); break;
      case 'SIM_RESULT': log('embed → SIM_RESULT ' + JSON.stringify(d.data)); break;
      case 'SIM_CONTROL_ACK': log('embed → ' + JSON.stringify(d)); break;
    }
  });

  function embedUrl(kind) {
    const base = CONFIG.origin + '/embed/' + (kind === 'coach' ? 'coach/' + CONFIG.mayaKey : CONFIG.sofiaKey);
    return base + '?mode=' + CONFIG.embedMode;
  }
  // Clears what the embed does not reset itself on a new call (see webcourse/README.md, restart test).
  function resetSofiaVars() { setVar('S1_SpaceCheck', ''); setVar('S1_LayoutApproval', ''); setVar('S1_Sim_Complete', false); }

  // ---- Outcome rules (build checklist, section E.5-6) ----
  const SPACE_OK = ['accurate', 'unresolved', 'incorrect'];
  const LAYOUT_OK = ['accurate', 'owner_unclear', 'unresolved', 'incorrect'];
  function outcomeValid(space, layout) { return SPACE_OK.includes(space) && LAYOUT_OK.includes(layout); }

  const SOFIA_SPACE = {
    accurate: 'Please check how much space we have for the displays.',
    unresolved: 'I’ll check with Alex about what we can start now.',
    incorrect: 'Wait for the final display requirements before checking the space.'
  };
  const SOFIA_LAYOUT = {
    accurate: 'The Milan retail team can approve the layout once we receive the final display requirements.',
    owner_unclear: 'Please wait until we receive the final display requirements. I’ll check with Alex about who approves the layout.',
    unresolved: 'I’ll check with Alex about when we can approve the layout.',
    incorrect: 'You can approve the layout now.'
  };
  function closingMessage(space, layout) {
    const layoutOpen = layout === 'owner_unclear' || layout === 'unresolved';
    if (space === 'incorrect' && layout === 'incorrect') return 'I’m confused. We can approve the layout now, but we have to wait for the requirements before we check the space? Can you ask Alex which is right?';
    if (layout === 'incorrect') return 'We’ve approved the layout and asked the stores to start setting up the displays.';
    if (space === 'incorrect') return 'We’ve taken the space check off today’s schedule. We’ll wait for the requirements.';
    if (space === 'accurate' && layout === 'accurate') return 'We’ll measure the display area today. We’ll approve the layout once we have Chicago’s requirements.';
    if (space === 'accurate' && layoutOpen) return 'We’ll measure the space today. We’ll leave the layout open until you’ve checked with Alex.';
    return 'We’ll wait until you’ve checked with Alex before we start.'; // space unresolved (proposed in the checklist, not yet approved)
  }
  function retailCost(space, layout) {
    if (space === 'incorrect' && layout === 'incorrect') return 6000;
    if (layout === 'incorrect') return 4000;
    if (space === 'incorrect') return 2000;
    if (space === 'accurate' && layout === 'accurate') return 0;
    return 1000;
  }

  // ---- Navigation, timers, event handlers ----
  let timers = [];
  let handlers = {};
  let cleanups = [];
  function later(fn, ms) { const t = setTimeout(fn, ms); timers.push(t); return t; }
  function handle(name, fn) { handlers[name] = fn; }
  function cleanupOnLeave(fn) { cleanups.push(fn); }

  const screens = {};
  let current = null;
  function register(name, fn) { screens[name] = fn; }

  function paint(html) { document.getElementById('screen').innerHTML = html; }
  function enter(name, arg) {
    timers.forEach(clearTimeout); timers = []; handlers = {};
    cleanups.forEach(f => { try { f(); } catch (e) {} }); cleanups = [];
    current = name;
    log('screen → ' + name + (arg ? ' ' + JSON.stringify(arg) : ''));
    screens[name](arg || {});
    const fade = document.getElementById('fade');
    requestAnimationFrame(() => requestAnimationFrame(() => fade.classList.remove('on')));
  }
  // Fade to black, then show the next screen.
  function go(name, arg, instant) {
    const fade = document.getElementById('fade');
    if (instant) { enter(name, arg); return; }
    fade.classList.add('on');
    setTimeout(() => enter(name, arg), 520);
  }
  // Redraw the current screen without a fade (used for small state changes inside one screen).
  function redraw(name, arg) { enter(name, arg); }

  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (el && handlers[el.dataset.act]) handlers[el.dataset.act](e, el);
  });

  function fit() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    document.getElementById('stage').style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', fit);

  window.TT = { CONFIG, V, setVar, onVar, log, logLines, host, embedUrl, resetSofiaVars, outcomeValid, SOFIA_SPACE, SOFIA_LAYOUT, closingMessage, retailCost, later, handle, cleanupOnLeave, register, paint, go, redraw, enter, fit, get current() { return current; } };
})();
