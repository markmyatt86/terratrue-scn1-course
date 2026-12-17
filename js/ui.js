/* Shared screen fragments (from the style-guide templates). */
(function () {
  'use strict';
  const SHADOW = 'filter: drop-shadow(-10px 6px 8px rgba(30,24,18,.32));';
  const ICON_ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>';
  const ICON_MIC = (s, c) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"></path></svg>';
  const ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg>';
  const ICON_CLOSE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';
  const ICON_MAIL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3.5 6.5 12 13l8.5-6.5"></path></svg>';

  const PORTRAITS = {
    sofia: ["url('assets/portrait-sofia-rossi.png')", '50% 57%'],
    jake: ["url('assets/portrait-jake-thompson.png')", '50% 50%'],
    maya: ["url('assets/portrait-maya.png')", '50% 52%']
  };
  function avatar(who, size) {
    const p = PORTRAITS[who];
    return '<span aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px;flex:none;border-radius:' + (size / 2) + 'px;background-color:#ECE7DF;background-image:' + p[0] + ';background-size:170%;background-position:' + p[1] + ';"></span>';
  }

  function img(src, style) { return '<img src="assets/' + src + '" alt="" aria-hidden="true" style="position:absolute;display:block;' + style + '">'; }

  // Alex's desk. variant 'dim' = dimmed desk behind a window (T7 Alex's view, T8, T12).
  function deskScene(dim) {
    return img('desk-photo.png', 'left:0;top:0;width:1280px;height:720px;') +
      (dim ? '<div aria-hidden="true" style="position:absolute;left:60px;top:36px;width:928px;height:512px;background:#293B43;"></div>' : '') +
      img('device-monitor.png', 'left:26px;top:13px;width:997px;height:664px;' + SHADOW) +
      (dim ? '<div aria-hidden="true" style="position:absolute;left:960px;top:382px;width:314px;height:239px;">' + img('device-phone.png', 'left:0;top:0;width:314px;height:239px;' + SHADOW) + phoneDisplayIdle() + '</div>' +
        '<div aria-hidden="true" style="position:absolute;inset:0;background:rgba(24,53,75,.45);"></div>' : '');
  }
  function phoneDisplayIdle() {
    return '<span style="position:absolute;left:127px;top:32px;width:157px;height:74px;background:#18354B;color:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;"><span style="font-size:22px;line-height:1.15;font-weight:bold;letter-spacing:-0.2px;">TerraTrue</span><span style="font-size:18px;line-height:1.15;">Food &amp; Beverage</span></span>';
  }

  function portalBar(rightText) {
    return '<div style="position:absolute;left:0;top:0;right:0;height:58px;box-sizing:border-box;padding:0 ' + (rightText ? '32px 0 48px' : '48px') + ';display:flex;align-items:center;gap:16px;background:#18354B;color:#FFFFFF;">' +
      '<span style="display:flex;align-items:baseline;gap:10px;"><span style="font-size:22px;font-weight:bold;letter-spacing:-0.2px;line-height:1.15;">TerraTrue</span><span style="font-size:18px;line-height:1.15;">Food &amp; Beverage</span></span>' +
      '<span style="width:1px;height:20px;background:rgba(255,255,255,.4);"></span>' +
      '<span style="font-size:18px;line-height:1.15;flex:1;">Global Launch Portal</span>' + (rightText ? '<span style="font-size:18px;line-height:1.15;">' + rightText + '</span>' : '') + '</div>';
  }
  function portHero() {
    return '<div style="position:absolute;left:640px;top:58px;width:288px;height:454px;overflow:hidden;"><img src="assets/port-temp.png" alt="" style="width:100%;height:100%;object-fit:cover;object-position:60% 50%;display:block;"><div style="position:absolute;inset:0;background:rgba(24,53,75,.18);"></div></div>';
  }
  // The live monitor: 928 x 512 at (60, 36) on the desk.
  function monitor(inner) {
    return '<div style="position:absolute;left:48px;top:24px;width:952px;height:536px;box-sizing:border-box;padding:12px;"><div style="position:relative;width:928px;height:512px;overflow:hidden;background:#FFFFFF;">' + inner + '</div></div>';
  }
  function courseBar(label, continueHtml) {
    return '<header style="position:absolute;left:0;top:0;right:0;height:64px;box-sizing:border-box;padding:0 48px;display:flex;align-items:center;gap:16px;background:#18354B;color:#FFFFFF;">' +
      '<span style="font-size:20px;line-height:1.2;font-weight:bold;">TerraTrue Global Launch</span><span style="width:1px;height:20px;background:rgba(255,255,255,.4);"></span>' +
      '<span style="font-size:18px;line-height:1.4;flex:1;">' + label + '</span>' + (continueHtml || '') + '</header>';
  }
  function continueBar(act, hidden) {
    return '<button type="button" data-act="' + act + '" class="tt-btn tt-continue-bar on-dark" ' + (hidden ? 'tabindex="-1" aria-hidden="true" style="visibility:hidden;"' : '') + '>Continue' + ICON_ARROW + '</button>';
  }
  function continueDesk(act, top, extra) {
    return '<button type="button" data-act="' + act + '" class="tt-btn tt-continue-desk" style="position:absolute;right:' + (extra && extra.right || 24) + 'px;top:' + top + 'px;animation:ttMsgIn 400ms ease both;">Continue' + ICON_ARROW + '</button>';
  }

  // Jake's email (verbatim from the storyboard).
  const EMAIL_BODY =
    '<p style="margin:0;">Alex,</p>' +
    '<p style="margin:16px 0 0;">Have the Milan retail team scope out how much space they’ve got for the launch displays. They can get the ball rolling on that now.</p>' +
    '<p style="margin:16px 0 0;">The Milan retail team will sign off on the layout, but they need to hold off until they receive the final display specs. We’ll send those to Sofia from Chicago next week.</p>' +
    '<p style="margin:16px 0 0;">Jake</p>';

  // Full-screen email reader (T3).
  function emailReader() {
    return '<div style="position:absolute;inset:0;z-index:5;background:#F4F1EB;">' + courseBar('Scenario 1 · Global launch kickoff') +
      '<article aria-label="Email from Jake Thompson" style="position:absolute;left:48px;top:88px;width:1184px;height:608px;box-sizing:border-box;display:flex;border-radius:8px;background:#FFFFFF;border:1px solid #D8CDBD;overflow:hidden;">' +
      '<div style="width:320px;flex:none;box-sizing:border-box;padding:24px 32px 32px;border-right:1px solid #D8CDBD;display:flex;flex-direction:column;gap:24px;">' +
      '<button type="button" data-act="closeEmail" class="tt-btn tt-secondary" style="align-self:flex-start;">' + ICON_CLOSE + 'Close email</button>' +
      '<h2 style="margin:0;font-size:26px;line-height:1.15;color:#18354B;">Milan kickoff – quick recap</h2>' +
      '<div style="display:flex;flex-direction:column;gap:12px;"><div style="display:flex;align-items:center;gap:12px;">' + avatar('jake', 44) +
      '<div style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:20px;line-height:1.2;font-weight:bold;color:#18354B;">Jake Thompson</span><span style="font-size:18px;line-height:1.4;">Operations Manager</span></div></div>' +
      '<span style="font-size:18px;line-height:1.4;">To: Alex Parker</span></div></div>' +
      '<div style="flex:1;min-width:0;box-sizing:border-box;padding:28px 48px;overflow:auto;"><div style="max-width:760px;font-size:22px;line-height:1.4;color:#293B43;">' + EMAIL_BODY + '</div></div></article></div>';
  }

  window.TT.ui = { SHADOW, ICON_ARROW, ICON_MIC, ICON_BACK, ICON_CLOSE, ICON_MAIL, avatar, img, deskScene, portalBar, portHero, monitor, courseBar, continueBar, continueDesk, emailReader, EMAIL_BODY, phoneDisplayIdle };
})();
