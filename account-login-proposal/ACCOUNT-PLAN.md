# HB account experience proposal

Status: design and investigation only. No product runtime, live account, email setting or database changed. Applies to every product, rolled out one repository at a time. SPs is a first investigation example, not the approved visual template.

## Interface

Three selectable directions in index.html: Glass, Midnight, Light. Compact ~420px panel, small brand mark and product name, sign-in/create tabs, email/password, show password, recovery. Separate code screen, resend countdown, visible back/close controls, accessible labels/keyboard and phone layout. Profile screen for display name/image and explicit sign-out. No giant branding banner. Keep the approved cinematic landing and native workspace intact.

Prototype is entirely synthetic/in-memory. It does not authenticate, send mail, upload images, or prove cloud privacy. Demo OTP is 123456. Switch demo users in Projects to see the intended separation. A production modal needs native dialog focus management, focus return, Escape and background inertness; the prototype is a standalone design page, not that modal implementation.

## Authentication and delay investigation

Preserve the owner's requested flow initially: registration credentials → registration OTP → account created → sign-in credentials → fresh sign-in OTP → signed in. Existing session refresh must not send email on every page load. An optional later simplification is a verified registration that also signs the user in, but this changes the requested flow and is not included by default.

Observed in SPs local source: cloudflare/adigun-account-worker.js maps Worker IP limit, email limit and provider HTTP429 to the same wait-and-retry error. src/app.js shows a generic warning. wrangler.account-preview.toml declares limit10/period60. Several other local product configurations have similar limits and generic messages. This is not a complete all-products audit or proof of their current deployed configurations.

The requested immediate registration-then-sign-in flow makes two email-code requests close together. Provider resend cooldown is a plausible contributor. The screenshot does not distinguish it from Worker limits, duplicated submissions or shared provider quotas. Do not attribute it to Supabase free tier without actual settings and redacted request evidence.

Next read-only audit: enumerate eligible product repositories from catalogue; record actual account endpoint and provider-project grouping, registration/sign-in/recovery transitions, session restore, browser persistence and server ownership policy. No secrets in output. For one owner-authorized real journey, correlate status, Retry-After (when present), safe request ID and sanitized server reason. Do not record email codes/passwords/tokens. Test duplicate clicks and frontend retries with synthetic providers, not bulk real mail.

Production UX: keep active challenge open, disable duplicate submissions, preserve provider expiry and retry time across reopen, expose exact server retry time when available, explain unknown temporary retry honestly, avoid guessing60seconds. Provide resend only when eligible and clear success/error. Separate safe internal metrics for app limiter, provider cooldown, mail quota, temporary outage. Do not expose whether another person's email exists. Preserve abuse controls; do not remove limits to hide the symptom.

Scale: 10000 registered users differs from10000 simultaneous code requests. Measure peak new sessions/minute, resend rates, provider/SMTP capacity, quota grouping across products and users sharing one IP. Test owned staging with fake mail/load harness before real capacity claims. Tune account/IP limits with anti-abuse and shared-network users in mind. Evaluate production email delivery and plan quotas based on measured provider settings; upgrading alone is not a proven fix. Shared infrastructure must not create dependencies on another product repository.

## Saving and account separation

Use consistent labels in every product: Save to my cloud; Save on this device; Download a file; Open a file. Show actual destination, unsaved/saving/saved/offline/error, last successful save and project owner. Never show Saved before durable acknowledgement. Keep genuine native product formats and save/reopen behavior.

Cloud ownership enforced server-side for every list/read/create/update/delete/upload by authenticated stable userID, productID and projectID. Never trust email, client-provided owner or frontend filtering. Two real accounts must prove A cannot list/open/overwrite/delete B's project, including direct IDs and storage objects. A synthetic UI demonstration is not this verification.

Device persistence/cache namespace includes product + stable userID (guest separate). On account change cancel requests, invalidate queries, discard stale responses, clear active project/profile/previews/session state, stop autosave and close subscriptions. Offline sessions retain their documented behavior but must never display previous-user data in a new account. Do not silently adopt a guest or previous-user project; ask which draft to import, with clear source and destination. Unsaved work requires a download/save/discard decision before sign-out; no accidental deletion. Browser-only device data cannot promise confidentiality from other people with OS/browser-profile access.

Downloads remain files on the user's computer after sign-out. Explicit file import is different from automatic cloud visibility; explain the distinction. Avatar files validate type/size, use per-user ownership policies and remove previous-user image state on sign-out.

## Sequential completion gate

1. Agree on visual direction and account/saving semantics using prototype.
2. Audit all eligible products read-only, with repository-by-repository evidence and consistent issue categories. Respect excluded repositories; coordinate active FIFA work.
3. Implement first product in its own repo, using actual backend/native project engine. Preserve existing approved content and cinematic controls. Publish a real website preview.
4. Verify real registration/login/recovery/OTP behavior, profile, account switching, owned project save/reopen, offline/guest behavior, two-account authorization and phone/accessibility. Record pending checks explicitly. Never certify cross-user privacy with only one account.
5. Run required original checks, normal merge/publisher, verify exact live source and real user behavior. Finish first product before starting changes in the next. Maintain a ledger.

Each product owns its code, assets, configuration and content. Distributing a design specification must not require loading runtime code from another product's repository/domain. Existing normal brand navigation links are not runtime dependencies.

## Separate University proposal

The full University plan and curriculum are saved separately in [HephzibahBehulahUniversity](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity). This folder is the cross-product account/login and saving proposal.
