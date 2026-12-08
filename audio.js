(function () {
  'use strict';

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    window.GameAudio = {
      init() {},
      unlock() {},
      setVolume() {},
      setVolumes() {},
      setMusicVolume() {},
      setSfxVolume() {},
      setScene() {},
      setPaused() {},
      setTheme() {},
      setBossActive() {},
      setEventMusic() {},
      setLowHp() {},
      setBombMusic() {},
      sfx() {},
      explosion() {},
      weaponHit() {},
      weaponActive() {},
      getState() {
        return { supported: false, unlocked: false, scene: 'silent', paused: false, volume: 0, musicVolume: 0, sfxVolume: 0 };
      }
    };
    return;
  }

  const MUSIC_LEVEL = 0.3;
  const SFX_LEVEL = 0.72;
  const MUSIC_LAYER_NAMES = ['pad', 'bass', 'arp', 'lead', 'perc', 'tension'];
  const MUSIC_THEMES = {
    industrial: {
      scale: [0, 2, 3, 5, 7, 8, 10],
      padWave: 'triangle',
      bassWave: 'triangle',
      arpWave: 'square',
      leadWave: 'square',
      detune: 0.004
    },
    none: {
      scale: [0, 2, 3, 5, 7, 9, 10],
      padWave: 'sine',
      bassWave: 'triangle',
      arpWave: 'sine',
      leadWave: 'triangle',
      detune: 0.012
    },
    desert: {
      scale: [0, 1, 4, 5, 7, 8, 10],
      padWave: 'triangle',
      bassWave: 'triangle',
      arpWave: 'triangle',
      leadWave: 'triangle',
      detune: 0.003
    },
    abyss: {
      scale: [0, 1, 3, 5, 6, 8, 10],
      padWave: 'sawtooth',
      bassWave: 'sawtooth',
      arpWave: 'square',
      leadWave: 'square',
      detune: 0.018
    }
  };

  function prepareMusicTrack(track) {
    let startBar = 0;
    for (const section of track.sections) {
      section.startBar = startBar;
      startBar += section.chords.length;
    }
    track.totalBars = startBar;
    return track;
  }

  const MUSIC_TRACKS = {
    menu: prepareMusicTrack({
      bpm: 72,
      stepsPerBar: 8,
      sections: [
        {
          id: 'A',
          chords: [
            [50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 48, 52],
            [50, 53, 57], [53, 57, 60], [46, 50, 53], [48, 52, 55]
          ],
          roots: [38, 34, 36, 33, 38, 41, 34, 36]
        },
        {
          id: 'B',
          chords: [
            [53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53],
            [45, 48, 52], [50, 53, 57], [53, 57, 60], [48, 52, 55]
          ],
          roots: [41, 36, 38, 34, 33, 38, 41, 36]
        },
        {
          id: 'C',
          chords: [
            [46, 50, 53], [48, 52, 55], [50, 53, 57], [53, 57, 60],
            [50, 53, 57], [46, 50, 53], [48, 52, 55], [53, 57, 60]
          ],
          roots: [34, 36, 38, 41, 38, 34, 36, 41]
        },
        {
          id: 'D',
          chords: [
            [48, 52, 55], [46, 50, 53], [50, 53, 57], [45, 48, 52],
            [48, 52, 55], [50, 53, 57], [53, 57, 60], [46, 50, 53]
          ],
          roots: [36, 34, 38, 33, 36, 38, 41, 34]
        }
      ],
      melody: [
        [0, null, 2, null, 4, null, 3, null],
        [2, null, 4, null, 5, null, 4, null],
        [4, null, 3, null, 2, null, 0, null],
        [2, null, 0, null, 3, null, 2, null],
        [5, null, 4, null, 2, null, 0, null],
        [3, null, 2, null, 4, null, 5, null],
        [4, null, 2, null, 0, null, 2, null],
        [3, null, 5, null, 4, null, 2, null]
      ]
    }),
    battle: prepareMusicTrack({
      bpm: 124,
      stepsPerBar: 8,
      sections: [
        {
          id: 'intro',
          chords: [
            [50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 48, 52]
          ],
          roots: [38, 34, 36, 33]
        },
        {
          id: 'A',
          chords: [
            [50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 48, 52],
            [50, 53, 57], [53, 57, 60], [46, 50, 53], [48, 52, 55]
          ],
          roots: [38, 34, 36, 33, 38, 41, 34, 36]
        },
        {
          id: 'B',
          chords: [
            [53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53],
            [45, 48, 52], [50, 53, 57], [53, 57, 60], [48, 52, 55]
          ],
          roots: [41, 36, 38, 34, 33, 38, 41, 36]
        },
        {
          id: 'C',
          chords: [
            [46, 50, 53], [43, 46, 50], [45, 48, 52], [50, 53, 57],
            [48, 52, 55], [46, 50, 53], [43, 46, 50], [45, 48, 52]
          ],
          roots: [34, 31, 33, 38, 36, 34, 31, 33]
        },
        {
          id: 'break',
          chords: [
            [45, 48, 52], [46, 50, 53], [48, 52, 55], [50, 53, 57]
          ],
          roots: [33, 34, 36, 38]
        }
      ],
      melody: [
        [0, null, 2, 4, null, 3, 2, null],
        [4, null, 3, 2, null, 0, 2, null],
        [2, 4, null, 3, 5, null, 4, null],
        [4, null, 2, 0, null, 2, 3, null],
        [5, null, 4, 2, null, 0, 2, null],
        [3, 2, null, 4, 5, null, 4, null],
        [2, null, 0, 2, 4, null, 3, null],
        [5, 4, null, 2, 3, 2, 0, null]
      ]
    }),
    boss: prepareMusicTrack({
      bpm: 132,
      stepsPerBar: 8,
      sections: [
        {
          id: 'bossA',
          chords: [
            [45, 48, 52], [46, 50, 53], [41, 45, 48], [43, 47, 50],
            [45, 48, 52], [46, 50, 53], [48, 52, 55], [45, 48, 52]
          ],
          roots: [33, 34, 29, 31, 33, 34, 36, 33]
        },
        {
          id: 'bossB',
          chords: [
            [43, 47, 50], [45, 48, 52], [41, 45, 48], [46, 50, 53],
            [43, 47, 50], [41, 45, 48], [45, 48, 52], [43, 47, 50]
          ],
          roots: [31, 33, 29, 34, 31, 29, 33, 31]
        }
      ],
      melody: [
        [0, 2, null, 4, 3, null, 2, null],
        [4, null, 3, 5, null, 4, 2, null],
        [2, 4, null, 3, 2, null, 0, null],
        [3, null, 4, 2, 5, null, 3, null],
        [0, null, 3, 4, null, 5, 4, null],
        [5, 4, null, 2, 3, null, 2, null],
        [4, null, 3, 2, 0, null, 2, null],
        [2, 3, 4, null, 5, 4, 2, null]
      ]
    })
  };
  const BOMB_TRACKS = {
    A: {
      bpm: 96,
      steps: 32,
      chords: [
        [50, 54, 57],
        [45, 49, 52],
        [47, 50, 54],
        [43, 47, 50]
      ],
      roots: [38, 33, 35, 31]
    },
    B: {
      bpm: 96,
      steps: 32,
      chords: [
        [50, 54, 57],
        [45, 49, 52],
        [47, 50, 54],
        [43, 47, 50]
      ],
      roots: [38, 33, 35, 31]
    }
  };

  let ctx = null;
  let master = null;
  let musicBus = null;
  let musicCompressor = null;
  let musicOut = null;
  let musicLayers = null;
  let sfxBus = null;
  let bombBus = null;
  let bombTrackA = null;
  let bombTrackB = null;
  let noiseBuffer = null;
  let initialized = false;
  let unlocked = false;
  let musicVolume = 0.7;
  let sfxVolume = 0.7;
  let desiredScene = 'silent';
  let activeScene = null;
  let paused = false;
  let step = 0;
  let nextNoteTime = 0;
  let sceneStartTime = 0;
  let musicTheme = 'industrial';
  let bossActive = false;
  let eventMusic = null;
  let lowHp = false;
  let intensity = 0.4;
  let lastLayerTargets = {};
  let bombStep = 0;
  let bombNextTime = 0;
  let bombPlaying = false;
  let bombTargetA = 0;
  let bombTargetB = 0;
  let bombDuck = 0;
  let scheduler = null;
  let fadeTimer = 0;
  let unlockHandler = null;
  const lastPlayed = Object.create(null);

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function throttle(key, ms) {
    const now = performance.now();
    if (now - (lastPlayed[key] || 0) < ms) return false;
    lastPlayed[key] = now;
    return true;
  }

  function getThemePalette() {
    return MUSIC_THEMES[musicTheme] || MUSIC_THEMES.industrial;
  }

  function degreeToMidi(root, degree, scale) {
    const length = scale.length;
    const octave = Math.floor(degree / length);
    const index = ((degree % length) + length) % length;
    return root + scale[index] + octave * 12;
  }

  function getCurrentTrack() {
    if (activeScene === 'battle' && bossActive) return MUSIC_TRACKS.boss;
    return MUSIC_TRACKS[activeScene] || null;
  }

  function getSectionAtBar(track, bar) {
    const loopBar = ((bar % track.totalBars) + track.totalBars) % track.totalBars;
    let section = track.sections[0];
    for (const candidate of track.sections) {
      if (loopBar >= candidate.startBar) section = candidate;
      else break;
    }
    return {
      section,
      localBar: loopBar - section.startBar,
      loopBar
    };
  }

  function getLayerTargets() {
    const menu = activeScene === 'menu';
    const battle = activeScene === 'battle';
    const t = clamp(intensity, 0, 1);
    if (!menu && !battle) {
      return { pad: 0, bass: 0, arp: 0, lead: 0, perc: 0, tension: 0 };
    }
    if (menu) {
      return {
        pad: 0.9,
        bass: 0.95,
        arp: 0.75,
        lead: 0.45,
        perc: 0.12,
        tension: 0
      };
    }
    return {
      pad: 0.85,
      bass: 0.95,
      arp: 0.7 + 0.3 * t,
      lead: t > 0.38 ? 0.4 + 0.25 * t : 0,
      perc: 0.7 + 0.3 * t,
      tension: lowHp ? 0.25 : 0
    };
  }

  function applyMusicLayerTargets(now) {
    if (!ctx || !musicLayers) return;
    const targets = getLayerTargets();
    for (const layerName of MUSIC_LAYER_NAMES) {
      const target = targets[layerName] || 0;
      if (Math.abs((lastLayerTargets[layerName] || 0) - target) < 0.004) continue;
      lastLayerTargets[layerName] = target;
      musicLayers[layerName].gain.setTargetAtTime(target, now, 0.18);
    }
  }

  function updateMusicIntensity(now) {
    if (activeScene !== 'battle') {
      intensity = activeScene === 'menu' ? 0.34 : 0;
      return;
    }
    let target = 0.55 + Math.min(0.16, Math.max(0, now - sceneStartTime) / 420 * 0.16);
    if (bossActive) target += 0.24;
    if (eventMusic) target += 0.08;
    if (lowHp) target += 0.08;
    target = clamp(target, 0, 1);
    intensity += (target - intensity) * 0.12;
  }

  function ensureContext() {
    if (ctx) return true;
    try {
      ctx = new AudioContextClass();
      master = ctx.createGain();
      master.gain.value = 1;
      master.connect(ctx.destination);
      musicCompressor = ctx.createDynamicsCompressor();
      musicCompressor.threshold.value = -18;
      musicCompressor.knee.value = 12;
      musicCompressor.ratio.value = 4;
      musicCompressor.attack.value = 0.003;
      musicCompressor.release.value = 0.25;
      musicOut = ctx.createGain();
      musicOut.gain.value = musicVolume;
      musicOut.connect(master);
      musicCompressor.connect(musicOut);
      musicBus = ctx.createGain();
      musicBus.gain.value = 0;
      musicBus.connect(musicCompressor);
      musicLayers = {};
      for (const layerName of MUSIC_LAYER_NAMES) {
        const layer = ctx.createGain();
        layer.gain.value = 0;
        layer.connect(musicBus);
        musicLayers[layerName] = layer;
      }
      sfxBus = ctx.createGain();
      sfxBus.gain.value = SFX_LEVEL * sfxVolume;
      sfxBus.connect(master);
      bombBus = ctx.createGain();
      bombBus.gain.value = 0;
      bombBus.connect(musicCompressor);
      bombTrackA = ctx.createGain();
      bombTrackA.gain.value = 0;
      bombTrackA.connect(bombBus);
      bombTrackB = ctx.createGain();
      bombTrackB.gain.value = 0;
      bombTrackB.connect(bombBus);
      noiseBuffer = createNoiseBuffer();
      scheduler = window.setInterval(() => {
        scheduleMusic();
        scheduleBombMusic();
      }, 60);
      return true;
    } catch (error) {
      ctx = null;
      master = null;
      musicBus = null;
      musicCompressor = null;
      musicOut = null;
      musicLayers = null;
      sfxBus = null;
      bombBus = null;
      bombTrackA = null;
      bombTrackB = null;
      noiseBuffer = null;
      return false;
    }
  }

  function createNoiseBuffer() {
    const length = Math.max(1, Math.floor(ctx.sampleRate));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function unlock() {
    if (unlocked) return;
    if (!ensureContext()) return;
    unlocked = true;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (unlockHandler) {
      document.removeEventListener('pointerdown', unlockHandler);
      document.removeEventListener('keydown', unlockHandler);
      document.removeEventListener('touchstart', unlockHandler);
      unlockHandler = null;
    }
    setVolumes(musicVolume, sfxVolume);
    if (desiredScene === 'menu' || desiredScene === 'battle') {
      startScene(desiredScene);
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    unlockHandler = () => unlock();
    document.addEventListener('pointerdown', unlockHandler, { passive: true });
    document.addEventListener('keydown', unlockHandler);
    document.addEventListener('touchstart', unlockHandler, { passive: true });
  }

  function setVolumes(music, sfx) {
    musicVolume = clamp(Number(music) || 0, 0, 1);
    sfxVolume = clamp(Number(sfx) || 0, 0, 1);
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    if (sfxBus) {
      sfxBus.gain.cancelScheduledValues(now);
      sfxBus.gain.setTargetAtTime(SFX_LEVEL * sfxVolume, now, 0.03);
    }
    if (musicOut) {
      musicOut.gain.cancelScheduledValues(now);
      musicOut.gain.setTargetAtTime(musicVolume, now, 0.03);
    }
  }

  function setVolume(value) {
    setVolumes(value, value);
  }

  function setMusicVolume(value) {
    setVolumes(value, sfxVolume);
  }

  function setSfxVolume(value) {
    setVolumes(musicVolume, value);
  }

  function musicTarget() {
    if (paused || (activeScene !== 'menu' && activeScene !== 'battle')) return 0;
    return MUSIC_LEVEL * (1 - 0.45 * bombDuck);
  }

  function applyMusicTarget() {
    if (!ctx || !musicBus || fadeTimer) return;
    musicBus.gain.cancelScheduledValues(ctx.currentTime);
    musicBus.gain.setTargetAtTime(musicTarget(), ctx.currentTime, 0.12);
  }

  function bombBusTarget() {
    return !paused && activeScene === 'battle' ? 1 : 0;
  }

  function applyBombBusTarget() {
    if (!ctx || !bombBus) return;
    bombBus.gain.cancelScheduledValues(ctx.currentTime);
    bombBus.gain.setTargetAtTime(bombBusTarget(), ctx.currentTime, 0.1);
  }

  function setPaused(value) {
    paused = Boolean(value);
    if (!ctx || !musicBus) return;
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setTargetAtTime(musicTarget(), now, 0.06);
    applyBombBusTarget();
    if (!paused) {
      nextNoteTime = now + 0.05;
      applyMusicLayerTargets(now);
    }
  }

  function startScene(name) {
    if (!ctx || !unlocked) return;
    activeScene = name;
    step = 0;
    nextNoteTime = ctx.currentTime + 0.08;
    sceneStartTime = ctx.currentTime;
    intensity = name === 'menu' ? 0.34 : 0.55;
    if (name !== 'battle') {
      bossActive = false;
      eventMusic = null;
      lowHp = false;
      bombPlaying = false;
      bombDuck = 0;
      bombTargetA = 0;
      bombTargetB = 0;
      if (bombTrackA) bombTrackA.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      if (bombTrackB) bombTrackB.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    }
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setTargetAtTime(0, now, 0.06);
    lastLayerTargets = {};
    applyMusicLayerTargets(now);
    applyBombBusTarget();
    if (fadeTimer) {
      window.clearTimeout(fadeTimer);
      fadeTimer = 0;
    }
    if (name !== 'menu' && name !== 'battle') return;
    fadeTimer = window.setTimeout(() => {
      fadeTimer = 0;
      if (!ctx || activeScene !== name || paused) return;
      applyMusicTarget();
    }, 180);
  }

  function setScene(name) {
    desiredScene = name || 'silent';
    if (!ctx || !unlocked) return;
    if (activeScene === desiredScene) {
      if (desiredScene === 'menu' || desiredScene === 'battle') {
        setPaused(paused);
      }
      return;
    }
    startScene(desiredScene);
  }

  function scheduleMusic() {
    if (!ctx || !unlocked || paused || !activeScene) return;
    const track = getCurrentTrack();
    if (!track) return;
    updateMusicIntensity(ctx.currentTime);
    applyMusicLayerTargets(ctx.currentTime);
    const stepDuration = 60 / track.bpm / 2;
    const horizon = ctx.currentTime + 0.18;
    if (nextNoteTime < ctx.currentTime - 0.2) nextNoteTime = ctx.currentTime + 0.05;
    while (nextNoteTime < horizon) {
      playMusicStep(track, step, nextNoteTime);
      step = (step + 1) % (track.totalBars * track.stepsPerBar);
      nextNoteTime += stepDuration;
    }
  }

  function playMusicStep(track, index, time) {
    const stepsPerBar = track.stepsPerBar;
    const bar = Math.floor(index / stepsPerBar);
    const stepInBar = index % stepsPerBar;
    const { section, localBar, loopBar } = getSectionAtBar(track, bar);
    const chord = section.chords[localBar] || section.chords[0];
    const root = section.roots[localBar] || section.roots[0];
    const theme = getThemePalette();
    const stepDuration = 60 / track.bpm / 2;
    const isMenu = activeScene === 'menu';
    const isBattle = activeScene === 'battle';
    const isBoss = isBattle && bossActive;

    if (stepInBar === 0) {
      playPad(
        chord,
        time,
        isMenu ? stepDuration * 7.6 : stepDuration * 7.2,
        isMenu ? 0.04 : 0.03,
        theme
      );
    }

    if (isMenu) {
      if (stepInBar === 0 || stepInBar === 4) {
        playBass(midiToFreq(root), time, stepDuration * 3.4, 0.06, theme);
      }
      if (stepInBar % 2 === 0) {
        playPluck(
          midiToFreq(chord[(stepInBar / 2) % chord.length] + 12),
          time,
          stepDuration * 1.6,
          0.022,
          theme.arpWave,
          'arp'
        );
      }
    } else if (isBattle) {
      if (stepInBar === 0) {
        playBass(midiToFreq(root), time, stepDuration * 1.7, 0.11, theme);
      } else if (stepInBar === 3) {
        playBass(midiToFreq(chord[1] - 12), time, stepDuration * 1.2, 0.07, theme);
      } else if (stepInBar === 4) {
        playBass(midiToFreq(root), time, stepDuration * 1.3, 0.08, theme);
      } else if (stepInBar === 6 && localBar % 2 === 1) {
        playBass(midiToFreq(chord[2] - 12), time, stepDuration * 1.2, 0.065, theme);
      }
      if (stepInBar % 2 === 0) {
        playPluck(
          midiToFreq(chord[(stepInBar / 2) % chord.length] + 12),
          time,
          stepDuration * 1.3,
          0.028,
          theme.arpWave,
          'arp'
        );
      }
    }

    const melody = track.melody[loopBar % track.melody.length];
    const degree = melody ? melody[stepInBar] : null;
    if (degree !== null && degree !== undefined && (isMenu || intensity > 0.36 || isBoss)) {
      const midi = degreeToMidi(root + 12, degree, theme.scale);
      playLayerTone(
        'lead',
        midiToFreq(midi),
        time,
        stepDuration * (isMenu ? 2.4 : 1.7),
        isMenu ? 0.026 : 0.032,
        theme.leadWave
      );
    }

    if (isBattle) {
      const barVariant = loopBar % 4;
      if (
        stepInBar === 0 ||
        stepInBar === 3 ||
        (barVariant >= 2 && stepInBar === 6)
      ) {
        playKick(time);
      }
      if (stepInBar === 4) playSnare(time);
      if (stepInBar % 2 === 0) playHat(time, isBoss ? 0.03 : 0.022);
      if (barVariant === 3 && (stepInBar === 6 || stepInBar === 7)) playSnare(time);
      if (isBoss && stepInBar === 7) playKick(time + stepDuration * 0.5);
    }

    if (eventMusic && stepInBar === 2) {
      playLayerTone(
        'arp',
        midiToFreq(root + 24),
        time,
        stepDuration,
        0.016,
        theme.arpWave
      );
    }

    if (lowHp && stepInBar === 0) {
      playLayerTone(
        'tension',
        midiToFreq(root - 12),
        time,
        stepDuration * 7.4,
        0.026,
        'sine'
      );
    }
  }

  function setBombMusic(bombs, player) {
    if (!ctx || !unlocked) return;
    let sumA = 0;
    let sumB = 0;
    if (player && Array.isArray(bombs)) {
      for (const bomb of bombs) {
        if (!bomb || bomb.dead) continue;
        const distance = Math.hypot(bomb.x - player.x, bomb.y - player.y);
        if (distance >= 9) continue;
        const weight = Math.pow(clamp((9 - distance) / 7, 0, 1), 2);
        if (bomb.musicTrack === 'B') sumB += weight;
        else sumA += weight;
      }
    }
    bombTargetA = Math.min(0.5, 0.45 * sumA);
    bombTargetB = Math.min(0.5, 0.45 * sumB);
    const now = ctx.currentTime;
    if (bombTrackA) bombTrackA.gain.setTargetAtTime(bombTargetA, now, 0.12);
    if (bombTrackB) bombTrackB.gain.setTargetAtTime(bombTargetB, now, 0.12);
    bombDuck = clamp((sumA + sumB) / 1.1, 0, 1);
    applyMusicTarget();
    applyBombBusTarget();
    const audible = sumA + sumB > 0.001;
    if (audible && !bombPlaying && activeScene === 'battle') {
      bombPlaying = true;
      bombStep = 0;
      bombNextTime = now + 0.08;
    } else if (!audible) {
      bombPlaying = false;
    }
  }

  function scheduleBombMusic() {
    if (!ctx || !unlocked || paused || activeScene !== 'battle' || !bombPlaying) return;
    const track = BOMB_TRACKS.A;
    const stepDuration = 60 / track.bpm / 2;
    const horizon = ctx.currentTime + 0.18;
    if (bombNextTime < ctx.currentTime - 0.2) bombNextTime = ctx.currentTime + 0.05;
    while (bombNextTime < horizon) {
      playBombStep(bombStep, bombNextTime);
      bombStep = (bombStep + 1) % track.steps;
      bombNextTime += stepDuration;
    }
  }

  function playBombStep(index, time) {
    const trackA = BOMB_TRACKS.A;
    const trackB = BOMB_TRACKS.B;
    const bar = Math.floor(index / 8) % trackA.chords.length;
    const chordA = trackA.chords[bar];
    const rootA = trackA.roots[bar];
    const chordB = trackB.chords[bar];
    const rootB = trackB.roots[bar];

    if (bombTargetA > 0.002) {
      if (index % 8 === 0) {
        playBombPad(bombTrackA, chordA, time, 2.1, 0.018);
        playBombTone(bombTrackA, midiToFreq(rootA), time, 0.9, 0.045, 'triangle');
      }
      if (index % 2 === 0) {
        playBombTone(
          bombTrackA,
          midiToFreq(chordA[(index / 2) % chordA.length] + 24),
          time,
          0.55,
          0.032,
          'sine'
        );
      }
      if (index % 16 === 12) {
        playBombTone(bombTrackA, midiToFreq(chordA[1] + 12), time, 0.7, 0.018, 'triangle');
      }
    }

    if (bombTargetB > 0.002) {
      if (index % 8 === 0) playBombPad(bombTrackB, chordB, time, 1.2, 0.012);
      if (index % 2 === 0) {
        playBombTone(bombTrackB, midiToFreq(rootB), time, 0.22, 0.07, 'sawtooth');
      }
      playBombTone(
        bombTrackB,
        midiToFreq(chordB[index % chordB.length] + 12),
        time,
        0.12,
        0.022,
        'square'
      );
      if (index % 8 === 0 || index % 8 === 4) {
        playBombTone(bombTrackB, 120, time, 0.16, 0.12, 'sine', 38);
        playNoise(0.05, 0.025, 'lowpass', 180, time, bombTrackB);
      }
      if (index % 8 === 4) {
        playNoise(0.09, 0.045, 'bandpass', 1400, time, bombTrackB);
      }
      if (index % 2 === 0) {
        playNoise(0.025, 0.012, 'highpass', 6000, time, bombTrackB);
      }
    }
  }

  function playBombTone(destination, frequency, start, duration, gain, type, endFrequency) {
    if (!ctx || !destination) return;
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, frequency), start);
    if (endFrequency && endFrequency !== frequency) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), start + duration);
    }
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), start + Math.min(0.02, duration * 0.3));
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(envelope);
    envelope.connect(destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playBombPad(destination, chord, start, duration, gain) {
    for (let i = 0; i < chord.length; i += 1) {
      const frequency = midiToFreq(chord[i]);
      playBombTone(destination, frequency, start, duration, gain, 'triangle');
      playBombTone(destination, frequency * 1.006, start, duration, gain * 0.5, 'sine');
    }
  }

  function playTone(frequency, start, duration, gain, type, endFrequency) {
    if (!ctx || !sfxBus) return;
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, frequency), start);
    if (endFrequency && endFrequency !== frequency) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), start + duration);
    }
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), start + Math.min(0.015, duration * 0.25));
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(envelope);
    envelope.connect(sfxBus);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playMusicTone(frequency, start, duration, gain, type, endFrequency, destination) {
    if (!ctx || !musicBus) return;
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, frequency), start);
    if (endFrequency && endFrequency !== frequency) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), start + duration);
    }
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), start + Math.min(0.03, duration * 0.3));
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(envelope);
    envelope.connect(destination || musicBus);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playLayerTone(layerName, frequency, start, duration, gain, type, endFrequency) {
    const layer = musicLayers && musicLayers[layerName];
    playMusicTone(frequency, start, duration, gain, type, endFrequency, layer || musicBus);
  }

  function playPad(chord, start, duration, gain, theme) {
    const palette = theme || getThemePalette();
    for (let i = 0; i < chord.length; i += 1) {
      const frequency = midiToFreq(chord[i]);
      playLayerTone('pad', frequency, start, duration, gain, palette.padWave);
      playLayerTone('pad', frequency * (1 + palette.detune), start, duration, gain * 0.52, 'sine');
    }
  }

  function playBass(frequency, start, duration, gain, theme) {
    const palette = theme || getThemePalette();
    playLayerTone(
      'bass',
      frequency,
      start,
      duration,
      gain,
      palette.bassWave,
      frequency * 0.96
    );
  }

  function playPluck(frequency, start, duration, gain, type, layerName) {
    playLayerTone(layerName || 'arp', frequency, start, duration, gain, type || 'triangle');
  }

  function playNoise(duration, gain, filterType, frequency, start, destination) {
    if (!ctx || !noiseBuffer) return;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const envelope = ctx.createGain();
    source.buffer = noiseBuffer;
    filter.type = filterType || 'lowpass';
    filter.frequency.setValueAtTime(frequency || 1200, start);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), start + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter);
    filter.connect(envelope);
    envelope.connect(destination || sfxBus);
    source.start(start);
    source.stop(start + duration + 0.02);
  }

  function playKick(start) {
    playLayerTone('perc', 120, start, 0.18, 0.2, 'sine', 38);
    playNoise(0.06, 0.05, 'lowpass', 180, start, musicLayers && musicLayers.perc);
  }

  function playSnare(start) {
    playNoise(0.11, 0.09, 'bandpass', 1400, start, musicLayers && musicLayers.perc);
    playLayerTone('perc', 180, start, 0.07, 0.045, 'triangle', 90);
  }

  function playHat(start, gain) {
    playNoise(0.035, gain, 'highpass', 6000, start, musicLayers && musicLayers.perc);
  }

  function sfxIceBody(start) {
    playTone(1040, start, 0.16, 0.085, 'sine', 1450);
    playTone(1560, start + 0.015, 0.12, 0.045, 'triangle', 1100);
  }

  function spikeTick(start) {
    playNoise(0.035, 0.07, 'highpass', 4200, start);
    playTone(2200, start, 0.035, 0.045, 'square', 1200);
  }

  function playPreset(name) {
    if (!ctx || !unlocked) return;
    const t = ctx.currentTime + 0.005;
    switch (name) {
      case 'physical':
        playTone(150, t, 0.09, 0.18, 'triangle', 70);
        playNoise(0.055, 0.08, 'lowpass', 420, t);
        break;
      case 'physicalSpike':
        playTone(150, t, 0.09, 0.16, 'triangle', 70);
        playNoise(0.055, 0.07, 'lowpass', 420, t);
        spikeTick(t + 0.012);
        break;
      case 'energy':
        playTone(520, t, 0.13, 0.08, 'sawtooth', 130);
        playNoise(0.04, 0.035, 'bandpass', 1800, t);
        break;
      case 'energySpike':
        playTone(520, t, 0.12, 0.075, 'sawtooth', 130);
        spikeTick(t + 0.01);
        break;
      case 'ice':
        sfxIceBody(t);
        break;
      case 'iceSpike':
        sfxIceBody(t);
        spikeTick(t + 0.014);
        break;
      case 'poison':
        playTone(190, t, 0.16, 0.1, 'sine', 85);
        playNoise(0.08, 0.035, 'lowpass', 500, t);
        break;
      case 'poisonSpike':
        playTone(190, t, 0.15, 0.09, 'sine', 85);
        spikeTick(t + 0.012);
        break;
      case 'explosion':
        playNoise(0.38, 0.18, 'lowpass', 700, t);
        playTone(95, t, 0.32, 0.15, 'sine', 30);
        break;
      case 'slash':
        playNoise(0.12, 0.1, 'bandpass', 1800, t);
        playTone(320, t, 0.1, 0.03, 'triangle', 120);
        break;
      case 'punch':
        playTone(110, t, 0.1, 0.16, 'sine', 50);
        playNoise(0.045, 0.06, 'lowpass', 320, t);
        break;
      case 'bite':
        playNoise(0.07, 0.08, 'bandpass', 900, t);
        playTone(170, t, 0.06, 0.06, 'triangle', 80);
        break;
      case 'cast':
        playTone(300, t, 0.2, 0.055, 'triangle', 700);
        break;
      case 'iceCast':
        playTone(620, t, 0.24, 0.05, 'sine', 1200);
        break;
      case 'frostBeam':
        playTone(1100, t, 0.32, 0.085, 'sine', 220);
        playTone(660, t + 0.02, 0.24, 0.045, 'triangle', 160);
        playNoise(0.2, 0.045, 'highpass', 2400, t);
        break;
      case 'shotgunBlast':
        playNoise(0.2, 0.18, 'lowpass', 900, t);
        playTone(130, t, 0.16, 0.15, 'triangle', 45);
        break;
      case 'summon':
        playTone(260, t, 0.18, 0.055, 'triangle', 390);
        playTone(390, t + 0.09, 0.22, 0.045, 'sine', 520);
        break;
      case 'build':
        playNoise(0.06, 0.07, 'bandpass', 700, t);
        playTone(160, t, 0.12, 0.06, 'triangle', 90);
        break;
      case 'signal':
        playTone(660, t, 0.1, 0.06, 'sine', 660);
        playTone(880, t + 0.1, 0.16, 0.045, 'sine', 880);
        break;
      case 'vine':
        playNoise(0.18, 0.08, 'bandpass', 620, t);
        playTone(120, t, 0.2, 0.055, 'triangle', 70);
        break;
      case 'hurt':
        playTone(130, t, 0.18, 0.12, 'sawtooth', 60);
        playNoise(0.09, 0.08, 'lowpass', 420, t);
        break;
      case 'death':
        playTone(240, t, 0.18, 0.08, 'triangle', 55);
        break;
      case 'bossDeath':
        playTone(80, t, 0.8, 0.16, 'sine', 25);
        playNoise(0.6, 0.13, 'lowpass', 500, t);
        break;
      case 'victory':
        playTone(440, t, 0.15, 0.06, 'triangle');
        playTone(554, t + 0.12, 0.15, 0.06, 'triangle');
        playTone(659, t + 0.24, 0.4, 0.07, 'triangle');
        break;
      case 'defeat':
        playTone(220, t, 0.25, 0.07, 'triangle', 180);
        playTone(165, t + 0.2, 0.45, 0.06, 'sine', 90);
        break;
      case 'music':
        playTone(660, t, 0.15, 0.05, 'sine');
        playTone(880, t + 0.08, 0.25, 0.04, 'triangle');
        break;
      default:
        playTone(260, t, 0.12, 0.04, 'triangle');
        break;
    }
  }

  function sfx(name) {
    if (!ctx || !unlocked) return;
    if (!throttle('sfx:' + name, 60)) return;
    playPreset(name);
  }

  function baseballBatTick(ready) {
    if (!ctx || !unlocked) return;
    const t = ctx.currentTime + 0.002;
    if (ready) {
      playNoise(0.07, 0.13, 'highpass', 3800, t);
      playTone(1700, t, 0.09, 0.1, 'triangle', 850);
      playTone(3000, t + 0.004, 0.05, 0.05, 'sine', 1900);
      playTone(520, t + 0.01, 0.12, 0.06, 'sine', 300);
    } else {
      playNoise(0.04, 0.075, 'highpass', 5200, t);
      playTone(2200, t, 0.05, 0.055, 'triangle', 1300);
      playTone(3400, t + 0.003, 0.035, 0.03, 'sine', 2600);
    }
  }

  function weaponHit(sourceId, damageType, options) {
    if (!ctx || !unlocked) return;
    const flags = options || {};
    if (flags.dot || flags.explosion) return;
    let signature = damageType || 'physical';
    if (flags.spike) signature = signature + 'Spike';
    if (!throttle('hit:' + (sourceId || signature) + ':' + signature, 80)) return;
    playPreset(signature);
  }

  function explosion(sourceId) {
    if (!ctx || !unlocked) return;
    if (!throttle('explosion:' + (sourceId || 'generic'), 80)) return;
    playPreset('explosion');
  }

  const ACTIVE_PRESETS = {
    musicBomb: 'music',
    piranha: 'bite',
    focusGauntlet: 'punch',
    forestBoots: 'vine',
    spiderTowerBox: 'signal',
    frostCannon: 'iceCast',
    outlawShotgun: 'signal',
    scavengerCrown: 'summon',
    poisonSacBook: 'summon',
    necroBook: 'summon',
    launcherBox: 'build',
    energyTowerBox: 'build',
    lightningRod: 'build',
    springTrap: 'build',
    spikeMine: 'build',
    iceWhisper: 'iceCast',
    iceStandoff: 'iceCast'
  };

  function weaponActive(weaponId) {
    if (!ctx || !unlocked) return;
    if (!throttle('active:' + weaponId, 260)) return;
    playPreset(ACTIVE_PRESETS[weaponId] || 'cast');
  }

  function setTheme(theme) {
    if (!MUSIC_THEMES[theme]) return;
    musicTheme = theme;
  }

  function setBossActive(value) {
    const next = Boolean(value);
    if (bossActive === next) return;
    bossActive = next;
    if (!ctx || !musicBus) return;
    if (next && activeScene === 'battle') {
      step = 0;
      nextNoteTime = ctx.currentTime + 0.05;
    }
    applyMusicLayerTargets(ctx.currentTime);
  }

  function setEventMusic(eventId) {
    eventMusic = eventId || null;
    if (!ctx || !musicBus) return;
    applyMusicLayerTargets(ctx.currentTime);
  }

  function setLowHp(value) {
    const next = Boolean(value);
    if (lowHp === next) return;
    lowHp = next;
    if (!ctx || !musicBus) return;
    applyMusicLayerTargets(ctx.currentTime);
  }

  function getState() {
    const track = getCurrentTrack();
    const bar = track ? Math.floor(step / track.stepsPerBar) : 0;
    const section = track ? getSectionAtBar(track, bar).section.id : null;
    return {
      supported: true,
      unlocked,
      scene: activeScene,
      paused,
      volume: musicVolume,
      musicVolume,
      sfxVolume,
      contextState: ctx ? ctx.state : 'none',
      theme: musicTheme,
      section,
      intensity,
      bossActive,
      eventMusic,
      lowHp,
      bombTargetA,
      bombTargetB,
      bombDuck,
      bombPlaying
    };
  }

  window.GameAudio = {
    init,
    unlock,
    setVolume,
    setVolumes,
    setMusicVolume,
    setSfxVolume,
    setScene,
    setPaused,
    setTheme,
    setBossActive,
    setEventMusic,
    setLowHp,
    setBombMusic,
    sfx,
    explosion,
    weaponHit,
    baseballBatTick,
    weaponActive,
    getState
  };
})();
