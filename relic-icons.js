(function () {
  const ACCENTS = {
    fruitBag: '#ff8f6b',
    slimeCore: '#9be27a',
    iceCrystal: '#9fe8ff',
    inkBall: '#b48cff',
    scarf: '#ff7b8a',
    dogGold: '#ffd166',
    woolHat: '#f0e6d2',
    vineShield: '#9be27a',
    lizardTooth: '#f4ead8',
    moonRock: '#c7d8ff',
    spellArmor: '#bda6ff',
    victoryGem: '#ffe66d',
    witheringRose: '#ff7b8a',
    darkSpear: '#b48cff',
    thornTotem: '#9be27a',
    leapingScale: '#8fe8ff',
    nurtureStone: '#9be27a',
    goldenShell: '#ffd166',
    otherShoreReef: '#ff9e8a',
    entangleOrb: '#c7a6ff',
    underworldAxe: '#b7a4ff',
    soulWoodArmor: '#b98a5a',
    karmaFruit: '#b7e986',
    spearSpirit: '#8fe8ff',
    crossbowSpirit: '#c7d8e8',
    mutationCell: '#ff8fd8',
    oscillationSpirit: '#8fe8ff',
    ironCarapace: '#c7d0e0',
    elementPearl: '#9fe8ff',
    phantomOrb: '#c7a6ff',
    relicJewelry: '#ffd166',
    corruptedShell: '#b7e986',
    mysticCell: '#c7a6ff',
    regenDish: '#8fffc4',
    gauzeShield: '#f0ead8',
    wondrousVineRock: '#9be27a',
    witheredNucleus: '#b79bd6',
    fertileNucleus: '#b7e986',
    falseSerpent: '#b4ff7a',
    calmNightLight: '#9fe8ff',
    ritualCandle: '#ffb36b',
    wishingStar: '#ffe66d',
    spinachCan: '#9be27a',
    focusCrown: '#ffd166',
    slimeCandy: '#9be27a',
    acidArmor: '#c7e36b',
    zenShield: '#8fe8ff',
    frostSuppression: '#9fe8ff',
    acceptanceTest: '#8fffc4',
    falseAdvertising: '#ff8f6b',
    bulletScreen: '#e8f0ff',
    porcelainDisc: '#f4ead8',
    oddSoup: '#ffb36b',
    pineappleSlice: '#ffe66d',
    heartburnLiquor: '#ff7b45',
    fishboneKnife: '#f4ead8',
    coldBaby: '#b9ecff',
    brokenEncounter: '#ff9ec7',
    sweetChiliSauce: '#ff7b45',
    magicCake: '#ffb3d9',
    grotesqueCell: '#b48cff',
    guestInvite: '#ffd166',
    lv999Cassette: '#6fc8ff',
    banquetMask: '#ffd166',
    memorialCoat: '#b98a5a',
    engineeringGuide: '#d8c08a',
    bakingGloves: '#ff9e6b',
    peacefulEra: '#bfe8ff',
    thinker: '#c7a6ff',
    adrenaline: '#ff7b6b',
    springArmor: '#ffd166',
    socialInsurance: '#8fffc4'
  };
  const urlCache = new Map();

  function markup(id, variant) {
    return `<canvas class="relic-icon relic-icon-${variant || 'inline'}" data-relic-icon="${id}" width="64" height="64" aria-hidden="true"></canvas>`;
  }

  function hydrate(root) {
    (root || document).querySelectorAll('canvas[data-relic-icon]').forEach((canvas) => {
      draw(canvas, canvas.dataset.relicIcon);
    });
  }

  function dataUrl(id) {
    if (urlCache.has(id)) return urlCache.get(id);
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    draw(canvas, id);
    const url = canvas.toDataURL('image/png');
    urlCache.set(id, url);
    return url;
  }

  function draw(canvas, id) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const accent = ACCENTS[id] || '#c7a6ff';
    canvas.width = 64;
    canvas.height = 64;
    ctx.clearRect(0, 0, 64, 64);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const line = (x1, y1, x2, y2, color = accent, width = 3.1) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const poly = (points, color = accent, fill = false, width = 3.1) => {
      ctx.beginPath();
      points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point[0], point[1]);
        else ctx.lineTo(point[0], point[1]);
      });
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const circle = (x, y, r, color = accent, fill = false, width = 3.1) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (fill) {
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const arc = (x, y, r, start, end, color = accent, width = 3.1) => {
      ctx.beginPath();
      ctx.arc(x, y, r, start, end);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const ellipse = (x, y, rx, ry, rotation, color = accent, fill = false, width = 3.1) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
      if (fill) {
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const dot = (x, y, r = 2, color = accent) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const star = (x, y, outer, inner, points = 5, color = accent, fill = true) => {
      ctx.beginPath();
      for (let i = 0; i < points * 2; i += 1) {
        const radius = i % 2 === 0 ? outer : inner;
        const angle = -Math.PI / 2 + (i * Math.PI) / points;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.7;
      ctx.stroke();
    };

    const bg = ctx.createRadialGradient(32, 25, 2, 32, 34, 32);
    bg.addColorStop(0, '#1d2438');
    bg.addColorStop(1, '#080d18');
    circle(32, 32, 29.5, bg, true, 0);
    ctx.globalAlpha = 0.5;
    circle(32, 32, 29, accent, false, 1.7);
    ctx.globalAlpha = 0.12;
    circle(32, 32, 24.5, accent, false, 1);
    ctx.globalAlpha = 1;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 6;

    switch (id) {
      case 'fruitBag':
        poly([[18, 27], [46, 27], [50, 48], [14, 48]], accent, false, 2.2);
        line(23, 27, 32, 18, accent, 1.7);
        line(41, 27, 32, 18, accent, 1.7);
        circle(32, 38, 8, '#ff8f6b', true, 1.4);
        line(32, 30, 37, 25, '#9be27a', 1.5);
        break;
      case 'slimeCore':
        poly([[16, 44], [18, 31], [26, 24], [36, 22], [46, 30], [48, 44], [40, 50], [24, 50]], accent, false, 2.2);
        dot(27, 34, 1.5, '#eaffd0');
        dot(37, 34, 1.5, '#eaffd0');
        circle(32, 41, 4, '#eaffd0', false, 1.3);
        break;
      case 'iceCrystal':
        poly([[32, 8], [44, 28], [38, 52], [32, 46], [26, 52], [20, 28]], '#b9ecff', true, 1.7);
        line(32, 14, 32, 46, '#e8fbff', 1.3);
        line(24, 29, 40, 29, '#e8fbff', 1);
        break;
      case 'inkBall':
        circle(32, 36, 12, '#8e5be0', true, 1.6);
        circle(27, 31, 3, 'rgba(255,255,255,0.35)', true, 0);
        poly([[32, 48], [28, 54], [33, 58], [36, 52]], '#8e5be0', true, 1);
        dot(43, 45, 1.7, '#b48cff');
        break;
      case 'scarf':
        ctx.beginPath();
        ctx.moveTo(14, 22);
        ctx.bezierCurveTo(22, 16, 40, 44, 50, 26);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(14, 22);
        ctx.bezierCurveTo(22, 16, 40, 44, 50, 26);
        ctx.strokeStyle = '#ffd1dc';
        ctx.lineWidth = 2;
        ctx.stroke();
        line(48, 27, 54, 34, accent, 2);
        line(52, 26, 56, 30, accent, 2);
        break;
      case 'dogGold':
        circle(32, 34, 13, accent, true, 1.6);
        poly([[22, 24], [18, 14], [27, 21]], accent, true, 1.2);
        poly([[42, 24], [46, 14], [37, 21]], accent, true, 1.2);
        dot(27, 32, 1.6, '#4a2b10');
        dot(37, 32, 1.6, '#4a2b10');
        circle(32, 39, 2.2, '#4a2b10', true, 0);
        break;
      case 'woolHat':
        arc(32, 32, 16, Math.PI, Math.PI * 2, accent, 5);
        line(18, 34, 46, 34, accent, 3);
        for (let i = 0; i < 4; i += 1) line(22 + i * 7, 20, 22 + i * 7, 33, '#f0e6d2', 1.2);
        circle(32, 14, 3, '#f0e6d2', true, 1);
        break;
      case 'vineShield':
        poly([[32, 10], [50, 20], [46, 42], [32, 54], [18, 42], [14, 20]], accent, false, 2.2);
        ctx.beginPath();
        for (let i = 0; i < 28; i += 1) {
          const angle = i * 0.48;
          const radius = 2 + i * 0.5;
          const x = 32 + Math.cos(angle) * radius;
          const y = 32 + Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = '#d8ffb0';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        break;
      case 'lizardTooth':
        poly([[28, 12], [42, 20], [38, 42], [32, 50], [26, 38], [24, 22]], '#f4ead8', true, 1.6);
        line(26, 22, 38, 22, accent, 1.2);
        line(32, 20, 32, 44, '#c8b6a8', 1);
        break;
      case 'moonRock':
        circle(32, 34, 16, accent, false, 2.2);
        circle(39, 27, 11, '#080d18', true, 0);
        circle(28, 42, 2, '#e8f0ff', true, 0);
        circle(21, 31, 1.2, '#e8f0ff', true, 0);
        break;
      case 'spellArmor':
        poly([[32, 10], [50, 20], [46, 42], [32, 54], [18, 42], [14, 20]], accent, false, 2.2);
        poly([[32, 21], [40, 32], [32, 43], [24, 32]], '#e8dcff', true, 1.2);
        line(32, 21, 32, 43, '#8e6fbd', 1);
        break;
      case 'victoryGem':
        poly([[32, 8], [48, 27], [32, 54], [16, 27]], accent, true, 1.6);
        line(16, 27, 48, 27, '#fff6c9', 1.2);
        line(32, 8, 32, 54, '#fff6c9', 1);
        line(24, 17, 40, 37, 'rgba(255,255,255,.4)', 1);
        break;
      case 'witheringRose':
        circle(31, 25, 9, accent, false, 1.8);
        arc(31, 25, 5, 0.4, Math.PI * 1.7, '#ffb0c0', 1.5);
        ctx.beginPath();
        ctx.moveTo(31, 34);
        ctx.quadraticCurveTo(38, 44, 30, 53);
        ctx.strokeStyle = '#9be27a';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        poly([[31, 39], [22, 36], [28, 44]], '#9be27a', true, 1);
        break;
      case 'darkSpear':
        line(32, 55, 32, 20, accent, 3);
        poly([[32, 7], [40, 21], [32, 31], [24, 21]], '#d6c4ff', true, 1.6);
        line(32, 31, 24, 37, '#d6c4ff', 1.5);
        line(32, 31, 40, 37, '#d6c4ff', 1.5);
        break;
      case 'thornTotem':
        poly([[22, 48], [22, 18], [42, 18], [42, 48], [32, 54]], accent, false, 2.2);
        line(22, 26, 42, 26, accent, 1.4);
        line(22, 35, 42, 35, accent, 1.4);
        line(22, 44, 42, 44, accent, 1.4);
        line(28, 18, 24, 10, '#d8ffb0', 1.4);
        line(36, 18, 40, 10, '#d8ffb0', 1.4);
        line(22, 30, 15, 27, '#d8ffb0', 1.4);
        line(42, 40, 49, 37, '#d8ffb0', 1.4);
        break;
      case 'leapingScale':
        arc(32, 34, 15, Math.PI * 0.25, Math.PI * 1.3, accent, 3.4);
        arc(32, 34, 9, Math.PI * 0.25, Math.PI * 1.3, '#d8f8ff', 1.8);
        line(12, 24, 20, 26, accent, 1.4);
        line(10, 33, 18, 33, accent, 1.4);
        line(12, 42, 20, 40, accent, 1.4);
        break;
      case 'nurtureStone':
        poly([[20, 44], [18, 28], [28, 19], [42, 23], [48, 38], [40, 49], [27, 51]], accent, false, 2.1);
        line(32, 26, 32, 42, '#eaffd0', 2.4);
        line(24, 34, 40, 34, '#eaffd0', 2.4);
        poly([[40, 22], [45, 16], [48, 22], [44, 27]], '#9be27a', true, 1);
        break;
      case 'goldenShell':
        arc(32, 36, 16, Math.PI * 0.8, Math.PI * 2.2, accent, 3.2);
        arc(32, 36, 10, Math.PI * 0.9, Math.PI * 2.1, '#fff0b0', 1.7);
        arc(32, 36, 4, Math.PI, Math.PI * 2, '#fff0b0', 1.3);
        line(16, 33, 12, 26, accent, 1.5);
        line(48, 33, 52, 26, accent, 1.5);
        break;
      case 'otherShoreReef':
        line(18, 52, 20, 31, accent, 4);
        line(32, 52, 32, 23, accent, 4);
        line(46, 52, 44, 34, accent, 4);
        line(20, 31, 13, 22, accent, 2.2);
        line(20, 42, 11, 36, accent, 2.2);
        line(32, 23, 39, 13, accent, 2.2);
        line(32, 35, 42, 28, accent, 2.2);
        line(44, 34, 51, 25, accent, 2.2);
        dot(13, 22, 1.3, '#ffd0c0');
        dot(39, 13, 1.3, '#ffd0c0');
        break;
      case 'entangleOrb':
        circle(32, 32, 11, accent, true, 1.6);
        circle(32, 32, 5, '#e8dcff', true, 0);
        ctx.beginPath();
        for (let i = 0; i < 30; i += 1) {
          const angle = i * 0.42;
          const radius = 13 + Math.sin(i * 0.7) * 3;
          const x = 32 + Math.cos(angle) * radius;
          const y = 32 + Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = '#d8ffb0';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        break;
      case 'underworldAxe':
        line(20, 52, 38, 18, accent, 3);
        poly([[32, 12], [50, 18], [46, 32], [28, 26]], '#d8c8ff', true, 1.5);
        line(30, 20, 45, 24, '#8f7bb8', 1.1);
        break;
      case 'soulWoodArmor':
        poly([[18, 20], [32, 14], [46, 20], [46, 38], [38, 50], [26, 50], [18, 38]], accent, false, 2.2);
        line(32, 14, 32, 50, '#b98a5a', 1.3);
        line(23, 27, 41, 27, '#d8b07a', 1.2);
        line(23, 35, 41, 35, '#d8b07a', 1.2);
        arc(32, 42, 7, Math.PI, Math.PI * 2, '#c7a6ff', 1.4);
        break;
      case 'karmaFruit':
        circle(32, 35, 12, accent, true, 1.6);
        arc(32, 35, 7, 0.4, Math.PI * 1.8, '#eaffd0', 1.4);
        line(32, 23, 38, 17, '#9be27a', 2);
        poly([[38, 17], [45, 15], [43, 22]], '#9be27a', true, 1);
        break;
      case 'spearSpirit':
        line(32, 54, 32, 22, '#d8f8ff', 2.6);
        poly([[32, 8], [39, 21], [32, 30], [25, 21]], '#e8ffff', true, 1.5);
        line(32, 30, 26, 36, '#8fe8ff', 1.4);
        line(32, 30, 38, 36, '#8fe8ff', 1.4);
        ctx.globalAlpha = 0.5;
        line(38, 54, 38, 26, '#8fe8ff', 3);
        ctx.globalAlpha = 1;
        break;
      case 'crossbowSpirit':
        line(14, 22, 32, 16, accent, 2.6);
        line(50, 22, 32, 16, accent, 2.6);
        line(14, 22, 50, 22, '#d8f0ff', 1.4);
        line(32, 16, 32, 52, accent, 3);
        line(32, 10, 32, 36, '#d8f0ff', 2);
        poly([[32, 7], [37, 14], [27, 14]], '#d8f0ff', true, 1.2);
        arc(32, 43, 5, 0, Math.PI, accent, 1.5);
        line(27, 48, 37, 48, accent, 1.4);
        break;
      case 'mutationCell':
        circle(32, 32, 14, accent, false, 2.2);
        ctx.beginPath();
        ctx.moveTo(26, 20);
        ctx.bezierCurveTo(38, 28, 22, 36, 35, 45);
        ctx.strokeStyle = '#ffd1f0';
        ctx.lineWidth = 2;
        ctx.stroke();
        line(38, 20, 44, 20, '#ffd1f0', 1.4);
        line(44, 20, 44, 26, '#ffd1f0', 1.4);
        dot(24, 38, 2, '#ffd1f0');
        break;
      case 'oscillationSpirit':
        ctx.beginPath();
        for (let i = 0; i <= 40; i += 1) {
          const x = 12 + i * 1.05;
          const y = 32 + Math.sin(i * 0.45) * 8;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        circle(32, 20, 4, '#e8ffff', false, 1.4);
        break;
      case 'ironCarapace':
        poly([[32, 10], [48, 20], [46, 42], [32, 54], [18, 42], [16, 20]], accent, false, 2.2);
        circle(32, 32, 8, '#e8f0ff', false, 1.5);
        dot(32, 32, 2, '#e8f0ff');
        dot(24, 22, 1.2, '#e8f0ff');
        dot(40, 42, 1.2, '#e8f0ff');
        break;
      case 'elementPearl':
        circle(32, 33, 13, accent, false, 2.2);
        circle(28, 29, 4, 'rgba(255,255,255,.35)', true, 0);
        poly([[42, 22], [48, 27], [44, 33], [38, 27]], '#d8f8ff', true, 1.1);
        line(38, 42, 44, 44, '#d8f8ff', 1.4);
        break;
      case 'phantomOrb':
        circle(32, 28, 11, accent, true, 1.5);
        circle(28, 25, 3, 'rgba(255,255,255,.35)', true, 0);
        poly([[23, 37], [21, 50], [27, 45], [32, 53], [37, 45], [43, 50], [41, 37]], accent, false, 1.5);
        break;
      case 'relicJewelry':
        arc(32, 36, 14, Math.PI * 0.15, Math.PI * 1.85, accent, 2.6);
        poly([[32, 12], [41, 22], [32, 34], [23, 22]], '#e8dcff', true, 1.4);
        dot(32, 22, 2, '#fff0b0');
        break;
      case 'corruptedShell':
        arc(32, 35, 16, Math.PI * 0.8, Math.PI * 2.2, accent, 3.2);
        arc(32, 35, 10, 0.8, Math.PI * 1.9, '#eaffd0', 1.6);
        line(32, 19, 27, 28, '#5a3d2a', 1.3);
        line(27, 28, 34, 34, '#5a3d2a', 1.3);
        line(34, 34, 29, 44, '#5a3d2a', 1.3);
        break;
      case 'mysticCell':
        circle(32, 32, 14, accent, false, 2.1);
        circle(32, 32, 5, '#e8dcff', false, 1.3);
        dot(32, 32, 2, '#e8dcff');
        line(18, 32, 12, 32, '#e8dcff', 1.2);
        line(52, 32, 46, 32, '#e8dcff', 1.2);
        dot(23, 22, 1.4, '#e8dcff');
        break;
      case 'regenDish':
        ellipse(32, 38, 17, 8, 0, accent, false, 2.2);
        ellipse(32, 35, 14, 4, 0, '#d8ffe0', false, 1.2);
        line(32, 24, 32, 36, '#8fffc4', 2.2);
        line(26, 30, 38, 30, '#8fffc4', 2.2);
        break;
      case 'gauzeShield':
        poly([[32, 10], [50, 20], [46, 42], [32, 54], [18, 42], [14, 20]], accent, false, 2.2);
        line(23, 24, 41, 42, '#fff4e0', 4);
        line(23, 42, 41, 24, '#fff4e0', 4);
        line(26, 27, 38, 39, '#c8b6a8', 1);
        break;
      case 'wondrousVineRock':
        poly([[18, 44], [18, 28], [28, 20], [42, 24], [48, 38], [42, 50], [26, 52]], accent, false, 2.1);
        ctx.beginPath();
        ctx.moveTo(24, 26);
        ctx.bezierCurveTo(40, 22, 34, 40, 46, 44);
        ctx.strokeStyle = '#d8ffb0';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        poly([[36, 30], [41, 25], [42, 33]], '#9be27a', true, 1);
        break;
      case 'witheredNucleus':
        circle(32, 32, 13, accent, false, 2.1);
        line(25, 25, 20, 18, '#d8c8ff', 1.4);
        line(39, 25, 44, 18, '#d8c8ff', 1.4);
        line(25, 39, 20, 46, '#d8c8ff', 1.4);
        line(39, 39, 44, 46, '#d8c8ff', 1.4);
        line(32, 19, 32, 45, '#8f7bb8', 1.3);
        line(19, 32, 45, 32, '#8f7bb8', 1.3);
        break;
      case 'fertileNucleus':
        circle(32, 35, 12, accent, false, 2.1);
        ctx.beginPath();
        ctx.moveTo(32, 23);
        ctx.quadraticCurveTo(34, 15, 42, 12);
        ctx.strokeStyle = '#9be27a';
        ctx.lineWidth = 2;
        ctx.stroke();
        poly([[36, 19], [44, 16], [41, 24]], '#9be27a', true, 1);
        dot(27, 31, 1.5, '#eaffd0');
        dot(38, 38, 1.5, '#eaffd0');
        break;
      case 'falseSerpent':
        ctx.beginPath();
        ctx.moveTo(18, 45);
        ctx.bezierCurveTo(38, 52, 48, 38, 38, 27);
        ctx.bezierCurveTo(28, 16, 17, 25, 24, 34);
        ctx.bezierCurveTo(29, 40, 38, 34, 36, 27);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.4;
        ctx.stroke();
        poly([[35, 20], [43, 16], [43, 25]], '#d8ffb0', true, 1.1);
        line(43, 21, 50, 18, '#d8ffb0', 1.2);
        line(43, 22, 50, 23, '#d8ffb0', 1.2);
        dot(39, 19, 1.2, '#4a2b10');
        break;
      case 'calmNightLight':
        poly([[20, 22], [44, 22], [40, 36], [24, 36]], accent, false, 2.2);
        line(32, 12, 32, 22, accent, 2);
        line(24, 36, 20, 48, accent, 1.8);
        line(40, 36, 44, 48, accent, 1.8);
        circle(32, 29, 5, '#e8ffff', false, 1.3);
        arc(32, 29, 9, 0.2, Math.PI * 1.4, '#8fe8ff', 1);
        break;
      case 'ritualCandle':
        poly([[25, 24], [39, 24], [41, 50], [23, 50]], accent, false, 2.1);
        line(22, 50, 42, 50, accent, 2);
        poly([[32, 8], [38, 18], [32, 25], [26, 18]], '#ffcf6b', true, 1.3);
        line(27, 30, 38, 30, '#ffe0a3', 1.2);
        line(26, 38, 39, 38, '#ffe0a3', 1.2);
        break;
      case 'wishingStar':
        star(38, 24, 10, 4, 5, '#fff0b0', true);
        line(30, 30, 16, 44, '#fff0b0', 2.2);
        line(26, 30, 13, 40, '#fff0b0', 1.4);
        dot(18, 48, 1.5, '#fff0b0');
        break;
      case 'spinachCan':
        poly([[21, 20], [43, 20], [45, 48], [19, 48]], accent, false, 2.2);
        ellipse(32, 20, 11, 3.5, 0, accent, false, 1.6);
        poly([[30, 31], [39, 25], [40, 35], [33, 39]], '#b7ff9a', true, 1.2);
        line(23, 40, 41, 40, '#eaffd0', 1.1);
        break;
      case 'focusCrown':
        poly([[14, 44], [18, 22], [26, 32], [32, 16], [38, 32], [46, 22], [50, 44]], accent, false, 2.2);
        line(16, 47, 48, 47, accent, 2);
        circle(32, 36, 4, '#fff0b0', true, 1.2);
        line(32, 27, 32, 32, '#fff0b0', 1.2);
        break;
      case 'slimeCandy':
        ellipse(32, 32, 9, 13, 0, accent, true, 1.8);
        poly([[23, 31], [12, 24], [16, 41]], '#6fbf4a', true, 1.2);
        poly([[41, 31], [52, 24], [48, 41]], '#6fbf4a', true, 1.2);
        circle(32, 34, 4, '#eaffd0', true, 1);
        dot(27, 25, 1.2, '#eaffd0');
        break;
      case 'acidArmor':
        poly([[32, 10], [50, 20], [46, 42], [32, 54], [18, 42], [14, 20]], accent, false, 2.2);
        poly([[28, 25], [38, 21], [36, 32], [32, 40], [27, 34]], '#d8ffb0', true, 1.2);
        line(22, 43, 24, 48, '#d8ffb0', 1.3);
        line(42, 43, 40, 49, '#d8ffb0', 1.3);
        break;
      case 'zenShield':
        arc(32, 33, 16, 0.6, Math.PI * 1.9, accent, 3.8);
        dot(32, 33, 2.4, '#e8ffff');
        arc(32, 33, 9, 0.8, Math.PI * 1.7, 'rgba(143,232,255,.6)', 1.3);
        break;
      case 'frostSuppression':
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2;
          line(32 + Math.cos(angle) * 4, 32 + Math.sin(angle) * 4, 32 + Math.cos(angle) * 16, 32 + Math.sin(angle) * 16, accent, 2.2);
          line(32 + Math.cos(angle) * 16, 32 + Math.sin(angle) * 16, 32 + Math.cos(angle + 0.5) * 11, 32 + Math.sin(angle + 0.5) * 11, accent, 1.4);
        }
        circle(32, 32, 20, '#d8f8ff', false, 1.2);
        break;
      case 'acceptanceTest':
        poly([[18, 14], [46, 14], [46, 50], [18, 50]], accent, false, 2.1);
        poly([[25, 11], [39, 11], [41, 16], [23, 16]], '#d8ffe0', true, 1.2);
        line(23, 25, 27, 25, '#8fffc4', 1.5);
        line(23, 33, 27, 33, '#8fffc4', 1.5);
        line(23, 41, 27, 41, '#8fffc4', 1.5);
        ctx.beginPath();
        ctx.moveTo(33, 33);
        ctx.lineTo(37, 38);
        ctx.lineTo(46, 25);
        ctx.strokeStyle = '#8fffc4';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        break;
      case 'falseAdvertising':
        poly([[14, 24], [36, 18], [36, 44], [14, 38]], accent, false, 2.1);
        poly([[36, 26], [50, 20], [50, 44], [36, 38]], '#ffd6c0', true, 1.2);
        line(19, 38, 17, 48, accent, 1.8);
        line(26, 18, 26, 14, '#ffd6c0', 1.2);
        line(43, 14, 47, 10, '#ffd6c0', 1.2);
        line(46, 48, 50, 52, '#ffd6c0', 1.2);
        line(42, 33, 48, 39, '#ff8f6b', 1.8);
        line(48, 33, 42, 39, '#ff8f6b', 1.8);
        break;
      case 'bulletScreen':
        poly([[12, 20], [52, 20], [52, 45], [12, 45]], accent, false, 2.1);
        line(16, 28, 32, 28, '#e8f0ff', 1.8);
        line(22, 35, 42, 35, '#e8f0ff', 1.8);
        dot(38, 28, 1.6, '#ff9ec7');
        dot(45, 35, 1.3, '#8fe8ff');
        dot(18, 41, 1.3, '#ffe66d');
        break;
      case 'porcelainDisc':
        circle(32, 32, 16, accent, false, 2.4);
        circle(32, 32, 11, '#c8b6a8', false, 1.2);
        arc(32, 32, 6, 0.4, Math.PI * 1.7, accent, 1.8);
        line(32, 16, 32, 48, '#c8b6a8', 0.8);
        break;
      case 'oddSoup':
        arc(32, 34, 15, 0, Math.PI, accent, 2.4);
        line(17, 34, 47, 34, accent, 2.2);
        arc(20, 34, 4, Math.PI * 0.1, Math.PI * 0.9, accent, 1.2);
        arc(32, 34, 4, Math.PI * 0.1, Math.PI * 0.9, accent, 1.2);
        arc(44, 34, 4, Math.PI * 0.1, Math.PI * 0.9, accent, 1.2);
        circle(30, 26, 3, '#eaffd0', false, 1.2);
        circle(38, 22, 2, '#eaffd0', false, 1);
        break;
      case 'pineappleSlice':
        circle(32, 33, 14, accent, false, 2.2);
        circle(32, 33, 10, '#c9a22e', false, 1.2);
        line(32, 19, 32, 47, '#c9a22e', 1);
        line(19, 33, 45, 33, '#c9a22e', 1);
        line(23, 24, 41, 42, '#c9a22e', 0.9);
        line(41, 24, 23, 42, '#c9a22e', 0.9);
        poly([[27, 18], [24, 8], [32, 15], [37, 7], [37, 18]], '#9be27a', true, 1.2);
        break;
      case 'heartburnLiquor':
        poly([[26, 22], [38, 22], [38, 30], [43, 36], [41, 52], [23, 52], [21, 36], [26, 30]], accent, false, 2.1);
        line(26, 22, 26, 16, accent, 2.2);
        poly([[31, 8], [37, 17], [32, 24], [27, 17]], '#ff7b45', true, 1.3);
        line(25, 43, 39, 43, '#ffb36b', 1.2);
        break;
      case 'fishboneKnife':
        line(14, 46, 32, 22, accent, 2.8);
        circle(12, 47, 3, '#ffd6d6', false, 1.4);
        line(22, 38, 34, 34, '#f4ead8', 1.4);
        line(24, 42, 38, 38, '#f4ead8', 1.4);
        line(26, 46, 42, 42, '#f4ead8', 1.4);
        poly([[42, 36], [52, 36], [50, 42], [42, 44]], '#f4ead8', true, 1.2);
        break;
      case 'coldBaby':
        circle(32, 32, 13, accent, false, 2.1);
        dot(27, 29, 1.6, '#ffffff');
        dot(37, 29, 1.6, '#ffffff');
        arc(32, 38, 5, 0.2, Math.PI - 0.2, '#e8ffff', 1.4);
        for (let i = 0; i < 3; i += 1) {
          const angle = -0.5 + i * 1.2;
          line(18 + Math.cos(angle) * 4, 18 + Math.sin(angle) * 4, 18 + Math.cos(angle) * 9, 18 + Math.sin(angle) * 9, '#d8f8ff', 1.2);
        }
        break;
      case 'brokenEncounter':
        ctx.beginPath();
        ctx.moveTo(32, 50);
        ctx.bezierCurveTo(12, 36, 14, 20, 26, 20);
        ctx.bezierCurveTo(30, 20, 32, 24, 32, 26);
        ctx.bezierCurveTo(32, 24, 34, 20, 38, 20);
        ctx.bezierCurveTo(50, 20, 52, 36, 32, 50);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        line(32, 24, 28, 31, '#5a2a3a', 1.6);
        line(28, 31, 35, 36, '#5a2a3a', 1.6);
        line(35, 36, 30, 43, '#5a2a3a', 1.6);
        break;
      case 'sweetChiliSauce':
        ctx.beginPath();
        ctx.moveTo(22, 50);
        ctx.bezierCurveTo(14, 38, 22, 24, 38, 18);
        ctx.bezierCurveTo(42, 26, 42, 42, 32, 52);
        ctx.closePath();
        ctx.fillStyle = '#ff7b45';
        ctx.fill();
        ctx.strokeStyle = '#ffd6c0';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        line(38, 18, 38, 10, '#9be27a', 2.2);
        poly([[27, 29], [24, 18], [33, 23]], '#9be27a', true, 1.1);
        break;
      case 'magicCake':
        poly([[16, 42], [16, 30], [48, 30], [48, 42], [40, 50], [24, 50]], accent, false, 2.1);
        line(16, 36, 48, 36, '#ffd1e8', 1.4);
        line(24, 30, 24, 22, accent, 1.6);
        line(32, 30, 32, 18, accent, 1.6);
        line(40, 30, 40, 22, accent, 1.6);
        star(32, 18, 5, 2, 5, '#ffe66d', true);
        break;
      case 'grotesqueCell':
        circle(32, 32, 15, accent, false, 2.1);
        circle(32, 29, 5, '#e8dcff', false, 1.4);
        dot(32, 29, 2, '#e8dcff');
        arc(32, 40, 7, 0.15, Math.PI - 0.15, '#e8dcff', 1.4);
        dot(23, 22, 1.5, '#e8dcff');
        dot(42, 43, 1.2, '#e8dcff');
        break;
      case 'guestInvite':
        poly([[15, 20], [49, 20], [49, 48], [15, 48]], accent, false, 2.1);
        line(15, 20, 32, 34, accent, 1.8);
        line(49, 20, 32, 34, accent, 1.8);
        circle(32, 38, 4, '#ffe0a3', false, 1.3);
        line(28, 38, 36, 38, '#ffe0a3', 1);
        break;
      case 'lv999Cassette':
        poly([[16, 12], [48, 12], [51, 18], [51, 50], [13, 50], [13, 18]], accent, false, 2.2);
        line(22, 12, 22, 8, accent, 1.8);
        line(42, 12, 42, 8, accent, 1.8);
        line(22, 8, 42, 8, accent, 1.8);
        poly([[17, 20], [47, 20], [47, 40], [17, 40]], '#c8f0ff', true, 1.2);
        ctx.font = '700 16px "Arial", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#123a52';
        ctx.fillText('999', 32, 30);
        for (let i = 0; i < 4; i += 1) {
          line(20 + i * 7, 45, 20 + i * 7, 50, '#e8f8ff', 1.2);
        }
        dot(18, 16, 1.1, '#e8f8ff');
        dot(46, 16, 1.1, '#e8f8ff');
        break;
      case 'banquetMask':
        ctx.beginPath();
        ctx.moveTo(13, 25);
        ctx.quadraticCurveTo(32, 14, 51, 25);
        ctx.quadraticCurveTo(46, 45, 32, 52);
        ctx.quadraticCurveTo(18, 45, 13, 25);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ellipse(24, 31, 5, 3, -0.2, '#fff0b0', false, 1.3);
        ellipse(40, 31, 5, 3, 0.2, '#fff0b0', false, 1.3);
        line(32, 34, 28, 44, '#fff0b0', 1.1);
        line(28, 44, 36, 44, '#fff0b0', 1.1);
        poly([[32, 14], [37, 8], [40, 16]], '#ffd166', true, 1);
        break;
      case 'memorialCoat':
        poly([[24, 20], [16, 26], [20, 34], [24, 30], [24, 50], [40, 50], [40, 30], [44, 34], [48, 26], [40, 20], [32, 17]], accent, false, 2.1);
        line(32, 17, 32, 50, '#d8b07a', 1.4);
        line(24, 32, 32, 26, '#d8b07a', 1.2);
        line(40, 32, 32, 26, '#d8b07a', 1.2);
        dot(27, 38, 1.2, '#d8b07a');
        dot(37, 42, 1.2, '#d8b07a');
        break;
      case 'engineeringGuide':
        poly([[13, 15], [51, 15], [51, 51], [13, 51]], accent, false, 2.2);
        line(32, 15, 32, 51, '#fff0bf', 1.5);
        line(18, 22, 28, 22, '#fff0bf', 1.5);
        line(18, 28, 28, 28, '#fff0bf', 1.1);
        circle(23, 38, 6, '#ffe3a1', false, 1.3);
        for (let i = 0; i < 6; i += 1) {
          const angle = i * Math.PI / 3;
          line(23 + Math.cos(angle) * 6, 38 + Math.sin(angle) * 6, 23 + Math.cos(angle) * 8, 38 + Math.sin(angle) * 8, '#ffe3a1', 1);
        }
        dot(23, 38, 1.5, '#fff4d0');
        line(37, 21, 46, 21, '#fff0bf', 1.4);
        line(37, 28, 46, 28, '#fff0bf', 1.1);
        line(37, 39, 47, 30, '#ffcf7a', 1.6);
        line(39, 41, 49, 32, '#ffcf7a', 1.1);
        break;
      case 'bakingGloves':
        poly([[20, 45], [20, 31], [23, 23], [28, 21], [31, 26], [31, 38], [34, 38], [36, 28], [41, 27], [42, 39], [43, 45]], accent, false, 2.2);
        line(19, 47, 44, 47, '#ffd7b5', 2.2);
        line(19, 54, 44, 54, '#ffd7b5', 2);
        line(19, 47, 19, 54, '#ffd7b5', 1.8);
        line(44, 47, 44, 54, '#ffd7b5', 1.8);
        line(31, 26, 31, 38, '#ffd7b5', 1.2);
        break;
      case 'peacefulEra':
        circle(27, 31, 9, '#e8f7ff', true, 1.8);
        poly([[36, 31], [50, 24], [46, 33], [50, 38], [36, 37]], '#e8f7ff', true, 1.6);
        dot(23, 29, 1.4, accent);
        line(22, 43, 12, 51, '#9be27a', 2.1);
        dot(17, 47, 2.2, '#9be27a');
        dot(21, 50, 1.8, '#9be27a');
        dot(14, 46, 1.6, '#9be27a');
        break;
      case 'thinker':
        circle(30, 27, 10, accent, false, 2.1);
        line(30, 37, 30, 49, accent, 2.4);
        line(23, 43, 37, 43, accent, 1.9);
        line(24, 49, 36, 49, '#e8ddff', 1.5);
        circle(45, 20, 4, '#e8ddff', false, 1.5);
        circle(49, 12, 2, '#e8ddff', false, 1.2);
        dot(39, 24, 1.4, '#e8ddff');
        break;
      case 'adrenaline':
        poly([[20, 42], [38, 24], [44, 30], [26, 48]], accent, false, 2.1);
        line(38, 24, 51, 11, '#ffe0d6', 1.8);
        line(20, 42, 13, 49, accent, 2.2);
        line(8, 47, 18, 57, accent, 2);
        line(31, 29, 37, 35, '#ffe0d6', 1.1);
        line(38, 36, 44, 42, '#ff7b6b', 1.6);
        dot(50, 12, 1.5, '#ff7b6b');
        break;
      case 'springArmor':
        poly([[32, 8], [50, 16], [48, 38], [32, 54], [16, 38], [14, 16]], accent, false, 2.1);
        line(24, 22, 40, 27, '#ffe0a3', 1.6);
        line(40, 27, 24, 32, '#ffe0a3', 1.6);
        line(24, 32, 40, 37, '#ffe0a3', 1.6);
        line(40, 37, 28, 43, '#ffe0a3', 1.6);
        break;
      case 'socialInsurance':
        poly([[18, 11], [39, 11], [46, 19], [46, 53], [18, 53]], accent, false, 2.1);
        poly([[39, 11], [39, 19], [46, 19]], '#d8ffe0', false, 1.2);
        line(24, 25, 36, 25, '#d8ffe0', 1.3);
        line(24, 32, 32, 32, '#d8ffe0', 1.3);
        circle(34, 41, 7, '#ffe66d', true, 1.2);
        poly([[30, 41], [33, 44], [38, 37]], '#4a3a10', false, 1.6);
        break;
      default:
        circle(32, 32, 13, accent, false, 2.5);
        line(32, 19, 32, 45, accent, 2);
        break;
    }
    ctx.restore();
  }

  window.RelicIcons = { markup, hydrate, draw, dataUrl };
})();
