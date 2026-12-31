(function () {
  'use strict';

  var STORAGE_KEY = 'personal_cyber_checklist_v1';
  var COOKIE_NAME = 'pcc_v1';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  // Items that have full illustrated walkthroughs in assets/howto/guides.js
  var GUIDE_IDS = {
    'lockdown-email': true, 'carrier-sim-lock': true, 'enable-mfa': true,
    'credit-freeze': true, 'password-manager': true, 'auto-updates': true,
    'encrypted-backups': true, 'bank-alerts': true, 'disk-encryption-findmy': true,
    'phishing-deepfake-defense': true, 'browser-protection': true, 'prune-apps-oauth': true,
    'social-media-privacy': true, 'breach-check': true, 'harden-home-wifi': true
  };

  // Rings run inside out: Critical is the center ring, Advanced is the outer one.
  var PRIORITIES = [
    {
      id: 1, name: 'Critical', ringRadius: 54, defaultPoints: 4,
      desc: 'Protects your email, phone number, money, and passwords.',
      clearedMsg: 'All Critical steps done.'
    },
    {
      id: 2, name: 'High', ringRadius: 67, defaultPoints: 3,
      desc: 'Catches fraud early and blocks common scams.',
      clearedMsg: 'All High steps done.'
    },
    {
      id: 3, name: 'Advanced Security Measures', ringRadius: 80, defaultPoints: 2,
      desc: 'Protects your devices, files, privacy, and home network.',
      clearedMsg: 'All Advanced steps done.'
    }
  ];

  // Plain-English glossary for cyber-specific terms (first occurrence per card/drawer block)
  var GLOSSARY = [
    { key: 'sim-swap', title: 'SIM Swap', re: /\bSIM[- ]swap(?:ping|s)?\b/i, body: 'When a thief talks your phone company into moving your number to their phone. Your calls and login codes then go to them.' },
    { key: 'number-lock', title: 'Number Lock / Port-Out Lock', re: /\b(?:Number Lock|Port[- ]Out(?: Protection| PIN)?|PAC lock)\b/i, body: 'A free setting that stops your number from being moved to another carrier until you turn it off.' },
    { key: 'carrier-pin', title: 'Carrier Account PIN', re: /\bcarrier account PIN\b/i, body: 'A code your phone company asks for before it changes anything on your account. You choose it.' },
    { key: 'mfa', title: 'MFA (Multi-Factor Authentication)', re: /\b(?:MFA|2FA|two-factor authentication|two-step verification)\b/i, body: 'Signing in with two things instead of one, like your password and a code from your phone. A stolen password alone won’t get anyone in.' },
    { key: 'second-factor', title: 'Second Factor', re: /\bsecond factor\b/i, body: 'The extra step after your password. It might be a code, your fingerprint, or a small key you plug in.' },
    { key: 'passkey', title: 'Passkey', re: /\bpasskeys?\b/i, body: 'A way to sign in with your face, fingerprint, or screen lock instead of a password. It only works on the real site, so a fake one can’t steal it.' },
    { key: 'hardware-key', title: 'Hardware Security Key', re: /\b(?:hardware (?:security )?keys?|FIDO2)\b/i, body: 'A small key, such as a YubiKey, that you plug in or tap to sign in. Someone would need to have it in their hand to get into your account.' },
    { key: 'auth-app', title: 'Authenticator App', re: /\b(?:authenticator apps?|TOTP)\b/i, body: 'An app on your phone that shows a new 6-digit code every 30 seconds. Google Authenticator is one.' },
    { key: 'sms', title: 'SMS (Text Messages)', re: /\bSMS\b/, body: 'Text messages. Getting login codes by text is better than nothing, but a thief who takes over your phone number will get them too.' },
    { key: 'forwarding', title: 'Forwarding Rules', re: /\b(?:auto-)?forwarding rules?\b/i, body: 'Settings that send copies of your email to another address. Someone who has been in your account can use one to keep reading your mail after you change the password.' },
    { key: 'credit-freeze', title: 'Credit Freeze', re: /\b(?:credit|security) freezes?\b|\bfree freezes?\b/i, body: 'A free block on your credit report. Lenders can’t look at it, so it’s hard for anyone, including you, to open new credit until you lift it.' },
    { key: 'credit-bureau', title: 'Credit Bureaus', re: /\b(?:three |credit )bureaus?\b/i, body: 'Equifax, Experian, and TransUnion, the companies that keep credit reports in the US. Lenders don’t all use the same one, so freeze all three.' },
    { key: 'thaw', title: 'Temporary Thaw', re: /\bthaw\b/i, body: 'Lifting a freeze for a few days so a lender can check your credit. It goes back on by itself.' },
    { key: 'synthetic-id', title: 'Synthetic Identity Fraud', re: /\bsynthetic identity fraud\b/i, body: 'Using a real Social Security number with a made-up name to open accounts. Children’s numbers get used because nobody is checking them.' },
    { key: 'pw-manager', title: 'Password Manager', re: /\bpassword manager\b/i, body: 'An app that makes up a different password for every site and fills them in for you. You remember one password to open it.' },
    { key: 'vault', title: 'Password Vault', re: /\bvault\b/i, body: 'The locked place where your password manager keeps everything you’ve saved.' },
    { key: 'passphrase', title: 'Master Passphrase', re: /\bpassphrase\b/i, body: 'A password made of several random words, like copper-lantern-fjord-velvet. It’s long enough to be hard to guess and still possible to remember.' },
    { key: 'os', title: 'OS (Operating System)', re: /\bOS\b/, body: 'Operating system: the main software on your device, such as iOS, Android, Windows, or macOS.' },
    { key: 'patches', title: 'Security Patches', re: /\bsecurity patches?\b/i, body: 'Updates that fix security problems. Install them soon, because attackers learn about the problem at the same time you do.' },
    { key: 'zero-day', title: 'Zero-Day Flaw', re: /\bzero-day\b/i, body: 'A security hole that attackers are using before there’s a fix for it.' },
    { key: 'disk-encryption', title: 'Disk Encryption', re: /\b(?:full-)?disk encryption\b/i, body: 'Scrambles everything on your phone or computer so nobody can read it without your passcode, even if they take the drive out.' },
    { key: 'e2ee', title: 'End-to-End Encryption', re: /\bend-to-end encryption\b/i, body: 'Your files are locked before they leave your device, and only you have the key. The company storing them can’t read them.' },
    { key: 'encrypted', title: 'Encrypted', re: /\bencrypt(?:ed|ion)\b/i, body: 'Scrambled so that only someone with the password or key can read it.' },
    { key: 'offline-drive', title: 'Offline Drive', re: /\boffline drive\b/i, body: 'A drive you unplug when you’re done with it. Ransomware can’t reach something that isn’t connected.' },
    { key: 'ransomware', title: 'Ransomware', re: /\bransomware\b/i, body: 'Software that locks your files and demands money to unlock them. If you have a backup, you don’t need to pay.' },
    { key: 'mobile-wallet', title: 'Mobile Wallet', re: /\bmobile wallets?\b/i, body: 'Apple Pay or Google Pay. The store gets a stand-in number instead of your real card number.' },
    { key: 'tokenized', title: 'Tokenized Payments', re: /\btokenized\b/i, body: 'The store gets a stand-in number, so your real card number isn’t there to steal.' },
    { key: 'urls', title: 'URL (Web Address)', re: /\bURLs?\b/, body: 'Web addresses, like chase.com.' },
    { key: 'ach', title: 'ACH Transfer', re: /\bACH\b/, body: 'A transfer straight from one bank account to another, like direct deposit or an online bill payment.' },
    { key: 'biometrics', title: 'Biometrics', re: /\bbiometrics?\b/i, body: 'Unlocking with your face or fingerprint.' },
    { key: 'remote-wipe', title: 'Remote Wipe', re: /\bremote wipe\b/i, body: 'Erasing a lost phone or laptop from another device.' },
    { key: 'filevault-bitlocker', title: 'FileVault / BitLocker', re: /\b(?:FileVault|BitLocker)\b/i, body: 'The encryption that comes with your computer. It’s called FileVault on a Mac and BitLocker on Windows.' },
    { key: 'ai-voice', title: 'AI Voice Calls (Voice Cloning)', re: /\b(?:AI voice calls?|voice-cloning)\b/i, body: 'Software can copy someone’s voice from a short recording. Scammers use it to call as a relative in trouble. Ask for your safe word, or hang up and call them back.' },
    { key: 'family-safe-word', title: 'Family Safe Word', re: /\bfamily safe word\b/i, body: 'A secret word or phrase your family picks in person and never posts online. If someone calls sounding like a relative in trouble and asks for money, ask for the word. If they don’t know it, hang up and call your relative directly.' },
    { key: 'quishing', title: 'Quishing (QR Code Phishing)', re: /\bquishing\b/i, body: 'A scam that uses a QR code, such as a sticker placed over the real one on a parking meter.' },
    { key: 'spear-phishing', title: 'Spear-Phishing', re: /\bspear-phishing\b/i, body: 'A scam message written just for you, using things like your boss’s name or a trip you posted about.' },
    { key: 'phishing', title: 'Phishing', re: /\bphishing\b/i, body: 'A fake message or website that pretends to be a company you know, to get your password or your money.' },
    { key: 'safe-browsing', title: 'Safe Browsing', re: /\bSafe Browsing\b/i, body: 'The part of your browser that warns you before you open a site known for scams or malware.' },
    { key: 'malicious-ads', title: 'Malicious Ads (Malvertising)', re: /\b(?:malicious ads?|malvertising)\b/i, body: 'Ads bought by scammers. They can sit at the top of search results and look like your bank or a free download.' },
    { key: 'content-blocker', title: 'Content / Ad Blocker', re: /\b(?:content blocker|ad blocker)\b/i, body: 'A free browser add-on that hides ads, including the fake ones. uBlock Origin is one.' },
    { key: 'https', title: 'HTTPS & Certificates', re: /\b(?:HTTPS|certificate warnings?)\b/i, body: 'The secure version of a website’s connection. If your browser says there’s a problem with a site’s certificate, leave the site.' },
    { key: 'oauth', title: 'OAuth (“Sign in with…”)', re: /\bOAuth\b/, body: 'What’s behind the “Sign in with Google” button. It can also give an app access to your email or files until you remove it.' },
    { key: 'airdrop', title: 'AirDrop', re: /\bAirDrop\b/, body: 'Apple’s way of sending files between nearby devices. Set it to Contacts Only so strangers can’t send you things.' },
    { key: 'pii', title: 'PII (Personally Identifiable Information)', re: /\bPII\b/, body: 'Personal details such as your birthday, address, or phone number.' },
    { key: 'credential-stuffing', title: 'Credential Stuffing', re: /\bcredential-stuffing\b/i, body: 'Using software to try leaked passwords on lots of other sites. It only works if you used the same password twice.' },
    { key: 'data-breach', title: 'Data Breach', re: /\b(?:data breach(?:es)?|breached)\b/i, body: 'When a company is hacked and its customers’ information is stolen. That can include your email address and password.' },
    { key: 'wpa3', title: 'WPA3', re: /\bWPA3(?:-Personal)?\b/i, body: 'The newest kind of Wi-Fi security. If your router doesn’t offer it, WPA2 is still fine.' },
    { key: 'iot', title: 'IoT (Smart-Home Devices)', re: /\bIoT\b/, body: 'Smart-home things that go online, like TVs, doorbells, cameras, and plugs. Many of them don’t get updates for long.' },
    { key: 'dns', title: 'DNS (Domain Name System)', re: /\b(?:(?:malware-blocking|protective) )?DNS\b/i, body: 'How your devices look up web addresses. Some DNS services refuse to look up sites known for scams or malware.' },
    { key: 'firmware', title: 'Firmware', re: /\bfirmware\b/i, body: 'The software inside your router or smart-home gadget. It needs updates too.' },
    { key: 'wps-upnp', title: 'WPS / UPnP', re: /\b(?:WPS|UPnP)\b/i, body: 'Router shortcuts that make it easier to connect devices. They also make it easier to break in.' },
    { key: 'doh-dot', title: 'DoH / DoT (Encrypted DNS)', re: /\bDoH\/DoT\b/, body: 'Two ways to keep the websites you look up private from whoever runs the Wi-Fi.' },
    { key: 'isp', title: 'ISP Email', re: /\bISP\b/, body: 'Your internet provider, such as Comcast, Spectrum, or AT&T.' },
    { key: 'recovery-codes', title: 'Backup Recovery Codes', re: /\b(?:backup )?recovery codes?\b/i, body: 'One-time codes that get you into an account if you lose your phone. Save them when the site shows them to you.' }
  ];

  var GLOSSARY_MAP = {};
  GLOSSARY.forEach(function (g) { GLOSSARY_MAP[g.key] = g; });

  function appendAnnotatedText(parent, text, seen) {
    if (!text) return;
    var used = seen || {};
    var pos = 0;
    var len = text.length;
    while (pos < len) {
      var best = null;
      var bestIdx = len;
      var bestLen = 0;
      for (var i = 0; i < GLOSSARY.length; i++) {
        var entry = GLOSSARY[i];
        if (used[entry.key]) continue;
        var slice = text.slice(pos);
        var m = entry.re.exec(slice);
        if (!m) continue;
        var absIdx = pos + m.index;
        var mLen = m[0].length;
        if (absIdx < bestIdx || (absIdx === bestIdx && mLen > bestLen)) {
          best = entry;
          bestIdx = absIdx;
          bestLen = mLen;
          if (absIdx === pos && mLen >= 16) break;
        }
      }
      if (!best) {
        parent.appendChild(document.createTextNode(text.slice(pos)));
        break;
      }
      if (bestIdx > pos) {
        parent.appendChild(document.createTextNode(text.slice(pos, bestIdx)));
      }
      var span = document.createElement('span');
      span.className = 'glossary-term';
      span.setAttribute('role', 'button');
      span.setAttribute('tabindex', '0');
      span.setAttribute('data-term', best.key);
      span.setAttribute('aria-expanded', 'false');
      span.textContent = text.slice(bestIdx, bestIdx + bestLen);
      parent.appendChild(span);
      used[best.key] = true;
      pos = bestIdx + bestLen;
    }
  }

  function appendRichText(parent, text, seen) {
    if (!text) return;
    var linkRe = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    var lastIdx = 0;
    var m;
    while ((m = linkRe.exec(text)) !== null) {
      if (m.index > lastIdx) {
        appendAnnotatedText(parent, text.slice(lastIdx, m.index), seen);
      }
      var a = document.createElement('a');
      a.className = 'inline-note-link';
      a.href = m[2];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = m[1] + ' ↗';
      a.addEventListener('click', function (ev) { ev.stopPropagation(); });
      parent.appendChild(a);
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < text.length) {
      appendAnnotatedText(parent, text.slice(lastIdx), seen);
    }
  }

  function renderSummaryInto(container, text, seen) {
    container.textContent = '';
    if (!text) return;
    var noteMatch = /\bNOTE:\s*/.exec(text);
    if (!noteMatch) {
      var pOnly = document.createElement('p');
      pOnly.className = 'item-summary';
      appendRichText(pOnly, text, seen);
      container.appendChild(pOnly);
      return;
    }
    var before = text.slice(0, noteMatch.index).trim();
    var after = text.slice(noteMatch.index + noteMatch[0].length).trim();
    if (before) {
      var pMain = document.createElement('p');
      pMain.className = 'item-summary';
      appendRichText(pMain, before, seen);
      container.appendChild(pMain);
    }
    if (after) {
      var noteBox = document.createElement('div');
      noteBox.className = 'item-note';
      var lbl = document.createElement('strong');
      lbl.className = 'item-note-label';
      lbl.textContent = 'NOTE:';
      noteBox.appendChild(lbl);
      appendRichText(noteBox, after, seen);
      container.appendChild(noteBox);
    }
  }

  var glossaryTipEl = null;
  var glossaryActiveTerm = null;
  var glossaryPinned = false;
  var glossaryHideTimer = null;

  function ensureGlossaryTooltip() {
    if (glossaryTipEl) return glossaryTipEl;
    var el = document.createElement('div');
    el.id = 'glossary-tooltip';
    el.className = 'glossary-tooltip';
    el.setAttribute('role', 'tooltip');
    var t = document.createElement('span');
    t.className = 'glossary-tt-title';
    var b = document.createElement('span');
    b.className = 'glossary-tt-body';
    el.appendChild(t);
    el.appendChild(b);
    document.body.appendChild(el);
    glossaryTipEl = el;
    return el;
  }

  function positionGlossaryTooltip(target, tip) {
    var r = target.getBoundingClientRect();
    var pad = 12;
    tip.style.left = '0px';
    tip.style.top = '0px';
    var tw = tip.offsetWidth;
    var th = tip.offsetHeight;
    var left = r.left + (r.width - tw) / 2;
    left = Math.max(pad, Math.min(left, window.innerWidth - tw - pad));
    var top = r.top - th - 10;
    var below = false;
    if (top < pad) {
      top = r.bottom + 10;
      below = true;
    }
    tip.classList.toggle('below', below);
    tip.style.left = Math.round(left) + 'px';
    tip.style.top = Math.round(top) + 'px';
  }

  function showGlossaryTooltip(target, pin) {
    if (!target) return;
    var key = target.getAttribute('data-term');
    var entry = GLOSSARY_MAP[key];
    if (!entry) return;
    clearTimeout(glossaryHideTimer);
    if (glossaryActiveTerm && glossaryActiveTerm !== target) {
      glossaryActiveTerm.setAttribute('aria-expanded', 'false');
    }
    var tip = ensureGlossaryTooltip();
    tip.querySelector('.glossary-tt-title').textContent = entry.title;
    tip.querySelector('.glossary-tt-body').textContent = entry.body;
    glossaryActiveTerm = target;
    glossaryPinned = Boolean(pin);
    target.setAttribute('aria-expanded', 'true');
    positionGlossaryTooltip(target, tip);
    tip.classList.add('open');
  }

  function hideGlossaryTooltip(force) {
    clearTimeout(glossaryHideTimer);
    if (!force && glossaryPinned) return;
    glossaryPinned = false;
    if (glossaryActiveTerm) {
      glossaryActiveTerm.setAttribute('aria-expanded', 'false');
      glossaryActiveTerm = null;
    }
    if (glossaryTipEl) glossaryTipEl.classList.remove('open');
  }

  function bindGlossaryEvents() {
    document.addEventListener('pointerover', function (e) {
      if (e.pointerType === 'touch') return;
      var term = e.target && e.target.closest && e.target.closest('.glossary-term');
      if (term) showGlossaryTooltip(term, false);
    });
    document.addEventListener('pointerout', function (e) {
      if (e.pointerType === 'touch') return;
      var term = e.target && e.target.closest && e.target.closest('.glossary-term');
      if (term && term === glossaryActiveTerm && !glossaryPinned) {
        glossaryHideTimer = setTimeout(function () { hideGlossaryTooltip(false); }, 60);
      }
    });
    document.addEventListener('focusin', function (e) {
      var term = e.target && e.target.closest && e.target.closest('.glossary-term');
      if (term) showGlossaryTooltip(term, false);
    });
    document.addEventListener('focusout', function (e) {
      var term = e.target && e.target.closest && e.target.closest('.glossary-term');
      if (term && term === glossaryActiveTerm) hideGlossaryTooltip(true);
    });
    document.addEventListener('click', function (e) {
      var term = e.target && e.target.closest && e.target.closest('.glossary-term');
      if (term) {
        e.preventDefault();
        e.stopPropagation();
        if (glossaryActiveTerm === term && glossaryPinned) {
          hideGlossaryTooltip(true);
        } else {
          showGlossaryTooltip(term, true);
        }
        return;
      }
      if (glossaryActiveTerm) hideGlossaryTooltip(true);
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && glossaryActiveTerm) {
        hideGlossaryTooltip(true);
      } else if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('glossary-term')) {
        e.preventDefault();
        showGlossaryTooltip(e.target, true);
      }
    });
    window.addEventListener('scroll', function () { hideGlossaryTooltip(true); }, { passive: true });
    var drawerBody = document.getElementById('drawer-body');
    if (drawerBody) drawerBody.addEventListener('scroll', function () { hideGlossaryTooltip(true); }, { passive: true });
    window.addEventListener('resize', function () { hideGlossaryTooltip(true); }, { passive: true });
  }

  // Zero-network inline SVG icon paths (eliminates ~300 KB icon font download)
  var ICON_PATHS = {
    check: ['M5 13l4 4L19 7'],
    check_circle: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4L12 14.01l-3-3'],
    chevron_right: ['M9 18l6-6-6-6'],
    close: ['M18 6L6 18', 'M6 6l12 12'],
    open_in_new: ['M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', 'M15 3h6v6', 'M10 14L21 3'],
    share: ['M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8', 'M16 6l-4-4-4 4', 'M12 2v13'],
    shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
    tips_and_updates: ['M9 18h6', 'M10 22h4', 'M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z'],
    undo: ['M3 7v6h6', 'M21 17a9 9 0 0 0-15-6.7L3 13'],
    zoom_in: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35', 'M11 8v6', 'M8 11h6']
  };

  function makeIcon(name, extraClass) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'ico' + (extraClass ? ' ' + extraClass : ''));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    (ICON_PATHS[name] || ICON_PATHS.shield).forEach(function (d) {
      var p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  function replaceIcon(hostEl, name, extraClass) {
    if (!hostEl) return;
    while (hostEl.firstChild) hostEl.removeChild(hostEl.firstChild);
    hostEl.appendChild(makeIcon(name, extraClass));
  }

  // Live items seeded from index.html
  var ITEMS = Array.isArray(window.__PCC_ITEMS__) ? window.__PCC_ITEMS__ : [];
  var state = { checked: {} };
  var storageMode = 'memory';
  var activePriority = 'all';
  var adminMode = false;
  var completedOpen = false;
  var dismissTimers = {};
  var lastCheckedId = null;
  var undoTimer = null;
  var drawerItemId = null;
  var drawerProviderIdx = 0;
  var guidesState = 'idle'; // idle | loading | ready | failed
  var guidesCallbacks = [];

  // =========================================================================
  // On-Demand Lazy Loader for Illustrated Guides (works on HTTPS & file://)
  // =========================================================================
  function ensureGuidesLoaded(cb) {
    if (window.__PCC_GUIDES__ && guidesState !== 'loading') {
      guidesState = 'ready';
      cb();
      return;
    }
    if (guidesState === 'failed') { cb(); return; }
    guidesCallbacks.push(cb);
    if (guidesState === 'loading') return;
    guidesState = 'loading';
    var s = document.createElement('script');
    s.src = 'assets/howto/guides.js';
    s.async = true;
    function flush(status) {
      guidesState = status;
      var q = guidesCallbacks.slice();
      guidesCallbacks.length = 0;
      q.forEach(function (fn) { fn(); });
    }
    s.onload = function () { flush('ready'); };
    s.onerror = function () { flush('failed'); };
    document.head.appendChild(s);
  }

  // =========================================================================
  // Normalization & Resilient Storage (localStorage -> Cookie -> Memory)
  // =========================================================================
  function getItemPoints(item) {
    var n = Number(item.points);
    if (isFinite(n) && n > 0) return n;
    for (var i = 0; i < PRIORITIES.length; i++) {
      if (PRIORITIES[i].id === item.priority) return PRIORITIES[i].defaultPoints;
    }
    return 1;
  }

  function normalizeItemOrderAndRanks() {
    var buckets = { 1: [], 2: [], 3: [] };
    ITEMS.forEach(function (it) {
      var p = Number(it.priority);
      if (!buckets[p]) p = 3;
      it.priority = p;
      it.points = getItemPoints(it);
      buckets[p].push(it);
    });
    var ordered = [];
    [1, 2, 3].forEach(function (p) {
      buckets[p].forEach(function (it) { ordered.push(it); });
    });
    ITEMS = ordered;
    for (var i = 0; i < ITEMS.length; i++) ITEMS[i].rank = i + 1;
  }

  function readCookie(name) {
    try {
      var prefix = name + '=';
      var parts = document.cookie.split(';');
      for (var i = 0; i < parts.length; i++) {
        var c = parts[i].trim();
        if (c.indexOf(prefix) === 0) return decodeURIComponent(c.slice(prefix.length));
      }
    } catch (e) {}
    return null;
  }

  function writeCookie(name, value) {
    try {
      var secureAttr = window.location.protocol === 'https:' ? '; SameSite=None; Secure' : '; SameSite=Lax';
      document.cookie = name + '=' + encodeURIComponent(value) + '; path=/; max-age=31536000' + secureAttr;
      return readCookie(name) === value;
    } catch (e) { return false; }
  }

  function decodeCheckedIds(str) {
    var valid = {}, out = {}, now = Date.now();
    ITEMS.forEach(function (it) { valid[it.id] = true; });
    if (!str) return out;
    str.split(',').forEach(function (id) { if (valid[id]) out[id] = now; });
    return out;
  }

  function detectAndLoadStorage() {
    var loaded = false;
    try {
      window.localStorage.setItem('__pcc_test__', '1');
      window.localStorage.removeItem('__pcc_test__');
      storageMode = 'localStorage';
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.checked = parsed.checked && typeof parsed.checked === 'object' ? parsed.checked : {};
          loaded = true;
        }
      }
    } catch (e) { storageMode = 'memory'; }

    if (!loaded) {
      var cookieVal = readCookie(COOKIE_NAME);
      if (cookieVal) {
        // Older cookies end in "|light" or "|dark".
        state.checked = decodeCheckedIds(cookieVal.split('|')[0]);
        if (storageMode !== 'localStorage') storageMode = 'cookie';
      } else if (storageMode === 'memory' && writeCookie('__pcc_ctest__', '1')) {
        storageMode = 'cookie';
        document.cookie = '__pcc_ctest__=; path=/; max-age=0';
      }
    }
    updateStorageIndicator();
  }

  function persistState() {
    var payload = JSON.stringify({
      version: 1, checked: state.checked, updatedAt: new Date().toISOString()
    });
    var saved = false;
    try {
      window.localStorage.setItem(STORAGE_KEY, payload);
      storageMode = 'localStorage';
      saved = true;
    } catch (e) {}
    var compact = Object.keys(state.checked).join(',');
    if (writeCookie(COOKIE_NAME, compact) && !saved) {
      storageMode = 'cookie';
      saved = true;
    }
    if (!saved) storageMode = 'memory';
    updateStorageIndicator();
  }

  function updateStorageIndicator() {
    var dot = document.getElementById('save-dot');
    var text = document.getElementById('save-status-text');
    var banner = document.getElementById('storage-banner');
    if (storageMode === 'localStorage' || storageMode === 'cookie') {
      dot.classList.remove('warn');
      text.textContent = 'Checklist progress automatically saved';
      banner.classList.remove('visible');
    } else {
      dot.classList.add('warn');
      text.textContent = 'Session only';
      banner.classList.add('visible');
    }
  }

  // Confetti from the rings when the last step is checked. Skipped for visitors who prefer less motion.
  function celebrate() {
    if (document.getElementById('confetti') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var rings = document.getElementById('rings');
    var canvas = document.createElement('canvas');
    canvas.id = 'confetti';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    var offscreen = rings.getBoundingClientRect().top < 48;
    if (offscreen) window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(function () {
      var w = window.innerWidth, h = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      var ctx = canvas.getContext('2d');
      var css = getComputedStyle(document.documentElement);
      var colors = ['--p1', '--p2', '--p3', '--emerald'].map(function (v) { return css.getPropertyValue(v).trim(); });
      var box = rings.getBoundingClientRect();
      var cx = box.left + box.width / 2, cy = box.top + box.height / 2;
      var bits = [];
      for (var i = 0; i < 110; i++) {
        var angle = Math.random() * Math.PI * 2, speed = 160 + Math.random() * 460;
        bits.push({
          x: cx + Math.cos(angle) * box.width * 0.45, y: cy + Math.sin(angle) * box.height * 0.45,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 260,
          size: 5 + Math.random() * 5, spin: Math.random() * 6, turn: (Math.random() - 0.5) * 14,
          color: colors[i % colors.length]
        });
      }
      rings.classList.add('celebrating');
      var start = performance.now(), last = start, DURATION = 2600;
      function frame(now) {
        var age = now - start, dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (age >= DURATION) {
          canvas.remove();
          rings.classList.remove('celebrating');
          return;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = Math.min(1, (DURATION - age) / 700);
        bits.forEach(function (b) {
          b.vy += 620 * dt;
          b.vx *= 1 - 1.1 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.spin += b.turn * dt;
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.spin);
          ctx.scale(1, Math.cos(b.spin * 1.7));
          ctx.fillStyle = b.color;
          ctx.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.66);
          ctx.restore();
        });
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }, offscreen ? 450 : 0);
  }

  function showUndoToast(item) {
    lastCheckedId = item.id;
    var toast = document.getElementById('undo-toast');
    document.getElementById('undo-toast-msg').textContent = 'Done: #' + item.rank + ' ' + item.title;
    toast.classList.add('visible');
    if (undoTimer) clearTimeout(undoTimer);
    undoTimer = setTimeout(function () {
      toast.classList.remove('visible');
      lastCheckedId = null;
    }, 4500);
  }

  function hideUndoToast() {
    if (undoTimer) clearTimeout(undoTimer);
    document.getElementById('undo-toast').classList.remove('visible');
    lastCheckedId = null;
  }

  function clearDismissTimers(itemId) {
    if (dismissTimers[itemId]) {
      dismissTimers[itemId].forEach(clearTimeout);
      delete dismissTimers[itemId];
    }
  }

  // =========================================================================
  // Checklist DOM Rendering (Zero innerHTML markup injection)
  // =========================================================================
  function createItemSlot(item) {
    var slot = document.createElement('div');
    slot.className = 'card-slot';
    slot.id = 'slot-' + item.id;
    slot.setAttribute('data-id', item.id);
    slot.setAttribute('data-priority', String(item.priority));

    var card = document.createElement('article');
    card.className = 'check-card';
    card.id = 'card-' + item.id;
    card.setAttribute('data-id', item.id);
    card.setAttribute('data-priority', String(item.priority));

    var cardMain = document.createElement('div');
    cardMain.className = 'card-main';

    // Square + animated checkbox
    var hit = document.createElement('label');
    hit.className = 'check-hit';
    hit.setAttribute('for', 'chk-' + item.id);

    var input = document.createElement('input');
    input.type = 'checkbox';
    input.className = 'check-input';
    input.id = 'chk-' + item.id;
    input.setAttribute('aria-label', item.title);
    input.checked = Boolean(state.checked[item.id]);

    var box = document.createElement('span');
    box.className = 'check-box';
    var checkSvg = document.createElementNS(SVG_NS, 'svg');
    checkSvg.setAttribute('class', 'check-svg');
    checkSvg.setAttribute('viewBox', '0 0 24 24');
    checkSvg.setAttribute('aria-hidden', 'true');
    var checkPath = document.createElementNS(SVG_NS, 'path');
    checkPath.setAttribute('class', 'check-path');
    checkPath.setAttribute('d', 'M5 12.5 L10 17.5 L19 7.5');
    checkSvg.appendChild(checkPath);
    box.appendChild(checkSvg);

    hit.appendChild(input);
    hit.appendChild(box);
    cardMain.appendChild(hit);

    var body = document.createElement('div');
    body.className = 'card-body';

    var head = document.createElement('div');
    head.className = 'card-head';

    var titleRow = document.createElement('div');
    titleRow.className = 'card-title-row';
    var rank = document.createElement('span');
    rank.className = 'item-rank';
    rank.textContent = '#' + item.rank;
    var titleLabel = document.createElement('span');
    titleLabel.className = 'item-title';
    var cardSeen = {};
    appendAnnotatedText(titleLabel, item.title, cardSeen);
    titleLabel.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest('.glossary-term')) return;
      input.click();
    });
    titleRow.appendChild(rank);
    titleRow.appendChild(titleLabel);

    var meta = document.createElement('span');
    meta.className = 'item-meta';
    meta.textContent = item.time || '';

    head.appendChild(titleRow);
    head.appendChild(meta);
    body.appendChild(head);

    var summaryWrap = document.createElement('div');
    summaryWrap.className = 'item-summary-wrap';
    renderSummaryInto(summaryWrap, item.summary, cardSeen);
    body.appendChild(summaryWrap);

    var hasSteps = Boolean(item.steps && item.steps.trim());
    var hasLinks = Array.isArray(item.links) && item.links.length > 0;
    var hasGuide = Boolean(GUIDE_IDS[item.id] || (window.__PCC_GUIDES__ && window.__PCC_GUIDES__[item.id]));

    var howtoBar = document.createElement('div');
    howtoBar.className = 'howto-bar';

    var detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'details-toggle';
    detailsBtn.id = 'toggle-' + item.id;
    detailsBtn.setAttribute('aria-haspopup', 'dialog');
    detailsBtn.textContent = 'Show me how';
    detailsBtn.setAttribute('aria-label', 'Show me how: ' + item.title);
    howtoBar.appendChild(detailsBtn);
    if (!hasSteps && !hasLinks && !hasGuide) howtoBar.style.display = 'none';
    body.appendChild(howtoBar);

    cardMain.appendChild(body);
    card.appendChild(cardMain);

    detailsBtn.addEventListener('click', function () { openHowToDrawer(item); });

    if (input.checked) card.classList.add('is-done');

    input.addEventListener('change', function () {
      clearDismissTimers(item.id);
      if (input.checked) {
        state.checked[item.id] = Date.now();
        card.classList.add('is-done');
        card.classList.remove('just-checked', 'dismissing', 'restoring');
        void card.offsetWidth;
        card.classList.add('just-checked');

        persistState();
        updateMetrics();

        if (!adminMode) {
          var t1 = setTimeout(function () {
            card.classList.remove('just-checked');
            slot.style.maxHeight = slot.getBoundingClientRect().height + 'px';
            void slot.offsetWidth;
            card.classList.add('dismissing');
          }, 280);
          var t2 = setTimeout(function () {
            slot.classList.add('collapsing');
            slot.style.maxHeight = '0px';
          }, 430);
          var t3 = setTimeout(function () {
            delete dismissTimers[item.id];
            card.classList.remove('dismissing');
            slot.classList.remove('collapsing');
            slot.style.maxHeight = '';
            placeSlots();
            showUndoToast(item);
            if (ITEMS.every(function (it) { return state.checked[it.id]; })) celebrate();
          }, 700);
          dismissTimers[item.id] = [t1, t2, t3];
        } else {
          dismissTimers[item.id] = [setTimeout(function () { card.classList.remove('just-checked'); }, 420)];
        }
      } else {
        delete state.checked[item.id];
        card.classList.remove('is-done', 'just-checked', 'dismissing');
        slot.classList.remove('collapsing');
        slot.style.maxHeight = '';
        if (lastCheckedId === item.id) hideUndoToast();
        persistState();
        updateMetrics();
        placeSlots();
        card.classList.add('restoring');
        dismissTimers[item.id] = [setTimeout(function () { card.classList.remove('restoring'); }, 300)];
      }
    });

    slot.appendChild(card);
    return slot;
  }

  function renderChecklist() {
    Object.keys(dismissTimers).forEach(clearDismissTimers);
    normalizeItemOrderAndRanks();
    var root = document.getElementById('checklist-root');
    var compList = document.getElementById('completed-list');
    root.textContent = '';
    compList.textContent = '';

    PRIORITIES.forEach(function (group) {
      var section = document.createElement('section');
      section.className = 'priority-section';
      section.id = 'section-p' + group.id;
      section.setAttribute('data-priority', String(group.id));

      var header = document.createElement('div');
      header.className = 'section-header';
      var titleWrap = document.createElement('div');
      titleWrap.className = 'section-title-wrap';
      var h2 = document.createElement('h2');
      h2.className = 'section-heading';
      h2.textContent = group.name;
      titleWrap.appendChild(h2);

      var desc = document.createElement('p');
      desc.className = 'section-desc';
      desc.textContent = group.desc;
      header.appendChild(titleWrap);
      header.appendChild(desc);
      section.appendChild(header);

      var stack = document.createElement('div');
      stack.className = 'card-stack';
      stack.id = 'stack-p' + group.id;

      var cleared = document.createElement('div');
      cleared.className = 'section-cleared';
      cleared.id = 'cleared-p' + group.id;
      cleared.appendChild(makeIcon('check_circle'));
      var clrTxt = document.createElement('span');
      clrTxt.textContent = group.clearedMsg;
      cleared.appendChild(clrTxt);
      stack.appendChild(cleared);

      section.appendChild(stack);
      root.appendChild(section);
    });

    ITEMS.forEach(function (item) {
      document.getElementById('stack-p' + item.priority).appendChild(createItemSlot(item));
    });

    placeSlots();
    document.dispatchEvent(new CustomEvent('pcc:rendered'));
  }

  function placeSlots() {
    var compList = document.getElementById('completed-list');
    var completedCount = 0;

    PRIORITIES.forEach(function (group) {
      var stack = document.getElementById('stack-p' + group.id);
      var clearedEl = document.getElementById('cleared-p' + group.id);
      var activeInGroup = 0, totalInGroup = 0;

      ITEMS.forEach(function (item) {
        if (item.priority !== group.id) return;
        totalInGroup += 1;
        var slot = document.getElementById('slot-' + item.id);
        if (!slot) return;
        var isDone = Boolean(state.checked[item.id]);
        var inFlight = Boolean(dismissTimers[item.id]);

        if (isDone && !adminMode && !inFlight) {
          completedCount += 1;
          compList.appendChild(slot);
          slot.classList.remove('hidden');
        } else {
          activeInGroup += 1;
          stack.appendChild(slot);
          slot.classList.remove('hidden');
        }
      });

      var showCleared = !adminMode && totalInGroup > 0 && activeInGroup === 0;
      clearedEl.classList.toggle('visible', showCleared);
      stack.classList.toggle('all-cleared', showCleared);
    });

    var drawer = document.getElementById('completed-drawer');
    drawer.classList.toggle('has-items', !adminMode && completedCount > 0);
    document.getElementById('completed-toggle-label').textContent = 'Completed (' + completedCount + ')';
    if (completedCount === 0) {
      completedOpen = false;
      document.getElementById('btn-completed-toggle').setAttribute('aria-expanded', 'false');
      compList.classList.remove('open');
    }

    applyFilters();
  }

  // =========================================================================
  // Progress, Reversed Concentric Rings & Milestone Filter Cards
  // =========================================================================
  function updateMetrics() {
    var totalPoints = 0, earnedPoints = 0, totalDone = 0, total = ITEMS.length;
    var groupTotals = { 1: 0, 2: 0, 3: 0 }, groupDone = { 1: 0, 2: 0, 3: 0 };
    var groupTotalPts = { 1: 0, 2: 0, 3: 0 }, groupEarnedPts = { 1: 0, 2: 0, 3: 0 };
    var nextItem = null;

    ITEMS.forEach(function (item) {
      var pts = getItemPoints(item);
      totalPoints += pts;
      groupTotals[item.priority] += 1;
      groupTotalPts[item.priority] += pts;
      if (state.checked[item.id]) {
        earnedPoints += pts;
        totalDone += 1;
        groupDone[item.priority] += 1;
        groupEarnedPts[item.priority] += pts;
      } else if (!nextItem) {
        nextItem = item;
      }
    });

    var allDone = total > 0 && totalDone === total;
    var summary = totalDone + ' of ' + total + ' done';
    var countEl = document.getElementById('done-count');
    countEl.textContent = String(totalDone);
    countEl.classList.toggle('complete', allDone);
    document.getElementById('done-total').textContent = 'of ' + total + ' done';
    document.getElementById('rings').setAttribute('aria-label', summary);
    document.getElementById('sticky-count').textContent = summary;
    document.getElementById('hero-card').classList.toggle('stage-strong', allDone);

    function left(id, label) {
      var n = groupTotals[id] - groupDone[id];
      return n + ' ' + label + (n === 1 ? ' step' : ' steps') + ' left.';
    }
    var copy;
    if (allDone) copy = 'All ' + total + ' steps done. Check back once or twice a year.';
    else if (totalDone === 0 && groupTotals[1]) copy = 'Start with the ' + groupTotals[1] + ' Critical steps. They matter most.';
    else if (groupDone[1] < groupTotals[1]) copy = left(1, 'Critical') + ' Finish those first.';
    else if (groupDone[2] < groupTotals[2]) copy = 'Critical steps are done. ' + left(2, 'High');
    else copy = left(3, 'Advanced');
    document.getElementById('posture-copy').textContent = copy;

    var hint = document.getElementById('next-step-hint');
    hint.classList.toggle('is-hidden', !nextItem || totalDone === 0);
    hint.textContent = nextItem ? 'Next: #' + nextItem.rank + ' ' + nextItem.title : '';

    // Points only decide how much of its ring each step fills.
    var gridCols = [];
    PRIORITIES.forEach(function (group) {
      var id = group.id;
      var ratio = groupTotalPts[id] > 0 ? groupEarnedPts[id] / groupTotalPts[id] : 0;
      var circ = 2 * Math.PI * group.ringRadius;
      var ringEl = document.getElementById('ring-p' + id);
      ringEl.style.strokeDasharray = circ.toFixed(2);
      ringEl.style.strokeDashoffset = (circ * (1 - ratio)).toFixed(2);
      document.getElementById('chip-count-p' + id).textContent = groupDone[id] + '/' + groupTotals[id];
      document.getElementById('sticky-seg-p' + id).style.display = groupTotals[id] ? '' : 'none';
      document.getElementById('sticky-bar-p' + id).style.width = (ratio * 100).toFixed(2) + '%';
      if (groupTotals[id]) gridCols.push(groupTotals[id] + 'fr');
    });
    document.getElementById('sticky-progressbar').style.gridTemplateColumns = gridCols.join(' ') || '1fr';

    document.dispatchEvent(new CustomEvent('pcc:metricsUpdated', {
      detail: {
        totalPoints: totalPoints, earnedPoints: earnedPoints,
        groupTotals: groupTotals, groupDone: groupDone,
        groupTotalPts: groupTotalPts, groupEarnedPts: groupEarnedPts
      }
    }));
  }

  function applyFilters() {
    var hint = document.getElementById('filter-hint');
    PRIORITIES.forEach(function (group) {
      var section = document.getElementById('section-p' + group.id);
      var allowed = activePriority === 'all' || String(group.id) === activePriority;
      var hasItems = ITEMS.some(function (it) { return it.priority === group.id; });
      section.classList.toggle('hidden', !allowed || !hasItems);
    });
    if (activePriority === 'all') {
      hint.classList.remove('visible');
    } else {
      var match = PRIORITIES.find(function (g) { return String(g.id) === activePriority; });
      document.getElementById('filter-hint-text').textContent =
        'Showing ' + (match ? match.name : '') + ' only';
      hint.classList.add('visible');
    }
  }

  function syncCheckboxesFromState() {
    ITEMS.forEach(function (item) {
      var input = document.getElementById('chk-' + item.id);
      var card = document.getElementById('card-' + item.id);
      var isDone = Boolean(state.checked[item.id]);
      if (input) input.checked = isDone;
      if (card) card.classList.toggle('is-done', isDone);
    });
    updateMetrics();
    placeSlots();
  }

  // =========================================================================
  // Floating Frosted-Glass Side Walkthrough Drawer & Zoom Lightbox
  // =========================================================================
  function openLightbox(src, alt, caption) {
    var lb = document.getElementById('img-lightbox');
    var img = document.getElementById('lightbox-img');
    img.src = src; img.alt = alt || '';
    document.getElementById('lightbox-cap').textContent = caption || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    var lb = document.getElementById('img-lightbox');
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  function syncDrawerFooter(item) {
    var isDone = Boolean(state.checked[item.id]);
    var btn = document.getElementById('btn-drawer-complete');
    btn.classList.toggle('is-done', isDone);
    replaceIcon(document.getElementById('drawer-complete-ico'), isDone ? 'undo' : 'check');
    document.getElementById('drawer-complete-lbl').textContent = isDone ? 'Mark Incomplete' : 'Mark Complete';
  }

  // Files named real-*.webp are captures of the live page; everything else is drawn.
  function shotLabel(src) {
    return src.indexOf('/real-') !== -1
      ? 'Screenshot taken December 2026.'
      : 'Illustration. Your screen may look different.';
  }

  function buildGuideSectionCard(sec, seen) {
    var card = document.createElement('section');
    card.className = 'guide-card';

    var top = document.createElement('div');
    top.className = 'guide-card-top';
    var titles = document.createElement('div');
    var h3 = document.createElement('h3');
    h3.className = 'guide-card-title';
    h3.textContent = sec.title;
    titles.appendChild(h3);
    if (sec.subtitle) {
      var sub = document.createElement('p');
      sub.className = 'guide-card-sub';
      sub.textContent = sec.subtitle;
      titles.appendChild(sub);
    }
    top.appendChild(titles);

    if (sec.url || (sec.extraLinks && sec.extraLinks.length)) {
      var actRow = document.createElement('div');
      actRow.className = 'guide-actions';
      if (sec.url) {
        var launch = document.createElement('a');
        launch.className = 'guide-launch-btn';
        launch.href = sec.url;
        launch.target = '_blank';
        launch.rel = 'noopener noreferrer';
        var lt = document.createElement('span');
        lt.textContent = sec.linkLabel || 'Open link';
        launch.appendChild(lt);
        launch.appendChild(makeIcon('open_in_new', 'ico-sm'));
        actRow.appendChild(launch);
      }
      (sec.extraLinks || []).forEach(function (xl) {
        var secBtn = document.createElement('a');
        secBtn.className = 'guide-launch-btn secondary';
        secBtn.href = xl.url;
        secBtn.target = '_blank';
        secBtn.rel = 'noopener noreferrer';
        var xlt = document.createElement('span');
        xlt.textContent = xl.label;
        secBtn.appendChild(xlt);
        secBtn.appendChild(makeIcon('open_in_new', 'ico-sm'));
        actRow.appendChild(secBtn);
      });
      top.appendChild(actRow);
    }
    card.appendChild(top);

    if (sec.screenshot) {
      var fig = document.createElement('figure');
      fig.className = 'guide-shot-fig';
      var shotBtn = document.createElement('button');
      shotBtn.type = 'button';
      shotBtn.className = 'guide-shot-btn';
      shotBtn.setAttribute('aria-label', 'Zoom screenshot: ' + (sec.caption || sec.title));

      var img = document.createElement('img');
      img.className = 'guide-shot-img';
      img.src = sec.screenshot;
      img.alt = sec.screenshotAlt || sec.title;
      img.width = 1560;
      img.height = 960;
      img.loading = 'lazy';
      img.decoding = 'async';
      shotBtn.appendChild(img);

      var zoomChip = document.createElement('span');
      zoomChip.className = 'guide-zoom-chip';
      zoomChip.appendChild(makeIcon('zoom_in', 'ico-sm'));
      var zt = document.createElement('span');
      zt.textContent = 'Zoom';
      zoomChip.appendChild(zt);
      shotBtn.appendChild(zoomChip);

      shotBtn.addEventListener('click', function () {
        openLightbox(sec.screenshot, sec.screenshotAlt || sec.title, shotLabel(sec.screenshot) + ' ' + (sec.caption || sec.title));
      });
      fig.appendChild(shotBtn);

      var cap = document.createElement('figcaption');
      cap.className = 'guide-shot-cap';
      var kind = document.createElement('strong');
      kind.textContent = shotLabel(sec.screenshot);
      cap.appendChild(kind);
      if (sec.caption) cap.appendChild(document.createTextNode(' ' + sec.caption));
      fig.appendChild(cap);
      card.appendChild(fig);
    }

    if (sec.steps && sec.steps.length) {
      var ol = document.createElement('ol');
      ol.className = 'guide-steps';
      sec.steps.forEach(function (st) {
        var li = document.createElement('li');
        li.className = 'guide-step';
        var b = document.createElement('span');
        b.className = 'step-badge ' + (st.tone || 'blue');
        b.textContent = st.badge;
        var txt = document.createElement('div');
        if (st.lead) {
          var strong = document.createElement('strong');
          strong.textContent = st.lead + ' ';
          txt.appendChild(strong);
        }
        appendRichText(txt, st.text, seen || {});
        li.appendChild(b);
        li.appendChild(txt);
        ol.appendChild(li);
      });
      card.appendChild(ol);
    }
    return card;
  }

  function renderDrawerBody(item) {
    hideGlossaryTooltip(true);
    var body = document.getElementById('drawer-body');
    body.textContent = '';
    body.scrollTop = 0;
    var drawerSeen = {};

    var guides = window.__PCC_GUIDES__ || {};
    var guide = guides[item.id];
    if (guide) {
      if (guide.why) {
        var why = document.createElement('div');
        why.className = 'drawer-why';
        why.appendChild(makeIcon('shield'));
        var wTxt = document.createElement('div');
        appendRichText(wTxt, guide.why, drawerSeen);
        why.appendChild(wTxt);
        body.appendChild(why);
      }

      var providers = guide.providers || [];
      if (drawerProviderIdx >= providers.length) drawerProviderIdx = 0;

      if (providers.length > 1) {
        var tabs = document.createElement('div');
        tabs.className = 'provider-tabs';
        tabs.setAttribute('role', 'tablist');
        providers.forEach(function (prov, idx) {
          var tb = document.createElement('button');
          tb.type = 'button';
          tb.className = 'provider-tab' + (idx === drawerProviderIdx ? ' active' : '');
          tb.setAttribute('role', 'tab');
          tb.setAttribute('aria-selected', String(idx === drawerProviderIdx));
          var lbl = document.createElement('span');
          lbl.textContent = prov.label;
          tb.appendChild(lbl);
          if (prov.sections && prov.sections.length > 1) {
            var cnt = document.createElement('span');
            cnt.className = 'provider-tab-cnt';
            cnt.textContent = String(prov.sections.length);
            tb.appendChild(cnt);
          }
          tb.addEventListener('click', function () {
            drawerProviderIdx = idx;
            renderDrawerBody(item);
          });
          tabs.appendChild(tb);
        });
        body.appendChild(tabs);
      }

      var activeProv = providers[drawerProviderIdx];
      if (activeProv && activeProv.sections) {
        activeProv.sections.forEach(function (sec) {
          body.appendChild(buildGuideSectionCard(sec, drawerSeen));
        });
      }

      if (guide.tip) {
        var tip = document.createElement('div');
        tip.className = 'guide-tip';
        tip.appendChild(makeIcon('tips_and_updates'));
        var tTxt = document.createElement('div');
        var tLead = document.createElement('strong');
        tLead.textContent = 'Tip: ';
        tTxt.appendChild(tLead);
        appendRichText(tTxt, guide.tip, drawerSeen);
        tip.appendChild(tTxt);
        body.appendChild(tip);
      }
    } else {
      var card = document.createElement('section');
      card.className = 'guide-card';
      if (item.steps && item.steps.trim()) {
        var h3 = document.createElement('h3');
        h3.className = 'guide-card-title';
        h3.textContent = 'Quick Steps';
        card.appendChild(h3);
        var p = document.createElement('p');
        p.className = 'howto-steps';
        appendRichText(p, item.steps, drawerSeen);
        card.appendChild(p);
      }
      if (item.links && item.links.length) {
        var lTitle = document.createElement('h3');
        lTitle.className = 'guide-card-title';
        lTitle.style.fontSize = '15px';
        lTitle.textContent = 'Direct Links';
        card.appendChild(lTitle);
        var lr = document.createElement('div');
        lr.className = 'links-row';
        item.links.forEach(function (lnk) {
          if (!lnk.label && !lnk.url) return;
          var a = document.createElement('a');
          a.className = 'action-link';
          a.href = lnk.url || '#';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          var sp = document.createElement('span');
          sp.textContent = lnk.label || lnk.url;
          a.appendChild(sp);
          a.appendChild(makeIcon('open_in_new', 'ico-sm'));
          lr.appendChild(a);
        });
        card.appendChild(lr);
      }
      body.appendChild(card);
    }
    document.dispatchEvent(new CustomEvent('pcc:drawerRendered', {
      detail: { itemId: item.id, providerIdx: drawerProviderIdx }
    }));
  }

  function openHowToDrawer(item) {
    drawerItemId = item.id;
    drawerProviderIdx = 0;

    var group = PRIORITIES.find(function (g) { return g.id === item.priority; }) || PRIORITIES[0];
    var eyebrow = document.getElementById('drawer-eyebrow');
    eyebrow.textContent = '';
    eyebrow.appendChild(document.createTextNode('#' + item.rank + ' · ' + group.name + (item.time ? ' · ' + item.time : '')));

    document.getElementById('drawer-title').textContent = item.title;
    renderSummaryInto(document.getElementById('drawer-sub'), item.summary, {});
    syncDrawerFooter(item);

    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('howto-drawer');
    backdrop.classList.add('open'); backdrop.setAttribute('aria-hidden', 'false');
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');

    if (GUIDE_IDS[item.id] && !(window.__PCC_GUIDES__ && window.__PCC_GUIDES__[item.id])) {
      ensureGuidesLoaded(function () {
        if (drawerItemId === item.id) renderDrawerBody(item);
      });
    } else {
      renderDrawerBody(item);
    }
  }

  function closeHowToDrawer() {
    hideGlossaryTooltip(true);
    drawerItemId = null;
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('howto-drawer');
    backdrop.classList.remove('open'); backdrop.setAttribute('aria-hidden', 'true');
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
  }

  // =========================================================================
  // Event Bindings & Static Icon Hydration
  // =========================================================================
  function bindEvents() {
    replaceIcon(document.getElementById('drawer-close-ico'), 'close');
    replaceIcon(document.getElementById('completed-chk-ico'), 'check_circle', 'chk-ico');
    replaceIcon(document.getElementById('completed-chev-ico'), 'chevron_right', 'chev-ico');
    replaceIcon(document.getElementById('share-btn-ico'), 'share');

    ['chip-p1', 'chip-p2', 'chip-p3'].forEach(function (id) {
      var cardBtn = document.getElementById(id);
      cardBtn.addEventListener('click', function () {
        var p = cardBtn.getAttribute('data-priority');
        activePriority = (activePriority === p) ? 'all' : p;
        ['chip-p1', 'chip-p2', 'chip-p3'].forEach(function (otherId) {
          var el = document.getElementById(otherId);
          var isAct = el.getAttribute('data-priority') === activePriority;
          el.classList.toggle('active', isAct);
          el.setAttribute('aria-pressed', String(isAct));
        });
        applyFilters();
      });
    });

    document.getElementById('btn-show-all').addEventListener('click', function () {
      activePriority = 'all';
      ['chip-p1', 'chip-p2', 'chip-p3'].forEach(function (otherId) {
        var el = document.getElementById(otherId);
        el.classList.remove('active');
        el.setAttribute('aria-pressed', 'false');
      });
      applyFilters();
    });

    var compBtn = document.getElementById('btn-completed-toggle');
    var compList = document.getElementById('completed-list');
    compBtn.addEventListener('click', function () {
      completedOpen = !completedOpen;
      compBtn.setAttribute('aria-expanded', String(completedOpen));
      compList.classList.toggle('open', completedOpen);
    });

    var shareBtn = document.getElementById('btn-share-checklist');
    if (shareBtn) {
      var shareResetTimer = null;
      function markCopied() {
        shareBtn.classList.add('is-copied');
        replaceIcon(document.getElementById('share-btn-ico'), 'check');
        document.getElementById('share-btn-label').textContent = 'Link copied';
        if (shareResetTimer) clearTimeout(shareResetTimer);
        shareResetTimer = setTimeout(function () {
          shareBtn.classList.remove('is-copied');
          replaceIcon(document.getElementById('share-btn-ico'), 'share');
          document.getElementById('share-btn-label').textContent = 'Share';
        }, 2500);
      }
      function copyUrl(url) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(markCopied, function () { fallbackCopy(url); });
        } else {
          fallbackCopy(url);
        }
      }
      function fallbackCopy(url) {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var copied = false;
        try { copied = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        if (copied) markCopied();
        else window.prompt('Copy this link to share:', url);
      }
      shareBtn.addEventListener('click', function () {
        var title = (document.getElementById('site-title') || {}).textContent || document.title;
        var canon = document.querySelector('link[rel="canonical"]');
        var url = (canon && canon.href) || (window.location.origin + window.location.pathname);
        var data = { title: title, text: '15 steps to lock down your accounts, devices, and home network.', url: url };
        if (navigator.share) {
          navigator.share(data).catch(function (err) {
            if (!err || err.name !== 'AbortError') copyUrl(url);
          });
        } else {
          copyUrl(url);
        }
      });
    }

    document.getElementById('btn-undo-toast').addEventListener('click', function () {
      if (!lastCheckedId) return;
      var targetId = lastCheckedId;
      hideUndoToast();
      var inp = document.getElementById('chk-' + targetId);
      if (inp && inp.checked) {
        inp.checked = false;
        inp.dispatchEvent(new Event('change'));
      }
    });

    document.getElementById('btn-drawer-close').addEventListener('click', closeHowToDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeHowToDrawer);
    document.getElementById('btn-lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('img-lightbox').addEventListener('click', function (ev) {
      if (ev.target === this) closeLightbox();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if (document.getElementById('img-lightbox').classList.contains('open')) closeLightbox();
        else if (drawerItemId) closeHowToDrawer();
      }
    });
    document.getElementById('btn-drawer-complete').addEventListener('click', function () {
      if (!drawerItemId) return;
      var targetId = drawerItemId;
      closeHowToDrawer();
      var inp = document.getElementById('chk-' + targetId);
      if (inp) {
        inp.checked = !inp.checked;
        inp.dispatchEvent(new Event('change'));
      }
    });

    var heroEl = document.getElementById('hero-card');
    var stickyBar = document.getElementById('sticky-score-bar');
    var titleEl = document.getElementById('site-title');
    // Copied from the heading so each site shows its own name.
    document.getElementById('sticky-title').textContent = titleEl.textContent;
    function syncStickyBar() {
      var show = titleEl.getBoundingClientRect().bottom < 8;
      stickyBar.classList.toggle('visible', show);
      stickyBar.classList.toggle('has-progress', heroEl.getBoundingClientRect().bottom < 48);
      stickyBar.setAttribute('aria-hidden', String(!show));
    }
    window.addEventListener('scroll', syncStickyBar, { passive: true });
    window.addEventListener('resize', syncStickyBar, { passive: true });
    syncStickyBar();

    window.addEventListener('storage', function (ev) {
      if (ev.key === STORAGE_KEY && ev.newValue) {
        try {
          var parsed = JSON.parse(ev.newValue);
          if (parsed && parsed.checked) {
            state.checked = parsed.checked;
            syncCheckboxesFromState();
          }
        } catch (e) {}
      }
    });
  }

  // Passive optional bridge (zero side effects standalone; used only if preview Admin Mode attaches)
  window.__PCC_APP__ = {
    getPriorities: function () { return PRIORITIES; },
    getItems: function () { return ITEMS; },
    updateMetrics: function () { updateMetrics(); },
    setAdminMode: function (on) {
      adminMode = Boolean(on);
      Object.keys(dismissTimers).forEach(clearDismissTimers);
      placeSlots();
    },
    refreshDrawer: function (itemId) {
      if (!drawerItemId || (itemId && drawerItemId !== itemId)) return;
      var cur = ITEMS.find(function (it) { return it.id === drawerItemId; });
      if (cur) {
        document.getElementById('drawer-title').textContent = cur.title;
        renderSummaryInto(document.getElementById('drawer-sub'), cur.summary, {});
        renderDrawerBody(cur);
        syncDrawerFooter(cur);
      }
    },
    getDrawerItemId: function () { return drawerItemId; },
    getDrawerProviderIdx: function () { return drawerProviderIdx; },
    setDrawerProviderIdx: function (idx) { drawerProviderIdx = Number(idx) || 0; },
    openDrawer: function (itemId) {
      var cur = ITEMS.find(function (it) { return it.id === itemId; });
      if (cur) openHowToDrawer(cur);
    },
    ensureGuidesLoaded: function (cb) { ensureGuidesLoaded(cb); },
    renderSummaryInto: function (el, text) { renderSummaryInto(el, text, {}); },
    setItems: function (nextItems) {
      ITEMS = nextItems;
      renderChecklist();
      updateMetrics();
      applyFilters();
    }
  };

  // Dynamic brand title based on hostname (or ?brand=safety preview override)
  function applyDynamicBrand() {
    var host = (window.location.hostname || '').toLowerCase();
    var params = new URLSearchParams(window.location.search || '');
    var brandParam = (params.get('brand') || '').toLowerCase();
    var isSafetyGuide = brandParam === 'safety' || brandParam === 'cybersafetyguide' ||
      host.indexOf('cybersafety') !== -1 || host.indexOf('safetyguide') !== -1;
    if (isSafetyGuide) {
      document.title = 'The Cyber Safety Guide';
      var h1 = document.getElementById('site-title');
      if (h1) h1.textContent = 'The Cyber Safety Guide';
    }
  }

  // Boot & idle-prefetch illustrated walkthrough guides after first paint
  applyDynamicBrand();
  detectAndLoadStorage();
  renderChecklist();
  updateMetrics();
  applyFilters();
  bindEvents();
  bindGlossaryEvents();
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(function () { ensureGuidesLoaded(function () {}); });
  } else {
    setTimeout(function () { ensureGuidesLoaded(function () {}); }, 1500);
  }
})();
