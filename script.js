/* ============================================
   VINTAGE LOVE LETTER — script.js
   Handles: particles, seal click, scene transition
============================================ */

(function () {
  'use strict';

  // ─── DOM REFS ────────────────────────────────
  const envelope      = document.getElementById('envelope');
  const waxSeal       = document.getElementById('waxSeal');
  const envFlap       = document.getElementById('envFlap');
  const hintText      = document.getElementById('hintText');
  const envelopeScene = document.getElementById('envelopeScene');
  const letterScene   = document.getElementById('letterScene');
  const particlesEl   = document.getElementById('particles');

  // ─── STATE ───────────────────────────────────
  let opened = false;

  // ─── PARTICLES ───────────────────────────────
  function createParticles() {
    const count = 30;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';

      // Random position
      const x = Math.random() * 100;
      const y = Math.random() * 100 + 20; // start lower

      // Random timing
      const dur   = (4 + Math.random() * 6).toFixed(2) + 's';
      const delay = (Math.random() * 8).toFixed(2) + 's';

      p.style.cssText = `
        left: ${x}%;
        top:  ${y}%;
        --dur:   ${dur};
        --delay: ${delay};
        width:  ${1 + Math.random() * 3}px;
        height: ${1 + Math.random() * 3}px;
        opacity: 0;
      `;

      particlesEl.appendChild(p);
    }
  }

  // ─── OPEN ENVELOPE ───────────────────────────
  function openEnvelope() {
    if (opened) return;
    opened = true;

    // Disable further clicks
    waxSeal.style.pointerEvents = 'none';
    hintText.style.opacity = '0';

    // 1. Flap opens
    envelope.classList.add('open');

    // 2. After flap animates, transition to letter
    setTimeout(function () {
      // Fade out envelope scene
      envelopeScene.classList.add('hidden');

      // Fade in letter scene
      setTimeout(function () {
        letterScene.classList.remove('hidden');
      }, 300);

    }, 900); // wait for flap animation
  }

  // ─── SEAL CLICK ──────────────────────────────
  waxSeal.addEventListener('click', openEnvelope);
  waxSeal.addEventListener('touchstart', function (e) {
    e.preventDefault();
    openEnvelope();
  }, { passive: false });

  // ─── SUBTLE ENVELOPE HOVER PARALLAX ──────────
  document.addEventListener('mousemove', function (e) {
    if (opened) return;

    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx; // -1 to 1
    const dy = (e.clientY - cy) / cy;

    envelope.style.transform = `
      translateY(-4px)
      rotateY(${dx * 3}deg)
      rotateX(${-dy * 2}deg)
    `;
  });

  document.addEventListener('mouseleave', function () {
    envelope.style.transform = '';
  });

  // ─── INIT ────────────────────────────────────
  createParticles();

})();