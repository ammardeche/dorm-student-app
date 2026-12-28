# Overnight work report: student app design refresh + BLIK prototype

Branch: `design/student-refresh` (from `develop` at `843d613`). **Nothing is committed or pushed.** All changes are uncommitted working-tree changes (plus a patch file, see section H).

## A. Design improvements

**New identity** (from the updated Splash / Onboarding / Home / Payments designs): deep navy gradient "hero" cards with a faint grid, indigo brand, one amber accent ("yours" / "you are here"), floating dark tab bar, serif display type for big numbers and headlines, white cards on a cool grey canvas.

**Global theme (single source of truth)**
- `src/theme/variables.scss`: new palette (ink `#0C0E24`, canvas `#F4F4F8`, navy gradient, amber `#F5A524`, status colors incl. "on dark" variants), radii, shadows, hero/splash gradients. Old token names are kept, only values changed, and new tokens were added.
- `src/tailwind.css`: every token is exposed as a Tailwind class (`bg-app-surface`, `text-paid`, `bg-overdue-bg`...). New utilities: `surface-hero`, `surface-card`, `font-display`, `eyebrow`.
- `src/theme/buttons.scss`: primary button is deep navy, outline variant, white button on dark hero cards.
- `src/global.scss`: toolbar/alert/toast/focus-ring styling, tabular digits.
- `src/theme/fonts.scss` + `src/assets/fonts/*`: **Instrument Serif** (SIL OFL licence file included), self-hosted. Downloaded with `npm pack` only to copy the font files. **No package was added to `package.json`.** Latin + Latin-Ext (Polish letters) included.
- **Root-cause fix:** Ionic's `typography.css` was loaded un-layered, so it beat Tailwind classes on `h1`-`h6` and `a` (the reason for the many `!` in templates). It is now imported in the low `ionic` layer in `tailwind.css`. Tailwind classes on headings now work. Existing `!` still work.
- No hardcoded hex colors are left in templates/TS/SCSS (the 49 files that had them now use tokens). The only exceptions: national flag colors (`flag.component`), and HTML *comments* in `invitation-detail.page.html` that document statuses.

**Screens restyled** (templates/styles only): splash, language, onboarding (3 slides), login (incl. error + loading), home (header, banner, balance card, stay card, quick actions, notifications, skeleton, error, no-stay), payments (summary, filter, rows, load-more, empty), payment detail, stay (hero, details, history, past stay), invitations (list, create, created, detail), problem reports (list, create, submitted, detail, empty, timeline), notifications (list, detail, empty), profile, personal info, change password, password changed, settings, more, tab bar, page header.

**Shared components restyled:** page-header (round back button, 32px title), segmented-control, text-field, alert, avatar (navy + amber ring), empty-state (serif title), info-note/tile, detail-list, payment-totals, loading-state, step-dots (unused now, see G).

**States:** error alert (soft red), field error ring, focus ring, skeletons on dark hero, empty states (serif title + tinted illustration), dialogs (`ion-alert`/toast global style), loading spinner.

## B. BLIK prototype (simulated)
- Entry: on **Payment details**, a "Pay with BLIK · DEMO" button appears for Pending and Overdue payments only.
- New route: `/tabs/payments/:id/blik` (added in `payments.routes.ts`, lazy loaded; nothing existing was changed).
- New page: `BlikPaymentPage` (`pages/blik-payment/`). Steps: enter 6-digit code → "Confirm in your banking app" (3 s timer, Cancel) → Accepted / Declined.
- Simulated: the whole bank. Code `000000` is declined, any other 6-digit code is accepted after 3 s. Non-digits are stripped, max 6 digits, Pay is disabled until 6 digits, timer is cleared on leave/cancel. A yellow "Prototype, no real payment" note is always visible.
- Amount/status come from the same `payments.mock.ts` that the existing detail page already uses.
- **Not simulated / not built:** creating a BLIK payment on the API, the bank callback / webhook, payment status change to Paid, receipt, 2-minute expiry countdown, retry limits, Polish translation.
- Future real integration needs: a backend endpoint (create BLIK charge with a payment provider such as Przelewy24/PayU/Stripe), a status polling or push channel, and then the status change would be done by the backend only after the provider confirms.

## C. Files changed (important ones)
(~90 files; `git diff --stat` for the full list)
- Theme: `src/theme/variables.scss`, `src/theme/buttons.scss`, `src/theme/fonts.scss` (new), `src/tailwind.css`, `src/global.scss`.
- Tab bar: `layout/tabs/tabs.page.{html,scss}`: floating dark pill with amber dot.
- Auth/onboarding: `splash`, `login`, `language`, `slides` pages (markup + scss).
- Home/payments/stay/invites/reports/notifications/profile/more: template and style class changes only.
- Small `.ts` edits (all style strings or imports, no logic): `home-banner`, `recent-notifications`, `payment-row`, `payments-summary`, `payment-look`, `report-timeline`, `alert`, `avatar`, `payment-totals`, `text-field` (class strings); `slides.page.ts` (removed the now-unused `StepDots` import); `payment-detail.page.ts` (added `RouterLink` import for the BLIK button); `payments.routes.ts` (added the BLIK route).

## D. New components
One new page component: **`BlikPaymentPage`** (the BLIK prototype screen). It is needed because the prototype is a new screen with its own route and its own small state machine; no existing page has this responsibility. It uses existing shared parts (`PageHeader`, `MoneyPipe`, `surface-*` styles). No other component was created. (The `surface-hero`/`surface-card` classes are CSS utilities, not components.)

## E. Functionality preservation
Services: **unchanged**. API endpoints / `api-*.ts` / models: **unchanged**. Backend integration: unchanged. Business logic: unchanged. Authentication and guards: unchanged. Navigation: unchanged except the **added** BLIK route (no existing route changed). Validation: unchanged (login/password/report/invitation forms keep the same controls and bindings).
Check: `git diff --name-only | grep -E "service|\.api\.|guard|interceptor|environment|models|package"` returned only `payments.routes.ts`. `src/app/core/` has no changes.
Template note: on the **login page** the error alert moved from the subtitle's place to above the form (same `errorMessage()` binding). The home page's hard-coded mock banner/data that you already had was left as it is.

## F. Testing (actual results)
- `ng build`: success, no errors/warnings (repeated after the last change).
- `ng lint --max-warnings 0` (ESLint): "All files pass linting."
- `prettier --check` on `src/**/*.{ts,html}`: it already failed on 52 files **before** my work (your WIP files). I compared the lists: **no new failures** (I formatted the 5 files that I had made fail).
- `ng test --no-watch`: 2 failed, 1 passed. **The same 2 fail on untouched `develop`** (`PageHeaderComponent` spec: required input `title` has no value; `RecentNotificationsComponent` spec: no `ActivatedRoute` provider). Not caused by this work, not fixed.
- Browser check (headless Chrome, 390×844, API mocked at network level): rendered splash, language, 3 slides, login, home, payments, payment detail, stay, stay detail/history/past stay, more, notifications + detail, invitations (list/new/created/detail), reports (list/new/submitted/detail), profile, personal info, settings, change password, password changed. All load without route errors.
- BLIK: code `123456` → waiting → "Payment accepted"; `000000` → "Payment declined"; letters stripped; Pay disabled until 6 digits; **0 network requests** during the whole flow.
- **Not verified:** a real device / Capacitor build (iOS/Android), safe-area/notch look, the real API (all data came from mocks/fixtures), dark mode, Polish translations of all screens, TalkBack/VoiceOver, e2e tests (`test:e2e` not run), `ng serve` in dev mode.

## G. Decisions that need your approval
1. **Fonts.** The design file uses Geist + Instrument Serif; its guideline page says Plus Jakarta Sans. I kept **Plus Jakarta Sans** for text (already installed) and added only the serif for big numbers/headlines (self-hosted, no dependency). Recommendation: keep it. Alternative: remove `font-display` usage.
2. **Primary button color.** Design screens use deep navy buttons, the guideline text says indigo. I used navy for buttons, indigo for links/active states. One token (`--btn-primary-bg`) changes it.
3. **Ionic typography layer change** (root-cause fix above). It is global. Recommendation: keep, and later remove the `!` suffixes you no longer need.
4. **Nothing committed or pushed**, as you asked tonight (this replaces the earlier "push a branch" plan). Recommendation: review the patch, then commit on `design/student-refresh`.
5. **Not removed, only recommended for removal:** `shared/ui/step-dots` (now unused), `payments.mock.ts` + mock data on home/detail/stay pages (still used), the `TODO` placeholders in `payment-detail.page.ts` ("TODO" is visible in the hero), duplicate `Page<T>` in `common.model.ts`, temporary `pageSize: 2` lines if still in `payment.service.ts`.
6. **Design items skipped** because they need data/logic: payment-detail "paid X days before due date" line, cost progress bar on reservation details, tab counter badges on the payments filter (your learning step), per-status invitation hero.
7. BLIK real integration needs a backend + payment provider decision (see section B).

## H. What to review / test tomorrow
1. Run `npm start`, log in with the real API and check each tab on a real phone (safe areas, tab bar over content, keyboard on login).
2. Look at the TODO texts on payment detail (they were there before).
3. Click "Pay with BLIK" on a pending payment; try `123456` and `000000`.
4. Check the Polish language on language/slides/login.
5. Decide items in section G.
6. Review the diff: `git diff` + the untracked files (`git status`). A full patch is attached as `student-design-refresh.patch` (apply with `git apply student-design-refresh.patch`, it also contains the new files and fonts).
