let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

const seasonData = {
  spring: {
    day: { badge: '春・白晝｜和紙櫻枝與微風', title: '🌸 春季委託｜VTuber 立繪與角色設定', desc: '白天飄落粉櫻，拖曳滑鼠會灑出花瓣與蝶影；適合新企劃與出道視覺。', pool: '春・白晝' },
    night: { badge: '春・黑夜｜夜櫻燈籠與草浪', title: '🏮 春夜委託｜夜櫻人設與角色差分', desc: '紫藤夜櫻暮色搭配隨風擺動的草浪，適合審閱角色光影與髮絲。', pool: '春・黑夜' },
    meta: '均價 NT$ 18,000–45,000',
    posterKicker: 'SPRING ATELIER POSTER',
    posterTitle: '《花見帖・春風與立繪》',
    posterSub: '策展主視覺示範・委tour 館藏 #WT-01',
    posterImg: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80',
    specialName: '🌸 櫻花墨暈',
    specialHint: '春季限定特殊筆刷：櫻花墨暈；拖曳時帶出柔粉花瓣暈染。',
    items: [
      { name: '星穹歌姬出道立繪', artist: 'Mori 繪室', price: 'NT$ 24,000', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80' },
      { name: '三視圖設定與服裝表', artist: '青檸工作室', price: 'NT$ 18,000', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80' }
    ],
    gacha: ['粉櫻夜燈 VTuber 立繪', '春雨精靈角色三視圖', '花瓣披風見習歌姬'],
    colors: ['#E2A3B3', '#F5D5DE', '#FAF7F2', '#C47689']
  },
  summer: {
    day: { badge: '夏・白晝｜和紙海報與日光微塵', title: '☀️ 夏季委託｜品牌主視覺、海報與祭典 KV', desc: '白晝呈現苔綠和紙海報感，切到黑夜則轉為青苔夏夜與螢火蟲微光。', pool: '夏・白晝' },
    night: { badge: '夏・黑夜｜夏夜螢火蟲與屋台燈', title: '🪲 夏夜委託｜祭典海報與螢火氛圍插畫', desc: '螢火蟲在畫面中緩慢明滅，適合對照夜間宣傳圖與策展海報。', pool: '夏・黑夜' },
    meta: '均價 NT$ 8,000–22,000',
    posterKicker: 'SUMMER EXHIBITION POSTER',
    posterTitle: '《夏祭海報・午后與螢火》',
    posterSub: '策展主視覺示範・委tour 館藏 #WT-04',
    posterImg: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=80',
    specialName: '🪲 螢火光筆',
    specialHint: '夏季限定特殊筆刷：螢火光筆（保留你喜歡的微光感）。',
    items: [
      { name: '夏日祭典主視覺海報', artist: '白晝企劃', price: 'NT$ 14,500', img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80' },
      { name: '螢火溪谷聯名 KV', artist: '霓虹工場', price: 'NT$ 16,000', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80' }
    ],
    gacha: ['螢火蟲溪畔的夏日 KV', '屋頂煙火祭典主視覺', '海邊和紙海報聯名圖'],
    colors: ['#A9D68A', '#E6CFA0', '#C96A55', '#FAF7F2']
  },
  autumn: {
    day: { badge: '秋・白晝｜焙茶楓葉與書封', title: '🍁 秋季委託｜書籍封面、專輯視覺與背景', desc: '白天飄落暖橘楓葉，切到黑夜則轉為琥珀銀杏夜與柔和落葉。', pool: '秋・白晝' },
    night: { badge: '秋・黑夜｜銀杏落葉與深夜書房', title: '🍂 秋夜委託｜敘事背景與專輯夜版封面', desc: '琥珀暮色搭配金黃銀杏葉，適合長篇企劃與黑膠封套。', pool: '秋・黑夜' },
    meta: '均價 NT$ 10,000–28,000',
    posterKicker: 'AUTUMN FOLIO POSTER',
    posterTitle: '《錦秋書封・銀杏與楓影》',
    posterSub: '策展主視覺示範・委tour 館藏 #WT-09',
    posterImg: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    specialName: '🍁 楓銀金粉',
    specialHint: '秋季限定特殊筆刷：楓銀金粉，適合書封描金與秋葉層次。',
    items: [
      { name: '霧藍散文集封面＋書腰', artist: '霧藍書房', price: 'NT$ 16,000', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80' },
      { name: '深夜唱片行背景美術', artist: '星野繪房', price: 'NT$ 14,000', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80' }
    ],
    gacha: ['楓葉車站的深夜唱片行', '銀杏大道下的書店封面', '獨立樂團黑膠內頁插畫'],
    colors: ['#DFB16B', '#B36A3E', '#E8C88A', '#FAF7F2']
  },
  winter: {
    day: { badge: '冬・白晝｜晴雪與湯煙小屋', title: '❄️ 冬季委託｜Live2D 拆件、差分與貼圖', desc: '白天飄落晴雪，夜晚則在遠景亮起雪國町屋燈火與溫泉湯煙。', pool: '冬・白晝' },
    night: { badge: '冬・黑夜｜町燈雪花與溫泉猴', title: '♨️ 冬夜委託｜雪町燈火與直播表情差分', desc: '遠景窗燈與雪晶交錯，方便檢視去背邊緣與冬裝差分。', pool: '冬・黑夜' },
    meta: '均價 NT$ 3,200–16,000',
    posterKicker: 'WINTER ONSEN POSTER',
    posterTitle: '《雪町湯煙・冬夜差分集》',
    posterSub: '策展主視覺示範・委tour 館藏 #WT-12',
    posterImg: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
    specialName: '❄️ 霜雪粉彩',
    specialHint: '冬季限定特殊筆刷：霜雪粉彩（不走螢光，改為柔和霧藍粉彩）。',
    items: [
      { name: 'Live2D 拆件與 6 款差分', artist: 'PixelBoy_TW', price: 'NT$ 9,800', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80' },
      { name: '雪國 Q 版貼圖 12 入', artist: '雪球社', price: 'NT$ 5,500', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80' }
    ],
    gacha: ['雪町燈火下的 VTuber 差分', '圍圍巾的 8 款直播貼圖', '溫泉雪猴吉祥物拆件'],
    colors: ['#9EC5D9', '#DCEAF2', '#FAF7F2', '#7BA5BD']
  }
};

function getFinaleSvg(season, side) {
  if (season === 'summer') {
    const label = side === 'left' ? '夏祭屋台' : '甘味處';
    return `
      <svg viewBox="0 0 300 220" aria-hidden="true">
        <line x1="20" y1="30" x2="280" y2="30" stroke="#E8CFA0" stroke-width="2.5"/>
        <circle cx="70" cy="46" r="12" fill="#C96A55"/><circle cx="150" cy="46" r="12" fill="#E8C88A"/><circle cx="230" cy="46" r="12" fill="#C96A55"/>
        <polygon points="24,105 150,66 276,105" fill="#9E4738"/>
        <rect x="38" y="105" width="224" height="115" rx="8" fill="#FAF5EC" stroke="#4A3F35" stroke-width="3"/>
        <rect x="64" y="82" width="172" height="32" rx="6" fill="#2F2D2B"/>
        <text x="150" y="103" text-anchor="middle" fill="#FAF5EC" font-size="16" font-weight="800">${label}</text>
        <rect x="62" y="132" width="176" height="62" rx="6" fill="#E6CFA0" opacity="0.65"/>
      </svg>`;
  }
  if (season === 'spring') {
    return `
      <svg viewBox="0 0 300 220" aria-hidden="true">
        <rect x="136" y="100" width="26" height="120" rx="6" fill="#6E5245"/>
        <circle cx="95" cy="96" r="46" fill="#E2A3B3"/>
        <circle cx="155" cy="76" r="54" fill="#ECC0CB"/>
        <circle cx="212" cy="100" r="44" fill="#D98B9E"/>
        <path d="M0 220 Q75 170 150 205 T300 185 L300 220 Z" fill="#6D8A74"/>
      </svg>`;
  }
  if (season === 'autumn') {
    const color = side === 'left' ? '#B36A3E' : '#DFB16B';
    return `
      <svg viewBox="0 0 300 220" aria-hidden="true">
        <path d="M148 220 L148 118 L108 84 M148 134 L196 92" stroke="#5A3E2E" stroke-width="14" stroke-linecap="round" fill="none"/>
        <circle cx="98" cy="86" r="50" fill="${color}"/>
        <circle cx="164" cy="72" r="58" fill="${color}" opacity="0.92"/>
        <circle cx="218" cy="98" r="44" fill="${color}" opacity="0.85"/>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 300 220" aria-hidden="true">
      <polygon points="36,115 110,65 184,115" fill="#4F6D8A"/>
      <rect x="52" y="115" width="116" height="85" rx="6" fill="#DCEAF2"/>
      <rect x="78" y="136" width="26" height="24" rx="4" fill="#F2C879"/>
      <rect x="118" y="136" width="26" height="24" rx="4" fill="#F2C879"/>
      <ellipse cx="220" cy="184" rx="68" ry="28" fill="#6C98B3"/>
      <circle cx="220" cy="156" r="20" fill="#6E5245"/>
      <circle cx="212" cy="152" r="3" fill="#FAF7F2"/><circle cx="228" cy="152" r="3" fill="#FAF7F2"/>
      <path d="M196 124 Q220 108 244 124" stroke="#FAF7F2" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`;
}

let currentSeason = 'summer';
let currentTod = 'day';
let strokeType = 'ink';
let particles = [];
let trailParticles = [];
let pointer = { x: -999, y: -999 };
let lastTrailTime = 0;
let finaleTimer = null;

function initParticles() {
  const c = document.getElementById('seasonCanvas');
  if (!c) return;
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  const count = currentTod === 'night' && currentSeason === 'summer' ? 36 : 28;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    r: Math.random() * 4 + 2, vx: (Math.random() - 0.5) * 1.0,
    vy: currentSeason === 'summer' && currentTod === 'night' ? (Math.random() - 0.5) * 0.55 : Math.random() * 1.0 + 0.4,
    phase: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2
  }));
}

function spawnTrail(x, y) {
  const now = performance.now();
  if (now - lastTrailTime < 45) return;
  lastTrailTime = now;
  trailParticles.push({ x, y, vx: (Math.random() - 0.5) * 1.6, vy: -0.5 - Math.random() * 1.1, life: 1, size: 4 + Math.random() * 4, rot: Math.random() * Math.PI * 2 });
  if (trailParticles.length > 55) trailParticles.shift();
}

function drawMapleLeaf(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.4); ctx.lineTo(r * 0.45, -r * 0.35); ctx.lineTo(r * 1.35, -r * 0.45);
  ctx.lineTo(r * 0.7, r * 0.35); ctx.lineTo(r * 0.9, r * 1.15); ctx.lineTo(0, r * 0.7);
  ctx.lineTo(-r * 0.9, r * 1.15); ctx.lineTo(-r * 0.7, r * 0.35); ctx.lineTo(-r * 1.35, -r * 0.45);
  ctx.lineTo(-r * 0.45, -r * 0.35); ctx.closePath(); ctx.fill();
}

function drawSnowflake(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 1.4, Math.sin(a) * r * 1.4);
  }
  ctx.stroke();
}

function renderScenery() {
  const bg = document.getElementById('bgSceneryCanvas');
  if (!bg) return;
  bg.width = window.innerWidth; bg.height = window.innerHeight;
  const ctx = bg.getContext('2d');
  ctx.clearRect(0, 0, bg.width, bg.height);

  if (currentSeason === 'spring' && currentTod === 'night') {
    const t = performance.now() * 0.002;
    ctx.strokeStyle = 'rgba(226, 163, 179, 0.22)'; ctx.lineWidth = 2;
    for (let x = 0; x < bg.width; x += 28) {
      const sway = Math.sin(t + x * 0.02) * 16;
      ctx.beginPath(); ctx.moveTo(x, bg.height); ctx.quadraticCurveTo(x + sway * 0.5, bg.height - 32, x + sway, bg.height - 60); ctx.stroke();
    }
  }
  if (currentSeason === 'winter' && currentTod === 'night') {
    const baseY = bg.height - 44;
    for (let x = 24; x < bg.width - 24; x += 72) {
      ctx.fillStyle = 'rgba(242, 200, 121, 0.24)'; ctx.fillRect(x, baseY, 34, 20);
      ctx.fillStyle = 'rgba(250, 232, 184, 0.55)'; ctx.fillRect(x + 6, baseY + 5, 8, 10); ctx.fillRect(x + 20, baseY + 5, 8, 10);
    }
  }
}

function renderParticles() {
  const c = document.getElementById('seasonCanvas');
  if (c) {
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    particles.forEach((p) => {
      const dx = p.x - pointer.x, dy = p.y - pointer.y, dist = Math.hypot(dx, dy);
      if (dist < 130 && dist > 1) { p.vx += (dx / dist) * 0.07; p.vy += (dy / dist) * 0.04; }
      p.vx *= 0.985; p.x += p.vx + Math.sin(p.phase) * 0.25; p.y += p.vy; p.phase += 0.03; p.rot += 0.015;
      if (p.y > c.height + 20) p.y = -20; if (p.y < -20) p.y = c.height + 20;
      if (p.x > c.width + 20) p.x = -20; if (p.x < -20) p.x = c.width + 20;

      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (currentSeason === 'summer' && currentTod === 'night') {
        const a = 0.25 + 0.7 * Math.abs(Math.sin(p.phase * 1.4));
        ctx.fillStyle = `rgba(186, 230, 126, ${a})`; ctx.shadowColor = '#B7E47A'; ctx.shadowBlur = 11;
        ctx.beginPath(); ctx.arc(0, 0, p.r * 0.75, 0, Math.PI * 2); ctx.fill();
      } else if (currentSeason === 'autumn') {
        ctx.fillStyle = currentTod === 'night' ? 'rgba(223, 177, 107, 0.82)' : 'rgba(179, 106, 62, 0.72)';
        drawMapleLeaf(ctx, p.r * 1.15);
      } else if (currentSeason === 'winter') {
        ctx.strokeStyle = currentTod === 'night' ? 'rgba(158, 197, 217, 0.82)' : 'rgba(91, 126, 150, 0.65)';
        ctx.lineWidth = 1.4; drawSnowflake(ctx, p.r * 0.9);
      } else {
        ctx.fillStyle = currentTod === 'night' ? 'rgba(226, 163, 179, 0.78)' : 'rgba(196, 118, 137, 0.66)';
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.65, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });

    trailParticles = trailParticles.filter((tp) => tp.life > 0.02);
    trailParticles.forEach((tp) => {
      tp.x += tp.vx; tp.y += tp.vy; tp.rot += 0.07; tp.life *= 0.95;
      ctx.save(); ctx.translate(tp.x, tp.y); ctx.rotate(tp.rot); ctx.globalAlpha = tp.life * 0.8;
      if (currentSeason === 'spring') {
        ctx.fillStyle = '#E2A3B3'; ctx.beginPath();
        ctx.ellipse(-tp.size * 0.5, 0, tp.size * 0.55, tp.size * 0.32, -0.4, 0, Math.PI * 2);
        ctx.ellipse(tp.size * 0.5, 0, tp.size * 0.55, tp.size * 0.32, 0.4, 0, Math.PI * 2); ctx.fill();
      } else if (currentSeason === 'summer') {
        ctx.fillStyle = currentTod === 'night' ? '#B7E47A' : '#8AA399';
        ctx.beginPath(); ctx.arc(0, 0, tp.size * 0.45, 0, Math.PI * 2); ctx.fill();
      } else if (currentSeason === 'autumn') {
        ctx.fillStyle = '#DFB16B'; ctx.fillRect(-tp.size * 0.5, -tp.size * 0.25, tp.size, tp.size * 0.5);
      } else {
        ctx.strokeStyle = '#9EC5D9'; ctx.lineWidth = 1.4; drawSnowflake(ctx, tp.size * 0.45);
      }
      ctx.restore();
    });
  }
  renderScenery();
  requestAnimationFrame(renderParticles);
}

function triggerSeasonalFinale(season = currentSeason) {
  const stage = document.getElementById('finaleStage');
  const canvas = document.getElementById('finaleFireworkCanvas');
  const left = document.getElementById('finaleLeft');
  const right = document.getElementById('finaleRight');
  const caption = document.getElementById('finaleCaption');
  if (!stage || !canvas || !left || !right || !caption) return;

  const s = seasonData[season] || seasonData.summer;
  clearTimeout(finaleTimer);
  left.innerHTML = getFinaleSvg(season, 'left');
  right.innerHTML = getFinaleSvg(season, 'right');
  caption.textContent = `${s[currentTod].badge.split('｜')[0]}・委託完成謝幕`;

  stage.classList.add('is-active');
  requestAnimationFrame(() => stage.classList.add('is-rising'));

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth || 1200; canvas.height = window.innerHeight || 800;
  const sparks = [];
  [0.28, 0.5, 0.72].forEach((ratio, idx) => {
    const cx = canvas.width * ratio, cy = canvas.height * (0.28 + (idx % 2) * 0.08);
    for (let i = 0; i < 38; i++) {
      const a = (Math.PI * 2 * i) / 38 + Math.random() * 0.15;
      const sp = 2.0 + Math.random() * 4.8;
      sparks.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, alpha: 1, size: season === 'autumn' ? 4.8 : 3.2, color: s.colors[i % s.colors.length], shape: season === 'autumn' ? 'leaf' : 'dot' });
    }
  });

  let frames = 0;
  function animateSparks() {
    frames += 1; ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks.forEach((sp) => {
      sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.06; sp.vx *= 0.985; sp.alpha = Math.max(0, 1 - frames / 95);
      ctx.save(); ctx.globalAlpha = sp.alpha; ctx.fillStyle = sp.color; ctx.beginPath();
      if (sp.shape === 'leaf') ctx.ellipse(sp.x, sp.y, sp.size * 1.3, sp.size * 0.6, frames * 0.08, 0, Math.PI * 2);
      else ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fill(); ctx.restore();
    });
    if (frames < 95) requestAnimationFrame(animateSparks);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animateSparks();

  finaleTimer = setTimeout(() => {
    stage.classList.remove('is-rising');
    setTimeout(() => stage.classList.remove('is-active'), 720);
  }, 2700);
}

function applyAtmosphere(silent = false) {
  document.documentElement.setAttribute('data-season', currentSeason);
  document.documentElement.setAttribute('data-tod', currentTod);

  const s = seasonData[currentSeason];
  const info = s[currentTod];
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setText('atmosphereBadge', info.badge);
  setText('seasonTitle', info.title);
  setText('seasonDesc', info.desc);
  setText('seasonMeta', s.meta);
  setText('gachaBudget', `目前扭蛋池：${info.pool}`);
  setText('posterSeasonLabel', s.posterKicker);
  setText('posterTitle', s.posterTitle);
  setText('posterSub', s.posterSub);
  setText('specialBrushBtn', s.specialName);
  setText('brushHint', s.specialHint);

  const magImg = document.getElementById('magImg');
  if (magImg && magImg.src !== s.posterImg) magImg.src = s.posterImg;

  document.querySelectorAll('.season-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.season === currentSeason));
  document.querySelectorAll('.tod-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.todBtn === currentTod));

  const grid = document.getElementById('marketGrid');
  if (grid) {
    grid.innerHTML = s.items.map((a) => `
      <article class="paper-card art-card">
        <div class="art-thumb">
          <img src="${a.img}" alt="${a.name}" />
          <span class="art-badge">${currentTod === 'night' ? '🌙 夜版' : '☀️ 日版'}</span>
        </div>
        <div class="art-body">
          <div><h4>${a.name}</h4><p>${a.artist}</p></div>
          <div class="art-foot">
            <span class="art-price tabular-nums">${a.price}</span>
            <button type="button" class="fav-btn" data-title="${a.name}">♡</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  initParticles();
  if (!silent) showToast(`已切換為「${info.badge}」`);
}

function fireConfetti() {
  const c = document.getElementById('confettiCanvas');
  if (!c) return;
  const cx = c.getContext('2d');
  c.width = window.innerWidth || 1000; c.height = window.innerHeight || 700;
  const colors = seasonData[currentSeason].colors;
  const list = Array.from({ length: 65 }, () => ({
    x: c.width / 2, y: c.height / 2, vx: (Math.random() - 0.5) * 13, vy: (Math.random() - 0.8) * 13,
    s: Math.random() * 6 + 4, color: colors[Math.floor(Math.random() * colors.length)], life: 90
  }));
  function frame() {
    cx.clearRect(0, 0, c.width, c.height);
    list.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.life--; cx.fillStyle = p.color; cx.fillRect(p.x, p.y, p.s, p.s); });
    if (list.some((p) => p.life > 0)) requestAnimationFrame(frame);
    else cx.clearRect(0, 0, c.width, c.height);
  }
  frame();
}

document.addEventListener('DOMContentLoaded', () => {
  const glow = document.getElementById('cursorGlow');
  const updatePointer = (x, y) => {
    pointer.x = x; pointer.y = y;
    if (glow) { glow.style.left = `${x}px`; glow.style.top = `${y}px`; }
    spawnTrail(x, y);
  };
  window.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
  window.addEventListener('touchmove', (e) => { if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });

  document.getElementById('seasonBar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.season-btn');
    if (btn) { currentSeason = btn.dataset.season; applyAtmosphere(); }
  });
  document.getElementById('todBar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tod-btn]');
    if (btn) { currentTod = btn.dataset.todBtn; applyAtmosphere(); }
  });
  document.getElementById('previewFinaleBtn')?.addEventListener('click', () => triggerSeasonalFinale(currentSeason));

  const i18n = {
    'zh-TW': { nav_market: '四季策展館', nav_play: '塗鴉與扭蛋', nav_lab: '筆觸與試算', nav_hub: '里程碑與參考板', nav_guide: '巡禮指南', cta_post: '發布委託', btn_explore: '逛四季委託策展館', btn_calc: '試算委託報價', btn_finale: '預覽本季謝幕煙火', btn_fav: '收藏 ＋' },
    'ja': { nav_market: '四季ギャラリー', nav_play: '落書き＆ガチャ', nav_lab: '筆致＆見積もり', nav_hub: '進捗＆ボード', nav_guide: '巡礼ガイド', cta_post: '依頼を出す', btn_explore: '四季ギャラリーを見る', btn_calc: '料金を試算する', btn_finale: 'フィナーレ花火を見る', btn_fav: '保存 ＋' },
    'en': { nav_market: 'Seasons', nav_play: 'Sketch & Gacha', nav_lab: 'Brushes & Quote', nav_hub: 'Milestones', nav_guide: 'Guide', cta_post: 'Post Brief', btn_explore: 'Explore Seasons', btn_calc: 'Estimate Quote', btn_finale: 'Preview Finale', btn_fav: 'Save ＋' }
  };
  document.getElementById('langSelect')?.addEventListener('change', (e) => {
    const dict = i18n[e.target.value] || i18n['zh-TW'];
    document.querySelectorAll('[data-i18n]').forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
  });

  document.getElementById('heroFavBtn')?.addEventListener('click', () => showToast('❤️ 已收藏到委託清單！'));
  document.getElementById('marketGrid')?.addEventListener('click', (e) => {
    const fav = e.target.closest('.fav-btn');
    if (fav) { fav.textContent = fav.textContent === '♡' ? '♥' : '♡'; showToast(`已更新「${fav.dataset.title}」收藏`); }
  });

  const magBox = document.getElementById('magBox'), magImg = document.getElementById('magImg'), magGlass = document.getElementById('magGlass');
  const moveMag = (clientX, clientY) => {
    if (!magBox || !magImg || !magGlass) return;
    const r = magBox.getBoundingClientRect();
    const x = clientX - r.left, y = clientY - r.top;
    magGlass.style.display = 'block';
    magGlass.style.backgroundImage = `url('${magImg.src}')`;
    magGlass.style.backgroundSize = `${r.width * 2.2}px ${r.height * 2.2}px`;
    magGlass.style.left = `${x - 60}px`; magGlass.style.top = `${y - 60}px`;
    magGlass.style.backgroundPosition = `-${x * 2.2 - 60}px -${y * 2.2 - 60}px`;
  };
  magBox?.addEventListener('mousemove', (e) => moveMag(e.clientX, e.clientY));
  magBox?.addEventListener('touchmove', (e) => { if (e.touches[0]) moveMag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  magBox?.addEventListener('mouseleave', () => { if (magGlass) magGlass.style.display = 'none'; });

  const drawCanvas = document.getElementById('drawCanvas');
  if (drawCanvas) {
    const ctx = drawCanvas.getContext('2d');
    ctx.fillStyle = '#FAF7F2'; ctx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);
    let drawing = false, brushColor = '#2F2D2B';
    document.getElementById('brushToolbar')?.addEventListener('click', (e) => {
      const b = e.target.closest('.swatch');
      if (!b) return;
      brushColor = b.dataset.color;
      document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s === b));
      showToast('✏️ 已切換筆刷顏色');
    });
    const getPos = (e) => {
      const r = drawCanvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: (t.clientX - r.left) * (drawCanvas.width / r.width), y: (t.clientY - r.top) * (drawCanvas.height / r.height) };
    };
    const start = (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
    const move = (e) => { if (!drawing) return; e.preventDefault(); const p = getPos(e); ctx.lineWidth = document.getElementById('brushSize')?.value || 5; ctx.lineCap = 'round'; ctx.strokeStyle = brushColor; ctx.lineTo(p.x, p.y); ctx.stroke(); };
    drawCanvas.addEventListener('mousedown', start); drawCanvas.addEventListener('mousemove', move); window.addEventListener('mouseup', () => drawing = false);
    drawCanvas.addEventListener('touchstart', start, { passive: false }); drawCanvas.addEventListener('touchmove', move, { passive: false }); window.addEventListener('touchend', () => drawing = false);
    document.getElementById('clearCanvasBtn')?.addEventListener('click', () => { ctx.fillStyle = '#FAF7F2'; ctx.fillRect(0, 0, drawCanvas.width, drawCanvas.height); showToast('🧹 已清空塗鴉板'); });
    document.getElementById('downloadSketchBtn')?.addEventListener('click', () => { const a = document.createElement('a'); a.download = 'weitour-sketch.png'; a.href = drawCanvas.toDataURL(); a.click(); showToast('📥 草稿已下載'); });
  }

  // 筆觸預覽器（依季節替換特殊筆刷）
  const strokeCanvas = document.getElementById('strokeCanvas');
  if (strokeCanvas) {
    const sctx = strokeCanvas.getContext('2d');
    sctx.fillStyle = '#FAF7F2'; sctx.fillRect(0, 0, strokeCanvas.width, strokeCanvas.height);
    let sDrawing = false;
    document.getElementById('strokePresetBar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.stroke-btn');
      if (!btn) return;
      strokeType = btn.dataset.stroke;
      document.querySelectorAll('.stroke-btn').forEach((b) => b.classList.toggle('active', b === btn));
      showToast(`已切換為「${btn.textContent}」`);
    });
    const spos = (e) => {
      const r = strokeCanvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: (t.clientX - r.left) * (strokeCanvas.width / r.width), y: (t.clientY - r.top) * (strokeCanvas.height / r.height) };
    };
    strokeCanvas.addEventListener('pointerdown', (e) => { sDrawing = true; const p = spos(e); sctx.beginPath(); sctx.moveTo(p.x, p.y); });
    strokeCanvas.addEventListener('pointermove', (e) => {
      if (!sDrawing) return;
      const p = spos(e);
      sctx.lineCap = 'round';
      if (strokeType === 'special') {
        if (currentSeason === 'summer') {
          sctx.shadowColor = '#B7E47A'; sctx.shadowBlur = 14; sctx.strokeStyle = '#E4F7B8'; sctx.lineWidth = 6;
        } else if (currentSeason === 'spring') {
          sctx.shadowColor = '#E2A3B3'; sctx.shadowBlur = 10; sctx.strokeStyle = 'rgba(218, 139, 158, 0.72)'; sctx.lineWidth = 12;
        } else if (currentSeason === 'autumn') {
          sctx.shadowColor = '#DFB16B'; sctx.shadowBlur = 6; sctx.strokeStyle = '#C98A3A'; sctx.lineWidth = 5;
        } else {
          sctx.shadowBlur = 0; sctx.strokeStyle = 'rgba(130, 169, 194, 0.65)'; sctx.lineWidth = 14;
        }
      } else if (strokeType === 'marker') {
        sctx.shadowBlur = 0; sctx.strokeStyle = 'rgba(110, 125, 136, 0.38)'; sctx.lineWidth = 18;
      } else {
        sctx.shadowBlur = 0; sctx.strokeStyle = '#2F2D2B'; sctx.lineWidth = 3;
      }
      sctx.lineTo(p.x, p.y); sctx.stroke();
    });
    window.addEventListener('pointerup', () => sDrawing = false);
  }

  const calcType = document.getElementById('calcType'), calcLicense = document.getElementById('calcLicense'), calcTotal = document.getElementById('calcTotal');
  const updateCalc = () => {
    const total = Math.round(Number(calcType?.value || 14500) * Number(calcLicense?.value || 1));
    if (calcTotal) calcTotal.textContent = `NT$ ${total.toLocaleString()}`;
    return total;
  };
  calcType?.addEventListener('change', updateCalc);
  calcLicense?.addEventListener('change', updateCalc);
  updateCalc();

  document.getElementById('spinGachaBtn')?.addEventListener('click', () => {
    const box = document.getElementById('gachaBox');
    if (!box) return;
    box.classList.remove('animate-shake'); void box.offsetWidth; box.classList.add('animate-shake');
    const pool = seasonData[currentSeason].gacha;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    document.getElementById('gachaEmoji').textContent = currentTod === 'night' ? '🏮' : '✨';
    document.getElementById('gachaResult').textContent = `✨ ${pick}`;
    showToast('🎰 抽中本季日夜靈感！');
  });

  document.getElementById('milestoneGroup')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.ms-btn');
    if (!btn) return;
    const step = Number(btn.dataset.step);
    const map = { 1: [30, '3,000'], 2: [70, '7,000'], 3: [100, '10,000'] };
    document.getElementById('progressBar').style.width = `${map[step][0]}%`;
    document.getElementById('releasedAmount').textContent = map[step][1];
    document.querySelectorAll('.ms-btn').forEach((el) => { el.style.borderColor = Number(el.dataset.step) <= step ? 'var(--accent)' : 'var(--border)'; });
    if (step === 3) { fireConfetti(); triggerSeasonalFinale(currentSeason); showToast('🎉 完稿驗收完成！四季謝幕煙火綻放！'); }
  });

  const moodboard = document.getElementById('moodboard');
  let dragged = null;
  moodboard?.addEventListener('dragstart', (e) => { const item = e.target.closest('.mood-item'); if (item) { dragged = item; item.style.opacity = '0.45'; } });
  moodboard?.addEventListener('dragend', (e) => { const item = e.target.closest('.mood-item'); if (item) item.style.opacity = '1'; });
  moodboard?.addEventListener('dragover', (e) => e.preventDefault());
  moodboard?.addEventListener('drop', (e) => {
    const target = e.target.closest('.mood-item');
    if (target && dragged && target !== dragged) {
      const all = [...moodboard.children];
      if (all.indexOf(dragged) < all.indexOf(target)) target.after(dragged); else target.before(dragged);
      showToast('🔄 已更新參考板順序');
    }
  });
  document.getElementById('moodUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file || !moodboard) return;
    const r = new FileReader();
    r.onload = (ev) => {
      const div = document.createElement('div');
      div.draggable = true; div.className = 'mood-item';
      div.innerHTML = `<img src="${ev.target.result}" alt="參考圖" style="width:100%;height:100%;object-fit:cover;pointer-events:none;" />`;
      moodboard.appendChild(div); showToast('📸 已新增參考圖');
    };
    r.readAsDataURL(file);
  });

  const modal = document.getElementById('commissionModal');
  const openModal = () => modal?.classList.add('open');
  const closeModal = () => modal?.classList.remove('open');
  document.getElementById('openModalBtn')?.addEventListener('click', openModal);
  document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
  document.getElementById('applyCalcBtn')?.addEventListener('click', () => {
    const total = updateCalc();
    const input = document.getElementById('modalBudgetInput');
    if (input) input.value = `NT$ ${total.toLocaleString()}`;
    openModal();
  });
  document.getElementById('submitModalBtn')?.addEventListener('click', () => {
    const s = document.getElementById('modalSeasonSelect')?.value;
    if (s) currentSeason = s;
    closeModal(); applyAtmosphere(true); fireConfetti(); triggerSeasonalFinale(currentSeason);
    showToast('🎉 委託已發布並升起四季謝幕煙火！');
  });

  window.addEventListener('resize', initParticles);
  applyAtmosphere(true);
  renderParticles();
});
