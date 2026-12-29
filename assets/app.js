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

  // Reversed inside-out concentric security rings:
  // Inner (core) = Critical (r=54), Middle = High (r=67), Outer = Advanced Security Measures (r=80)
  var PRIORITIES = [
    {
      id: 1, name: 'Critical', ringLabel: 'Inner Ring', ringRadius: 54,
      defaultPoints: 4, dotClass: 'dot-p1',
      desc: 'Inner core ring -- stops most account takeovers, SIM swaps, and identity theft.',
      clearedMsg: 'Inner Critical ring closed -- your core accounts and identity are locked down.'
    },
    {
      id: 2, name: 'High', ringLabel: 'Middle Ring', ringRadius: 67,
      defaultPoints: 3, dotClass: 'dot-p2',
      desc: 'Middle ring -- bank alerts, scam verification, browser defense, and automatic updates.',
      clearedMsg: 'Middle High ring closed -- alerts, scam defenses, browser protection, and updates are all set.'
    },
    {
      id: 3, name: 'Advanced Security Measures', ringLabel: 'Outer Ring', ringRadius: 80,
      defaultPoints: 2, dotClass: 'dot-p3',
      desc: 'Outer ring -- device encryption, offline backups, app permissions, privacy, breach checks, and home Wi-Fi.',
      clearedMsg: 'Outer Advanced Security Measures ring closed -- all steps complete.'
    }
  ];

  // Plain-English glossary for cyber-specific terms (first occurrence per card/drawer block)
  var GLOSSARY = [
    { key: 'sim-swap', title: 'SIM Swap', re: /\bSIM[- ]swap(?:ping|s)?\b/i, body: 'A scam where an attacker tricks your phone carrier into moving your phone number onto their SIM card. Once they have your number, they receive your text-message login and bank reset codes instead of you.' },
    { key: 'number-lock', title: 'Number Lock / Port-Out Lock', re: /\b(?:Number Lock|Port[- ]Out(?: Protection| PIN)?|PAC lock)\b/i, body: 'A free carrier safety switch that blocks anyone from transferring your phone number to another carrier or SIM without you first unlocking it and verifying your identity.' },
    { key: 'carrier-pin', title: 'Carrier Account PIN', re: /\bcarrier account PIN\b/i, body: 'A secret passcode you set with your mobile provider. Support reps must ask for it before making account changes, stopping impostors from hijacking your line over the phone.' },
    { key: 'mfa', title: 'MFA (Multi-Factor Authentication)', re: /\b(?:MFA|2FA|two-factor authentication|two-step verification)\b/i, body: 'A second lock beyond your password -- like an app code, Face ID, or a security key. Even if a thief steals your password in a leak, they still cannot log in without that second check.' },
    { key: 'second-factor', title: 'Second Factor', re: /\bsecond factor\b/i, body: 'An extra proof of identity besides your password -- usually something you have (your phone or a security key) or something you are (your fingerprint or face).' },
    { key: 'passkey', title: 'Passkey', re: /\bpasskeys?\b/i, body: 'A modern replacement for passwords stored safely on your device and unlocked with Face ID, Touch ID, or your PIN. Because it only works on the real website, fake phishing sites cannot steal it.' },
    { key: 'hardware-key', title: 'Hardware Security Key', re: /\b(?:hardware (?:security )?keys?|FIDO2)\b/i, body: 'A tiny physical USB/NFC key (like a YubiKey) you tap to sign in. It is the gold standard for account protection because a hacker across the world cannot tap your physical key.' },
    { key: 'auth-app', title: 'Authenticator App', re: /\b(?:authenticator apps?|TOTP)\b/i, body: 'A phone app (like Google Authenticator) that generates a fresh 6-digit login code every 30 seconds offline. Unlike text messages, attackers cannot intercept these codes with a SIM swap.' },
    { key: 'sms', title: 'SMS (Text Messages)', re: /\bSMS\b/, body: 'Standard mobile text messages. They are better than having no second factor at all, but weaker than apps or passkeys because attackers can steal them via SIM swaps or trick you into reading them aloud.' },
    { key: 'forwarding', title: 'Forwarding Rules', re: /\b(?:auto-)?forwarding rules?\b/i, body: 'Email filters that silently copy incoming mail to another address. After breaking into an inbox, hackers often add a hidden forwarding rule so they can keep reading your password-reset emails even after you change your password.' },
    { key: 'credit-freeze', title: 'Credit Freeze', re: /\b(?:credit|security) freezes?\b|\bfree freezes?\b/i, body: 'A free lock on your credit file that stops banks and lenders from checking your credit to open new loans or credit cards in your name. It does not hurt your credit score or affect existing cards.' },
    { key: 'credit-bureau', title: 'Credit Bureaus', re: /\b(?:three |credit )bureaus?\b/i, body: 'The three major US agencies (Equifax, Experian, and TransUnion) that track your credit history. Because different lenders check different agencies, you need to freeze all three.' },
    { key: 'thaw', title: 'Temporary Thaw', re: /\bthaw\b/i, body: 'Briefly lifting your credit freeze (for example, 1-3 days) when you are actually applying for a mortgage, car loan, or credit card. It automatically locks back up afterward.' },
    { key: 'synthetic-id', title: 'Synthetic Identity Fraud', re: /\bsynthetic identity fraud\b/i, body: 'When criminals combine a real person’s Social Security number (often a child’s unused one) with a fake name and birthdate to build a brand-new credit profile and take out loans.' },
    { key: 'pw-manager', title: 'Password Manager', re: /\bpassword manager\b/i, body: 'An encrypted digital safe (like Bitwarden or 1Password) that creates and remembers a unique, random password for every website. It also refuses to auto-fill on lookalike scam sites.' },
    { key: 'vault', title: 'Password Vault', re: /\bvault\b/i, body: 'Your locked, encrypted collection of saved logins, recovery codes, and notes inside a password manager -- opened with a single strong master passphrase only you know.' },
    { key: 'passphrase', title: 'Master Passphrase', re: /\bpassphrase\b/i, body: 'A long password made of 4-5 unrelated random words (like copper-lantern-fjord-velvet). Much easier for humans to remember than garbled symbols, yet far harder for computers to guess.' },
    { key: 'os', title: 'OS (Operating System)', re: /\bOS\b/, body: 'The core software that runs your device -- iOS on iPhone, macOS on Mac, Windows on PC, or Android on Android phones. Keeping it updated closes flaws that attackers use to take over devices.' },
    { key: 'patches', title: 'Security Patches', re: /\bsecurity patches?\b/i, body: 'Software fixes that plug newly discovered security holes. Once a company releases a patch, hackers study it within hours to attack anyone who has not updated yet.' },
    { key: 'zero-day', title: 'Zero-Day Flaw', re: /\bzero-day\b/i, body: 'A newly discovered software bug that attackers find and exploit before the maker has had time to build and ship a fix.' },
    { key: 'disk-encryption', title: 'Disk Encryption', re: /\b(?:full-)?disk encryption\b/i, body: 'Scrambles every file on your laptop or phone so it is unreadable gibberish without your password or passcode. If your device is stolen, thieves cannot pull your drive out and read your photos or taxes.' },
    { key: 'e2ee', title: 'End-to-End Encryption', re: /\bend-to-end encryption\b/i, body: 'Data is scrambled on your device before it leaves and can only be unlocked with keys you control -- not even the cloud provider can read your files.' },
    { key: 'encrypted', title: 'Encrypted', re: /\bencrypt(?:ed|ion)\b/i, body: 'Scrambled into unreadable code so only someone with the right password or key can view it. Protects your files if a drive is stolen or a cloud server is breached.' },
    { key: 'offline-drive', title: 'Offline Drive', re: /\boffline drive\b/i, body: 'An external hard drive or SSD that you unplug when not actively backing up. Because it is not connected, ransomware on your computer cannot reach or wipe it.' },
    { key: 'ransomware', title: 'Ransomware', re: /\bransomware\b/i, body: 'Malicious software that locks all your files and demands money to unlock them. Automated, disconnected backups let you wipe your device and restore everything without paying.' },
    { key: 'mobile-wallet', title: 'Mobile Wallet', re: /\bmobile wallets?\b/i, body: 'Apps like Apple Pay and Google Pay. When you tap to pay, they send a one-time disposable code instead of your real card number -- so if a store is hacked, your card stays safe.' },
    { key: 'tokenized', title: 'Tokenized Payments', re: /\btokenized\b/i, body: 'Replaces your actual 16-digit card number with a temporary stand-in code (token) that is useless if stolen from a merchant’s system.' },
    { key: 'urls', title: 'URL (Web Address)', re: /\bURLs?\b/, body: 'The exact website address in your browser’s top bar (like chase.com). Bookmarking your real bank URL stops you from accidentally clicking fake lookalike links in search ads or emails.' },
    { key: 'ach', title: 'ACH Transfer', re: /\bACH\b/, body: 'An electronic bank-to-bank transfer (used for direct deposits and bill pay). Unlike credit card fraud, stolen ACH transfers pull cash straight from your checking account.' },
    { key: 'biometrics', title: 'Biometrics', re: /\bbiometrics?\b/i, body: 'Unlocking with a unique physical trait like Face ID, Touch ID, or a fingerprint. Faster than typing a PIN in public where a thief could watch over your shoulder.' },
    { key: 'remote-wipe', title: 'Remote Wipe', re: /\bremote wipe\b/i, body: 'The ability to erase all your data from a lost or stolen phone or laptop over the internet (via Find My) so whoever picks it up cannot access your accounts.' },
    { key: 'filevault-bitlocker', title: 'FileVault / BitLocker', re: /\b(?:FileVault|BitLocker)\b/i, body: 'The built-in full-disk encryption tools on Mac (FileVault) and Windows (BitLocker). Turn them on so a stolen laptop’s storage cannot be read without your login or recovery key.' },
    { key: 'ai-voice', title: 'AI Voice Calls (Voice Cloning)', re: /\b(?:AI voice calls?|voice-cloning)\b/i, body: 'Scammers can clone a family member’s voice from just a few seconds of voicemail or social media video, then call pretending to be in an emergency. A secret family safe word stops this instantly.' },
    { key: 'quishing', title: 'Quishing (QR Code Phishing)', re: /\bquishing\b/i, body: 'A scam where attackers paste fake QR code stickers over real ones (like on parking meters or menus) to send you to a fake payment or login page.' },
    { key: 'spear-phishing', title: 'Spear-Phishing', re: /\bspear-phishing\b/i, body: 'A highly targeted scam email personalized with details scraped from your social media (your boss’s name, hometown, or recent trip) to look completely legitimate.' },
    { key: 'phishing', title: 'Phishing', re: /\bphishing\b/i, body: 'Fake emails, texts, or websites disguised as your bank, delivery company, or employer to trick you into typing your password, clicking a bad link, or sending money.' },
    { key: 'safe-browsing', title: 'Safe Browsing', re: /\bSafe Browsing\b/i, body: 'A built-in browser shield that checks websites and downloads in real time and flashes a bright warning before you land on a known phishing or malware site.' },
    { key: 'malicious-ads', title: 'Malicious Ads (Malvertising)', re: /\b(?:malicious ads?|malvertising)\b/i, body: 'Scammers buy real ads at the top of search results (like a fake “Chase login” or “PDF reader” download). A trusted ad blocker strips these out before you can click them.' },
    { key: 'content-blocker', title: 'Content / Ad Blocker', re: /\b(?:content blocker|ad blocker)\b/i, body: 'A lightweight browser add-on (like uBlock Origin) that blocks ads, trackers, and fake popup scams -- removing one of the most common ways malware sneaks onto computers.' },
    { key: 'https', title: 'HTTPS & Certificates', re: /\b(?:HTTPS|certificate warnings?)\b/i, body: 'HTTPS encrypts the connection between your browser and a website. A certificate warning means the site’s identity cannot be verified -- never click past it on public Wi-Fi or banking sites.' },
    { key: 'oauth', title: 'OAuth (“Sign in with…”)', re: /\bOAuth\b/, body: 'The technology behind “Sign in with Google/Microsoft” buttons. It hands third-party apps a digital pass to access your profile, email, or files -- and old apps keep that pass until you revoke it.' },
    { key: 'airdrop', title: 'AirDrop', re: /\bAirDrop\b/, body: 'Apple’s quick wireless file-sharing feature. Setting it to “Contacts Only” or Off stops strangers on trains, flights, or cafes from sending unsolicited files to your screen.' },
    { key: 'pii', title: 'PII (Personally Identifiable Information)', re: /\bPII\b/, body: 'Details that identify you -- like your full birthdate, phone number, home address, or mother’s maiden name. Scammers scrape these from public profiles to impersonate you or pass bank security checks.' },
    { key: 'credential-stuffing', title: 'Credential Stuffing', re: /\bcredential-stuffing\b/i, body: 'Automated bots that take leaked email-and-password pairs from one hacked site (like a retail shop) and rapidly try them on thousands of banks, airlines, and email providers.' },
    { key: 'data-breach', title: 'Data Breach', re: /\b(?:data breach(?:es)?|breached)\b/i, body: 'When hackers break into a company’s servers and copy customer records -- often including email addresses, passwords, or phone numbers -- which then get sold or traded online.' },
    { key: 'wpa3', title: 'WPA3', re: /\bWPA3(?:-Personal)?\b/i, body: 'The newest, strongest Wi-Fi encryption standard. It scrambles your home Wi-Fi traffic and makes it far harder for nearby attackers to guess your Wi-Fi password.' },
    { key: 'iot', title: 'IoT (Smart-Home Devices)', re: /\bIoT\b/, body: '“Internet of Things” -- smart TVs, doorbells, cameras, plugs, and thermostats. Many rarely get security updates, so putting them on a separate Guest Wi-Fi keeps your laptops safe if one is hacked.' },
    { key: 'dns', title: 'DNS (Domain Name System)', re: /\b(?:(?:malware-blocking|protective) )?DNS\b/i, body: 'The internet’s phonebook -- it translates website names (like chase.com) into server addresses. A protective DNS (like Quad9) automatically refuses to connect any device on your Wi-Fi to known scam or malware sites.' },
    { key: 'firmware', title: 'Firmware', re: /\bfirmware\b/i, body: 'The built-in software inside your router or smart-home gadget. Turning on automatic firmware updates patches security holes without you having to remember.' },
    { key: 'wps-upnp', title: 'WPS / UPnP', re: /\b(?:WPS|UPnP)\b/i, body: 'Older router convenience features (push-button Wi-Fi pairing and automatic port opening) that have a long history of security flaws. Turning them off keeps your home network tightly sealed.' },
    { key: 'doh-dot', title: 'DoH / DoT (Encrypted DNS)', re: /\bDoH\/DoT\b/, body: 'DNS-over-HTTPS / DNS-over-TLS. Encrypts the list of websites your device looks up so coffee-shop Wi-Fi or your internet provider cannot eavesdrop on or tamper with it.' },
    { key: 'isp', title: 'ISP Email', re: /\bISP\b/, body: 'Internet Service Provider (like Comcast, Spectrum, or AT&T). Many older ISP email accounts lack strong MFA or passkey support and are lost if you ever switch providers.' },
    { key: 'recovery-codes', title: 'Backup Recovery Codes', re: /\b(?:backup )?recovery codes?\b/i, body: 'Single-use emergency passcodes given when you turn on MFA. Save them in your password manager or a locked safe so a lost phone never locks you out of your own account.' }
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
    bolt: ['M13 2L4 14h7l-1 8 10-12h-7l0-8z'],
    check: ['M5 13l4 4L19 7'],
    check_circle: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4L12 14.01l-3-3'],
    chevron_right: ['M9 18l6-6-6-6'],
    close: ['M18 6L6 18', 'M6 6l12 12'],
    dark_mode: ['M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z'],
    light_mode: ['M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M12 1v2', 'M12 21v2', 'M4.22 4.22l1.42 1.42', 'M18.36 18.36l1.42 1.42', 'M1 12h2', 'M21 12h2', 'M4.22 19.78l1.42-1.42', 'M18.36 5.64l1.42-1.42'],
    menu_book: ['M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z', 'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'],
    open_in_new: ['M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', 'M15 3h6v6', 'M10 14L21 3'],
    shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
    tips_and_updates: ['M9 18h6', 'M10 22h4', 'M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z'],
    undo: ['M3 7v6h6', 'M21 17a9 9 0 0 0-15-6.7L3 13'],
    verified_user: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M9 12l2 2 4-4'],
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
  var state = { checked: {}, theme: 'light' };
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
          if (parsed.theme === 'dark' || parsed.theme === 'light') state.theme = parsed.theme;
          loaded = true;
        }
      }
    } catch (e) { storageMode = 'memory'; }

    if (!loaded) {
      var cookieVal = readCookie(COOKIE_NAME);
      if (cookieVal) {
        var parts = cookieVal.split('|');
        state.checked = decodeCheckedIds(parts[0]);
        if (parts[1] === 'dark' || parts[1] === 'light') state.theme = parts[1];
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
      version: 1, checked: state.checked, theme: state.theme, updatedAt: new Date().toISOString()
    });
    var saved = false;
    try {
      window.localStorage.setItem(STORAGE_KEY, payload);
      storageMode = 'localStorage';
      saved = true;
    } catch (e) {}
    var compact = Object.keys(state.checked).join(',') + '|' + state.theme;
    if (writeCookie(COOKIE_NAME, compact) && !saved) {
      storageMode = 'cookie';
      saved = true;
    }
    if (!saved) storageMode = 'memory';
    updateStorageIndicator(true);
  }

  function updateStorageIndicator(justSaved) {
    var dot = document.getElementById('save-dot');
    var text = document.getElementById('save-status-text');
    var banner = document.getElementById('storage-banner');
    if (storageMode === 'localStorage') {
      dot.classList.remove('warn');
      text.textContent = justSaved ? 'Saved' : 'Auto-saved';
      banner.classList.remove('visible');
    } else if (storageMode === 'cookie') {
      dot.classList.remove('warn');
      text.textContent = justSaved ? 'Saved (cookie)' : 'Cookie sync';
      banner.classList.remove('visible');
    } else {
      dot.classList.add('warn');
      text.textContent = 'Session only';
      banner.classList.add('visible');
    }
  }

  function applyTheme() {
    var root = document.documentElement;
    if (state.theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      replaceIcon(document.getElementById('theme-icon'), 'light_mode');
    } else {
      root.removeAttribute('data-theme');
      replaceIcon(document.getElementById('theme-icon'), 'dark_mode');
    }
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
    detailsBtn.appendChild(makeIcon(hasGuide ? 'menu_book' : 'chevron_right'));
    var dtLabel = document.createElement('span');
    dtLabel.textContent = 'How To';
    detailsBtn.appendChild(dtLabel);
    if (hasGuide) {
      var gPill = document.createElement('span');
      gPill.className = 'guide-pill';
      gPill.textContent = 'Step-by-step guide';
      detailsBtn.appendChild(gPill);
    }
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
      var dot = document.createElement('span');
      dot.className = 'priority-dot ' + group.dotClass;
      var h2 = document.createElement('h2');
      h2.className = 'section-heading';
      h2.textContent = group.name;
      titleWrap.appendChild(dot);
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
    var totalPoints = 0, earnedPoints = 0, totalDone = 0;
    var groupTotals = { 1: 0, 2: 0, 3: 0 }, groupDone = { 1: 0, 2: 0, 3: 0 };
    var groupTotalPts = { 1: 0, 2: 0, 3: 0 }, groupEarnedPts = { 1: 0, 2: 0, 3: 0 };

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
      }
    });

    var pct = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    var pctEl = document.getElementById('impact-pct');
    pctEl.textContent = pct + '%';
    pctEl.classList.toggle('complete', pct === 100);

    var stageLabel = 'Not Started', stageTone = 'tone-none';
    var critCount = groupTotals[1] || 0;
    var stageCopy = 'Start with the ' + critCount + ' Critical steps. They block most real-world account takeovers.';
    if (pct === 100) {
      stageLabel = 'Complete'; stageTone = 'tone-high';
      stageCopy = 'All ' + ITEMS.length + ' steps done. Revisit once or twice a year as your accounts or devices change.';
    } else if (pct >= 75) {
      stageLabel = 'Nearly Done'; stageTone = 'tone-high';
      stageCopy = 'Core and high-priority defenses are in place. Just a few outer-ring items left.';
    } else if (pct >= 45) {
      stageLabel = 'Solid Base'; stageTone = 'tone-mid';
      stageCopy = 'Key protections are live. Work through the remaining High and Advanced steps.';
    } else if (pct >= 15) {
      stageLabel = 'In Progress'; stageTone = 'tone-mid';
      stageCopy = (groupTotals[1] > 0 && groupDone[1] >= groupTotals[1])
        ? 'All Critical steps are done. Move on to the High ring next.'
        : 'Good progress. Finish the remaining Critical items first.';
    } else if (pct > 0) {
      stageLabel = 'Started'; stageTone = 'tone-start';
      stageCopy = 'Good start. Finish the Critical ring first for the biggest drop in risk.';
    }

    var pillEl = document.getElementById('posture-pill');
    pillEl.textContent = stageLabel;
    pillEl.className = 'posture-pill ' + stageTone;
    document.getElementById('posture-copy').textContent = stageCopy;
    document.getElementById('hero-card').classList.toggle('stage-strong', pct >= 75);
    document.getElementById('completed-summary').textContent =
      totalDone + ' of ' + ITEMS.length + ' done · ' + earnedPoints + '/' + totalPoints + ' pts';

    var stickyPct = document.getElementById('sticky-pct');
    stickyPct.textContent = pct + '%';
    stickyPct.className = 'sticky-pct ' + stageTone;
    var stickyPill = document.getElementById('sticky-pill');
    stickyPill.textContent = stageLabel;
    stickyPill.className = 'posture-pill sticky-pill ' + stageTone;
    document.getElementById('sticky-count').textContent = totalDone + '/' + ITEMS.length;

    var nextItem = null;
    for (var ni = 0; ni < ITEMS.length; ni++) {
      if (!state.checked[ITEMS[ni].id]) { nextItem = ITEMS[ni]; break; }
    }
    var hintRow = document.getElementById('next-step-hint');
    var hintIcon = document.getElementById('next-step-icon');
    var hintText = document.getElementById('next-step-text');
    var hintLift = document.getElementById('next-step-lift');
    if (nextItem) {
      hintRow.classList.remove('all-done');
      hintRow.classList.toggle('is-zero', totalDone === 0);
      replaceIcon(hintIcon, 'bolt');
      hintText.textContent = 'Next up: #' + nextItem.rank + ' ' + nextItem.title;
      hintLift.textContent = '(+' + (totalPoints > 0 ? ((getItemPoints(nextItem) / totalPoints) * 100).toFixed(1) : '0.0') + '%)';
    } else {
      hintRow.classList.remove('is-zero');
      hintRow.classList.add('all-done');
      replaceIcon(hintIcon, 'verified_user');
      hintText.textContent = 'All ' + ITEMS.length + ' steps complete.';
      hintLift.textContent = '';
    }

    var track = document.getElementById('overall-progressbar');
    track.setAttribute('aria-valuenow', String(pct));

    var gridCols = [];
    PRIORITIES.forEach(function (group) {
      var id = group.id;
      var seg = document.getElementById('seg-p' + id);
      var bar = document.getElementById('bar-p' + id);
      var sSeg = document.getElementById('sticky-seg-p' + id);
      var sBar = document.getElementById('sticky-bar-p' + id);
      var ringEl = document.getElementById('ring-p' + id);
      var gPts = groupTotalPts[id], ePts = groupEarnedPts[id];
      var ratio = gPts > 0 ? (ePts / gPts) : 0;
      var wStr = (ratio * 100).toFixed(2) + '%';
      var sharePct = totalPoints > 0 ? Math.round((gPts / totalPoints) * 100) : 0;

      var circ = 2 * Math.PI * group.ringRadius;
      if (ringEl) {
        ringEl.style.strokeDasharray = circ.toFixed(2);
        ringEl.style.strokeDashoffset = (circ * (1 - ratio)).toFixed(2);
      }

      document.getElementById('step-p' + id).textContent = group.ringLabel + ' · ' + sharePct + '% of score';
      document.getElementById('chip-count-p' + id).textContent = groupDone[id] + '/' + groupTotals[id];
      document.getElementById('mfill-p' + id).style.width = wStr;

      if (gPts > 0) {
        seg.style.display = ''; sSeg.style.display = '';
        gridCols.push(gPts + 'fr');
        bar.style.width = wStr; sBar.style.width = wStr;
        var tip = group.name + ' (' + ePts + '/' + gPts + ' pts · ' + sharePct + '% of total)';
        seg.title = tip; sSeg.title = tip;
      } else {
        seg.style.display = 'none'; sSeg.style.display = 'none';
        bar.style.width = '0%'; sBar.style.width = '0%';
      }
    });

    var colsVal = gridCols.length ? gridCols.join(' ') : '1fr';
    track.style.gridTemplateColumns = colsVal;
    document.getElementById('sticky-progressbar').style.gridTemplateColumns = colsVal;

    document.dispatchEvent(new CustomEvent('pcc:metricsUpdated', {
      detail: {
        totalPoints: totalPoints, earnedPoints: earnedPoints, pct: pct,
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
        'Filtered to ' + (match ? match.name + ' (' + match.ringLabel + ')' : '');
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
    var totalPts = 0;
    ITEMS.forEach(function (it) { totalPts += getItemPoints(it); });
    var lift = totalPts > 0 ? ((getItemPoints(item) / totalPts) * 100).toFixed(1) : '0.0';
    document.getElementById('drawer-impact').textContent =
      isDone ? 'Completed · +' + lift + '% earned' : '+' + lift + '% to your Impact Score';

    var btn = document.getElementById('btn-drawer-complete');
    btn.classList.toggle('is-done', isDone);
    replaceIcon(document.getElementById('drawer-complete-ico'), isDone ? 'undo' : 'check');
    document.getElementById('drawer-complete-lbl').textContent = isDone ? 'Mark Incomplete' : 'Mark Complete';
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
        openLightbox(sec.screenshot, sec.screenshotAlt || sec.title, sec.caption || sec.title);
      });
      fig.appendChild(shotBtn);

      if (sec.caption) {
        var cap = document.createElement('figcaption');
        cap.className = 'guide-shot-cap';
        cap.textContent = sec.caption;
        fig.appendChild(cap);
      }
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
        var wLead = document.createElement('strong');
        wLead.textContent = 'Why this matters: ';
        wTxt.appendChild(wLead);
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
        tLead.textContent = 'Pro tip: ';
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
    var dot = document.createElement('span');
    dot.className = 'priority-dot ' + group.dotClass;
    eyebrow.appendChild(dot);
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

    document.getElementById('btn-theme').addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      persistState();
    });

    var heroEl = document.getElementById('hero-card');
    var stickyBar = document.getElementById('sticky-score-bar');
    function syncStickyBar() {
      if (!heroEl || !stickyBar) return;
      var show = heroEl.getBoundingClientRect().bottom < 16;
      stickyBar.classList.toggle('visible', show);
      stickyBar.setAttribute('aria-hidden', String(!show));
    }
    if ('IntersectionObserver' in window && heroEl) {
      new IntersectionObserver(syncStickyBar, { threshold: [0, 0.05] }).observe(heroEl);
    }
    window.addEventListener('scroll', syncStickyBar, { passive: true });
    syncStickyBar();

    window.addEventListener('storage', function (ev) {
      if (ev.key === STORAGE_KEY && ev.newValue) {
        try {
          var parsed = JSON.parse(ev.newValue);
          if (parsed && parsed.checked) {
            state.checked = parsed.checked;
            if (parsed.theme === 'dark' || parsed.theme === 'light') {
              state.theme = parsed.theme;
              applyTheme();
            }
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
  applyTheme();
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
