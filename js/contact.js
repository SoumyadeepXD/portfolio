/*
 * Controls: Populates contact email, resume link, social links, footer, and handles copy-to-clipboard.
 * Safe to edit: Adjust clipboard copied duration; contact info lives in data/profile.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initContact = () => {
  const { $ } = window.UTILS;
  const profile = window.PROFILE || {};

  // Header & Footer identity
  const topMark = $('#topbar-mark');
  const footerName = $('#footer-name');
  const footerLoc = $('#footer-location');
  if (topMark && profile.name) topMark.textContent = profile.name;
  if (footerName && profile.name) footerName.textContent = profile.name;
  if (footerLoc && profile.location) footerLoc.textContent = profile.location;

  // Email copy button
  const emailBtn = $('#email-btn');
  const emailLabel = $('#email-btn-label');
  const email = profile.email || '';
  if (emailBtn && emailLabel && email) {
    emailLabel.textContent = email;
    let copyTimer = null;

    emailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      emailLabel.textContent = 'Copied';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        emailLabel.textContent = email;
      }, 2000);
    });
  }

  // Resume link
  const resumeBtn = $('#resume-btn');
  if (resumeBtn && profile.resumeUrl) {
    resumeBtn.href = profile.resumeUrl;
  }

  // Social links
  const socialWrap = $('#social-links');
  if (socialWrap && profile.links) {
    const entries = [
      { label: 'GitHub', url: profile.links.github },
      { label: 'LinkedIn', url: profile.links.linkedin },
      { label: 'LeetCode', url: profile.links.leetcode }
    ];
    socialWrap.textContent = '';
    entries.forEach((entry) => {
      if (!entry.url) return;
      const a = document.createElement('a');
      a.className = 'social-link';
      a.href = entry.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('data-magnetic', '');
      a.textContent = entry.label;
      socialWrap.appendChild(a);
    });
  }
};
