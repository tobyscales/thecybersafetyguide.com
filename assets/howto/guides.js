/* Lazy-loaded illustrated How-To walkthrough guides for checklist items */
window.__PCC_GUIDES__ = Object.assign(window.__PCC_GUIDES__ || {}, {
  "lockdown-email": {
    "why": "Almost every site lets you reset a password by email. Someone who gets into your inbox can use that to get into everything else, and you may not notice for a while.",
    "providers": [
      {
        "id": "google",
        "label": "Gmail",
        "sections": [
          {
            "title": "Check who’s signed in",
            "subtitle": "",
            "linkLabel": "Open Google Security Checkup",
            "url": "https://myaccount.google.com/security-checkup",
            "screenshot": "assets/howto/email-google-security-checkup.webp",
            "screenshotAlt": "Illustration: Google Security Checkup showing Your devices Sign out button, Recent security activity, and Sign-in and recovery checks",
            "caption": "myaccount.google.com/security-checkup",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Open Your devices and look through the list. If there’s a phone or computer you don’t recognize, or one you no longer own, click Sign out."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Under Recent security activity, look for sign-ins or password changes you didn’t make. If you find one, click “No, it wasn’t me” and Google will help you secure the account."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "",
                "text": "Make sure 2-Step Verification is on, and that the recovery phone and email are yours."
              }
            ]
          },
          {
            "title": "Look for hidden forwarding",
            "subtitle": "Someone who got in once may have set Gmail to keep sending them copies.",
            "linkLabel": "Open Gmail Forwarding",
            "url": "https://mail.google.com/mail/u/0/#settings/fwdandpop",
            "extraLinks": [
              {
                "label": "Open Gmail Filters",
                "url": "https://mail.google.com/mail/u/0/#settings/filters"
              }
            ],
            "screenshot": "assets/howto/email-gmail-forwarding.webp",
            "screenshotAlt": "Illustration: Gmail Forwarding and POP/IMAP settings highlighting Disable forwarding, Filters and Blocked Addresses tab, and suspicious forwarding addresses",
            "caption": "Gmail settings → Forwarding and POP/IMAP",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Make sure Disable forwarding is selected, unless you set up forwarding yourself."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Open the Filters and Blocked Addresses tab. Delete any filter you didn’t create, especially one that forwards or deletes mail."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "",
                "text": "If you see an address you don’t know in the forwarding menu, remove it and change your password."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple",
        "sections": [
          {
            "title": "Check your Apple devices",
            "subtitle": "",
            "linkLabel": "Open Apple Devices",
            "url": "https://account.apple.com/account/manage/section/devices",
            "screenshot": "assets/howto/email-apple-devices.webp",
            "screenshotAlt": "Illustration: Apple Account Devices screen showing Remove from account button, Sign-In and Security sidebar, and iPhone/Mac Recovery Contacts path",
            "caption": "account.apple.com",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Open Devices. If something on the list isn’t yours, select it and choose Remove from account."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Open Sign-In and Security and check that your email address and trusted phone numbers are right."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "On your iPhone or Mac, go to Settings → your name → Sign-In & Security → Recovery Contacts. You should recognize everyone there."
              }
            ]
          }
        ]
      },
      {
        "id": "microsoft",
        "label": "Outlook",
        "sections": [
          {
            "title": "Check recent sign-ins",
            "subtitle": "",
            "linkLabel": "Open Microsoft Recent Activity",
            "url": "https://account.live.com/Activity",
            "screenshot": "assets/howto/email-microsoft-activity.webp",
            "screenshotAlt": "Illustration: Microsoft Recent activity screen highlighting This wasn’t me button, Secure your account banner, and routine sign-in rows",
            "caption": "account.live.com/Activity",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Look at Unusual activity first. If a sign-in wasn’t you, click “This wasn’t me.”"
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Then follow Secure your account to change your password and sign out everywhere."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "",
                "text": "Scroll through the rest of the last 30 days. The places and devices should all look familiar."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If your email address came from your internet provider (Comcast, Spectrum, AT&T), check whether it supports MFA. If it doesn’t, move your bank and phone accounts to an address that does."
  },
  "carrier-sim-lock": {
    "why": "It can take one convincing phone call. A thief pretends to be you, your carrier moves your number to their phone, and your bank’s text codes start going to them. With a lock on, the number shouldn’t move until you turn the lock off.",
    "providers": [
      {
        "id": "verizon",
        "label": "Verizon",
        "sections": [
          {
            "title": "Lock your Verizon number",
            "subtitle": "Number Lock stops transfers to another carrier. SIM Protection stops swaps to another phone. You want both.",
            "linkLabel": "Open Verizon Number Lock",
            "url": "https://www.verizon.com/digital/nsa/secure/ui/acct/privacy/numberlock",
            "extraLinks": [
              {
                "label": "SIM Protection",
                "url": "https://www.verizon.com/digital/nsa/secure/ui/acct/privacy/simprotection"
              },
              {
                "label": "Security Settings",
                "url": "https://www.verizon.com/digital/nsa/secure/ui/acct/profile/security/"
              }
            ],
            "screenshot": "assets/howto/sim-verizon.webp",
            "screenshotAlt": "Illustration: My Verizon Number Lock screen showing Edit button, per-line On/Off toggles, Save changes, and SIM Protection sidebar item",
            "caption": "verizon.com/digital/nsa/secure/ui/acct/privacy/numberlock",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "After you sign in, click Edit and switch every line to On."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Click Save changes and enter the code Verizon sends you. While you’re there, open Account PIN in the left menu and change it if it’s easy to guess."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Open SIM Protection, just below Number Lock, and turn that on too."
              }
            ]
          }
        ]
      },
      {
        "id": "att",
        "label": "AT&T",
        "sections": [
          {
            "title": "Lock your AT&T account",
            "subtitle": "The lock is only in the app, and it has to be on a phone that’s part of your account.",
            "linkLabel": "Open AT&T Sign-in & Passcode",
            "url": "https://www.att.com/acctmgmt/profile/signininfo",
            "extraLinks": [
              {
                "label": "Wireless Account Lock Guide",
                "url": "https://www.att.com/support/article/wireless/000102016/"
              }
            ],
            "screenshot": "assets/howto/sim-att.webp",
            "screenshotAlt": "Illustration: AT&T app Wireless account lock screen with a Swipe to lock slider, next to the extra security passcode setting on att.com",
            "caption": "AT&T app, and att.com/acctmgmt/profile/signininfo",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "In the AT&T app, tap the person icon, scroll to Wireless account lock, and swipe to lock."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "On att.com, open Sign-in info and choose Manage extra security. Set a passcode of 4 to 8 digits that isn’t a birthday or an address."
              }
            ]
          }
        ]
      },
      {
        "id": "tmobile",
        "label": "T-Mobile",
        "sections": [
          {
            "title": "Lock your T-Mobile number",
            "subtitle": "",
            "linkLabel": "Open T-Mobile SIM Swap Lock",
            "url": "https://www.t-mobile.com/my-account/settings/security/fraud-block/sim-swap",
            "extraLinks": [
              {
                "label": "Line Add-ons",
                "url": "https://www.t-mobile.com/account/profile/line_selector"
              },
              {
                "label": "Fraud Protection Guide",
                "url": "https://www.t-mobile.com/support/plans-features/help-with-t-mobile-account-fraud"
              }
            ],
            "screenshot": "assets/howto/sim-tmobile.webp",
            "screenshotAlt": "Illustration: T-Mobile SIM protection page with the switch for all lines, Save changes, and a note about Port Out Protection",
            "caption": "t-mobile.com/my-account/settings/security/fraud-block/sim-swap",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Turn on “Toggle SIM protection for all lines in this account.”"
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Click Save changes and enter the code T-Mobile sends you."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Port Out Protection is a separate setting. In the T-Life app, open the Manage tab → See Plans → Manage add-ons, check Port Out Protection, then tap Continue and Agree & Submit. You have to do this for each line."
              }
            ]
          }
        ]
      },
      {
        "id": "googlefi",
        "label": "Google Fi and others",
        "sections": [
          {
            "title": "Lock your Google Fi number",
            "subtitle": "",
            "linkLabel": "Open Google Fi Number Lock",
            "url": "https://fi.google.com/account#settings/privacy",
            "screenshot": "assets/howto/sim-googlefi.webp",
            "screenshotAlt": "Illustration: Google Fi Wireless web dashboard showing left member sidebar, Phone settings › Privacy & security, Sign in to manage Number lock link, and toggle",
            "caption": "fi.google.com/account#settings/privacy",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "",
                "text": "Go to Phone settings → Privacy & security and click “Sign in to manage Number lock.” On a group plan, pick the person first."
              },
              {
                "badge": "2",
                "tone": "green",
                "lead": "",
                "text": "Sign in again, then turn Number lock on."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "This is only on the website, not in the Fi app. If you’re with another carrier or outside the US, ask them for a number lock or a port-out PIN."
              }
            ]
          }
        ]
      }
    ],
    "tip": "You’ll need to turn the lock off when you upgrade your phone or switch carriers. Keep your carrier PIN in your password manager so it’s easy to find."
  },
  "enable-mfa": {
    "why": "A stolen password isn’t much use if the site also asks for a code from your phone. Passkeys are better still, because they only work on the real site.",
    "providers": [
      {
        "id": "google",
        "label": "Google",
        "sections": [
          {
            "title": "Set up an authenticator app",
            "subtitle": "",
            "linkLabel": "Open Google 2-Step Verification",
            "url": "https://myaccount.google.com/signinoptions/twosv",
            "screenshot": "assets/howto/mfa-google-2sv.webp",
            "screenshotAlt": "Illustration: Google 2-Step Verification page with Set up authenticator, Get backup codes, and the text message option marked",
            "caption": "myaccount.google.com/signinoptions/twosv",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Click Set up authenticator and scan the QR code with an app such as Google Authenticator, 1Password, or Bitwarden."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Click Get backup codes and save all 10 somewhere safe. They’ll get you in if you lose your phone."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "",
                "text": "Once the app works, use it instead of text messages. Texted codes are easier to steal."
              }
            ]
          },
          {
            "title": "Add a passkey",
            "subtitle": "A passkey lets you sign in with your face, fingerprint, or screen lock.",
            "linkLabel": "Open Google Passkeys",
            "url": "https://myaccount.google.com/signinoptions/passkeys",
            "screenshot": "assets/howto/mfa-google-passkeys.webp",
            "screenshotAlt": "Illustration: Google passkeys page with Create a passkey, a physical security key, and Skip password when possible marked",
            "caption": "myaccount.google.com/signinoptions/passkeys",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Click Create a passkey and save it to your phone, your computer, or your password manager."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "If you’d rather use a physical key like a YubiKey, add two and keep the spare at home."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Leave “Skip password when possible” on so Google asks for the passkey first."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple",
        "sections": [
          {
            "title": "Check your Apple account",
            "subtitle": "",
            "linkLabel": "Open Apple Sign-In & Security",
            "url": "https://account.apple.com/account/manage/section/security",
            "extraLinks": [
              {
                "label": "Apple 2FA Guide",
                "url": "https://support.apple.com/en-us/102660"
              },
              {
                "label": "Apple Passkeys Guide",
                "url": "https://support.apple.com/en-us/102195"
              }
            ],
            "screenshot": "assets/howto/mfa-apple.webp",
            "screenshotAlt": "Illustration: Apple Sign-In & Security settings showing Two-Factor Authentication On, Security Keys, and iCloud Keychain Passkeys",
            "caption": "Settings → your name → Sign-In & Security",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → your name → Sign-In & Security. Two-Factor Authentication should be on. Add a second trusted phone number in case you lose the first."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "You can also require a physical security key here. It’s optional, and most people can skip it."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Go to iCloud → Passwords & Keychain and turn on syncing, so your passkeys work on all your Apple devices."
              }
            ]
          }
        ]
      },
      {
        "id": "microsoft",
        "label": "Microsoft",
        "sections": [
          {
            "title": "Turn on two-step verification",
            "subtitle": "",
            "linkLabel": "Open Microsoft Advanced Security",
            "url": "https://account.live.com/proofs/manage/additional",
            "screenshot": "assets/howto/mfa-microsoft.webp",
            "screenshotAlt": "Illustration: Microsoft security options with Two-step verification on, Add a new way to sign in, and the recovery code marked",
            "caption": "account.microsoft.com/security → Advanced security options",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Open Advanced security options and turn on Two-step verification."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Click “Add a new way to sign in” and pick your face, fingerprint, PIN, a security key, or an app."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "Save the 25-character recovery code in your password manager before you close the page."
              }
            ]
          }
        ]
      },
      {
        "id": "directory",
        "label": "Other sites",
        "sections": [
          {
            "title": "Look up your other accounts",
            "subtitle": "",
            "linkLabel": "Open 2FA Directory (US)",
            "url": "https://2fa.directory/us/",
            "extraLinks": [
              {
                "label": "Passkey Directory",
                "url": "https://passkeys.2fa.directory/"
              }
            ],
            "screenshot": "assets/howto/real-mfa-2fa-directory.webp",
            "screenshotAlt": "2FA Directory search results for Dropbox with the search box and the Docs link marked",
            "caption": "2fa.directory: a search for Dropbox. A check mark means that method is supported.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Search for your bank, your broker, and anywhere else you’d hate to lose."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Click the Docs icon for that site’s own instructions. “Software” means an authenticator app and “Hardware” means a security key."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "If you have a choice, pick a passkey or security key first, then an app. Use text messages if that’s all they offer. The Passkey Directory link above lists sites that take passkeys."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If a site gives you backup codes, save them in your password manager. You’ll want them if you ever lose your phone."
  },
  "credit-freeze": {
    "why": "Your Social Security number may already have leaked in someone else’s data breach. With a freeze on, new lenders can’t see your credit report, and most won’t open an account without it.",
    "providers": [
      {
        "id": "us-freezes",
        "label": "US freezes",
        "sections": [
          {
            "title": "Equifax",
            "subtitle": "You need to freeze all three. Each one is free.",
            "linkLabel": "Open myEquifax Freeze",
            "url": "https://my.equifax.com/membercenter/#/freeze",
            "extraLinks": [
              {
                "label": "Equifax Freeze Info",
                "url": "https://www.equifax.com/personal/credit-report-services/credit-freeze/"
              }
            ],
            "screenshot": "assets/howto/credit-equifax.webp",
            "screenshotAlt": "Illustration: myEquifax freeze page with the Place a Freeze button and the status showing Frozen",
            "caption": "equifax.com",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Create a free myEquifax account or sign in, then click Place a Freeze."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "When you apply for a loan or a card later, come back here to lift the freeze for a few days. It turns back on by itself."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Save this login in your password manager, since you’ll need it again."
              }
            ]
          },
          {
            "title": "Experian",
            "subtitle": "",
            "linkLabel": "Open Experian Freeze Portal",
            "url": "https://usa.experian.com/mfe/regulatory/security-freeze",
            "extraLinks": [
              {
                "label": "Experian Freeze Info",
                "url": "https://www.experian.com/help/credit-freeze/"
              }
            ],
            "screenshot": "assets/howto/credit-experian.webp",
            "screenshotAlt": "Illustration: Experian page with the free Security Freeze switched on and the paid CreditLock offer marked No thanks",
            "caption": "usa.experian.com/mfe/regulatory/security-freeze",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Sign in and turn on the free Security Freeze."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "",
                "text": "Experian will offer you CreditLock, which costs money. Click “No thanks.”"
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "",
                "text": "Look for the message that says your credit file is frozen."
              }
            ]
          },
          {
            "title": "TransUnion",
            "subtitle": "",
            "linkLabel": "Open TransUnion Freeze Portal",
            "url": "https://service.transunion.com/",
            "extraLinks": [
              {
                "label": "TransUnion Freeze Info",
                "url": "https://www.transunion.com/credit-freeze"
              }
            ],
            "screenshot": "assets/howto/credit-transunion.webp",
            "screenshotAlt": "Illustration: TransUnion Service Center with the free Add Freeze button and a reminder to skip paid monitoring offers",
            "caption": "service.transunion.com",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Sign in to the TransUnion Service Center and click Add Freeze."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "",
                "text": "Skip any offers for paid credit monitoring."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "That’s the last one. Check that all three now say frozen."
              }
            ]
          }
        ]
      },
      {
        "id": "reports",
        "label": "Reports and kids",
        "sections": [
          {
            "title": "Get your free reports",
            "subtitle": "",
            "linkLabel": "Request Free Credit Reports",
            "url": "https://www.annualcreditreport.com/requestReport/landingPage.action",
            "extraLinks": [
              {
                "label": "Child Credit Report Guide",
                "url": "https://www.annualcreditreport.com/requestingReportsInSpecialSituations.action"
              }
            ],
            "screenshot": "assets/howto/credit-annualreport.webp",
            "screenshotAlt": "Illustration: AnnualCreditReport.com with the button to request your reports, what to look for in each one, and the link for children",
            "caption": "annualcreditreport.com/requestReport/landingPage.action",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Request your reports from all three bureaus. You can do this every week for free."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Look for accounts you didn’t open, lenders you never contacted, and addresses where you didn’t live."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "If you have kids, freeze their credit too. The Child Credit Report Guide explains how."
              }
            ]
          }
        ]
      },
      {
        "id": "intl",
        "label": "UK and Canada",
        "sections": [
          {
            "title": "Outside the US",
            "subtitle": "",
            "linkLabel": "Open UK: CIFAS",
            "url": "https://www.cifas.org.uk/pr",
            "extraLinks": [
              {
                "label": "Canada: Equifax",
                "url": "https://www.equifax.ca/personal/"
              }
            ],
            "screenshot": "assets/howto/real-credit-intl.webp",
            "screenshotAlt": "Cifas page titled I want to apply for protective registration",
            "caption": "cifas.org.uk: apply for Protective Registration (UK).",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "",
                "text": "In the UK, Cifas Protective Registration costs £30 for two years. It tells lenders to check more carefully before they open an account in your name."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "In Canada, ask both Equifax and TransUnion for a fraud alert. In Quebec you can get a full freeze."
              }
            ]
          }
        ]
      }
    ],
    "tip": "A freeze doesn’t change your credit score or affect the cards you already have. If you apply for a loan later, you can lift it for a few days."
  },
  "password-manager": {
    "why": "When a small store gets hacked, thieves take the passwords they find and try them at banks. If every site has its own password, the trouble stays at that one store. Your browser can save passwords too, but it’s built mainly for websites. A separate app also has room for your app logins, Wi-Fi passwords, and recovery codes. You can unlock it on an iPhone, an Android phone, a Mac, or a Windows PC, whichever browser you use.",
    "providers": [
      {
        "id": "bitwarden",
        "label": "Bitwarden",
        "sections": [
          {
            "title": "Set up Bitwarden",
            "subtitle": "The free plan covers everything here.",
            "linkLabel": "Open Bitwarden Vault",
            "url": "https://vault.bitwarden.com/",
            "extraLinks": [
              {
                "label": "Download Bitwarden Apps",
                "url": "https://bitwarden.com/download/"
              },
              {
                "label": "Password Generator",
                "url": "https://bitwarden.com/password-generator/"
              }
            ],
            "screenshot": "assets/howto/pw-bitwarden.webp",
            "screenshotAlt": "Illustration: Bitwarden with a master password made of four words, the password generator, and a note holding made-up security answers",
            "caption": "bitwarden.com",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Make a master password out of four or five random words, like copper-lantern-fjord-velvet (but not that one). Don’t use it anywhere else, and turn on two-step login."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Install the browser extension and the phone app. When you join a site or change a password, let Bitwarden create it."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "If a site wants your first pet’s name, make something up and save it in the notes for that login."
              }
            ]
          }
        ]
      },
      {
        "id": "1password",
        "label": "1Password",
        "sections": [
          {
            "title": "Set up 1Password",
            "subtitle": "1Password is a paid app with a family plan.",
            "linkLabel": "Download 1Password Apps",
            "url": "https://1password.com/downloads",
            "extraLinks": [
              {
                "label": "1Password Web Vault",
                "url": "https://my.1password.com/"
              }
            ],
            "screenshot": "assets/howto/pw-1password.webp",
            "screenshotAlt": "Illustration: 1Password with the apps installed, the Emergency Kit download, and a list of logins to move first",
            "caption": "1password.com",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Install it on your computer, in your browser, and on your phone, then turn on autofill."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Print the Emergency Kit and keep it somewhere safe. It has the Secret Key you need to sign in on a new device, and 1Password can’t look that up for you."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Move your most important logins first: email, phone carrier, bank, cloud storage, and social media."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Don’t try to change every password today. Start with email, your phone carrier, your bank, and cloud storage, then fix the rest as you log in to them."
  },
  "auto-updates": {
    "why": "When a fix comes out, attackers can study it to learn what was broken, then go after people who haven’t installed it. Letting your devices update themselves takes care of that.",
    "providers": [
      {
        "id": "apple",
        "label": "iPhone and Mac",
        "sections": [
          {
            "title": "Update your iPhone and Mac",
            "subtitle": "",
            "linkLabel": "Update iPhone / iPad",
            "url": "https://support.apple.com/en-us/118575",
            "extraLinks": [
              {
                "label": "Update Mac",
                "url": "https://support.apple.com/en-us/108382"
              }
            ],
            "screenshot": "assets/howto/upd-apple.webp",
            "screenshotAlt": "Illustration: iPhone Automatic Updates screen with Automatically Install on for iPhone updates and for System Files, plus App Store app updates on",
            "caption": "Settings / System Settings → General → Software Update → Automatic Updates",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → General → Software Update → Automatic Updates and turn on Automatically Install under iPhone Updates."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn it on under System Files as well."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "For your apps, go to Settings → Apps → App Store and turn on App Updates."
              }
            ]
          }
        ]
      },
      {
        "id": "windows",
        "label": "Windows",
        "sections": [
          {
            "title": "Update Windows",
            "subtitle": "",
            "linkLabel": "Windows Update Guide",
            "url": "https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/install-windows-updates",
            "screenshot": "assets/howto/upd-windows.webp",
            "screenshotAlt": "Illustration: Windows Update with Check for updates, the setting to get updates early switched on, and real-time protection on",
            "caption": "Windows Settings → Windows Update",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Open Settings → Windows Update and click Check for updates. Install what it finds and restart."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn on “Get the latest updates as soon as they’re available.”"
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "In Windows Security → Virus & threat protection, check that real-time protection is on."
              }
            ]
          }
        ]
      },
      {
        "id": "android",
        "label": "Android",
        "sections": [
          {
            "title": "Update your Android phone",
            "subtitle": "The wording varies a little by phone maker.",
            "linkLabel": "Update Android Guide",
            "url": "https://support.google.com/android/answer/7680439",
            "screenshot": "assets/howto/upd-android.webp",
            "screenshotAlt": "Illustration: Android Software updates screen with the security update and Google Play system update, plus Play Store auto-update",
            "caption": "Settings → System → Software updates",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → System → Software updates and install anything that’s waiting."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Google sends some security fixes separately. Look under Settings → About phone → Android version → Google Play system update."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "For your apps, open the Play Store, tap your profile, then Settings → Network preferences → Auto-update apps."
              }
            ]
          }
        ]
      },
      {
        "id": "chrome",
        "label": "Browsers",
        "sections": [
          {
            "title": "Update your browser",
            "subtitle": "",
            "linkLabel": "Update Chrome Guide",
            "url": "https://support.google.com/chrome/answer/95414",
            "screenshot": "assets/howto/upd-chrome.webp",
            "screenshotAlt": "Illustration: Chrome About page highlighting Relaunch button and top-right Update indicator",
            "caption": "chrome://settings/help",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "In Chrome, go to chrome://settings/help. If you see Relaunch, click it."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "If an Update button shows up in the corner of Chrome, Edge, or Firefox, restart the browser that day."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Your tabs will come back when it reopens."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If a phone or computer is too old to get updates, don’t use it for banking or email."
  },
  "encrypted-backups": {
    "why": "Laptops get stolen, drives die, and ransomware locks files. If there’s a recent copy somewhere else, you can get your photos and documents back.",
    "providers": [
      {
        "id": "apple",
        "label": "Apple",
        "sections": [
          {
            "title": "Back up your iPhone",
            "subtitle": "",
            "linkLabel": "iCloud Backup Guide",
            "url": "https://support.apple.com/en-us/108366",
            "screenshot": "assets/howto/bkp-icloud.webp",
            "screenshotAlt": "Illustration: iPhone iCloud Backup with Back Up This iPhone on, Back Up Now, and Advanced Data Protection marked",
            "caption": "iPhone Settings → [Your Name] → iCloud → iCloud Backup",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Turn on Back Up This iPhone. It runs while your phone is locked, charging, and on Wi-Fi."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "If you want backups that even Apple can’t read, turn on Advanced Data Protection. Save the recovery key first, because Apple can’t get you back in without it."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Tap Back Up Now once to be sure it works."
              }
            ]
          },
          {
            "title": "Back up your Mac",
            "subtitle": "",
            "linkLabel": "Time Machine Guide",
            "url": "https://support.apple.com/en-us/104984",
            "screenshot": "assets/howto/bkp-timemachine.webp",
            "screenshotAlt": "Illustration: Time Machine settings with Add Backup Disk, Encrypt Backup on, and a reminder to unplug the drive",
            "caption": "macOS System Settings → General → Time Machine",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Plug in an external drive and click Add Backup Disk."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn on Encrypt Backup and save the password in your password manager."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "",
                "text": "Unplug the drive when the backup is done, so ransomware can’t reach it."
              }
            ]
          }
        ]
      },
      {
        "id": "windows",
        "label": "Windows",
        "sections": [
          {
            "title": "Back up your PC",
            "subtitle": "A free Microsoft account holds 5 GB. You can pay for more.",
            "linkLabel": "Windows Backup Guide",
            "url": "https://support.microsoft.com/en-us/windows/back-up-and-restore-with-windows-backup-87a81f8a-78fa-456e-b521-ac0560e32338",
            "screenshot": "assets/howto/bkp-windows.webp",
            "screenshotAlt": "Illustration: Windows Backup with folders and settings switched on, and a reminder to keep a copy on a USB drive",
            "caption": "Start Menu → Windows Backup",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Turn on backup for Desktop, Documents, and Pictures. They’ll copy to OneDrive."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Turn it on for apps and settings too, which makes setting up a new PC much quicker."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "Every so often, copy the files you care about most to an encrypted USB drive and put it away."
              }
            ]
          }
        ]
      },
      {
        "id": "android",
        "label": "Android",
        "sections": [
          {
            "title": "Back up your Android phone",
            "subtitle": "",
            "linkLabel": "Android Backup Guide",
            "url": "https://support.google.com/android/answer/2819582",
            "screenshot": "assets/howto/bkp-android.webp",
            "screenshotAlt": "Illustration: Android Backup screen with Device data and Photos & videos switched on, and a Back up now button",
            "caption": "Android Settings → Google → All services → Backup",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → Google → All services → Backup and turn on Device data. That covers apps, texts, call history, and settings."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Turn on Photos & videos on the same screen. You get 15 GB free."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "",
                "text": "Tap Back up now. Set a screen lock first if you don’t have one, because Google uses it to encrypt part of the backup."
              }
            ]
          }
        ]
      },
      {
        "id": "backblaze",
        "label": "Backblaze",
        "sections": [
          {
            "title": "Back up your whole computer",
            "subtitle": "Backblaze is a paid service that keeps a copy of your files online.",
            "linkLabel": "Open Backblaze Personal",
            "url": "https://www.backblaze.com/cloud-backup/personal",
            "screenshot": "assets/howto/bkp-backblaze.webp",
            "screenshotAlt": "Illustration: Backblaze with the backup finished and the Private Encryption Key setting marked",
            "caption": "backblaze.com/cloud-backup/personal",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Install it and leave your computer on until the first backup finishes. That can take days."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "If you want to be the only one who can open the backup, set a Private Encryption Key under Settings → Security. Save it, because Backblaze can’t reset it."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Counting your computer and an external drive, that gives you three copies, with one of them away from home."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Once a year, open a file from your backup to make sure it works."
  },
  "bank-alerts": {
    "why": "With alerts on, you can catch a bad charge the same day instead of when the statement comes. Credit cards are safer than debit online because the money doesn’t come straight out of your checking account.",
    "providers": [
      {
        "id": "chase",
        "label": "Chase",
        "sections": [
          {
            "title": "Set up Chase alerts",
            "subtitle": "",
            "linkLabel": "Open Chase Choose Alerts",
            "url": "https://secure.chase.com/web/auth/dashboard#/dashboard/profileSettings/alerts/chooseAlerts",
            "extraLinks": [
              {
                "label": "Chase Alerts Info",
                "url": "https://www.chase.com/personal/mobile-online-banking/login-alerts"
              }
            ],
            "screenshot": "assets/howto/bank-chase.webp",
            "screenshotAlt": "Illustration: Chase alert settings with a $1 transaction alert, transfer and purchase alerts, and security alerts switched on",
            "caption": "Chase app / web → Profile & Settings → Alerts",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Set the single-transaction alert to $1. Thieves sometimes test a card with a tiny charge first."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn on alerts for wires, Zelle, ACH transfers, and purchases made online or by phone."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Turn on security alerts so you hear about new sign-ins and changes to your contact info."
              }
            ]
          }
        ]
      },
      {
        "id": "amex",
        "label": "Amex and others",
        "sections": [
          {
            "title": "Do the same at your other banks",
            "subtitle": "This one shows Amex. Most banks have similar settings.",
            "linkLabel": "Open Amex Account Alerts",
            "url": "https://global.americanexpress.com/account-management/alerts",
            "screenshot": "assets/howto/bank-amex.webp",
            "screenshotAlt": "Illustration: Amex account alerts switched on, bank bookmarks in the browser, and a reminder to use PayPal, Google Pay, or Apple Pay at checkout",
            "caption": "Amex → Account Services → Alerts & Communications (repeat for every bank/card)",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Turn on alerts for purchases, foreign transactions, and new sign-ins."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Bookmark each bank’s website, and only go there from the bookmark."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "When you shop online, look for a PayPal, Google Pay, or Apple Pay button at checkout. Google Pay uses the cards saved in your Google Wallet. That way you aren’t saving your card at every store. Use a credit card instead of a debit card, and turn on two-step verification for the account that holds your cards."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If a charge looks wrong, call the number on the back of your card. Don’t use a number from a text or email."
  },
  "disk-encryption-findmy": {
    "why": "Your phone and laptop are probably signed in to everything. Encryption and a good passcode keep a thief from reading what’s on them.",
    "providers": [
      {
        "id": "apple",
        "label": "Mac and iPhone",
        "sections": [
          {
            "title": "Encrypt your Mac",
            "subtitle": "",
            "linkLabel": "macOS FileVault Guide",
            "url": "https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac",
            "extraLinks": [
              {
                "label": "Open iCloud Find Devices",
                "url": "https://www.icloud.com/find"
              },
              {
                "label": "Apple Find My Guide",
                "url": "https://support.apple.com/en-us/102648"
              }
            ],
            "screenshot": "assets/howto/dev-apple-filevault.webp",
            "screenshotAlt": "Illustration: Mac settings with FileVault turned on, the recovery key, and Find My Mac on",
            "caption": "macOS System Settings → Privacy & Security → FileVault",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to System Settings → Privacy & Security → FileVault and turn it on."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Save the recovery key in your password manager. If you lose both it and your password, your files are gone."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Go to your Apple Account → iCloud → Find My Mac and turn it on."
              }
            ]
          },
          {
            "title": "Lock your iPhone",
            "subtitle": "",
            "linkLabel": "iPhone Passcode Guide",
            "url": "https://support.apple.com/en-us/119586",
            "screenshot": "assets/howto/dev-iphone-lock.webp",
            "screenshotAlt": "Illustration: iPhone passcode settings with a 6-digit passcode, Stolen Device Protection on, and Auto-Lock at 2 minutes",
            "caption": "iPhone Settings → Face ID & Passcode + Display & Brightness",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Face ID & Passcode → Change Passcode → Passcode Options and pick 6 digits or more."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn on Stolen Device Protection. Away from home, it makes a thief wait an hour before changing important Apple account settings, even if they know your passcode."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Under Display & Brightness, set Auto-Lock to 1 or 2 minutes. Check that Find My iPhone is on too."
              }
            ]
          }
        ]
      },
      {
        "id": "windows",
        "label": "Windows",
        "sections": [
          {
            "title": "Encrypt your Windows PC",
            "subtitle": "",
            "linkLabel": "Open BitLocker Recovery Keys",
            "url": "https://account.microsoft.com/devices/recoverykey",
            "extraLinks": [
              {
                "label": "Microsoft Find My Device",
                "url": "https://account.microsoft.com/devices/find-my-device"
              },
              {
                "label": "Windows BitLocker Guide",
                "url": "https://support.microsoft.com/en-us/windows/security/encryption/device-encryption-in-windows"
              },
              {
                "label": "Windows Hello Guide",
                "url": "https://support.microsoft.com/en-us/windows/security/configure-windows-hello"
              }
            ],
            "screenshot": "assets/howto/dev-windows-bitlocker.webp",
            "screenshotAlt": "Illustration: Windows device encryption switched on, with the recovery key and sign-in options marked",
            "caption": "Windows Settings → Privacy & security → Device encryption",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → Privacy & security → Device encryption and turn it on. If you have Windows Pro, look for BitLocker in the Control Panel."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Save the 48-digit recovery key in your password manager as well as in your Microsoft account."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Set up a fingerprint, face, or PIN sign-in, have the screen lock after 5 minutes, and turn on Find my device."
              }
            ]
          }
        ]
      },
      {
        "id": "android",
        "label": "Android",
        "sections": [
          {
            "title": "Lock your Android phone",
            "subtitle": "",
            "linkLabel": "Open Google Find Hub",
            "url": "https://www.google.com/android/find/",
            "extraLinks": [
              {
                "label": "Android Screen Lock Guide",
                "url": "https://support.google.com/android/answer/9079129"
              }
            ],
            "screenshot": "assets/howto/dev-android-find.webp",
            "screenshotAlt": "Illustration: Google Find Hub with Play sound, Mark as lost, and Factory reset, plus Android theft protection settings",
            "caption": "google.com/android/find",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → Security & privacy → Device unlock. Set a PIN of 6 digits or more, add your fingerprint, and have the screen lock after a minute or two."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Visit google.com/android/find and check that your phone shows up. If you ever lose it, this is where you make it ring, mark it as lost, or erase it."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "Go to Settings → Google → All services → Theft protection and turn on Theft Detection Lock and Offline Device Lock."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Keep your recovery keys in your password manager, not on a note in your laptop bag."
  },
  "phishing-deepfake-defense": {
    "why": "None of the other steps help if someone talks you into reading out a code or sending money. Scammers know that, so they try to make you hurry.",
    "providers": [
      {
        "id": "spot",
        "label": "Spot a scam",
        "sections": [
          {
            "title": "What to look for",
            "subtitle": "",
            "linkLabel": "Open CISA Phishing Tips",
            "url": "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Microsoft, Google, Amazon, and the IRS won’t call you out of the blue about an account problem or taxes. Treat any incoming call from a bank or government agency as unverified too, even if Caller ID looks right."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "If someone calls claiming to be an authority or your bank, note down their name, thank them, and hang up. Call the organization back using the number on the back of your card or on their official website. Type the address yourself rather than clicking a search ad."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "Be suspicious of any text or email that says you have to act now, like a suspended account or an unpaid toll. Don’t use the link or phone number in the message, and check the web address before opening a QR code."
              },
              {
                "badge": "4",
                "tone": "green",
                "lead": "",
                "text": "Don’t reply to spam texts, even to say STOP. Mark scam emails as spam."
              },
              {
                "badge": "5",
                "tone": "blue",
                "lead": "",
                "text": "Pick a family safe word in person, and talk through these rules with your parents or older relatives. If someone calls in a panic asking for money, ask for the word."
              }
            ]
          }
        ]
      },
      {
        "id": "scan",
        "label": "Check a link",
        "sections": [
          {
            "title": "Check a link before you open it",
            "subtitle": "",
            "linkLabel": "Open VirusTotal URL Scanner",
            "url": "https://www.virustotal.com/gui/home/url",
            "screenshot": "assets/howto/real-phish-virustotal.webp",
            "screenshotAlt": "VirusTotal home page with the URL tab open and the address box marked",
            "caption": "virustotal.com: paste a copied link here to check it safely.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Right-click the link, or press and hold it on a phone, and copy the address. Paste it into the URL tab."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "",
                "text": "If even one or two scanners call it phishing, delete the message. A clean result doesn’t prove the link is safe."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "Don’t paste password-reset links or upload private documents. VirusTotal shares what people submit."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Your bank, your carrier, and the IRS won’t ask you to read back a login code, move money to a “safe” account, or pay with gift cards. Anyone who does is a scammer."
  },
  "browser-protection": {
    "why": "Scammers buy search ads that look like your bank or a free download. If you never see the ad, you can’t click it by mistake.",
    "providers": [
      {
        "id": "chrome",
        "label": "Chrome",
        "sections": [
          {
            "title": "Install uBlock Origin Lite",
            "subtitle": "",
            "linkLabel": "Install uBlock Origin Lite",
            "url": "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh",
            "screenshot": "assets/howto/real-brw-ublock-chrome.webp",
            "screenshotAlt": "Chrome Web Store page for uBlock Origin Lite with the Add to Chrome button marked",
            "caption": "Chrome Web Store: uBlock Origin Lite.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Click Add to Chrome."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Click its icon in the toolbar and move the slider to Optimal."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "While you’re at it, open chrome://extensions and remove anything you don’t recognize."
              }
            ]
          },
          {
            "title": "Turn on Enhanced protection",
            "subtitle": "To do this, Chrome sends the sites you visit to Google. If you’d rather not share that, leave it on Standard.",
            "linkLabel": "Chrome Safe Browsing Guide",
            "url": "https://support.google.com/chrome/answer/9890866",
            "screenshot": "assets/howto/brw-chrome-safebrowsing.webp",
            "screenshotAlt": "Illustration: Chrome security settings with Enhanced protection selected and Always use secure connections on",
            "caption": "chrome://settings/security",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Open chrome://settings/security and pick Enhanced protection."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn on Always use secure connections. If Chrome ever warns you about a site’s certificate, go back."
              }
            ]
          }
        ]
      },
      {
        "id": "firefox",
        "label": "Firefox",
        "sections": [
          {
            "title": "Install uBlock Origin",
            "subtitle": "",
            "linkLabel": "Install uBlock Origin (Firefox)",
            "url": "https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/",
            "screenshot": "assets/howto/brw-ublock-firefox.webp",
            "screenshotAlt": "Illustration: Firefox Add-ons page for uBlock Origin highlighting Add to Firefox and Allow in Private Windows",
            "caption": "addons.mozilla.org",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Click Add to Firefox. The developer should be Raymond Hill."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "When Firefox asks, let it run in private windows too."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Open about:addons and remove anything you don’t use."
              }
            ]
          },
          {
            "title": "Turn on Firefox’s stricter settings",
            "subtitle": "",
            "linkLabel": "Firefox Tracking Protection Guide",
            "url": "https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop",
            "screenshot": "assets/howto/brw-firefox-etp.webp",
            "screenshotAlt": "Illustration: Firefox Privacy & Security showing Strict Enhanced Tracking Protection, Deceptive Content check, and HTTPS-Only Mode",
            "caption": "about:preferences#privacy",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → Privacy & Security and pick Strict. If a site stops working, click the shield next to its address to turn this off for that site."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Leave “Block dangerous and deceptive content” checked."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Scroll down and turn on HTTPS-Only Mode in all windows."
              }
            ]
          }
        ]
      },
      {
        "id": "edge",
        "label": "Microsoft Edge",
        "sections": [
          {
            "title": "Install uBlock Origin Lite",
            "subtitle": "Edge is dropping support for the full uBlock Origin, so use this version.",
            "linkLabel": "Install uBlock Origin Lite (Edge)",
            "url": "https://microsoftedge.microsoft.com/addons/detail/ublock-origin-lite/cimighlppcgcoapaliogpjjdehbnofhn",
            "screenshot": "assets/howto/real-brw-ublock-edge.webp",
            "screenshotAlt": "Microsoft Edge Add-ons page for uBlock Origin Lite with the Get button marked",
            "caption": "Microsoft Edge Add-ons: uBlock Origin Lite. Get is gray here because we opened the page in a different browser. In Edge you can click it.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Click Get, then Add extension. The developer should be Raymond Hill (gorhill)."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Click its icon in the toolbar and move the slider to Optimal."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "To use it in InPrivate windows, open edge://extensions, click Details, and turn on Allow in InPrivate."
              }
            ]
          },
          {
            "title": "Turn on Edge’s stricter settings",
            "subtitle": "",
            "linkLabel": "Edge Tracking Prevention Guide",
            "url": "https://support.microsoft.com/en-us/edge/learn-about-tracking-prevention-in-microsoft-edge",
            "extraLinks": [
              {
                "label": "Edge SmartScreen Guide",
                "url": "https://support.microsoft.com/en-us/edge/how-can-smartscreen-help-protect-me-in-microsoft-edge"
              }
            ],
            "screenshot": "assets/howto/brw-edge-privacy.webp",
            "screenshotAlt": "Illustration: Edge privacy settings with Strict tracking prevention selected and Protect from harmful sites and downloads on",
            "caption": "edge://settings/privacy",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to edge://settings/privacy and set tracking prevention to Strict."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Under Security, keep “Protect from harmful sites and downloads” on."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Turn on the setting that automatically switches to secure (HTTPS) connections."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If a full-screen warning says your computer is infected, it’s fake. Quit the browser (Cmd+Q on a Mac, Alt+F4 on Windows) and don’t call the number."
  },
  "prune-apps-oauth": {
    "why": "When you click “Sign in with Google” or “Sign in with Microsoft,” some apps also ask to see your email or files. They keep that access until you take it away.",
    "providers": [
      {
        "id": "oauth",
        "label": "Google and Microsoft",
        "sections": [
          {
            "title": "Disconnect old apps from Google",
            "subtitle": "",
            "linkLabel": "Open Google App Connections",
            "url": "https://myaccount.google.com/connections",
            "extraLinks": [
              {
                "label": "Filter: Account Data Access",
                "url": "https://myaccount.google.com/connections?filters=3,4"
              }
            ],
            "screenshot": "assets/howto/oauth-google.webp",
            "screenshotAlt": "Illustration: Google page listing connected apps, with Delete all connections marked on an old app",
            "caption": "myaccount.google.com/connections",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Click any app you don’t use or don’t recognize, then choose Delete all connections."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Start with the ones under “Access to Google Account data.” Those may be able to see your mail, contacts, or files."
              }
            ]
          },
          {
            "title": "Disconnect old apps from Microsoft",
            "subtitle": "",
            "linkLabel": "Open Microsoft App Access",
            "url": "https://account.live.com/consent/Manage",
            "screenshot": "assets/howto/oauth-microsoft.webp",
            "screenshotAlt": "Illustration: Microsoft page listing connected apps, with Remove these permissions marked",
            "caption": "account.live.com/consent/Manage",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Click Edit next to an app you don’t use and choose Remove these permissions."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Set a reminder to look at both lists once a year."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple",
        "sections": [
          {
            "title": "Limit what iPhone apps can see",
            "subtitle": "",
            "linkLabel": "Apple Privacy Controls",
            "url": "https://support.apple.com/en-us/102515",
            "extraLinks": [
              {
                "label": "Apple AirDrop Guide",
                "url": "https://support.apple.com/en-us/119857"
              }
            ],
            "screenshot": "assets/howto/priv-apple.webp",
            "screenshotAlt": "Illustration: iPhone Privacy settings showing Location While Using, AirDrop Contacts Only, and Tracking Off",
            "caption": "Settings → Privacy & Security, and General → AirDrop",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Privacy & Security → Location Services. Change apps from Always to While Using unless you have a reason not to. Shopping and social apps don’t need Precise Location."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Go to General → AirDrop and pick Contacts Only."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Under Privacy & Security → Tracking, turn off Allow Apps to Request to Track. Then delete the apps you haven’t opened in months."
              }
            ]
          }
        ]
      },
      {
        "id": "android",
        "label": "Android",
        "sections": [
          {
            "title": "Limit what Android apps can see",
            "subtitle": "",
            "linkLabel": "Android Location Guide",
            "url": "https://support.google.com/android/answer/3467281",
            "screenshot": "assets/howto/priv-android.webp",
            "screenshotAlt": "Illustration: Android location settings with Allow only while using app selected, plus Permission manager and Install unknown apps",
            "caption": "Settings → Location, and Permission manager",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Go to Settings → Location → App location permissions. Move anything under “Allowed all the time” to “Allow only while using the app.”"
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Open Permission manager and see which apps can use your camera, microphone, texts, and contacts."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Keep “Install unknown apps” off, and delete apps you don’t use."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Budgeting apps can hold on to access to your bank too. Look for a “connected apps” page on your bank’s website."
  },
  "social-media-privacy": {
    "why": "Scammers read profiles before they call or write. Your birthday, your hometown, and your kids’ names all help them sound like someone you know.",
    "providers": [
      {
        "id": "hub",
        "label": "Other apps",
        "sections": [
          {
            "title": "Check your other apps",
            "subtitle": "",
            "linkLabel": "Open Privacy Settings Hub",
            "url": "https://www.staysafeonline.org/articles/manage-your-privacy-settings",
            "screenshot": "assets/howto/real-soc-hub.webp",
            "screenshotAlt": "National Cybersecurity Alliance page with links to social media privacy settings; the first Facebook link is marked",
            "caption": "staysafeonline.org: privacy links for phones, social media, and shopping apps.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "This page links to the privacy settings for Google, Microsoft, Facebook, Instagram, TikTok, Snapchat, LinkedIn, WhatsApp, Amazon, and Venmo, and says what to change in each."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Hide your birthday, phone number, and address, and close accounts you don’t use."
              }
            ]
          }
        ]
      },
      {
        "id": "facebook",
        "label": "Facebook",
        "sections": [
          {
            "title": "Run Facebook’s Privacy Checkup",
            "subtitle": "",
            "linkLabel": "Open Facebook Privacy Checkup",
            "url": "https://www.facebook.com/privacy/checkup/",
            "screenshot": "assets/howto/soc-facebook.webp",
            "screenshotAlt": "Illustration: Facebook Privacy Checkup with the sections for who sees your posts, how people find you, and connected apps marked",
            "caption": "facebook.com/privacy/checkup/",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Set your email, phone, and birthday to Only me, and your posts to Friends. Click Limit Past Posts to cover the old ones."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Stop search engines from linking to your profile, and limit who can look you up by phone or email."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Remove old apps and games you signed in to with Facebook."
              }
            ]
          }
        ]
      },
      {
        "id": "linkedin",
        "label": "LinkedIn",
        "sections": [
          {
            "title": "Change your LinkedIn settings",
            "subtitle": "",
            "linkLabel": "Open LinkedIn Email Visibility",
            "url": "https://www.linkedin.com/mypreferences/d/settings/email-address-visibility",
            "extraLinks": [
              {
                "label": "Connections Visibility",
                "url": "https://www.linkedin.com/mypreferences/d/settings/connections-visibility"
              },
              {
                "label": "GenAI Data Opt-Out",
                "url": "https://www.linkedin.com/mypreferences/d/settings/data-for-ai-improvement"
              }
            ],
            "screenshot": "assets/howto/soc-linkedin.webp",
            "screenshotAlt": "Illustration: LinkedIn settings with your email address and connections hidden, and the AI training setting marked",
            "caption": "linkedin.com/mypreferences/d/settings/email-address-visibility",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Set who can see your email address to Only visible to me."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Set your connections list to Only you. Scammers use it to work out who your coworkers are."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Under Data privacy, turn off anything you don’t want, including the use of your data to train AI."
              }
            ]
          }
        ]
      },
      {
        "id": "instagram",
        "label": "Instagram",
        "sections": [
          {
            "title": "Make Instagram private",
            "subtitle": "",
            "linkLabel": "Open Instagram Account Privacy",
            "url": "https://www.instagram.com/accounts/who_can_see_your_content/",
            "extraLinks": [
              {
                "label": "Accounts Center 2FA",
                "url": "https://accountscenter.instagram.com/password_and_security/"
              }
            ],
            "screenshot": "assets/howto/soc-instagram.webp",
            "screenshotAlt": "Illustration: Instagram settings with Private account and Manually approve tags on, and two-factor authentication using an app",
            "caption": "instagram.com/accounts/who_can_see_your_content/",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Turn on Private account. New people will have to ask before they can see your posts."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Turn on Manually approve tags, so strangers can’t tag you in scam posts."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Go to Accounts Center → Password and security → Two-factor authentication and pick an authentication app."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Venmo payments are public unless you change that. In Venmo, go to Settings → Privacy, choose Private, and change past transactions too."
  },
  "breach-check": {
    "why": "Thieves use software to try leaked passwords at banks, airlines, and stores. If you find out yours leaked, you can change it before it gets used.",
    "providers": [
      {
        "id": "hibp",
        "label": "Have I Been Pwned",
        "sections": [
          {
            "title": "Look up your email address",
            "subtitle": "",
            "linkLabel": "Open Have I Been Pwned",
            "url": "https://haveibeenpwned.com/",
            "extraLinks": [
              {
                "label": "Sign Up for Notify Me",
                "url": "https://haveibeenpwned.com/NotifyMe"
              }
            ],
            "screenshot": "assets/howto/real-breach-hibp.webp",
            "screenshotAlt": "Have I Been Pwned home page with the email search box and Notify Me link marked",
            "caption": "haveibeenpwned.com: free breach lookup and alerts.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Type in an email address you use and click Check. Do this for each one you have."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "Click Notify Me to get an email if your address turns up in a later breach."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "",
                "text": "If a site on the list had your password, change it there and anywhere else you used it."
              }
            ]
          }
        ]
      },
      {
        "id": "google",
        "label": "Google",
        "sections": [
          {
            "title": "Check passwords saved in Google",
            "subtitle": "",
            "linkLabel": "Open Google Password Checkup",
            "url": "https://passwords.google.com/checkup/start",
            "screenshot": "assets/howto/breach-google.webp",
            "screenshotAlt": "Illustration: Google Password Checkup listing compromised, reused, and weak passwords",
            "caption": "passwords.google.com/checkup/start",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Fix anything marked compromised first. Click Change password."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Next, do the reused ones, starting with banks and email."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "",
                "text": "Then replace the weak ones, and let your password manager make up the new ones."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple",
        "sections": [
          {
            "title": "Check passwords saved on your iPhone",
            "subtitle": "",
            "linkLabel": "Apple Passwords Guide",
            "url": "https://support.apple.com/guide/iphone/automatically-fill-in-strong-passwords-iphf9219d8c9/ios",
            "screenshot": "assets/howto/breach-apple.webp",
            "screenshotAlt": "Illustration: Apple Passwords app with a data leak warning, Change Password on Website, and Detect Compromised Passwords on",
            "caption": "Passwords app → Security",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "",
                "text": "Open the Passwords app and go to Security. If something is marked as a data leak, tap Change Password on Website."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Then work through the reused passwords."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "",
                "text": "Leave Detect Compromised Passwords on so it keeps checking."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Your password manager can check everything you’ve saved. Look for Watchtower in 1Password or Reports in Bitwarden. Some Bitwarden reports need a paid plan."
  },
  "harden-home-wifi": {
    "why": "Everything in your house goes online through the router, and it’s easy to set one up and never look at it again.",
    "providers": [
      {
        "id": "router",
        "label": "Router",
        "sections": [
          {
            "title": "Change your router’s settings",
            "subtitle": "Use the app that came with it, or the web address printed on the router.",
            "linkLabel": "Open CISA Home Network Security",
            "url": "https://www.cisa.gov/news-events/news/home-network-security",
            "screenshot": "assets/howto/wifi-router.webp",
            "screenshotAlt": "Illustration: router settings with WPA3 and automatic updates on, a guest network on, and remote management, WPS, and UPnP off",
            "caption": "Your router’s app or web page",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Change the admin password and the Wi-Fi password. Pick WPA3 if you see it, and turn on automatic updates."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "",
                "text": "Set up a guest network for visitors, TVs, cameras, and smart plugs."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "",
                "text": "Turn off remote management, WPS, and UPnP. Some games need UPnP, so turn it back on if something stops working."
              }
            ]
          }
        ]
      },
      {
        "id": "public-dns",
        "label": "Quad9 or Cloudflare",
        "sections": [
          {
            "title": "Use a DNS that blocks bad sites",
            "subtitle": "Pick one and enter it in your router’s internet settings.",
            "linkLabel": "Open Quad9 DNS Addresses",
            "url": "https://quad9.net/service/service-addresses-and-features/",
            "extraLinks": [
              {
                "label": "Quad9 Setup Docs",
                "url": "https://docs.quad9.net/"
              },
              {
                "label": "Cloudflare Malware Block",
                "url": "https://one.one.one.one/family/"
              }
            ],
            "screenshot": "assets/howto/wifi-dns-public.webp",
            "screenshotAlt": "Illustration: router DNS settings with the Quad9 addresses 9.9.9.9 and 149.112.112.112, and the Cloudflare addresses 1.1.1.2 and 1.0.0.2",
            "caption": "Your router’s internet (WAN) settings",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Quad9:",
                "text": "Set the primary DNS to 9.9.9.9 and the secondary to 149.112.112.112."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Cloudflare:",
                "text": "Use 1.1.1.2 and 1.0.0.2. To block adult sites too, use 1.1.1.3 and 1.0.0.3."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "Save it, then open a few websites to make sure everything still works."
              }
            ]
          }
        ]
      },
      {
        "id": "nextdns",
        "label": "NextDNS",
        "sections": [
          {
            "title": "Use NextDNS",
            "subtitle": "This takes more setup, but you choose what gets blocked. It’s free up to 300,000 lookups a month.",
            "linkLabel": "Open NextDNS Dashboard",
            "url": "https://my.nextdns.io/",
            "screenshot": "assets/howto/wifi-nextdns.webp",
            "screenshotAlt": "Illustration: NextDNS Security tab with three protections on, plus the blocklists and Setup tab marked",
            "caption": "my.nextdns.io",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "In the Security tab, turn on Threat Intelligence Feeds, Google Safe Browsing, and Newly Registered Domains."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "In the Privacy tab, add a blocklist such as OISD or NextDNS Ads & Trackers."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "The Setup tab shows how to add it to your router and your phone. On your phone, it works away from home too."
              }
            ]
          }
        ]
      },
      {
        "id": "adguard-dns",
        "label": "AdGuard DNS",
        "sections": [
          {
            "title": "Use AdGuard DNS",
            "subtitle": "This blocks ads as well as scam sites.",
            "linkLabel": "Open AdGuard Public DNS",
            "url": "https://adguard-dns.io/en/public-dns.html",
            "extraLinks": [
              {
                "label": "AdGuard Private DNS Dashboard",
                "url": "https://adguard-dns.io/en/dashboard/"
              }
            ],
            "screenshot": "assets/howto/real-wifi-adguard-dns.webp",
            "screenshotAlt": "AdGuard public DNS page with manual setup open and the Routers section marked",
            "caption": "adguard-dns.io: open Routers for AdGuard’s own setup steps.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "",
                "text": "Open Routers on this page and follow the steps. The addresses are 94.140.14.14 and 94.140.15.15."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "",
                "text": "To block adult sites too, use 94.140.14.15 and 94.140.15.16 instead."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "",
                "text": "If you want to see what’s being blocked or make exceptions, create an account on the Private DNS Dashboard. The free plan covers 300,000 lookups a month."
              },
              {
                "badge": "4",
                "tone": "blue",
                "lead": "",
                "text": "If your router or phone supports encrypted DNS, use https://dns.adguard-dns.com/dns-query (DoH) or tls://dns.adguard-dns.com (DoT)."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If your router is too old to get updates, replace it with one that updates itself."
  }
});
