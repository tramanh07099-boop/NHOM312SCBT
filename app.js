const prefersReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const isLowEndDevice = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.deviceMemory && navigator.deviceMemory <= 2);
if (prefersReducedMotion || isLowEndDevice) {
  document.body.classList.add('reduce-motion');
}

function handleAvatarError(imgEl, initials, bgColor, fallbackUrl = '') {
  if (!imgEl) return;
  if (fallbackUrl && !imgEl.dataset.cdnTried) {
    imgEl.dataset.cdnTried = 'true';
    imgEl.src = fallbackUrl;
    return;
  }
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = 'true';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
    <rect width="200" height="200" fill="${bgColor}"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="72">${initials}</text>
  </svg>`;
  imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function bindMemberNavigation(el, member) {
  el.tabIndex = 0;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', `Xem trang cá nhân ${member.shortName}`);
  el.onclick = () => showMemberView(member.viewId);
  el.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showMemberView(member.viewId);
    }
  };
}

function createMemberAvatarImg(member) {
  const img = document.createElement('img');
  img.src = member.avatar;
  img.alt = member.shortName;
  img.onerror = () => handleAvatarError(img, member.initials, member.color, member.fallbackUrl);
  return img;
}

function populateMemberAvatars() {
  const byKey = Object.fromEntries(MEMBERS_DATA.map(m => [m.key, m]));
  document.querySelectorAll('img.member-avatar-img').forEach(img => {
    const m = byKey[img.dataset.memberKey];
    if (!m) return;
    img.src = m.avatar;
    img.onerror = () => handleAvatarError(img, m.initials, m.color, m.fallbackUrl);
  });

  const stack = document.getElementById('heroAvatarStack');
  if (stack) {
    stack.innerHTML = '';
    const hoverNameEl = document.createElement('span');
    hoverNameEl.className = 'tilt-hover-name';

    MEMBERS_DATA.forEach(m => {
      const img = createMemberAvatarImg(m);
      bindMemberNavigation(img, m);
      img.addEventListener('mouseenter', () => { hoverNameEl.textContent = m.shortName; });
      img.addEventListener('mouseleave', () => { hoverNameEl.textContent = ''; });
      img.addEventListener('focus', () => { hoverNameEl.textContent = m.shortName; });
      img.addEventListener('blur', () => { hoverNameEl.textContent = ''; });
      stack.appendChild(img);
    });
    stack.appendChild(hoverNameEl);
  }

  const membersGrid = document.getElementById('membersGrid');
  if (membersGrid) {
    membersGrid.innerHTML = '';
    MEMBERS_DATA.forEach(m => {
      const article = document.createElement('article');
      article.className = 'member-card';
      article.style.setProperty('--m-color', m.color);
      article.style.setProperty('--m-glow', m.glow);
      bindMemberNavigation(article, m);

      const wrap = document.createElement('div');
      wrap.className = 'member-avatar-wrap';
      wrap.appendChild(createMemberAvatarImg(m));

      const h3 = document.createElement('h3');
      h3.textContent = m.name;
      const p = document.createElement('p');
      p.textContent = m.role;
      const span = document.createElement('span');
      span.className = 'member-explore';
      span.textContent = 'Xem trang cá nhân →';

      article.append(wrap, h3, p, span);
      membersGrid.appendChild(article);
    });
  }
}

function populateMemberProfiles() {
  const byKey = Object.fromEntries(MEMBERS_DATA.map(m => [m.key, m]));

  // 1. Trâm Anh
  const ta = byKey['tram-anh'];
  if (ta) {
    const nameEl = document.getElementById('tramAnhDisplayName');
    const badgeEl = document.getElementById('tramAnhBadge');
    const statsEl = document.getElementById('tramAnhStatsContainer');
    if (nameEl) nameEl.textContent = ta.displayName;
    if (badgeEl) badgeEl.textContent = ta.badgeText;
    if (statsEl) {
      statsEl.innerHTML = '';
      const heading = document.createElement('div');
      heading.className = 'cyber-stats-heading';
      heading.textContent = ta.statsHeader;
      statsEl.appendChild(heading);

      (ta.details || []).forEach(item => {
        const row = document.createElement('div');
        row.className = 'cyber-stat-row';
        const lbl = document.createElement('span');
        lbl.className = 'cyber-stat-label';
        lbl.textContent = item.label;
        const val = document.createElement('span');
        val.className = `cyber-stat-val${item.tone ? ' tone-' + item.tone : ''}`;
        val.textContent = item.value;
        row.append(lbl, val);
        statsEl.appendChild(row);
      });
    }
  }

  // 2. Hồng Giang
  const hg = byKey['hong-giang'];
  if (hg) {
    const nameEl = document.getElementById('hongGiangDisplayName');
    const badgeEl = document.getElementById('hongGiangBadge');
    const ticketEl = document.getElementById('hongGiangTicketContainer');
    if (nameEl) nameEl.textContent = hg.displayName;
    if (badgeEl) badgeEl.textContent = hg.badgeText;
    if (ticketEl) {
      ticketEl.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'cinema-ticket-head';
      const [leftTxt, rightTxt] = hg.ticketHeader || ['VIP GOLDEN TICKET', '★★★★★ PREMIERE'];
      const s1 = document.createElement('span');
      s1.textContent = leftTxt;
      const s2 = document.createElement('span');
      s2.textContent = rightTxt;
      head.append(s1, s2);

      const grid = document.createElement('div');
      grid.className = 'cinema-details-grid';
      (hg.details || []).forEach(item => {
        const cell = document.createElement('div');
        const lbl = document.createElement('span');
        lbl.className = 'cinema-detail-label';
        lbl.textContent = item.label;
        const val = document.createElement('span');
        val.className = `cinema-detail-val${item.tone ? ' tone-' + item.tone : ''}`;
        val.textContent = item.value;
        cell.append(lbl, val);
        grid.appendChild(cell);
      });
      ticketEl.append(head, grid);
    }
  }

  // 3. Khánh Ngọc
  const kn = byKey['khanh-ngoc'];
  if (kn) {
    const nameEl = document.getElementById('khanhNgocDisplayName');
    const badgeEl = document.getElementById('khanhNgocBadge');
    const capInput = document.getElementById('polaroidCaptionInput');
    const detailsBox = document.getElementById('khanhNgocDetailsBox');
    if (nameEl) nameEl.textContent = kn.displayName;
    if (badgeEl) badgeEl.textContent = kn.badgeText;
    if (capInput && kn.defaultCaption) {
      capInput.value = kn.defaultCaption;
      khanhNgocState.caption = kn.defaultCaption;
    }
    if (detailsBox) {
      detailsBox.innerHTML = '';
      (kn.details || []).forEach(item => {
        const line = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = `${item.label} `;
        line.append(strong, document.createTextNode(item.value));
        detailsBox.appendChild(line);
      });
    }
  }

  // 4. Bảo Linh
  const bl = byKey['bao-linh'];
  if (bl) {
    const nameEl = document.getElementById('baoLinhDisplayName');
    const badgeEl = document.getElementById('baoLinhBadge');
    const detailsBox = document.getElementById('baoLinhDetailsBox');
    if (nameEl) nameEl.textContent = bl.displayName;
    if (badgeEl) badgeEl.textContent = bl.badgeText;
    if (detailsBox) {
      detailsBox.innerHTML = '';
      (bl.details || []).forEach(item => {
        const row = document.createElement('div');
        row.className = 'art-detail-row';
        const lbl = document.createElement('span');
        lbl.className = 'art-detail-label';
        lbl.textContent = item.label;
        const val = document.createElement('span');
        val.className = `art-detail-val${item.tone ? ' tone-' + item.tone : ''}`;
        val.textContent = item.value;
        row.append(lbl, val);
        detailsBox.appendChild(row);
      });
    }
  }

  // 5. Phúc Khang
  const pk = byKey['phuc-khang'];
  if (pk) {
    const nameEl = document.getElementById('phucKhangDisplayName');
    const badgeEl = document.getElementById('phucKhangBadge');
    const detailsBox = document.getElementById('phucKhangDetailsBox');
    if (nameEl) nameEl.textContent = pk.displayName;
    if (badgeEl) badgeEl.textContent = pk.badgeText;
    if (detailsBox) {
      detailsBox.innerHTML = '';
      (pk.details || []).forEach(item => {
        const row = document.createElement('div');
        row.className = 'bio-detail-row';
        const lbl = document.createElement('span');
        lbl.className = 'bio-detail-label';
        lbl.textContent = item.label;
        const val = document.createElement('span');
        val.className = `bio-detail-val${item.tone ? ' tone-' + item.tone : ''}`;
        val.textContent = item.value;
        row.append(lbl, val);
        detailsBox.appendChild(row);
      });
    }
  }
}

function populateAssignmentsGrid() {
  const grid = document.getElementById('assignmentGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ASSIGNMENTS_DATA.forEach(item => {
    const viewId = `view-bai-${item.num}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hw-card';
    btn.style.setProperty('--card-accent', item.accent);
    btn.dataset.view = viewId;
    btn.onclick = () => showMemberView(viewId);

    const top = document.createElement('div');
    top.className = 'hw-top';
    const numSpan = document.createElement('span');
    numSpan.className = 'hw-num';
    numSpan.textContent = `Bài ${item.num}`;
    const statusSpan = document.createElement('span');
    statusSpan.className = 'hw-status';
    statusSpan.textContent = 'Sẵn sàng';
    top.append(numSpan, statusSpan);

    const h3 = document.createElement('h3');
    h3.textContent = item.title;

    const footer = document.createElement('div');
    footer.className = 'hw-footer';
    const openSpan = document.createElement('span');
    openSpan.className = 'btn-open-hw';
    openSpan.textContent = 'Mở bài →';
    footer.appendChild(openSpan);

    btn.append(top, h3, footer);
    grid.appendChild(btn);
  });
}

// ==========================================================================
// 2. HOME STARFIELD & METEOR LOOP (HỖ TRỢ KHUNG HÌNH TĨNH KHI REDUCED-MOTION)
// ==========================================================================
let homeSpaceRAF = null;
let homeSpaceCleanup = null;

function startHomeSpaceLoop() {
  if (homeSpaceRAF || currentActiveView !== 'home') return;
  const cvs = document.getElementById('homeSpaceCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  let w = window.innerWidth;
  let h = window.innerHeight;
  let shootingStar = null;
  const mouse = { x: -9999, y: -9999 };
  const starColors = ['rgba(199, 210, 254, ', 'rgba(125, 211, 252, ', 'rgba(244, 114, 182, ', 'rgba(255, 255, 255, '];

  function buildStars() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, isLowEndDevice ? 1.25 : 2);
    cvs.width = Math.round(w * dpr);
    cvs.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const maxStars = isLowEndDevice ? 30 : 65;
    const count = Math.min(maxStars, Math.floor((w * h) / 24000));
    return Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.55 + 0.35,
      color: starColors[idx % starColors.length]
    }));
  }

  let stars = buildStars();

  function drawStaticStars() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color + s.alpha + ')';
      ctx.fill();
    }
  }

  if (prefersReducedMotion) {
    drawStaticStars();
    const onStaticResize = () => {
      if (currentActiveView === 'home') {
        stars = buildStars();
        drawStaticStars();
      }
    };
    window.addEventListener('resize', onStaticResize, { passive: true });
    homeSpaceCleanup = () => {
      window.removeEventListener('resize', onStaticResize);
      homeSpaceCleanup = null;
    };
    return;
  }

  const onResize = () => {
    if (currentActiveView === 'home') stars = buildStars();
  };
  const onMouseMove = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  homeSpaceCleanup = () => {
    window.removeEventListener('resize', onResize);
    window.removeEventListener('mousemove', onMouseMove);
    homeSpaceCleanup = null;
  };

  let lastTime = performance.now();
  function render(now) {
    if (currentActiveView !== 'home') {
      homeSpaceRAF = null;
      if (homeSpaceCleanup) homeSpaceCleanup();
      return;
    }
    const dt = Math.min(Math.max((now - lastTime) / (1000 / 60), 0.1), 3);
    lastTime = now;
    ctx.clearRect(0, 0, w, h);

    const spawnProb = 1 - Math.pow(1 - 0.0045, dt);
    if (!isLowEndDevice && !shootingStar && Math.random() < spawnProb) {
      shootingStar = {
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.35,
        vx: 7.5 + Math.random() * 4,
        vy: 3.5 + Math.random() * 2,
        life: 1
      };
    }
    if (shootingStar) {
      shootingStar.x += shootingStar.vx * dt;
      shootingStar.y += shootingStar.vy * dt;
      shootingStar.life -= 0.025 * dt;
      if (shootingStar.life <= 0) {
        shootingStar = null;
      } else {
        const grad = ctx.createLinearGradient(
          shootingStar.x, shootingStar.y,
          shootingStar.x - shootingStar.vx * 8, shootingStar.y - shootingStar.vy * 8
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.life * 0.85})`);
        grad.addColorStop(1, 'rgba(129, 140, 248, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.vx * 8, shootingStar.y - shootingStar.vy * 8);
        ctx.stroke();
      }
    }

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x = (s.x + s.vx * dt + w) % w;
      s.y = (s.y + s.vy * dt + h) % h;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color + s.alpha + ')';
      ctx.fill();

      const dx = s.x - mouse.x;
      const dy = s.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 125) {
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(165, 180, 252, ${(1 - dist / 125) * 0.28})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    homeSpaceRAF = requestAnimationFrame(render);
  }
  homeSpaceRAF = requestAnimationFrame(render);
}

function stopHomeSpaceLoop() {
  if (homeSpaceRAF) {
    cancelAnimationFrame(homeSpaceRAF);
    homeSpaceRAF = null;
  }
  if (homeSpaceCleanup) homeSpaceCleanup();
}

// ==========================================================================
// 3. 3D HERO CARD TILT
// ==========================================================================
const tiltCard = document.getElementById('heroTiltCard');
if (tiltCard && !prefersReducedMotion) {
  tiltCard.addEventListener('mousemove', (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  tiltCard.addEventListener('mouseleave', () => {
    tiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// ==========================================================================
// 4. LESSON PROGRESS (LOCALSTORAGE), LAZY-RENDER 11 BÀI HỌC & MODAL ẢNH BÀI 8
// ==========================================================================
const VISITED_STORAGE_KEY = 'nhom3_12s_visited_lessons';
const visitedLessons = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(VISITED_STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      return new Set(saved.filter(id => typeof id === 'string' && id.startsWith('view-bai-')));
    }
  } catch (e) {}
  return new Set();
})();

function saveVisitedLessons() {
  try {
    localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify([...visitedLessons]));
  } catch (e) {}
}

function resetVisitedLessons() {
  visitedLessons.clear();
  try {
    localStorage.removeItem(VISITED_STORAGE_KEY);
  } catch (e) {}
  updateVisitedUI();
}

function updateVisitedUI() {
  document.querySelectorAll('.hw-card').forEach(card => {
    const viewId = card.dataset.view;
    const statusEl = card.querySelector('.hw-status');
    if (visitedLessons.has(viewId)) {
      card.classList.add('is-visited');
      if (statusEl) statusEl.textContent = '✓ Đã xem';
    } else {
      card.classList.remove('is-visited');
      if (statusEl) statusEl.textContent = 'Sẵn sàng';
    }
  });
  const statEl = document.getElementById('lessonProgressStat');
  if (statEl) {
    statEl.textContent = visitedLessons.size > 0
      ? `11 Bài (${visitedLessons.size} đã xem)`
      : '11 Bài Học';
  }
  const resetBtn = document.getElementById('resetProgressBtn');
  if (resetBtn) {
    resetBtn.classList.toggle('hidden', visitedLessons.size === 0);
  }
}

const BAI8_REF_FALLBACK_SVG = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="220" viewBox="0 0 640 220">
    <rect width="640" height="220" fill="#ffffff"/>
    <rect x="16" y="16" width="608" height="188" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="36" y="68" fill="#dc2626" font-family="sans-serif" font-size="26" font-weight="800">Tiêu đề nổi bật</text>
    <text x="36" y="112" fill="#1e293b" font-family="sans-serif" font-size="16">
      Đây là đoạn văn bản có kết hợp <tspan font-weight="700">chữ in đậm</tspan>,
    </text>
    <text x="36" y="140" fill="#1e293b" font-family="sans-serif" font-size="16">
      <tspan font-style="italic">chữ in nghiêng</tspan> và <tspan fill="#2563eb" font-weight="600">màu sắc tùy chỉnh</tspan> bằng thuộc tính <tspan font-family="monospace">style</tspan>.
    </text>
    <text x="36" y="182" fill="#64748b" font-family="sans-serif" font-size="12">(Ảnh minh họa tích hợp sẵn khi chưa kèm thư mục images/)</text>
  </svg>`
);

let lastFocusedBeforeModal = null;
let bai8RefImageFailed = false;

function openRefImageModal() {
  const modal = document.getElementById('refImageModal');
  const img = document.getElementById('refImagePreviewImg');
  const closeBtn = document.getElementById('refImageCloseBtn');
  if (!modal || !img) return;
  lastFocusedBeforeModal = document.activeElement;
  if (bai8RefImageFailed) {
    img.onerror = null;
    img.src = BAI8_REF_FALLBACK_SVG;
  } else {
    img.onerror = () => {
      bai8RefImageFailed = true;
      img.onerror = null;
      img.src = BAI8_REF_FALLBACK_SVG;
    };
    img.src = 'images/bai8-vandung2.png';
  }
  modal.classList.remove('hidden');
  requestAnimationFrame(() => {
    if (closeBtn) closeBtn.focus();
  });
}

function closeRefImageModal() {
  const modal = document.getElementById('refImageModal');
  if (!modal) return;
  const wasOpen = !modal.classList.contains('hidden');
  modal.classList.add('hidden');
  if (wasOpen && lastFocusedBeforeModal && document.contains(lastFocusedBeforeModal)) {
    lastFocusedBeforeModal.focus();
  }
  lastFocusedBeforeModal = null;
}

function copyTextWithFallback(text, onSuccess, onFail) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess, onFail));
  } else {
    fallbackCopy(text, onSuccess, onFail);
  }
}

function fallbackCopy(text, onSuccess, onFail) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (ok) onSuccess();
    else onFail();
  } catch (e) {
    onFail();
  }
}

const renderedLessonViews = new Set();

function ensureLessonViewRendered(viewId) {
  if (!viewId || !viewId.startsWith('view-bai-')) return null;
  const existing = document.getElementById(viewId);
  if (existing) return existing;

  const num = Number(viewId.replace('view-bai-', ''));
  const idx = ASSIGNMENTS_DATA.findIndex(item => item.num === num);
  if (idx === -1) return null;

  const container = document.getElementById('lessonViewsContainer');
  if (!container) return null;

  const item = ASSIGNMENTS_DATA[idx];
  const totalLessons = ASSIGNMENTS_DATA.length;

  const viewEl = document.createElement('div');
  viewEl.id = viewId;
  viewEl.className = 'view-screen lesson-view-screen';

  const wrap = document.createElement('div');
  wrap.className = 'lesson-wrap';

  const heading = document.createElement('h2');
  heading.className = 'lesson-heading';
  const titleSpan = document.createElement('span');
  titleSpan.textContent = `Nội dung Bài ${item.num}`;
  heading.appendChild(titleSpan);

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'btn-toggle-all';
  toggleBtn.textContent = 'Mở tất cả các mục';
  heading.appendChild(toggleBtn);
  wrap.appendChild(heading);

  const accordions = [];
  (item.sections || []).forEach(sec => {
    const det = document.createElement('details');
    det.className = 'lesson-card';

    const sum = document.createElement('summary');
    sum.className = 'lesson-summary';
    sum.innerHTML = `${sec.heading} <span>▼</span>`;

    const body = document.createElement('div');
    body.className = sec.bodyClass || 'lesson-body';
    body.innerHTML = sec.bodyHtml;

    body.querySelectorAll('pre.code-block').forEach(pre => {
      const bar = document.createElement('div');
      bar.className = 'copy-code-bar';
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-code-btn';
      copyBtn.textContent = 'Sao chép';
      copyBtn.addEventListener('click', () => {
        copyTextWithFallback(
          pre.textContent,
          () => {
            copyBtn.textContent = '✓ Đã sao chép';
            setTimeout(() => { copyBtn.textContent = 'Sao chép'; }, 1500);
          },
          () => {
            copyBtn.textContent = 'Không thể sao chép';
            setTimeout(() => { copyBtn.textContent = 'Sao chép'; }, 1500);
          }
        );
      });
      bar.appendChild(copyBtn);
      pre.parentNode.insertBefore(bar, pre);
    });

    det.addEventListener('toggle', () => {
      const allOpen = accordions.every(d => d.open);
      toggleBtn.textContent = allOpen ? 'Thu gọn tất cả' : 'Mở tất cả các mục';
    });

    det.append(sum, body);
    accordions.push(det);
    wrap.appendChild(det);
  });

  toggleBtn.addEventListener('click', () => {
    const shouldOpen = accordions.some(d => !d.open);
    const anchorY = toggleBtn.getBoundingClientRect().top;
    accordions.forEach(d => { d.open = shouldOpen; });
    const delta = toggleBtn.getBoundingClientRect().top - anchorY;
    if (Math.abs(delta) > 1) window.scrollBy(0, delta);
  });

  const navFooter = document.createElement('div');
  navFooter.className = 'lesson-nav-footer';
  if (idx > 0) {
    const prevLesson = ASSIGNMENTS_DATA[idx - 1];
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn-lesson-nav';
    prevBtn.textContent = `← Bài ${prevLesson.num}`;
    prevBtn.onclick = () => showMemberView(`view-bai-${prevLesson.num}`);
    navFooter.appendChild(prevBtn);
  } else {
    navFooter.appendChild(document.createElement('span'));
  }

  if (idx < totalLessons - 1) {
    const nextLesson = ASSIGNMENTS_DATA[idx + 1];
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn-lesson-nav';
    nextBtn.textContent = `Bài ${nextLesson.num} →`;
    nextBtn.onclick = () => showMemberView(`view-bai-${nextLesson.num}`);
    navFooter.appendChild(nextBtn);
  } else {
    const homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'btn-lesson-nav';
    homeBtn.textContent = 'Về Trang Chủ ✦';
    homeBtn.onclick = () => showHomeView();
    navFooter.appendChild(homeBtn);
  }
  wrap.appendChild(navFooter);

  viewEl.appendChild(wrap);
  container.appendChild(viewEl);
  renderedLessonViews.add(viewId);

  if (viewId === 'view-bai-11') {
    initBai11YoutubePlayer();
  }

  return viewEl;
}

// ==========================================================================
// 5. SEARCH ASSIGNMENTS
// ==========================================================================
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');

const normalizeText = value => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .replace(/Đ/g, 'D')
  .toLocaleLowerCase('vi')
  .trim();

let indexedHwCards = [];
function rebuildSearchIndex() {
  indexedHwCards = [...document.querySelectorAll('.hw-card')].map(card => {
    const numText = card.querySelector('.hw-num')?.textContent || '';
    const titleText = card.querySelector('h3')?.textContent || '';
    return {
      card,
      searchText: normalizeText(`${numText} ${titleText}`)
    };
  });
}

function filterAssignments() {
  const query = normalizeText(searchInput ? searchInput.value : '');
  let visibleCount = 0;
  indexedHwCards.forEach(({ card, searchText }) => {
    const isVisible = !query || searchText.includes(query);
    card.hidden = !isVisible;
    if (isVisible) visibleCount++;
  });
  if (emptyState) emptyState.style.display = visibleCount ? 'none' : 'block';
}

if (searchInput) {
  searchInput.addEventListener('input', filterAssignments);
  searchInput.addEventListener('search', filterAssignments);
}
const clearSearchBtn = document.getElementById('clearSearchBtn');
if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    filterAssignments();
    searchInput.focus();
  });
}

// ==========================================================================
// 6. SMOOTH SCROLL (TỰ HỦY KHI NGƯỜI DÙNG CUỘN TAY HOẶC CHUYỂN VIEW)
// ==========================================================================
let activeScrollAnim = null;
let scrollInterruptCleanup = null;

function cancelSmoothScroll() {
  if (activeScrollAnim) {
    cancelAnimationFrame(activeScrollAnim);
    activeScrollAnim = null;
  }
  if (scrollInterruptCleanup) {
    scrollInterruptCleanup();
    scrollInterruptCleanup = null;
  }
}

function smoothScrollToY(targetY, duration = 260) {
  cancelSmoothScroll();
  if (prefersReducedMotion || duration <= 0) {
    window.scrollTo(0, targetY);
    return;
  }
  const startY = window.scrollY;
  const diff = targetY - startY;
  if (Math.abs(diff) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  const onUserInterrupt = () => cancelSmoothScroll();
  window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true });
  scrollInterruptCleanup = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
  };

  const startTime = performance.now();
  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, Math.round(startY + diff * ease));
    if (progress < 1) {
      activeScrollAnim = requestAnimationFrame(step);
    } else {
      cancelSmoothScroll();
    }
  }
  activeScrollAnim = requestAnimationFrame(step);
}

document.querySelectorAll('[data-scroll-target]').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('data-scroll-target');
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    e.preventDefault();
    if (currentActiveView !== 'home') showHomeView(false, false);
    const navOffset = 84;
    const targetY = targetId === 'top'
      ? 0
      : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - navOffset);
    smoothScrollToY(targetY, 260);
  });
});

// ==========================================================================
// 7. VIEW ROUTER, YOUTUBE CONTROL & HASH SYNC
// ==========================================================================
let activeCanvasAnimation = null;
let activeCanvasCleanup = null;
let viewInitToken = 0;
let currentActiveView = 'home';
let lastHomeScrollY = 0;
let bai11YtReady = false;

window.addEventListener('message', (e) => {
  if (e.origin === 'https://www.youtube.com') {
    bai11YtReady = true;
  }
});

function ensureMemberFontsLoaded() {
  const link = document.getElementById('memberFontsLink');
  if (link && link.media !== 'all') {
    link.media = 'all';
  }
}

function cleanupActiveViewState(nextViewId = '') {
  cancelSmoothScroll();
  closeRefImageModal();
  if (currentActiveView === 'view-bai-11' && nextViewId !== 'view-bai-11') {
    stopBai11Youtube();
  }
  stopCanvasAnimation();
  stopHomeSpaceLoop();
  clearNoteSequence(cyberMelodyTimers);
  clearCyberPulseResetTimer();
  clearNoteSequence(guitarSequenceTimers);
  resetCyberKeys();
}

function stopCanvasAnimation() {
  viewInitToken += 1;
  if (activeCanvasAnimation) {
    cancelAnimationFrame(activeCanvasAnimation);
    activeCanvasAnimation = null;
  }
  if (activeCanvasCleanup) {
    activeCanvasCleanup();
    activeCanvasCleanup = null;
  }
  resetArtDrawing();
}

function initBai11YoutubePlayer() {
  const box = document.getElementById('bai11-youtube-box');
  if (!box) return;
  if (window.location.protocol === 'file:' || window.location.origin === 'null') {
    box.innerHTML = `
      <a href="${BAI11_YOUTUBE_CONFIG.watchUrl}" target="_blank" rel="noopener noreferrer" class="yt-offline-link">
        <img src="${BAI11_YOUTUBE_CONFIG.thumbnailUrl}" alt="YouTube Video" class="yt-offline-thumb">
        <div class="yt-offline-overlay">
          <div class="yt-offline-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><polygon points="9.5 7.5 16.5 12 9.5 16.5 9.5 7.5"></polygon></svg>
          </div>
          <span class="yt-offline-text">Nhấn để mở video trên YouTube ↗</span>
        </div>
      </a>`;
    return;
  }

  const ytIframe = document.getElementById('bai11-youtube-iframe');
  if (ytIframe && !ytIframe.dataset.originConfigured) {
    ytIframe.dataset.originConfigured = 'true';
    bai11YtReady = false;
    const sep = ytIframe.src.includes('?') ? '&' : '?';
    if (!ytIframe.src.includes('origin=')) {
      ytIframe.src = `${ytIframe.src}${sep}origin=${encodeURIComponent(window.location.origin)}`;
    }
  }
}

function stopBai11Youtube() {
  const ytIframe = document.getElementById('bai11-youtube-iframe');
  if (!ytIframe) return;

  let pausedViaApi = false;
  if (bai11YtReady && ytIframe.contentWindow && window.location.origin !== 'null') {
    try {
      ytIframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
        'https://www.youtube.com'
      );
      pausedViaApi = true;
    } catch (e) {}
  }

  if (!pausedViaApi) {
    bai11YtReady = false;
    const currentSrc = ytIframe.src;
    ytIframe.src = currentSrc;
  }
}

const VIEW_EDGE_COLORS = {
  'home': '#080b22',
  'view-tram-anh': '#050510',
  'view-hong-giang': '#090604',
  'view-khanh-ngoc': '#fdf6f9',
  'view-bao-linh': '#060718',
  'view-phuc-khang': '#040f09'
};

function updateThemeColor(color) {
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', color);
  document.documentElement.style.backgroundColor = color;
  document.body.style.backgroundColor = color;
}

function showMemberView(viewId, updateHash = true) {
  if (viewId.startsWith('view-bai-')) {
    ensureLessonViewRendered(viewId);
  } else {
    ensureMemberFontsLoaded();
  }

  const targetView = document.getElementById(viewId);
  if (!targetView) return;

  if (currentActiveView === 'home') {
    lastHomeScrollY = window.scrollY;
  }
  cleanupActiveViewState(viewId);

  const prevView = currentActiveView;
  currentActiveView = viewId;
  document.body.dataset.activeView = viewId;
  const token = viewInitToken;

  updateThemeColor(VIEW_EDGE_COLORS[viewId] || (viewId.startsWith('view-bai-') ? '#080b20' : '#080b22'));
  document.body.classList.add('is-member-view');

  document.querySelectorAll('.view-screen').forEach(v => v.classList.remove('active'));
  if (viewId.startsWith('view-bai-')) {
    visitedLessons.add(viewId);
    saveVisitedLessons();
    updateVisitedUI();
  }

  targetView.classList.add('active');
  window.scrollTo(0, 0);
  if (updateHash) {
    try {
      if (prevView === 'home') {
        history.pushState({ view: viewId }, '', '#' + viewId);
      } else {
        history.replaceState({ view: viewId }, '', '#' + viewId);
      }
    } catch (e) {}
  }
  requestAnimationFrame(() => {
    if (token !== viewInitToken || currentActiveView !== viewId) return;
    if (viewId === 'view-tram-anh') {
      tramAnhState.gameMode = false;
      tramAnhState.isGameOver = false;
      tramAnhState.combo = 0;
      updateTramAnhUI();
      initCyberCanvas(token);
    }
    if (viewId === 'view-hong-giang') {
      updateHongGiangUI();
      initFilmCanvas(token);
    }
    if (viewId === 'view-khanh-ngoc') {
      updateKhanhNgocUI();
      snapPolaroid(false);
    }
    if (viewId === 'view-bao-linh') {
      const card = document.getElementById('artProfileCard');
      const bar = document.getElementById('artFloatingToolbar');
      if (card) card.classList.remove('hidden');
      if (bar) bar.classList.add('hidden');
      updateBaoLinhUI();
      initArtCanvas();
    }
    if (viewId === 'view-phuc-khang') {
      setGuitarLabel('Sẵn sàng');
      initBioCanvas(token);
    }
  });
}

function showHomeView(updateHash = true, restoreScroll = true) {
  const wasSubView = currentActiveView !== 'home';
  cleanupActiveViewState('home');

  currentActiveView = 'home';
  document.body.dataset.activeView = 'home';

  updateThemeColor('#080b22');
  document.body.classList.remove('is-member-view');
  document.querySelectorAll('.view-screen').forEach(v => v.classList.remove('active'));
  document.getElementById('view-home')?.classList.add('active');

  if (restoreScroll) {
    window.scrollTo(0, lastHomeScrollY);
  }
  if (updateHash) {
    try {
      const cleanHomeUrl = window.location.pathname + window.location.search;
      if (wasSubView) {
        history.pushState({ view: 'home' }, '', cleanHomeUrl);
      } else {
        history.replaceState({ view: 'home' }, '', cleanHomeUrl);
      }
    } catch (e) {}
  }
  startHomeSpaceLoop();
}

function syncViewFromHash(isInitial = false) {
  const hash = window.location.hash.replace('#', '');
  if (!hash) {
    if (!isInitial && currentActiveView !== 'home') showHomeView(false, true);
    return;
  }
  if (['baitap', 'thanhvien', 'top'].includes(hash)) {
    if (currentActiveView !== 'home') showHomeView(false, false);
    const el = document.getElementById(hash);
    if (el) {
      const y = hash === 'top' ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84);
      window.scrollTo(0, y);
    }
    return;
  }
  if (hash.startsWith('view-bai-')) {
    const viewEl = ensureLessonViewRendered(hash);
    if (viewEl) {
      showMemberView(hash, false);
      return;
    }
  }
  if (document.getElementById(hash) && hash !== 'view-home') {
    showMemberView(hash, false);
  } else if (!isInitial) {
    showHomeView(false, false);
  }
}

window.addEventListener('popstate', () => syncViewFromHash(false));

const cyberKeys = { left: false, right: false };
function resetCyberKeys() {
  cyberKeys.left = false;
  cyberKeys.right = false;
}
window.addEventListener('blur', resetCyberKeys);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) resetCyberKeys();
});

document.addEventListener('keydown', (e) => {
  const activeTag = document.activeElement?.tagName;
  const isEditing = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

  const refModal = document.getElementById('refImageModal');
  const isModalOpen = refModal && !refModal.classList.contains('hidden');
  if (isModalOpen) {
    if (e.key === 'Escape') {
      closeRefImageModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = [...refModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')];
      if (focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!refModal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }
  } else if (e.key === 'Escape' && currentActiveView !== 'home') {
    showHomeView();
    return;
  }

  if (!isEditing && currentActiveView === 'view-tram-anh' && tramAnhState.gameMode) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      cyberKeys.left = true;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      cyberKeys.right = true;
    } else if ((e.key === ' ' || e.key === 'Enter') && tramAnhState.isGameOver) {
      e.preventDefault();
      startNewCyberGame();
    }
  }
});

document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') cyberKeys.left = false;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') cyberKeys.right = false;
});

// ==========================================================================
// 8. WEB AUDIO, SHARED NOTE SCHEDULER & MEMBER PROFILES
// ==========================================================================
let audioCtx;
let audioCompressor;
function playTone(type, freq, startGain, duration) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.createDynamicsCompressor) {
        audioCompressor = audioCtx.createDynamicsCompressor();
        audioCompressor.threshold.setValueAtTime(-18, audioCtx.currentTime);
        audioCompressor.knee.setValueAtTime(12, audioCtx.currentTime);
        audioCompressor.ratio.setValueAtTime(6, audioCtx.currentTime);
        audioCompressor.attack.setValueAtTime(0.003, audioCtx.currentTime);
        audioCompressor.release.setValueAtTime(0.15, audioCtx.currentTime);
        audioCompressor.connect(audioCtx.destination);
      }
    }
    const run = () => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(startGain, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.onended = () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch (e) {}
      };
      osc.connect(gain);
      gain.connect(audioCompressor || audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    };
    if (audioCtx.state === 'suspended') audioCtx.resume().then(run).catch(() => {});
    else run();
  } catch (e) {}
}

function clearNoteSequence(timerBucket) {
  if (timerBucket.length) {
    timerBucket.forEach(id => clearTimeout(id));
    timerBucket.length = 0;
  }
}

function scheduleNoteSequence(timerBucket, viewId, items, intervalMs, onStep) {
  clearNoteSequence(timerBucket);
  items.forEach((item, idx) => {
    const id = setTimeout(() => {
      if (currentActiveView === viewId) {
        onStep(item, idx);
      }
    }, idx * intervalMs);
    timerBucket.push(id);
  });
}

function setupHiDPICanvas(cvs, cssW, cssH) {
  const dpr = Math.min(window.devicePixelRatio || 1, isLowEndDevice ? 1.25 : 2);
  cvs.width = Math.round(cssW * dpr);
  cvs.height = Math.round(cssH * dpr);
  const ctx = cvs.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: cssW, height: cssH };
}

function mountAnimatedCanvas({ canvasId, viewId, token, getSize, onResize, isStatic, render }) {
  const cvs = document.getElementById(canvasId);
  if (!cvs) return null;

  let { width, height } = getSize(cvs);
  let { ctx } = setupHiDPICanvas(cvs, width, height);
  if (onResize) onResize({ width, height, ctx, cvs });

  let lastTime = performance.now();
  const drawFrame = (now = performance.now()) => {
    if (token !== viewInitToken || currentActiveView !== viewId) return;
    const rawSec = (now - lastTime) / 1000;
    const dtSec = Math.min(Math.max(rawSec, 0.001), 0.05);
    const dt = dtSec * 60;
    lastTime = now;

    render({ ctx, width, height, now, dtSec, dt });

    if (!isStatic || !isStatic()) {
      activeCanvasAnimation = requestAnimationFrame(drawFrame);
    }
  };

  const handleResize = () => {
    if (token !== viewInitToken || currentActiveView !== viewId) return;
    const next = getSize(cvs);
    if (Math.abs(next.width - width) > 2 || Math.abs(next.height - height) > 2) {
      width = next.width;
      height = next.height;
      ({ ctx } = setupHiDPICanvas(cvs, width, height));
      if (onResize) onResize({ width, height, ctx, cvs });
      if (isStatic && isStatic()) {
        drawFrame(performance.now());
      }
    }
  };

  window.addEventListener('resize', handleResize, { passive: true });
  activeCanvasCleanup = () => {
    window.removeEventListener('resize', handleResize);
  };

  if (isStatic && isStatic()) {
    drawFrame(performance.now());
  } else {
    activeCanvasAnimation = requestAnimationFrame(drawFrame);
  }

  return {
    cvs,
    redraw: () => drawFrame(performance.now())
  };
}

// --- 8.1 TRÂM ANH ---
const tramAnhState = {
  score: 0,
  bestScore: 0,
  lives: 3,
  combo: 0,
  gameMode: false,
  isGameOver: false
};
let cyberPulse = 1;
let cyberPulseResetTimer = null;
const cyberMelodyTimers = [];
let shipX = 0.5;
let cyberItems = [];
let cyberPopups = [];
let cyberSpawnCooldown = 0;
let cyberInvulnTimer = 0;
let cyberLastHazardX = -1;
let cyberRedrawCallback = null;

function clearCyberPulseResetTimer() {
  if (cyberPulseResetTimer) {
    clearTimeout(cyberPulseResetTimer);
    cyberPulseResetTimer = null;
  }
}

function updateTramAnhUI() {
  const statusEl = document.getElementById('cyberStatusLabel');
  const scoreEl = document.getElementById('cyberScoreDisplay');
  const comboEl = document.getElementById('cyberComboBadge');
  const modeBtn = document.getElementById('cyberModeBtn');

  if (statusEl) {
    if (!tramAnhState.gameMode) {
      statusEl.textContent = '● EQUALIZER LIVE';
    } else if (tramAnhState.isGameOver) {
      statusEl.textContent = '✖ GAME OVER';
    } else {
      statusEl.textContent = '🎮 ARCADE MODE';
    }
  }

  if (scoreEl) {
    if (tramAnhState.gameMode) {
      scoreEl.textContent = 'SCORE: ' + tramAnhState.score;
    } else {
      scoreEl.textContent = tramAnhState.bestScore > 0
        ? 'BEST: ' + tramAnhState.bestScore
        : 'SCORE: 0';
    }
  }

  if (comboEl) {
    if (tramAnhState.gameMode && !tramAnhState.isGameOver && tramAnhState.combo > 1) {
      comboEl.textContent = `COMBO x${tramAnhState.combo}`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }
  }

  if (modeBtn) {
    modeBtn.textContent = tramAnhState.gameMode ? '📊 EQUALIZER' : '🎮 CHƠI GAME';
  }
}

function playCyberNote(freq) {
  playTone('square', freq, 0.1, 0.28);
  cyberPulse = 2.15;
  if (prefersReducedMotion && !tramAnhState.gameMode && cyberRedrawCallback) {
    cyberRedrawCallback();
    clearCyberPulseResetTimer();
    cyberPulseResetTimer = setTimeout(() => {
      cyberPulse = 1;
      cyberPulseResetTimer = null;
      if (currentActiveView === 'view-tram-anh' && !tramAnhState.gameMode && cyberRedrawCallback) {
        cyberRedrawCallback();
      }
    }, 240);
  }
}

function playCyberMelody() {
  const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25];
  scheduleNoteSequence(cyberMelodyTimers, 'view-tram-anh', notes, 140, (f) => {
    playCyberNote(f);
  });
}

function startNewCyberGame() {
  tramAnhState.score = 0;
  tramAnhState.lives = 3;
  tramAnhState.combo = 0;
  tramAnhState.isGameOver = false;
  shipX = 0.5;
  cyberItems = [];
  cyberPopups = [];
  cyberSpawnCooldown = 0.35;
  cyberInvulnTimer = 0;
  cyberLastHazardX = -1;
  updateTramAnhUI();
  spawnCyberItem();
}

function spawnCyberItem() {
  const roll = Math.random();
  let kind = 'coin';
  if (tramAnhState.lives < 3 && roll < 0.1) {
    kind = 'heart';
  } else if (roll < 0.28 && tramAnhState.score >= 100) {
    kind = 'hazard';
  }

  let x = 0.08 + Math.random() * 0.84;
  if (kind === 'hazard' && cyberLastHazardX >= 0 && Math.abs(x - cyberLastHazardX) < 0.22) {
    x = x > 0.5 ? Math.max(0.1, x - 0.35) : Math.min(0.9, x + 0.35);
  }
  if (kind === 'hazard') cyberLastHazardX = x;

  const speedBonus = Math.min(48, tramAnhState.score * 0.015);
  const vy = (kind === 'hazard' ? 118 : 132) + speedBonus + Math.random() * 22;
  cyberItems.push({ kind, x, y: -14, vy });
}

function toggleCyberGameMode() {
  clearNoteSequence(cyberMelodyTimers);
  clearCyberPulseResetTimer();
  tramAnhState.gameMode = !tramAnhState.gameMode;
  if (tramAnhState.gameMode) {
    startNewCyberGame();
  } else {
    tramAnhState.isGameOver = false;
    tramAnhState.combo = 0;
    updateTramAnhUI();
  }
  if (prefersReducedMotion && currentActiveView === 'view-tram-anh') {
    stopCanvasAnimation();
    initCyberCanvas(viewInitToken);
  }
}

function initCyberCanvas(token) {
  let bars = [];
  const controller = mountAnimatedCanvas({
    canvasId: 'cyberCanvas',
    viewId: 'view-tram-anh',
    token,
    getSize: (cvs) => ({ width: cvs.clientWidth || 800, height: cvs.clientHeight || 225 }),
    onResize: ({ height }) => {
      bars = Array.from({ length: 38 }, () => Math.random() * height * 0.55);
    },
    isStatic: () => prefersReducedMotion && !tramAnhState.gameMode,
    render: ({ ctx, width, height, now, dtSec, dt }) => {
      ctx.fillStyle = prefersReducedMotion && !tramAnhState.gameMode ? '#04050e' : 'rgba(4, 5, 14, 0.36)';
      ctx.fillRect(0, 0, width, height);

      if (!tramAnhState.gameMode) {
        cyberPulse = Math.max(1, cyberPulse * Math.pow(0.93, dt));
        const barW = width / bars.length;
        bars.forEach((_, i) => {
          if (prefersReducedMotion) {
            const wave = Math.sin(i * 0.45 + cyberPulse * 2) * 0.5 + 0.5;
            const ampScale = cyberPulse > 1 ? Math.min(cyberPulse, 1.45) : 0.72;
            bars[i] = Math.max(16, Math.min(height - 14, (0.25 + wave * 0.45) * height * ampScale));
          } else {
            bars[i] += (Math.random() - 0.48) * 14 * cyberPulse * dt;
            bars[i] = Math.max(14, Math.min(height - 14, bars[i]));
          }
          ctx.fillStyle = i % 2 === 0 ? '#ff007f' : '#00ffcc';
          ctx.fillRect(i * barW + 1, height - bars[i], barW - 3, bars[i]);
        });
        if (prefersReducedMotion) return;
      } else {
        ctx.strokeStyle = 'rgba(0, 255, 204, 0.07)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < width; gx += 40) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
          ctx.stroke();
        }

        if (!tramAnhState.isGameOver) {
          const moveStep = 0.85 * dtSec;
          if (cyberKeys.left) shipX = Math.max(0.05, shipX - moveStep);
          if (cyberKeys.right) shipX = Math.min(0.95, shipX + moveStep);

          if (cyberInvulnTimer > 0) {
            cyberInvulnTimer = Math.max(0, cyberInvulnTimer - dtSec);
          }

          cyberSpawnCooldown -= dtSec;
          if (cyberSpawnCooldown <= 0) {
            spawnCyberItem();
            const interval = Math.max(0.55, 0.92 - tramAnhState.score * 0.00012);
            cyberSpawnCooldown = interval;
          }
        }

        const px = shipX * width;
        const py = height - 26;

        for (let i = cyberItems.length - 1; i >= 0; i--) {
          const item = cyberItems[i];
          if (!tramAnhState.isGameOver) {
            item.y += item.vy * dtSec;
          }
          const ix = item.x * width;
          const iy = item.y;

          if (item.kind === 'coin') {
            ctx.save();
            ctx.beginPath();
            ctx.arc(ix, iy, 9, 0, Math.PI * 2);
            ctx.fillStyle = '#facc15';
            ctx.shadowColor = '#facc15';
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.fillStyle = '#713f12';
            ctx.font = 'bold 9px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('★', ix, iy + 0.5);
            ctx.restore();
          } else if (item.kind === 'heart') {
            ctx.save();
            ctx.fillStyle = '#38bdf8';
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 10;
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('💙', ix, iy);
            ctx.restore();
          } else {
            ctx.save();
            ctx.translate(ix, iy);
            ctx.rotate(now * 0.004);
            ctx.fillStyle = '#ff0055';
            ctx.shadowColor = '#ff0055';
            ctx.shadowBlur = 10;
            ctx.fillRect(-8, -8, 16, 16);
            ctx.strokeStyle = '#fda4af';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-8, -8, 16, 16);
            ctx.restore();
          }

          if (!tramAnhState.isGameOver) {
            const dist = Math.hypot(ix - px, iy - py);
            if (item.kind === 'coin' && dist < 28) {
              tramAnhState.combo += 1;
              const gained = 100 * Math.min(tramAnhState.combo, 5);
              tramAnhState.score += gained;
              if (tramAnhState.score > tramAnhState.bestScore) {
                tramAnhState.bestScore = tramAnhState.score;
              }
              updateTramAnhUI();
              playTone('square', 587.33 + Math.min(tramAnhState.combo, 6) * 45, 0.08, 0.14);
              cyberPopups.push({ x: ix, y: iy - 8, text: `+${gained}`, color: '#fde047', life: 0.75 });
              cyberItems.splice(i, 1);
              continue;
            } else if (item.kind === 'heart' && dist < 28) {
              tramAnhState.lives = Math.min(3, tramAnhState.lives + 1);
              updateTramAnhUI();
              playTone('triangle', 783.99, 0.11, 0.22);
              cyberPopups.push({ x: ix, y: iy - 8, text: '+1 ❤️', color: '#38bdf8', life: 0.85 });
              cyberItems.splice(i, 1);
              continue;
            } else if (item.kind === 'hazard' && dist < 16 && cyberInvulnTimer <= 0) {
              tramAnhState.lives = Math.max(0, tramAnhState.lives - 1);
              tramAnhState.combo = 0;
              cyberInvulnTimer = 1.35;
              cyberItems.splice(i, 1);

              if (tramAnhState.lives <= 0) {
                tramAnhState.isGameOver = true;
                if (tramAnhState.score > tramAnhState.bestScore) {
                  tramAnhState.bestScore = tramAnhState.score;
                }
                scheduleNoteSequence(
                  cyberMelodyTimers,
                  'view-tram-anh',
                  [392.00, 349.23, 311.13, 261.63],
                  120,
                  (f) => playTone('sawtooth', f, 0.09, 0.18)
                );
              } else {
                playTone('sawtooth', 145, 0.13, 0.22);
                cyberPopups.push({ x: px, y: py - 18, text: '-1 ❤️', color: '#fb7185', life: 0.85 });
              }
              updateTramAnhUI();
              continue;
            }

            if (iy > height + 18) {
              if (item.kind === 'coin' && tramAnhState.combo > 0) {
                tramAnhState.combo = 0;
                updateTramAnhUI();
              }
              cyberItems.splice(i, 1);
            }
          }
        }

        const showShip = cyberInvulnTimer <= 0 || Math.floor(cyberInvulnTimer * 14) % 2 === 0;
        if (showShip) {
          ctx.save();
          ctx.fillStyle = '#00ffcc';
          ctx.shadowColor = '#00ffcc';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(px, py - 15);
          ctx.lineTo(px - 19, py + 10);
          ctx.lineTo(px + 19, py + 10);
          ctx.closePath();
          ctx.fill();

          if (cyberInvulnTimer > 0) {
            ctx.beginPath();
            ctx.arc(px, py - 1, 24, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
            ctx.lineWidth = 2;
            ctx.stroke();
          }
          ctx.restore();
        }

        for (let i = cyberPopups.length - 1; i >= 0; i--) {
          const p = cyberPopups[i];
          p.y -= 28 * dtSec;
          p.life -= dtSec;
          if (p.life <= 0) {
            cyberPopups.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.min(1, p.life * 1.6);
          ctx.fillStyle = p.color;
          ctx.font = 'bold 9px "Press Start 2P", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(p.text, p.x, p.y);
          ctx.restore();
        }

        ctx.save();
        ctx.font = 'bold 10px "Press Start 2P", monospace';
        ctx.textAlign = 'left';
        ctx.fillStyle = '#fda4af';
        const heartsText = '❤️'.repeat(tramAnhState.lives) + '🖤'.repeat(Math.max(0, 3 - tramAnhState.lives));
        ctx.fillText('LIVES: ' + heartsText, 12, 22);
        if (tramAnhState.bestScore > 0) {
          ctx.textAlign = 'right';
          ctx.fillStyle = '#67e8f9';
          ctx.fillText('BEST: ' + tramAnhState.bestScore, width - 12, 22);
        }
        if (!tramAnhState.isGameOver && tramAnhState.score === 0) {
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
          ctx.font = '600 11px "Be Vietnam Pro", sans-serif';
          ctx.fillText('Di chuyển chuột / chạm / ← → để hứng sao vàng & né virus đỏ', width * 0.5, height - 6);
        }
        ctx.restore();

        if (tramAnhState.isGameOver) {
          ctx.save();
          ctx.fillStyle = 'rgba(4, 5, 16, 0.84)';
          ctx.fillRect(0, 0, width, height);

          const boxW = Math.min(360, width - 32);
          const boxH = 136;
          const bx = (width - boxW) * 0.5;
          const by = (height - boxH) * 0.5;

          ctx.fillStyle = '#121533';
          ctx.strokeStyle = '#ff007f';
          ctx.lineWidth = 2.5;
          ctx.fillRect(bx, by, boxW, boxH);
          ctx.strokeRect(bx, by, boxW, boxH);

          ctx.textAlign = 'center';
          ctx.fillStyle = '#ff2a85';
          ctx.font = 'bold 16px "Press Start 2P", monospace';
          ctx.fillText('GAME OVER', width * 0.5, by + 36);

          ctx.fillStyle = '#facc15';
          ctx.font = 'bold 10px "Press Start 2P", monospace';
          ctx.fillText(`SCORE: ${tramAnhState.score}  •  BEST: ${tramAnhState.bestScore}`, width * 0.5, by + 68);

          ctx.fillStyle = '#00ffcc';
          ctx.font = 'bold 10px "Press Start 2P", monospace';
          ctx.fillText('↻ BẤM VÀO MÀN HÌNH ĐỂ CHƠI LẠI', width * 0.5, by + 105);
          ctx.restore();
        }
      }
    }
  });
  if (!controller) return;
  const { cvs } = controller;
  cyberRedrawCallback = controller.redraw;

  const updateShipFromClientX = (clientX) => {
    if (tramAnhState.isGameOver) return;
    const rect = cvs.getBoundingClientRect();
    shipX = Math.max(0.05, Math.min(0.95, (clientX - rect.left) / rect.width));
  };

  cvs.onmousemove = (e) => updateShipFromClientX(e.clientX);
  cvs.onclick = () => {
    if (tramAnhState.gameMode && tramAnhState.isGameOver) {
      startNewCyberGame();
    }
  };
  cvs.ontouchstart = (e) => {
    if (tramAnhState.gameMode && tramAnhState.isGameOver) {
      startNewCyberGame();
      return;
    }
    if (e.touches[0]) updateShipFromClientX(e.touches[0].clientX);
  };
  cvs.ontouchmove = (e) => {
    if (e.cancelable) e.preventDefault();
    if (e.touches[0]) updateShipFromClientX(e.touches[0].clientX);
  };
}

// --- 8.2 HỒNG GIANG ---
const hongGiangState = { grade: 'gold', screening: false };
let filmSpeed = 1.6;
let filmRedrawCallback = null;

function updateHongGiangUI() {
  const viewEl = document.getElementById('view-hong-giang');
  const beamEl = document.getElementById('projectorBeam');
  const wrapEl = document.getElementById('filmWrapCard');
  const badgeEl = document.getElementById('cinemaTicketBadge');
  const labelEl = document.getElementById('cinemaActionLabel');

  if (viewEl) {
    viewEl.classList.remove('grade-noir', 'grade-sunset');
    if (hongGiangState.grade === 'noir') viewEl.classList.add('grade-noir');
    if (hongGiangState.grade === 'sunset') viewEl.classList.add('grade-sunset');
  }
  if (beamEl) beamEl.classList.toggle('spotlight-active', !!hongGiangState.screening);
  if (wrapEl) wrapEl.classList.toggle('screening-glow', !!hongGiangState.screening);
  if (badgeEl) badgeEl.textContent = hongGiangState.screening ? 'NOW SCREENING • 12S' : 'STARRING • 12S';
  if (labelEl) labelEl.textContent = hongGiangState.screening ? 'ACTION! Đang chiếu' : 'ACTION! Chiếu rạp';
}

function setCinemaGrade(grade) {
  hongGiangState.grade = grade;
  updateHongGiangUI();
  if (prefersReducedMotion && filmRedrawCallback) filmRedrawCallback();
}

function clapActionScene() {
  filmSpeed = 8.5;
  hongGiangState.screening = !hongGiangState.screening;
  updateHongGiangUI();
  if (prefersReducedMotion && filmRedrawCallback) filmRedrawCallback();

  const clap = document.getElementById('clapperIcon');
  if (clap) {
    clap.classList.add('clapper-snapped');
    setTimeout(() => clap.classList.remove('clapper-snapped'), 240);
  }
  playTone('sawtooth', 195, 0.15, 0.14);
}

function initFilmCanvas(token) {
  let offset = 0;
  const controller = mountAnimatedCanvas({
    canvasId: 'filmCanvas',
    viewId: 'view-hong-giang',
    token,
    getSize: (cvs) => ({ width: cvs.clientWidth || 800, height: cvs.clientHeight || 144 }),
    isStatic: () => prefersReducedMotion,
    render: ({ ctx, width, height, dt }) => {
      ctx.clearRect(0, 0, width, height);
      const targetCruise = hongGiangState.screening ? 3.2 : 1.4;
      filmSpeed = Math.max(targetCruise, filmSpeed * Math.pow(0.96, dt));
      const frameW = 148;
      if (!prefersReducedMotion) {
        offset = (offset + filmSpeed * dt) % frameW;
      }

      ctx.fillStyle = '#18120c';
      ctx.fillRect(0, 0, width, 22);
      ctx.fillRect(0, height - 22, width, 22);

      for (let x = -offset; x < width + frameW; x += frameW) {
        ctx.fillStyle = '#f59e0b';
        for (let hole = 10; hole < frameW - 14; hole += 28) {
          ctx.fillRect(x + hole, 6, 14, 10);
          ctx.fillRect(x + hole, height - 16, 14, 10);
        }

        const grad = ctx.createLinearGradient(x + 8, 26, x + frameW - 8, height - 26);
        grad.addColorStop(0, hongGiangState.screening ? 'rgba(245, 158, 11, 0.24)' : 'rgba(180, 120, 40, 0.14)');
        grad.addColorStop(0.5, 'rgba(38, 26, 16, 0.88)');
        grad.addColorStop(1, 'rgba(18, 13, 9, 0.96)');
        ctx.fillStyle = grad;
        ctx.fillRect(x + 8, 26, frameW - 16, height - 52);

        ctx.strokeStyle = hongGiangState.screening ? 'rgba(253, 224, 71, 0.68)' : 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 8, 26, frameW - 16, height - 52);

        const lensGrad = ctx.createRadialGradient(x + frameW * 0.5, height * 0.5, 4, x + frameW * 0.5, height * 0.5, 52);
        lensGrad.addColorStop(0, hongGiangState.screening ? 'rgba(253, 224, 71, 0.22)' : 'rgba(245, 158, 11, 0.1)');
        lensGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = lensGrad;
        ctx.fillRect(x + 10, 28, frameW - 20, height - 56);
      }
    }
  });
  if (controller) {
    filmRedrawCallback = controller.redraw;
  }
}

// --- 8.3 KHÁNH NGỌC ---
const polaroidFilters = [
  { cls: '', name: 'Gốc', label: 'Original Film' },
  { cls: 'filter-vintage', name: 'Vintage', label: 'Vintage 1998' },
  { cls: 'filter-dreamy', name: 'Dreamy', label: 'Dreamy Pastel' },
  { cls: 'filter-rose', name: 'Rosé', label: 'Rosé Blush' },
  { cls: 'filter-bw', name: 'B&W', label: 'Classic Noir' }
];

const khanhNgocState = { filterIdx: 0, caption: 'Khánh Ngọc ✨' };

function updateKhanhNgocCaption() {
  const capInput = document.getElementById('polaroidCaptionInput');
  if (capInput) khanhNgocState.caption = capInput.value;
}

function updateKhanhNgocUI() {
  const photo = document.getElementById('polaroidPhoto');
  const lblEl = document.getElementById('polaroidFilmLabel');
  const capInput = document.getElementById('polaroidCaptionInput');
  const filterBtn = document.getElementById('polaroidFilterBtn');
  const kn = MEMBERS_DATA.find(m => m.key === 'khanh-ngoc');
  const f = polaroidFilters[khanhNgocState.filterIdx % polaroidFilters.length];

  if (capInput) capInput.value = khanhNgocState.caption ?? (kn?.defaultCaption || 'Khánh Ngọc ✨');
  if (filterBtn) filterBtn.textContent = `🎞️ Màu phim: ${f.name}`;
  if (photo) {
    photo.classList.remove('filter-vintage', 'filter-dreamy', 'filter-rose', 'filter-bw');
    if (f.cls) photo.classList.add(f.cls);
  }
  if (lblEl) {
    const capturedDate = kn?.capturedDate || '27/10/2009';
    lblEl.textContent = `Captured on ${capturedDate} • ${f.label}`;
  }
}

function burstKhanhNgocStickers(withSound = true) {
  const emojis = ['🩺', '🎵', '📸', '💖', '🌸'];
  const notes = [523.25, 587.33, 659.25, 783.99, 880.00];
  const pick = Math.floor(Math.random() * emojis.length);
  if (withSound) {
    playTone('sine', notes[pick], 0.08, 0.25);
  }
  for (let i = 0; i < 4; i++) {
    const el = document.createElement('div');
    el.className = 'floating-sticker';
    el.textContent = emojis[(pick + i) % emojis.length];
    el.style.left = (28 + Math.random() * 44) + 'vw';
    el.style.top = (42 + Math.random() * 24) + 'vh';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1350);
  }
}

function snapPolaroid(withFlash = true) {
  const flash = document.getElementById('flashOverlay');
  const card = document.getElementById('polaroidCard');
  if (withFlash) {
    burstKhanhNgocStickers(false);
    playTone('sine', 920, 0.08, 0.11);
    if (flash) {
      flash.style.opacity = '0.9';
      setTimeout(() => { flash.style.opacity = '0'; }, 140);
    }
  }
  if (card) {
    card.classList.remove('polaroid-eject');
    void card.offsetWidth;
    card.classList.add('polaroid-eject');
  }
}

function cyclePolaroidFilter() {
  khanhNgocState.filterIdx = (khanhNgocState.filterIdx + 1) % polaroidFilters.length;
  updateKhanhNgocUI();
  playTone('triangle', 660, 0.06, 0.14);
}

// --- 8.4 BẢO LINH ---
const artBrushModes = [
  { id: 'galaxy', label: '🖌️ Cọ vẽ: Ngân Hà' },
  { id: 'pastel', label: '🖌️ Cọ vẽ: Pastel' },
  { id: 'stardust', label: '🖌️ Cọ vẽ: Bụi Sao' }
];

const pastelPalette = [
  [255, 183, 213],
  [216, 180, 254],
  [165, 243, 252],
  [187, 247, 208],
  [254, 215, 170]
];

const baoLinhState = { brush: 'galaxy' };

const artRuntime = {
  ctx: null,
  strokeCanvas: null,
  strokeCtx: null,
  cssW: 0,
  cssH: 0,
  strokeMaxW: 0,
  strokeMaxH: 0,
  drawing: false,
  lastPoint: null,
  hue: 265,
  pastelStep: 0,
  initialized: false
};

function compositeArtCanvas() {
  const ctx = artRuntime.ctx;
  if (!ctx) return;
  ctx.clearRect(0, 0, artRuntime.cssW, artRuntime.cssH);
  paintStarryBackdrop(ctx, artRuntime.cssW, artRuntime.cssH);
  if (artRuntime.strokeCanvas) {
    const drawW = artRuntime.strokeMaxW || artRuntime.cssW;
    const drawH = artRuntime.strokeMaxH || artRuntime.cssH;
    ctx.drawImage(artRuntime.strokeCanvas, 0, 0, drawW, drawH);
  }
}

function updateBaoLinhUI() {
  const found = artBrushModes.find(m => m.id === baoLinhState.brush) || artBrushModes[0];
  const btn1 = document.getElementById('artBrushBtn');
  const btn2 = document.getElementById('artBrushBtnFloating');
  if (btn1) btn1.textContent = found.label;
  if (btn2) btn2.textContent = found.label;
}

function cycleArtBrush() {
  const idx = artBrushModes.findIndex(m => m.id === baoLinhState.brush);
  const next = artBrushModes[(idx + 1) % artBrushModes.length];
  baoLinhState.brush = next.id;
  updateBaoLinhUI();
  playTone('sine', 587.33, 0.06, 0.15);
}

function toggleArtCardVisibility() {
  const card = document.getElementById('artProfileCard');
  const bar = document.getElementById('artFloatingToolbar');
  if (!card || !bar) return;
  const isHidden = card.classList.toggle('hidden');
  bar.classList.toggle('hidden', !isHidden);
}

function resetArtDrawing() {
  if (artRuntime.drawing) {
    artRuntime.drawing = false;
    artRuntime.lastPoint = null;
  }
}

function paintStarryBackdrop(ctx, w, h) {
  ctx.save();
  for (let i = 0; i < 80; i++) {
    const sx = ((i * 197) % 1000) / 1000 * w;
    const sy = ((i * 353) % 1000) / 1000 * h;
    const sr = (i % 3 === 0) ? 1.6 : 0.9;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fillStyle = i % 4 === 0 ? 'rgba(196, 181, 253, 0.6)' : 'rgba(255, 255, 255, 0.38)';
    ctx.fill();
  }
  ctx.restore();
}

function clearArtCanvas() {
  const cvs = document.getElementById('artCanvas');
  if (!cvs) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  artRuntime.cssW = w;
  artRuntime.cssH = h;
  artRuntime.strokeMaxW = w;
  artRuntime.strokeMaxH = h;
  const { ctx } = setupHiDPICanvas(cvs, w, h);
  artRuntime.ctx = ctx;
  if (!artRuntime.strokeCanvas) artRuntime.strokeCanvas = document.createElement('canvas');
  const { ctx: sCtx } = setupHiDPICanvas(artRuntime.strokeCanvas, w, h);
  artRuntime.strokeCtx = sCtx;
  compositeArtCanvas();
}

function drawFourPointStar(ctx, x, y, radius, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.quadraticCurveTo(x, y, x, y + radius);
  ctx.quadraticCurveTo(x, y, x - radius, y);
  ctx.quadraticCurveTo(x, y, x, y - radius);
  ctx.fill();
  ctx.restore();
}

function drawArtStroke(x, y) {
  const ctx = artRuntime.strokeCtx;
  if (!ctx) return;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (baoLinhState.brush === 'galaxy') {
    artRuntime.hue = (artRuntime.hue + 3.5) % 360;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    if (artRuntime.lastPoint) {
      ctx.strokeStyle = `hsla(${artRuntime.hue}, 92%, 62%, 0.14)`;
      ctx.lineWidth = 30;
      ctx.beginPath();
      ctx.moveTo(artRuntime.lastPoint.x, artRuntime.lastPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.strokeStyle = `hsla(${(artRuntime.hue + 40) % 360}, 95%, 74%, 0.38)`;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(artRuntime.lastPoint.x, artRuntime.lastPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(artRuntime.lastPoint.x, artRuntime.lastPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    for (let i = 0; i < 2; i++) {
      const ox = x + (Math.random() - 0.5) * 34;
      const oy = y + (Math.random() - 0.5) * 34;
      if (Math.random() > 0.65) {
        drawFourPointStar(ctx, ox, oy, 3 + Math.random() * 3.5, 'rgba(255, 255, 255, 0.9)');
      } else {
        ctx.beginPath();
        ctx.arc(ox, oy, 1 + Math.random() * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${(artRuntime.hue + 55) % 360}, 100%, 82%, 0.85)`;
        ctx.fill();
      }
    }
    ctx.restore();
  } else if (baoLinhState.brush === 'pastel') {
    artRuntime.pastelStep += 0.12;
    const idxA = Math.floor(artRuntime.pastelStep) % pastelPalette.length;
    const idxB = (idxA + 1) % pastelPalette.length;
    const t = artRuntime.pastelStep - Math.floor(artRuntime.pastelStep);
    const cA = pastelPalette[idxA];
    const cB = pastelPalette[idxB];
    const r = Math.round(cA[0] + (cB[0] - cA[0]) * t);
    const g = Math.round(cA[1] + (cB[1] - cA[1]) * t);
    const b = Math.round(cA[2] + (cB[2] - cA[2]) * t);

    ctx.save();
    if (artRuntime.lastPoint) {
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.22)`;
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.moveTo(artRuntime.lastPoint.x, artRuntime.lastPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      const strokeOffset = Math.sin(artRuntime.pastelStep * 2.5) * 5;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.58)`;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(artRuntime.lastPoint.x + strokeOffset, artRuntime.lastPoint.y - strokeOffset);
      ctx.lineTo(x + strokeOffset, y - strokeOffset);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 250, 254, 0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(artRuntime.lastPoint.x - strokeOffset * 0.5, artRuntime.lastPoint.y + strokeOffset * 0.5);
      ctx.lineTo(x - strokeOffset * 0.5, y + strokeOffset * 0.5);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const ox = x + (Math.random() - 0.5) * 32;
      const oy = y + (Math.random() - 0.5) * 32;
      if (i === 0) {
        drawFourPointStar(ctx, ox, oy, 4.5 + Math.random() * 3, 'rgba(254, 240, 138, 0.95)');
      } else {
        ctx.beginPath();
        ctx.arc(ox, oy, 1.2 + Math.random() * 2, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(253, 224, 71, 0.85)' : 'rgba(255, 255, 255, 0.9)';
        ctx.fill();
      }
    }
    ctx.restore();
  }
  artRuntime.lastPoint = { x, y };
  compositeArtCanvas();
}

function initArtCanvas() {
  const cvs = document.getElementById('artCanvas');
  if (!cvs) return;
  const cssW = window.innerWidth;
  const cssH = window.innerHeight;
  artRuntime.cssW = cssW;
  artRuntime.cssH = cssH;
  const { ctx } = setupHiDPICanvas(cvs, cssW, cssH);
  artRuntime.ctx = ctx;

  if (!artRuntime.strokeCanvas) {
    artRuntime.strokeMaxW = cssW;
    artRuntime.strokeMaxH = cssH;
    artRuntime.strokeCanvas = document.createElement('canvas');
    const { ctx: sCtx } = setupHiDPICanvas(artRuntime.strokeCanvas, cssW, cssH);
    artRuntime.strokeCtx = sCtx;
  } else {
    const nextMaxW = Math.max(artRuntime.strokeMaxW || 0, cssW);
    const nextMaxH = Math.max(artRuntime.strokeMaxH || 0, cssH);
    if (nextMaxW > artRuntime.strokeMaxW || nextMaxH > artRuntime.strokeMaxH) {
      const prevMaxW = artRuntime.strokeMaxW;
      const prevMaxH = artRuntime.strokeMaxH;
      const backup = document.createElement('canvas');
      backup.width = artRuntime.strokeCanvas.width;
      backup.height = artRuntime.strokeCanvas.height;
      backup.getContext('2d').drawImage(artRuntime.strokeCanvas, 0, 0);
      const { ctx: sCtx } = setupHiDPICanvas(artRuntime.strokeCanvas, nextMaxW, nextMaxH);
      artRuntime.strokeCtx = sCtx;
      if (prevMaxW > 0 && prevMaxH > 0) {
        sCtx.drawImage(backup, 0, 0, prevMaxW, prevMaxH);
      }
      artRuntime.strokeMaxW = nextMaxW;
      artRuntime.strokeMaxH = nextMaxH;
    }
  }

  compositeArtCanvas();

  if (!artRuntime.initialized) {
    artRuntime.initialized = true;
    cvs.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || currentActiveView !== 'view-bao-linh') return;
      artRuntime.drawing = true;
      artRuntime.lastPoint = null;
      drawArtStroke(e.clientX, e.clientY);
    });
    window.addEventListener('mouseup', resetArtDrawing);
    cvs.addEventListener('mousemove', (e) => {
      if (artRuntime.drawing && currentActiveView === 'view-bao-linh') drawArtStroke(e.clientX, e.clientY);
    });
    cvs.addEventListener('touchstart', (e) => {
      if (currentActiveView !== 'view-bao-linh') return;
      if (e.cancelable) e.preventDefault();
      artRuntime.drawing = true;
      artRuntime.lastPoint = null;
      if (e.touches[0]) drawArtStroke(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    cvs.addEventListener('touchend', resetArtDrawing);
    cvs.addEventListener('touchcancel', resetArtDrawing);
    cvs.addEventListener('touchmove', (e) => {
      if (artRuntime.drawing && currentActiveView === 'view-bao-linh') {
        if (e.cancelable) e.preventDefault();
        if (e.touches[0]) drawArtStroke(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
    window.addEventListener('resize', () => {
      if (currentActiveView === 'view-bao-linh') {
        initArtCanvas();
      }
    }, { passive: true });
  }
}

// --- 8.5 PHÚC KHANG (GUITAR HỖ TRỢ BẤM & VUỐT QUA CÁC DÂY ĐÀN) ---
const guitarSequenceTimers = [];

function setGuitarLabel(text) {
  const lbl = document.getElementById('guitarLastPlayedLabel');
  if (lbl) lbl.textContent = text;
}

function pluckGuitarString(freq, el, label = '') {
  playTone('triangle', freq, 0.22, 0.9);
  if (label) {
    clearNoteSequence(guitarSequenceTimers);
    setGuitarLabel(label);
  }
  if (el) {
    el.classList.remove('guitar-plucked');
    void el.offsetWidth;
    el.classList.add('guitar-plucked');
  }
}

function strumChordPreset(freqs, chordName, stringIndices = null) {
  setGuitarLabel(chordName);
  const bars = document.querySelectorAll('#guitarStringsBox .guitar-string-bar');
  scheduleNoteSequence(guitarSequenceTimers, 'view-phuc-khang', freqs, 70, (f, idx) => {
    const stringIdx = Array.isArray(stringIndices) && stringIndices[idx] !== undefined
      ? stringIndices[idx]
      : (idx % bars.length);
    pluckGuitarString(f, bars[stringIdx], '');
  });
}

function populateGuitarStrings() {
  const box = document.getElementById('guitarStringsBox');
  if (!box) return;
  box.innerHTML = '';

  const stringRows = [];
  let isStrumming = false;
  let lastStrummedIdx = -1;

  const pluckByIndex = (idx) => {
    const entry = stringRows[idx];
    if (!entry) return;
    pluckGuitarString(entry.data.freq, entry.bar, entry.data.label);
  };

  GUITAR_STRINGS.forEach((s, idx) => {
    const row = document.createElement('div');
    row.className = 'guitar-string-row';
    row.tabIndex = 0;
    row.setAttribute('role', 'button');
    row.setAttribute('aria-label', `${s.label} (${s.note})`);
    row.dataset.stringIdx = String(idx);

    const tag = document.createElement('span');
    tag.className = 'guitar-note-tag';
    tag.textContent = s.note;

    const bar = document.createElement('div');
    bar.className = 'guitar-string-bar';
    bar.style.height = `${s.height}px`;

    row.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pluckByIndex(idx);
      }
    };

    row.append(tag, bar);
    box.appendChild(row);
    stringRows.push({ row, bar, data: s });
  });

  const handlePointerAt = (clientX, clientY) => {
    const target = document.elementFromPoint(clientX, clientY);
    const row = target && target.closest ? target.closest('.guitar-string-row') : null;
    if (!row || !box.contains(row)) return;
    const idx = Number(row.dataset.stringIdx);
    if (!Number.isNaN(idx) && idx !== lastStrummedIdx) {
      lastStrummedIdx = idx;
      pluckByIndex(idx);
    }
  };

  box.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isStrumming = true;
    lastStrummedIdx = -1;
    if (box.setPointerCapture) {
      try { box.setPointerCapture(e.pointerId); } catch (err) {}
    }
    handlePointerAt(e.clientX, e.clientY);
  });

  box.addEventListener('pointermove', (e) => {
    if (!isStrumming) return;
    handlePointerAt(e.clientX, e.clientY);
  });

  const stopStrum = () => {
    isStrumming = false;
    lastStrummedIdx = -1;
  };
  box.addEventListener('pointerup', stopStrum);
  box.addEventListener('pointercancel', stopStrum);
}

function initBioCanvas(token) {
  let phase = 0;
  mountAnimatedCanvas({
    canvasId: 'bioCanvas',
    viewId: 'view-phuc-khang',
    token,
    getSize: () => ({ width: window.innerWidth, height: window.innerHeight }),
    isStatic: () => prefersReducedMotion,
    render: ({ ctx, width, height, dt }) => {
      ctx.clearRect(0, 0, width, height);
      if (!prefersReducedMotion) {
        phase += 0.025 * dt;
      }

      const centerY = height * 0.5;
      const amplitude = Math.min(82, height * 0.13);
      const freq = 0.011;
      const phaseOffset = Math.PI * 0.78;

      const step = isLowEndDevice ? 38 : 28;
      for (let x = -step; x <= width + step; x += step) {
        const a1 = x * freq + phase;
        const a2 = a1 + phaseOffset;

        const y1 = centerY + Math.sin(a1) * amplitude;
        const y2 = centerY + Math.sin(a2) * amplitude;
        const z1 = Math.cos(a1);
        const z2 = Math.cos(a2);
        const midY = (y1 + y2) * 0.5;

        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.28)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, midY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#a7f3d0';
        ctx.fill();

        const r1 = 3.2 + (z1 + 1) * 2.1;
        ctx.beginPath();
        ctx.arc(x, y1, r1, 0, Math.PI * 2);
        ctx.fillStyle = z1 >= 0 ? '#10b981' : '#22d3ee';
        ctx.globalAlpha = 0.45 + (z1 + 1) * 0.27;
        ctx.fill();

        const r2 = 3.2 + (z2 + 1) * 2.1;
        ctx.beginPath();
        ctx.arc(x, y2, r2, 0, Math.PI * 2);
        ctx.fillStyle = z2 >= 0 ? '#34d399' : '#a7f3d0';
        ctx.globalAlpha = 0.45 + (z2 + 1) * 0.27;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      [0, phaseOffset].forEach((offsetVal, idx) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const y = centerY + Math.sin(x * freq + phase + offsetVal) * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = idx === 0 ? '#10b981' : '#34d399';
        ctx.lineWidth = 2.6;
        ctx.globalAlpha = 0.58;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
  });
}

// ==========================================================================
// 9. KHỞI TẠO DỮ LIỆU ĐỘNG, ĐỒNG BỘ UI & HASH ROUTING
// ==========================================================================
populateMemberAvatars();
populateMemberProfiles();
populateAssignmentsGrid();
populateGuitarStrings();
rebuildSearchIndex();
updateVisitedUI();

syncViewFromHash(true);
if (currentActiveView === 'home') {
  startHomeSpaceLoop();
}
