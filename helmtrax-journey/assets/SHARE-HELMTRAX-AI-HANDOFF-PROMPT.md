# AI Implementation Handoff Prompt — Share HelmTrax (7-Step Onboarding & Duplication Funnel)

> **How to use this prompt:** Copy everything below the line and paste it into your engineering team's AI coding assistant (Claude Code, Cursor, Codex, ChatGPT, etc.) inside the HelmTrax codebase. It will inspect what is already built and ask clarifying integration questions **before** writing code or launching anything live.

---

You are assisting Robert Proctor and Saim's engineering team with integrating The Great Discovery's **7-Step HelmTrax Onboarding & Duplication Funnel ("Share HelmTrax")** into the existing HelmTrax application.

## CRITICAL RULE — INSPECT & CONFIRM BEFORE CHANGING OR LAUNCHING ANYTHING

**Do NOT edit files, run migrations, modify live email Journeys, or enable automations yet.**

This handoff specification was written from the product/marketing side without direct visibility into your private HelmTrax codebase, database schema, or live Journey builder settings. Token names (like `{{member_username}}`), event names (like `setup_completed`), and checklist counts below are **logical specifications**, NOT guaranteed literal names in your repo.

Your job happens in **two strict phases**:
1. **Inspect first:** Check what is already built in this repository and live HelmTrax configuration.
2. **Ask clarifying & confirmation questions first:** Surface every mismatch, existing partial build, and open integration decision for Robert, Saim, and Alex Hitt (TGD) to confirm **before** you write code or launch anything.

---

## 1. Business Goal & Reference Kit

- **Project Lead:** Alex Hitt, VP of Marketing, The Great Discovery (assigned by Tim Taylor to lead the HelmTrax onboarding journey implementation).
- **Core Objective:** Turn HelmTrax's existing onboarding (Steps 1–6 + 1-click Gmail/Microsoft top-contact import) into a **self-perpetuating duplication loop** by adding **Step 7 ("Share HelmTrax")** as the final onboarding completion gate, backed by **3 email flows (8 core emails)** and **1 new referral token**.
- **Interactive Kit & Visual Walkthroughs (Human Reference):**
  - Web Development Handoff Kit (47s overview video, 90s Mermaid screenshot chart walkthrough, 12-slide deck, interactive map, emails, spec & covers): https://alexhitt.github.io/tgd-work/helmtrax-journey/
  - Google Drive Backup Folder (MP4s, Mermaid JPG/MMD, docs & 4 cover JPGs): https://drive.google.com/drive/folders/16b0Wfv6uRwGi4mWbT2w1rSEqapI6mzRX

---

## 2. Target Scope (Two Phases)

### Phase 1 — Immediate Launch (Zero New TGD Webhooks Required)
  1. Attach the 4 HelmTrax setup video cover images to their respective in-app video pages (included in Covers tab + email attachments).
  2. Add 1 new merge token — {{member_username}} — to the Step 7 invite editor (never falling back to tgd1).
  3. Activate Step 7 ('Share HelmTrax') with Email 3A, 1–25 Free top-contact picker (50–100+ on Starter+), and live 3-link preview.
  4. Load Emails 1A, 1B, and 1C into the existing Incomplete Setup Journey pointing to member-admin/setup and evergreen thegreatdiscovery.com/calendar.
  5. Alex runs a quick live test signup across an active account as soon as Phase 1 is live.

### Phase 2 — Follow-Up
  1. Michael (TGD) mounts the Step 2 welcome page with a one-click Upward SSO setup button and confirms upgrade billing sync between thegreatdiscovery.com/helmtrax and HelmTrax.
  2. Robert & Saim enable Flow 2 paid upgrade emails (2A–2B after Step 7) and Flow 3 automated follow-up (3B–3C active on Starter+, previewed as an upgrade unlock on Free).
  3. Suppress Weekly Engagement Score emails during Days 0–6 so new members get a clean Week-1 onboarding experience.
  4. Optional polish before the holiday break (Dec 25–27 / Jan 1–3): cross-tenant auto-exit when a prospect signs up + optional 1-email checkout nudge + standalone Jan 12 pricing broadcast.

### Logical Merge Tokens (Map to Your Real Template Engine Syntax)
  - `{{recipient_first_name}}` (Live): Greeting across all 3 flows (fallback: there).
  - `{{member_first_name}}` (Live): Member sign-off on Flow 3 contact emails.
  - `{{member_bio_url}}` (Live): Member profile page on Flow 3 (verified in Step 7 live preview).
  - `{{scheduling_link}}` (Live): Member booking calendar link on Flow 3 (verified in Step 7 live preview).
  - `{{member_username}}` (ADD (ONLY 1 NEW)): Powers referral funnel (?affiliate={{member_username}}) and member calendar link. Never fall back to tgd1.

---

## 3. Non-Negotiable Brand, Attribution & Safety Guardrails (Fixed)

Keep these rules intact regardless of internal schema differences:
1. **Brand naming:** First reference in all member-facing and prospect-facing emails must read **"HelmTrax from The Great Discovery"**. Never include underlying white-label vendor names or third-party competitor names in member/prospect copy.
2. **Free-account wording:** Primary free CTA must say **"Create your free account"** — never promise perpetual or lifetime free guarantees.
3. **Referral attribution integrity:** Never fall back the member referral username token to `tgd1` or any hardcoded/admin slug. If a member's TGD referral username is missing or unlinked, block the Step 7 send with a clear prompt so they never send misattributed invites.
4. **Evergreen URLs only:** Use `https://thegreatdiscovery.com/calendar` in company emails and `https://thegreatdiscovery.com/calendar?affiliate={{member_username}}` in Email 3B. Never hardcode single-event calendar links or hardcoded affiliate handles.
5. **Keep evergreen drips date-free:** Never hardcode promotional cutoff dates (like January 15) inside evergreen Flow 2 emails; date-bound notices belong only in a separate one-time broadcast.

---

## 4. STEP 1 FOR YOU (AI) — Inspect These 8 Areas Before Assuming Anything

Inspect the codebase, database models, Journey definitions, and config files for each of the following and note exact file paths/names you find:

1. **Existing Step 7 / Share UI Progress:** Check whether any Step 7 screen, wizard step, modal, or invite email template was already started (for example after Dec 9). List what already exists vs. what still needs to be updated or built.
2. **Setup Checklist & Completion Flag (`6` steps vs. `17` items):** Check how setup progress is tracked (e.g., 6-step wizard vs. 17-item setup progress checklist in `member-admin/setup`) and how `setup_completed` is computed today. Identify what happens to existing partially onboarded users if Step 7 becomes the completion gate.
3. **Real Merge-Token Syntax & Data Sources:** Check the exact variable syntax your email/Journey renderer parses (e.g., `{{var}}`, `{var}`, `%var%`, Liquid, Blade, Handlebars) and where each of the 5 logical values lives (`recipient_first_name`, `member_first_name`, `member_bio_url`, `scheduling_link`, and the member's TGD affiliate username/slug). Verify whether the member's TGD referral username is already stored in HelmTrax or must be synced/fetched from TGD.
4. **Free Tier Send Limits & Contact Picker (`1–25` vs. `50–100+`):** Check how Free plan send caps (25 emails/day, 300/month) are enforced in the CRM, how Gmail/Microsoft top-contact selection currently works, and what UI behavior is cleanest when a Free user selects 1–25 contacts vs. tries to select 50–100+ (upgrade prompt to Starter).
5. **Existing Incomplete Setup Journey (Flow 1):** Locate the existing Incomplete Setup Journey. Inspect its exact trigger, wait intervals (`T+0`, `+24h`, `Day +4`), exit/stop condition, sender address/reply-to, unsubscribe handling, and how editing copy/timing affects users already mid-sequence.
6. **Plan Upgrade URL & Billing/Commission Sync (Flow 2):** Compare how plan upgrades flow through `https://thegreatdiscovery.com/helmtrax` vs. HelmTrax's internal billing route (`member-admin/billing`). Verify whether a TGD checkout upgrade automatically updates the member's plan status in HelmTrax (so Flow 2 stops cleanly) while preserving TGD affiliate commissions.
7. **Phase 2 Automation & Suppression Capabilities (Flow 2, Flow 3 & Week 1 Hygiene):** Check whether the current Journey/CRM engine supports:
   - Enrolling members into Flow 2 (`2A` +1 hr, `2B` Day +4) when setup completes AND plan is still Free, with immediate exit on upgrade.
   - Auto-enrolling Step 7 recipients into Flow 3 follow-ups (`3B` Day +3, `3C` Day +7) sent from the member's CRM for Starter+ accounts while showing a locked upgrade preview for Free accounts.
   - Suppressing Weekly Engagement Score emails during Days 0–6 after signup.
   - Optional Phase 2 polish: cross-tenant detection to exit a prospect from Flow 3 once they create a free HelmTrax account.
8. **Day-0 Authentication & SSO Redirect Handoff:** Check how a brand-new user coming from `https://thegreatdiscovery.com/funnel/helmtrax` logs into `https://thegreatdiscovery.page/member-admin/setup` today (Phase 1) vs. what is needed for a one-click SSO button on the TGD Step 2 welcome page (Phase 2).

---

## 5. STEP 2 FOR YOU (AI) — Output This Clarification & Confirmation Report First

After inspecting the codebase, **STOP before editing or launching** and reply to Robert & Saim with these 4 concise sections:

1. **What Is Already Built vs. What Needs Wiring** — Grounded in real files, routes, database columns, and Journey configs you found (no guesses).
2. **Exact Token & Trigger Mapping Table** — Map our 5 logical tokens and 3 flow triggers/exits to your real variable names and event hooks, flagging any missing field (especially the TGD referral username).
3. **Clarifying Questions Before We Build or Launch** — Ask **only** the questions the codebase could not answer, split clearly into:
   - **A. Decisions for Robert & Saim** (e.g., merge into existing Step 7 branch or replace; how existing mid-setup members should be treated; Free 1–25 enforcement UX; Starter+ Flow 3 enrollment mechanics; exact place for the 4 video cover JPGs).
   - **B. Confirmations to Send Back to Alex Hitt / Michael (TGD)** (e.g., confirming `thegreatdiscovery.com/helmtrax` vs. `member-admin/billing` sync for affiliate commissions; missing TGD username sync if not already stored; Phase 2 SSO redirect parameters; confirming a test account for Alex's end-to-end QA).
4. **Proposed Safe Integration & Verification Plan** — Concrete step-by-step Phase 1 plan (and Phase 2 follow-up) plus a single-account test checklist, waiting for explicit approval before making changes.

---

## 6. Appendix — Complete Approved Copy (All 8 Core Emails + 2 Optional Add-Ons)

*(Map all logical `{{...}}` placeholders to your actual template engine syntax verified in Step 1.)*

### Flow 1: Finish Setup (Phase 1 · Immediate (Target Thu–Fri, Dec 17–18))
- Direction: Platform -> New Free Member
- Logical Trigger: New member creates a free HelmTrax account (plugs into the existing Incomplete Setup Journey).
- Logical Exit: Stops automatically the moment setup_completed == true (Step 7 sent).
#### Email 1A — Right Away (T+0)
Subject: Your free HelmTrax account is ready
```text
Hi {{recipient_first_name}},

Welcome to HelmTrax from The Great Discovery. Your free workspace is ready.

Finish your setup in about 10 minutes right here:
https://thegreatdiscovery.page/member-admin/setup

Inside Setup Progress you will:
- Turn on your profile page so people have one link to your work
- Connect your email and calendar so bookings never double up
- Turn on your booking link
- Pull in your closest contacts and finish Step 7

Prefer to walk through it live with us? Find our upcoming live HelmTrax training sessions on The Great Discovery calendar:
https://thegreatdiscovery.com/calendar

See you inside,
The Great Discovery Team
```
#### Email 1B — Day +1 (24 Hours)
Subject: Need a quick hand finishing HelmTrax setup?
```text
Hi {{recipient_first_name}},

Most people pause in one of two places when setting up a new system: connecting email and calendar, or turning on a booking link.

When you connect Gmail or Microsoft inside HelmTrax, we take safe, approved actions to keep your contacts and schedule organized on your behalf. You stay in control and can disconnect anytime.

Pick up right where you left off here:
https://thegreatdiscovery.page/member-admin/setup

Or skip doing it alone and join a live HelmTrax setup session from our events calendar:
https://thegreatdiscovery.com/calendar

The Great Discovery Team
```
#### Email 1C — Day +4
Subject: Want to set up HelmTrax live with us?
```text
Hi {{recipient_first_name}},

If you have not had time to finish your free HelmTrax setup yet, come knock it out live on one of our upcoming training sessions.

View upcoming live HelmTrax sessions and add one to your calendar here:
https://thegreatdiscovery.com/calendar

In one short session you can leave with a live profile page, a working booking link, and your closest contacts organized in your CRM.

Want to finish on your own right now? Open your setup checklist here:
https://thegreatdiscovery.page/member-admin/setup

The Great Discovery Team
```
### Flow 2: Upgrade to Paid (Phase 2 · Follow-Up (Dec 18–23))
- Direction: Platform -> Member Who Completed Setup (Still Free)
- Logical Trigger: setup_completed == true AND plan == free.
- Logical Exit: Stops automatically as soon as the member upgrades to Starter, Deluxe, or Pro.
#### Email 2A — +1 Hour after Step 7
Subject: Your invites are out: put follow-up on autopilot
```text
Hi {{recipient_first_name}},

Your HelmTrax setup is complete and your first invites are out.

Here is the simple difference as replies start coming in:
- On HelmTrax Free ($0), you send manually up to 25 emails a day (300/mo), with 1 active booking event and no automated follow-up journeys.
- On HelmTrax Starter ($25/mo pre-launch monthly rate), you unlock automated Email Campaigns and Journeys (1,000 emails/mo) so your contacts get timed follow-ups automatically, plus unlimited active booking events, workflows, 25,000 contacts, and 90-day analytics.

Lock in pre-launch monthly pricing while it is open:
https://thegreatdiscovery.com/helmtrax

Want to see automated Journeys walked through live? Check upcoming sessions on the TGD calendar:
https://thegreatdiscovery.com/calendar

The Great Discovery Team
```
#### Email 2B — Day +4 after Step 7
Subject: Compare HelmTrax Starter, Deluxe, and Pro
```text
Hi {{recipient_first_name}},

When you are ready to reach more than 25 contacts a day or put follow-up on autopilot, here is what each paid HelmTrax plan adds while pre-launch monthly pricing is open:

- Starter ($25/mo): Automated Email Campaigns and Journeys (1,000 emails/mo), unlimited active booking events and workflows, 25,000 contacts, 50 GB video and 50 GB file storage.
- Deluxe ($39/mo): Connect your own domain, remove platform branding, 50,000 contacts, 2,500 emails/mo, 250 GB storage, scheduled messages and AI summaries.
- Pro ($49/mo): 100,000 contacts, 5,000 emails/mo, 500 GB storage, up to 3 account admins, all-time analytics, and priority support.

Upgrade when you need more:
https://thegreatdiscovery.com/helmtrax

Bring any plan questions to a live HelmTrax session on our calendar:
https://thegreatdiscovery.com/calendar

The Great Discovery Team
```
### Flow 3: Share & Follow Up (3A Phase 1 · 3B–3C Phase 2 (Starter+))
- Direction: Member's HelmTrax CRM -> Their Imported Contacts
- Logical Trigger: Step 7 send (3A sends immediately on Free up to 25 contacts; 3B & 3C auto-run on Starter+ and preview as an upgrade feature on Free).
- Logical Exit: When a contact creates a free account, they enter Flow 1 -> Flow 2 automatically. Includes a polite skip line until cross-tenant auto-exit activates in Phase 2.
#### Email 3A — Step 7 Immediate (Free + Paid)
Subject: A free tool I am using
```text
Hi {{recipient_first_name}},

I just set up HelmTrax from The Great Discovery. It keeps track of my contacts, lets people book time with me, and puts everything I do behind one link, at no cost.

I thought you might want to try it too. Create your free account here:
https://thegreatdiscovery.com/funnel/helmtrax/routing?affiliate={{member_username}}

See my page: {{member_bio_url}}
Book a time with me: {{scheduling_link}}

{{member_first_name}}
```
#### Email 3B — Day +3 (Starter+ Auto / Free Preview)
Subject: Quick follow-up on that free tool + live walkthroughs
```text
Hi {{recipient_first_name}},

Sending one quick follow-up in case my last note got buried. (If you already set up your free account, skip this and grab a time on my calendar below if you want a quick walkthrough.)

With HelmTrax from The Great Discovery, you can keep track of up to 5,000 contacts, build 5 websites, and share one booking link at no cost. And it already works with AI.

Create your free account here:
https://thegreatdiscovery.com/funnel/helmtrax/routing?affiliate={{member_username}}

Want to see live walkthroughs and events first? Check out the live calendar here:
https://thegreatdiscovery.com/calendar?affiliate={{member_username}}

See my page: {{member_bio_url}}
Book a time with me: {{scheduling_link}}

{{member_first_name}}
```
#### Email 3C — Day +7 (Starter+ Auto / Free Preview)
Subject: Leaving my links here anytime you need them
```text
Hi {{recipient_first_name}},

Last quick note so I do not crowd your inbox. Leaving all three links in one spot if you want to cancel a few subscriptions later or test HelmTrax when you have 10 minutes.

Create your free account anytime:
https://thegreatdiscovery.com/funnel/helmtrax/routing?affiliate={{member_username}}

See my page: {{member_bio_url}}
Book a time with me: {{scheduling_link}}

{{member_first_name}}
```

### Optional Standalone Add-Ons (Outside Evergreen Drips — Do Not Activate Without Explicit Confirmation)

#### Standalone 1-Time Broadcast (Jan 12 — Outside Evergreen Drips)
- When: Schedule separately once leadership confirms the Jan 15 pre-launch cutoff date
- Subject: Three days left for HelmTrax pre-launch monthly pricing
```text
Hi {{recipient_first_name}},

Quick reminder before HelmTrax pre-launch rates adjust on January 15, 2027.

Your Free workspace stays free with no card needed. If you plan to use automated Email Campaigns, Journeys, unlimited booking events, or your own domain this year, subscribing before January 15 locks in your pre-launch monthly rate for life:

- Starter: $25/mo (moves to $39/mo on Jan 15)
- Deluxe: $39/mo (moves to $59/mo on Jan 15)
- Pro: $49/mo (moves to $79/mo on Jan 15)

Review plans here:
https://thegreatdiscovery.com/helmtrax

The Great Discovery Team
```
#### Optional Phase 2 Checkout Reminder (1 Email Max)
- When: Enable only if TGD wires a checkout.started webhook (suppressed if Flow 1 emailed within 12h)
- Subject: Your HelmTrax upgrade is waiting whenever you are ready
```text
Hi {{recipient_first_name}},

Looks like you stepped away before finishing your HelmTrax upgrade.

Pre-launch monthly rates are still open with no long-term lock-in (Starter $25/mo, Deluxe $39/mo, Pro $49/mo). You can finish anytime here:
https://thegreatdiscovery.com/helmtrax

Have a question before upgrading? Check our live sessions on the TGD calendar:
https://thegreatdiscovery.com/calendar

The Great Discovery Team
```
