/* Lazy-loaded illustrated How-To walkthrough guides for checklist items */
window.__PCC_GUIDES__ = Object.assign(window.__PCC_GUIDES__ || {}, {
  "lockdown-email": {
    "why": "Your primary inbox is the master reset switch for banking, cloud storage, mobile carriers, and social accounts. Lock it down first so an attacker cannot quietly reset passwords behind your back.",
    "providers": [
      {
        "id": "google",
        "label": "Gmail / Google",
        "sections": [
          {
            "title": "1. Audit Devices, Activity & Recovery",
            "subtitle": "Kick out unfamiliar sessions and verify your recovery phone & email.",
            "linkLabel": "Open Google Security Checkup",
            "url": "https://myaccount.google.com/security-checkup",
            "screenshot": "assets/howto/email-google-security-checkup.webp",
            "screenshotAlt": "Annotated Google Security Checkup showing Your devices Sign out button, Recent security activity, and Sign-in and recovery checks",
            "caption": "myaccount.google.com/security-checkup — audit devices, 28-day activity, and recovery details.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Review Your devices:",
                "text": "Expand Your devices and check every signed-in phone, laptop, and location. Click Sign out immediately on any device you no longer own or do not recognize."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Scan Recent security activity:",
                "text": "Check the last 28 days of logins, password edits, and added security keys. Click No, it wasn’t me on anything unfamiliar to trigger Google’s emergency lockdown."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Verify Sign-in & recovery:",
                "text": "Confirm 2-Step Verification is On (prefer passkeys or an authenticator app over SMS) and verify that your Recovery phone and Recovery email belong only to you."
              }
            ]
          },
          {
            "title": "2. Inspect Hidden Forwarding & Filters",
            "subtitle": "Make sure nobody secretly forwards your password-reset emails to another inbox.",
            "linkLabel": "Open Gmail Forwarding",
            "url": "https://mail.google.com/mail/u/0/#settings/fwdandpop",
            "extraLinks": [
              {
                "label": "Open Gmail Filters",
                "url": "https://mail.google.com/mail/u/0/#settings/filters"
              }
            ],
            "screenshot": "assets/howto/email-gmail-forwarding.webp",
            "screenshotAlt": "Annotated Gmail Forwarding and POP/IMAP settings highlighting Disable forwarding, Filters and Blocked Addresses tab, and suspicious forwarding addresses",
            "caption": "Gmail Settings → Forwarding and POP/IMAP & Filters and Blocked Addresses.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Confirm Disable forwarding is selected:",
                "text": "Under Forwarding, verify Disable forwarding is active unless you intentionally forward mail to an address you control."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Audit Filters and Blocked Addresses:",
                "text": "Click the Filters and Blocked Addresses tab to the left and delete any filter you didn’t create—especially rules set to “Skip the Inbox,” “Delete it,” or “Forward it to.”"
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "Remove unknown forwarding addresses:",
                "text": "If you see any unrecognized address in the “Forward a copy of incoming mail to” dropdown, delete it and change your Google password right away."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple / iCloud",
        "sections": [
          {
            "title": "Audit Trusted Devices & Account Recovery",
            "subtitle": "Remove unknown hardware and confirm Two-Factor Authentication & Recovery Contacts.",
            "linkLabel": "Open Apple Devices",
            "url": "https://account.apple.com/account/manage/section/devices",
            "screenshot": "assets/howto/email-apple-devices.webp",
            "screenshotAlt": "Annotated Apple Account Devices screen showing Remove from account button, Sign-In and Security sidebar, and iPhone/Mac Recovery Contacts path",
            "caption": "account.apple.com — review every device tied to your Apple Account & iCloud Mail.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Remove unrecognized devices:",
                "text": "Open Devices in the left sidebar, click any unfamiliar or retired hardware, and select Remove from account to cut off iCloud and Find My access immediately."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Check Sign-In and Security:",
                "text": "Select Sign-In and Security to confirm your primary email, trusted phone numbers, and Two-Factor Authentication status."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Verify Recovery Contacts on iPhone/Mac:",
                "text": "On a trusted Apple device, open Settings → [Your Name] → Sign-In & Security → Recovery Contacts and make sure only people you trust are listed."
              }
            ]
          }
        ]
      },
      {
        "id": "microsoft",
        "label": "Microsoft / Outlook",
        "sections": [
          {
            "title": "Review 30-Day Sign-In Activity & Lock Down",
            "subtitle": "Flag unauthorized sign-ins and force a sign-out across every session.",
            "linkLabel": "Open Microsoft Recent Activity",
            "url": "https://account.live.com/Activity",
            "screenshot": "assets/howto/email-microsoft-activity.webp",
            "screenshotAlt": "Annotated Microsoft Recent activity screen highlighting This wasn’t me button, Secure your account banner, and routine sign-in rows",
            "caption": "account.live.com/Activity — review Unusual activity and 30-day sign-in logs.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Flag Unusual activity immediately:",
                "text": "Expand any unfamiliar sign-in under Unusual activity (check IP, country, and browser) and click This wasn’t me."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Click Secure your account:",
                "text": "Follow the Secure your account prompt to rotate your password, verify MFA methods, and trigger Sign out everywhere."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Spot-check standard Recent activity:",
                "text": "Scroll the routine Recent activity log from the past 30 days to confirm every successful sign-in matches your own devices and travel."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Still relying on a legacy ISP email (Comcast, Spectrum, AT&T, or older webmail without app-based MFA or passkeys)? Start moving banking, mobile carrier, and tax logins to a modern provider with strong MFA."
  },
  "carrier-sim-lock": {
    "why": "In a SIM-swap attack, criminals trick your mobile carrier into moving your phone number to their SIM card so they can intercept SMS bank codes and password resets. A free Number Lock shuts this down.",
    "providers": [
      {
        "id": "verizon",
        "label": "Verizon",
        "sections": [
          {
            "title": "Enable Verizon Number Lock & SIM Protection",
            "subtitle": "Sign in directly to Verizon’s Number Lock screen and lock every mobile line.",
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
            "screenshotAlt": "Authentic My Verizon Number Lock screen showing Edit button, per-line On/Off toggles, Save changes, and SIM Protection sidebar item",
            "caption": "verizon.com/digital/nsa/secure/ui/acct/privacy/numberlock — Account › Account settings › Security settings.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click Edit and toggle every line to On:",
                "text": "After signing in, you land on Number Lock. Click Edit (if shown) and switch each mobile line to On so no Number Transfer PIN can be generated."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Click Save changes & complete MFA:",
                "text": "Confirm the one-time verification prompt to lock your lines, and also check Account PIN in the left menu to ensure it isn’t guessable."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Also enable SIM Protection:",
                "text": "Click SIM Protection right below Number Lock in the left sidebar (or use the SIM Protection button above) to block unauthorized SIM swaps."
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
            "title": "Lock Account in myAT&T App + Set Extra Security Passcode",
            "subtitle": "AT&T requires the myAT&T mobile app for Wireless Account Lock; manage your Passcode online.",
            "linkLabel": "Open AT&T Sign-in & Passcode",
            "url": "https://www.att.com/acctmgmt/profile/signininfo",
            "extraLinks": [
              {
                "label": "Wireless Account Lock Guide",
                "url": "https://www.att.com/support/article/wireless/KM1488734/"
              }
            ],
            "screenshot": "assets/howto/sim-att.webp",
            "screenshotAlt": "Split view showing myAT&T mobile app Wireless Account Lock Swipe to lock slider alongside att.com Profile Extra Security Passcode settings",
            "caption": "myAT&T app (Services → Mobile Security → Wireless Account Lock) + att.com/acctmgmt/profile/signininfo.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Swipe to lock inside the myAT&T app:",
                "text": "Open the myAT&T app on your phone → Services → Mobile Security → Wireless Account Lock, then drag the blue “Swipe to lock” slider until status reads “Account locked.”"
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Set an Extra Security Passcode online:",
                "text": "Use the button above to open Profile → Sign-in info & Passcode → Manage extra security and set a unique 4–8 digit PIN."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Why the app is required:",
                "text": "AT&T restricts toggling Wireless Account Lock to an authenticated mobile device on the account for extra security."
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
            "title": "Enable SIM Protection & Port Out Protection",
            "subtitle": "Jump directly to T-Mobile SIM swap prevention, then add Port Out Protection.",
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
            "screenshotAlt": "Authentic T-Mobile Magenta web portal showing Privacy & notifications › SIM protection master toggle for all lines and Save changes button",
            "caption": "t-mobile.com/my-account/settings/security/fraud-block/sim-swap — SIM protection & Port Out Protection.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Toggle SIM protection for all lines On:",
                "text": "You land directly on T-Mobile’s SIM swap security page — flip the master switch “Toggle SIM protection for all lines in this account” to On."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Click Save changes:",
                "text": "Confirm the magenta Save changes button and complete the one-time verification code prompt."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Add Port Out Protection in T-Life app:",
                "text": "Open the T-Life app → Account → See Plans → Manage add-ons → check Port Out Protection for each line → Continue → Agree & Submit."
              }
            ]
          }
        ]
      },
      {
        "id": "googlefi",
        "label": "Google Fi & Intl",
        "sections": [
          {
            "title": "Enable Google Fi Number Lock (Web Dashboard Only)",
            "subtitle": "Jump straight to Privacy & security on fi.google.com and lock each member’s line.",
            "linkLabel": "Open Google Fi Number Lock",
            "url": "https://fi.google.com/account#settings/privacy",
            "screenshot": "assets/howto/sim-googlefi.webp",
            "screenshotAlt": "Authentic Google Fi Wireless web dashboard showing left member sidebar, Phone settings › Privacy & security, Sign in to manage Number lock link, and toggle",
            "caption": "fi.google.com/account#settings/privacy — Phone settings › Privacy & security.",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "Click “Sign in to manage Number lock”:",
                "text": "On a Group Plan, select each member in the left sidebar, scroll to Phone settings › Privacy & security, and click “Sign in to manage Number lock.”"
              },
              {
                "badge": "2",
                "tone": "green",
                "lead": "Switch Number lock toggle ON:",
                "text": "After re-authenticating your Google Account, flip the Number lock toggle to On."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Web-only & international note:",
                "text": "Google Fi Number lock is only available on the web (not in the Fi mobile app). Outside the US, ask your carrier for a Port-Out PIN / PAC lock."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Store your carrier Account PIN in your password manager right alongside your carrier login so you can temporarily unlock your line in seconds when upgrading phones."
  },
  "enable-mfa": {
    "why": "Multi-factor authentication stops over 99% of automated password attacks. Passkeys and hardware keys go one step further—they are cryptographically bound to the real website, so even a perfect phishing page cannot steal them.",
    "providers": [
      {
        "id": "google",
        "label": "Google",
        "sections": [
          {
            "title": "1. Enable Authenticator App & Save Backup Codes",
            "subtitle": "Upgrade off SMS to an offline authenticator app and store recovery codes.",
            "linkLabel": "Open Google 2-Step Verification",
            "url": "https://myaccount.google.com/signinoptions/twosv",
            "screenshot": "assets/howto/mfa-google-2sv.webp",
            "screenshotAlt": "Annotated Google 2-Step Verification showing Authenticator app setup, Backup codes download, and SMS deprecation",
            "caption": "myaccount.google.com/signinoptions/twosv — configure app codes and save offline backup codes.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Set up an Authenticator app:",
                "text": "Click Authenticator → Set up authenticator and scan the QR code using Google Authenticator, 1Password, or Bitwarden."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Download 10 Backup codes:",
                "text": "Click Backup codes and save them inside your password manager or a locked safe so losing your phone never locks you out."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "Demote SMS as primary:",
                "text": "Once passkeys or an authenticator app are working, avoid relying on SMS text messages as your default second factor."
              }
            ]
          },
          {
            "title": "2. Create a Phishing-Resistant Passkey",
            "subtitle": "Sign in with Face ID, Touch ID, Windows Hello, or a hardware security key.",
            "linkLabel": "Open Google Passkeys",
            "url": "https://myaccount.google.com/signinoptions/passkeys",
            "screenshot": "assets/howto/mfa-google-passkeys.webp",
            "screenshotAlt": "Annotated Google Passkeys page showing Create a passkey button and Hardware Security Key option",
            "caption": "myaccount.google.com/signinoptions/passkeys — create synced passkeys or register hardware keys.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click + Create a passkey:",
                "text": "Save a passkey to iCloud Keychain, Google Password Manager, 1Password, or Bitwarden so it syncs across your trusted devices."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Optional gold standard — Security Keys:",
                "text": "If you use a YubiKey or Titan Key, register two keys (one for daily use, one kept safely at home as backup)."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Keep Skip password when possible ON:",
                "text": "Lets your passkey replace vulnerable passwords wherever supported."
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
            "title": "Verify Apple 2FA, Passkeys & Optional Security Keys",
            "subtitle": "Protect your Apple Account and sync passkeys across iPhone, iPad, and Mac.",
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
            "screenshotAlt": "Annotated Apple Sign-In & Security settings showing Two-Factor Authentication On, Security Keys, and iCloud Keychain Passkeys",
            "caption": "iPhone / Mac Settings → [Your Name] → Sign-In & Security.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Confirm Two-Factor Authentication is On:",
                "text": "Open Settings → [Your Name] → Sign-In & Security and verify Two-Factor Authentication is enabled with a backup trusted phone number."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Optional — Hardware Security Keys:",
                "text": "High-risk users can tap Security Keys to require physical FIDO2 keys instead of 6-digit codes on new devices."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Turn ON Passwords & Keychain sync:",
                "text": "Under iCloud → Passwords & Keychain, ensure Sync this iPhone/Mac is ON so passkeys work seamlessly across all Apple devices."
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
            "title": "Turn On Microsoft Two-Step Verification & Passkeys",
            "subtitle": "Add a passkey or authenticator app and save your 25-character recovery code.",
            "linkLabel": "Open Microsoft Advanced Security",
            "url": "https://account.live.com/proofs/manage/additional",
            "screenshot": "assets/howto/mfa-microsoft.webp",
            "screenshotAlt": "Annotated Microsoft Advanced security options highlighting Two-step verification ON, Add method, and Recovery code",
            "caption": "account.microsoft.com/security → Advanced security options.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Enable Two-step verification:",
                "text": "Open Advanced security options and switch Two-step verification to ON."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Click + Add a new way to sign in:",
                "text": "Add Face, fingerprint, PIN, or security key (Passkey) or Use an app (TOTP)."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Generate & save your Recovery code:",
                "text": "Save the 25-character recovery code in your password manager before closing the page."
              }
            ]
          }
        ]
      },
      {
        "id": "directory",
        "label": "Other Sites",
        "sections": [
          {
            "title": "Audit MFA Support Across Banks, Cloud & Social Accounts",
            "subtitle": "Use 2FA Directory to see which of your accounts support passkeys or authenticator apps.",
            "linkLabel": "Open 2FA Directory (US)",
            "url": "https://2fa.directory/us/",
            "extraLinks": [
              {
                "label": "Passkey Directory",
                "url": "https://passkeys.2fa.directory/"
              }
            ],
            "screenshot": "assets/howto/mfa-2fa-directory.webp",
            "screenshotAlt": "Annotated 2FA Directory search showing Passkey, TOTP app, and SMS support columns with direct setup doc links",
            "caption": "2fa.directory — look up direct MFA setup instructions for any service.",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "Search your highest-value accounts:",
                "text": "Check banking, brokerages, retirement accounts, cloud storage, tax portals, and social media."
              },
              {
                "badge": "2",
                "tone": "green",
                "lead": "Click Docs ↗ for direct setup guides:",
                "text": "Pick Passkey or App (TOTP) wherever green checkmarks appear."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Follow the MFA strength order:",
                "text": "1) Passkey / Hardware Key → 2) Authenticator App → 3) SMS (only when no stronger option exists)."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Whenever a site displays one-time backup recovery codes during MFA setup, immediately paste them into the Notes field for that login inside your password manager."
  },
  "credit-freeze": {
    "why": "With nearly every American’s Social Security number exposed in past corporate data breaches, a free credit freeze at all three bureaus is the single strongest lock against fraudulent loans and credit cards.",
    "providers": [
      {
        "id": "us-freezes",
        "label": "US Freezes (All 3)",
        "sections": [
          {
            "title": "1. Freeze Equifax (Free)",
            "subtitle": "First of the three required US credit bureaus.",
            "linkLabel": "Open myEquifax Freeze",
            "url": "https://my.equifax.com/membercenter/#/freeze",
            "extraLinks": [
              {
                "label": "Equifax Freeze Info",
                "url": "https://www.equifax.com/personal/credit-report-services/credit-freeze/"
              }
            ],
            "screenshot": "assets/howto/credit-equifax.webp",
            "screenshotAlt": "Annotated myEquifax Security Freeze dashboard showing Place a Freeze button and FROZEN status",
            "caption": "equifax.com — create a free myEquifax account and place a Security Freeze.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click Place a Freeze:",
                "text": "Create or sign into your free myEquifax account and select Place a Freeze until the status reads FROZEN."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Know how to thaw later:",
                "text": "When applying for credit, you can schedule a temporary 1–3 day thaw online in under 2 minutes with automatic re-freeze."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Save your login in your vault:",
                "text": "Store your myEquifax credentials in your password manager, then repeat at Experian and TransUnion below."
              }
            ]
          },
          {
            "title": "2. Freeze Experian (Free — Skip Paid Upsells)",
            "subtitle": "Use the free federal Security Freeze, not the paid CreditLock plan.",
            "linkLabel": "Open Experian Freeze Portal",
            "url": "https://usa.experian.com/mfe/regulatory/security-freeze",
            "extraLinks": [
              {
                "label": "Experian Freeze Info",
                "url": "https://www.experian.com/help/credit-freeze/"
              }
            ],
            "screenshot": "assets/howto/credit-experian.webp",
            "screenshotAlt": "Annotated Experian Security Freeze Center distinguishing Free Security Freeze toggle from paid CreditLock upsell",
            "caption": "usa.experian.com/mfe/regulatory/security-freeze — choose the free Security Freeze.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Toggle Free Security Freeze ON:",
                "text": "Sign into the Experian Freeze Center and activate the free Security Freeze."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "Ignore paid CreditLock prompts:",
                "text": "Experian aggressively promotes paid CreditLock subscriptions — click “No thanks” and stick to the free freeze."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Confirm Frozen banner:",
                "text": "Verify the page explicitly displays “Your Experian credit file is frozen.”"
              }
            ]
          },
          {
            "title": "3. Freeze TransUnion (Free)",
            "subtitle": "Third and final bureau to lock down your US credit files completely.",
            "linkLabel": "Open TransUnion Freeze Portal",
            "url": "https://service.transunion.com/",
            "extraLinks": [
              {
                "label": "TransUnion Freeze Info",
                "url": "https://www.transunion.com/credit-freeze"
              }
            ],
            "screenshot": "assets/howto/credit-transunion.webp",
            "screenshotAlt": "Annotated TransUnion Service Center showing free Add Freeze button and skipping TrueIdentity upsell",
            "caption": "service.transunion.com — sign in to the free TransUnion Service Center Credit Freeze.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click Add Freeze:",
                "text": "Sign into the free TransUnion Service Center and click Add Freeze."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "Skip TrueIdentity upsells:",
                "text": "Decline paid monitoring offers and navigate straight to the free Credit Freeze tab."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "All 3 bureaus locked:",
                "text": "Confirm Equifax, Experian, and TransUnion are all frozen—freezes never hurt your credit score."
              }
            ]
          }
        ]
      },
      {
        "id": "reports",
        "label": "Free Reports & Kids",
        "sections": [
          {
            "title": "Pull Baseline Reports & Freeze Minor Children’s Credit",
            "subtitle": "Inspect all 3 reports for unfamiliar accounts and protect children’s SSNs.",
            "linkLabel": "Request Free Credit Reports",
            "url": "https://www.annualcreditreport.com/requestReport/landingPage.action",
            "extraLinks": [
              {
                "label": "Child Credit Report Guide",
                "url": "https://www.annualcreditreport.com/requestingReportsInSpecialSituations.action"
              }
            ],
            "screenshot": "assets/howto/credit-annualreport.webp",
            "screenshotAlt": "Annotated AnnualCreditReport.com showing Request your free credit reports button, audit checklist, and minor child guidance",
            "caption": "annualcreditreport.com/requestReport/landingPage.action — direct free weekly report wizard.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Request your free reports:",
                "text": "Pull Equifax, Experian, and TransUnion reports directly from AnnualCreditReport.com (free weekly)."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Audit 3 areas:",
                "text": "Check Open Accounts, Hard Inquiries, and Personal Addresses for anything you don’t recognize."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Parents — protect minor children:",
                "text": "Children’s clean SSNs are prime targets for synthetic identity fraud. Use the Child Credit Report guide to check and freeze minor files at all 3 bureaus."
              }
            ]
          }
        ]
      },
      {
        "id": "intl",
        "label": "UK & Canada",
        "sections": [
          {
            "title": "Credit Protection Outside the United States",
            "subtitle": "Protective registration and fraud alerts for UK and Canadian residents.",
            "linkLabel": "Open UK: CIFAS",
            "url": "https://www.cifas.org.uk/pr",
            "extraLinks": [
              {
                "label": "Canada: Equifax",
                "url": "https://www.equifax.ca/personal/"
              }
            ],
            "screenshot": "assets/howto/credit-intl.webp",
            "screenshotAlt": "Annotated UK CIFAS Protective Registration and Canada Equifax credit protection options",
            "caption": "CIFAS Protective Registration (UK) and Equifax Canada.",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "United Kingdom (CIFAS):",
                "text": "Consider CIFAS Protective Registration (£30 for 2 years), which flags participating UK banks and lenders to run extra identity verification before approving credit."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Canada (Equifax & TransUnion):",
                "text": "Pull free reports and place a Fraud Alert (or Credit Freeze in Quebec) on both Equifax Canada and TransUnion Canada."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Annual check:",
                "text": "Review your national credit report at least once a year for unfamiliar inquiries."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Freezing your credit does NOT affect your credit score, existing credit cards, or background checks—it only stops brand-new credit lines from being opened silently."
  },
  "password-manager": {
    "why": "Reused passwords are the #1 reason a breach at a small retail shop turns into a drained bank account. A password manager generates unique 16–20+ character passwords automatically and refuses to autofill on lookalike phishing domains.",
    "providers": [
      {
        "id": "bitwarden",
        "label": "Bitwarden",
        "sections": [
          {
            "title": "Set Up Bitwarden (Free, Open-Source, Cross-Platform)",
            "subtitle": "Create one strong master passphrase and generate unique logins everywhere.",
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
            "screenshotAlt": "Annotated Bitwarden vault showing 4-word master passphrase, 20-character random generator, and security question notes",
            "caption": "bitwarden.com — free cross-platform vault + browser extension + mobile autofill.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Create a 4–5 random word Master Passphrase:",
                "text": "Use a memorable random phrase (e.g., copper-lantern-fjord-velvet) that you never use anywhere else, and turn on MFA for your vault."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Generate unique 16–20+ character site passwords:",
                "text": "Install the browser extension and phone app so logins generate and autofill automatically."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Randomize security questions:",
                "text": "For sites asking “first pet’s name” or “mother’s maiden name,” generate a random string and paste it into that login’s Vault Notes."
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
            "title": "Set Up 1Password (Polished Personal & Family Vaults)",
            "subtitle": "Combines your Account Password with a local 34-character Secret Key.",
            "linkLabel": "Download 1Password Apps",
            "url": "https://1password.com/downloads",
            "extraLinks": [
              {
                "label": "1Password Web Vault",
                "url": "https://my.1password.com/"
              }
            ],
            "screenshot": "assets/howto/pw-1password.webp",
            "screenshotAlt": "Annotated 1Password setup showing browser/mobile autofill, Emergency Kit PDF, and priority migration list",
            "caption": "1password.com — family-friendly vault with passkeys, Watchtower breach alerts, and Emergency Kit.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Install across desktop, browser & phone:",
                "text": "Enable system autofill on iOS/Android so 1Password checks the exact domain before filling."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Print your Emergency Kit PDF:",
                "text": "Your Secret Key is never stored on 1Password’s servers—print the Emergency Kit and store it in a locked home safe."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Migrate critical accounts first:",
                "text": "Start with primary email, mobile carrier, banking, cloud storage, and social media."
              }
            ]
          }
        ]
      }
    ],
    "tip": "You don’t need to migrate 200 accounts in one sitting. Change your top 5 accounts (email, carrier, primary bank, cloud, social) today, and let your password manager capture and upgrade the rest as you log in."
  },
  "auto-updates": {
    "why": "Once Apple, Microsoft, or Google publishes a security patch, attackers reverse-engineer the fix within hours to target people who haven’t updated yet. Automatic updates close that window.",
    "providers": [
      {
        "id": "apple",
        "label": "iPhone & Mac",
        "sections": [
          {
            "title": "Enable Automatic Updates & Rapid Security Responses",
            "subtitle": "Keep iOS, iPadOS, macOS, and App Store apps patched overnight.",
            "linkLabel": "Update iPhone / iPad",
            "url": "https://support.apple.com/en-us/118575",
            "extraLinks": [
              {
                "label": "Update Mac",
                "url": "https://support.apple.com/en-us/108382"
              }
            ],
            "screenshot": "assets/howto/upd-apple.webp",
            "screenshotAlt": "Annotated Apple Software Update screen showing Automatically Install OS Updates, Security Responses & System Files, and App Updates ON",
            "caption": "Settings / System Settings → General → Software Update → Automatic Updates.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Enable Automatically Install OS Updates:",
                "text": "Open Settings → General → Software Update → Automatic Updates and turn ON automatic installation."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Keep Security Responses & System Files ON:",
                "text": "Delivers urgent zero-day patches automatically between full OS upgrades."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Enable automatic App Store updates:",
                "text": "Under Settings → Apps → App Store, turn App Updates ON so browsers and messaging apps stay patched."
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
            "title": "Turn On Windows Update & Verify Microsoft Defender",
            "subtitle": "Install monthly security fixes and keep built-in antivirus active.",
            "linkLabel": "Windows Update Guide",
            "url": "https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/install-windows-updates",
            "screenshot": "assets/howto/upd-windows.webp",
            "screenshotAlt": "Annotated Windows Update settings highlighting Check for updates, Get latest updates toggle ON, and Microsoft Defender Active",
            "caption": "Windows Settings → Windows Update.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click Check for updates:",
                "text": "Open Settings → Windows Update and install any pending security patches and reboot."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Enable automatic delivery:",
                "text": "Turn ON “Get the latest updates as soon as they’re available” and avoid pausing updates indefinitely."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Confirm Microsoft Defender is Active:",
                "text": "Under Windows Security → Virus & threat protection, verify Real-time protection is ON."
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
            "title": "Check Android OS & Google Play System Updates",
            "subtitle": "Android receives security fixes through two channels—check both.",
            "linkLabel": "Update Android Guide",
            "url": "https://support.google.com/android/answer/7680439",
            "screenshot": "assets/howto/upd-android.webp",
            "screenshotAlt": "Annotated Android System & Updates screen showing OS Security update, Google Play system update, and Play Store auto-update",
            "caption": "Android Settings → Security & privacy → System & updates.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Install Android Security update:",
                "text": "Open Settings → System → System update (or Security & privacy → System & updates) and install pending OS patches."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Install Google Play system update:",
                "text": "Tap Google Play system update right below it to pull core Google security modules directly."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Enable Play Store auto-updates:",
                "text": "In Google Play Store → Profile → Settings → Network preferences → Auto-update apps."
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
            "title": "Keep Chrome, Safari, Edge & Firefox Current",
            "subtitle": "Web browsers face constant zero-day exploits—relaunch whenever prompted.",
            "linkLabel": "Update Chrome Guide",
            "url": "https://support.google.com/chrome/answer/95414",
            "screenshot": "assets/howto/upd-chrome.webp",
            "screenshotAlt": "Annotated Chrome About page highlighting Relaunch button and top-right Update indicator",
            "caption": "Open chrome://settings/help to check and apply browser patches immediately.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Check chrome://settings/help:",
                "text": "Type chrome://settings/help in the address bar and click Relaunch if an update is waiting."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Never ignore the top-right Update pill:",
                "text": "When Chrome, Edge, or Firefox shows a colored Update badge, restart that same day."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Tabs come right back:",
                "text": "Relaunching takes 3 seconds and automatically reopens your existing windows and tabs."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If you have an older phone, tablet, or laptop that the manufacturer no longer patches (e.g., Windows 10 without ESU or a 7-year-old phone), stop using it for banking or email."
  },
  "encrypted-backups": {
    "why": "Ransomware, laptop theft, liquid spills, or a dead SSD can erase years of photos and tax documents overnight. Automated encrypted backups turn a disaster into a minor inconvenience.",
    "providers": [
      {
        "id": "apple",
        "label": "Apple (iCloud & Mac)",
        "sections": [
          {
            "title": "1. Enable iCloud Backup + Advanced Data Protection",
            "subtitle": "Automatic nightly encrypted backups for iPhone and iPad.",
            "linkLabel": "iCloud Backup Guide",
            "url": "https://support.apple.com/en-us/108366",
            "screenshot": "assets/howto/bkp-icloud.webp",
            "screenshotAlt": "Annotated iPhone iCloud Backup settings showing Back Up This iPhone ON and Advanced Data Protection",
            "caption": "iPhone Settings → [Your Name] → iCloud → iCloud Backup.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Toggle Back Up This iPhone ON:",
                "text": "Runs automatically every night when your phone is locked, charging, and on Wi-Fi."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Consider Advanced Data Protection:",
                "text": "Upgrades iCloud Backups, Photos, and Drive to full end-to-end encryption (save your Recovery Key in your vault first)."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Run Back Up Now once:",
                "text": "Confirm your first baseline backup finishes with today’s timestamp."
              }
            ]
          },
          {
            "title": "2. Set Up Encrypted macOS Time Machine",
            "subtitle": "Fast local versioned backups onto an external drive.",
            "linkLabel": "Time Machine Guide",
            "url": "https://support.apple.com/en-us/104984",
            "screenshot": "assets/howto/bkp-timemachine.webp",
            "screenshotAlt": "Annotated macOS Time Machine settings highlighting Add Backup Disk, Encrypt Backup toggle ON, and ransomware disconnect tip",
            "caption": "macOS System Settings → General → Time Machine.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click + Add Backup Disk:",
                "text": "Connect an external USB-C SSD/HDD and select it as your Time Machine destination."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Keep Encrypt Backup ON:",
                "text": "Always encrypt the external disk and save the disk password in your password manager."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "Unplug between backups:",
                "text": "Disconnect the external drive when not actively backing up so ransomware cannot encrypt your offline copy."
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
            "title": "Enable Windows Backup & OneDrive Sync",
            "subtitle": "Protect Desktop, Documents, Pictures, and PC settings automatically.",
            "linkLabel": "Windows Backup Guide",
            "url": "https://support.microsoft.com/en-us/windows/back-up-and-restore-with-windows-backup-87a81f8a-78fa-456e-b521-ac0560e32338",
            "screenshot": "assets/howto/bkp-windows.webp",
            "screenshotAlt": "Annotated Windows Backup app showing Folders sync ON, Apps & Settings ON, and offline drive 3-2-1 tip",
            "caption": "Start Menu → Windows Backup.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Turn ON Folder sync:",
                "text": "Enable Desktop, Documents, and Pictures sync to OneDrive (includes 30-day version history against ransomware)."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Enable Apps & Settings backup:",
                "text": "Preserves your installed app list, preferences, and Wi-Fi profiles."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Add an offline encrypted drive:",
                "text": "Periodically copy critical folders to a BitLocker-encrypted USB drive and store it unplugged."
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
            "title": "Enable Backup by Google One & Google Photos",
            "subtitle": "Encrypted automatic backup of app data, texts, contacts, and photos.",
            "linkLabel": "Android Backup Guide",
            "url": "https://support.google.com/android/answer/2819582",
            "screenshot": "assets/howto/bkp-android.webp",
            "screenshotAlt": "Annotated Android Backup by Google One showing automatic backup ON and Google Photos backup ON",
            "caption": "Android Settings → Google → Backup.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Turn ON Backup by Google One:",
                "text": "Automatically saves SMS/MMS, call history, contacts, app data, and device settings."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Verify Google Photos Backup:",
                "text": "Open Google Photos → Profile → Photos settings → Backup → ON."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Tap Back up now:",
                "text": "Verify “Encrypted using your screen lock” appears beneath your backup status."
              }
            ]
          }
        ]
      },
      {
        "id": "backblaze",
        "label": "Backblaze (3-2-1)",
        "sections": [
          {
            "title": "Set Up Unlimited Offsite Cloud Backup (Mac & PC)",
            "subtitle": "Set-and-forget continuous encrypted backup covering your entire computer.",
            "linkLabel": "Open Backblaze Personal",
            "url": "https://www.backblaze.com/cloud-backup/personal",
            "screenshot": "assets/howto/bkp-backblaze.webp",
            "screenshotAlt": "Annotated Backblaze Personal Backup showing Continuous Backup status and Private Encryption Key setting",
            "caption": "backblaze.com/cloud-backup/personal — continuous offsite cloud backup.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Install & let initial backup complete:",
                "text": "Backblaze runs silently in the background and backs up unlimited user files and attached drives."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Set a Private Encryption Key:",
                "text": "Under Settings → Security, add a Private Encryption Key (save it in your password manager—Backblaze cannot reset it)."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Follow the 3-2-1 Rule:",
                "text": "3 copies of important files · 2 different media (laptop + external drive) · 1 encrypted offsite cloud copy."
              }
            ]
          }
        ]
      }
    ],
    "tip": "An untested backup isn’t a backup—once a year, try restoring one random file from your cloud or external drive to be sure you still have the decryption key."
  },
  "bank-alerts": {
    "why": "Instant transaction alerts catch stolen cards and unauthorized transfers in seconds instead of weeks—and paying with credit or mobile wallets keeps scammers away from your checking cash.",
    "providers": [
      {
        "id": "chase",
        "label": "Chase Alerts",
        "sections": [
          {
            "title": "Turn On $1 Purchase, Transfer & Login Alerts",
            "subtitle": "Receive instant push/SMS alerts for every charge, wire, or new sign-in.",
            "linkLabel": "Open Chase Choose Alerts",
            "url": "https://secure.chase.com/web/auth/dashboard#/dashboard/profileSettings/alerts/chooseAlerts",
            "extraLinks": [
              {
                "label": "Chase Alerts Info",
                "url": "https://www.chase.com/personal/mobile-online-banking/login-alerts"
              }
            ],
            "screenshot": "assets/howto/bank-chase.webp",
            "screenshotAlt": "Annotated Chase Fraud Alerts settings highlighting $1.00 transaction threshold, Wire/Zelle alerts, and New device sign-in alerts",
            "caption": "Chase app / web → Profile & Settings → Alerts.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Set single-transaction alert to $1.00:",
                "text": "Criminals run tiny $1 “test charges” before big purchases—investigate any unfamiliar $1 alert immediately."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Enable Wire, Zelle, ACH & Card-Not-Present alerts:",
                "text": "Turn on both Push and SMS alerts for outgoing transfers and online/phone transactions."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Enable Security & Login alerts:",
                "text": "Alert on new device logins, password resets, and contact-info edits."
              }
            ]
          }
        ]
      },
      {
        "id": "amex",
        "label": "Amex & All Banks",
        "sections": [
          {
            "title": "Configure Card Alerts, Direct Bookmarks & Wallet Pay",
            "subtitle": "Apply these three habits to Amex and every other bank or brokerage you use.",
            "linkLabel": "Open Amex Account Alerts",
            "url": "https://global.americanexpress.com/account-management/alerts",
            "screenshot": "assets/howto/bank-amex.webp",
            "screenshotAlt": "Annotated Amex Account Alerts highlighting Instant Purchase Notifications, direct browser bookmarks, and credit/wallet pay",
            "caption": "Amex → Account Services → Alerts & Communications (repeat for every bank/card).",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Turn ON Instant Purchase Notifications:",
                "text": "Enable Card Purchase, Foreign Transaction, and Unrecognized Sign-In alerts in every bank and credit card app."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Bookmark bank URLs directly:",
                "text": "Save direct browser bookmarks for every financial institution—never click Google search ads to log into a bank."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Pay with Credit or Apple/Google Pay:",
                "text": "Avoid debit cards online (credit carries stronger fraud liability), use tokenized mobile wallets, and don’t store raw card numbers on retail sites."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If you ever spot an unrecognized charge, call the phone number printed on the back of your physical card—never a phone number from a text message or email."
  },
  "disk-encryption-findmy": {
    "why": "A lost or stolen phone or laptop shouldn’t hand over your emails, saved photos, or tax PDFs. Full-disk encryption, a 6+ digit passcode, and Find My protect your data even if the device never comes back.",
    "providers": [
      {
        "id": "apple",
        "label": "Mac & iPhone",
        "sections": [
          {
            "title": "1. Enable macOS FileVault & Find My Mac",
            "subtitle": "Encrypt your Mac’s entire storage drive and activate remote wipe.",
            "linkLabel": "macOS FileVault Guide",
            "url": "https://support.apple.com/en-us/102555",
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
            "screenshotAlt": "Annotated macOS Privacy & Security showing FileVault Turned On, Recovery Key saved, and Find My Mac ON",
            "caption": "macOS System Settings → Privacy & Security → FileVault.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Turn FileVault ON:",
                "text": "Open System Settings → Privacy & Security → FileVault and confirm status is Turned On."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Save your Recovery Key:",
                "text": "Store the 24-character FileVault Recovery Key in your password manager (or link recovery to your protected Apple Account)."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Confirm Find My Mac is ON:",
                "text": "Under Apple Account → iCloud → Find My Mac, keep Find My Mac and Activation Lock enabled."
              }
            ]
          },
          {
            "title": "2. Harden iPhone Passcode & Stolen Device Protection",
            "subtitle": "Block shoulder-surfing thieves from taking over your Apple Account.",
            "linkLabel": "iPhone Passcode Guide",
            "url": "https://support.apple.com/en-us/119586",
            "screenshot": "assets/howto/dev-iphone-lock.webp",
            "screenshotAlt": "Annotated iPhone Face ID & Passcode showing 6-digit/alphanumeric code, Stolen Device Protection ON, and 2-minute Auto-Lock",
            "caption": "iPhone Settings → Face ID & Passcode + Display & Brightness.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Use a 6-digit or Alphanumeric Passcode:",
                "text": "Replace 4-digit PINs under Face ID & Passcode → Change Passcode → Passcode Options."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Turn ON Stolen Device Protection:",
                "text": "Requires Face ID/Touch ID and a 1-hour security delay before sensitive Apple Account changes away from home."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Set Auto-Lock to 1–2 Minutes:",
                "text": "Under Display & Brightness → Auto-Lock, pick 1 or 2 Minutes, and verify Find My iPhone is ON."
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
            "title": "Enable BitLocker / Device Encryption & Windows Hello",
            "subtitle": "Encrypt your Windows drive and lock down sign-in.",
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
            "screenshotAlt": "Annotated Windows Device Encryption showing BitLocker ON, 48-digit Recovery Key backup, and Windows Hello",
            "caption": "Windows Settings → Privacy & security → Device encryption.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Toggle Device encryption / BitLocker ON:",
                "text": "Open Settings → Privacy & security → Device encryption (or Control Panel → BitLocker on Pro editions)."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Back up your 48-digit Recovery Key:",
                "text": "Save a copy in your Microsoft Account AND inside your password manager vault."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Set up Windows Hello & Find My Device:",
                "text": "Configure fingerprint/face unlock + 6-digit PIN, 5-minute screen lock, and toggle Find my device ON."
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
            "title": "Confirm Strong Screen Lock & Google Find My Device",
            "subtitle": "Verify 6+ digit PIN/biometric lock, Theft Detection, and remote wipe.",
            "linkLabel": "Open Google Find My Device",
            "url": "https://www.google.com/android/find/",
            "extraLinks": [
              {
                "label": "Android Screen Lock Guide",
                "url": "https://support.google.com/android/answer/9079129"
              }
            ],
            "screenshot": "assets/howto/dev-android-find.webp",
            "screenshotAlt": "Annotated Android Screen Lock and Google Find My Device remote Locate and Secure controls",
            "caption": "google.com/android/find & Android Settings → Security & privacy.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Set 6+ digit PIN/password + biometric:",
                "text": "Open Settings → Security & privacy → Device unlock, set a 6+ digit PIN, and set Screen timeout to 1–2 minutes."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Test google.com/android/find:",
                "text": "Confirm your phone appears online with Locate, Secure device, and Factory reset available."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Turn ON Theft Detection Lock:",
                "text": "Under Settings → Google → Theft protection, enable Theft Detection Lock and Offline Device Lock."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Never leave your recovery key on a sticky note inside your laptop bag—store FileVault and BitLocker keys inside your password manager so you can reach them from your phone."
  },
  "phishing-deepfake-defense": {
    "why": "Even strong technical controls can be bypassed if a convincing scam text, QR code, or AI-cloned voice call tricks you into handing over a code or wiring money. A 10-second verification habit neutralizes almost every social-engineering attack.",
    "providers": [
      {
        "id": "spot",
        "label": "Spot & Report Scams",
        "sections": [
          {
            "title": "The 3-Point Phishing, QR & AI Voice Defense Routine",
            "subtitle": "Recognize urgency traps, “quishing” QR codes, and voice-cloning calls.",
            "linkLabel": "Open CISA Phishing Tips",
            "url": "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
            "screenshot": "assets/howto/phish-cisa.webp",
            "screenshotAlt": "Annotated CISA Phishing Red-Flag card showing spoofed domain warning, QR/spam text rules, and family safe-word defense",
            "caption": "cisa.gov — official red flags for phishing, QR scams, and impersonation calls.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Pause on urgency & verify out-of-band:",
                "text": "If a message threatens “Account suspended in 24 hours” or “Unpaid toll/IRS warrant,” never click its link or call its number—open your own bookmark or call the number on the back of your card."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Handle QR codes & spam texts safely:",
                "text": "Preview the domain before tapping QR links. Delete spam texts without replying “STOP,” and mark scam emails as Spam instead of clicking “Unsubscribe.”"
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Set a family safe word:",
                "text": "Agree in person on a secret family passphrase to verify any urgent call from a loved one asking for money or help (stops AI voice-cloning scams cold)."
              }
            ]
          }
        ]
      },
      {
        "id": "scan",
        "label": "Check Links Safely",
        "sections": [
          {
            "title": "Inspect Suspicious Links With VirusTotal Before Clicking",
            "subtitle": "Check any questionable URL across 90+ security scanners without visiting it.",
            "linkLabel": "Open VirusTotal URL Scanner",
            "url": "https://www.virustotal.com/gui/home/url",
            "screenshot": "assets/howto/phish-virustotal.webp",
            "screenshotAlt": "Annotated VirusTotal URL Scanner showing URL tab, pasted suspicious link, and security vendor phishing detections",
            "caption": "virustotal.com/gui/home/url — paste a copied link to inspect it safely.",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "Copy link without opening:",
                "text": "Right-click (or long-press on mobile) → Copy link address, switch to the URL tab on VirusTotal, and paste it in."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "Check vendor detections:",
                "text": "Even 1–2 phishing flags on a link claiming to be your bank, USPS, or IRS means delete and report it."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Keep private data out of scanners:",
                "text": "Never paste URLs containing personal password-reset tokens or upload sensitive documents to public scanners."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Golden rule: No real bank, carrier, tech-support agent, or government agency will EVER ask you to read back an MFA code, install remote-access software, or pay with gift cards or crypto."
  },
  "browser-protection": {
    "why": "Scammers routinely buy top Google Search ads pointing to fake software downloads and lookalike bank logins. A trusted content blocker plus Enhanced Safe Browsing strips out malicious ads and warns you before malware loads.",
    "providers": [
      {
        "id": "chrome",
        "label": "Chrome",
        "sections": [
          {
            "title": "1. Install uBlock Origin Lite",
            "subtitle": "Lightweight, Manifest-V3 content blocker by Raymond Hill.",
            "linkLabel": "Install uBlock Origin Lite",
            "url": "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh",
            "screenshot": "assets/howto/brw-ublock-chrome.webp",
            "screenshotAlt": "Annotated Chrome Web Store listing for uBlock Origin Lite highlighting Add to Chrome and Optimal filtering mode",
            "caption": "Chrome Web Store — verify publisher Raymond Hill and switch to Optimal mode.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click Add to Chrome:",
                "text": "Install the official uBlock Origin Lite extension (verify the developer is Raymond Hill)."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Set Filtering Mode to Optimal:",
                "text": "Click the uBlock Origin Lite toolbar icon and raise filtering from Basic to Optimal (or Complete)."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Prune unknown extensions:",
                "text": "Visit chrome://extensions and remove any coupon, PDF, or toolbar extension you don’t actively recognize."
              }
            ]
          },
          {
            "title": "2. Turn On Enhanced Safe Browsing & HTTPS-First",
            "subtitle": "Real-time protection against brand-new phishing sites and malicious downloads.",
            "linkLabel": "Chrome Safe Browsing Guide",
            "url": "https://support.google.com/chrome/answer/9890866",
            "screenshot": "assets/howto/brw-chrome-safebrowsing.webp",
            "screenshotAlt": "Annotated Chrome Security settings showing Enhanced protection selected and Always use secure connections ON",
            "caption": "chrome://settings/security — select Enhanced protection.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Select Enhanced protection:",
                "text": "Open chrome://settings/security and choose Enhanced protection for real-time phishing checks."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Enable Always use secure connections:",
                "text": "Toggle HTTPS-First Mode ON—and never click “Proceed anyway” past a browser certificate warning."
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
            "title": "1. Install uBlock Origin for Firefox",
            "subtitle": "Full-strength open-source blocker against malvertising and trackers.",
            "linkLabel": "Install uBlock Origin (Firefox)",
            "url": "https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/",
            "screenshot": "assets/howto/brw-ublock-firefox.webp",
            "screenshotAlt": "Annotated Firefox Add-ons page for uBlock Origin highlighting Add to Firefox and Allow in Private Windows",
            "caption": "addons.mozilla.org — official Recommended uBlock Origin add-on.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click + Add to Firefox:",
                "text": "Install the official Recommended uBlock Origin extension."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Allow in Private Windows:",
                "text": "Check “Allow this extension to run in Private Windows” on the install confirmation dialog."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Audit about:addons:",
                "text": "Remove unused extensions—fewer extensions mean a smaller attack surface."
              }
            ]
          },
          {
            "title": "2. Enable Strict Tracking Protection & HTTPS-Only",
            "subtitle": "Block cross-site trackers, cryptominers, and unencrypted HTTP connections.",
            "linkLabel": "Firefox Tracking Protection Guide",
            "url": "https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop",
            "screenshot": "assets/howto/brw-firefox-etp.webp",
            "screenshotAlt": "Annotated Firefox Privacy & Security showing Strict Enhanced Tracking Protection, Deceptive Content check, and HTTPS-Only Mode",
            "caption": "about:preferences#privacy — select Strict + HTTPS-Only Mode.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Choose Strict protection:",
                "text": "Open Settings → Privacy & Security and select Strict under Enhanced Tracking Protection."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Keep Deceptive Content checks enabled:",
                "text": "Confirm “Block dangerous and deceptive content” remains checked."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Enable HTTPS-Only Mode in all windows:",
                "text": "Scroll to the bottom of Privacy & Security and enable HTTPS-Only Mode."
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
            "title": "1. Install uBlock Origin in Microsoft Edge",
            "subtitle": "Install uBlock Origin from Microsoft Edge Add-ons (with uBlock Origin Lite as MV3 fallback).",
            "linkLabel": "Install uBlock Origin (Edge)",
            "url": "https://microsoftedge.microsoft.com/addons/detail/ublock-origin/odfafepnkmbhccpbejgmiehpchacaeak",
            "extraLinks": [
              {
                "label": "uBlock Origin Lite (MV3 Fallback)",
                "url": "https://microsoftedge.microsoft.com/addons/detail/ublock-origin-lite/cimighlppcgcoapaliogpjjdehbnofhn"
              }
            ],
            "screenshot": "assets/howto/brw-ublock-edge.webp",
            "screenshotAlt": "Authentic Microsoft Edge Add-ons store listing for uBlock Origin highlighting Get button, Allow in InPrivate, and uBlock Origin Lite MV3 fallback",
            "caption": "microsoftedge.microsoft.com — verify developer Raymond Hill and click Get.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Click Get to install uBlock Origin:",
                "text": "Verify the developer is Raymond Hill on the Microsoft Edge Add-ons page and click Get → Add extension."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Enable Allow in InPrivate & prune add-ons:",
                "text": "Open edge://extensions, click Details under uBlock Origin, toggle “Allow in InPrivate” ON, and remove any unrecognized extensions."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "If your Edge build blocks MV2, use uBlock Origin Lite:",
                "text": "Use the MV3 Fallback button above to install uBlock Origin Lite (same author) and set its filtering slider to Optimal."
              }
            ]
          },
          {
            "title": "2. Turn On Strict Tracking Prevention & SmartScreen",
            "subtitle": "Block trackers, phishing websites, and unsafe downloads in edge://settings/privacy.",
            "linkLabel": "Edge Tracking Prevention Guide",
            "url": "https://support.microsoft.com/en-us/edge/learn-about-tracking-prevention-in-microsoft-edge",
            "extraLinks": [
              {
                "label": "Edge SmartScreen Guide",
                "url": "https://support.microsoft.com/en-us/edge/how-can-smartscreen-help-protect-me-in-microsoft-edge"
              }
            ],
            "screenshot": "assets/howto/brw-edge-privacy.webp",
            "screenshotAlt": "Authentic Edge Privacy settings highlighting Strict tracking prevention, Microsoft Defender SmartScreen ON, and Automatic HTTPS",
            "caption": "edge://settings/privacy — select Strict + verify Microsoft Defender SmartScreen is ON.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Choose Strict tracking prevention:",
                "text": "Open edge://settings/privacy and switch Tracking prevention from Balanced to Strict."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Confirm Microsoft Defender SmartScreen is ON:",
                "text": "Under Security, keep Microsoft Defender SmartScreen and potentially unwanted app blocking turned ON."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Enable Automatic HTTPS:",
                "text": "Turn ON “Automatically switch to more secure connections with Automatic HTTPS” and keep “Enhance your security on the web” active."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If you ever see a full-screen fake “Your computer is infected — call Microsoft Support” browser popup, just force-quit the browser (Cmd+Q / Alt+F4). Never call the number."
  },
  "prune-apps-oauth": {
    "why": "Every “Sign in with Google/Microsoft” button you clicked years ago may still hold live tokens to read your email, contacts, or cloud files. Pruning old OAuth links and tightening phone permissions shrinks your exposure.",
    "providers": [
      {
        "id": "oauth",
        "label": "Google & Microsoft OAuth",
        "sections": [
          {
            "title": "1. Revoke Stale Google Third-Party App Connections",
            "subtitle": "Disconnect old apps that still have Gmail, Drive, or Calendar access.",
            "linkLabel": "Open Google App Connections",
            "url": "https://myaccount.google.com/connections",
            "extraLinks": [
              {
                "label": "Filter: Account Data Access",
                "url": "https://myaccount.google.com/connections?filters=3,4"
              }
            ],
            "screenshot": "assets/howto/oauth-google.webp",
            "screenshotAlt": "Annotated Google Third-party apps screen showing Delete all connections button on dormant app",
            "caption": "myaccount.google.com/connections — audit and revoke unused third-party access.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Revoke unused or unfamiliar apps:",
                "text": "Click any app you no longer actively use and choose Delete all connections you have with [App]."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Prioritize sensitive scopes:",
                "text": "Filter by “Access to Google Account data” first—remove anything with Gmail, Contacts, or Drive permissions you don’t strictly need."
              }
            ]
          },
          {
            "title": "2. Revoke Stale Microsoft App Permissions",
            "subtitle": "Clean up old third-party apps connected to Outlook or OneDrive.",
            "linkLabel": "Open Microsoft App Access",
            "url": "https://account.live.com/consent/Manage",
            "screenshot": "assets/howto/oauth-microsoft.webp",
            "screenshotAlt": "Annotated Microsoft App Permissions screen highlighting Remove these permissions button",
            "caption": "account.live.com/consent/Manage — remove old OAuth grants.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Remove unused app grants:",
                "text": "Click Edit on any app you no longer use and select Remove these permissions."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Check annually:",
                "text": "Put a quick yearly reminder on your calendar to prune newly accumulated app connections."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple Privacy & AirDrop",
        "sections": [
          {
            "title": "Tighten iPhone & Mac Location, AirDrop & App Tracking",
            "subtitle": "Switch apps from “Always” location to “While Using” and lock down AirDrop.",
            "linkLabel": "Apple Privacy Controls",
            "url": "https://support.apple.com/en-us/102515",
            "extraLinks": [
              {
                "label": "Apple AirDrop Guide",
                "url": "https://support.apple.com/en-us/119857"
              }
            ],
            "screenshot": "assets/howto/priv-apple.webp",
            "screenshotAlt": "Annotated iPhone Privacy settings showing Location While Using, AirDrop Contacts Only, and Tracking Off",
            "caption": "iPhone Settings → Privacy & Security + General → AirDrop.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Trim Location Services:",
                "text": "Under Privacy & Security → Location Services, change non-navigation apps from “Always” to “While Using” and disable Precise Location for retail/social apps."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Lock down AirDrop:",
                "text": "Open Settings → General → AirDrop and select Contacts Only or Receiving Off."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Disable cross-app Tracking & delete unused apps:",
                "text": "Turn Privacy & Security → Tracking OFF, and uninstall apps you haven’t opened in months."
              }
            ]
          }
        ]
      },
      {
        "id": "android",
        "label": "Android Permissions",
        "sections": [
          {
            "title": "Audit Android Location & Permission Manager",
            "subtitle": "Revoke background location, camera, microphone, and SMS access.",
            "linkLabel": "Android Location Guide",
            "url": "https://support.google.com/android/answer/3467281",
            "screenshot": "assets/howto/priv-android.webp",
            "screenshotAlt": "Annotated Android Location & Permission Manager showing Allow only while using the app and Play Store only tip",
            "caption": "Android Settings → Location & Security and privacy → Permission manager.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Audit Location permissions:",
                "text": "Move apps out of “Allowed all the time” to “Allow only while using the app” (or “Don’t allow”)."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Check Permission manager:",
                "text": "Review Camera, Microphone, SMS, and Contacts access and revoke anything surprising."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Stick to Google Play & prune dormant apps:",
                "text": "Keep “Install unknown apps” OFF and uninstall apps you no longer use."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Financial aggregators (Plaid, Yodlee, Mint successors) often retain read-only bank access long after you stop using a budgeting app—revoke unused financial links inside your bank’s “Connected Apps” page too."
  },
  "social-media-privacy": {
    "why": "Attackers scrape public social profiles for birthdates, hometowns, family names, and travel dates to guess security questions, target spear-phishing emails, or craft convincing AI voice scams.",
    "providers": [
      {
        "id": "hub",
        "label": "All Platforms Hub",
        "sections": [
          {
            "title": "Use the Privacy Settings Directory for Every Account",
            "subtitle": "Direct links to hidden privacy controls across social, shopping & streaming sites.",
            "linkLabel": "Open Privacy Settings Hub",
            "url": "https://www.staysafeonline.org/articles/manage-your-privacy-settings",
            "screenshot": "assets/howto/soc-hub.webp",
            "screenshotAlt": "Annotated StaySafeOnline Privacy Settings Hub showing social platform shortcuts and PII cleanup checklist",
            "caption": "staysafeonline.org — maintained direct links for every major consumer platform.",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "Jump directly to each platform:",
                "text": "Open the hub to reach privacy pages for TikTok, X, Reddit, Venmo, Amazon, and streaming apps without hunting through menus."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Remove public PII & dormant accounts:",
                "text": "Hide birthdates, phone numbers, and home addresses, delete old accounts you don’t use, and post vacation photos AFTER you return home."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Isolate shared logins:",
                "text": "Never reuse a personal email or banking password on shared household streaming accounts."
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
            "title": "Run the 5-Minute Facebook Privacy Checkup",
            "subtitle": "Restrict profile details, past posts, and search-engine indexing.",
            "linkLabel": "Open Facebook Privacy Checkup",
            "url": "https://www.facebook.com/privacy/checkup/",
            "screenshot": "assets/howto/soc-facebook.webp",
            "screenshotAlt": "Annotated Facebook Privacy Checkup showing Friends/Only me settings, disabling search engine lookup, and removing old apps",
            "caption": "facebook.com/privacy/checkup/ — step through all three privacy tiles.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Who can see what you share:",
                "text": "Set Email, Phone, and Birthday to Only me, Default Post Audience to Friends, and click Limit Past Posts."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "How people can find you:",
                "text": "Turn OFF “Allow search engines outside of Facebook to link to your profile” and restrict phone/email lookup."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Your data settings:",
                "text": "Remove old third-party apps and games you signed into via Facebook Login."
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
            "title": "Tighten LinkedIn Visibility & Data Privacy",
            "subtitle": "Keep your email and org chart out of spear-phishing scrapers.",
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
            "screenshotAlt": "Annotated LinkedIn Privacy settings showing Email visibility Only me, hiding Connections list, and AI data opt-out",
            "caption": "linkedin.com/mypreferences/d/settings/email-address-visibility — direct Visibility & GenAI controls.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Hide your email address:",
                "text": "Under Visibility → Who can see or download your email address, choose Only visible to me."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Hide your Connections list:",
                "text": "Restrict “Who can see your connections” to Only you so scammers can’t map your coworkers."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Review Data privacy toggles:",
                "text": "Opt out of third-party research, ad profiling, and Generative AI training if preferred."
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
            "title": "Lock Down Instagram Account Privacy & Tags",
            "subtitle": "Set your account to Private, require tag approval, and verify app-based 2FA.",
            "linkLabel": "Open Instagram Account Privacy",
            "url": "https://www.instagram.com/accounts/who_can_see_your_content/",
            "extraLinks": [
              {
                "label": "Accounts Center 2FA",
                "url": "https://accountscenter.instagram.com/password_and_security/"
              }
            ],
            "screenshot": "assets/howto/soc-instagram.webp",
            "screenshotAlt": "Annotated Instagram Settings showing Private account ON, Manually approve tags ON, and app-based 2FA",
            "caption": "instagram.com/accounts/who_can_see_your_content/ & accountscenter.instagram.com/password_and_security/.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Switch Account privacy to Private:",
                "text": "Requires your approval before strangers can view posts, stories, or tagged locations."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Turn ON Manually approve tags:",
                "text": "Stops spam accounts from tagging you in public scam posts."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Use App-based 2FA:",
                "text": "Under Accounts Center → Password and security → Two-factor authentication, pick Authentication app instead of SMS."
              }
            ]
          }
        ]
      }
    ],
    "tip": "Check Venmo too—Venmo transactions are Public by default! Open Venmo → Settings → Privacy → set Default Privacy Settings to Private and change Past Transactions to Private."
  },
  "breach-check": {
    "why": "Automated credential-stuffing bots continuously test leaked email/password pairs from old breaches against banks, airlines, and shopping sites. Scanning once and enabling breach alerts lets you rotate exposed logins before bots reach them.",
    "providers": [
      {
        "id": "hibp",
        "label": "Have I Been Pwned",
        "sections": [
          {
            "title": "Scan Your Emails & Enable Free Breach Alerts",
            "subtitle": "Check every personal email address against verified public data breaches.",
            "linkLabel": "Open Have I Been Pwned",
            "url": "https://haveibeenpwned.com/",
            "extraLinks": [
              {
                "label": "Sign Up for Notify Me",
                "url": "https://haveibeenpwned.com/NotifyMe"
              }
            ],
            "screenshot": "assets/howto/breach-hibp.webp",
            "screenshotAlt": "Annotated Have I Been Pwned email search showing pwned? button, breach list, and Notify me alert signup",
            "caption": "haveibeenpwned.com — trusted free breach lookup and notification service.",
            "steps": [
              {
                "badge": "1",
                "tone": "blue",
                "lead": "Search every email you use:",
                "text": "Enter your primary and backup email addresses and click pwned? to see historical breaches."
              },
              {
                "badge": "2",
                "tone": "red",
                "lead": "Rotate exposed AND reused passwords:",
                "text": "Change your password on any breached service—and on EVERY other site where you ever reused that same password."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Sign up for Notify me:",
                "text": "Click Notify me in the top navigation so you get an instant free alert if your email appears in a future breach."
              }
            ]
          }
        ]
      },
      {
        "id": "google",
        "label": "Google Checkup",
        "sections": [
          {
            "title": "Run Google Password Checkup",
            "subtitle": "Automatically flags compromised, reused, and weak logins saved in Chrome/Google.",
            "linkLabel": "Open Google Password Checkup",
            "url": "https://passwords.google.com/checkup/start",
            "screenshot": "assets/howto/breach-google.webp",
            "screenshotAlt": "Annotated Google Password Checkup highlighting Compromised passwords Change password button and Reused passwords",
            "caption": "passwords.google.com/checkup/start — prioritize Compromised passwords first.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Fix Compromised passwords immediately:",
                "text": "Click Change password next to any compromised login and replace it with a newly generated unique password."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Eliminate Reused passwords:",
                "text": "Work through financial, email, and shopping duplicates first."
              },
              {
                "badge": "3",
                "tone": "blue",
                "lead": "Upgrade Weak passwords:",
                "text": "Replace short or dictionary passwords with 16+ character generated passwords."
              }
            ]
          }
        ]
      },
      {
        "id": "apple",
        "label": "Apple Passwords",
        "sections": [
          {
            "title": "Review Apple Passwords Security Recommendations",
            "subtitle": "Built-in leak monitoring across iPhone, iPad, and Mac.",
            "linkLabel": "Apple Passwords Guide",
            "url": "https://support.apple.com/guide/iphone/automatically-fill-in-strong-passwords-iphf9219d8c9/ios",
            "screenshot": "assets/howto/breach-apple.webp",
            "screenshotAlt": "Annotated Apple Passwords Security Recommendations showing data leak alert, Change Password button, and Detect Compromised Passwords ON",
            "caption": "Passwords app → Security — rotate leaked and reused credentials.",
            "steps": [
              {
                "badge": "1",
                "tone": "red",
                "lead": "Resolve High-Priority data leaks:",
                "text": "Open the Passwords app → Security and tap Change Password on Website for every leaked login."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Clear Reused Password warnings:",
                "text": "Ensure no critical account shares a password with any other website."
              },
              {
                "badge": "3",
                "tone": "green",
                "lead": "Keep Detect Compromised Passwords ON:",
                "text": "Continuously checks saved logins privately against known breaches."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If you use Bitwarden or 1Password, run their built-in Watchtower / Vault Health report too—it flags compromised, reused, and weak logins across your entire vault in one view."
  },
  "harden-home-wifi": {
    "why": "Your home router sits in front of every phone, laptop, and smart-home gadget you own. Changing default admin logins, isolating IoT devices, and setting malware-blocking DNS protects your whole household automatically.",
    "providers": [
      {
        "id": "router",
        "label": "Router Hardening",
        "sections": [
          {
            "title": "Lock Down Your Home Router Admin & Wi-Fi Settings",
            "subtitle": "Apply 3 quick hardening changes inside your router’s admin app or web console.",
            "linkLabel": "Open CISA Home Network Security",
            "url": "https://www.cisa.gov/news-events/news/home-network-security",
            "screenshot": "assets/howto/wifi-router.webp",
            "screenshotAlt": "Annotated Home Router admin panel showing WPA3 + firmware auto-update, Guest/IoT isolation ON, and Remote Management/WPS/UPnP OFF",
            "caption": "Router admin app (eero / Nest / Orbi / Asus) or web console (usually 192.168.1.1).",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Change default logins, use WPA3 & auto-update:",
                "text": "Replace the factory router admin password and Wi-Fi passphrase, select WPA3-Personal (or WPA2/WPA3), and turn ON Automatic Firmware Updates."
              },
              {
                "badge": "2",
                "tone": "amber",
                "lead": "Isolate Guest & IoT gadgets:",
                "text": "Enable a separate Guest / IoT Wi-Fi network for smart TVs, cameras, plugs, and visitors so a compromised gadget cannot reach your laptops."
              },
              {
                "badge": "3",
                "tone": "red",
                "lead": "Turn OFF Remote Management, WPS & UPnP:",
                "text": "Disables internet-facing admin exposure and insecure auto-port-forwarding."
              }
            ]
          }
        ]
      },
      {
        "id": "public-dns",
        "label": "Quad9 / Cloudflare DNS",
        "sections": [
          {
            "title": "Set Free Malware-Blocking DNS on Your Router",
            "subtitle": "Blocks known phishing and malware domains across every device on your Wi-Fi.",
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
            "screenshotAlt": "Annotated Router WAN DNS settings showing Quad9 9.9.9.9 / 149.112.112.112 and Cloudflare Malware Block 1.1.1.2 / 1.0.0.2",
            "caption": "Router WAN / Internet Settings → Custom DNS Servers.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Option A — Quad9 (Malware & Phishing Blocking):",
                "text": "Set Primary DNS to 9.9.9.9 and Secondary DNS to 149.112.112.112 (non-profit, no personal IP logging)."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Option B — Cloudflare Malware Block:",
                "text": "Set Primary DNS to 1.1.1.2 and Secondary DNS to 1.0.0.2 (or 1.1.1.3 / 1.0.0.3 to also filter adult content for kids)."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Save & Apply:",
                "text": "Every phone, laptop, smart TV, and guest device on your Wi-Fi immediately inherits network-wide threat blocking."
              }
            ]
          }
        ]
      },
      {
        "id": "nextdns",
        "label": "NextDNS (Advanced)",
        "sections": [
          {
            "title": "Deploy Customizable Encrypted DNS With NextDNS",
            "subtitle": "Adds newly-registered-domain blocking, tracker filters, and mobile profiles away from home.",
            "linkLabel": "Open NextDNS Dashboard",
            "url": "https://my.nextdns.io/",
            "screenshot": "assets/howto/wifi-nextdns.webp",
            "screenshotAlt": "Annotated NextDNS dashboard highlighting Security Threat Feeds ON, Privacy Blocklists, and iPhone/Android/Router setup profiles",
            "caption": "my.nextdns.io — free tier covers up to 300,000 queries/month.",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Enable Security Threat Feeds:",
                "text": "In the Security tab, keep Threat Intelligence Feeds, Google Safe Browsing, and Newly Registered Domains (NRDs) ON."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Add a Privacy Blocklist:",
                "text": "In the Privacy tab, add OISD or NextDNS Ads & Trackers to block smart-TV and in-app telemetry."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Install on Router & Phones:",
                "text": "Follow the Setup tab to enable encrypted DoH/DoT on your router and install the Apple/Android profile so your phone stays protected on hotel and coffee-shop Wi-Fi too."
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
            "title": "Block Ads, Trackers & Phishing With AdGuard DNS",
            "subtitle": "Use free plug-and-play public DNS IPs on your router, or a free customizable Private AdGuard DNS dashboard.",
            "linkLabel": "Open AdGuard Public DNS",
            "url": "https://adguard-dns.io/en/public-dns.html",
            "extraLinks": [
              {
                "label": "AdGuard Private DNS Dashboard",
                "url": "https://adguard-dns.io/en/dashboard/"
              }
            ],
            "screenshot": "assets/howto/wifi-adguard-dns.webp",
            "screenshotAlt": "Authentic AdGuard DNS view showing free Public DNS IPs 94.140.14.14 / 94.140.15.15, Private Dashboard blocklists and query log, and encrypted DoH/DoT setup",
            "caption": "adguard-dns.io — free Public DNS (no account needed) or Private DNS (300k free queries/mo).",
            "steps": [
              {
                "badge": "1",
                "tone": "green",
                "lead": "Option A — Free Public AdGuard DNS (No Account):",
                "text": "In your router’s WAN/Internet DNS settings, enter Primary 94.140.14.14 and Secondary 94.140.15.15 to block ads, trackers, and phishing across every Wi-Fi device (or 94.140.14.15 / 94.140.15.16 for Family Protection with Safe Search & adult blocking)."
              },
              {
                "badge": "2",
                "tone": "blue",
                "lead": "Option B — Private AdGuard DNS Dashboard:",
                "text": "Create a free account on adguard-dns.io/en/dashboard/ to customize blocklists (AdGuard + OISD), inspect the real-time Query Log, unblock false positives in 1 click, and apply per-device parental rules."
              },
              {
                "badge": "3",
                "tone": "amber",
                "lead": "Enable Encrypted DoH / DoT on Router & Phones:",
                "text": "Use DoH (https://dns.adguard-dns.com/dns-query) or DoT (tls://dns.adguard-dns.com) — or download the Private AdGuard DNS Apple/Android profile so phones stay protected away from home."
              }
            ]
          }
        ]
      }
    ],
    "tip": "If your router is more than 5–6 years old and no longer gets firmware security updates, replacing it with a modern auto-updating mesh router (e.g., eero, Nest Wi-Fi, UniFi, or Asus) is one of the best home security upgrades you can make."
  }
});
