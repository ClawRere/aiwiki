/* AI Wiki · HiDPI 60fps Choreographed Procedural Motion Studio (70+ Bespoke Visual Scenes) */
(() => {
  const PACK_ORDER = [
    { id: 'all', name: '全部' },
    { id: 'livelab', name: '实战' },
    { id: 'motion', name: '动效' },
    { id: 'video', name: '视频' },
    { id: 'image', name: '图片' },
    { id: 'method', name: '方法' },
  ];

  const PALETTES = [
    { pri: '#f07152', sec: '#38bdf8', acc: '#fbbf24' },
    { pri: '#38bdf8', sec: '#5eead4', acc: '#f07152' },
    { pri: '#5eead4', sec: '#a78bfa', acc: '#fde047' },
    { pri: '#fbbf24', sec: '#f472b6', acc: '#38bdf8' },
    { pri: '#a78bfa', sec: '#38bdf8', acc: '#34d399' },
  ];

  const defaultPackAttr = document.body.dataset.defaultPack || 'all';
  const isDedicatedPackPage = defaultPackAttr !== 'all';

  let catalog = [];
  let filteredList = [];
  let activePack = defaultPackAttr;
  let activeSubcat = '全部';
  let searchQuery = '';
  let isPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let modalItem = null;

  // Smooth easing helpers for lifelike choreography
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);
  const easeInOutCubic = (x) => {
    const t = clamp01(x);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const easeOutBack = (x) => {
    const t = clamp01(x);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const pingPong = (t, period = 2.6) => {
    const p = (t % period) / period;
    return p < 0.5 ? easeInOutCubic(p * 2) : easeInOutCubic((1 - p) * 2);
  };

  // Fine-grained semantic classifier -> 68 distinct animated scenes!
  function detectArchetype(item) {
    const title = item.title.toLowerCase();
    const sub = item.subcat.toLowerCase();
    const t = `${title} ${sub} ${item.desc}`.toLowerCase();

    // 1. Live Lab (90 interactive HTML demos) -> 10 vivid thematic idle stages
    if (item.pack === 'livelab') {
      if (t.includes('时钟') || t.includes('摆钟') || t.includes('罗盘')) return 'lab_clock';
      if (t.includes('直升机') || t.includes('警车') || t.includes('飞机') || t.includes('火箭') || t.includes('自行车')) return 'lab_vehicle';
      if (t.includes('天气') || t.includes('雨') || t.includes('阴天') || t.includes('太阳系') || t.includes('星')) return 'lab_weather';
      if (t.includes('猫') || t.includes('狗') || t.includes('熊猫') || t.includes('猪') || t.includes('蝴蝶') || t.includes('蜜蜂') || t.includes('鱼')) return 'lab_creature';
      if (t.includes('烟花') || t.includes('焚') || t.includes('粒子') || t.includes('萤火虫') || t.includes('蜡烛')) return 'lab_fire';
      if (t.includes('游戏') || t.includes('玛丽') || t.includes('赛车') || t.includes('碰撞')) return 'lab_game';
      if (t.includes('键盘') || t.includes('搜索') || t.includes('菜单') || t.includes('导航') || t.includes('登录')) return 'lab_keyboard';
      if (t.includes('加载') || t.includes('loading')) return 'lab_loader';
      if (t.includes('卡片') || t.includes('3d') || t.includes('视差')) return 'lab_card3d';
      return 'lab_button_fx';
    }

    // 2. Method & Tools (23 items) -> 6 distinct schematic scenes
    if (item.pack === 'method') {
      if (t.includes('去 ai') || t.includes('anti-slop') || t.includes('hallmark') || t.includes('impeccable') || t.includes('taste') || t.includes('审美')) return 'mth_antislop';
      if (t.includes('diagram') || t.includes('图表') || t.includes('ppt')) return 'mth_diagram';
      if (t.includes('token') || t.includes('boardui') || t.includes('pro max') || t.includes('icon')) return 'mth_tokens';
      if (t.includes('kowalski') || t.includes('动效学习') || t.includes('leibox') || t.includes('motion')) return 'mth_curve_spec';
      if (t.includes('gradient') || t.includes('渐变')) return 'mth_gradient_tool';
      if (t.includes('obscura') || t.includes('skill') || t.includes('stringers') || t.includes('运营')) return 'mth_agent_cli';
      return 'mth_directory';
    }

    // 3. Video & Cinematography (73 items) -> 15 distinct cinema viewfinder & NLE timeline scenes
    if (item.pack === 'video') {
      if (title.includes('滑动变焦') || title.includes('vertigo')) return 'vid_vertigo';
      if (title.includes('移焦') || title.includes('rack focus') || title.includes('深焦')) return 'vid_rack_focus';
      if (title.includes('垂直摇镜') || title.includes('tilt') || title.includes('升镜头') || title.includes('升降') || title.includes('低角度') || title.includes('高角度')) return 'vid_tilt_crane';
      if (title.includes('鸟瞰') || title.includes('bird')) return 'vid_birdseye';
      if (title.includes('大特写') || title.includes('close-up') || title.includes('插入')) return 'vid_closeup';
      if (title.includes('推镜头') || title.includes('dolly') || title.includes('变焦') || title.includes('穿越') || title.includes('fly-through')) return 'vid_dolly';
      if (title.includes('环绕') || title.includes('orbit') || title.includes('子弹时间')) return 'vid_orbit';
      if (title.includes('荷兰角') || title.includes('横滚') || title.includes('barrel')) return 'vid_dutch_roll';
      if (title.includes('手持') || title.includes('handheld') || title.includes('fpv') || title.includes('斯坦尼康')) return 'vid_handheld';
      if (title.includes('延时') || title.includes('time-lapse') || title.includes('hyperlapse')) return 'vid_timelapse';
      if (title.includes('慢动作') || title.includes('速度渐变') || title.includes('定格') || title.includes('freeze')) return 'vid_speed_freeze';
      if (title.includes('匹配剪辑') || title.includes('match cut') || title.includes('变形剪切')) return 'vid_match_cut';
      if (title.includes('j 型') || title.includes('l 型') || title.includes('按词对时') || title.includes('声音')) return 'vid_jl_cut';
      if (title.includes('圈出') || title.includes('iris') || title.includes('淡出') || title.includes('划像') || title.includes('叠化') || title.includes('甩镜') || title.includes('切') || title.includes('蒙太奇')) return 'vid_wipe_iris';
      if (sub.includes('生成与渲染') || t.includes('remotion') || t.includes('manim') || t.includes('ffmpeg') || t.includes('canvas')) return 'vid_code_render';
      if (sub.includes('制作流程')) return 'vid_shot_table';
      return 'vid_pan_track';
    }

    // 4. Image, Lighting & Art Styles (65 items) -> 16 distinct studio portrait & art-style renders
    if (item.pack === 'image') {
      if (title.includes('伦勃朗') || title.includes('分割光') || title.includes('蝴蝶光')) return 'img_portrait_light';
      if (title.includes('逆光') || title.includes('轮廓光') || title.includes('剪影')) return 'img_rim_silhouette';
      if (title.includes('黄金时刻') || title.includes('蓝调时刻')) return 'img_golden_blue';
      if (title.includes('散景') || title.includes('bokeh') || title.includes('光晕') || title.includes('漏光')) return 'img_bokeh_flare';
      if (title.includes('移轴') || title.includes('tilt-shift')) return 'img_tilt_shift';
      if (title.includes('鱼眼') || title.includes('fisheye')) return 'img_fisheye';
      if (title.includes('长曝光') || title.includes('追随')) return 'img_long_pan';
      if (title.includes('色差') || title.includes('risograph') || title.includes('波普')) return 'img_rgb_riso';
      if (title.includes('高调') || title.includes('低调') || title.includes('黑白') || title.includes('暗角')) return 'img_histogram_key';
      if (title.includes('双色调') || title.includes('青橙') || title.includes('颗粒') || title.includes('双重曝光')) return 'img_duotone_grade';
      if (title.includes('水彩') || title.includes('油画') || title.includes('水墨') || title.includes('浮世绘') || title.includes('点彩') || title.includes('铅笔') || title.includes('版画') || title.includes('刺绣')) return 'img_painting';
      if (title.includes('纸') || title.includes('黏土') || title.includes('分层') || title.includes('抠图')) return 'img_papercraft';
      if (title.includes('像素') || title.includes('体素') || title.includes('低多边形')) return 'img_pixel_voxel';
      if (title.includes('合成器') || title.includes('霓虹') || title.includes('彩绘玻璃') || title.includes('装饰艺术') || title.includes('新艺术')) return 'img_synth_neon';
      if (title.includes('蓝图') || title.includes('线稿')) return 'img_blueprint';
      return 'img_spec_guide';
    }

    // 5. Web Motion, Components, Micro-interactions, Charts & PPT (420 items) -> 32 distinct interactive scenes!
    if (sub.includes('图表')) {
      if (t.includes('饼') || t.includes('环') || t.includes('仪表') || t.includes('雷达')) return 'ui_chart_radial';
      if (t.includes('折线') || t.includes('面积') || t.includes('曲线') || t.includes('趋势')) return 'ui_chart_line';
      if (t.includes('漏斗') || t.includes('桑基') || t.includes('树') || t.includes('流向')) return 'ui_chart_flow';
      return 'ui_chart_bars';
    }
    if (t.includes('聚光灯') || t.includes('追光')) return 'ui_spotlight';
    if (t.includes('边缘流光') || t.includes('光晕边框') || t.includes('九宫格')) return 'ui_border_beam';
    if (t.includes('流光') || t.includes('擦亮') || t.includes('扫光') || t.includes('荧光笔')) return 'ui_shimmer';
    if (t.includes('磁吸')) return 'ui_magnetic';
    if (t.includes('滚动叙事') || t.includes('滚动固定') || t.includes('pinning') || t.includes('吸顶')) return 'ui_scrollytelling';
    if (t.includes('视差') || t.includes('景深')) return 'ui_parallax';
    if (t.includes('横向滚动') || t.includes('轮播') || t.includes('carousel') || t.includes('滑动卡片')) return 'ui_carousel';
    if (t.includes('3d') || t.includes('倾斜') || t.includes('翻面') || t.includes('翻转') || t.includes('抛硬币')) return 'ui_tilt_flip';
    if (t.includes('解码') || t.includes('乱码') || t.includes('scramble')) return 'ui_scramble';
    if (t.includes('打字机') || t.includes('正在输入') || t.includes('密码')) return 'ui_typewriter';
    if (t.includes('描字') || t.includes('描边') || t.includes('指纹') || t.includes('line draw')) return 'ui_path_draw';
    if (t.includes('翻页时钟') || t.includes('日历')) return 'ui_flip_clock';
    if (t.includes('数字') || t.includes('码表') || t.includes('步进') || t.includes('加一') || t.includes('购物车')) return 'ui_odometer';
    if (t.includes('蓄力') || t.includes('进度环') || t.includes('圆环') || t.includes('圆点公转') || t.includes('轨道') || t.includes('时钟扫动') || t.includes('半月蚀')) return 'ui_radial_ring';
    if (t.includes('进度') || t.includes('预加载') || t.includes('上传') || t.includes('电池') || t.includes('潮汐') || t.includes('沙漏')) return 'ui_progress_morph';
    if (t.includes('骨架') || t.includes('懒加载') || t.includes('点阵加载') || t.includes('无限滚动')) return 'ui_skeleton';
    if (t.includes('跑马灯') || t.includes('marquee')) return 'ui_marquee';
    if (t.includes('缓动') || t.includes('easing') || t.includes('速度')) return 'ui_easing_graph';
    if (t.includes('弹簧') || t.includes('过冲') || t.includes('挤压') || t.includes('弹性') || t.includes('软糖') || t.includes('弹力')) return 'ui_spring_bounce';
    if (t.includes('流体') || t.includes('液') || t.includes('水滴')) return 'ui_liquid';
    if (t.includes('展开') || t.includes('总览') || t.includes('模态') || t.includes('弹窗') || t.includes('对话框') || t.includes('穿越缩放')) return 'ui_shared_modal';
    if (t.includes('抽屉') || t.includes('底部面板') || t.includes('下拉刷新') || t.includes('轻提示') || t.includes('通知') || t.includes('气泡') || t.includes('tooltip')) return 'ui_drawer_toast';
    if (t.includes('停靠栏') || t.includes('dock')) return 'ui_dock';
    if (t.includes('排序') || t.includes('待办') || t.includes('归档') || t.includes('撕除')) return 'ui_list_action';
    if (t.includes('对比') || t.includes('before/after') || t.includes('蒙版') || t.includes('转场') || t.includes('换肤') || t.includes('明暗')) return 'ui_split_mask';
    if (t.includes('贴纸') || t.includes('揭角') || t.includes('色板') || t.includes('扇形')) return 'ui_fan_peel';
    if (t.includes('消散') || t.includes('粒子') || t.includes('迸发') || t.includes('爱心') || t.includes('纸飞机')) return 'ui_particle_burst';
    if (t.includes('雷达') || t.includes('信号')) return 'ui_radar';
    if (t.includes('心跳') || t.includes('均衡器') || t.includes('波纹') || t.includes('涟漪')) return 'ui_wave_ripple';
    if (t.includes('评分') || t.includes('收藏') || t.includes('书签')) return 'ui_star_bookmark';
    if (t.includes('折叠') || t.includes('下拉选择') || t.includes('汉堡') || t.includes('菜单') || t.includes('面包屑')) return 'ui_accordion_menu';
    if (t.includes('开关') || t.includes('选项卡') || t.includes('分段') || t.includes('标签') || t.includes('滑块') || t.includes('旋钮') || t.includes('分页') || t.includes('对齐')) return 'ui_control_tabs';
    if (t.includes('字') || t.includes('标题')) return 'ui_kinetic_type';
    if (t.includes('错峰') || t.includes('交错') || t.includes('骨牌') || t.includes('先后') || t.includes('逐层')) return 'ui_stagger';
    return 'ui_elevate_reveal';
  }

  // Ensure crisp Retina HiDPI canvas dimensions
  function syncCanvasDpr(canvas, logicalW, logicalH) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetW = Math.round(logicalW * dpr);
    const targetH = Math.round(logicalH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  // Master Stage Renderer (Logical coordinates w x h, HiDPI scaled)
  function renderStage(ctx, w, h, arch, t, seed) {
    const pal = PALETTES[seed % PALETTES.length];
    const cx = w / 2;
    const cy = h / 2;
    const ph = t + (seed % 11) * 0.37;
    const p = pingPong(ph, 2.6);

    // Studio Midnight Canvas + Subtle Calibration Grid
    ctx.fillStyle = '#090e1c';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
    ctx.lineWidth = 1;
    const step = 26;
    for (let x = (seed % 13) + 12; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 16; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    switch (arch) {
      case 'ui_spotlight': {
        const sx = cx + Math.cos(ph * 1.5) * 58;
        const sy = cy + Math.sin(ph * 2.0) * 28;
        ctx.fillStyle = '#131b2e';
        ctx.beginPath(); ctx.roundRect(cx - 82, cy - 46, 164, 92, 12); ctx.fill();
        const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 76);
        g.addColorStop(0, 'rgba(240, 113, 82, 0.55)');
        g.addColorStop(1, 'rgba(240, 113, 82, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(cx - 82, cy - 46, 164, 92, 12); ctx.fill();
        ctx.strokeStyle = 'rgba(240, 113, 82, 0.7)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(cx - 64, cy - 22, 68, 7);
        ctx.fillRect(cx - 64, cy - 7, 104, 5);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_border_beam': {
        ctx.fillStyle = '#131b2e';
        ctx.beginPath(); ctx.roundRect(cx - 76, cy - 42, 152, 84, 14); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        const bx = cx + Math.cos(ph * 2.2) * 74;
        const by = cy + Math.sin(ph * 2.2) * 40;
        const g = ctx.createRadialGradient(bx, by, 2, bx, by, 48);
        g.addColorStop(0, pal.pri);
        g.addColorStop(0.5, pal.sec);
        g.addColorStop(1, 'transparent');
        ctx.strokeStyle = g;
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.roundRect(cx - 76, cy - 42, 152, 84, 14); ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 12px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PRO · ACTIVE', cx, cy + 4);
        break;
      }
      case 'ui_shimmer': {
        ctx.fillStyle = '#172138';
        ctx.beginPath(); ctx.roundRect(cx - 76, cy - 22, 152, 44, 22); ctx.fill();
        const sweep = ((ph * 125) % 240) - 120 + cx;
        ctx.save();
        ctx.beginPath(); ctx.roundRect(cx - 76, cy - 22, 152, 44, 22); ctx.clip();
        const g = ctx.createLinearGradient(sweep - 34, cy - 22, sweep + 34, cy + 22);
        g.addColorStop(0, 'transparent');
        g.addColorStop(0.5, 'rgba(253, 224, 71, 0.65)');
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(cx - 90, cy - 30, 180, 60);
        ctx.restore();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
        ctx.beginPath(); ctx.roundRect(cx - 76, cy - 22, 152, 44, 22); ctx.stroke();
        break;
      }
      case 'ui_magnetic': {
        const pull = Math.sin(ph * 2.3);
        const bx = cx + pull * 22;
        const by = cy + Math.cos(ph * 2.3) * 9;
        ctx.strokeStyle = 'rgba(148,163,184,0.28)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.roundRect(cx - 48, cy - 18, 96, 36, 18); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(bx - 48, by - 18, 96, 36, 18); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '600 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MAGNET', bx, by + 4);
        ctx.beginPath(); ctx.arc(bx + pull * 28, by - 16, 4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_scrollytelling': {
        const stepIdx = Math.floor((ph * 0.9) % 3) + 1;
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath(); ctx.roundRect(cx - 88, cy - 52, 176, 104, 10); ctx.stroke();
        // Pinned left stage
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(cx - 78, cy - 38, 66, 76, 8); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '700 20px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`0${stepIdx}`, cx - 45, cy + 7);
        // Scrolling right paragraphs
        const scrollY = (ph * 28) % 42;
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - 2, cy - 40, 82, 80); ctx.clip();
        for (let i = -1; i < 4; i++) {
          const ry = cy - 28 + i * 28 - scrollY;
          ctx.fillStyle = i === 1 ? '#e2e8f0' : 'rgba(148,163,184,0.35)';
          ctx.fillRect(cx + 4, ry, 64, 6);
          ctx.fillRect(cx + 4, ry + 10, 44, 5);
        }
        ctx.restore();
        break;
      }
      case 'ui_parallax': {
        const s = Math.sin(ph * 1.3);
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.arc(cx + 48 - s * 6, cy - 32, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(cx - 110 - s * 16, cy + 44);
        ctx.lineTo(cx - 25 - s * 16, cy - 16);
        ctx.lineTo(cx + 60 - s * 16, cy + 44);
        ctx.fill();
        ctx.fillStyle = pal.sec;
        ctx.beginPath(); ctx.roundRect(cx - 42 - s * 38, cy + 2, 84, 36, 8); ctx.fill();
        break;
      }
      case 'ui_carousel': {
        for (let i = -1; i <= 1; i++) {
          const shift = ((ph * 0.85) % 1);
          const pos = i - shift + 0.5;
          const dist = Math.abs(pos);
          const sc = 1 - dist * 0.25;
          const x = cx + pos * 76;
          ctx.fillStyle = dist < 0.45 ? pal.pri : '#1e293b';
          ctx.globalAlpha = 1 - dist * 0.45;
          ctx.beginPath();
          ctx.roundRect(x - 32 * sc, cy - 40 * sc, 64 * sc, 80 * sc, 10);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'ui_tilt_flip': {
        const flip = Math.cos(ph * 1.9);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(flip, 1);
        ctx.fillStyle = flip >= 0 ? '#1e293b' : pal.pri;
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-54, -36, 108, 72, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = '700 13px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(flip >= 0 ? 'FRONT · 3D' : 'BACK · QR', 0, 5);
        ctx.restore();
        break;
      }
      case 'ui_scramble': {
        const word = 'SPEC·#007';
        const chars = '01#%@&*+?<>';
        const lock = Math.floor(p * (word.length + 2));
        let txt = '';
        for (let i = 0; i < word.length; i++) {
          txt += i < lock ? word[i] : chars[(Math.floor(t * 20) + i * 5) % chars.length];
        }
        ctx.fillStyle = pal.sec;
        ctx.font = '700 20px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(txt, cx, cy + 6);
        break;
      }
      case 'ui_typewriter': {
        const msg = 'Direct Motion...';
        const n = Math.floor(((ph * 5) % (msg.length + 5)));
        const sub = msg.slice(0, Math.min(msg.length, n));
        ctx.fillStyle = '#151e33';
        ctx.beginPath(); ctx.roundRect(cx - 88, cy - 19, 176, 38, 10); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 13px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(sub, cx - 74, cy + 4);
        if (Math.floor(t * 3) % 2 === 0) {
          const wTxt = ctx.measureText(sub).width;
          ctx.fillStyle = pal.pri;
          ctx.fillRect(cx - 71 + wTxt, cy - 8, 2.2, 16);
        }
        break;
      }
      case 'ui_path_draw': {
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const maxSteps = Math.floor(p * 48) + 2;
        for (let i = 0; i < maxSteps; i++) {
          const u = i / 48;
          const x = cx - 72 + u * 144;
          const y = cy + Math.sin(u * Math.PI * 2.5) * 26 * (1 - u * 0.35);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        break;
      }
      case 'ui_flip_clock': {
        const sec = Math.floor(ph * 1.4) % 60;
        const d1 = String(Math.floor(sec / 10));
        const d2 = String(sec % 10);
        [[-36, d1], [36, d2]].forEach(([ox, digit]) => {
          ctx.fillStyle = '#172036';
          ctx.beginPath(); ctx.roundRect(cx + ox - 26, cy - 34, 52, 68, 9); ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.font = '700 32px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(digit, cx + ox, cy + 11);
          ctx.fillStyle = '#090e1c';
          ctx.fillRect(cx + ox - 26, cy - 1, 52, 2);
        });
        break;
      }
      case 'ui_odometer': {
        const val = Math.floor(easeOutCubic(p) * 980 + 20);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 28px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${val}`, cx, cy + 2);
        ctx.fillStyle = pal.pri;
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.fillText('+1 COUNTER', cx, cy + 24);
        break;
      }
      case 'ui_radial_ring': {
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = pal.pri;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, 34, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 13px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(p * 100)}%`, cx, cy + 5);
        break;
      }
      case 'ui_progress_morph': {
        const done = p > 0.82;
        const wBox = done ? 44 : 138;
        ctx.fillStyle = done ? '#10b981' : '#1e293b';
        ctx.beginPath(); ctx.roundRect(cx - wBox / 2, cy - 18, wBox, 36, 18); ctx.fill();
        if (!done) {
          ctx.fillStyle = pal.sec;
          ctx.beginPath(); ctx.roundRect(cx - wBox / 2 + 4, cy - 14, (wBox - 8) * (p / 0.82), 28, 14); ctx.fill();
        } else {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx - 2, cy + 6); ctx.lineTo(cx + 9, cy - 6); ctx.stroke();
        }
        break;
      }
      case 'ui_skeleton': {
        ctx.fillStyle = '#141d30';
        ctx.beginPath(); ctx.roundRect(cx - 80, cy - 42, 160, 84, 12); ctx.fill();
        const pulse = 0.2 + 0.25 * Math.sin(ph * 3.2);
        ctx.fillStyle = `rgba(148, 163, 184, ${pulse})`;
        ctx.beginPath(); ctx.arc(cx - 52, cy - 14, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(cx - 28, cy - 24, 88, 8);
        ctx.fillRect(cx - 28, cy - 10, 62, 7);
        ctx.fillRect(cx - 66, cy + 12, 132, 14);
        break;
      }
      case 'ui_marquee': {
        const off = (ph * 52) % 150;
        ctx.font = '700 14px ui-monospace, monospace';
        ctx.fillStyle = '#e2e8f0';
        for (let i = -1; i < 3; i++) ctx.fillText('✦ ORBITAL · MOTION · ', i * 150 - off + 10, cy - 8);
        ctx.fillStyle = pal.pri;
        for (let i = -1; i < 3; i++) ctx.fillText('60FPS · SPECIMEN · ', i * 150 + off - 100, cy + 18);
        break;
      }
      case 'ui_easing_graph': {
        const x0 = cx - 52, y0 = cy + 34, x1 = cx + 52, y1 = cy - 34;
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.strokeRect(x0, y1, 104, 68);
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(x0 + 22, y0, x0 + 36, y1, x1, y1);
        ctx.stroke();
        const u = (ph * 0.65) % 1;
        const ey = y0 - easeOutCubic(u) * 68;
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.arc(x0 + u * 104, ey, 5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_spring_bounce': {
        const u = (ph * 0.7) % 1;
        const s = easeOutBack(Math.min(1, u * 1.35));
        const squash = 1 + Math.sin(u * Math.PI * 4) * Math.exp(-u * 5) * 0.18;
        ctx.save();
        ctx.translate(cx, cy + 28 - s * 36);
        ctx.scale(squash, 2 - squash);
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(-34, -20, 68, 40, 14); ctx.fill();
        ctx.restore();
        break;
      }
      case 'ui_liquid': {
        const sep = Math.sin(ph * 2.1) * 28;
        ctx.fillStyle = pal.sec;
        ctx.beginPath(); ctx.arc(cx - sep, cy, 20, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + sep, cy, 16, 0, Math.PI * 2); ctx.fill();
        if (Math.abs(sep) < 26) {
          ctx.fillRect(cx - Math.abs(sep), cy - 10 * (1 - Math.abs(sep) / 30), Math.abs(sep) * 2, 20 * (1 - Math.abs(sep) / 30));
        }
        break;
      }
      case 'ui_shared_modal': {
        const wCard = 54 + p * 98;
        const hCard = 38 + p * 60;
        const xCard = (cx - 46) * (1 - p) + cx * p;
        ctx.fillStyle = `rgba(0,0,0,${p * 0.45})`;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1b263b';
        ctx.strokeStyle = pal.pri;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(xCard - wCard / 2, cy - hCard / 2, wCard, hCard, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(xCard - wCard / 2 + 8, cy - hCard / 2 + 8, wCard - 16, hCard * 0.42, 6); ctx.fill();
        break;
      }
      case 'ui_drawer_toast': {
        ctx.strokeStyle = 'rgba(255,255,255,0.14)';
        ctx.strokeRect(cx - 84, cy - 48, 168, 96);
        const slide = easeOutBack(p) * 58;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = pal.sec;
        ctx.beginPath(); ctx.roundRect(cx + 84 - slide, cy - 44, 54, 88, 8); ctx.fill(); ctx.stroke();
        break;
      }
      case 'ui_dock': {
        const hoverX = cx + Math.sin(ph * 1.6) * 56;
        ctx.fillStyle = 'rgba(30, 41, 59, 0.78)';
        ctx.beginPath(); ctx.roundRect(cx - 86, cy + 12, 172, 28, 14); ctx.fill();
        for (let i = 0; i < 5; i++) {
          const ix = cx - 56 + i * 28;
          const d = Math.abs(ix - hoverX);
          const lift = Math.max(0, 1 - d / 44);
          const sz = 16 + lift * 12;
          ctx.fillStyle = i === 2 ? pal.pri : pal.sec;
          ctx.beginPath(); ctx.roundRect(ix - sz / 2, cy + 24 - sz - lift * 6, sz, sz, 5); ctx.fill();
        }
        break;
      }
      case 'ui_list_action': {
        for (let i = 0; i < 3; i++) {
          const y = cy - 32 + i * 28;
          const swipe = i === 1 ? -p * 42 : 0;
          if (i === 1) {
            ctx.fillStyle = '#10b981';
            ctx.beginPath(); ctx.roundRect(cx - 68, y, 136, 22, 6); ctx.fill();
          }
          ctx.fillStyle = '#1e293b';
          ctx.beginPath(); ctx.roundRect(cx - 68 + swipe, y, 136, 22, 6); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.5)';
          ctx.fillRect(cx - 56 + swipe, y + 8, 72, 5);
        }
        break;
      }
      case 'ui_split_mask': {
        const splitX = cx - 64 + p * 128;
        ctx.fillStyle = '#172033';
        ctx.beginPath(); ctx.roundRect(cx - 72, cy - 42, 144, 84, 12); ctx.fill();
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - 72, cy - 42, splitX - (cx - 72), 84); ctx.clip();
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(cx - 72, cy - 42, 144, 84, 12); ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#fff';
        ctx.fillRect(splitX - 1.2, cy - 46, 2.4, 92);
        ctx.beginPath(); ctx.arc(splitX, cy, 8, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_fan_peel': {
        const cols = ['#f07152', '#fbbf24', '#5eead4', '#38bdf8'];
        cols.forEach((c, idx) => {
          ctx.save();
          ctx.translate(cx - 26, cy + 32);
          ctx.rotate((-0.15 + idx * 0.28) * p);
          ctx.fillStyle = c;
          ctx.beginPath(); ctx.roundRect(0, -64, 46, 64, 8); ctx.fill();
          ctx.restore();
        });
        break;
      }
      case 'ui_particle_burst': {
        const u = (ph * 0.85) % 1;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const r = easeOutCubic(u) * 54;
          ctx.fillStyle = i % 2 === 0 ? pal.pri : pal.acc;
          ctx.globalAlpha = 1 - u;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3.5 * (1 - u * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.arc(cx, cy, 10 + Math.sin(u * Math.PI) * 4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_radar': {
        [16, 32, 48].forEach((r) => {
          ctx.strokeStyle = 'rgba(94, 234, 212, 0.22)';
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        });
        const ang = ph * 2.1;
        ctx.fillStyle = 'rgba(94, 234, 212, 0.22)';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 48, ang - 0.55, ang); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#5eead4';
        ctx.beginPath(); ctx.arc(cx + 24, cy - 16, 3.5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'ui_wave_ripple': {
        ctx.strokeStyle = pal.pri;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = cx - 76; x <= cx + 76; x += 3) {
          const norm = (x - (cx - 76)) / 152;
          const spike = Math.abs(norm - ((ph * 0.55) % 1)) < 0.06 ? Math.sin((norm * 40)) * 28 : Math.sin(x * 0.08 + ph * 3) * 4;
          if (x === cx - 76) ctx.moveTo(x, cy - spike);
          else ctx.lineTo(x, cy - spike);
        }
        ctx.stroke();
        break;
      }
      case 'ui_star_bookmark': {
        const lit = Math.floor(p * 5.8);
        for (let i = 0; i < 5; i++) {
          const sx = cx - 56 + i * 28;
          const active = i < lit;
          ctx.fillStyle = active ? '#fbbf24' : '#334155';
          ctx.beginPath();
          ctx.arc(sx, cy - (active ? 4 : 0), active ? 8.5 : 7, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }
      case 'ui_accordion_menu': {
        ctx.fillStyle = '#172033';
        ctx.beginPath(); ctx.roundRect(cx - 72, cy - 38, 144, 26, 7); ctx.fill();
        const openH = p * 44;
        if (openH > 2) {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
          ctx.beginPath(); ctx.roundRect(cx - 72, cy - 8, 144, openH, 7); ctx.fill();
        }
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.save();
        ctx.translate(cx + 54, cy - 25);
        ctx.rotate(p * Math.PI);
        ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(0, 3); ctx.lineTo(5, -2); ctx.stroke();
        ctx.restore();
        break;
      }
      case 'ui_control_tabs': {
        ctx.fillStyle = '#151e32';
        ctx.beginPath(); ctx.roundRect(cx - 75, cy - 18, 150, 36, 18); ctx.fill();
        const idx = Math.floor((ph * 0.85) % 3);
        const tx = cx - 71 + idx * 48;
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(tx, cy - 14, 46, 28, 14); ctx.fill();
        break;
      }
      case 'ui_kinetic_type': {
        ctx.fillStyle = '#f8fafc';
        const wScale = 0.82 + p * 0.42;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(wScale, 1);
        ctx.font = '800 24px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('MOTION', 0, 8);
        ctx.restore();
        break;
      }
      case 'ui_chart_bars': {
        for (let i = 0; i < 6; i++) {
          const bh = 16 + Math.abs(Math.sin(ph * 1.9 + i * 0.65)) * 56;
          ctx.fillStyle = i === (seed % 6) ? pal.pri : pal.sec;
          ctx.beginPath(); ctx.roundRect(cx - 68 + i * 24, cy + 38 - bh, 15, bh, 4); ctx.fill();
        }
        break;
      }
      case 'ui_chart_line': {
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const x = cx - 72 + i * 24;
          const y = cy + 18 - Math.sin(i * 0.9 + ph * 1.6) * 26 - i * 4;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        break;
      }
      case 'ui_chart_radial': {
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 1.25 * p + 0.4); ctx.stroke();
        ctx.strokeStyle = pal.pri;
        ctx.beginPath(); ctx.arc(cx, cy, 32, Math.PI * 1.3, Math.PI * 1.95); ctx.stroke();
        break;
      }
      case 'ui_chart_flow': {
        [68, 48, 30].forEach((rw, i) => {
          ctx.fillStyle = i === 0 ? pal.sec : i === 1 ? pal.acc : pal.pri;
          ctx.globalAlpha = 0.65 + p * 0.35;
          ctx.beginPath(); ctx.roundRect(cx - rw, cy - 34 + i * 24, rw * 2, 18, 5); ctx.fill();
        });
        ctx.globalAlpha = 1;
        break;
      }
      case 'ui_stagger': {
        for (let i = 0; i < 4; i++) {
          const u = clamp01(((ph * 1.1) % 2) - i * 0.18);
          const lift = Math.sin(u * Math.PI) * 20;
          ctx.fillStyle = i % 2 === 0 ? pal.sec : pal.pri;
          ctx.globalAlpha = 0.45 + u * 0.55;
          ctx.beginPath(); ctx.roundRect(cx - 76 + i * 40, cy + 8 - lift, 32, 40, 8); ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }

      // === VIDEO & CINEMATOGRAPHY SCENES ===
      case 'vid_vertigo': {
        // Dolly Zoom: Subject stays fixed radius while hallway perspective zooms!
        for (let i = 1; i <= 4; i++) {
          const s = (28 + i * 34) * (0.72 + p * 0.52);
          ctx.strokeStyle = `rgba(94, 234, 212, ${0.16 + i * 0.14})`;
          ctx.strokeRect(cx - s / 2, cy - s * 0.32, s, s * 0.64);
        }
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.arc(cx, cy - 4, 11, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.roundRect(cx - 13, cy + 9, 26, 24, 6); ctx.fill();
        break;
      }
      case 'vid_rack_focus': {
        // Foreground flower vs background figure alternating sharp/blur
        const fgSharp = p < 0.5;
        ctx.globalAlpha = fgSharp ? 0.28 : 0.95;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(cx + 30, cy - 6, fgSharp ? 22 : 14, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = fgSharp ? 0.95 : 0.28;
        ctx.fillStyle = '#f07152';
        ctx.beginPath(); ctx.arc(cx - 32, cy + 8, fgSharp ? 13 : 22, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.strokeRect(20, 16, w - 40, h - 32);
        break;
      }
      case 'vid_tilt_crane': {
        const yOff = (p - 0.5) * 56;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(cx - 18, cy - 65 + yOff, 36, 130);
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.moveTo(cx - 22, cy - 65 + yOff); ctx.lineTo(cx, cy - 92 + yOff); ctx.lineTo(cx + 22, cy - 65 + yOff); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.strokeRect(24, 18, w - 48, h - 36);
        break;
      }
      case 'vid_birdseye': {
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.beginPath(); ctx.moveTo(cx, 12); ctx.lineTo(cx, h - 12); ctx.moveTo(20, cy); ctx.lineTo(w - 20, cy); ctx.stroke();
        const carY = ((ph * 46) % (h - 30)) + 15;
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(cx - 7, carY - 11, 14, 22, 4); ctx.fill();
        break;
      }
      case 'vid_closeup': {
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 48, 24 * (0.75 + p * 0.25), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.arc(cx + (p - 0.5) * 10, cy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(cx - 4, cy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'vid_dolly': {
        const z = 0.65 + p * 0.75;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(z, z);
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 2;
        ctx.strokeRect(-42, -28, 84, 56);
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        break;
      }
      case 'vid_orbit': {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.beginPath(); ctx.ellipse(cx, cy, 72, 26, 0, 0, Math.PI * 2); ctx.stroke();
        const ox = cx + Math.cos(ph * 2) * 72;
        const oy = cy + Math.sin(ph * 2) * 26;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(ox, oy, 6, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'vid_dutch_roll': {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(ph * 1.5) * 0.42);
        ctx.fillStyle = '#1e3a5f';
        ctx.fillRect(-90, 0, 180, 55);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(80, 0); ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.strokeRect(24, 18, w - 48, h - 36);
        break;
      }
      case 'vid_handheld': {
        const jx = Math.sin(t * 11) * 5 + Math.cos(t * 17) * 3;
        const jy = Math.cos(t * 13) * 4;
        ctx.strokeStyle = '#ef4444';
        ctx.strokeRect(26 + jx, 20 + jy, w - 52, h - 40);
        ctx.fillStyle = '#ef4444';
        ctx.font = '700 10px ui-monospace, monospace';
        ctx.fillText('● REC · HANDHELD', 36 + jx, 34 + jy);
        break;
      }
      case 'vid_timelapse': {
        const ang = Math.PI + p * Math.PI;
        const sx = cx + Math.cos(ang) * 68;
        const sy = cy + 28 + Math.sin(ang) * 56;
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(sx, sy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(20, cy + 28, w - 40, 30);
        break;
      }
      case 'vid_speed_freeze': {
        const frozen = p > 0.42 && p < 0.68;
        const x = cx - 64 + (frozen ? 0.55 : p) * 128;
        ctx.fillStyle = frozen ? '#38bdf8' : pal.pri;
        ctx.beginPath(); ctx.arc(x, cy - Math.sin((frozen ? 0.55 : p) * Math.PI) * 32, 12, 0, Math.PI * 2); ctx.fill();
        if (frozen) {
          ctx.strokeStyle = '#fff';
          ctx.strokeRect(22, 16, w - 44, h - 32);
        }
        break;
      }
      case 'vid_match_cut': {
        const scene2 = p > 0.5;
        ctx.fillStyle = scene2 ? '#431407' : '#0f172a';
        ctx.fillRect(18, 14, w - 36, h - 28);
        ctx.fillStyle = scene2 ? '#fde047' : '#f07152';
        ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'vid_jl_cut': {
        const playX = 24 + p * (w - 48);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(24, cy - 38, (w - 48) * 0.52, 24);
        ctx.fillStyle = '#334155';
        ctx.fillRect(24 + (w - 48) * 0.52, cy - 38, (w - 48) * 0.48, 24);
        // Offset J/L audio track
        ctx.fillStyle = pal.pri;
        ctx.fillRect(24, cy - 6, (w - 48) * 0.36, 14);
        ctx.fillStyle = pal.sec;
        ctx.fillRect(24 + (w - 48) * 0.36, cy + 12, (w - 48) * 0.64, 14);
        ctx.fillStyle = '#fff';
        ctx.fillRect(playX, cy - 44, 2, 76);
        break;
      }
      case 'vid_wipe_iris': {
        ctx.fillStyle = '#1e3a5f';
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, (1 - p * 0.85) * 95, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = pal.pri;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
        break;
      }
      case 'vid_code_render': {
        ctx.fillStyle = '#131b2e';
        ctx.beginPath(); ctx.roundRect(24, 20, w - 48, h - 40, 10); ctx.fill();
        ctx.fillStyle = '#5eead4';
        ctx.font = '600 11px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('<Sequence from={0}>', 38, 46);
        ctx.fillStyle = pal.pri;
        ctx.fillRect(38, h - 38, (w - 76) * p, 6);
        break;
      }
      case 'vid_shot_table': {
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const active = (r * 3 + c) === Math.floor(p * 8.9);
            ctx.fillStyle = active ? pal.pri : '#172033';
            ctx.beginPath(); ctx.roundRect(cx - 74 + c * 52, cy - 40 + r * 29, 44, 22, 4); ctx.fill();
          }
        }
        break;
      }
      case 'vid_pan_track': {
        const pan = (p - 0.5) * 70;
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.moveTo(cx - 100 - pan * 0.4, cy + 38); ctx.lineTo(cx - 20 - pan * 0.4, cy - 26); ctx.lineTo(cx + 60 - pan * 0.4, cy + 38); ctx.fill();
        ctx.fillStyle = pal.sec;
        for (let i = -2; i <= 2; i++) ctx.fillRect(cx + i * 44 - pan, cy - 4, 10, 42);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.strokeRect(22, 18, w - 44, h - 36);
        break;
      }

      // === IMAGE, LIGHTING & ART STYLE SCENES ===
      case 'img_portrait_light': {
        // Studio head with moving key light & Rembrandt cheek triangle
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.arc(cx, cy + 2, 28, 0, Math.PI * 2); ctx.fill();
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy + 2, 28, -Math.PI / 2, Math.PI / 2); ctx.clip();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.arc(cx, cy + 2, 28, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Rembrandt cheek light triangle on shadow side
        ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
        ctx.beginPath(); ctx.moveTo(cx - 15, cy); ctx.lineTo(cx - 5, cy); ctx.lineTo(cx - 10, cy + 10); ctx.fill();
        const lx = cx + 48 + Math.cos(ph) * 14;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(lx, cy - 34, 5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'img_rim_silhouette': {
        const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 62);
        g.addColorStop(0, '#fde047');
        g.addColorStop(0.55, 'rgba(240, 113, 82, 0.45)');
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#070a12';
        ctx.beginPath(); ctx.arc(cx, cy - 6, 16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.roundRect(cx - 22, cy + 11, 44, 32, 12); ctx.fill();
        break;
      }
      case 'img_golden_blue': {
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, p > 0.5 ? '#0f172a' : '#31102f');
        sky.addColorStop(1, p > 0.5 ? '#1d4ed8' : '#f59e0b');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(cx + 34, cy - 8 + p * 34, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, h - 34, w, 34);
        ctx.fillRect(cx - 58, h - 74, 30, 40);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(cx - 50, h - 64, 6, 8);
        ctx.fillRect(cx - 38, h - 64, 6, 8);
        break;
      }
      case 'img_bokeh_flare': {
        [[-52, -16, 20, '251,191,36'], [46, -20, 26, '244,63,94'], [26, 22, 18, '56,189,248'], [-34, 24, 16, '94,234,212']].forEach(([ox, oy, r, rgb], i) => {
          ctx.fillStyle = `rgba(${rgb}, 0.28)`;
          ctx.beginPath(); ctx.arc(cx + ox + Math.sin(ph + i) * 8, cy + oy, r + Math.cos(ph + i) * 4, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'img_tilt_shift': {
        ctx.fillStyle = 'rgba(148,163,184,0.16)';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillRect(0, h - 46, w, 46);
        ctx.fillStyle = pal.pri;
        ctx.fillRect(cx - 54 + p * 36, cy - 8, 22, 14);
        ctx.fillStyle = pal.sec;
        ctx.fillRect(cx + 18 - p * 30, cy - 6, 18, 12);
        break;
      }
      case 'img_fisheye': {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        [20, 38, 58, 78].forEach((r) => {
          ctx.beginPath(); ctx.ellipse(cx, cy, r * (1 + p * 0.12), r * 0.72, 0, 0, Math.PI * 2); ctx.stroke();
        });
        break;
      }
      case 'img_long_pan': {
        for (let i = 0; i < 5; i++) {
          const y = cy - 28 + i * 14;
          const x = ((ph * (95 + i * 24)) % (w + 90)) - 90;
          const g = ctx.createLinearGradient(x - 75, y, x, y);
          g.addColorStop(0, 'transparent');
          g.addColorStop(1, i % 2 === 0 ? '#ef4444' : '#fde047');
          ctx.strokeStyle = g;
          ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(x - 75, y); ctx.lineTo(x, y); ctx.stroke();
        }
        break;
      }
      case 'img_rgb_riso': {
        const off = 3 + p * 7;
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = 'rgba(239, 68, 68, 0.82)';
        ctx.beginPath(); ctx.arc(cx - off, cy, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(34, 197, 94, 0.82)';
        ctx.beginPath(); ctx.arc(cx, cy - off * 0.6, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(59, 130, 246, 0.82)';
        ctx.beginPath(); ctx.arc(cx + off, cy, 26, 0, Math.PI * 2); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        break;
      }
      case 'img_histogram_key': {
        for (let i = 0; i < 14; i++) {
          const peak = p * 10 + 2;
          const bh = Math.max(6, 52 - Math.abs(i - peak) * 9);
          ctx.fillStyle = `rgba(248, 250, 252, ${0.25 + (i / 14) * 0.7})`;
          ctx.fillRect(cx - 70 + i * 10, cy + 32 - bh, 7, bh);
        }
        break;
      }
      case 'img_duotone_grade': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#1e1b4b');
        g.addColorStop(1, '#ec4899');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(cx - 74, cy - 42, 148, 84, 12); ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.arc(cx + (p - 0.5) * 34, cy, 18, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'img_painting': {
        const hues = ['#38bdf8', '#f472b6', '#fbbf24', '#34d399'];
        for (let i = 0; i < 16; i++) {
          const a = i * 1.1 + ph * 0.4;
          ctx.fillStyle = hues[i % hues.length];
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * (14 + i * 2.6), cy + Math.sin(a * 1.3) * (10 + i * 1.6), 7 + (i % 4) * 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'img_papercraft': {
        ['#1e3a5f', '#2a9d8f', '#e9c46a', '#e76f51'].forEach((col, i) => {
          const lift = i * 7 + p * 4;
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.roundRect(cx - 64 + i * 8, cy - 36 + i * 6 - lift * 0.3, 112 - i * 12, 68 - i * 8, 10); ctx.fill();
        });
        break;
      }
      case 'img_pixel_voxel': {
        const sz = 12;
        const pat = [[-1, -1], [0, -1], [1, -1], [-2, 0], [0, 0], [2, 0], [-1, 1], [1, 1]];
        pat.forEach(([px, py]) => {
          ctx.fillStyle = pal.sec;
          ctx.fillRect(cx + px * sz - 6, cy + py * sz - 6 + Math.round(Math.sin(ph * 3)) * 4, sz - 1, sz - 1);
        });
        break;
      }
      case 'img_synth_neon': {
        ctx.strokeStyle = '#e879f9';
        for (let i = -4; i <= 4; i++) {
          ctx.beginPath(); ctx.moveTo(cx + i * 12, cy + 6); ctx.lineTo(cx + i * 44, h); ctx.stroke();
        }
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(cx, cy + 4, 24, Math.PI, 0); ctx.fill();
        break;
      }
      case 'img_blueprint': {
        ctx.fillStyle = '#0c2d57';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#bae6fd';
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(cx - 56, cy - 34, 112, 68);
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(cx, cy, 22 * (0.8 + p * 0.2), 0, Math.PI * 2); ctx.stroke();
        break;
      }
      case 'img_spec_guide': {
        for (let i = 0; i < 4; i++) {
          const checked = i <= Math.floor(p * 4.2);
          ctx.fillStyle = checked ? '#10b981' : '#334155';
          ctx.beginPath(); ctx.roundRect(cx - 64, cy - 34 + i * 20, 12, 12, 3); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.55)';
          ctx.fillRect(cx - 44, cy - 30 + i * 20, 96, 5);
        }
        break;
      }

      // === METHOD & AGENT SKILL SCENES ===
      case 'mth_antislop': {
        // Left crossed-out neon slop vs Right clean editorial card
        ctx.fillStyle = '#3b0764';
        ctx.beginPath(); ctx.roundRect(cx - 76, cy - 32, 64, 64, 8); ctx.fill();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 68, cy - 24); ctx.lineTo(cx - 20, cy + 24); ctx.stroke();
        ctx.fillStyle = '#f6f3ec';
        ctx.beginPath(); ctx.roundRect(cx + 10, cy - 32, 68, 64, 8); ctx.fill();
        ctx.fillStyle = '#c85a32';
        ctx.fillRect(cx + 20, cy - 18, 28, 5);
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(cx + 20, cy - 6, 46, 4);
        break;
      }
      case 'mth_diagram': {
        const pts = [[cx - 56, cy], [cx, cy - 26], [cx, cy + 26], [cx + 56, cy]];
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.stroke();
        pts.forEach(([x, y], i) => {
          ctx.fillStyle = i === 3 ? pal.pri : '#1e293b';
          ctx.beginPath(); ctx.roundRect(x - 12, y - 9, 24, 18, 4); ctx.fill();
        });
        break;
      }
      case 'mth_tokens': {
        ['#f6f3ec', '#c85a32', '#38bdf8', '#1c1917'].forEach((c, i) => {
          ctx.fillStyle = c;
          ctx.beginPath(); ctx.arc(cx - 48 + i * 32, cy - Math.sin(ph * 2 + i) * 5, 13, 0, Math.PI * 2); ctx.fill();
        });
        break;
      }
      case 'mth_curve_spec': {
        ctx.strokeStyle = pal.pri;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = -64; x <= 64; x += 3) {
          const u = (x + 64) / 128;
          const y = Math.exp(-u * 5) * Math.cos(u * 14 - ph * 2) * 28;
          if (x === -64) ctx.moveTo(cx + x, cy + y);
          else ctx.lineTo(cx + x, cy + y);
        }
        ctx.stroke();
        break;
      }
      case 'mth_agent_cli': {
        ctx.fillStyle = '#111827';
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath(); ctx.roundRect(cx - 74, cy - 38, 148, 76, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#34d399';
        ctx.font = '600 11px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('$ skill run ui-audit', cx - 60, cy - 8);
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`> score: ${88 + Math.floor(p * 11)}/100`, cx - 60, cy + 14);
        break;
      }
      case 'mth_gradient_tool': {
        const gShift = Math.sin(ph) * 28;
        const grad = ctx.createLinearGradient(cx - 72 + gShift, cy - 34, cx + 72 - gShift, cy + 34);
        grad.addColorStop(0, pal.pri);
        grad.addColorStop(0.5, pal.sec);
        grad.addColorStop(1, pal.acc);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.roundRect(cx - 74, cy - 38, 148, 76, 12); ctx.fill();
        ctx.fillStyle = 'rgba(12,13,18,0.62)';
        ctx.beginPath(); ctx.roundRect(cx - 56, cy + 12, 112, 18, 9); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 10px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('linear-gradient(135deg)', cx, cy + 24);
        break;
      }
      case 'mth_directory': {
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 3; c++) {
            ctx.fillStyle = (r * 3 + c) === (seed % 6) ? pal.pri : '#1e293b';
            ctx.beginPath(); ctx.roundRect(cx - 68 + c * 48, cy - 30 + r * 34, 40, 26, 6); ctx.fill();
          }
        }
        break;
      }

      // === LIVE LAB IDLE PREVIEWS (Hover wakes live HTML sandbox!) ===
      case 'lab_clock': {
        ctx.strokeStyle = pal.acc;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ph * 2) * 24, cy + Math.sin(ph * 2) * 24);
        ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ph * 0.4) * 16, cy + Math.sin(ph * 0.4) * 16);
        ctx.stroke();
        break;
      }
      case 'lab_vehicle': {
        const vx = cx + Math.sin(ph * 1.6) * 32;
        const vy = cy + Math.cos(ph * 3.2) * 6;
        ctx.fillStyle = pal.sec;
        ctx.beginPath(); ctx.roundRect(vx - 26, vy - 10, 52, 20, 8); ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(vx - 22, vy - 16); ctx.lineTo(vx + 22, vy - 16); ctx.stroke();
        break;
      }
      case 'lab_weather': {
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(cx + 18, cy - 12, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath(); ctx.roundRect(cx - 32, cy - 8, 56, 22, 11); ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        for (let i = 0; i < 3; i++) {
          const ry = ((ph * 40 + i * 12) % 24) + cy + 16;
          ctx.beginPath(); ctx.moveTo(cx - 18 + i * 14, ry); ctx.lineTo(cx - 22 + i * 14, ry + 7); ctx.stroke();
        }
        break;
      }
      case 'lab_creature': {
        const bounce = Math.abs(Math.sin(ph * 2.6)) * 8;
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.arc(cx, cy + 4 - bounce, 20, 0, Math.PI * 2); ctx.fill();
        // Cute cat ears
        ctx.beginPath();
        ctx.moveTo(cx - 18, cy - 8 - bounce); ctx.lineTo(cx - 10, cy - 24 - bounce); ctx.lineTo(cx - 2, cy - 14 - bounce);
        ctx.moveTo(cx + 18, cy - 8 - bounce); ctx.lineTo(cx + 10, cy - 24 - bounce); ctx.lineTo(cx + 2, cy - 14 - bounce);
        ctx.fill();
        ctx.fillStyle = '#090e1c';
        ctx.beginPath(); ctx.arc(cx - 7, cy + 2 - bounce, 2.4, 0, Math.PI * 2); ctx.arc(cx + 7, cy + 2 - bounce, 2.4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'lab_fire': {
        for (let i = 0; i < 14; i++) {
          const u = ((ph * 0.8 + i * 0.13) % 1);
          const x = cx + Math.sin(i * 2.4 + ph) * 38;
          const y = cy + 36 - u * 72;
          ctx.fillStyle = i % 2 === 0 ? '#f97316' : '#fde047';
          ctx.globalAlpha = 1 - u;
          ctx.beginPath(); ctx.arc(x, y, 4.5 * (1 - u * 0.5), 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'lab_game': {
        ctx.fillStyle = '#334155';
        ctx.fillRect(24, cy + 24, w - 48, 6);
        const jump = Math.abs(Math.sin(ph * 3.2)) * 28;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(cx - 32, cy + 8 - jump, 16, 16);
        const obsX = w - 36 - ((ph * 85) % (w - 72));
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(obsX, cy + 10, 12, 14);
        break;
      }
      case 'lab_keyboard': {
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 4; c++) {
            const lit = (r * 4 + c) === (Math.floor(ph * 4) % 8);
            ctx.fillStyle = lit ? pal.pri : '#1e293b';
            ctx.beginPath(); ctx.roundRect(cx - 58 + c * 30, cy - 22 + r * 26, 24, 20, 5); ctx.fill();
          }
        }
        break;
      }
      case 'lab_loader': {
        for (let i = 0; i < 5; i++) {
          const a = ph * 2.6 + (i * Math.PI * 2) / 5;
          ctx.fillStyle = i === 0 ? pal.pri : pal.sec;
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, 5.5 - i * 0.6, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }
      case 'lab_card3d': {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(ph) * 0.12);
        ctx.fillStyle = '#1e1b4b';
        ctx.strokeStyle = pal.sec;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-48, -32, 96, 64, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.arc(Math.cos(ph * 2) * 20, Math.sin(ph * 2) * 12, 10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        break;
      }
      case 'lab_button_fx': {
        const glow = 0.4 + 0.4 * Math.sin(ph * 3);
        ctx.shadowColor = pal.pri;
        ctx.shadowBlur = 16 * glow;
        ctx.fillStyle = pal.pri;
        ctx.beginPath(); ctx.roundRect(cx - 52, cy - 18, 104, 36, 18); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HOVER · LIVE', cx, cy + 4);
        break;
      }

      default: {
        // ui_elevate_reveal: smooth card entrance + elevation shadow
        const lift = easeOutCubic(p) * 14;
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath(); ctx.roundRect(cx - 54, cy - 12, 108, 42, 10); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.roundRect(cx - 56, cy - 16 - lift, 112, 44, 10); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 40, cy - 2 - lift, 54, 5);
        ctx.fillStyle = pal.pri;
        ctx.fillRect(cx - 40, cy + 9 - lift, 32, 4);
      }
    }
  }

  function buildPromptForAI(item) {
    if (item.livePath) {
      return `请参考 AI Wiki 实战特效 #${item.num}「${item.title}」（分类：${item.subcat}，在线演示：https://aiwiki.ldddd.eu.org/${item.livePath}），在当前页面实现同等质感的交互视觉效果，并做好 prefers-reduced-motion 无障碍降级。`;
    }
    const specHint =
      item.pack === 'motion'
        ? '建议时长 240~420ms，缓动曲线 cubic-bezier(0.22, 1, 0.36, 1)，仅驱动 transform / opacity 合成属性，兼容 prefers-reduced-motion。'
        : item.pack === 'video'
        ? '明确机位运动轨迹、景别起止变化与剪辑声画落点，不堆砌模糊修饰词。'
        : item.pack === 'image'
        ? '按「场景 -> 主体 -> 光影布光 -> 材质影调」四段组织提示词，保持大面积干净留白。'
        : '遵循去 AI 模板感规范：克制配色、清晰排版层级与等宽数字对齐（tabular-nums）。';
    return `请按 AI Wiki #${item.num}「${item.title}」（${item.packName} / ${item.subcat}）实现：\n效果定义：${item.desc}\n工程约束：${specHint}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2100);
  }

  async function copyText(text, label = '已复制提示词') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`✓ ${label}`);
    } catch {
      showToast('复制失败，请手动选择');
    }
  }

  // Viewport-only HiDPI 60fps Canvas Scheduler
  const visibleCanvases = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const c = entry.target;
        if (entry.isIntersecting) {
          const ctx = syncCanvasDpr(c, 300, 188);
          visibleCanvases.set(c, {
            ctx,
            arch: c.dataset.arch,
            seed: Number(c.dataset.seed || 0),
          });
        } else {
          visibleCanvases.delete(c);
        }
      }
    },
    { rootMargin: '140px' }
  );

  function tick(now) {
    const t = isPlaying ? now * 0.001 : 1.15;
    visibleCanvases.forEach((meta, canvas) => {
      if (meta.ctx) renderStage(meta.ctx, 300, 188, meta.arch, t, meta.seed);
    });
    const modalCanvas = document.getElementById('modal-canvas');
    if (modalItem && modalCanvas && !modalCanvas.hidden) {
      const mCtx = syncCanvasDpr(modalCanvas, 640, 360);
      if (mCtx) renderStage(mCtx, 640, 360, modalItem._arch, t, Number(modalItem.num));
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
    try { history.replaceState(null, '', `#${item.num}`); } catch {}

    document.getElementById('m-meta').textContent = `#${item.num} · ${item.packName} / ${item.subcat}`;
    document.getElementById('m-title').textContent = item.title;
    document.getElementById('m-desc').textContent = item.desc;
    document.getElementById('m-prompt').textContent = buildPromptForAI(item);

    const mCanvas = document.getElementById('modal-canvas');
    const mFrame = document.getElementById('modal-iframe');
    const mImg = document.getElementById('modal-img');
    const mLoader = document.getElementById('modal-loader');
    const mExt = document.getElementById('m-ext');

    mCanvas.hidden = true;
    mFrame.hidden = true;
    mImg.hidden = true;
    if (mLoader) mLoader.hidden = true;
    mFrame.src = 'about:blank';

    if (item.livePath) {
      if (mLoader) mLoader.hidden = false;
      mFrame.onload = () => { if (mLoader) mLoader.hidden = true; };
      mFrame.src = item.livePath;
      mFrame.hidden = false;
      mExt.href = item.livePath;
      mExt.textContent = '新窗口全屏打开 ↗';
      mExt.hidden = false;
    } else if (item.imgSrc) {
      mImg.src = item.imgSrc;
      mImg.alt = item.title;
      mImg.hidden = false;
      mExt.hidden = !item.extUrl;
      if (item.extUrl) { mExt.href = item.extUrl; mExt.textContent = '参考来源 ↗'; }
    } else {
      mCanvas.hidden = false;
      mExt.hidden = !item.extUrl;
      if (item.extUrl) { mExt.href = item.extUrl; mExt.textContent = '参考来源 ↗'; }
    }
  }

  function closeModal() {
    const modal = document.getElementById('inspector-modal');
    if (!modal) return;
    modal.hidden = true;
    document.documentElement.classList.remove('modal-open');
    const mFrame = document.getElementById('modal-iframe');
    if (mFrame) mFrame.src = 'about:blank';
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    modalItem = null;
  }

  function stepModal(delta) {
    if (!modalItem || !filteredList.length) return;
    const idx = filteredList.findIndex((i) => i.num === modalItem.num);
    if (idx < 0) return;
    const next = filteredList[(idx + delta + filteredList.length) % filteredList.length];
    if (next) openModal(next);
  }

  function syncTopNavHighlight() {
    document.querySelectorAll('.nav-pill[data-nav-pack]').forEach((link) => {
      const targetPack = link.getAttribute('data-nav-pack');
      link.classList.toggle('is-active', targetPack === activePack);
    });
  }

  function renderPackChips() {
    const box = document.getElementById('pack-chips');
    if (!box) return;
    // On dedicated subpages (motion.html, video.html, etc.), hide redundant cross-pack chips!
    if (isDedicatedPackPage) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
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
        syncTopNavHighlight();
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
    allBtn.innerHTML = `全部小类<small>${base.length}</small>`;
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
    filteredList = catalog.filter((item) => {
      if (activePack !== 'all' && item.pack !== activePack) return false;
      if (activeSubcat !== '全部' && item.subcat !== activeSubcat) return false;
      if (q && !item.search.includes(q)) return false;
      return true;
    });

    const scopeTotal =
      isDedicatedPackPage
        ? catalog.filter((i) => i.pack === activePack).length
        : catalog.length;

    if (countEl) {
      countEl.textContent = `显示 ${filteredList.length} / ${scopeTotal} 项`;
    }

    container.innerHTML = '';
    if (!filteredList.length) {
      container.innerHTML = `<div style="padding:64px 0;text-align:center;color:var(--muted)">未找到匹配词条，试试换个关键词或重置分类。</div>`;
      return;
    }

    const groups = new Map();
    filteredList.forEach((item) => {
      const key = isDedicatedPackPage ? item.subcat : `${item.packName} · ${item.subcat}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    const frag = document.createDocumentFragment();
    for (const [groupTitle, items] of groups.entries()) {
      const sec = document.createElement('section');
      sec.className = 'pack-section';
      sec.innerHTML = `<div class="pack-head"><h2>${groupTitle}</h2><span>${items.length}</span></div>`;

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
              }, 130);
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
            <h3 class="tile-title">${item.title}</h3>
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
          copyBtn.textContent = '✓ 已复制';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = '复制提示词';
            copyBtn.classList.remove('copied');
          }, 1500);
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

  document.addEventListener('DOMContentLoaded', async () => {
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

    const playBtn = document.getElementById('play-toggle');
    if (playBtn) {
      playBtn.textContent = isPlaying ? '⏸ 暂停' : '▶ 播放';
      playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? '⏸ 暂停' : '▶ 播放';
      });
    }

    const randomBtn = document.getElementById('random-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        const pool = filteredList.length ? filteredList : catalog;
        if (!pool.length) return;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        openModal(pick);
      });
    }

    // 60fps Generative Motion Showreel Hero
    const srCanvas = document.getElementById('hero-showreel-canvas');
    if (srCanvas) {
      const sCtx = srCanvas.getContext('2d');
      const srTitle = document.getElementById('sr-title');
      const srSub = document.getElementById('sr-sub');
      const srPlayBtn = document.getElementById('sr-play-btn');
      const srPills = Array.from(document.querySelectorAll('[data-sr-scene]'));
      const SCENES = [
        { title: 'Orbital Gravity & Kinetic Typography', sub: '零外链视频流 · 纯 Canvas 60fps 实时演算，鼠标移入可产生引力扰动' },
        { title: 'Harmonic Ribbon & Audio-Style Waveform', sub: '多相正弦谐波流光带 · 60fps 丝滑缓动插值' },
        { title: 'Isometric Prism Matrix & Spotlight', sub: '3D 等距棱镜矩阵 · 动态追光与景深错位' },
        { title: 'Constellation Particle Nebula', sub: '星尘粒子引力场 · 实时连线与动态光晕' },
        { title: 'Status Pulse & Step Flow Conduit', sub: 'on/eval 状态呼吸灯与步骤流光传输 · 吸收自知识库卡片体系' },
      ];
      let srScene = 0;
      let srPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let srT = 0;
      let mx = -999, my = -999;
      const pts = Array.from({ length: 42 }, () => ({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0018, vy: (Math.random() - 0.5) * 0.0018,
      }));
      const setScene = (idx) => {
        srScene = idx;
        srPills.forEach((b, i) => b.classList.toggle('is-active', i === idx));
        if (srTitle) srTitle.textContent = SCENES[idx].title;
        if (srSub) srSub.textContent = SCENES[idx].sub;
      };
      srPills.forEach((b, i) => b.addEventListener('click', () => setScene(i)));
      if (srPlayBtn) {
        srPlayBtn.addEventListener('click', () => {
          srPlaying = !srPlaying;
          srPlayBtn.textContent = srPlaying ? '⏸ 暂停演绎' : '▶ 继续演绎';
        });
      }
      srCanvas.addEventListener('mousemove', (e) => {
        const r = srCanvas.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) * srCanvas.width;
        my = ((e.clientY - r.top) / r.height) * srCanvas.height;
      });
      srCanvas.addEventListener('mouseleave', () => { mx = -999; my = -999; });
      setInterval(() => { if (srPlaying) setScene((srScene + 1) % SCENES.length); }, 6500);

      const drawShowreel = () => {
        if (srPlaying) srT += 0.022;
        const w = srCanvas.width, h = srCanvas.height;
        const cx = w / 2, cy = h / 2;
        sCtx.clearRect(0, 0, w, h);

        if (srScene === 0) {
          for (let i = 0; i < 4; i++) {
            sCtx.save();
            sCtx.translate(cx, cy);
            sCtx.rotate(srT * (0.18 + i * 0.07) * (i % 2 ? 1 : -1));
            sCtx.strokeStyle = i === 0 ? 'rgba(240,113,82,0.7)' : 'rgba(56,189,248,0.35)';
            sCtx.lineWidth = 1.6;
            sCtx.beginPath();
            sCtx.ellipse(0, 0, 150 + i * 65, 48 + i * 22, 0.25, 0, Math.PI * 2);
            sCtx.stroke();
            const ang = srT * (1.2 - i * 0.2);
            sCtx.fillStyle = i % 2 === 0 ? '#fbbf24' : '#5eead4';
            sCtx.beginPath();
            sCtx.arc(Math.cos(ang) * (150 + i * 65), Math.sin(ang) * (48 + i * 22), 5.5, 0, Math.PI * 2);
            sCtx.fill();
            sCtx.restore();
          }
          sCtx.fillStyle = 'rgba(248,250,252,0.9)';
          sCtx.font = '700 44px system-ui, sans-serif';
          sCtx.textAlign = 'center';
          sCtx.fillText('AI WIKI · MOTION', cx, cy + 14);
        } else if (srScene === 1) {
          const cols = ['#f07152', '#38bdf8', '#5eead4', '#fbbf24', '#a78bfa'];
          for (let l = 0; l < 5; l++) {
            sCtx.beginPath();
            for (let x = 0; x <= w; x += 8) {
              const pull = mx > 0 ? Math.exp(-Math.pow((x - mx) / 140, 2)) * (my - cy) * 0.35 : 0;
              const y = cy + Math.sin(x * 0.008 + srT * 1.5 + l * 0.6) * (42 + l * 9) + pull;
              if (x === 0) sCtx.moveTo(x, y); else sCtx.lineTo(x, y);
            }
            sCtx.strokeStyle = cols[l];
            sCtx.lineWidth = 2.4;
            sCtx.stroke();
          }
        } else if (srScene === 2) {
          const cols = 10, rows = 4;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const bx = (w / (cols + 1)) * (c + 1);
              const by = (h / (rows + 1)) * (r + 1);
              const d = Math.hypot(bx - mx, by - my);
              const sc = mx > 0 ? 1 + Math.max(0, 1 - d / 220) * 0.5 : 1 + Math.sin(srT * 2 + c * 0.5 + r) * 0.18;
              sCtx.save();
              sCtx.translate(bx, by);
              sCtx.rotate(srT * 0.6 + (c + r) * 0.25);
              sCtx.scale(sc, sc);
              sCtx.strokeStyle = (c + r) % 2 === 0 ? '#f07152' : '#38bdf8';
              sCtx.lineWidth = 1.6;
              sCtx.strokeRect(-14, -14, 28, 28);
              sCtx.restore();
            }
          }
        } else if (srScene === 3) {
          for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            if (srPlaying) { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; }
            const px = p.x * w, py = p.y * h;
            sCtx.fillStyle = i % 3 === 0 ? '#f07152' : '#5eead4';
            sCtx.beginPath(); sCtx.arc(px, py, 2.5, 0, Math.PI * 2); sCtx.fill();
            for (let j = i + 1; j < pts.length; j++) {
              const qx = pts[j].x * w, qy = pts[j].y * h;
              const dist = Math.hypot(px - qx, py - qy);
              if (dist < 150) {
                sCtx.strokeStyle = `rgba(148,163,184,${(1 - dist / 150) * 0.35})`;
                sCtx.lineWidth = 1;
                sCtx.beginPath(); sCtx.moveTo(px, py); sCtx.lineTo(qx, qy); sCtx.stroke();
              }
            }
          }
        } else {
          // Scene 4: Status Pulse Beacon + Step Flow Conduit
          const steps = ['Auth Token', 'Fetch API', 'Parse Schema', 'Sync Catalog'];
          const yMid = cy;
          const xStart = w * 0.16;
          const xStep = (w * 0.68) / (steps.length - 1);
          sCtx.strokeStyle = 'rgba(148,163,184,0.28)';
          sCtx.lineWidth = 3;
          sCtx.beginPath(); sCtx.moveTo(xStart, yMid); sCtx.lineTo(xStart + xStep * (steps.length - 1), yMid); sCtx.stroke();
          const pulsePos = (srT * 0.45) % (steps.length - 1);
          const px = xStart + pulsePos * xStep;
          const grad = sCtx.createLinearGradient(xStart, yMid, px, yMid);
          grad.addColorStop(0, '#38bdf8');
          grad.addColorStop(1, '#34d399');
          sCtx.strokeStyle = grad;
          sCtx.lineWidth = 3.5;
          sCtx.beginPath(); sCtx.moveTo(xStart, yMid); sCtx.lineTo(px, yMid); sCtx.stroke();
          steps.forEach((label, idx) => {
            const nx = xStart + idx * xStep;
            const active = pulsePos >= idx - 0.15;
            const ring = 18 + Math.sin(srT * 4 + idx) * 4;
            if (active) {
              sCtx.strokeStyle = 'rgba(52,211,153,0.35)';
              sCtx.lineWidth = 2;
              sCtx.beginPath(); sCtx.arc(nx, yMid, ring, 0, Math.PI * 2); sCtx.stroke();
            }
            sCtx.fillStyle = active ? '#10b981' : '#1e293b';
            sCtx.strokeStyle = active ? '#6ee7b7' : 'rgba(148,163,184,0.4)';
            sCtx.lineWidth = 2;
            sCtx.beginPath(); sCtx.arc(nx, yMid, 12, 0, Math.PI * 2); sCtx.fill(); sCtx.stroke();
            sCtx.fillStyle = '#e2e8f0';
            sCtx.font = '600 12px ui-monospace, monospace';
            sCtx.textAlign = 'center';
            sCtx.fillText(label, nx, yMid + 38);
          });
        }
        requestAnimationFrame(drawShowreel);
      };
      drawShowreel();
    }

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = btn.getAttribute('data-copy-target');
        const target = document.querySelector(sel);
        if (target) copyText(target.textContent.trim(), '已复制通用指令');
      });
    });

    const qInput = document.getElementById('q');
    let searchTimer = null;
    if (qInput) {
      qInput.addEventListener('input', (e) => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          searchQuery = e.target.value;
          renderGallery();
        }, 120);
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== qInput && (!modalItem)) {
          e.preventDefault();
          qInput.focus();
        }
      });
    }

    const modal = document.getElementById('inspector-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.getElementById('m-close')?.addEventListener('click', closeModal);
      document.getElementById('m-copy')?.addEventListener('click', () => {
        if (modalItem) copyText(buildPromptForAI(modalItem), `已复制 #${modalItem.num} 提示词`);
      });
      document.getElementById('m-link')?.addEventListener('click', () => {
        if (modalItem) {
          const url = `${location.origin}${location.pathname}#${modalItem.num}`;
          copyText(url, `已复制 #${modalItem.num} 链接`);
        }
      });
      window.addEventListener('keydown', (e) => {
        if (modal.hidden) return;
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowRight') stepModal(1);
        else if (e.key === 'ArrowLeft') stepModal(-1);
      });
    }

    try {
      const res = await fetch('data/catalog.json');
      const data = await res.json();
      catalog = data.map((it) => ({ ...it, _arch: detectArchetype(it) }));

      const factTotal = document.getElementById('fact-total');
      if (factTotal) {
        const targetCount = isDedicatedPackPage
          ? catalog.filter((i) => i.pack === defaultPackAttr).length
          : catalog.length;
        factTotal.textContent = String(targetCount);
      }
      const packCounts = {};
      catalog.forEach((it) => { packCounts[it.pack] = (packCounts[it.pack] || 0) + 1; });
      document.querySelectorAll('[data-nav-pack]').forEach((el) => {
        const p = el.getAttribute('data-nav-pack');
        if (p && p !== 'all' && packCounts[p] != null) {
          const base = el.textContent.replace(/\s*\d+$/, '').trim();
          el.textContent = `${base} ${packCounts[p]}`;
        }
      });

      const params = new URLSearchParams(location.search);
      if (params.get('pack')) activePack = params.get('pack');

      syncTopNavHighlight();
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
