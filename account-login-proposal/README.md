# Account, login and private projects · all products

**Owner-review proposal. No product login, provider setting, account or project storage has been changed.** This entire package lives in one folder as requested. `hallo` holds the review documents; products must never load runtime account code from this folder or depend on `hallo` to function.

## Review the three interface directions

The requested direction is a small, centred account popup, no large banner, separate sign-in/create/code/profile views, an always-reachable Close button and one-screen steps whenever the viewport permits. Small-screen keyboard/zoom accessibility must not be sacrificed by clipping controls. The comparison page itself is a design preview, not the final modal integration.

| Glass | Midnight | Light |
|---|---|---|
| ![Glass account design](glass.png) | ![Midnight account design](midnight.png) | ![Light account design](light.png) |

[Phone layout capture](mobile.png) · [Interactive preview source](index.html)

To interact: download this folder/repository and open `account-login-proposal/index.html` in a browser. Or serve the repository locally with `python3 -m http.server 4514` and visit `http://localhost:4514/account-login-proposal/`. GitHub's file viewer shows HTML source rather than running it. No package install is required.

Try the three themes; sign-in/create tabs; sample code entry; recovery; profile image preview; project view and demo account switching. The sample OTP is `123456`. **No real emails, credentials, registrations, uploads or cloud saves occur.** Use sample values only. Demo user separation is an illustration, not proof of production privacy.

## The plan

- [Complete account and project-saving proposal](ACCOUNT-PLAN.md): OTP diagnosis approach, scale, UI, ownership, local/cloud/download semantics, security and sequential delivery.
- [Product inventory and rollout gates](ROLLOUT-CHECKLIST.md):24-product planning ledger, all account redesigns currently not started.

### Saving must be unambiguous

| Control | Actual destination |
|---|---|
| Save to my cloud | Private storage authorised for this account and this product |
| Save on this device | Browser-local data separated by product and stable userID; guest drafts separate |
| Download a file | A file on the user's computer, using the product's actual supported format |

Browser storage is not an email account's cloud and is not the same as a downloaded file. Signing into accountB must never reveal accountA's private projects. Cloud authorisation is enforced server-side, not merely by hiding UI. Two-account tests are mandatory; a single account or prototype cannot establish that guarantee.

### OTP delays require evidence

The source investigation found that SPs maps multiple app/provider rate-limit causes to one generic warning. Several other products have similar10-request/60-second limiter configurations. The screenshot does not prove which limit was reached or that Supabase's free tier caused it. Audit actual deployed settings and redacted request evidence before changing limits. Preserve anti-abuse controls and show a real retry time when available.

The current requested flow remains registration credentials→registration OTP→account created→sign-in credentials→fresh sign-in OTP. An optional single verified registration/sign-in flow needs a separate owner decision; it is not silently substituted here.

## Validation and release boundary

The standalone design was exercised in Chromium: theme switching, wrong/right sample OTP, demo A/B project-list separation and390pxhorizontal bounds. This is prototype evidence only. No actual provider email, cloud authorisation, native project round trip, production mobile modal or two-user privacy test has been completed for this new rollout.

Choose the visual direction, then audit and finish one product before changing the next. Every product keeps its own code, content, assets, configuration and deployment. This repository folder is a specification and review package, not a shared production dependency.
