(function () {
  const ACCENTS = {
    arcane: '#7bd5ff',
    poisonBow: '#a8f06a',
    rabbit: '#ffd1dc',
    springTrap: '#ffe066',
    piranha: '#ff7b6b',
    immortalSword: '#f0e6c8',
    musicBomb: '#bc65f6',
    thermalGun: '#ff9b5e',
    spikeMine: '#ffd166',
    gravityBook: '#bda6ff',
    experienceScroll: '#8fffc4',
    lightningRod: '#ffe66d',
    iceBurst: '#9fe8ff',
    bareHand: '#ffd7b5',
    flameCart: '#ff7b45',
    shadowSpear: '#b48cff',
    banana: '#ffe36b',
    fruitStaff: '#ff9ec7',
    focusGauntlet: '#ffcc7a',
    iceWhisper: '#b9ecff',
    evilEntangle: '#9be27a',
    iceStandoff: '#8fd8ff',
    colorCandy: '#ff9ec7',
    deathKnife: '#d0b7ff',
    forestBoots: '#9be27a',
    bloodKnife: '#ff6b6b',
    cheatCode: '#54d8ff',
    poisonSacBook: '#b4ff7a',
    iceSpikeGun: '#8fe8ff',
    deathDice: '#ffd479',
    launcherBox: '#8fd8ff',
    necroBook: '#c7a6ff',
    durianBox: '#c7e36b',
    stickyGrenade: '#ffb36b',
    colorBalloon: '#ff9ec7',
    balloonPump: '#ffd1dc',
    starStaff: '#fff0b0',
    iceFireTome: '#9bdcff',
    energyTowerBox: '#8dffbc',
    symbioticVulture: '#d8c4a0',
    bloodGlory: '#f8a872',
    scavengerCrown: '#ffcf6b',
    spiderTowerBox: '#b7a4ff',
    frostCannon: '#9fe8ff',
    outlawShotgun: '#ffb36b',
    mudRoller: '#b98555',
    baseballBat: '#ffd27a',
    fleshPillar: '#ff7b8a',
    undertaker: '#b79bd6',
    chimera: '#c7a6ff',
    corruptedMushroom: '#b7e986',
    oscillationSafe: '#ffd27a',
    waterShuriken: '#8fe8ff',
    shardPlate: '#f4ead8',
    aromaTornado: '#d8e88a',
    doubleDrama: '#d9b8ff',
    psychicBow: '#b9a6ff',
    stickyBallBook: '#ff9ecf',
    starCoreArmor: '#ffeb66',
    missingNo: '#9bff6b'
  };

  function markup(id, variant) {
    return `<canvas class="weapon-icon weapon-icon-${variant || 'inline'}" data-weapon-icon="${id}" width="64" height="64" aria-hidden="true"></canvas>`;
  }

  function hydrate(root) {
    (root || document).querySelectorAll('canvas[data-weapon-icon]').forEach((canvas) => {
      draw(canvas, canvas.dataset.weaponIcon);
    });
  }

  function draw(canvas, id) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const accent = ACCENTS[id] || '#7bd5ff';
    canvas.width = 64;
    canvas.height = 64;
    ctx.clearRect(0, 0, 64, 64);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const line = (x1, y1, x2, y2, color = accent, width = 3.2) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const poly = (points, color = accent, fill = false, width = 3.2) => {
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
    const circle = (x, y, r, color = accent, fill = false, width = 3.2) => {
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
    const arc = (x, y, r, start, end, color = accent, width = 3.2) => {
      ctx.beginPath();
      ctx.arc(x, y, r, start, end);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const ellipse = (x, y, rx, ry, rotation, color = accent, fill = false, width = 3.2) => {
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
    const dot = (x, y, r = 2.1, color = accent) => {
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
      ctx.lineWidth = 1.8;
      ctx.stroke();
    };

    const bg = ctx.createRadialGradient(32, 25, 2, 32, 34, 32);
    bg.addColorStop(0, '#172741');
    bg.addColorStop(1, '#070d19');
    circle(32, 32, 29.5, bg, true, 0);
    ctx.globalAlpha = 0.48;
    circle(32, 32, 29, accent, false, 1.7);
    ctx.globalAlpha = 0.14;
    circle(32, 32, 24.5, accent, false, 1);
    ctx.globalAlpha = 1;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 6;

    switch (id) {
      case 'arcane':
        circle(32, 32, 10, accent, true, 2.4);
        circle(32, 32, 5, '#f4fdff', true, 0);
        ellipse(32, 32, 21, 8, -0.45, accent, false, 2.1);
        dot(49, 19, 1.8, '#f4fdff');
        dot(15, 45, 1.5);
        break;
      case 'poisonBow':
        arc(22, 32, 17, -Math.PI / 2, Math.PI / 2, accent, 3.1);
        line(22, 15, 22, 49, '#d9ffc7', 1.4);
        line(22, 32, 44, 32, accent, 2.5);
        poly([[39, 28], [46, 32], [39, 36]], accent, true, 1.5);
        dot(17, 45, 2.2, '#b4ff7a');
        dot(21, 50, 1.4, '#8fd36a');
        break;
      case 'rabbit':
        ellipse(26, 21, 4.5, 10, -0.18, accent, false, 2.8);
        ellipse(38, 21, 4.5, 10, 0.18, accent, false, 2.8);
        circle(32, 38, 10, accent, false, 2.8);
        dot(28, 37, 1.5, '#ffffff');
        dot(36, 37, 1.5, '#ffffff');
        line(30, 44, 34, 44, '#ffd1dc', 1.6);
        break;
      case 'springTrap':
        poly([[13, 13], [51, 13], [51, 23], [13, 23]], '#c58b3b', true, 2.2);
        line(17, 17, 47, 17, '#ffdf8a', 1.2);
        line(20, 20, 42, 20, '#ffdf8a', 1.2);
        dot(18, 16, 1.2, '#fff6c9');
        dot(46, 16, 1.2, '#fff6c9');
        line(23, 23, 23, 51, accent, 1.8);
        line(41, 23, 41, 51, accent, 1.8);
        ellipse(32, 28, 10, 3.2, 0, accent, false, 2.1);
        ellipse(32, 35, 10, 3.2, 0, accent, false, 2.1);
        ellipse(32, 42, 10, 3.2, 0, accent, false, 2.1);
        line(17, 52, 47, 52, accent, 2.4);
        line(20, 52, 16, 56, accent, 2);
        line(44, 52, 48, 56, accent, 2);
        break;
      case 'piranha':
        poly([[14, 32], [22, 23], [38, 23], [46, 32], [38, 41], [22, 41]], accent, false, 2.5);
        poly([[46, 32], [55, 24], [52, 32], [55, 40]], accent, true, 1.8);
        dot(25, 30, 1.4, '#ffffff');
        poly([[22, 36], [26, 41], [30, 36], [34, 41], [38, 36]], accent, false, 1.6);
        break;
      case 'immortalSword':
        poly([[32, 9], [37, 29], [32, 47], [27, 29]], '#eef8ff', true, 2.2);
        line(24, 28, 40, 28, '#b9ecff', 2.4);
        line(32, 47, 32, 54, accent, 2.8);
        circle(32, 56, 2, accent, true, 1);
        dot(32, 19, 1.2, '#ffffff');
        break;
      case 'musicBomb':
        circle(29, 37, 11, accent, true, 2.4);
        line(31, 26, 36, 19, accent, 2.5);
        dot(38, 17, 2, '#ffffff');
        line(45, 20, 45, 33, '#ffffff', 2);
        circle(42, 34, 2.5, '#ffffff', true, 1);
        line(45, 20, 52, 22, '#ffffff', 1.8);
        break;
      case 'thermalGun':
        poly([[9, 34], [17, 30], [23, 32], [18, 39]], '#9a5a32', true, 1.3);
        poly([[18, 30], [38, 26], [45, 29], [45, 36], [38, 39], [30, 43], [22, 40]], accent, false, 2.2);
        line(45, 32, 54, 31, accent, 2.6);
        circle(56, 31, 3.2, '#ffd08a', false, 1.5);
        line(26, 26, 26, 20, accent, 1.6);
        line(31, 26, 31, 18, accent, 1.6);
        line(36, 26, 36, 20, accent, 1.6);
        line(30, 42, 26, 51, accent, 2.3);
        line(36, 40, 40, 50, accent, 2.3);
        arc(33, 42, 4, 0, Math.PI, accent, 1.4);
        line(47, 35, 54, 34, '#ffe0a3', 1.2);
        break;
      case 'spikeMine':
        circle(32, 33, 10, accent, false, 2.6);
        dot(32, 33, 3);
        for (let i = 0; i < 8; i += 1) {
          const angle = (i / 8) * Math.PI * 2;
          line(
            32 + Math.cos(angle) * 12,
            33 + Math.sin(angle) * 12,
            32 + Math.cos(angle) * 19,
            33 + Math.sin(angle) * 19,
            accent,
            2.4
          );
        }
        break;
      case 'gravityBook':
        poly([[15, 24], [32, 17], [49, 24], [49, 47], [32, 54], [15, 47]], accent, false, 2.4);
        line(32, 17, 32, 54, accent, 1.8);
        ellipse(32, 36, 17, 6, -0.2, accent, false, 2);
        dot(32, 36, 2.2);
        break;
      case 'experienceScroll':
        poly([[19, 20], [45, 20], [45, 47], [19, 47]], accent, false, 2.2);
        line(19, 20, 15, 24, accent, 2);
        line(45, 20, 49, 24, accent, 2);
        line(19, 47, 15, 43, accent, 2);
        line(45, 47, 49, 43, accent, 2);
        star(32, 33, 9, 4, 5, accent, true);
        line(23, 27, 29, 27, '#8fffc4', 1.4);
        line(23, 39, 27, 39, '#8fffc4', 1.4);
        break;
      case 'lightningRod':
        line(32, 11, 32, 54, accent, 2.6);
        poly([[35, 18], [23, 34], [31, 34], [27, 49], [42, 29], [33, 29]], accent, true, 1.8);
        line(18, 54, 46, 54, accent, 2.4);
        break;
      case 'iceBurst':
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2;
          const x1 = 32 + Math.cos(angle) * 5;
          const y1 = 32 + Math.sin(angle) * 5;
          const x2 = 32 + Math.cos(angle) * 18;
          const y2 = 32 + Math.sin(angle) * 18;
          line(x1, y1, x2, y2, accent, 2.5);
          line(x2, y2, 32 + Math.cos(angle + 0.6) * 13, 32 + Math.sin(angle + 0.6) * 13, accent, 1.7);
        }
        circle(32, 32, 3.2, '#ffffff', true, 0);
        break;
      case 'bareHand':
        poly([[6, 16], [12, 14], [42, 44], [37, 48]], '#f4fbff', true, 1.4);
        line(10, 20, 37, 45, '#a9d8ff', 1);
        circle(35, 35, 4, 'rgba(255, 255, 255, 0.14)', true, 0);
        poly([[28, 24], [40, 24], [48, 29], [50, 40], [44, 48], [34, 48], [28, 40], [26, 31]], accent, false, 2.2);
        line(31, 30, 39, 28, accent, 2.4);
        line(34, 33, 46, 33, accent, 1.8);
        line(33, 37, 46, 37, accent, 1.8);
        line(32, 41, 45, 41, accent, 1.8);
        break;
      case 'flameCart':
        poly([[13, 27], [4, 23], [9, 30], [3, 33], [13, 36]], '#ffb36b', true, 1.2);
        poly([[14, 39], [7, 42], [12, 35]], '#ff7b45', true, 1.2);
        poly([[14, 21], [48, 21], [52, 26], [52, 38], [48, 43], [14, 43]], accent, false, 2.2);
        line(18, 26, 44, 26, '#ffd08a', 1.2);
        line(18, 38, 44, 38, '#ffd08a', 1.2);
        ellipse(20, 20, 5, 2.5, 0, '#2b0c08', true, 1.2);
        ellipse(42, 20, 5, 2.5, 0, '#2b0c08', true, 1.2);
        ellipse(20, 44, 5, 2.5, 0, '#2b0c08', true, 1.2);
        ellipse(42, 44, 5, 2.5, 0, '#2b0c08', true, 1.2);
        poly([[31, 28], [39, 28], [39, 36], [31, 36]], '#7a1e10', true, 1.2);
        line(47, 27, 51, 31, '#ffd08a', 1.2);
        line(47, 37, 51, 33, '#ffd08a', 1.2);
        break;
      case 'shadowSpear':
        line(37, 55, 37, 24, 'rgba(180, 140, 255, 0.24)', 5);
        line(32, 56, 32, 22, accent, 3);
        poly([[32, 7], [41, 21], [32, 31], [23, 21]], '#d6c4ff', true, 1.7);
        line(32, 31, 24, 38, accent, 1.6);
        line(32, 31, 40, 38, accent, 1.6);
        line(27, 46, 37, 44, accent, 1.5);
        line(27, 50, 37, 48, accent, 1.5);
        arc(45, 39, 13, Math.PI * 0.55, Math.PI * 1.25, 'rgba(180, 140, 255, 0.5)', 1.5);
        break;
      case 'banana':
        ctx.beginPath();
        ctx.moveTo(18, 19);
        ctx.bezierCurveTo(14, 31, 19, 44, 33, 51);
        ctx.bezierCurveTo(43, 55, 51, 50, 53, 43);
        ctx.bezierCurveTo(45, 47, 36, 44, 29, 35);
        ctx.bezierCurveTo(24, 28, 25, 21, 18, 19);
        ctx.closePath();
        ctx.fillStyle = '#ffe36b';
        ctx.fill();
        ctx.strokeStyle = '#fff0a8';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        line(18, 19, 15, 14, '#8a6b2e', 2.2);
        line(15, 14, 19, 11, '#8a6b2e', 1.8);
        dot(53, 43, 1.5, '#8a6b2e');
        ctx.beginPath();
        ctx.moveTo(22, 26);
        ctx.bezierCurveTo(24, 37, 34, 46, 47, 45);
        ctx.strokeStyle = '#c9a22e';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(20, 22);
        ctx.bezierCurveTo(19, 31, 25, 41, 34, 47);
        ctx.strokeStyle = '#fff6b0';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        break;
      case 'fruitStaff':
        line(25, 54, 25, 20, accent, 3);
        circle(25, 15, 7, '#ff9ec7', true, 2);
        line(25, 8, 29, 4, '#9be27a', 2);
        circle(31, 7, 3, '#9be27a', true, 1);
        circle(42, 36, 7, '#ffcf6b', true, 2);
        line(42, 29, 44, 24, '#c7e36b', 1.8);
        break;
      case 'focusGauntlet':
        poly([[19, 42], [45, 42], [48, 52], [16, 52]], accent, false, 2.2);
        ctx.beginPath();
        ctx.moveTo(20, 30);
        ctx.quadraticCurveTo(22, 21, 28, 22);
        ctx.quadraticCurveTo(31, 15, 36, 21);
        ctx.quadraticCurveTo(41, 16, 44, 23);
        ctx.lineTo(47, 31);
        ctx.lineTo(44, 42);
        ctx.quadraticCurveTo(32, 47, 20, 41);
        ctx.closePath();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        line(27, 22, 27, 41, accent, 1.5);
        line(33, 20, 33, 43, accent, 1.5);
        line(39, 22, 39, 42, accent, 1.5);
        line(44, 26, 44, 41, accent, 1.5);
        poly([[20, 33], [13, 36], [14, 43], [20, 42]], accent, false, 1.8);
        circle(33, 33, 4.5, '#fff0c8', false, 1.2);
        line(33, 28.5, 33, 37.5, '#fff0c8', 1);
        line(28.5, 33, 37.5, 33, '#fff0c8', 1);
        break;
      case 'iceWhisper':
        poly([[12, 23], [31, 16], [31, 44], [12, 49]], accent, false, 2.1);
        poly([[31, 16], [52, 23], [52, 49], [31, 44]], accent, false, 2.1);
        line(31, 16, 31, 44, accent, 1.4);
        line(17, 28, 26, 32, '#d8f8ff', 1.1);
        line(17, 34, 26, 38, '#d8f8ff', 1.1);
        line(36, 32, 46, 28, '#d8f8ff', 1.1);
        line(36, 38, 46, 34, '#d8f8ff', 1.1);
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2;
          line(
            21 + Math.cos(angle) * 2,
            33 + Math.sin(angle) * 2,
            21 + Math.cos(angle) * 6,
            33 + Math.sin(angle) * 6,
            '#d8f8ff',
            1.2
          );
        }
        poly([[41, 29], [45, 34], [41, 39], [37, 34]], '#d8f8ff', true, 1.1);
        break;
      case 'evilEntangle':
        ctx.beginPath();
        for (let i = 0; i < 38; i += 1) {
          const angle = i * 0.34;
          const radius = 3 + i * 0.43;
          const x = 32 + Math.cos(angle) * radius;
          const y = 33 + Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.3;
        ctx.stroke();
        for (let i = 0; i < 5; i += 1) {
          const angle = i * 1.25;
          const radius = 8 + i * 3.3;
          const x = 32 + Math.cos(angle) * radius;
          const y = 33 + Math.sin(angle) * radius;
          line(x, y, x + Math.cos(angle + 1.2) * 5, y + Math.sin(angle + 1.2) * 5, accent, 1.6);
        }
        break;
      case 'iceStandoff':
        poly([[32, 11], [50, 20], [46, 42], [32, 54], [18, 42], [14, 20]], accent, false, 2.4);
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2;
          line(32 + Math.cos(angle) * 3, 32 + Math.sin(angle) * 3, 32 + Math.cos(angle) * 11, 32 + Math.sin(angle) * 11, '#d8f8ff', 1.8);
        }
        break;
      case 'colorCandy':
        ellipse(32, 32, 9, 14, 0, accent, true, 2);
        poly([[23, 31], [11, 24], [15, 41]], '#ff9ec7', true, 1.6);
        poly([[41, 31], [53, 24], [49, 41]], '#ff9ec7', true, 1.6);
        line(28, 20, 36, 44, '#ffffff', 1.4);
        line(34, 20, 28, 44, '#ffffff', 1.4);
        break;
      case 'deathKnife':
        ctx.beginPath();
        ctx.ellipse(32, 31, 10, 20, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(142, 92, 255, 0.14)';
        ctx.fill();
        poly([[32, 8], [36, 17], [35, 34], [29, 34], [28, 17]], '#eff6ff', true, 1.5);
        line(32, 12, 32, 32, '#ffffff', 1.1);
        line(24, 34, 40, 34, '#b79bff', 3);
        dot(24, 34, 1.3, '#d1c4ff');
        dot(40, 34, 1.3, '#d1c4ff');
        line(32, 34, 32, 44, '#7c5cba', 3);
        line(29.5, 37, 34.5, 38, '#5e428a', 1);
        line(29.5, 41, 34.5, 42, '#5e428a', 1);
        circle(32, 46, 3, '#5e428a', true, 1.3);
        break;
      case 'forestBoots':
        poly([[22, 15], [34, 15], [34, 34], [47, 40], [47, 50], [22, 50]], accent, false, 2.4);
        line(22, 50, 47, 50, accent, 2);
        ctx.beginPath();
        ctx.ellipse(42, 24, 5, 9, -0.7, 0, Math.PI * 2);
        ctx.strokeStyle = '#b7ff9a';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        line(42, 24, 47, 18, '#b7ff9a', 1.5);
        break;
      case 'bloodKnife':
        poly([[22, 30], [46, 26], [54, 32], [44, 38], [24, 36]], '#ffd6d6', true, 1.7);
        line(26, 33, 45, 32, '#ff6b6b', 1.5);
        line(22, 33, 10, 34, accent, 3);
        circle(8.5, 34, 3.4, '#ff6b6b', false, 1.8);
        line(22, 28, 22, 40, accent, 2);
        circle(40, 44, 4, '#ff6b6b', true, 1.2);
        line(40, 39, 40, 41, '#ffd6d6', 1.2);
        line(13, 23, 19, 26, '#ffb0b0', 1.2);
        line(11, 44, 18, 40, '#ffb0b0', 1.2);
        break;
      case 'cheatCode':
        line(23, 20, 12, 32, accent, 2.8);
        line(12, 32, 23, 44, accent, 2.8);
        line(41, 20, 52, 32, accent, 2.8);
        line(52, 32, 41, 44, accent, 2.8);
        line(38, 15, 26, 49, '#54d8ff', 2.2);
        break;
      case 'poisonSacBook':
        poly([[16, 14], [48, 14], [52, 20], [52, 50], [16, 50]], accent, false, 2.2);
        line(20, 14, 20, 50, accent, 2);
        line(48, 18, 48, 48, '#eaffd0', 1.2);
        line(44, 48, 48, 48, '#eaffd0', 1.2);
        ellipse(36, 32, 10, 12, 0, '#b4ff7a', true, 1.7);
        line(36, 20, 36, 16, '#8fd36a', 2);
        dot(31, 27, 2);
        dot(41, 33, 1.5);
        dot(34, 40, 1.5);
        line(38, 42, 39, 47, '#8fd36a', 1.3);
        break;
      case 'iceSpikeGun':
        poly([[13, 30], [37, 30], [43, 35], [37, 40], [13, 40]], accent, false, 2.3);
        line(43, 35, 51, 35, accent, 2.8);
        poly([[24, 27], [29, 13], [34, 27]], '#d8f8ff', true, 1.5);
        line(18, 40, 18, 49, accent, 2.2);
        dot(46, 44, 1.5, '#d8f8ff');
        break;
      case 'deathDice':
        poly([[17, 18], [47, 18], [47, 48], [17, 48]], accent, false, 2.4);
        dot(25, 26, 2.2, '#ffffff');
        dot(39, 26, 2.2, '#ffffff');
        dot(32, 33, 2.2, '#ffffff');
        dot(25, 40, 2.2, '#ffffff');
        dot(39, 40, 2.2, '#ffffff');
        break;
      case 'launcherBox':
        poly([[14, 31], [38, 31], [38, 50], [14, 50]], accent, false, 2.3);
        line(20, 31, 20, 20, accent, 2);
        poly([[20, 16], [31, 16], [35, 22], [31, 28], [20, 28]], '#c8f0ff', true, 1.5);
        poly([[31, 18], [38, 21], [31, 24]], '#54d8ff', true, 1.2);
        dot(24, 44, 2, '#c8f0ff');
        break;
      case 'necroBook':
        poly([[14, 20], [46, 20], [46, 50], [14, 50]], accent, false, 2.3);
        line(30, 20, 30, 50, accent, 1.6);
        circle(38, 34, 7, '#c7a6ff', false, 1.8);
        dot(35, 32, 1.5, '#ffffff');
        dot(41, 32, 1.5, '#ffffff');
        line(35, 38, 41, 38, '#c7a6ff', 1.5);
        break;
      case 'durianBox':
        circle(32, 34, 12, accent, false, 2.4);
        for (let i = 0; i < 12; i += 1) {
          const angle = (i / 12) * Math.PI * 2;
          line(
            32 + Math.cos(angle) * 12,
            34 + Math.sin(angle) * 12,
            32 + Math.cos(angle) * 19,
            34 + Math.sin(angle) * 19,
            accent,
            2
          );
        }
        line(26, 31, 38, 37, '#e6ff8f', 1.3);
        line(38, 31, 26, 37, '#e6ff8f', 1.3);
        break;
      case 'stickyGrenade':
        circle(31, 36, 11, accent, false, 2.5);
        line(31, 25, 31, 19, accent, 2.4);
        line(27, 22, 38, 18, accent, 2.2);
        dot(39, 18, 2);
        line(23, 47, 21, 54, accent, 2);
        line(31, 47, 31, 55, accent, 2);
        line(39, 47, 42, 53, accent, 2);
        break;
      case 'colorBalloon':
        ellipse(32, 27, 11, 13, 0, accent, false, 2.5);
        poly([[28, 40], [32, 45], [36, 40]], accent, true, 1.4);
        line(32, 45, 34, 54, accent, 1.6);
        dot(47, 18, 1.8, '#ffcf6b');
        dot(17, 18, 1.4, '#8fffc4');
        dot(48, 35, 1.5, '#7bd5ff');
        break;
      case 'balloonPump':
        poly([[20, 23], [32, 23], [32, 52], [20, 52]], accent, false, 2.3);
        line(26, 23, 26, 15, accent, 2.2);
        line(19, 15, 33, 15, accent, 2.4);
        circle(43, 28, 8, '#ffd1dc', false, 2);
        line(43, 36, 40, 42, '#ffd1dc', 1.6);
        line(32, 38, 35, 38, '#ffd1dc', 1.4);
        break;
      case 'starStaff':
        line(32, 55, 32, 32, accent, 2.8);
        star(32, 22, 13, 6, 5, '#fff0b0', true);
        line(28, 32, 36, 32, '#fff0b0', 1.6);
        dot(32, 55, 2, '#fff0b0');
        break;
      case 'iceFireTome':
        poly([[13, 16], [50, 16], [50, 50], [13, 50]], '#8fdcff', false, 2.3);
        line(31.5, 16, 31.5, 50, '#f2f8ff', 1.6);
        line(13, 23, 50, 23, '#c6ecff', 1.2);
        for (let i = 0; i < 3; i += 1) {
          const angle = i * Math.PI / 3;
          line(21 - Math.cos(angle) * 5, 36 - Math.sin(angle) * 5, 21 + Math.cos(angle) * 5, 36 + Math.sin(angle) * 5, '#8fdcff', 1.2);
        }
        dot(21, 36, 1.4, '#e5f8ff');
        poly([[41, 29], [45, 35], [40, 43], [36, 36]], '#ffba72', true, 1.2);
        dot(40, 38, 1.4, '#ffe2ad');
        break;
      case 'energyTowerBox':
        poly([[21, 50], [27, 22], [37, 22], [43, 50]], accent, false, 2.3);
        line(32, 22, 32, 12, accent, 2);
        circle(32, 10, 2.2, accent, true, 0);
        arc(32, 35, 17, -0.45, 0.45, '#8dffbc', 2);
        arc(32, 35, 22, -0.4, 0.4, '#8dffbc', 1.6);
        line(27, 34, 37, 34, '#8dffbc', 1.5);
        break;
      case 'symbioticVulture':
        ellipse(30, 33, 11, 13, -0.15, accent, false, 2.2);
        ctx.beginPath();
        ctx.moveTo(38, 28);
        ctx.quadraticCurveTo(48, 27, 52, 34);
        ctx.quadraticCurveTo(48, 39, 40, 38);
        ctx.closePath();
        ctx.fillStyle = '#ffcf6b';
        ctx.fill();
        ctx.strokeStyle = '#ffe0a3';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        line(50, 34, 45, 37, '#b9773e', 1.3);
        dot(34, 30, 1.9, '#ffffff');
        dot(34, 30, 1, '#3a2714');
        poly([[20, 43], [26, 38], [32, 40], [38, 38], [43, 43], [39, 52], [25, 53], [19, 48]], '#8a6b48', true, 1.4);
        line(25, 44, 30, 48, '#d8c4a0', 1.2);
        line(35, 43, 38, 48, '#d8c4a0', 1.2);
        break;
      case 'bloodGlory':
        circle(32, 32, 7, accent, true, 2);
        for (let i = 0; i < 8; i += 1) {
          const angle = (i / 8) * Math.PI * 2;
          line(
            32 + Math.cos(angle) * 11,
            32 + Math.sin(angle) * 11,
            32 + Math.cos(angle) * (i % 2 === 0 ? 20 : 16),
            32 + Math.sin(angle) * (i % 2 === 0 ? 20 : 16),
            accent,
            2
          );
        }
        circle(32, 48, 5, '#ff6b6b', true, 1.2);
        line(32, 43, 32, 45, '#ffd6d6', 1.2);
        break;
      case 'scavengerCrown':
        poly([[14, 42], [20, 20], [28, 32], [34, 15], [40, 32], [48, 20], [54, 42]], accent, false, 2.4);
        line(16, 46, 52, 46, accent, 2);
        circle(42, 48, 5, '#ffcf6b', false, 1.7);
        line(42, 43, 42, 53, '#ffcf6b', 1.2);
        break;
      case 'spiderTowerBox':
        line(27, 29, 17, 20, '#c7b7ff', 1.8);
        line(17, 20, 13, 13, '#c7b7ff', 1.8);
        line(25, 33, 13, 30, '#c7b7ff', 1.8);
        line(13, 30, 9, 24, '#c7b7ff', 1.8);
        line(26, 38, 14, 44, '#c7b7ff', 1.8);
        line(14, 44, 9, 52, '#c7b7ff', 1.8);
        line(28, 41, 21, 50, '#c7b7ff', 1.8);
        line(21, 50, 19, 57, '#c7b7ff', 1.8);
        line(37, 29, 47, 20, '#c7b7ff', 1.8);
        line(47, 20, 51, 13, '#c7b7ff', 1.8);
        line(39, 33, 51, 30, '#c7b7ff', 1.8);
        line(51, 30, 55, 24, '#c7b7ff', 1.8);
        line(38, 38, 50, 44, '#c7b7ff', 1.8);
        line(50, 44, 55, 52, '#c7b7ff', 1.8);
        line(36, 41, 43, 50, '#c7b7ff', 1.8);
        line(43, 50, 45, 57, '#c7b7ff', 1.8);
        ellipse(32, 35, 8, 11, 0, accent, true, 1.8);
        circle(32, 45, 5, accent, true, 1.6);
        dot(30, 44, 1.1, '#ffffff');
        dot(34, 44, 1.1, '#ffffff');
        line(32, 31, 32, 39, '#8f7bb8', 1.1);
        break;
      case 'frostCannon':
        poly([[13, 29], [36, 26], [41, 29], [41, 37], [36, 40], [13, 37]], accent, false, 2.3);
        line(22, 27.5, 22, 38.5, accent, 1.8);
        line(31, 26.5, 31, 39.5, accent, 1.8);
        circle(46, 33, 6.5, accent, false, 2.4);
        circle(46, 33, 2.4, '#d8f8ff', true, 0);
        line(24, 40, 24, 48, accent, 2.1);
        line(34, 40, 34, 48, accent, 2.1);
        circle(23, 50, 4.5, accent, false, 2.1);
        circle(34, 50, 4.5, accent, false, 2.1);
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2;
          line(
            48 + Math.cos(angle) * 2,
            18 + Math.sin(angle) * 2,
            48 + Math.cos(angle) * 6,
            18 + Math.sin(angle) * 6,
            '#d8f8ff',
            1.1
          );
        }
        break;
      case 'outlawShotgun':
        poly([[9, 38], [20, 31], [26, 34], [24, 42], [13, 51]], '#a86a3d', true, 1.5);
        poly([[24, 31], [36, 29], [40, 33], [38, 42], [28, 43], [24, 38]], accent, false, 2.1);
        poly([[36, 29], [55, 27], [55, 32], [37, 34]], '#dce8f0', true, 1.2);
        poly([[36, 34], [55, 32], [55, 37], [37, 40]], '#b9c8d8', true, 1.2);
        circle(55, 29.5, 1.6, '#2a1a14', true, 0);
        circle(55, 34.5, 1.6, '#2a1a14', true, 0);
        arc(31, 43, 4, 0, Math.PI, accent, 1.4);
        line(30, 41, 30, 45, accent, 1.5);
        poly([[17, 50], [23, 48], [25, 54], [19, 56]], '#ffd08a', true, 1.2);
        line(19, 51, 22, 50, '#ffb36b', 0.8);
        break;
      case 'mudRoller':
        line(8, 23, 23, 28, '#6f4a2d', 3);
        line(7, 35, 22, 37, '#6f4a2d', 2.4);
        circle(38, 34, 15, accent, true, 0);
        circle(38, 34, 15, '#e0af78', false, 2);
        circle(30, 28, 4.5, '#c28b57', true, 0);
        dot(44, 39, 2, '#4f321d');
        dot(35, 40, 1.5, '#4f321d');
        circle(18, 48, 4.5, '#9a653d', true, 0);
        circle(52, 18, 3.5, '#9a653d', true, 0);
        line(12, 16, 18, 20, accent, 2);
        line(46, 49, 52, 53, accent, 2);
        break;
      case 'baseballBat':
        poly([[12, 53], [16, 57], [50, 25], [46, 21]], '#b9783d', true, 1.5);
        poly([[46, 21], [50, 25], [57, 18], [53, 14]], '#e4b977', true, 1.5);
        line(14, 51, 18, 55, '#5e351b', 1.8);
        line(49, 23, 55, 17, '#fff0c0', 1.2);
        circle(44, 47, 8, '#fff4dc', true, 0);
        circle(44, 47, 8, '#c9a26a', false, 1.5);
        arc(40, 43, 5, 0.2, 1.2, '#b98b55', 1.1);
        arc(48, 51, 5, Math.PI + 0.2, Math.PI + 1.2, '#b98b55', 1.1);
        line(30, 53, 35, 55, '#ffd27a', 1.5);
        line(28, 58, 34, 59, '#ffd27a', 1.2);
        break;
      case 'fleshPillar':
        poly([[20, 22], [44, 22], [46, 50], [18, 50]], accent, false, 2.2);
        poly([[16, 18], [48, 18], [44, 25], [20, 25]], accent, false, 2.2);
        line(23, 30, 41, 30, '#ffb0b0', 1.4);
        line(23, 37, 41, 37, '#ffb0b0', 1.4);
        line(23, 44, 41, 44, '#ffb0b0', 1.4);
        line(31, 24, 29, 50, '#ff8f8f', 1.3);
        ellipse(32, 18, 15, 5, 0, accent, false, 2.3);
        ellipse(32, 18, 8, 2.5, 0, '#2a0b0b', true, 1);
        poly([[18, 14], [22, 15], [20, 20]], '#ffe0d0', true, 1);
        poly([[28, 11], [32, 12], [30, 17]], '#ffe0d0', true, 1);
        poly([[40, 11], [44, 12], [42, 17]], '#ffe0d0', true, 1);
        line(25, 50, 24, 56, accent, 2);
        line(35, 50, 37, 55, accent, 2);
        break;
      case 'undertaker':
        line(32, 54, 32, 24, accent, 3);
        line(25, 11, 39, 11, accent, 2.8);
        line(32, 11, 32, 18, accent, 2.4);
        poly([[23, 37], [41, 37], [38, 51], [32, 57], [26, 51]], '#d8c8ff', true, 1.8);
        line(32, 39, 32, 51, '#8f7bb8', 1.1);
        dot(45, 23, 1.4, '#d8c8ff');
        dot(19, 30, 1.2, '#d8c8ff');
        break;
      case 'chimera':
        ctx.beginPath();
        ctx.arc(46, 43, 9, -0.4, 1.8);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();
        poly([[22, 34], [11, 27], [15, 35], [10, 42], [22, 41]], '#c7a6ff', false, 1.4);
        poly([[25, 26], [21, 15], [31, 22]], accent, false, 1.8);
        poly([[37, 24], [46, 16], [46, 28]], accent, false, 1.8);
        ctx.beginPath();
        ctx.moveTo(21, 43);
        ctx.quadraticCurveTo(17, 28, 28, 25);
        ctx.quadraticCurveTo(32, 19, 38, 25);
        ctx.quadraticCurveTo(48, 29, 44, 43);
        ctx.quadraticCurveTo(41, 51, 32, 52);
        ctx.quadraticCurveTo(24, 50, 21, 43);
        ctx.closePath();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        dot(28, 34, 1.8, '#ffffff');
        dot(37, 34, 1.8, '#ffffff');
        line(31, 39, 33, 39, accent, 1.3);
        poly([[32, 42], [35, 45], [32, 48], [29, 45]], '#e8dcff', true, 1);
        line(27, 51, 27, 55, accent, 1.5);
        line(37, 51, 37, 55, accent, 1.5);
        break;
      case 'corruptedMushroom':
        arc(32, 32, 15, Math.PI, Math.PI * 2, accent, 3);
        line(20, 32, 44, 32, accent, 2.5);
        line(28, 32, 27, 48, accent, 2.4);
        line(36, 32, 37, 48, accent, 2.4);
        dot(26, 27, 2);
        dot(36, 24, 1.5);
        dot(40, 30, 1.7);
        dot(22, 42, 1.4, '#b7e986');
        dot(42, 44, 1.2, '#b7e986');
        break;
      case 'oscillationSafe':
        poly([[16, 18], [48, 18], [48, 50], [16, 50]], accent, false, 2.3);
        circle(30, 34, 8, accent, false, 2);
        line(30, 26, 30, 42, '#ffd27a', 1.3);
        line(22, 34, 38, 34, '#ffd27a', 1.3);
        arc(44, 35, 7, -0.8, 0.8, '#ffd27a', 1.5);
        break;
      case 'waterShuriken':
        star(32, 32, 19, 6, 4, accent, false);
        circle(32, 32, 4, '#d8f8ff', true, 1.2);
        poly([[46, 42], [49, 48], [46, 54], [43, 48]], '#8fe8ff', true, 1);
        break;
      case 'shardPlate':
        circle(31, 32, 14, accent, false, 2.3);
        line(20, 32, 42, 32, '#c8b6a8', 1.2);
        line(31, 18, 31, 46, '#c8b6a8', 1);
        poly([[44, 16], [51, 20], [47, 28]], '#f4ead8', true, 1.2);
        poly([[45, 44], [52, 41], [50, 51]], '#f4ead8', true, 1.2);
        poly([[13, 21], [18, 16], [20, 25]], '#f4ead8', true, 1.2);
        break;
      case 'doubleDrama':
        poly([[32, 11], [49, 19], [54, 35], [44, 51], [32, 46], [20, 51], [10, 35], [15, 19]], accent, false, 2.4);
        line(32, 11, 32, 47, '#fff1dc', 1.7);
        dot(23, 30, 3.2, '#ffe9b8');
        line(40, 26, 46, 32, '#ff9ab8', 2.3);
        line(46, 26, 40, 32, '#ff9ab8', 2.3);
        line(20, 40, 27, 43, '#d9b8ff', 1.7);
        line(37, 43, 45, 40, '#ff9ab8', 1.7);
        line(32, 47, 32, 54, '#d9b8ff', 1.3);
        dot(32, 55, 1.6, '#f4e7ff');
        break;
      case 'aromaTornado':
        ctx.beginPath();
        for (let i = 0; i < 55; i += 1) {
          const angle = i * 0.34;
          const radius = 2 + i * 0.31;
          const x = 32 + Math.cos(angle) * radius;
          const y = 33 + Math.sin(angle) * radius * 0.72;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        dot(46, 18, 1.8, '#f4f0a8');
        dot(17, 43, 1.5, '#f4f0a8');
        line(43, 45, 49, 51, '#f4f0a8', 1.4);
        break;
      case 'psychicBow':
        ctx.save();
        ctx.translate(32, 32);
        ctx.rotate(-Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.quadraticCurveTo(30, -8, 30, 0);
        ctx.quadraticCurveTo(30, 8, 0, 22);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(-10, 0);
        ctx.lineTo(0, 22);
        ctx.strokeStyle = '#e8ddff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        line(-12, 0, 27, 0, '#dff7ff', 2.2);
        poly([[27, 0], [20, -4.5], [20, 4.5]], '#dff7ff', true, 1.2);
        line(-12, 0, -18, -5, '#b9a6ff', 1.5);
        line(-12, 0, -18, 5, '#b9a6ff', 1.5);
        dot(-10, 0, 2.2, '#f4edff');
        ctx.restore();
        break;
      case 'stickyBallBook':
        poly([[15,18], [31,15], [31,51], [15,48]], accent, false, 2.4);
        poly([[31,15], [49,18], [49,48], [31,51]], accent, false, 2.4);
        line(31,16,31,50,'#ffe0ef',1.4);
        circle(38,33,9,'#ff8fc7',true,2);
        dot(35,29,2.2,'#fff0f7');
        dot(41,36,1.5,'#b03f74');
        line(38,42,36,47,'#ffc3de',1.6);
        dot(36,48,1.4,'#ffc3de');
        break;
      case 'starCoreArmor': {
        const points = [];
        for (let i = 0; i < 12; i += 1) {
          const angle = -Math.PI / 2 + (Math.PI * 2 * i) / 12;
          const radius = i % 2 === 0 ? 21 : 9;
          points.push([32 + Math.cos(angle) * radius, 32 + Math.sin(angle) * radius]);
        }
        poly(points, accent, false, 2.5);
        circle(32, 32, 4.5, '#fff3c4', true, 1.2);
        break;
      }
      case 'missingNo':
        poly([[14,15], [50,15], [50,49], [14,49]], accent, false, 2.6);
        ctx.fillStyle = '#ff6b75';
        ctx.fillRect(18, 20, 17, 5);
        ctx.fillStyle = '#6bd5ff';
        ctx.fillRect(35, 20, 11, 5);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(18, 29, 28, 5);
        ctx.fillStyle = '#b79bff';
        ctx.fillRect(18, 38, 13, 5);
        ctx.fillStyle = '#7bffb2';
        ctx.fillRect(31, 38, 15, 5);
        ctx.fillStyle = '#f4f0ff';
        ctx.fillRect(18, 27, 4, 4);
        ctx.fillRect(43, 36, 4, 4);
        break;
      default:
        circle(32, 32, 13, accent, false, 2.5);
        line(32, 19, 32, 45, accent, 2);
        line(19, 32, 45, 32, accent, 2);
        break;
    }
    ctx.restore();
  }

  window.WeaponIcons = { markup, hydrate, draw };
})();
