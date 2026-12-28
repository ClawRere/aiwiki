/* AI Wiki · Bespoke Procedural Canvas 2D Motion Engine & Zero-Lag Gallery Controller */
(() => {
  const PACK_ORDER = [
    { id: 'all', name: '全部' },
    { id: 'livelab', name: '实战特效' },
    { id: 'motion', name: '动效字典' },
    { id: 'video', name: '视频镜头' },
    { id: 'image', name: '图片与光影' },
    { id: 'method', name: '方法与工具' },
  ];

  let catalog = [];
  let activePack = document.body.dataset.defaultPack || 'all';
  let activeSubcat = '全部';
  let searchQuery = '';
  let isPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let modalItem = null;

  // Classify each entry into one of 20 distinct, accurate procedural visual archetypes
  function detectArchetype(item) {
    const t = (item.title + ' ' + item.subcat + ' ' + item.desc).toLowerCase();
    if (item.pack === 'livelab') {
      if (t.includes('3d') || t.includes('星球') || t.includes('立方') || t.includes('飞机') || t.includes('直升机')) return 'lab_3d';
      if (t.includes('加载') || t.includes('loading') || t.includes('loding')) return 'lab_loader';
      if (t.includes('游戏') || t.includes('game') || t.includes('赛车') || t.includes('玛丽')) return 'lab_game';
      return 'lab_particle';
    }
    if (item.pack === 'image') {
      if (t.includes('散景') || t.includes('bokeh') || t.includes('光晕') || t.includes('漏光')) return 'img_bokeh';
      if (t.includes('长曝光') || t.includes('追随') || t.includes('光轨')) return 'img_trails';
      if (t.includes('色差') || t.includes('chromatic') || t.includes('risograph') || t.includes('双重曝光')) return 'img_rgb';
      if (t.includes('synthwave') || t.includes('霓虹') || t.includes('蓝图') || t.includes('像素') || t.includes('体素')) return 'img_grid';
      if (t.includes('黄金时刻') || t.includes('蓝调') || t.includes('剪影') || t.includes('逆光')) return 'img_skyline';
      return 'img_lighting';
    }
    if (item.pack === 'video') {
      if (t.includes('滑动变焦') || t.includes('vertigo') || t.includes('推镜头') || t.includes('变焦') || t.includes('穿越')) return 'vid_dolly';
      if (t.includes('环绕') || t.includes('orbit') || t.includes('荷兰角') || t.includes('横滚') || t.includes('子弹时间')) return 'vid_orbit';
      if (t.includes('划像') || t.includes('叠化') || t.includes('圈出') || t.includes('j 型') || t.includes('l 型') || t.includes('剪辑')) return 'vid_cut';
      return 'vid_pan';
    }
    if (item.pack === 'method') return 'method_nodes';

    // Motion dictionary fine-grained classification
    if (t.includes('聚光灯') || t.includes('追光') || t.includes('跟随')) return 'ui_spotlight';
    if (t.includes('流光') || t.includes('擦亮') || t.includes('光晕') || t.includes('荧光笔')) return 'ui_shimmer';
    if (t.includes('磁吸') || t.includes('弹性') || t.includes('弹簧') || t.includes('触觉')) return 'ui_magnetic';
    if (t.includes('3d') || t.includes('倾斜') || t.includes('透视') || t.includes('翻面') || t.includes('翻页')) return 'ui_tilt3d';
    if (t.includes('解码') || t.includes('乱码') || t.includes('scramble')) return 'ui_scramble';
    if (t.includes('打字机') || t.includes('typewriter') || t.includes('描字')) return 'ui_typewriter';
    if (t.includes('数字') || t.includes('码表') || t.includes('加一') || t.includes('时钟') || t.includes('进度') || t.includes('蓄力')) return 'ui_counter';
    if (t.includes('跑马灯') || t.includes('marquee') || t.includes('横向')) return 'ui_marquee';
    if (t.includes('雷达') || t.includes('心跳') || t.includes('图表') || t.includes('折线') || t.includes('柱')) return 'ui_chart';
    if (t.includes('开关') || t.includes('折叠') || t.includes('抽屉') || t.includes('高亮') || t.includes('换肤')) return 'ui_toggle';
    if (t.includes('错峰') || t.includes('交错') || t.includes('stagger') || t.includes('多米诺')) return 'ui_stagger';
    return 'ui_reveal';
  }

  // Draw crisp 2D vector animation on a canvas given archetype & normalized time t (in seconds)
  function renderStage(ctx, w, h, archetype, t, seed) {
    ctx.clearRect(0, 0, w, h);

    // Subtle studio grid backdrop
    ctx.fillStyle = '#0c1428';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
    ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 20; y < h; y += 28) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const cx = w / 2;
    const cy = h / 2;
    const phase = t + (seed % 7) * 0.45;

    switch (archetype) {
      case 'ui_spotlight': {
        const sx = cx + Math.cos(phase * 1.6) * 58;
        const sy = cy + Math.sin(phase * 2.1) * 28;
        ctx.fillStyle = 'rgba(30, 41, 59, 0.7)';
        ctx.beginPath(); ctx.roundRect(cx - 78, cy - 42, 156, 84, 12); ctx.fill();
        const g = ctx.createRadialGradient(sx, sy, 4, sx, sy, 75);
        g.addColorStop(0, 'rgba(240, 113, 82, 0.55)');
        g.addColorStop(1, 'rgba(240, 113, 82, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(cx - 78, cy - 42, 156, 84, 12); ctx.fill();
        ctx.strokeStyle = 'rgba(240, 113, 82, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(sx, sy, 3.5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_shimmer': {
        ctx.fillStyle = '#162038';
        ctx.beginPath(); ctx.roundRect(cx - 74, cy - 22, 148, 44, 22); ctx.fill();
        const sweepX = ((phase * 110) % 240) - 120 + cx;
        const g = ctx.createLinearGradient(sweepX - 36, cy - 24, sweepX + 36, cy + 24);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, 'rgba(251, 191, 36, 0.65)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.save();
        ctx.beginPath(); ctx.roundRect(cx - 74, cy - 22, 148, 44, 22); ctx.clip();
        ctx.fillStyle = g;
        ctx.fillRect(cx - 90, cy - 30, 180, 60);
        ctx.restore();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(cx - 74, cy - 22, 148, 44, 22); ctx.stroke();
        break;
      }
      case 'ui_magnetic': {
        const pull = Math.sin(phase * 2.4);
        const bx = cx + pull * 22;
        const by = cy + Math.cos(phase * 2.4) * 10;
        ctx.strokeStyle = 'rgba(148,163,184,0.25)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.roundRect(cx - 48, cy - 18, 96, 36, 18); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#f07152';
        ctx.beginPath(); ctx.roundRect(bx - 48, by - 18, 96, 36, 18); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(bx + pull * 26, by - 14, 4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_tilt3d': {
        const rx = Math.sin(phase * 1.8) * 16;
        const ry = Math.cos(phase * 1.5) * 10;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.transform(1, ry * 0.008, rx * 0.008, 1, 0, 0);
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-62, -38, 124, 76, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
        ctx.beginPath(); ctx.roundRect(-46 + rx * 0.4, -22 + ry * 0.4, 92, 22, 6); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fillRect(-46, 12, 58, 6);
        ctx.restore();
        break;
      }
      case 'ui_scramble': {
        const target = 'AI·MOTION';
        const glyphs = '01#@%&*+=?<>';
        const prog = (Math.sin(phase * 1.4) + 1) / 2;
        const lockCount = Math.floor(prog * (target.length + 2));
        let out = '';
        for (let i = 0; i < target.length; i++) {
          out += i < lockCount ? target[i] : glyphs[(Math.floor(t * 18) + i * 3) % glyphs.length];
        }
        ctx.fillStyle = '#5eead4';
        ctx.font = '700 20px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(out, cx, cy);
        break;
      }
      case 'ui_typewriter': {
        const msg = 'Prompt -> Motion';
        const len = Math.floor(((phase * 4.5) % (msg.length + 5)));
        const sub = msg.slice(0, Math.min(msg.length, len));
        ctx.fillStyle = '#162038';
        ctx.beginPath(); ctx.roundRect(cx - 88, cy - 20, 176, 40, 10); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 14px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(sub, cx - 74, cy);
        if (Math.floor(t * 3) % 2 === 0) {
          const tw = ctx.measureText(sub).width;
          ctx.fillStyle = '#f07152';
          ctx.fillRect(cx - 72 + tw, cy - 9, 2.5, 18);
        }
        break;
      }
      case 'ui_counter': {
        const val = Math.min(100, Math.floor(((phase * 38) % 125)));
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 28px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${val}%`, cx, cy - 8);
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.beginPath(); ctx.roundRect(cx - 68, cy + 18, 136, 8, 4); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.roundRect(cx - 68, cy + 18, 1.36 * val, 8, 4); ctx.fill();
        break;
      }
      case 'ui_marquee': {
        ctx.save();
        ctx.font = '700 15px ui-monospace, monospace';
        ctx.fillStyle = '#e2e8f0';
        const offset = (phase * 48) % 150;
        for (let i = -1; i < 3; i++) {
          ctx.fillText('✦ MOTION · SPEC · ', i * 150 - offset + 20, cy - 10);
        }
        ctx.fillStyle = '#f07152';
        for (let i = -1; i < 3; i++) {
          ctx.fillText('DIRECT WITH AI · ', i * 150 + offset - 90, cy + 16);
        }
        ctx.restore();
        break;
      }
      case 'ui_chart': {
        const bars = 6;
        for (let i = 0; i < bars; i++) {
          const bh = 18 + Math.abs(Math.sin(phase * 2.2 + i * 0.7)) * 54;
          const bx = cx - 70 + i * 25;
          ctx.fillStyle = i === 3 ? '#f07152' : 'rgba(56, 189, 248, 0.65)';
          ctx.beginPath(); ctx.roundRect(bx, cy + 36 - bh, 16, bh, 4); ctx.fill();
        }
        break;
      }
      case 'ui_toggle': {
        const on = Math.sin(phase * 1.8) > 0;
        const knobX = on ? cx + 18 : cx - 18;
        ctx.fillStyle = on ? '#f07152' : '#334155';
        ctx.beginPath(); ctx.roundRect(cx - 38, cy - 18, 76, 36, 18); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(knobX, cy, 13, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_stagger': {
        for (let i = 0; i < 4; i++) {
          const local = Math.max(0, Math.min(1, ((phase * 1.2 - i * 0.18) % 2)));
          const lift = Math.sin(local * Math.PI) * 18;
          ctx.fillStyle = `rgba(94, 234, 212, ${0.35 + i * 0.16})`;
          ctx.beginPath();
          ctx.roundRect(cx - 78 + i * 41, cy + 10 - lift, 33, 42, 7);
          ctx.fill();
        }
        break;
      }
      case 'vid_pan': {
        const pan = Math.sin(phase * 1.1) * 45;
        // Mountains + trees panning inside cinema viewfinder
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(cx - 110 - pan * 0.4, cy + 38);
        ctx.lineTo(cx - 35 - pan * 0.4, cy - 26);
        ctx.lineTo(cx + 40 - pan * 0.4, cy + 38);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        for (let i = -2; i <= 2; i++) {
          ctx.fillRect(cx + i * 46 - pan, cy - 6, 12, 44);
        }
        // Viewfinder frame & REC
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.strokeRect(22, 18, w - 44, h - 36);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(36, 30, 3.5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'vid_dolly': {
        const z = (Math.sin(phase * 1.5) + 1) / 2;
        for (let i = 1; i <= 4; i++) {
          const rw = (36 + i * 32) * (0.75 + z * 0.45);
          const rh = rw * 0.62;
          ctx.strokeStyle = `rgba(94, 234, 212, ${0.2 + i * 0.14})`;
          ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
        }
        ctx.fillStyle = '#f07152';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'vid_orbit': {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(phase * 1.2) * 0.28);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
        ctx.beginPath(); ctx.ellipse(0, 0, 74, 26, 0, 0, Math.PI * 2); ctx.stroke();
        const ox = Math.cos(phase * 2) * 74;
        const oy = Math.sin(phase * 2) * 26;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(ox, oy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        break;
      }
      case 'vid_cut': {
        const wipe = ((Math.sin(phase * 1.4) + 1) / 2) * w;
        ctx.fillStyle = '#1e3a5f';
        ctx.fillRect(0, 0, wipe, h - 26);
        ctx.fillStyle = '#f07152';
        ctx.fillRect(wipe - 1.5, 0, 3, h - 26);
        // Audio/Video timeline tracks at bottom
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(16, h - 20, cx - 10, 5);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(cx - 28, h - 12, cx + 10, 5);
        break;
      }
      case 'img_lighting': {
        const lx = cx + Math.cos(phase * 1.4) * 68;
        const ly = cy - 28 + Math.sin(phase * 1.4) * 18;
        const g = ctx.createRadialGradient(lx, ly, 4, cx, cy, 85);
        g.addColorStop(0, '#fde68a');
        g.addColorStop(0.5, 'rgba(240, 113, 82, 0.35)');
        g.addColorStop(1, 'rgba(12, 20, 40, 0.95)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy + 4, 30, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(lx, ly, 5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'img_skyline': {
        const sunY = cy - 18 + Math.sin(phase * 0.9) * 26;
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#1e1b4b');
        sky.addColorStop(0.65, '#c84628');
        sky.addColorStop(1, '#fbbf24');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(cx + 28, sunY, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, h - 34, w, 34);
        ctx.fillRect(cx - 64, h - 68, 28, 34);
        ctx.fillRect(cx - 24, h - 82, 34, 48);
        break;
      }
      case 'img_bokeh': {
        const orbs = [
          [-55, -18, 18, '251,191,36'],
          [48, -22, 24, '244,63,94'],
          [22, 20, 20, '56,189,248'],
          [-32, 24, 15, '94,234,212'],
        ];
        orbs.forEach(([ox, oy, r, rgb], idx) => {
          const pulse = r + Math.sin(phase * 1.5 + idx) * 5;
          ctx.fillStyle = `rgba(${rgb}, 0.28)`;
          ctx.beginPath();
          ctx.arc(cx + ox + Math.cos(phase + idx) * 8, cy + oy, pulse, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'img_trails': {
        for (let i = 0; i < 5; i++) {
          const y = cy - 28 + i * 14;
          const x = ((phase * (90 + i * 25)) % (w + 80)) - 80;
          const grad = ctx.createLinearGradient(x - 65, y, x, y);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(1, i % 2 === 0 ? '#ef4444' : '#fde047');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x - 65, y); ctx.lineTo(x, y); ctx.stroke();
        }
        break;
      }
      case 'img_rgb': {
        const off = 4 + Math.sin(phase * 2.5) * 4;
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = 'rgba(239, 68, 68, 0.8)';
        ctx.beginPath(); ctx.arc(cx - off, cy, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(34, 197, 94, 0.8)';
        ctx.beginPath(); ctx.arc(cx, cy - off * 0.5, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(59, 130, 246, 0.8)';
        ctx.beginPath(); ctx.arc(cx + off, cy, 24, 0, Math.PI * 2); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        break;
      }
      case 'img_grid': {
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 1;
        for (let i = -4; i <= 4; i++) {
          ctx.beginPath();
          ctx.moveTo(cx + i * 12, cy + 4);
          ctx.lineTo(cx + i * 44, h);
          ctx.stroke();
        }
        const gy = ((phase * 24) % 24);
        for (let y = cy + 8 + gy * 0.5; y < h; y += 14) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(cx, cy - 8, 22, Math.PI, 0); ctx.fill();
        break;
      }
      case 'method_nodes': {
        const pts = [
          [cx - 64, cy - 16],
          [cx, cy - 26],
          [cx, cy + 26],
          [cx + 64, cy],
        ];
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.stroke();
        pts.forEach(([px, py], idx) => {
          ctx.fillStyle = idx === 3 ? '#f07152' : '#5eead4';
          ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
        });
        break;
      }
      case 'lab_3d':
      case 'lab_loader':
      case 'lab_game':
      case 'lab_particle': {
        // Rotating sacred wireframe & orbiting particles for Live Lab cards when idle
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(phase * 0.7);
        ctx.strokeStyle = archetype === 'lab_3d' ? '#38bdf8' : archetype === 'lab_game' ? '#fbbf24' : '#5eead4';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-22, -22, 44, 44);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = 'rgba(240, 113, 82, 0.8)';
        ctx.strokeRect(-18, -18, 36, 36);
        ctx.restore();
        for (let i = 0; i < 6; i++) {
          const a = phase * 1.4 + (i * Math.PI) / 3;
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * 46, cy + Math.sin(a) * 26, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }
      default: {
        // ui_reveal smooth floating elevation
        const yOff = Math.sin(phase * 2) * 10;
        ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
        ctx.beginPath(); ctx.roundRect(cx - 56, cy - 22 + yOff, 112, 44, 10); ctx.fill();
        ctx.fillStyle = '#0c1428';
        ctx.fillRect(cx - 38, cy - 6 + yOff, 52, 5);
        ctx.fillStyle = '#f07152';
        ctx.fillRect(cx - 38, cy + 5 + yOff, 32, 4);
      }
    }
  }

  function buildPromptForAI(item) {
    if (item.livePath) {
      return `请参考 AI Wiki 实战特效 #${item.num}「${item.title}」（分类：${item.subcat}，在线演示：https://aiwiki.ldddd.eu.org/${item.livePath}），在当前项目中复刻相同质感的交互视觉效果，同时遵守 prefers-reduced-motion 无障碍降级规范。`;
    }
    return `请按 AI Wiki 视觉与动效术语 #${item.num}「${item.title}」（${item.packName} / ${item.subcat}）实现效果：\n规格说明：${item.desc}\n要求：过渡自然克制，参数使用 CSS 变量或高帧率合成属性（transform / opacity），支持 prefers-reduced-motion。`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  async function copyText(text, label = '已复制提示词') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`✓ ${label}`);
    } catch {
      showToast('复制失败，请手动选择复制');
    }
  }

  // Viewport-only Canvas Animation Loop (60fps zero lag!)
  const visibleCanvases = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const c = entry.target;
        if (entry.isIntersecting) {
          visibleCanvases.set(c, {
            ctx: c.getContext('2d'),
            arch: c.dataset.arch,
            seed: Number(c.dataset.seed || 0),
          });
        } else {
          visibleCanvases.delete(c);
        }
      }
    },
    { rootMargin: '120px' }
  );

  function tick(now) {
    const t = isPlaying ? now * 0.001 : 1.25;
    visibleCanvases.forEach((meta, canvas) => {
      if (meta.ctx) renderStage(meta.ctx, canvas.width, canvas.height, meta.arch, t, meta.seed);
    });
    const modalCanvas = document.getElementById('modal-canvas');
    if (modalItem && modalCanvas && !modalCanvas.hidden) {
      const mCtx = modalCanvas.getContext('2d');
      if (mCtx) renderStage(mCtx, modalCanvas.width, modalCanvas.height, modalItem._arch, t, Number(modalItem.num));
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function openModal(item) {
    modalItem = item;
    const modal = document.getElementById('inspector-modal');
    if (!modal) return;
    document.documentElement.classList.add('modal-open');
    modal.hidden = false;

    document.getElementById('m-meta').textContent = `#${item.num} · ${item.packName} / ${item.subcat}`;
    document.getElementById('m-title').textContent = item.title;
    document.getElementById('m-desc').textContent = item.desc;
    document.getElementById('m-prompt').textContent = buildPromptForAI(item);

    const mCanvas = document.getElementById('modal-canvas');
    const mFrame = document.getElementById('modal-iframe');
    const mImg = document.getElementById('modal-img');
    const mExt = document.getElementById('m-ext');

    mCanvas.hidden = true;
    mFrame.hidden = true;
    mImg.hidden = true;
    mFrame.src = 'about:blank';

    if (item.livePath) {
      mFrame.src = item.livePath;
      mFrame.hidden = false;
      mExt.href = item.livePath;
      mExt.textContent = '独立全屏打开特效 ↗';
      mExt.hidden = false;
    } else if (item.imgSrc) {
      mImg.src = item.imgSrc;
      mImg.alt = item.title;
      mImg.hidden = false;
      mExt.hidden = !item.extUrl;
      if (item.extUrl) { mExt.href = item.extUrl; mExt.textContent = '查看参考来源 ↗'; }
    } else {
      mCanvas.hidden = false;
      mExt.hidden = !item.extUrl;
      if (item.extUrl) { mExt.href = item.extUrl; mExt.textContent = '查看参考来源 ↗'; }
    }
  }

  function closeModal() {
    const modal = document.getElementById('inspector-modal');
    if (!modal) return;
    modal.hidden = true;
    document.documentElement.classList.remove('modal-open');
    const mFrame = document.getElementById('modal-iframe');
    if (mFrame) mFrame.src = 'about:blank';
    modalItem = null;
  }

  function renderPackChips() {
    const box = document.getElementById('pack-chips');
    if (!box) return;
    box.innerHTML = '';
    for (const p of PACK_ORDER) {
      const count = p.id === 'all' ? catalog.length : catalog.filter((i) => i.pack === p.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip ${activePack === p.id ? 'is-active' : ''}`;
      btn.innerHTML = `${p.name}<small>${count}</small>`;
      btn.addEventListener('click', () => {
        activePack = p.id;
        activeSubcat = '全部';
        renderPackChips();
        renderSubcatChips();
        renderGallery();
      });
      box.appendChild(btn);
    }
  }

  function renderSubcatChips() {
    const box = document.getElementById('subcat-chips');
    if (!box) return;
    const base = activePack === 'all' ? catalog : catalog.filter((i) => i.pack === activePack);
    const counts = new Map();
    base.forEach((i) => counts.set(i.subcat, (counts.get(i.subcat) || 0) + 1));

    box.innerHTML = '';
    if (counts.size <= 1) {
      box.hidden = true;
      return;
    }
    box.hidden = false;

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `chip ${activeSubcat === '全部' ? 'is-active' : ''}`;
    allBtn.textContent = '全部小类';
    allBtn.addEventListener('click', () => {
      activeSubcat = '全部';
      renderSubcatChips();
      renderGallery();
    });
    box.appendChild(allBtn);

    for (const [sub, cnt] of counts.entries()) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip ${activeSubcat === sub ? 'is-active' : ''}`;
      btn.innerHTML = `${sub}<small>${cnt}</small>`;
      btn.addEventListener('click', () => {
        activeSubcat = sub;
        renderSubcatChips();
        renderGallery();
      });
      box.appendChild(btn);
    }
  }

  function renderGallery() {
    const container = document.getElementById('gallery-root');
    const countEl = document.getElementById('result-count');
    if (!container) return;

    visibleCanvases.clear();
    io.disconnect();

    const q = searchQuery.trim().toLowerCase();
    const filtered = catalog.filter((item) => {
      if (activePack !== 'all' && item.pack !== activePack) return false;
      if (activeSubcat !== '全部' && item.subcat !== activeSubcat) return false;
      if (q && !item.search.includes(q)) return false;
      return true;
    });

    if (countEl) {
      countEl.textContent = `当前显示 ${filtered.length} / ${catalog.length} 个术语与特效标本`;
    }

    container.innerHTML = '';
    if (!filtered.length) {
      container.innerHTML = `<div style="padding:64px 0;text-align:center;color:var(--muted)">未找到匹配的条目，试试清除筛选或换个关键词。</div>`;
      return;
    }

    // Group by subcat for clean scannable editorial sections
    const groups = new Map();
    filtered.forEach((item) => {
      const key = `${item.packName} · ${item.subcat}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    const frag = document.createDocumentFragment();
    for (const [groupTitle, items] of groups.entries()) {
      const sec = document.createElement('section');
      sec.className = 'pack-section';
      sec.innerHTML = `<div class="pack-head"><h3>${groupTitle}</h3><span>${items.length} ITEMS</span></div>`;

      const grid = document.createElement('div');
      grid.className = 'tiles';

      for (const item of items) {
        const card = document.createElement('article');
        card.className = 'tile';
        card.id = item.num;

        const stage = document.createElement('div');
        stage.className = 'tile-stage';
        stage.addEventListener('click', () => openModal(item));

        const numBadge = document.createElement('span');
        numBadge.className = 'tile-num';
        numBadge.textContent = `#${item.num}`;
        stage.appendChild(numBadge);

        if (item.livePath) {
          const livePill = document.createElement('span');
          livePill.className = 'tile-live-pill';
          livePill.textContent = '● LIVE';
          stage.appendChild(livePill);
        }

        if (item.imgSrc) {
          const img = document.createElement('img');
          img.src = item.imgSrc;
          img.alt = item.title;
          img.loading = 'lazy';
          stage.appendChild(img);
        } else {
          const cv = document.createElement('canvas');
          cv.width = 300;
          cv.height = 188;
          cv.dataset.arch = item._arch;
          cv.dataset.seed = item.num;
          stage.appendChild(cv);
          io.observe(cv);

          // For 92 Live Effects: smoothly lazy-mount real interactive iframe on hover!
          if (item.livePath) {
            let hoverTimer = null;
            card.addEventListener('mouseenter', () => {
              hoverTimer = setTimeout(() => {
                if (!stage.querySelector('iframe')) {
                  const ifr = document.createElement('iframe');
                  ifr.src = item.livePath;
                  ifr.title = item.title;
                  ifr.scrolling = 'no';
                  stage.appendChild(ifr);
                }
              }, 140);
            });
            card.addEventListener('mouseleave', () => {
              clearTimeout(hoverTimer);
              const ifr = stage.querySelector('iframe');
              if (ifr) ifr.remove();
            });
          }
        }

        const body = document.createElement('div');
        body.className = 'tile-body';
        body.innerHTML = `
          <div>
            <h4 class="tile-title">${item.title}</h4>
            <p class="tile-desc">${item.desc}</p>
          </div>
          <div class="tile-foot">
            <span class="tile-cat">${item.subcat}</span>
            <button type="button" class="copy-mini">复制提示词</button>
          </div>
        `;
        body.querySelector('.tile-title').addEventListener('click', () => openModal(item));
        const copyBtn = body.querySelector('.copy-mini');
        copyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          copyText(buildPromptForAI(item), `已复制 #${item.num} ${item.title}`);
          copyBtn.textContent = '已复制';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = '复制提示词';
            copyBtn.classList.remove('copied');
          }, 1600);
        });

        card.appendChild(stage);
        card.appendChild(body);
        grid.appendChild(card);
      }

      sec.appendChild(grid);
      frag.appendChild(sec);
    }
    container.appendChild(frag);
  }

  // Boot
  document.addEventListener('DOMContentLoaded', async () => {
    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const root = document.documentElement;
        const isDark =
          root.getAttribute('data-theme') === 'dark' ||
          (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
        const next = isDark ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('aiwiki-theme', next); } catch {}
      });
    }

    // Play / Pause toggle
    const playBtn = document.getElementById('play-toggle');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? '⏸ 暂停动画' : '▶ 播放动画';
      });
    }

    // Copy helper buttons in hero
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = btn.getAttribute('data-copy-target');
        const target = document.querySelector(sel);
        if (target) copyText(target.textContent.trim(), '已复制指令');
      });
    });

    // Search input
    const qInput = document.getElementById('q');
    if (qInput) {
      qInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGallery();
      });
    }

    // Modal bindings
    const modal = document.getElementById('inspector-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.getElementById('m-close')?.addEventListener('click', closeModal);
      document.getElementById('m-copy')?.addEventListener('click', () => {
        if (modalItem) copyText(buildPromptForAI(modalItem), `已复制 #${modalItem.num} 完整提示词`);
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
      });
    }

    // Load unified 690-item catalog
    try {
      const res = await fetch('data/catalog.json');
      const data = await res.json();
      catalog = data.map((it) => ({ ...it, _arch: detectArchetype(it) }));

      const factTotal = document.getElementById('fact-total');
      if (factTotal) factTotal.textContent = String(catalog.length);

      // URL hash / ?pack= support
      const params = new URLSearchParams(location.search);
      if (params.get('pack')) activePack = params.get('pack');

      renderPackChips();
      renderSubcatChips();
      renderGallery();

      if (location.hash) {
        const id = location.hash.replace(/^#/, '');
        const found = catalog.find((i) => i.num === id || i.legacyId === id);
        if (found) openModal(found);
      }
    } catch (err) {
      console.error('Failed to load catalog:', err);
    }
  });
})();
