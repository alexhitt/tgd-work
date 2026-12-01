'use strict';

// Read ?affiliate= from URL (default: alex)
const params = new URLSearchParams(window.location.search);
const activeAffiliate = (params.get('affiliate') || 'alex').replace(/[^A-Za-z0-9_-]/g, '') || 'alex';

// 1. Password visibility toggles
document.querySelectorAll('[data-password-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = btn.closest('.input-with-action')?.querySelector('input');
    if (!input) return;
    const showing = input.type === 'text';
    input.type = showing ? 'password' : 'text';
    btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
  });
});

// 2. Step 1 Hero Video Toggle (Locked Nov 21 Ad <-> Nov 25 1:29 CRM/Booking cut)
const heroVideo = document.getElementById('step1-hero-video');
const videoButtons = [...document.querySelectorAll('[data-video-choice]')];
if (heroVideo && videoButtons.length) {
  videoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.videoSrc;
      const poster = btn.dataset.videoPoster;
      if (!src) return;
      videoButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      heroVideo.pause();
      heroVideo.setAttribute('poster', poster || '');
      const sourceEl = heroVideo.querySelector('source');
      if (sourceEl) sourceEl.setAttribute('src', src);
      heroVideo.load();
      heroVideo.play().catch(() => {});
    });
  });
}

// 3. Step 1 Sponsor Display & Preview Navigation to Step 2
const sponsorConfirm = document.getElementById('sponsor-confirmation');
if (sponsorConfirm) {
  sponsorConfirm.innerHTML = `<span aria-hidden="true">✓</span> You are registering under sponsor: <strong>${activeAffiliate}</strong>`;
}

const signupForm = document.querySelector('[data-integration="tgd-helmtrax-registration"]');
if (signupForm) {
  const goStep2 = () => {
    const siteInput = signupForm.querySelector('input[name="site_name"]');
    const firstInput = signupForm.querySelector('input[name="first_name"]');
    const rawHandle = (siteInput?.value || firstInput?.value || activeAffiliate).trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    const handle = rawHandle || activeAffiliate;
    window.location.href = `./upgrade/index.html?affiliate=${encodeURIComponent(handle)}`;
  };
  signupForm.addEventListener('submit', (e) => {
    if (signupForm.dataset.productionConnected !== 'true') {
      e.preventDefault();
      goStep2();
    }
  });
  document.querySelector('[data-preview-next]')?.addEventListener('click', goStep2);
}

// 4. Step 2 Dynamic Plan Selection & Feature Unlock Box
const TIER_DETAILS = {
  starter: {
    label: 'Upgrade to HelmTrax Starter ($25/mo)',
    title: 'What unlocks immediately on Starter ($25/mo)',
    bullets: [
      'Automated Email Campaigns, Audiences & Journeys (1,000 emails/mo, 100/day)',
      'Unlimited active booking events plus automated meeting workflows & forms',
      '25,000 CRM contacts, 50 GB storage, 50 AI-built sites/mo & GoHighLevel sync'
    ]
  },
  deluxe: {
    label: 'Upgrade to HelmTrax Deluxe ($39/mo)',
    title: 'What unlocks immediately on Deluxe ($39/mo)',
    bullets: [
      'Connect your own custom domain & remove "Powered by" branding',
      '50,000 CRM contacts & 2,500 emails/mo (250/day) with full campaign journeys',
      '250 GB storage, 150 AI-built sites/mo, 50 scheduled posts/mo & 1-year analytics'
    ]
  },
  pro: {
    label: 'Upgrade to HelmTrax Pro ($49/mo)',
    title: 'What unlocks immediately on Pro ($49/mo)',
    bullets: [
      '100,000 CRM contacts & 5,000 emails/mo (500/day) with full campaign journeys',
      'Unlimited Bio products/services, unlimited posts, members-only content & team calendar',
      '500 GB storage, 500 AI-built sites/mo, all-time analytics & Priority Support'
    ]
  }
};

const planRadios = [...document.querySelectorAll('input[name="plan"]')];
const upgradeBtnLabel = document.getElementById('upgrade-cta-label');
const unlockTitle = document.getElementById('unlock-box-title');
const unlockList = document.getElementById('unlock-box-list');

function renderSelectedTier(planKey) {
  const detail = TIER_DETAILS[planKey] || TIER_DETAILS.starter;
  planRadios.forEach((radio) => {
    radio.closest('.plan-option')?.classList.toggle('is-selected', radio.value === planKey);
  });
  if (upgradeBtnLabel) upgradeBtnLabel.textContent = detail.label;
  if (unlockTitle) unlockTitle.textContent = detail.title;
  if (unlockList) {
    unlockList.innerHTML = detail.bullets.map((b) => `<li>${b}</li>`).join('');
  }
}

if (planRadios.length) {
  planRadios.forEach((r) => {
    r.addEventListener('change', () => renderSelectedTier(r.value));
  });
  const checked = planRadios.find((r) => r.checked)?.value || 'starter';
  renderSelectedTier(checked);
}

// Step 2 Checkout Preview Status
const checkoutForm = document.querySelector('[data-integration="tgd-helmtrax-checkout"]');
const checkoutStatus = document.querySelector('[data-checkout-status]');
if (checkoutForm && checkoutForm.dataset.productionConnected !== 'true') {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const chosen = planRadios.find((r) => r.checked)?.value || 'starter';
    if (checkoutStatus) {
      checkoutStatus.textContent = `Preview mode: HelmTrax ${chosen.charAt(0).toUpperCase() + chosen.slice(1)} routes to TGD server-side checkout with affiliate=${activeAffiliate}.`;
    }
  });
}

document.getElementById('continue-free-btn')?.addEventListener('click', () => {
  if (checkoutStatus) {
    checkoutStatus.textContent = `Preview mode: Continues directly into the affiliate's HelmTrax Free dashboard (upgrade available anytime inside Account > Billing).`;
  }
});

// 5. Step 2 Personalized Share URL & Copy Button
const affiliateInput = document.getElementById('affiliate-link');
const copyBtn = document.querySelector('[data-copy-url]');
const copyStatus = document.querySelector('[data-copy-status]');

if (affiliateInput) {
  affiliateInput.value = `https://thegreatdiscovery.com/helmtrax/free?affiliate=${activeAffiliate}`;
}

if (copyBtn && affiliateInput) {
  copyBtn.addEventListener('click', async () => {
    const val = affiliateInput.value.trim();
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      affiliateInput.focus();
      affiliateInput.select();
      document.execCommand('copy');
    }
    copyBtn.textContent = 'Copied!';
    if (copyStatus) copyStatus.textContent = 'Your personal HelmTrax funnel link is copied — ready to paste into a HelmTrax Tracked Link or email.';
    setTimeout(() => { copyBtn.textContent = 'Copy URL'; }, 1800);
  });
}
