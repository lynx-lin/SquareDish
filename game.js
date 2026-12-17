(() => {
  'use strict';

  // ============================================================
  // 数据
  // ============================================================

  const FIXED_DT = 1 / 60;
  const WORLD = { w: 50, h: 50, margin: 0.4 };
  const SCALE = 30;
  const DESKTOP_VIEW_SCALE = 34;
  const DAMAGE_NUMBER_FONT = 0.52;
  const DAMAGE_NUMBER_GROW_TIME = 0.16;
  const ENEMY_AFTERIMAGE_TYPES = new Set([
    'dreamRock',
    'spellcaster',
    'gatekeeper',
    'geneBoss',
    'activationFactor'
  ]);
  const PROFICIENCY_MAX = 1200;
  const PROFICIENCY_LEVEL_THRESHOLDS = [300, 700, 1200];
  const MAX_PLAYER_LEVEL = 25;
  const PLAYER_LEVEL_EXP_BASE = 200;
  const PLAYER_LEVEL_EXP_STEP = 25;
  const UNLOCK_TIER_KEYS = ['novice', 'advanced', 'veteran'];
  const UNLOCK_TIER_LABELS = { novice: '新手', advanced: '进阶', veteran: '老手' };
  const RUIN_COUNT = 2;
  const RUIN_RADIUS = 1.4;
  const RUIN_HOLD_TIME = 10;
  const RUIN_PROFICIENCY = 20;
  const TUTORIAL_VERSION = 1;
  const TUTORIAL_INTRO_STEPS = ['starter', 'relic', 'settings', 'guide', 'demo', 'start'];
  const TUTORIAL_POST_STEPS = ['records', 'codex', 'inventory', 'crafting'];

  const PLAYER = {
    baseHp: 30,
    radius: 0.4,
    walkSpeed: 1.2,
    runSpeed: 2.4,
    staminaMax: 100,
    staminaDrain: 20,
    staminaRegen: 10,
    staminaDelay: 1,
    baseRegen: 0.2,
    iframe: 0.1
  };

  const LEVEL = {
    duration: 600,
    bossTime: 600,
    spawnFirstDelay: 1,
    spawnIntervalStart: 1.2,
    spawnIntervalEnd: 1.08,
    minSpawnDistance: 13.5,
    maxSpawnDistance: 17
  };
  const STAR_CORE = {
    maxSpeed: 12,
    turnRate: Math.PI,
    acceleration: 8,
    targetRange: 6,
    hitCooldown: 0.5
  };

  const DIFFICULTY_ORDER = ['normal', 'hard', 'extreme'];
  const DIFFICULTY_SPAWN_CAPS = { normal: 60, hard: 80, extreme: 100 };
  const WEAPON_CLEAR_TIERS = {
    normal: { rank: 1, label: '银', className: 'clear-silver' },
    hard: { rank: 2, label: '金', className: 'clear-gold' },
    extreme: { rank: 3, label: '炫彩', className: 'clear-prismatic' }
  };

  const DIFFICULTIES = {
    normal: {
      id: 'normal',
      name: '普通',
      short: '基础数值',
      desc: '基础数值，适合熟悉操作。'
    },
    hard: {
      id: 'hard',
      name: '困难',
      short: '数值提升',
      desc: '血量、伤害、移速提升，更困难的挑战。'
    },
    extreme: {
      id: 'extreme',
      name: '极难',
      short: '极限压力',
      desc: '最高压力测试，敌人逐渐变强，还可能遇到新的机制。'
    }
  };
// 所有武器
  const WEAPONS = [
    {
      id: 'arcane',
      name: '奥术球',
      activeUnlockLevel: 2,
    },
    {
      id: 'poisonBow',
      name: '毒弓',
      activeUnlockLevel: 1,
    },
    {
      id: 'rabbit',
      name: '兔子饲养手册',
      activeUnlockLevel: 0,
    },
    {
      id: 'springTrap',
      name: '弹簧陷阱工具箱',
      activeUnlockLevel: 0,
      passiveMoveSpeed: 0.2,
    },
    {
      id: 'piranha',
      name: '食人鱼',
      activeUnlockLevel: 0,
    },
    {
      id: 'immortalSword',
      name: '永生剑',
      activeUnlockLevel: 1,
    },
    {
      id: 'musicBomb',
      name: '音乐炸弹工具箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'thermalGun',
      name: '热能枪',
      activeUnlockLevel: 0,
    },
    {
      id: 'spikeMine',
      name: '尖刺地雷工具箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'gravityBook',
      name: '重力法书',
      activeUnlockLevel: 1,
    },
    {
      id: 'experienceScroll',
      name: '经验卷轴',
      activeUnlockLevel: 0,
    },
    {
      id: 'lightningRod',
      name: '避雷针工具箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'iceBurst',
      name: '寒冰爆裂球',
      activeUnlockLevel: 2,
    },
    {
      id: 'bareHand',
      name: '空手接白刃',
      activeUnlockLevel: 0,
    },
    {
      id: 'flameCart',
      name: '火焰车',
      activeUnlockLevel: 1,
    },
    {
      id: 'shadowSpear',
      name: '暗影长矛',
      activeUnlockLevel: 0,
    },
    {
      id: 'banana',
      name: '香蕉回旋镖',
      activeUnlockLevel: 0,
    },
    {
      id: 'fruitStaff',
      name: '果物法杖',
      activeUnlockLevel: 0,
    },
    {
      id: 'focusGauntlet',
      name: '专心拳套',
      activeUnlockLevel: 1,
    },
    {
      id: 'iceWhisper',
      name: '冰语',
      activeUnlockLevel: 0,
    },
    {
      id: 'evilEntangle',
      name: '邪恶缠绕',
      activeUnlockLevel: 0,
    },
    {
      id: 'iceStandoff',
      name: '冰寒对峙',
      activeUnlockLevel: 0,
    },
    {
      id: 'colorCandy',
      name: '多彩糖果',
      activeUnlockLevel: 1,
    },
    {
      id: 'deathKnife',
      name: '殒命刀',
      activeUnlockLevel: 0,
    },
    {
      id: 'forestBoots',
      name: '森林靴',
      activeUnlockLevel: 0,
      passiveMoveSpeed: 0.1,
    },
    {
      id: 'bloodKnife',
      name: '鲜血飞刀',
      activeUnlockLevel: 2,
    },
    {
      id: 'cheatCode',
      name: '作弊代码',
      activeUnlockLevel: 2,
    },
    {
      id: 'poisonSacBook',
      name: '毒胞召唤书',
      activeUnlockLevel: 0,
    },
    {
      id: 'iceSpikeGun',
      name: '冰刺枪',
      activeUnlockLevel: 2,
    },
    {
      id: 'deathDice',
      name: '致命骰子',
      activeUnlockLevel: 99,
      noActive: true,
    },
    {
      id: 'launcherBox',
      name: '发射器工具箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'necroBook',
      name: '亡灵之书',
      activeUnlockLevel: 0,
    },
    {
      id: 'durianBox',
      name: '榴莲盒',
      activeUnlockLevel: 2,
    },
    {
      id: 'stickyGrenade',
      name: '粘性手雷',
      activeUnlockLevel: 2,
    },
    {
      id: 'colorBalloon',
      name: '彩色气球',
      activeUnlockLevel: 0,
    },
    {
      id: 'balloonPump',
      name: '气球吹气装置',
      activeUnlockLevel: 0,
    },
    {
      id: 'starStaff',
      name: '星星法杖',
      activeUnlockLevel: 0,
    },
    {
      id: 'iceFireTome',
      name: '冰火禁书',
      activeUnlockLevel: 0,
    },
    {
      id: 'energyTowerBox',
      name: '能量塔工具箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'symbioticVulture',
      name: '共生秃鹫',
      activeUnlockLevel: 99,
      noActive: true,
    },
    {
      id: 'bloodGlory',
      name: '血耀',
      activeUnlockLevel: 0,
    },
    {
      id: 'scavengerCrown',
      name: '拾荒者王冠',
      activeUnlockLevel: 3,
    },
    {
      id: 'spiderTowerBox',
      name: '蜘蛛塔工具箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'frostCannon',
      name: '寒霜巨炮',
      activeUnlockLevel: 0,
    },
    {
      id: 'outlawShotgun',
      name: '亡命霰弹枪',
      activeUnlockLevel: 3,
    },
    {
      id: 'mudRoller',
      name: '泥滚球',
      activeUnlockLevel: 99,
      noActive: true,
    },
    {
      id: 'baseballBat',
      name: '棒球棍',
      activeUnlockLevel: 0,
      cooldownDamageReduction: 0.2,
    },
    {
      id: 'fleshPillar',
      name: '血肉柱',
      activeUnlockLevel: 0,
    },
    {
      id: 'undertaker',
      name: '送葬人',
      activeUnlockLevel: 0,
    },
    {
      id: 'chimera',
      name: '幻造兽',
      activeUnlockLevel: 0,
    },
    {
      id: 'corruptedMushroom',
      name: '腐化蘑菇',
      activeUnlockLevel: 0,
    },
    {
      id: 'oscillationSafe',
      name: '振荡保险箱',
      activeUnlockLevel: 0,
    },
    {
      id: 'waterShuriken',
      name: '飞水手里剑',
      activeUnlockLevel: 0,
    },
    {
      id: 'shardPlate',
      name: '破片瓷盘',
      activeUnlockLevel: 0,
    },
    {
      id: 'doubleDrama',
      name: '双面戏剧',
      activeUnlockLevel: 0,
    },
    {
      id: 'aromaTornado',
      name: '香味龙卷',
      activeUnlockLevel: 0,
    },
    {
      id: 'psychicBow',
      name: '念力弓',
      activeUnlockLevel: 1,
    },
    {
      id: 'stickyBallBook',
      name: '粘球召唤书',
      activeUnlockLevel: 0,
    },
    {
      id: 'starCoreArmor',
      name: '星核铠甲',
      activeUnlockLevel: 0,
    },
    {
      id: 'missingNo',
      name: 'MissingNo.',
      activeUnlockLevel: 0,
    }
  ];

  const COMMUNITY_WEAPON_IDS = [
    'poisonSacBook', 'iceSpikeGun', 'deathDice', 'launcherBox', 'necroBook',
    'durianBox', 'stickyGrenade', 'colorBalloon', 'balloonPump',
    'starStaff', 'iceFireTome', 'energyTowerBox', 'symbioticVulture', 'bloodGlory',
    'scavengerCrown', 'spiderTowerBox', 'frostCannon', 'outlawShotgun',
    'mudRoller', 'baseballBat'
  ];
  const SMELTING_WEAPON_IDS = [
    'fleshPillar', 'undertaker', 'chimera',
    'corruptedMushroom', 'oscillationSafe', 'waterShuriken',
    'shardPlate', 'aromaTornado', 'doubleDrama', 'psychicBow',
    'stickyBallBook', 'starCoreArmor', 'missingNo'
  ];
  const COMMUNITY_WEAPON_PRICE = 160;
  const COMMUNITY_RELIC_IDS = [
    'falseSerpent', 'calmNightLight', 'ritualCandle', 'wishingStar',
    'spinachCan', 'focusCrown', 'slimeCandy', 'acidArmor',
    'zenShield', 'frostSuppression', 'acceptanceTest',
    'falseAdvertising', 'bulletScreen', 'bakingGloves', 'peacefulEra',
    'thinker'
  ];
  const COMMUNITY_RELIC_PRICE = 160;
  const COMMUNITY_ITEM_IDS = [
    'omniscience', 'bottledSoul', 'packedMeal',
    'blueprintFleshPillar', 'blueprintUndertaker', 'blueprintChimera',
    'blueprintGauzeShield', 'blueprintWondrousVineRock',
    'blueprintWitheredNucleus', 'blueprintFertileNucleus',
    'blueprintCorruptedMushroom', 'blueprintOscillationSafe', 'blueprintWaterShuriken',
    'blueprintShardPlate', 'blueprintAromaTornado', 'blueprintDoubleDrama',
    'blueprintPsychicBow', 'blueprintStickyBallBook', 'blueprintStarCoreArmor',
    'blueprintMissingNo',
    'blueprintLv999Cassette', 'blueprintBanquetMask', 'blueprintMemorialCoat',
    'blueprintEngineeringGuide'
  ];
  const BLUEPRINT_PRICE = 50;
  // 制造材料
  const CRAFTING_RECIPES = [
    {
      type: 'weapon',
      targetId: 'fleshPillar',
      blueprintId: 'blueprintFleshPillar',
      materials: [
        { id: 'slimeGel', count: 80 },
        { id: 'frozenMeat', count: 80 },
        { id: 'moldyMeat', count: 80 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'undertaker',
      blueprintId: 'blueprintUndertaker',
      materials: [
        { id: 'soulCoffin', count: 1 },
        { id: 'witheredCore', count: 80 },
        { id: 'fertileCore', count: 60 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'chimera',
      blueprintId: 'blueprintChimera',
      materials: [
        { id: 'geneCell', count: 80 },
        { id: 'geneSoma', count: 1 }
      ]
    },
    {
      type: 'relic',
      targetId: 'gauzeShield',
      blueprintId: 'blueprintGauzeShield',
      materials: [
        { id: 'phantomYarn', count: 40 },
        { id: 'rustShield', count: 60 },
        { id: 'slimeGel', count: 80 },
        { id: 'venom', count: 20 }
      ]
    },
    {
      type: 'relic',
      targetId: 'wondrousVineRock',
      blueprintId: 'blueprintWondrousVineRock',
      materials: [
        { id: 'purpleThorn', count: 1 },
        { id: 'floatingRock', count: 1 },
        { id: 'curseTalisman', count: 1 }
      ]
    },
    {
      type: 'relic',
      targetId: 'witheredNucleus',
      blueprintId: 'blueprintWitheredNucleus',
      materials: [
        { id: 'witheredCore', count: 120 },
        { id: 'otherShoreCore', count: 1 }
      ]
    },
    {
      type: 'relic',
      targetId: 'fertileNucleus',
      blueprintId: 'blueprintFertileNucleus',
      materials: [
        { id: 'fertileCore', count: 80 },
        { id: 'otherShoreCore', count: 1 }
      ]
    },
    {
      type: 'relic',
      targetId: 'lv999Cassette',
      blueprintId: 'blueprintLv999Cassette',
      materials: [
        { id: 'geneCell', count: 80 },
        { id: 'aftertaste', count: 120 }
      ]
    },
    {
      type: 'relic',
      targetId: 'banquetMask',
      blueprintId: 'blueprintBanquetMask',
      materials: [
        { id: 'aftertaste', count: 50 },
        { id: 'mask', count: 1 }
      ]
    },
    {
      type: 'relic',
      targetId: 'memorialCoat',
      blueprintId: 'blueprintMemorialCoat',
      materials: [
        { id: 'lifeWater', count: 40 },
        { id: 'aftertaste', count: 50 },
        { id: 'souvenir', count: 2 }
      ]
    },
    {
      type: 'relic',
      targetId: 'engineeringGuide',
      blueprintId: 'blueprintEngineeringGuide',
      materials: [
        { id: 'gyroscope', count: 1 },
        { id: 'hardIron', count: 25 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'corruptedMushroom',
      blueprintId: 'blueprintCorruptedMushroom',
      materials: [
        { id: 'edibleFungus', count: 50 },
        { id: 'undergroundCore', count: 50 },
        { id: 'corruptedCarapace', count: 1 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'oscillationSafe',
      blueprintId: 'blueprintOscillationSafe',
      materials: [
        { id: 'oscillationWisp', count: 50 },
        { id: 'hardIron', count: 50 },
        { id: 'ruinSilver', count: 20 },
        { id: 'silverCoin', count: 20 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'waterShuriken',
      blueprintId: 'blueprintWaterShuriken',
      materials: [
        { id: 'hardIron', count: 20 },
        { id: 'lifeWater', count: 50 },
        { id: 'gyroscope', count: 2 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'shardPlate',
      blueprintId: 'blueprintShardPlate',
      materials: [
        { id: 'porcelainShard', count: 100 },
        { id: 'aftertaste', count: 50 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'aromaTornado',
      blueprintId: 'blueprintAromaTornado',
      materials: [
        { id: 'mellow', count: 60 },
        { id: 'lifeWater', count: 20 },
        { id: 'gyroscope', count: 1 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'doubleDrama',
      blueprintId: 'blueprintDoubleDrama',
      materials: [
        { id: 'curseTalisman', count: 1 },
        { id: 'geneCell', count: 80 },
        { id: 'mask', count: 1 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'psychicBow',
      blueprintId: 'blueprintPsychicBow',
      materials: [
        { id: 'activator', count: 20 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'stickyBallBook',
      blueprintId: 'blueprintStickyBallBook',
      materials: [
        { id: 'activator', count: 20 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'starCoreArmor',
      blueprintId: 'blueprintStarCoreArmor',
      materials: [
        { id: 'undergroundCore', count: 120 },
        { id: 'corruptedCarapace', count: 2 },
        { id: 'floatingRock', count: 1 }
      ]
    },
    {
      type: 'weapon',
      targetId: 'missingNo',
      blueprintId: 'blueprintMissingNo',
      materials: [
        { id: 'glitchLoot', count: 1 }
      ]
    }
  ];

  const WEAPON_CODEX = {
    arcane: { category: '新手', tags: ['追踪', '真伤', '眩晕'], damage: ['能量', '真实'], detail: '向随机方向发射法球，随后自动追踪目标；1级增加伤害和射弹速度；2级可切专注模式获得穿透和弹速；3级命中可短暂眩晕。' },
    poisonBow: { category: '新手', tags: ['自动', '远程', '中毒'], damage: ['物理', '尖刺', '毒','持续'], detail: '自动射击最近敌人；造成物理尖刺伤害并附加毒系持续伤害和减速。1级强化持续伤害并解锁对单的强毒模式；2级加快射速并每4发射出一次强化箭；3级对已中毒目标追加毒真伤。' },
    rabbit: { category: '新手', tags: ['召唤', '冲刺'], damage: ['物理'], detail: '召唤兔子朝最近的敌人冲刺攻击，主动技能小型爆发；1级增加一只锁最高血量敌方的兔子但降低伤害；2级冲刺更远、伤害增加；3级主动技能持续更久。' },
    springTrap: { category: '新手', tags: ['陷阱', '控制', '减速'], damage: ['物理'], detail: '被动移速+20%；静止0.8秒布置弹簧陷阱，踩中的敌人被弹飞并在落地时受伤；1级提升触发次数、放置上限；2级提升击退距离和伤害；3级附加永久减速。' },
    piranha: { category: '新手', tags: ['锁定', '持续', '减速'], damage: ['物理'], detail: '锁定近处最高血量敌人并持续减速；周期性撕咬，咬痕会提高后续伤害；1级提高基础伤害；2级缩短攻击间隔；3级主动技能额外的咬痕，并加强减速效果。' },
    immortalSword: { category: '新手', tags: ['近战', '蓄力', '剑气'], damage: ['物理'], detail: '近身周期斩击；脱战后蓄力，敌人靠近时释放无限穿透剑气；1级切换静养模式回血；2级缩短蓄力时间，增加伤害；3级增强击退，进一步提升伤害。' },
    musicBomb: { category: '新手', tags: ['召唤', '嘲讽', '爆炸'], damage: ['物理', '爆炸'], detail: '定时获得音乐炸弹，最多存储2颗，场上最多同时存在4颗；放置后吸引敌人并播放音乐，被摧毁时爆炸；1级加快炸弹获取速度；2解锁第二种音乐并提高场上上限至5颗；3级能存储3颗，在入场时获得2颗。' },
    thermalGun: { category: '进阶', tags: ['充能', '射线', '自伤'], damage: ['能量'], detail: '持续积攒热量，敌人越多积攒越快，主动消耗热量朝最高血量敌人发射射线，满热会自伤；1级后取消满热量自伤并改为加速；2级消耗热量后按比例返还；3级能造成范围伤害。' },
    spikeMine: { category: '进阶', tags: ['陷阱', '尖刺', '爆炸'], damage: ['物理', '尖刺', '真实', '爆炸'], detail: '静止布置地雷；踩中后根据剩余尖刺值造成真伤并在消失时爆炸。受伤时原地自动布置一颗地雷（占用上限，20秒冷却）；1级缩短放置时间并提高尖刺值；2级获得备用雷与主动放置能力；3级提高尖刺值并在爆炸时造成眩晕。' },
    gravityBook: { category: '进阶', tags: ['区域', '减速', '聚怪'], damage: ['能量', '真实'], detail: '自动在最高血量敌方的位置布置重力场，造成能量真伤并减速；1级可切换高速模式，加快攻击速度，在随机敌人处布置重力场；2级能吸引非精英敌方；3级扩大范围、提高伤害。' },
    experienceScroll: { category: '进阶', tags: ['增益', '蓄能', '防身'], damage: ['能量'], detail: '自动生成可存储的经验球，经验球攻击近身的敌人；可切换为成长模式，其他武器熟练度获取 ×2，自身移速 -20%；1级增加经验球的生产速度和伤害；2级存储上限提高，经验球击杀敌方立刻返还1个经验球；3级把溢出的熟练度转化为护盾。' },
    lightningRod: { category: '进阶', tags: ['建造', '落雷', '阵地'], damage: ['能量'], detail: '静止建造避雷针，自动落雷伤害周围敌人；1级提高放置上限；2级加快落雷速度并提高伤害；3级增加攻击半径，并在落雷时提高范围内玩家的移速。' },
    iceBurst: { category: '进阶', tags: ['爆炸', '减速', '全方位'], damage: ['冰', '爆炸'], detail: '向六个固定方向投掷冰球，爆炸造成冰伤并减速；1级降低攻击间隔；2解锁五连投掷；3级增加范围、伤害，1.5秒后自动爆炸。' },
    bareHand: { category: '进阶', tags: ['格挡', '反伤', '乱射'], damage: ['物理', '真实'], detail: '每隔一段时间获得白刃，白刃格挡一次接触攻击并反伤；可主动消耗白刃发射大量飞刀；1级加快白刃获取速度；2级增加小刀伤害和数量；3级可以储存两把白刃。' },
    flameCart: { category: '进阶', tags: ['召唤', '冲撞', '环绕'], damage: ['能量', '持续'], detail: '召唤火焰车向玩家移动方向前方冲锋，造成碰撞与持续燃烧；1级可切换绕圈模式；2级提高碰撞伤害；3级在伤害到敌人时概率眩晕。' },
    shadowSpear: { category: '进阶', tags: ['穿透', '冲刺'], damage: ['物理','能量', '尖刺'], detail: '自动发射高穿透的幻影矛；主动技能短距离无敌冲刺；1级增加射弹速度和射程；2级加快技能冷却时间；3级使攻击到的敌人下一次受到伤害提高。' },
    banana: { category: '进阶', tags: ['追踪', '体力'], damage: ['物理'], detail: '投掷追踪回旋镖，击中敌人恢复体力；主动技能立即回复体力；1级缩短攻击间隔；2级提高获取战利品概率；3级提高伤害。' },
    fruitStaff: { category: '老手', tags: ['成长', '爆发'], damage: ['物理', '爆炸'], detail: '生长模式积攒营养和加速，结果模式散落果实并爆炸；主动键切换模式，营养越高爆发越强；1级初始获取大量营养，并减少结果模式的营养消耗；2级提高营养储存上限；3级在营养较低时立刻获取营养。' },
    focusGauntlet: { category: '老手', tags: ['单体', '专注'], damage: ['物理'], detail: '近身单体持续攻击，逐渐提高伤害；范围内敌人越多，单次伤害上限越低；1级可切换远距模式，获得更大的射程；2级攻击敌人附加 40% 减速，持续 0.4 秒；3级提高最高单次伤害上限，缩短增伤间隔。' },
    iceWhisper: { category: '老手', tags: ['吟唱', '减速', '易伤'], damage: ['冰'], detail: '静止吟唱后释放环形冰波，造成易伤、减速；1级加快吟唱；2级施加短暂冻结；3级增加范围和伤害。' },
    evilEntangle: { category: '老手', tags: ['诅咒', '真伤'], damage: ['能量','真实','持续'], detail: '每隔一段时间诅咒目标，使其按当前移速持续受到真实伤害；主动技能对一定范围内所有目标施加诅咒；1级加快技能冷却；2级增加诅咒的基础伤害；3级减少自动攻击的冷却，降低被诅咒目标的接触伤害。' },
    iceStandoff: { category: '老手', tags: ['吟唱', '锁定', '加速', '冰冻'], damage: ['冰','真实'], detail: '短暂吟唱后持续攻击范围内最高血量敌人，同时提高自身移速，范围内敌方越多伤害越低；每次造成伤害会冰冻目标0.2秒，精英减半。1级使得造成的最低伤害有下限；2级对高生命值敌人伤害提高；3级降低吟唱时间，提高持续时间。' },
    colorCandy: { category: '老手', tags: ['撒糖', '随机', '延迟落地'], damage: ['物理', '冰', '毒', '能量'], detail: '向周围抛撒糖果；飞行碰撞或落地后踩中都会造成随机属性伤害；1级获得主动技能，短时间大量铺设糖果；2级自动选择更优属性；3级增加数量与伤害。' },
    deathKnife: { category: '老手', tags: ['积攒', '爆发'], damage: ['能量'], detail: '积攒殒命值，主动消耗全部殒命值对最近敌人造成能量爆发，击杀恢复殒命值和生命值；1级提高殒命值获取效率，入场获得一定殒命值；2级在满殒命值时提高移速并造成双倍伤害；3级斩杀精英目标获得额外收益。' },
    forestBoots: { category: '老手', tags: ['陷阱', '轨迹', '区域'], damage: ['毒', '尖刺'], detail: '移速+10%；移动时留下尖刺丛，对经过的敌人造成伤害和减速；主动技能瞬间眩晕周围非精英敌人3秒，碰触被眩晕者的敌人受伤；1级增加尖刺丛半径和使用次数；2级提高尖刺丛伤害；3级提高尖刺从存在时间。' },
    bloodKnife: { category: '老手', tags: ['自伤', '环形', '回血'], damage: ['物理'], detail: '自动消耗生命发射环形飞刀，击杀时回血；1级低于一定生命值时恢复；2级获得主动技能，消耗HP使得短时间内伤害翻倍；3级提高伤害。' },
    cheatCode: { category: '老手', tags: ['锁定', '秒杀', '无敌'], damage: ['能量','真实'], detail: '锁定数秒后秒杀非精英，或重创精英；受到伤害后短暂无敌；1级降低锁定所需时间；2级获得主动技能，立刻释放3次秒杀/重创；3级无敌时刻的 冷却缩短，在无敌时提高移速，自动攻击改为锁定范围内生命值最高的敌人。' },
    poisonSacBook: { category: '社区', tags: ['召唤', '自爆', '传播'], damage: ['毒', '爆炸', '持续'], detail: '静止吟唱召唤毒胞，毒胞追敌自爆并传播胞毒；被感染的敌人死亡后会变成新的毒胞；1级使感染的敌人受到持续伤害；2级加快吟唱、加快毒胞移速；3级一次召唤2个毒胞。' },
    iceSpikeGun: { category: '社区', tags: ['地面','高频','距离伤害'], damage: ['冰', '物理', '尖刺'], detail: '冰球减速并留下冰刺地，敌人在其中移动会随距离高频受伤；1级使冰球有伤害；2级可切换随机/最远/最近/最高血索敌；3级提高冰刺地的半径和持续时间。' },
    deathDice: { category: '社区', tags: ['随机', '骰子', '防御'], damage: ['物理', '能量', '真实'], detail: '每隔一段时间投骰子，触发重击、骰盾、弹幕、全屏真伤或连锁重投；1级把无效果的骰面换成回血；2级不会掷出当前无效的点数；3级加快攻速。' },
    launcherBox: { category: '社区', tags: ['建造', '阵地', '易伤'], damage: ['物理', '尖刺'], detail: '静止建造发射器，自动向近处敌人发射穿透箭；发射器有生命值并可被敌人攻击；1级增加发射器的建造上限，命中敌人附加易伤；2级提高发射器的生命值和穿透；3级优先瞄准精英并对其额外造成伤害。' },
    necroBook: { category: '社区', tags: ['召唤', '护卫', '格挡'], damage: ['能量'], detail: '击杀积攒魂魄并加速；吟唱召唤跟随玩家的亡灵护卫，护卫近战并替玩家承担远程伤害；消耗30魂魄召唤的护卫会戴维京帽。1级在入场时召唤护卫，并使得溢出魂魄恢复护卫HP；2级提高魂魄上限和伤害；3级可以远程攻击。' },
    durianBox: { category: '社区', tags: ['叠层', '光环', '易伤'], damage: ['物理', '毒', '持续'], detail: '投掷榴莲酥叠加气味，使命中敌人减速并放大；2层起释放毒气场；1级提高伤害和放大倍数；2级附加易伤，并可主动切换随机/最远/最近/最高血索敌；3级增加毒系持续伤害和毒气场半径。' },
    stickyGrenade: { category: '社区', tags: ['投掷', '范围', '延迟'], damage: ['物理', '爆炸'], detail: '向近处随机敌人投掷粘性手雷，一段时间后范围爆炸；1级使得手雷吸引范围内敌方；2级获得主动技能，可让范围内敌人全部粘雷；3级增加伤害和爆炸半径。' },
    colorBalloon: { category: '社区', tags: ['蓄力', '追踪', '爆炸'], damage: ['物理', '爆炸'], detail: '按住主动蓄气后松开，放出追踪气球，遇到敌人造成爆炸伤害并击退；蓄满会原地爆炸并自伤；1级提高气球的移速和击退距离；2级爆炸后带有眩晕效果；3级增加伤害和爆炸半径。' },
    balloonPump: { category: '社区', tags: ['组合', '升空', '自动化'], damage: ['物理', '爆炸'], detail: '单独携带时持续扇形喷气击退敌人；与彩色气球同带时自动吹气球，主动技能升空后大爆炸；1级加快气球吹气速度，增加喷气的距离和伤害；2级爆炸附带多属性真伤，增加喷气距离和角度；3级气球二次爆炸，技能的伤害和击退增加，喷气伤害增加。' },
    iceFireTome: { category: '社区', tags: ['必中', '标记', '能量线'], damage: ['冰', '能量'], detail: '入场为冰模式；自动攻击命中10米内最近/最远敌人并附加冰/火标记，两个不同敌人同时带标记时形成冰火能量线；主动切换模式；标记目标死亡会断开连线，重新挂上后恢复；1级增加能量线的伤害；2级自动攻击附带眩晕；3级增加自动攻击的伤害。' },
    starStaff: { category: '社区', tags: ['分裂', '追踪', '弹幕'], damage: ['物理'], detail: '发射旋转星星弹，命中后向五个方向分裂出碎片；主动技能向五个旋转着的方向各发射三枚星星弹；1级缩短技能冷却，增加星星弹伤害；2级星星弹会在第 4 秒自动分裂，提高攻速；3级让碎片开始追踪。' },
    energyTowerBox: { category: '社区', tags: ['建造', '能量线', '减速'], damage: ['能量'], detail: '静止 3 秒建造能量塔，最多 3 座，达到上限后再次建造会移除最早的一座；玩家在 7.2 米内时与塔形成能量线，持续伤害线上的敌人；1级提高伤害；2级塔会发射穿透光束；3级让线上敌人减速 25%，能量线连接范围和光束索敌范围提高到8米。' },
    symbioticVulture: { category: '社区', tags: ['召唤', '斩杀', '恢复'], damage: ['物理'], detail: '召唤共生秃鹫，锁定玩家 5 米内血量最低的敌人高速追击并持续撕咬；目标已损失生命越多伤害越高，击杀有概率为玩家回血；1级提高移速；2级提高伤害；3级增强回血效果。' },
    bloodGlory: { category: '社区', tags: ['反击', '全方位', '尖刺'], damage: ['能量', '尖刺'], detail: '每当你损失生命值，向周围 12 个方向发射细长光芒，对敌人造成能量尖刺伤害，每束独立结算；主动技能持续烧血 5 秒，期间光芒伤害×1.5。1级增加光束的范围和伤害；2级使技能结束后回血，3级低血量时提高自然恢复。' },
    scavengerCrown: { category: '社区', tags: ['召唤', '成长', '协同'], damage: ['毒', '物理', '尖刺', '爆炸'], detail: '入场或每过一段时间召唤拾荒猴，会自动投掷竹矛或竹制雷管；玩家靠近后开始跟随；1级降低拾荒猴刷新时间；2级降低拾荒猴攻击间隔；3级获得主动技能，短时间提高跟随的拾荒猴的攻速。' },
    spiderTowerBox: { category: '社区', tags: ['建造', '支援', '成长'], damage: ['毒'], detail: '在地图正中心建造蜘蛛塔，建成后主动发送信号切换喷丝、狙杀或蜕壳模式；蜕壳积累新生强化后续攻击；1级减少建造时间；2级再次减少建造时间；3级初始获得1点新生。' },
    frostCannon: { category: '社区', tags: ['蓄力', '贯穿', '冰冻'], damage: ['冰', '能量'], detail: '按住蓄力积攒凝结核，松开后向移动方向释放贯穿寒霜光线；凝结核越多，光线越宽、越远、伤害越高；1级光线造成冰冻；2级提高凝结核上限，蓄力时提高移速；3级额外附加能量伤害。' },
    outlawShotgun: { category: '社区', tags: ['成长', '散弹', '穿透'], damage: ['物理'], detail: '朝最近的敌人发射扇形散弹；本局每50击杀获得增加1颗弹丸；1级增加子弹伤害；2级概率暴击，随击杀数提高暴击率；3级增加散弹伤害，获得主动技能，让下一轮散弹穿透提升至5。' },
    mudRoller: { category: '社区', tags: ['弹射', '分裂', '爆炸'], damage: ['物理', '爆炸'], detail: '向最近敌人释放缓慢泥滚球，命中后范围爆炸，并向速度方向两侧分裂出更小的泥滚球；1级缩短攻击间隔；2级提高初始爆炸伤害；3级提高初始爆炸半径。' },
    baseballBat: { category: '社区', tags: ['击退', '贯穿', '防御'], damage: ['物理'], detail: '主动技能将1.2米内最近的非精英敌人高速击飞，使其撞伤沿途敌人并落地重击；对精英只造成伤害；技能冷却期间受到的伤害降低20%；1级增加范围；2级缩短冷却，未命中时额外缩短冷却；3级提高碰撞和落地伤害。' },
    fleshPillar: { category: '熔炼', tags: ['近战', '爆发', '群爆'], damage: ['物理', '冰', '毒', '爆炸'], detail: '6米内敌人死亡时积攒血肉原料；挥棒造成物理/冰/毒三段伤害，主动技能消耗血肉原料发射会爆炸的血肉弹；1级在入场时获得少量血肉原料；2级增加血肉弹的爆炸半径；3级降低自动攻击的冷却，提高血肉弹的伤害。' },
    undertaker: { category: '熔炼', tags: ['复活', '穿透', '自伤'], damage: ['能量', '真实'], detail: '每 4.8 秒失去 1HP；每秒发射缓慢、高穿透的灵魂球造成能量真实伤害；主动静止吟唱建造墓碑，受致命伤时传送到墓碑复活；1级增加灵魂球的伤害；2级增加复活时的HP；3级增加生命恢复和灵魂球伤害。' },
    chimera: { category: '熔炼', tags: ['召唤', '协同', '格挡'], damage: ['能量', '尖刺'], detail: '每存在一只幻造兽，玩家生命上限 -5；主动召唤幻造兽，幻造兽跟随玩家并自动发射高穿透幻造尖刺，每次射击后向随机方向跳跃；1级增加幻造兽生命值；2级增加幻造兽造成的伤害；3级加快幻造兽的攻速。' },
    corruptedMushroom: { category: '熔炼', tags: ['成长', '陷阱', '减速'], damage: ['毒'], detail: '地图上生成菌群，停留收集获得菌丝之力；主动放置腐化蘑菇林，持续减速并每秒造成随菌丝之力提高的毒系伤害；1级提高地图上菌群数量，并增加腐化蘑菇林的持续时间；2级缩短收集时长；3级增加腐化蘑菇林范围，初始获得菌丝之力。' },
    oscillationSafe: { category: '熔炼', tags: ['随机', '弹射', '大奖'], damage: ['物理', '爆炸'], detail: '四位密码槽每秒随机变化，匹配内置密码时开启并获得大量遗迹银币；自动投掷会弹射的铜币，主动技能投出大量铜币；1级提高铜币速度；2级提高铜币伤害和弹射次数；3级使铜币弹射多次后爆炸。' },
    waterShuriken: { category: '熔炼', tags: ['追踪', '易伤', '成长'], damage: ['冰', '尖刺'], detail: '自动向移动方向发射追踪飞水手里剑，数量随时间增长；主动技能召唤巨大手里剑，停止手里剑自动攻击并让移速×2；1级提高手里剑伤害；2级提高初始数量；3级手里剑附加易伤。' },
    shardPlate: { category: '熔炼', tags: ['弹幕', '恢复'], damage: ['物理', '尖刺'], detail: '每秒向5.5米内随机敌人投掷瓷盘，命中或到期后裂成瓷片；主动技能消耗背包中的回味回血并短暂加速；1级增加分裂瓷片的数量；2级增强技能恢复量和减少冷却；3级瓷盘附带眩晕。' },
    doubleDrama: { category: '熔炼', tags: ['传送', '爆炸', '距离'], damage: ['能量', '爆炸'], detail: '放置无生命值、无仇恨的面具傀儡，最长存在60秒；再次使用主动在当前位置引爆能量爆炸并传送回傀儡。爆炸半径和伤害随玩家与傀儡的距离提高；1级降低冷却；2级在傀儡存在时提高奔跑速度，并把傀儡存在时间延长至80秒；3级强化爆炸伤害和半径。' },
    aromaTornado: { category: '熔炼', tags: ['弹幕', '弹射', '漩涡'], damage: ['能量'], detail: '每秒发射撞墙反弹的香味龙卷；每40秒获得1个回味；主动技能在6米内最高血量敌人处生成吸引敌人的香味漩涡；1级降低技能冷却；2级提高龙卷的速度和穿透；3级增加技能的持续时间、半径、伤害。' },
    psychicBow: { category: '熔炼', tags: ['贯穿', '治疗'], damage: ['能量', '尖刺', '爆炸'], detail: '每0.5秒在脚下留下持续2秒的能量弦，玩家离开弦心时弦被拉开；距离超过0.6米后念力矢朝弦心发射，贯穿敌人并治疗经过的己方造物。1级解锁主动技能：暂时让念力矢一次发射5发；2级提高伤害；3级提高弹速，并让自然消失的能量弦产生范围爆炸。' },
    stickyBallBook: { category: '熔炼', tags: ['召唤', '感染', '正反馈'], damage: ['物理'], detail: '静止吟唱1.5秒召唤活化粘球，粘球自动追击最近的敌人，接触敌人时持续造成物理伤害。粘球击杀敌人后会生成新的粘球；1级提高粘球生命；2级提高伤害并附加减速；3级对低生命敌人造成额外伤害。' },
    starCoreArmor: { category: '熔炼', tags: ['追踪', '形态切换', '反伤'], damage: ['物理', '真实'], detail: '游核模式：星核会在玩家6米内智能索敌追踪目标，碰撞造成物理伤害。可切换星铠模式：星核返回玩家后化为护甲，降低受到的伤害并以物理真伤反弹、眩晕攻击者；1级提高游核伤害和眩晕；2级提高加速度和反伤；3级缩短切换冷却并增加生命上限。' },
    missingNo: { category: '熔炼', tags: ['混乱', '弹幕', '传送'], damage: ['物理', '毒', '冰', '能量', '真实'], detail: '地图上会周期出现混乱的纯色条纹；每2.5秒在远处生成大量随机颜色光球，光球朝玩家移动并穿透经过的敌人，造成随机属性真实伤害；主动技能随机传送到地图任意位置，冷却100秒。1级增加光球数量；2级提高伤害；3级光球附加眩晕。' }
  };
// 所有武器图鉴描述文本
const WEAPON_CODEX_TEXT = {
  "arcane": {
    "passive": "无。",
    "auto": "每0.2秒发射一个随机方向的奥术法球，法球追踪随机目标，距离越近越可能选为目标。奥术法球命中目标时造成13点能量真实伤害。",
    "active": "熟练2解锁。",
    "levels": [
      "奥术法球转向角速度增加25%，奥术球的伤害提高至16.",
      "可切换专注模式，每0.6秒发射一个奥术尖刺，穿透为8点（最多命中8个敌人），弹速+50%，伤害和类型不变。命中首个敌人后将沿直线飞行。切换冷却1秒。",
      "击中任意目标都有50%造成眩晕0.6秒。"
    ]
  },
  "poisonBow": {
    "passive": "无。",
    "auto": "对10米内最近的敌方每隔0.7秒射出一发穿透3的弓箭，造成19点物理尖刺伤害，附加不可叠加的毒系持续伤害（每0.7秒造成4点毒系持续伤害，持续1.5秒）并在持续伤害期间减速15%。",
    "active": "熟练1解锁",
    "levels": [
      "毒的持续时间延长至3秒，伤害提高至6点。主动释放：切换强毒模式，箭矢无视其他单位直接攻击血量最高的敌方单位，持续伤害层数可以叠加，最高20层，每次命中刷新持续时间，穿透降为1。切换冷却1秒。",
      "攻击间隔缩短为0.6秒。非强毒模式下，每4次攻击发射一支穿透8，弹速更快的弓箭。强毒模式下，每4次攻击发射一支叠3层毒的箭矢。",
      "箭矢命中处于中毒的目标额外造成6点毒系真实伤害。"
    ]
  },
  "rabbit": {
    "passive": "入场时召唤一只永久存在的兔子。",
    "auto": "每0.5秒兔子会朝距离玩家最近的敌人极高速冲刺4米，并伤害一切沿途的敌人，造成24点物理伤害。如果没有攻击目标则静止。",
    "active": "所有兔子的攻击冷却减半，并且伤害×1.5，持续5秒。技能冷却16秒。",
    "levels": [
      "兔子数量+1，第二只会朝全场血量最高的敌人冲刺。兔子的伤害变为16点。",
      "兔子冲刺距离增加至5米，造成的伤害增加至24点。",
      "主动技能持续时间延长至8秒。"
    ]
  },
  "springTrap": {
    "passive": "携带弹簧鞋，移动速度+20%。",
    "auto": "无。",
    "active": "静止0.8秒布置一个边长1米的弹簧陷阱。弹簧陷阱触发时会弹飞范围内的所有敌人，0.6秒弹飞时间内击退1.6米，精英0.3秒弹飞时间内击退0.8米；对非精英造成24物理伤害，精英造成48物理伤害。陷阱攻击冷却0.6秒。每次触发只消耗1次使用次数，陷阱能触发3次。场上最多同时存在4个弹簧陷阱，否则会解除最开始放置的弹簧陷阱。",
    "levels": [
      "陷阱可触发次数+1，陷阱可放置的最大上限+1",
      "击退距离×1.25。对非精英敌人伤害增加至36，对精英敌人伤害增加至72.",
      "陷阱的边长增至1.2米。造成伤害时附加永久的减速25%效果。"
    ]
  },
  "piranha": {
    "passive": "无。",
    "auto": "锁定10米内当前血量最高的敌方单位，使其移速降低50%，并且每0.5秒受到(22+2×咬痕层数)点物理伤害，直到目标死亡会重新锁定。锁定目标期间，该目标每次受到食人鱼的伤害后，叠加一层咬痕，单个目标最多叠加10层，切换锁定目标会失去所有咬痕。目标离开10米范围解除锁定并使食人鱼重新锁定目标。",
    "active": "重新选择当前10米内当前血量最高的敌方单位，如果锁定的已经是10米内血量最高的敌方单位，则锁定10米内随机的目标，如果没有其他可选目标，技能无效果。技能冷却1秒。",
    "levels": [
      "伤害公式变为(30+2×咬痕层数)",
      "攻击间隔缩短至0.4秒",
      "主动锁定技能会对新锁定的目标附加2层咬痕。锁定的目标移速降低增至75%。"
    ]
  },
  "immortalSword": {
    "passive": "当1.6米内无敌人时自动开始蓄力，累积4秒后变为蓄力状态。蓄力状态下当1.6米内有敌人出现时，对该敌人方向释放一道无限穿透、无限距离的高速剑气，对沿途的敌人造成97点物理真实伤害。",
    "auto": "每0.4秒对1.6米内最近的敌方造成23点物理尖刺伤害，并附加减速30%，持续0.5秒。",
    "active": "熟练1解锁",
    "levels": [
      "可切换静养状态：停止永生剑的所有攻击（包括蓄力状态），自然生命值恢复+1/s，最小切换间隔3秒。",
      "蓄力时间缩短至3秒。自动攻击造成的伤害增至29。",
      "蓄力状态的剑气造成1米击退效果，对精英减半。自动攻击造成的伤害增至34。"
    ]
  },
  "musicBomb": {
    "passive": "每5.6秒获得1颗音乐炸弹（陷阱），最多存储2颗，场上最多同时存在4颗，超出时最早放置的炸弹立即引爆，达上限时不启用冷却。放置后的音乐炸弹会吸引敌人并播放音乐，玩家靠近时音量提高、远离时减弱。",
    "auto": "无。",
    "active": "原地放置1颗音乐炸弹。音乐炸弹生命值25，非BOSS的敌方会将音乐炸弹视为玩家，被敌方摧毁时造成半径4米的64-32点物理爆炸伤害，该伤害随距离线性递降。",
    "levels": [
      "音乐炸弹的冷却降低至4.8秒。",
      "音乐炸弹的音乐种类更多了。伤害增加至80-40，场上同时存在上限提高至5颗。放置时会优先选择场上数量较少的音乐。",
      "音乐炸弹存储上限+1，玩家入场或复活时立即获得2颗音乐炸弹。"
    ]
  },
  "thermalGun": {
    "passive": "每0.5秒获得（16+半径6米内敌人数）点热量，最多存储200点热能，到达满能量时自身每0.5秒受到1点自伤。热量在死亡时保留。",
    "auto": "无。",
    "active": "热能枪有热能时，消耗所有热能可以发射必中的热能射线，瞄准6米内生命值最高的敌方目标，对命中的单体目标造成当前热量值的能量伤害。没有目标或热量时使用技能不会触发任何效果。",
    "levels": [
      "满能量时不再受到伤害，反而提高10%移动速度。",
      "发射后的0.5秒返还20%上次发射消耗的热能。",
      "命中目标时对半径2米的敌人造成该次伤害20%的能量伤害。"
    ]
  },
  "spikeMine": {
    "passive": "受到伤害时，原地布置一颗尖刺地雷（会占用上限），冷却20s。",
    "auto": "无。",
    "active": "静止2秒原地布置一个尖刺地雷陷阱（陷阱），有150尖刺值，敌人碰到时，若尖刺地雷的尖刺值高于该敌剩余HP，则造成等同于其剩余HP的物理尖刺真实伤害，并扣除等量尖刺值；反之，造成等同于剩余尖刺值的物理尖刺真实伤害，同时尖刺地雷消失。尖刺地雷消失时，造成范围3米的48-24物理爆炸伤害，该伤害随距离线性递减。场上最多存在5颗尖刺地雷，否则最早放置的会消失。",
    "levels": [
      "放置地雷的时间缩短至1.6秒，尖刺值提高至200",
      "改为静止时自动开始计时，静止1.6秒准备一颗备用地雷；移动只会暂停计时，不会清空进度。原来的主动释放改为：当有备用地雷时，立刻消耗一颗，原地布置一颗地雷。最多储存2颗备用地雷。",
      "尖刺值提高至240。爆炸造成伤害时眩晕范围内非精英敌人0.8秒。"
    ]
  },
  "gravityBook": {
    "passive": "无。",
    "auto": "每秒对7.2米内血量最高的敌人立即创造一个持续4秒的半径2.7米的重力场，并立即对范围内的敌人造成立即的12点能量真实伤害，重力场内的敌方减速25%。",
    "active": "熟练1解锁",
    "levels": [
      "减速效果提高至33%。可切换高速吟唱模式，每0.5秒锁定7.2米内随机一名敌人并以其位置释放重力场，但是只能持续3秒，伤害×0.5，切换间隔1秒。",
      "布置重力场时，所有范围内的敌方目标立即朝场心方向吸引，吸引距离为到场心的距离/4，精英免疫重力场吸引。",
      "重力场半径扩大至3.6米，伤害提高至20。"
    ]
  },
  "experienceScroll": {
    "passive": "每0.5秒产生一个小经验球环绕在自身周围，最多储存12个。",
    "auto": "当有敌人距离自己1.8米以内时，快速消耗小经验球以高速命中1.8米内的随机目标，造成12点能量伤害。",
    "active": "可切换为成长模式，其他武器获得熟练度×2，但自身移速降低20%。切换冷却1秒。",
    "levels": [
      "小经验球产生的冷却变为0.4秒，伤害提高至15。",
      "小经验球的存储上限提高至24个。小经验球击杀敌方目标时立即获得1个小经验球。",
      "小经验球伤害提高至18，经验卷轴溢出的熟练度能按10%比例转化为自身的护盾，上限为生命上限的25%。"
    ]
  },
  "lightningRod": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止2秒，建造一个避雷针（陷阱），生命值60。避雷针每隔随机1至3.2秒释放一个落雷，对范围3.6米的所有敌人造成40-20点能量伤害，该伤害随着距离线性递减。场上最多存在3个避雷针，否则最早建造的避雷针消失。",
    "levels": [
      "避雷针放置上限+1",
      "落雷攻击间隔改为1至2.4秒，新建的避雷针伤害增加至50-25。",
      "新建的避雷针范围增加至4.2米。当玩家处于落雷范围内时，玩家获得20%移速提升，持续1.5秒。"
    ]
  },
  "iceBurst": {
    "passive": "无。",
    "auto": "每1.5秒向6个固定方向各发射一个寒冰爆裂球，遇到敌人造成半径2.4米的爆炸，造成24-12点冰系爆炸伤害，该伤害随距离线性递减，并对范围内造成伤害的目标减速15%，持续2秒。",
    "active": "熟练2解锁",
    "levels": [
      "攻击间隔降低至1.3秒。",
      "获得主动技能：立刻朝最近的敌方的方向在1s内连续投掷5发寒冰爆裂球（每0.2秒1发），投掷过程中方向不变。冷却30秒。",
      "伤害增加至28-14，爆炸半径增加至2.7米。即使没有碰到敌人，射出1.5s后自动爆炸（包括主动技能）。"
    ]
  },
  "bareHand": {
    "passive": "每6秒获得一个白刃，最多持有1个。持有白刃时，当受到敌人的接触伤害，消耗一个白刃，免疫此次伤害并以被免疫伤害的2500%作为物理真实伤害返回攻击者（若该次伤害为0则返回0，不消耗）。",
    "auto": "无。",
    "active": "当持有白刃时可释放，消耗一个白刃，并且每0.1秒朝随机方向发射10支穿透为2的小刀，小刀每次造成15点物理伤害，持续0.8秒，持续期间不可再次释放此技能。",
    "levels": [
      "获得白刃的冷却-1秒。",
      "主动技能的小刀的伤害变为18点，持续时间+0.2秒。",
      "持有白刃的最大数量+1。"
    ]
  },
  "flameCart": {
    "passive": "进入战斗后召唤火焰车",
    "auto": "火焰车的目的地锁定在玩家操作方向前3.5米的位置，火焰车撞到敌方后造成34点能量伤害，并附加每秒6点能量持续伤害，持续3秒，最多叠加一层。",
    "active": "熟练1解锁",
    "levels": [
      "可切换模式：绕圈模式，目的地在离玩家4米外的圆周上逆时针以15m/s移动。切换间隔2秒。",
      "碰撞伤害提高至40点。",
      "火焰车伤害到的敌人有40%眩晕1秒，精英减半。"
    ]
  },
  "shadowSpear": {
    "passive": "无。",
    "auto": "每0.7秒朝10米内距离玩家最近的敌人发射幻影矛，穿透6，对敌人造成27点能量尖刺伤害。",
    "active": "朝操控方向在0.2秒内移动4米，期间不受任何伤害，对沿途的敌人造成99点物理尖刺伤害。冷却20秒。",
    "levels": [
      "幻影矛的射弹速度提高25%。",
      "技能冷却缩短至16秒。",
      "幻影矛造成伤害时，使敌人下一次受到的伤害×1.25。"
    ]
  },
  "banana": {
    "passive": "奔跑速度×1.1",
    "auto": "每0.7秒向12米内距离玩家最近的敌人发射追踪敌人的香蕉回旋镖，对击中的敌人造成33点物理伤害，穿透1。击中敌人时立即为玩家恢复2点体力。",
    "active": "立即恢复50点体力。冷却15秒。",
    "levels": [
      "攻击冷却缩短为0.6秒。",
      "敌人掉落战利品的概率×1.2",
      "香蕉回旋镖的伤害提高至41点。"
    ]
  },
  "fruitStaff": {
    "passive": "初始为生长模式。生长模式下被动效果：每0.5秒+1营养，移动速度提高12%，至多存储32点营养。",
    "auto": "结果模式下自动攻击：每0.5秒会在半径0.5米内随机散落1个果度为当前营养的果实，随后营养-2。果实掉落后在1.5秒后爆炸，基础爆炸半径1.6米，每点果度额外增加0.1米，造成1到0.5倍果度的物理爆炸伤害，该伤害随距离线性衰减。",
    "active": "切换生长模式和结果模式，切换间隔1秒。",
    "levels": [
      "初始获得30点营养。每次散落果实营养只-1。",
      "营养存储上限增加至40点。",
      "营养低于30时，立即获得10点营养，冷却30秒。"
    ]
  },
  "focusGauntlet": {
    "passive": "无。",
    "auto": "对半径1.8米内最近的单体敌人每0.2秒造成一定物理伤害。单次伤害从15开始，每秒+3，最多24。范围内超过1个敌人时，每多1个敌人，单次伤害上限-3。",
    "active": "熟练1解锁",
    "levels": [
      "主动释放：切换为远距模式，半径变为2.7米，切换冷却1秒，切换不重置当前伤害。",
      "攻击使得敌人减速40%，持续0.4s",
      "最高每次伤害可达到30。伤害增加间隔从每秒减少至每0.5秒"
    ]
  },
  "iceWhisper": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止吟唱0.8秒，然后发出一个扩散的环形波，最远6米，对所有敌方造成24-12点冰系伤害，该伤害随距离线性衰减，造成伤害之后减速25%易伤25%持续5秒，重复叠加只刷新持续时间，不能叠加效果。吟唱过程会被主动位移和敌方攻击打断。吟唱结束后才可以再次吟唱。冷却1.2秒。",
    "levels": [
      "吟唱只需0.6秒。",
      "敌方受到环形波的伤害则冻结0.8秒，精英减半。",
      "范围扩大至7米，伤害增至32-16。"
    ]
  },
  "evilEntangle": {
    "passive": "无。",
    "auto": "每1.6秒立即诅咒5米内的随机未被诅咒的目标。带有诅咒的敌方目标每秒受到（当前实际移速×10）的能量真实持续伤害，持续时间无限。",
    "active": "立刻对6米内的所有敌方目标施加诅咒，冷却时间30秒。",
    "levels": [
      "主动技能的冷却降低至25秒。",
      "被诅咒的目标改为每秒受到（6+移速×10）的能量真实持续伤害。",
      "自动攻击的冷却降低为1.3秒。被诅咒的敌方对玩家造成的接触伤害-1。"
    ]
  },
  "iceStandoff": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止0.7秒吟唱，之后每0.2秒对4米内此时生命值最高的敌人造成24点冰系真实伤害，并冰冻目标0.2秒（精英减半），自身移速提高20%，持续5秒。4米范围内每有一个敌方单位，该伤害-1，伤害最低为1。",
    "levels": [
      "每次造成的伤害最低为16点。",
      "对生命值大于100的单位造成伤害×1.5。",
      "吟唱时间缩短至0.5秒，持续时间+1秒。"
    ]
  },
  "colorCandy": {
    "passive": "无",
    "auto": "每秒向周围0-2.8米随机方向和距离撒下12个多彩糖果。多彩糖果存在5秒，当敌人踩到多彩糖果时，受到11-13点随机类型（物理，冰系，毒系，能量）的伤害。",
    "active": "熟练1解锁",
    "levels": [
      "获得主动技能：在2秒内攻击冷却降低至0.2s。技能冷却20秒。",
      "多彩糖果在伤害敌人时会自动变为能伤害到该敌人的最高伤害的（物理，冰系，毒系，能量）属性。",
      "每次撒出14个糖果。伤害提高至13-15点。"
    ]
  },
  "deathKnife": {
    "passive": "每0.5秒累积18点殒命值，上限200点。",
    "auto": "无。",
    "active": "当殒命值≥80时可释放，消耗所有殒命值，对6米内最近的敌方立刻造成等同于殒命值的能量伤害。若该伤害击杀敌方，立即获得60殒命值，并恢复1HP。没有目标则技能不会触发任何事件。",
    "levels": [
      "每0.5秒获得的殒命值提高到24。玩家入场和复活立刻获得60殒命值。",
      "殒命值达到200时，移速提高20%，且下一次殒命刀的攻击造成2倍伤害。",
      "斩杀精英敌人额外恢复40殒命值和2HP。"
    ]
  },
  "forestBoots": {
    "passive": "移动速度提高10%。",
    "auto": "每0.5秒留下一个半径0.3米的尖刺丛，走到尖刺丛上的敌人立刻受到16毒系尖刺伤害，并对该敌人减速20%持续2s，每个尖刺丛最多能使用6次，用完消失，且最多存在3秒。",
    "active": "瞬间眩晕半径4米内的所有非精英敌人3秒；被眩晕敌人接触到的其他敌人受到16点毒系尖刺伤害。对精英敌人和BOSS完全无效。冷却25秒。",
    "levels": [
      "尖刺丛的半径增大至0.4米，使用次数变为8次。",
      "尖刺丛的伤害提高至19。",
      "尖刺丛存在时间提高至4秒。"
    ]
  },
  "bloodKnife": {
    "passive": "无。",
    "auto": "每1.5秒造成2点自伤，并向周围发射等间隔的24发快速射弹，对受攻击的敌方造成24点物理尖刺伤害。当射弹击杀敌方时，为玩家恢复1HP。低于15HP时不释放自动攻击。",
    "active": "熟练2解锁",
    "levels": [
      "生命值低于15时立刻恢复10HP，冷却20s。",
      "获得主动技能：对自己造成10点自伤，然后鲜血飞刀的伤害翻倍，持续10秒。冷却10秒。",
      "鲜血飞刀的伤害提高至28点。"
    ]
  },
  "cheatCode": {
    "passive": "受到伤害后无敌并免疫所有debuff，持续3秒，该被动冷却30秒。",
    "auto": "锁定8米内一个随机敌人，持续2.4秒后，若为非精英，将其秒杀；若为精英敌人，对其造成240点能量真实伤害，造成伤害后重新随机锁定。",
    "active": "熟练2解锁",
    "levels": [
      "锁定时间缩短至2.1秒",
      "获得主动技能：立即造成3次自动攻击的效果。冷却20秒。",
      "被动效果的冷却缩短至25秒，并且持续期间移速提高20%。自动攻击会瞄准范围内生命值最高的目标。"
    ]
  },
  "poisonSacBook": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止吟唱2秒，召唤一个毒胞。毒胞会缓慢朝最近的敌人靠近，1.2米内存在敌人时预爆，再等待1秒后爆炸，对范围3.2米的所有敌人造成40到20点毒系爆炸伤害，该伤害随距离线性衰减，并附加胞毒状态。胞毒状态的敌人死亡后变成一个毒胞。",
    "levels": [
      "胞毒状态下的敌人每秒受到2点毒系持续伤害。",
      "增加毒胞的移动速度50%，并使得吟唱只需要1.5秒。",
      "一次吟唱召唤2个毒胞。"
    ]
  },
  "iceSpikeGun": {
    "passive": "无。",
    "auto": "每0.5秒朝8米内随机目标的方向发射一个冰球，使其减速25%，持续1秒。随后创造一片半径1.8米的冰刺地，范围内的敌人每移动0.1米（包括击退/吸引等强制位移）受到1点物理尖刺伤害，持续2秒。多个冰刺地的伤害不会重复叠加。",
    "active": "熟练2解锁。",
    "levels": [
      "冰球射弹带有20点冰系真实伤害。",
      "主动释放：可轮流切换瞄准8米内随机/最远/最近/最高血量的目标。击中目标立即产生1米的击退，对精英敌人击退减半。",
      "冰刺地持续时间延长至2.5s，冰刺地半径增加至2.2米"
    ]
  },
  "deathDice": {
    "passive": "无",
    "auto": "每2秒随机产生以下6种效果中的一种：1点：无效果；2点：对2米内生命值最高的敌方造成200点物理伤害，不存在敌方则无效果；3点：对自身造成2点真实伤害，可致死，然后获得一个免疫所有伤害的一次性护盾，该护盾最多只能存在一个；4点：向周围发射16发快速射弹，每发造成25物理伤害；5点：10米内所有敌方受到15点物理真实伤害；6点：再投2次，不会出现6点。",
    "active": "无。",
    "levels": [
      "1点的效果替换为恢复3点生命值。",
      "满生命值时不再投出1点。2米内没有敌方时不再投出2点。当持有护盾时不再投出3点。",
      "攻击间隔缩短至1.6秒。"
    ]
  },
  "launcherBox": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止1.5秒，原地建造一个发射器（陷阱）。发射器血量30，每0.8秒向8米内最近的敌方方向发射穿透4的弓箭，造成10点物理尖刺伤害。最多同时存在4个发射器，否则最早建的发射器消失。熟练3级时优先瞄准6米内最近的精英。",
    "levels": [
      "发射器上限+1；发射器命中的敌人附加12%易伤，持续5秒。",
      "新建的发射器生命值提高至40，穿透提高至5。",
      "发射器优先瞄准6米内最近的精英；对精英级敌人造成伤害+10"
    ]
  },
  "necroBook": {
    "passive": "每死去一个敌方目标立刻积累1点魂魄，每点魂魄使移动速度提高0.6%，魂魄上限20。",
    "auto": "无。",
    "active": "静止并吟唱2秒，消耗所有积累的魂魄在自身半径1米内召唤一个亡灵护卫，血量为（5+0.5×消耗魂魄数），近战伤害为（18+0.5×消耗魂魄数），近战伤害类型为能量。亡灵护卫会完全跟随玩家移动，并把玩家受到的远程伤害转移给亡灵。亡灵护卫受到的非真实伤害减半，并每0.8秒自动朝距离玩家2.4米内最近的敌方单位半圆形斩击，攻击半径2.4米，伤害半圆内所有的敌方单位。亡灵护卫只能存在一个，召唤新的会让旧的消失。",
    "levels": [
      "入场时立刻召唤一个消耗灵魂数为10的亡灵护卫（单局只生效1次）。亡灵护卫存在时，溢出上限的魂魄每点能立即恢复亡灵护卫1点HP。",
      "魂魄上限提高至30。新召唤的亡灵护卫的近战伤害提高为26+0.8消耗魂魄数。",
      "亡灵护卫获得远程能力，当2.4米内不存在敌方，每0.8秒朝8米内最近的敌方方向一次发射3发散射15°的穿透3的弓箭，每次伤害等于近战伤害的1/4，类型为能量，和近战共享CD条。"
    ]
  },
  "durianBox": {
    "passive": "无。",
    "auto": "每0.6秒朝8米内最近的敌人丢出一个榴莲酥，击中的敌人受到10点物理伤害，并附加1层榴莲气味状态。敌方拥有榴莲气味状态时体型×1.1，速度×0.8，拥有2层榴莲气味及以上时，释放半径2.8米的榴莲气场，敌方处于榴莲气场内就会附加榴毒状态。榴毒状态下每0.5秒受到6点毒系持续伤害，不可叠加。榴莲气味持续6秒，最多3层；气场对携带者自身也生效；榴毒刷新持续时间。",
    "active": "熟练2解锁。",
    "levels": [
      "投掷更大的榴莲派，伤害提高至14，拥有榴莲气味状态的敌方体型变为×1.2。",
      "按主动键可轮流切换瞄准8米内随机/最远/最近/最高血量的目标。榴毒状态附加20%易伤。",
      "榴毒状态下的毒系持续伤害增加到8点。榴莲气场半径扩大至3.2米。"
    ]
  },
  "stickyGrenade": {
    "passive": "无。",
    "auto": "每1.6秒朝5米内的随机敌人投掷一颗手雷，手雷会吸附在敌人身上，并且在1秒后爆炸，爆炸半径3米，造成50-25的物理爆炸伤害，伤害随距离线性递减。如果粘上的敌人消失，手雷会留在原地，并继续计时，1秒后原地爆炸；多颗手雷独立结算。",
    "active": "熟练2解锁",
    "levels": [
      "自动攻击扔出的手雷粘上敌人的瞬间，吸引3米内所有的敌方离中心距离/3，对精英吸引距离减半。",
      "自动攻击冷却缩短至1.4秒。获得主动技能，半径5米内的敌人全部附加上粘性手雷，冷却45秒。",
      "手雷伤害增加至60-30。"
    ]
  },
  "colorBalloon": {
    "passive": "无。",
    "auto": "无。",
    "active": "按住2秒后进入可释放状态；在2.0–2.99秒之间松开则放出气球，气球朝当前最近的敌方方向缓慢飞去（无敌人时朝玩家面朝方向飞行），0.1米内存在敌方单位时爆炸，造成范围(1.2+按压秒数)米的52-26点物理爆炸伤害，该伤害随着距离线性衰减，并造成1米的击退效果，击退对精英减半。按住不足2秒无效果；按满3秒则立刻以自身为中心爆炸，并对玩家造成5点自伤。",
    "levels": [
      "气球移速提高50%。击退距离从0.8米增加至1米。",
      "气球爆炸先击退，再眩晕被击退的敌人0.8秒；精英眩晕时间减半。",
      "伤害提高至64-32，爆炸基础半径提高至1.8。"
    ]
  },
  "balloonPump": {
    "passive": "当同时携带武器彩色气球时：每2秒自动吹气并释放一个气球（相当于按住2秒），彩色气球的主动释放能力取消。",
    "auto": "当不携带武器彩色气球时：每0.3秒朝最近的敌方方向喷气（扇形），喷气角度±15°，喷气距离2.4米，对范围内所有敌方造成11点能量伤害，攻击击退敌方0.2米，对精英效果减半。",
    "active": "当同时携带武器彩色气球时才可使用：立刻吹一个气球升空3秒，期间不受任何方式的伤害和减益，且停止仅玩家自身的攻击，移速提高25%，3秒后气球爆炸，对4米内的敌方造成100-50点随距离递减的物理爆炸伤害，击退2米，精英减半，技能冷却30秒。",
    "levels": [
      "彩色气球吹气时间只需1.5秒，效果相当于原本吹2.5秒的气球。或自动攻击的喷气距离增至2.8，伤害提高至13。",
      "彩色气球造成伤害时额外附加3点冰系，3点毒系，3点能量真实伤害。或自动攻击的喷气距离增至3.2，喷气角度变为±22°。",
      "彩色气球爆炸后会在0.3秒后产生一个原伤害25%的等范围爆炸（能再次触发熟练2效果和击退）。技能的爆炸伤害提高至120-60，击退距离提高至2.4米。或自动攻击的伤害提高至19。"
    ]
  },
  "iceFireTome": {
    "passive": "入场时进入冰模式。若同时存在冰标记和火标记，且不在同一个敌人上，两个标记之间形成冰火能量线；线每0.5秒对除两个标记目标外的线上敌人造成8点能量伤害和8点冰系伤害。",
    "auto": "冰模式：每秒立即命中10米内最近敌人，造成24点冰系伤害，并为最新命中的敌人附加冰标记。火模式：每秒立即命中最远敌人，造成24点能量伤害，并为最新命中的敌人附加火标记。",
    "active": "在冰模式和火模式之间切换，冷却1秒；切换不重置自动攻击计时。",
    "levels": [
      "能量线的能量和冰系伤害各提高至10点。",
      "自动攻击命中的敌人眩晕0.4秒，精英减半。",
      "自动攻击伤害提高至32点。"
    ]
  },
  "starStaff": {
    "passive": "无。",
    "auto": "每1.2秒朝距离玩家最近的敌方发射一枚旋转星星弹，命中造成24点物理伤害，并向5个彼此相隔72°的方向分裂5枚星星碎片，碎片造成10点物理伤害。碎片不能命中被该星星弹命中的目标；星星弹未命中不会分裂。",
    "active": "朝5个方向各发射3枚星星弹，方向彼此相隔72°；同一方向的3连发逐发顺时针偏转24°，因此一次技能共覆盖15个间隔24°的方向，3枚沿各自方向依次错开0.5米。冷却30秒。",
    "levels": [
      "星星弹伤害提高至30，主动冷却缩短至25秒。",
      "自动攻击冷却缩短至1秒；星星弹在射出的第3.3秒自动分裂，即使没有命中也会分裂。",
      "星星碎片在诞生0.3秒后开始追踪最近的敌方。"
    ]
  },
  "energyTowerBox": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止3秒建造一座能量塔，最多建造3座；达到上限后再次建造会移除最早建造的一座。玩家在7.2米内时，塔与玩家之间形成宽0.6米的蓝色能量线，每0.2秒对线上的所有敌方造成15点能量伤害。能量塔没有生命值，不会被敌方伤害。",
    "levels": [
      "能量线伤害提高至18。",
      "能量塔每1.5秒朝7.2米内的随机敌方发射穿透5、伤害8的高速光束。",
      "被能量线伤害的敌方减速25%，离开能量线后立即解除；能量线连接范围与绿色光束索敌范围提高至8米。"
    ]
  },
  "symbioticVulture": {
    "passive": "入场时召唤一只半径0.2米的共生秃鹫。",
    "auto": "锁定玩家5米内当前生命值最低的敌方，以12m/s追击；距离小于0.1米时每0.3秒造成22点物理伤害，伤害额外乘以（1+敌方已损失生命值百分比）。击杀敌方时有33%概率为玩家恢复1HP；目标死亡或离开范围后重新锁定范围内当前生命值最低的敌方。",
    "active": "无。",
    "levels": [
      "移动速度提高25%。",
      "伤害提高至27。",
      "击杀回血概率提高至50%；玩家生命值低于15时，触发回血改为恢复2HP。"
    ]
  },
  "bloodGlory": {
    "passive": "每当你损失生命值（内置冷却0.1秒），向周围12个均匀方向发射长5米的光芒；每支光芒独立结算，同一敌人可被多束命中，每束造成20点能量尖刺伤害。",
    "auto": "无。",
    "active": "接下来的5秒，每0.5秒受到1点自伤；期间血耀光芒的伤害×1.5。持续时间结束后进入15秒冷却。",
    "levels": [
      "光芒长度提高至5.5米，伤害提高至24。",
      "主动持续时间结束后恢复6HP。",
      "生命值低于30时，自然生命恢复+0.2/s。"
    ]
  },
  "scavengerCrown": {
    "passive": "入场召唤2只拾荒猴；拾荒猴没有生命值，不会被敌方攻击或锁定。拾荒猴每1.2秒朝自身6米内最近的敌人随机投掷竹矛（75%）或竹制雷管（25%）。竹矛造成16点毒系尖刺伤害；竹制雷管碰到敌人或到期时爆炸，半径2.5米，造成22-11点物理爆炸伤害。玩家进入猴子1.5米内后猴子开始跟随，并在猴子位置显示黄色扩散圆环；跟随时距离超过1.5米会追赶玩家。地图上每60秒随机刷新1只拾荒猴。",
    "auto": "无。",
    "active": "熟练3级解锁",
    "levels": [
      "拾荒猴的刷新间隔降低至50秒。",
      "拾荒猴的攻击间隔降低至1秒。",
      "获得主动技能：跟随中的拾荒猴攻击间隔/3，持续6秒，冷却30秒。"
    ]
  },
  "spiderTowerBox": {
    "passive": "在地图正中心生成半径2米的高塔地基；玩家站在地基内会持续建造，离开不重置进度。累计建造50秒后成为蜘蛛塔，塔没有生命值，也不会被敌方锁定攻击。蜘蛛塔未收到信号时不处于任何模式。",
    "auto": "无。",
    "active": "蜘蛛塔建成后，在塔18米内向塔发送信号。1秒内连按1/2/3次，在最后一次按键1秒后切换为喷丝/狙杀/蜕壳模式。喷丝模式每0.6秒攻击18米内随机敌人，造成(24+8×新生)毒系伤害并生成半径3米、持续6秒的蜘蛛网；网内敌人减速40%，每0.5秒受到(3+新生)毒系持续伤害，离开网后立即移除。狙杀模式每3秒对18米内生命值最高的敌人造成(240+80×新生)毒系伤害，并永久减速25%。蜕壳模式5秒后变回地基并增加1层新生；蜕壳等待期间仍可接收信号，用1/2次信号可取消蜕壳并切换喷丝/狙杀，3次信号会重新计时。",
    "levels": [
      "蜘蛛塔的建造时间降低至42秒。",
      "蜘蛛塔的建造时间降低至36秒。",
      "蜘蛛塔初始获得1层新生。"
    ]
  },
  "frostCannon": {
    "passive": "无。",
    "auto": "无。",
    "active": "按住主动蓄力，每0.1秒获得1层凝结核，最多80凝结核，松开后向当前移动方向释放寒霜光线。光线宽度为(0.4+凝结核/40)米，最远距离为(8+凝结核/8)米，对范围内所有敌人造成(凝结核×2)点冰系伤害。冷却0.5秒；凝结核为0时不会发射。",
    "levels": [
      "凝结核大于等于10的寒霜光线对目标造成1秒冰冻，对精英减半。",
      "蓄力时移动速度提高20%。凝结核最大值增加到100",
      "被寒霜光线伤害且无冰系免疫、无能量免疫的敌人，额外受到等同于凝结核数量的能量伤害。"
    ]
  },
  "outlawShotgun": {
    "passive": "本局每50击杀数获得1层决斗勋章。",
    "auto": "每1.2秒朝6米内最近的敌人在±22°发射(10+决斗勋章)枚散弹，每颗造成7点物理伤害。",
    "active": "熟练3解锁。下一次散弹的穿透+4（变为5），冷却10秒。",
    "levels": [
      "子弹的伤害增加至9点。",
      "每颗子弹有(10+决斗勋章)%的概率造成双倍伤害，最多不超过100%。",
      "子弹的伤害增加至10点。获得主动技能：下一次散弹的穿透+4（变为5），冷却10秒。"
    ]
  },
  "fleshPillar": {
    "passive": "当6米范围内有敌方死亡时，获得1层血肉原料，最多20层；熟练3级时上限提高至25层。",
    "auto": "每1.2秒朝2.5米内最近的敌方挥舞血肉柱，形成半圆形攻击，对半圆内所有敌方分别造成12点物理伤害、12点冰系伤害、12点毒系伤害。",
    "active": "当拥有血肉原料时，消耗1层血肉原料（内置冷却0.1秒），朝8米内最近的敌人发射1发血肉弹。血肉弹生命周期2秒、射弹速度4米/秒、射弹半径0.3米，命中或到期后爆炸，半径2.5米，对敌方造成30-15的毒系爆炸伤害，伤害随距离线性递减。",
    "levels": [
      "入场时获得5层血肉原料。",
      "血肉弹的爆炸半径增加至2.8米。",
      "自动攻击冷却降低至1秒；血肉弹爆炸伤害提高至36-18。"
    ]
  },
  "undertaker": {
    "passive": "每4.8秒失去1点HP。",
    "auto": "每秒朝最近的敌方释放1个缓慢灵魂球。灵魂球生命周期8秒、穿透10，对碰到的所有敌方造成16点能量真实伤害。",
    "active": "静止吟唱（2+返渡值）秒后，在原地建造1个墓碑，最多存在1个。受到致命伤害时优先于所有其他复活机制，立刻传送到墓碑并以20HP复活，然后返渡值+1。",
    "levels": [
      "灵魂球的伤害提高至20。",
      "复活时的HP增加至30。",
      "自然生命再生+0.2/s；灵魂球的伤害提高至24。"
    ]
  },
  "chimera": {
    "passive": "每存在1只幻造兽，玩家的生命上限降低5点。",
    "auto": "无。",
    "active": "立刻召唤1只幻造兽，冷却8秒。幻造兽拥有20HP、4米/秒移速；与玩家距离超过3.5米时开始跟随，距离1.5米时停下。每1.2秒朝距离自身最近的敌方发射高速的幻造尖刺，穿透8，造成18点能量尖刺伤害；每次发射后朝随机方向跳跃。幻造兽不会被敌方主动索敌，但敌方能伤害到它。玩家生命上限低于6点时无法释放。",
    "levels": [
      "幻造兽的生命值增加至25。",
      "幻造兽造成的伤害增加至22点。",
      "幻造兽的攻击间隔降低至1秒。"
    ]
  },
  "corruptedMushroom": {
    "passive": "地图上的3处随机位置会出现菌群。玩家在菌群范围内停留5秒可收集该菌群（和遗迹一样），获得1层菌丝之力，最多80层；每收集1处菌群，地图上会立刻在随机另一处刷新1处菌群。",
    "auto": "无。",
    "active": "在玩家位置放置半径3.2米的腐化蘑菇林，持续12秒。腐化蘑菇林内的敌方减速25%，并每秒受到（14+菌丝之力层数）点毒系伤害。冷却6秒，技能使用后立即开始冷却。",
    "levels": [
      "地图上菌群数量提高至4；腐化蘑菇林持续时间提高至15秒。",
      "收集菌群所需时间缩短至3.6秒。",
      "腐化蘑菇林半径提高至3.6米；入场时获得5层菌丝之力。"
    ]
  },
  "oscillationSafe": {
    "passive": "保险箱有4位密码槽，每位可能为A/B/C/D，共256种组合；每秒随机切换密码槽。当密码槽与保险箱内置密码完全一致时宝箱打开，密码槽锁定为D D D D，玩家获得10个遗迹银币。每局最多开启1次。",
    "auto": "每秒朝6米内随机敌人投出1枚铜币，铜币造成12点物理伤害；命中后选取除已命中目标外最近的敌人弹射，总共命中4次后消失。没有命中时到达生命周期消失。",
    "active": "立刻丢出（1+当前密码槽中A数量×1+B数量×2+C数量×3+D数量×4）枚铜币，冷却20秒。",
    "levels": [
      "铜币射弹速度提高25%。",
      "铜币伤害提高至14；铜币总命中次数+1（变为5次）。",
      "单枚铜币命中达到5次后产生半径2米的爆炸，对周围敌人造成28-14点物理爆炸伤害，伤害随距离线性递减。"
    ]
  },
  "waterShuriken": {
    "passive": "每存活60秒获得1层水流精华，最多15层。",
    "auto": "每秒朝玩家移动方向释放（2+水流精华层数）枚飞水手里剑，相邻之间间隔10°。飞水手里剑自动追踪敌方目标，命中造成7点冰系尖刺伤害，穿透2，最多命中2个敌人。",
    "active": "停止飞水手里剑的自动攻击，在玩家脚下生成一个巨大的手里剑，移动速度×2，持续3秒。冷却20秒。",
    "levels": [
      "飞水手里剑伤害提高至9。",
      "入场时获得1层水流精华。",
      "飞水手里剑命中的目标易伤12%，持续5秒。"
    ]
  },
  "shardPlate": {
    "passive": "无。",
    "auto": "每秒向自身5.5米内最多3个随机敌人投掷瓷盘，造成17点物理伤害，命中敌人或到期时分裂为5-7枚随机方向瓷片，瓷片命中敌人造成5点物理尖刺伤害。瓷片在0.5秒时速度反向并翻倍。",
    "active": "若背包中有回味，消耗1个，恢复4HP并使移速提高20%，持续3秒，冷却15秒；没有回味时无法使用。",
    "levels": [
      "瓷片数量提高至7-9枚。",
      "主动冷却降低至12秒，恢复量提高至5HP。",
      "瓷盘命中非精英敌人时眩晕0.7秒；瓷片穿透提高至3。"
    ]
  },
  "doubleDrama": {
    "passive": "无。",
    "auto": "无。",
    "active": "原地放置一个无生命值、无仇恨的面具傀儡，最长存在60秒；放置本身不进入冷却。傀儡存在时再次使用主动，在玩家当前位置引爆能量爆炸，然后传送到傀儡位置，并进入30秒冷却。爆炸半径为(2+0.1×玩家与傀儡距离)，对敌方的最高伤害为(30+3×距离)点能量爆炸伤害，伤害随距离线性递减，最低伤害为最高伤害的一半。",
    "levels": [
      "主动冷却降低至25秒。",
      "傀儡存在时，玩家的奔跑速度+0.3。傀儡存在时间增加至80s。",
      "爆炸半径改为(3+0.1×距离)，最高伤害改为(70+2×距离)。"
    ]
  },
  "aromaTornado": {
    "passive": "每存活40秒获得1个回味。",
    "auto": "每秒朝最近的敌人发射香味龙卷：射弹速度24m/s、生命周期10秒、半径0.5米、穿透8，对沿途敌人造成17点能量伤害。每个龙卷记录伤害过的敌人，不会再次伤害记录过的敌人；碰到地图边界反弹并清空记录。",
    "active": "在6米内生命值最高的敌人位置生成持续6秒、半径2.4米的香味漩涡，每0.2秒平滑吸引范围内敌人并造成6点能量伤害；对BOSS无效。冷却30秒。",
    "levels": [
      "主动冷却降低至25秒。",
      "香味龙卷射弹速度提高25%，穿透提高25%。",
      "香味漩涡持续时间增加1秒，半径提高至2.7米，伤害提高至7点。"
    ]
  },
  "psychicBow": {
    "passive": "无。",
    "auto": "每0.5秒在玩家当前位置生成持续2秒的能量弦，弦心固定；携带圣物“致思想者”时持续时间延长至10秒。玩家移动后会拉动念力弓。玩家距弦心0到0.4米时，弦上念力矢的不透明度随距离增加；超过0.6米时，念力矢从玩家位置朝弦心发射，同时能量弦消失。念力矢穿透无限，对沿途每个敌人最多造成27点能量尖刺伤害，对经过的有生命值己方造物治疗5HP。",
    "active": "熟练1解锁。",
    "levels": [
      "进入活化状态，持续5秒；期间每次发射念力矢会一次发射5发，相隔15°。冷却25秒。",
      "念力矢伤害提高至34点。",
      "念力矢射弹速度提高25%。自然消失的能量弦会在弦心产生半径3.2米的能量爆炸，对范围内敌方造成40-20点能量爆炸伤害，伤害随距离线性递减。"
    ]
  },
  "stickyBallBook": {
    "passive": "无。",
    "auto": "无。",
    "active": "静止吟唱1.5秒召唤1颗活化粘球。粘球生命值16点，移动速度在0.6到1米/秒之间变化。粘球会朝最近的敌人移动，对所有接触到的敌人每0.6秒造成8点物理伤害；粘球击杀敌人时生成新的活化粘球。场上最多存在10颗粘球。",
    "levels": [
      "活化粘球的生命值提高至20点。",
      "活化粘球的伤害提高至10点；伤害到的敌人减速25%，持续3秒。",
      "活化粘球对生命值低于25%的敌人造成的伤害提高25%。"
    ]
  },
  "starCoreArmor": {
    "passive": "入场时处于游核模式。",
    "auto": "游核模式下，星核从玩家位置出发，只锁定玩家6米内的敌方；最高速度12米/秒，最大转向速度180°/秒，加速度8米/秒²，靠近目标时智能减速。星核碰到敌人造成32点物理伤害，命中后根据当前速度和朝向重新锁定最快命中的目标；同一目标0.5秒内最多受到一次星核伤害。",
    "active": "切换游核/星铠模式，冷却5秒。切换到星铠时，星核先以玩家为目标返回，接触玩家后化为环绕玩家的空心六芒星护甲：玩家移速-40%，受到伤害降低75%，并将减伤前的原始伤害以800%物理真实伤害反弹给攻击者，同时眩晕0.8秒，精英减半。星铠模式下再次主动可切回游核。",
    "levels": [
      "游核伤害提高至40点；星铠眩晕时间延长至1秒。",
      "游核加速度提高至10米/秒²；星铠反伤提高至1000%。",
      "切换冷却缩短至3秒；玩家生命上限额外+5。"
    ]
  },
  "missingNo": {
    "passive": "地图随机出现混乱的纯色条纹。",
    "auto": "每2.5秒在地图边缘随机生成12个随机颜色光球；光球半径0.2米、移动速度随机4.5-9米/秒、穿透无限，每0.25秒更新一次位置并朝玩家移动，碰到玩家后消失。光球经过敌方时造成21点随机属性（物理、毒系、冰系、能量）真实伤害。",
    "active": "随机传送到地图的任意位置，冷却100秒。",
    "levels": [
      "每次生成16个光球。",
      "光球伤害提高至26点。",
      "光球伤害到的敌方眩晕0.6秒，精英减半。"
    ]
  },
  "mudRoller": {
    "passive": "无。",
    "auto": "每3秒朝最近的敌人方向释放泥滚球：生命周期10秒、射弹速度2米/秒、半径0.6米。碰到敌方后造成半径2米的爆炸，对范围内敌方造成40-20点物理爆炸伤害，伤害随距离线性递减。每次爆炸后向速度方向两侧各分裂出2个更小的泥滚球：半径-0.15米、爆炸半径-0.3米、伤害×0.75、生命周期-2秒。半径降至0.15米时不再分裂。",
    "active": "无。",
    "levels": [
      "自动攻击间隔降低至2.5秒。",
      "初始泥滚球的爆炸伤害提高至50-25。",
      "初始泥滚球的爆炸半径提高至2.4米。"
    ]
  },
  "baseballBat": {
    "passive": "主动技能冷却时，受到的伤害降低20%。",
    "auto": "无。",
    "active": "使1.2米内最近的敌方单位以15米/秒的速度击退1秒（若目标与玩家完全重合则朝随机方向击飞），并撞击沿途的所有敌人，对碰到的敌方造成45点物理伤害并击退1.2米；目标落地后受到160点物理伤害。若目标是精英，则直接造成160点物理伤害，不造成击退。冷却4秒。即使没有击中敌人也会进入冷却。",
    "levels": [
      "攻击范围提高至1.4米。",
      "技能冷却降低至3秒；没有击中任何敌人时，技能冷却立刻缩短2秒。",
      "目标落地伤害提高至188，沿途碰到的敌方受到的伤害提高至54。"
    ]
  }
};

  const DEFAULT_WEAPON_IDS = ['arcane', 'poisonBow', 'rabbit'];
// 所有圣物图鉴描述文本
  const RELICS = [
    {
      id: 'fruitBag',
      name: '水果袋',
      hp: 4,
      desc: '+4HP；生命值低于 15 时，立刻恢复至 30HP，整场只生效一次。'
    },
    {
      id: 'slimeCore',
      name: '史莱姆核心',
      hp: 4,
      revive: true,
      desc: '+4HP；受到致命攻击时以半血重生一次。'
    },
    {
      id: 'iceCrystal',
      name: '冰晶体',
      hp: 4,
      conversion: 'ice',
      desc: '+4HP；所有物理伤害转化为冰系伤害，与墨鱼丸冲突。'
    },
    {
      id: 'inkBall',
      name: '墨鱼丸',
      hp: 4,
      conversion: 'poison',
      desc: '+4HP；所有物理伤害转化为毒系伤害。与冰晶体冲突'
    },
    {
      id: 'scarf',
      name: '行者围巾',
      hp: 4,
      runSpeed: 0.4,
      staminaRegen: 2,
      desc: '+4HP；奔跑速度 +0.4，体力恢复 +2/s。'
    },
    {
      id: 'dogGold',
      name: '狗头金',
      hp: 4,
      damageCap: 5,
      desc: '+4HP；单次受到的伤害最多 5；受伤时无敌时间+0.1s。'
    },
    {
      id: 'woolHat',
      name: '羊毛帽',
      hp: 4,
      contactFlat: 1,
      desc: '+4HP；接触伤害 -1。'
    },
    {
      id: 'vineShield',
      name: '藤蔓护盾',
      hp: 8,
      fullHpReduction: 0.5,
      desc: '+8HP；满生命值时受到的非真实伤害降低 50%。'
    },
    {
      id: 'lizardTooth',
      name: '金蜥蜴牙',
      hp: 4,
      lowHpAmp: 1.25,
      desc: '+4HP；对生命值低于 25 的敌人造成伤害 ×1.25。'
    },
    {
      id: 'moonRock',
      name: '月亮岩',
      hp: 8,
      regen: 0.2,
      desc: '+8HP；自然恢复 +0.2/s。'
    },
    {
      id: 'spellArmor',
      name: '咒术之铠',
      hp: 10,
      debuffBlock: true,
      desc: '+10HP；完全抵御一次 debuff，冷却 15 秒。'
    },
    {
      id: 'victoryGem',
      name: '胜利宝石',
      hp: 8,
      victoryPulse: true,
      desc: '+8HP；每 12 秒眩晕 3m 内敌人 1 秒，精英减半，BOSS 免疫。'
    },
    {
      id: 'witheringRose',
      name: '凋零玫瑰',
      hp: 4,
      desc: '+4HP；每 6 秒扣除 1HP，然后对生命值最高的敌人造成 80 能量真实伤害。'
    },
    {
      id: 'darkSpear',
      name: '暗黑之枪',
      hp: 4,
      desc: '+4HP；每 4 秒扣除 1HP，然后造成的伤害 ×1.2，持续 3 秒。'
    },
    {
      id: 'thornTotem',
      name: '荆棘图腾',
      hp: 4,
      desc: '+4HP；自身 4m 内的敌人减速 10%。'
    },
    {
      id: 'leapingScale',
      name: '跃动鳞片',
      hp: 5,
      desc: '+5HP；每 6 秒恢复自身与所有造物 1HP。'
    },
    {
      id: 'nurtureStone',
      name: '滋养源石',
      hp: 5,
      regen: 0.1,
      desc: '+5HP；自然恢复 +0.1/s；受伤后若存活恢复 3HP，冷却 12 秒。'
    },
    {
      id: 'goldenShell',
      name: '金色空壳',
      hp: 5,
      desc: '+5HP；4m 内敌人死亡时行走速度 +0.01，最多 20 层，复活清空。'
    },
    {
      id: 'otherShoreReef',
      name: '彼岸礁石',
      hp: 8,
      desc: '+8HP；6m 内敌人死亡或复活时，25% 概率获得 1 点金色生命，最多 10 点。'
    },
    {
      id: 'entangleOrb',
      name: '缠绕球',
      hp: 5,
      desc: '+5HP；首次复活后当前生命上限与当前生命 ×1.5，最多一次。'
    },
    {
      id: 'underworldAxe',
      name: '冥界长斧',
      hp: 8,
      desc: '+8HP；6m 内任意敌人死亡时，对 6m 内生命值最高敌人造成 10 点真实伤害。'
    },
    {
      id: 'soulWoodArmor',
      name: '灵魂木甲',
      hp: 10,
      desc: '+10HP；死亡时满状态复活，全场敌人回满血，之后 5 秒免疫伤害和减益。'
    },
    {
      id: 'karmaFruit',
      name: '余孽果',
      hp: 8,
      regen: 0.1,
      desc: '+8HP；敌人复活时立即对其造成 20 点真实伤害；自然恢复 +0.1/s。'
    },
    {
      id: 'spearSpirit',
      name: '矛灵',
      hp: 5,
      desc: '+5HP；你直接造成的所有非真实伤害最终 +1。'
    },
    {
      id: 'crossbowSpirit',
      name: '弩灵',
      hp: 5,
      desc: '+5HP；每秒自动向最近敌人发射穿透 3 的弩箭，造成 7 物理尖刺伤害。'
    },
    {
      id: 'mutationCell',
      name: '变形细胞',
      hp: 5,
      desc: '+5HP；受到的非真实伤害永久翻倍；受伤后获得 5 秒 90% 减伤，冷却 5 秒。'
    },
    {
      id: 'oscillationSpirit',
      name: '振荡灵体',
      hp: 5,
      desc: '+5HP；每 7 秒获得一层护盾，受到有效伤害时抵御该伤害的一半。'
    },
    {
      id: 'ironCarapace',
      name: '钢铁虫壳',
      hp: 7,
      desc: '+7HP；你的尖刺伤害无视敌方的减伤类效果，但仍受易伤和免疫影响。'
    },
    {
      id: 'elementPearl',
      name: '元素水珠',
      hp: 7,
      desc: '+7HP；你的冰系伤害无视敌方的减伤类效果，但仍受易伤和免疫影响。'
    },
    {
      id: 'phantomOrb',
      name: '幻影球',
      hp: 8,
      desc: '+8HP；移动撞到敌人时击退 2m、免疫该次接触伤害并造成当前移速 ×20 的物理伤害，冷却 15 秒。'
    },
    {
      id: 'relicJewelry',
      name: '遗器珠宝',
      hp: 5,
      desc: '+5HP；每次击杀敌方后，所有携带的武器有 25% 概率获得 1 点熟练度。'
    },
    {
      id: 'corruptedShell',
      name: '腐化虫壳',
      hp: 18,
      desc: '+18HP。'
    },
    {
      id: 'mysticCell',
      name: '神秘细胞',
      hp: 10,
      desc: '+10HP；debuff 持续时间减半；受到debuff时回 2 HP；击中非精英敌人有 5% 概率使其反向移动 0.5 秒。'
    },
    {
      id: 'regenDish',
      name: '再生培养皿',
      hp: 8,
      desc: '+8HP；生命值低于 30 时，自然恢复 +0.4/s。'
    },
    {
      id: 'porcelainDisc',
      name: '回旋瓷盘',
      hp: 4,
      desc: '+4HP；在自身 2.5m 外召唤半径 0.4m 的瓷盘，顺时针绕自身旋转，阻挡碰到的敌方射弹。瓷盘视为生命无限的我方造物。'
    },
    {
      id: 'oddSoup',
      name: '怪味汤',
      hp: 6,
      desc: '+6HP；每2秒治疗自身 5m 内随机一个未满血造物 1HP。'
    },
    {
      id: 'pineappleSlice',
      name: '菠萝片',
      hp: 5,
      desc: '+5HP；你的造物死亡后留下持续 5 秒的菠萝片；玩家碰到恢复 2HP 并消耗，满血时也会消耗。'
    },
    {
      id: 'heartburnLiquor',
      name: '烧心烈酒',
      hp: 5,
      desc: '+5HP；移速 +20%。5 分钟后每秒有 5% 概率着火 2 秒，每 0.5 秒受到 1 点伤害。'
    },
    {
      id: 'fishboneKnife',
      name: '鱼骨刀',
      hp: 6,
      desc: '+6HP；每 2 秒对 2.5m 内最近的敌人造成 20 点物理尖刺伤害并眩晕 0.6 秒，精英减半。'
    },
    {
      id: 'coldBaby',
      name: '冷宝宝',
      hp: 6,
      regen: 0.1,
      desc: '+6HP；免疫着火状态；自然恢复 +0.1/s。'
    },
    {
      id: 'brokenEncounter',
      name: '破碎的邂逅',
      hp: 8,
      desc: '+8HP；每次实际失去生命值时有 20% 概率获得 1 个回味，并额外失去 1HP。'
    },
    {
      id: 'sweetChiliSauce',
      name: '甜辣酱',
      hp: 6,
      desc: '+6HP；同屏敌人上限 -5。'
    },
    {
      id: 'magicCake',
      name: '魔法蛋糕',
      hp: 8,
      desc: '+8HP；生命值低于一半时，体型和受伤判定缩小一半，移速 +12%。'
    },
    {
      id: 'grotesqueCell',
      name: '怪诞细胞',
      hp: 10,
      desc: '+10HP；生命值低于一半时传送到地图随机位置并获得 0.5 秒无敌，每次回满生命后重置。'
    },
    {
      id: 'guestInvite',
      name: '嘉宾邀请卡',
      hp: 8,
      desc: '+8HP；非精英常规刷新改为从四关全部普通敌人中随机选择，可重复且不受时间限制。'
    },
    {
      id: 'falseSerpent',
      name: '虚与委蛇',
      hp: 4,
      desc: '+4HP；体力值上限、恢复速率、消耗速率翻倍。'
    },
    {
      id: 'calmNightLight',
      name: '宁静夜灯',
      hp: 4,
      desc: '+4HP；敌方刷新间隔 +10%。'
    },
    {
      id: 'ritualCandle',
      name: '仪式蜡烛',
      hp: 4,
      desc: '+4HP；BOSS 诞生时损失 20% 最大生命值。'
    },
    {
      id: 'wishingStar',
      name: '祈愿星星',
      hp: 4,
      desc: '+4HP；每隔 120 秒，生命值恢复到最大值。'
    },
    {
      id: 'spinachCan',
      name: '菠菜罐头',
      hp: 4,
      desc: '+4HP；每隔 120 秒，体力值恢复到最大值。'
    },
    {
      id: 'focusCrown',
      name: '专一王冠',
      hp: 4,
      desc: '+4HP；每个少携带的圣物使伤害 ×1.15，最多 ×1.3。'
    },
    {
      id: 'slimeCandy',
      name: '史莱姆糖',
      hp: 4,
      desc: '+4HP；入场时把当前难度的史莱姆填充至当前难度的刷怪上限。'
    },
    {
      id: 'acidArmor',
      name: '酸胶盔甲',
      hp: 4,
      desc: '+4HP；移动速度 -8%；碰到你的敌人移动速度 -20%，并且易伤 20%，持续 5 秒。'
    },
    {
      id: 'zenShield',
      name: '禅心护盾',
      hp: 4,
      desc: '+4HP；当你不动时，你受到的伤害降低 50%。'
    },
    {
      id: 'frostSuppression',
      name: '冰寒压制',
      hp: 4,
      desc: '+4HP；所有受到伤害的敌方都会附加/刷新冻伤：每 2 秒受到 3 点冰系持续伤害，持续 3 秒。'
    },
    {
      id: 'acceptanceTest',
      name: '验收标准',
      hp: 4,
      desc: '+4HP；每 30 秒验收一次，5 米内没有敌方时获得 1 层“清场完成”；游戏结束时每层获得 10 社区货币。'
    },
    {
      id: 'falseAdvertising',
      name: '虚假宣传',
      hp: 4,
      desc: '+4HP；仅第一把武器的伤害数值 ×2，包括游戏内、存档记录与结算的数值；实际战斗伤害不变。'
    },
    {
      id: 'bulletScreen',
      name: '弹幕开启',
      hp: 4,
      desc: '+4HP；会感受到弹幕的冲击：标记最高血量敌人、受伤/满体力/击杀时飘出阴阳弹幕，BOSS 前 10 秒刷屏“前方高能”。'
    },
    {
      id: 'gauzeShield',
      name: '纱盾',
      hp: 8,
      desc: '+8HP；每 5 秒获得 1 层灵纱，最多 3 层。每层灵纱使受到的伤害降低 25%，受到伤害后消耗 1 层；被次数盾抵消时不消耗。'
    },
    {
      id: 'wondrousVineRock',
      name: '神奇蔓岩',
      hp: 8,
      desc: '+8HP；受到伤害后的 2.5 秒内，行走速度 ×1.5，冷却 10 秒。'
    },
    {
      id: 'witheredNucleus',
      name: '枯萎原核',
      hp: 8,
      desc: '+8HP；接触到你的敌人每秒会受到 20 点能量真实伤害。'
    },
    {
      id: 'fertileNucleus',
      name: '丰饶原核',
      hp: 8,
      desc: '+8HP；每损失 1 生命值积攒 0.2 点丰饶祝福，上限 20 点；生命值低于 15 时，立刻消耗所有丰饶祝福恢复等量 HP。'
    },
    {
      id: 'lv999Cassette',
      name: 'Lv999卡带',
      hp: 8,
      desc: '+8HP；与武器“作弊代码”同时携带时，作弊代码的自动锁定间隔减少1/3。'
    },
    {
      id: 'banquetMask',
      name: '晚宴面具',
      hp: 8,
      desc: '+8HP；场上敌人少于 40 个时，刷怪间隔变为 1/4；场上每 10 个敌人为玩家提供 0.03 移速。'
    },
    {
      id: 'memorialCoat',
      name: '纪念风衣',
      hp: 8,
      desc: '+8HP；最大体力 -20；体力恢复不再有 1 秒冷却。'
    },
    {
      id: 'engineeringGuide',
      name: '工程指南',
      hp: 8,
      desc: '+8HP；同时携带发射器工具箱、避雷针工具箱、能量塔工具箱时，三者的建造时间减1/4，建造上限 +1。'
    },
    {
      id: 'bakingGloves',
      name: '烘焙手套',
      hp: 4,
      desc: '+4HP；携带武器“榴莲盒”时，榴莲盒攻击间隔×1.5，但每次攻击发射2发。'
    },
    {
      id: 'peacefulEra',
      name: '和平年代',
      hp: 4,
      desc: '+4HP；不再出现随机事件。'
    },
    {
      id: 'thinker',
      name: '致思想者',
      hp: 4,
      desc: '+4HP；携带武器“念力弓”时，念力弓的能量弦持续时间延长至10秒。'
    }
  ];
// 未解锁时介绍圣物来源
  const RELIC_SOURCES = {
    fruitBag: '新建存档获取',
    slimeCore: '5%：最大生命 ≥40 的小史莱姆球（史莱姆分裂物）',
    iceCrystal: '5%：尚未投出冰球的冻尸',
    inkBall: '5%：尚未投出毒弹的毒尸',
    scarf: '3%：被真实伤害击杀的幽灵',
    dogGold: '5%：被奥术球击杀的盾狗',
    woolHat: '5%：被持续伤害击杀的盾羊',
    vineShield: '15%：紫藤蔓',
    lizardTooth: '5%：满血时被一击秒杀的毒蜥',
    moonRock: '15%：梦岩',
    spellArmor: '25%：咒术师',
    victoryGem: '首次完成第一大关（任意难度）',
    witheringRose: '5%：因自伤死去的枯萎瑰兽',
    darkSpear: '5%：因自伤死亡并复活的枯萎骑士',
    thornTotem: '5%：死亡时距离玩家 2 米内的枯萎地蔓',
    leapingScale: '5%：因自伤而死的丰饶麒兽',
    nurtureStone: '5%：累计受到超过 200 点伤害的丰饶蔓岩',
    goldenShell: '5%：击杀时层数为 0 或 10 的丰饶原龟',
    otherShoreReef: '15%：新生亡魂',
    entangleOrb: '5%：从未复活过的菌者',
    underworldAxe: '15%：生死门卫',
    soulWoodArmor: '25%：死神棺',
    karmaFruit: '首次完成第二大关（任意难度）',
    spearSpirit: '5%：已经投出长枪的地底卫士',
    crossbowSpirit: '5%：在距离玩家 6 米内死亡的地底连弩手',
    mutationCell: '5%：满血时被一击秒杀的元素变形怪',
    oscillationSpirit: '5%：被能量伤害击杀的地下幽魂',
    ironCarapace: '5%：每一节躯体都受过伤害的铁甲蠕虫',
    elementPearl: '5%：处于减速状态的水元素',
    phantomOrb: '15%：完美圆球',
    relicJewelry: '3%：失落财宝',
    corruptedShell: '15%：贪餮蠕虫',
    mysticCell: '25%：幻造基因',
    regenDish: '首次完成第三大关（任意难度）',
    porcelainDisc: '5%：空盘形态的荒诞餐盘',
    oddSoup: '5%：受到过其他戏剧汤锅治疗的戏剧汤锅',
    pineappleSlice: '5%：死于物理伤害的菠萝面包',
    heartburnLiquor: '5%：半血以上被直接击杀的烈焰酒瓶',
    fishboneKnife: '5%：死亡时处于鱼骨面的蹦跳红烧鱼',
    coldBaby: '5%：死于冰系伤害的冻肉拼盘',
    brokenEncounter: '15%：烛光晚餐',
    sweetChiliSauce: '3%：番茄辣汤',
    magicCake: '15%：双层大蛋糕',
    grotesqueCell: '25%：怪诞主理人',
    guestInvite: '首次完成第四大关（任意难度）',
    falseSerpent: '社区商店购买（160 社区货币）',
    calmNightLight: '社区商店购买（160 社区货币）',
    ritualCandle: '社区商店购买（160 社区货币）',
    wishingStar: '社区商店购买（160 社区货币）',
    spinachCan: '社区商店购买（160 社区货币）',
    focusCrown: '社区商店购买（160 社区货币）',
    slimeCandy: '社区商店购买（160 社区货币）',
    acidArmor: '社区商店购买（160 社区货币）',
    zenShield: '社区商店购买（160 社区货币）',
    frostSuppression: '社区商店购买（160 社区货币）',
    acceptanceTest: '社区商店购买（160 社区货币）',
    falseAdvertising: '社区商店购买（160 社区货币）',
    bulletScreen: '社区商店购买（160 社区货币）',
    bakingGloves: '社区商店购买（160 社区货币）',
    peacefulEra: '社区商店购买（160 社区货币）',
    thinker: '社区商店购买（160 社区货币）',
    gauzeShield: '制造台合成（需纱盾蓝图与材料）',
    wondrousVineRock: '制造台合成（需邪恶蔓岩蓝图与材料）',
    witheredNucleus: '制造台合成（需枯萎原核蓝图与材料）',
    fertileNucleus: '制造台合成（需丰饶原核蓝图与材料）',
    lv999Cassette: '制造台合成（需Lv999卡带蓝图与材料）',
    banquetMask: '制造台合成（需晚宴面具蓝图与材料）',
    memorialCoat: '制造台合成（需纪念风衣蓝图与材料）',
    engineeringGuide: '制造台合成（需工程指南蓝图与材料）'
  };
// 圣物掉落概率和条件
  const RELIC_DROPS = {
    slimeSmall: [{ id: 'slimeCore', chance: 0.05, condition: (enemy) => enemy.maxHp >= 40 }],
    frozen: [{ id: 'iceCrystal', chance: 0.05, condition: (enemy) => !enemy.hasThrownProjectile }],
    poison: [{ id: 'inkBall', chance: 0.05, condition: (enemy) => !enemy.hasThrownProjectile }],
    ghost: [{ id: 'scarf', chance: 0.03, condition: (enemy) => enemy.lastDamageIsTrue }],
    shieldDog: [{ id: 'dogGold', chance: 0.05, condition: (enemy) => enemy.lastDamageSource === 'arcane' }],
    shieldSheep: [{ id: 'woolHat', chance: 0.05, condition: (enemy) => enemy.lastDamageWasDot }],
    vine: [{ id: 'vineShield', chance: 0.15 }],
    poisonLizard: [{ id: 'lizardTooth', chance: 0.05, condition: (enemy) => enemy.lastHitWasFullHpLethal }],
    dreamRock: [{ id: 'moonRock', chance: 0.15 }],
    spellcaster: [{ id: 'spellArmor', chance: 0.25 }],
    witheredRose: [{ id: 'witheringRose', chance: 0.05, condition: (enemy) => enemy.lastDamageSource === 'self' }],
    witheredKnight: [{ id: 'darkSpear', chance: 0.05, condition: (enemy) => enemy.diedFromSelfDamage }],
    witheredVine: [{ id: 'thornTotem', chance: 0.05, condition: (enemy) => Boolean(state.player) && dist2(enemy.x, enemy.y, state.player.x, state.player.y) <= 4 }],
    fawnBeast: [{ id: 'leapingScale', chance: 0.05, condition: (enemy) => enemy.lastDamageSource === 'self' }],
    fertileRock: [{ id: 'nurtureStone', chance: 0.05, condition: (enemy) => enemy.totalDamageTaken > 200 }],
    fertileTurtle: [{ id: 'goldenShell', chance: 0.05, condition: (enemy) => enemy.turtleStacks === 0 || enemy.turtleStacks === 10 }],
    newbornWraith: [{ id: 'otherShoreReef', chance: 0.15 }],
    fungus: [{ id: 'entangleOrb', chance: 0.05, condition: (enemy) => enemy.fungusRevives === 0 }],
    gatekeeper: [{ id: 'underworldAxe', chance: 0.15 }],
    deathCoffin: [{ id: 'soulWoodArmor', chance: 0.25 }],
    earthGuardian: [{ id: 'spearSpirit', chance: 0.05, condition: (enemy) => enemy.thrown }],
    earthCrossbow: [{ id: 'crossbowSpirit', chance: 0.05, condition: (enemy) => Boolean(state.player) && dist2(enemy.x, enemy.y, state.player.x, state.player.y) <= 36 }],
    elementShifter: [{ id: 'mutationCell', chance: 0.05, condition: (enemy) => enemy.lastHitWasFullHpLethal }],
    undergroundGhost: [{ id: 'oscillationSpirit', chance: 0.05, condition: (enemy) => enemy.lastDamageType === 'energy' }],
    ironWorm: [{ id: 'ironCarapace', chance: 0.05, condition: (enemy) => allWormSegmentsDamaged(enemy) }],
    waterElement: [{ id: 'elementPearl', chance: 0.05, condition: (enemy) => enemy.slowTimer > 0 }],
    perfectOrb: [{ id: 'phantomOrb', chance: 0.15 }],
    lostTreasure: [{ id: 'relicJewelry', chance: 0.03 }],
    gluttonWorm: [{ id: 'corruptedShell', chance: 0.15 }],
    geneBoss: [{ id: 'mysticCell', chance: 0.25 }],
    absurdPlate: [{ id: 'porcelainDisc', chance: 0.05, condition: (enemy) => enemy.plateThrown && enemy.plateForm === 'empty' }],
    dramaPot: [{ id: 'oddSoup', chance: 0.05, condition: (enemy) => enemy.healedByOtherDramaPot }],
    pineappleBread: [{ id: 'pineappleSlice', chance: 0.05, condition: (enemy) => enemy.lastDamageType === 'physical' }],
    flameBottle: [{ id: 'heartburnLiquor', chance: 0.05, condition: (enemy) => enemy.lastHitWasAboveHalfHpLethal && !enemy.lastDamageWasDot }],
    jumpingFish: [{ id: 'fishboneKnife', chance: 0.05, condition: (enemy) => enemy.fishSide < 0 }],
    frozenPlatter: [{ id: 'coldBaby', chance: 0.05, condition: (enemy) => enemy.lastDamageType === 'ice' }],
    candleDinner: [{ id: 'brokenEncounter', chance: 0.15 }],
    tomatoSoup: [{ id: 'sweetChiliSauce', chance: 0.03 }],
    layerCake: [{ id: 'magicCake', chance: 0.15 }],
    dinnerHost: [{ id: 'grotesqueCell', chance: 0.25 }]
  };

  const DEFAULT_RELIC_IDS = ['fruitBag'];
// 敌方设置、敌人设计
  const ENEMY_TYPES = {
    slime: {
      name: '史莱姆球',
      color: '#65dd8a',
      radius: 0.4,
      splitType: 'slimeSmall',
      stats: {
        normal: { hp: 30, damage: 2, speed: 1.0, splitCount: 1 },
        hard: { hp: 40, damage: 3, speed: 1.1, splitCount: 2 },
        extreme: { hp: [60, 90], damage: 3, speed: 1.2, splitCount: 3 }
      }
    },
    slimeSmall: {
      name: '小史莱姆球',
      color: '#a8f0b9',
      radius: 0.4,
      stats: {
        normal: { hp: 15, damage: 2, speed: 0.9, splitCount: 0 },
        hard: { hp: 20, damage: 3, speed: 1.0, splitCount: 0 },
        extreme: { hp: [30, 45], damage: 3, speed: 1.1, splitCount: 0 }
      }
    },
    frozen: {
      name: '冻尸',
      color: '#96d5ff',
      radius: 0.4,
      thrower: 'ice',
      throwRange: 6,
      stats: {
        normal: { hp: 55, damage: 2, speed: 0.8, immuneIce: true },
        hard: { hp: 75, damage: 3, speed: 0.9, immuneIce: true },
        extreme: { hp: [100, 130], damage: 3, speed: 1.0, immuneIce: true, immuneSlow: true }
      }
    },
    poison: {
      name: '毒尸',
      color: '#9345e6',
      radius: 0.4,
      thrower: 'poison',
      throwRange: 6,
      stats: {
        normal: { hp: 55, damage: 2, speed: 0.8, immunePoison: true },
        hard: { hp: 75, damage: 3, speed: 0.9, immunePoison: true },
        extreme: { hp: [100, 130], damage: 3, speed: 1.0, immunePoison: true, immuneDot: true }
      }
    },
    ghost: {
      name: '幽灵',
      color: '#8aa6eb9b',
      radius: 0.4,
      damageReduction: 0.5,
      immuneTraps: true,
      stats: {
        normal: { hp: 55, damage: 3, speed: 1.3 },
        hard: { hp: 75, damage: 4, speed: 1.4 },
        extreme: { hp: [100, 130], damage: 4, speed: 1.6 }
      }
    },
    shieldDog: {
      name: '盾狗',
      color: '#eabe50',
      radius: 0.4,
      stats: {
        normal: { hp: 50, damage: 3, speed: 1.3, damageCap: 20 },
        hard: { hp: 65, damage: 4, speed: 1.4, damageCap: 15 },
        extreme: { hp: [85, 110], damage: 4, speed: 1.5, damageCap: 15, knockbackResist: 0.5 }
      }
    },
    shieldSheep: {
      name: '盾羊',
      color: '#f7f4ec',
      radius: 0.4,
      stats: {
        normal: { hp: 45, damage: 3, speed: 1.0, flatReduction: 1 },
        hard: { hp: 65, damage: 4, speed: 1.1, flatReduction: 2 },
        extreme: { hp: [85, 110], damage: 4, speed: 1.2, flatReduction: 2, knockbackResist: 0.5 }
      }
    },
    vine: {
      name: '紫藤蔓',
      color: '#b06cff',
      radius: 0.6,
      isElite: true,
      auraSlow: 0.75,
      auraRange: 5,
      stats: {
        normal: { hp: 500, damage: 4, speed: 0.6 },
        hard: { hp: 660, damage: 5, speed: 0.7 },
        extreme: { hp: [720, 1120], damage: 5, speed: 0.7, regen: 10 }
      }
    },
    poisonLizard: {
      name: '毒蜥',
      color: '#586e49cf',
      radius: 0.4,
      contactPoison: true,
      stats: {
        normal: { hp: 45, damage: 4, speed: 2.1 },
        hard: { hp: 60, damage: 5, speed: 2.3 },
        extreme: { hp: [70, 100], damage: 5, speed: 2.5 }
      }
    },
    dreamRock: {
      name: '梦岩',
      color: '#c9b7ffed',
      radius: 0.6,
      isElite: true,
      keepDistance: 4,
      shooter: { interval: 2, count: 5, speed: 1.2, life: 10, radius: 0.1 },
      stats: {
        normal: { hp: 400, damage: 0, speed: 1.2, shooterDamage: 4 },
        hard: { hp: 500, damage: 0, speed: 1.3, shooterDamage: 5 },
        extreme: { hp: [640, 800], damage: 0, speed: 1.4, shooterDamage: 5, extremeHealAllies: true }
      }
    },
    spellcaster: {
      name: '咒术师',
      color: '#ff63cb',
      radius: 0.6,
      isElite: true,
      isBoss: true,
      keepDistance: 4,
      stats: {
        normal: { hp: 1750, damage: 20, speed: 0.8, projectileDamage: 4 },
        hard: { hp: 2000, damage: 20, speed: 1.0, projectileDamage: 5 },
        extreme: { hp: 2350, damage: 20, speed: 1.2, projectileDamage: 5 }
      }
    },
    witheredRose: {
      name: '枯萎瑰兽',
      color: '#d97891',
      radius: 0.4,
      stats: {
        normal: { hp: 40, damage: 3, speed: 0.6 },
        hard: { hp: 50, damage: 4, speed: 0.6 },
        extreme: { hp: [55, 65], damage: 4, speed: 0.7 }
      }
    },
    witheredKnight: {
      name: '枯萎骑士',
      color: '#b59bd5',
      radius: 0.6,
      energyReduction: 0.25,
      stats: {
        normal: { hp: 60, damage: 4, speed: 1.8 },
        hard: { hp: 75, damage: 5, speed: 2 },
        extreme: { hp: [80, 130], damage: 6, speed: 2.1, knockbackResist: 0 }
      }
    },
    witheredVine: {
      name: '枯萎地蔓',
      color: '#8a7651',
      radius: 0.4,
      stats: {
        normal: { hp: 50, damage: 2, speed: 0.7 },
        hard: { hp: 60, damage: 2, speed: 0.7 },
        extreme: { hp: [70, 95], damage: 3, speed: 0.7 }
      }
    },
    fawnBeast: {
      name: '丰饶麒兽',
      color: '#f1cb7d',
      radius: 0.6,
      orbit: true,
      iceVulnerable: 1.5,
      stats: {
        normal: { hp: 110, damage: 0, speed: 3, auraHeal: 3 },
        hard: { hp: 140, damage: 0, speed: 3.5, auraHeal: 4 },
        extreme: { hp: [160, 200], damage: 0, speed: 4, auraHeal: 4 }
      }
    },
    fertileRock: {
      name: '丰饶蔓岩',
      color: '#c8de94',
      radius: 0.4,
      iceVulnerable: 1.5,
      stats: {
        normal: { hp: 100, damage: 3, speed: 0.8, regen: 5, deathHeal: 20 },
        hard: { hp: 125, damage: 4, speed: 0.8, regen: 6, deathHeal: 25 },
        extreme: { hp: [150, 180], damage: 4, speed: 1, regen: 8, deathHeal: 30 }
      }
    },
    fertileTurtle: {
      name: '丰饶原龟',
      color: '#6e9664',
      radius: 0.48,
      iceVulnerable: 1.5,
      stats: {
        normal: { hp: 200, damage: 2, speed: 0.4 },
        hard: { hp: 260, damage: 2, speed: 0.4 },
        extreme: { hp: [280, 350], damage: 3, speed: 0.5 }
      }
    },
    newbornWraith: {
      name: '新生亡魂',
      color: '#b6c6fa9d',
      radius: 0.6,
      isElite: true,
      physicalReduction: 0.5,
      contactRadius: 1.2,
      stats: {
        normal: { hp: 320, damage: 4, speed: 0.9 },
        hard: { hp: 380, damage: 5, speed: 1 },
        extreme: { hp: [450, 500], damage: 6, speed: 1 }
      }
    },
    fungus: {
      name: '菌者',
      color: '#c7d36b',
      radius: 0.3,
      energyVulnerable: 1.5,
      stats: {
        normal: { hp: 60, damage: 2, speed: 0.7 },
        hard: { hp: 75, damage: 2, speed: 0.8 },
        extreme: { hp: [90, 120], damage: 3, speed: 0.9 }
      }
    },
    gatekeeper: {
      name: '生死门卫',
      color: '#c16632',
      radius: 0.68,
      isElite: true,
      stats: {
        normal: { hp: 400, damage: 5, speed: 1.3 },
        hard: { hp: 480, damage: 5, speed: 1.4 },
        extreme: { hp: [560, 620], damage: 6, speed: 1.6 }
      }
    },
    deathCoffin: {
      name: '死神棺',
      color: '#6e5577',
      radius: 0.6,
      isElite: true,
      isBoss: true,
      immuneKnockback: true,
      stats: {
        normal: { hp: 5000, damage: 0, speed: 0, projectileDamage: 4, teleportDamage: 6 },
        hard: { hp: 6300, damage: 0, speed: 0, projectileDamage: 5, teleportDamage: 7 },
        extreme: { hp: 8000, damage: 0, speed: 0, projectileDamage: 5, teleportDamage: 8 }
      }
    },
    earthGuardian: {
      name: '地底卫士',
      color: '#b08a5a',
      radius: 0.4,
      thrower: 'spear',
      throwRange: 5,
      throwSpeed: 2,
      throwLife: 8,
      stats: {
        normal: { hp: 60, damage: 3, speed: 0.8 },
        hard: { hp: 75, damage: 4, speed: 0.8 },
        extreme: { hp: [90, 120], damage: 4, speed: 0.9 }
      }
    },
    earthCrossbow: {
      name: '地底连弩手',
      color: '#9a8f75',
      radius: 0.4,
      crossbow: true,
      stats: {
        normal: { hp: 65, damage: 0, speed: 0.5, projectileDamage: 3 },
        hard: { hp: 75, damage: 0, speed: 0.6, projectileDamage: 4 },
        extreme: { hp: [90, 115], damage: 0, speed: 0.7, projectileDamage: 4 }
      }
    },
    elementShifter: {
      name: '元素变形怪',
      color: '#b58cff',
      radius: 0.32,
      stats: {
        normal: { hp: 60, damage: 3, speed: 1 },
        hard: { hp: 80, damage: 4, speed: 1 },
        extreme: { hp: [120, 150], damage: 4, speed: 1.2 }
      }
    },
    undergroundGhost: {
      name: '地下幽魂',
      color: '#b7fbd9b3',
      radius: 0.4,
      immunePhysical: true,
      energyVulnerable: 1.5,
      stats: {
        normal: { hp: 80, damage: 4, speed: 0.7 },
        hard: { hp: 95, damage: 4, speed: 0.9 },
        extreme: { hp: [110, 140], damage: 5, speed: 1.1 }
      }
    },
    ironWorm: {
      name: '铁甲蠕虫',
      color: '#8c8f9a',
      radius: 0.3,
      segments: 3,
      totalLength: 1.8,
      flatReduction: 1,
      stats: {
        normal: { hp: 260, damage: 4, speed: 1.7, flatReduction: 1 },
        hard: { hp: 320, damage: 4, speed: 1.7, flatReduction: 2 },
        extreme: { hp: [360, 420], damage: 5, speed: 1.9, flatReduction: 3 }
      }
    },
    waterElement: {
      name: '水元素',
      color: '#66b8e8d9',
      radius: 0.54,
      iceVulnerable: 1.5,
      immunePoison: true,
      immuneSpike: true,
      stats: {
        normal: { hp: 220, damage: 1, speed: 1.2 },
        hard: { hp: 320, damage: 2, speed: 1.4 },
        extreme: { hp: [400, 480], damage: 2, speed: 1.5 }
      }
    },
    perfectOrb: {
      name: '完美圆球',
      color: '#d8d8e8',
      radius: 0.6,
      isElite: true,
      immuneExplosion: true,
      immuneSlow: true,
      stats: {
        normal: { hp: 500, damage: 2, speed: 3.5 },
        hard: { hp: 720, damage: 2, speed: 3.7 },
        extreme: { hp: [815, 880], damage: 3, speed: 4 }
      }
    },
    lostTreasure: {
      name: '失落财宝',
      color: '#e7c96b',
      radius: 0.4,
      immuneEnergy: true,
      damageVulnerable: 3,
      stats: {
        normal: { hp: 500, damage: 1, speed: 0, playerHeal: 5 },
        hard: { hp: 500, damage: 2, speed: 0, playerHeal: 5 },
        extreme: { hp: 500, damage: 3, speed: 0, playerHeal: 5 }
      }
    },
    gluttonWorm: {
      name: '贪餮蠕虫',
      color: '#9b6b8f',
      radius: 0.35,
      isElite: true,
      segments: 6,
      totalLength: 4.2,
      flatReduction: 0,
      stats: {
        normal: { hp: 1800, damage: 4, speed: 1.8 },
        hard: { hp: 2200, damage: 5, speed: 2 },
        extreme: { hp: [2300, 2600], damage: 5, speed: 2.1 }
      }
    },
    geneBoss: {
      name: '幻造基因',
      color: '#8e7bd8',
      radius: 0.68,
      isElite: true,
      isBoss: true,
      keepDistance: 3.5,
      stats: {
        normal: { hp: 1400, damage: 20, speed: 0.4, projectileDamage: 4, healAmount: 20, zoneDamage: 4 },
        hard: { hp: 1750, damage: 20, speed: 0.4, projectileDamage: 5, healAmount: 30, zoneDamage: 6 },
        extreme: { hp: 2100, damage: 20, speed: 0.4, projectileDamage: 6, healAmount: 40, zoneDamage: 7 }
      }
    },
    absurdPlate: {
      name: '荒诞餐盘',
      color: '#f4ead8',
      radius: 0.4,
      physicalVulnerable: 1.5,
      immunePoison: true,
      thrower: 'plate',
      throwRange: 5,
      stats: {
        normal: { hp: 55, damage: 3, speed: 0.8 },
        hard: { hp: 70, damage: 4, speed: 1 },
        extreme: { hp: [90, 120], damage: 4, speed: 1.1 }
      }
    },
    dramaPot: {
      name: '戏剧汤锅',
      color: '#b66b45',
      radius: 0.56,
      healer: { interval: 2.5, range: 3 },
      stats: {
        normal: { hp: 80, damage: 3, speed: 0.6, healAlly: 10 },
        hard: { hp: 110, damage: 4, speed: 0.7, healAlly: 20 },
        extreme: { hp: [140, 170], damage: 5, speed: 0.8, healAlly: 30 }
      }
    },
    pineappleBread: {
      name: '菠萝面包',
      color: '#e4b34d',
      radius: 0.48,
      deathExplosion: { delay: 1, radius: 2.2 },
      stats: {
        normal: { hp: 100, damage: 2, speed: 1 },
        hard: { hp: 135, damage: 3, speed: 1.1 },
        extreme: { hp: [170, 200], damage: 3, speed: 1.3 }
      }
    },
    flameBottle: {
      name: '烈焰酒瓶',
      color: '#8f2636',
      radius: 0.4,
      flameBurst: { threshold: 0.5, radius: 2.2, duration: 3 },
      stats: {
        normal: { hp: 120, damage: 2, speed: 0.9 },
        hard: { hp: 165, damage: 2, speed: 1 },
        extreme: { hp: [200, 240], damage: 2, speed: 1.2 }
      }
    },
    jumpingFish: {
      name: '蹦跳红烧鱼',
      color: '#d76b43',
      radius: 0.52,
      jumpDash: { interval: 0.8, duration: 0.2 },
      iceVulnerable: 1.5,
      energyReduction: 0.75,
      stats: {
        normal: { hp: 70, damage: 3, speed: 0, jumpDashDistance: 1.3 },
        hard: { hp: 90, damage: 4, speed: 0, jumpDashDistance: 1.4 },
        extreme: { hp: [110, 140], damage: 4, speed: 0, jumpDashDistance: 1.6 }
      }
    },
    frozenPlatter: {
      name: '冻肉拼盘',
      color: '#b8d9e8',
      radius: 0.4,
      energyVulnerable: 1.5,
      iceReduction: 0.75,
      stats: {
        normal: { hp: 160, damage: 3, speed: 1.1 },
        hard: { hp: 215, damage: 4, speed: 1.2 },
        extreme: { hp: [280, 320], damage: 4, speed: 1.3 }
      }
    },
    candleDinner: {
      name: '烛光晚餐',
      color: '#f1c96d',
      radius: 0.6,
      isElite: true,
      summoner: {
        interval: 5,
        range: 2,
        types: ['flameBottle', 'jumpingFish', 'frozenPlatter']
      },
      stats: {
        normal: { hp: 550, damage: 5, speed: 1.2 },
        hard: { hp: 680, damage: 5, speed: 1.3 },
        extreme: { hp: [780, 880], damage: 6, speed: 1.4 }
      }
    },
    tomatoSoup: {
      name: '番茄辣汤',
      color: '#d64a3a',
      radius: 0.54,
      splash: { radius: 3.5 },
      stats: {
        normal: { hp: 220, damage: 3, speed: 0.8, splashCount: 3 },
        hard: { hp: 280, damage: 4, speed: 0.9, splashCount: 4 },
        extreme: { hp: [360, 420], damage: 4, speed: 1, splashCount: 5 }
      }
    },
    layerCake: {
      name: '双层大蛋糕',
      color: '#f2c4d8',
      radius: 1,
      isElite: true,
      shrinking: true,
      stats: {
        normal: { hp: 1000, damage: 3, speed: 0.5 },
        hard: { hp: 1200, damage: 4, speed: 0.6 },
        extreme: { hp: [1500, 1800], damage: 4, speed: 0.6 }
      }
    },
    dinnerHost: {
      name: '怪诞主理人',
      color: '#3b2230',
      radius: 0.8,
      isElite: true,
      isBoss: true,
      bossSkillInterval: 10,
      teleport: { trigger: 8, distance: 5 },
      stats: {
        normal: { hp: 2400, damage: 20, speed: 0 },
        hard: { hp: 2900, damage: 20, speed: 0 },
        extreme: { hp: 3600, damage: 20, speed: 0 }
      }
    },
    activationFactor: {
      name: '活化因子',
      color: '#ef7fae',
      radius: 0.48,
      poisonVulnerable: 2,
      iceReduction: 0.25,
      stats: {
        normal: {
          hp: 175,
          damage: 3,
          speed: 1,
          projectileDamage: 4,
          healAmount: 20
        },
        hard: {
          hp: 220,
          damage: 4,
          speed: 1.1,
          projectileDamage: 5,
          healAmount: 30
        },
        extreme: {
          hp: [240, 300],
          damage: 4,
          speed: 1.2,
          projectileDamage: 6,
          healAmount: 40
        }
      }
    }
  };

  const ENEMY_CODEX_ORDER = [
    'slime', 'slimeSmall', 'frozen', 'poison', 'ghost', 'shieldDog', 'shieldSheep',
    'vine', 'poisonLizard', 'dreamRock', 'spellcaster',
    'witheredRose', 'witheredKnight', 'witheredVine', 'fawnBeast', 'fertileRock',
    'fertileTurtle', 'newbornWraith', 'fungus', 'gatekeeper', 'deathCoffin',
    'earthGuardian', 'earthCrossbow', 'elementShifter', 'undergroundGhost',
    'ironWorm', 'waterElement', 'perfectOrb', 'lostTreasure', 'gluttonWorm', 'geneBoss',
    'absurdPlate', 'dramaPot', 'pineappleBread', 'flameBottle', 'jumpingFish',
    'frozenPlatter', 'candleDinner', 'tomatoSoup', 'layerCake', 'dinnerHost',
    'activationFactor'
  ];
// 敌方描述
  const ENEMY_CODEX_NOTES = {
    slime: '死亡后分裂出小史莱姆；难度越高分裂数量越多。',
    slimeSmall: '史莱姆球的分裂产物，不继续分裂。',
    frozen: '远程投掷冰弹一次；免疫冰系伤害，极难下额外免疫减速。',
    poison: '远程投掷毒弹一次；免疫毒系伤害，极难下免疫所有持续伤害。',
    ghost: '受到的非真实伤害减半；不触发陷阱，但会受到陷阱爆炸等非接触效果；不会被陷阱类造物吸引。',
    shieldDog: '单次受到的伤害有上限20/15/15，真伤无视该机制。极难难度下受到击退减半。',
    shieldSheep: '拥有固定减伤1/2/2，真伤无视该减伤。极难难度下受到击退减半。',
    vine: '精英；5m 内持续减速玩家25%，极难下每秒回复10生命。',
    poisonLizard: '高速接近玩家，接触会附加短时间的中毒。',
    dreamRock: '精英；与玩家保持距离，一次发射5发低速弹，极难下受伤时治疗周围敌人2HP。',
    spellcaster: 'BOSS：与玩家保持距离。按弹幕、咒术、牵制、自伤技能循环，极难下跳过自伤技能。弹幕：发射2圈环形子弹。咒术：召唤20HP的玩家分身（存在5秒），受到的伤害一半给予玩家。牵制：玩家移速降低40%持续3s。自伤：对自身造成30点伤害',
    witheredRose: '玩家进入 4.5m 内开始蓄力；蓄力3秒后死亡并对玩家造成真实伤害，即使玩家离开范围也会受伤，蓄力时被击杀会打断。',
    witheredKnight: '周期性自伤2点；因自伤死亡后以半血复活，复活后接触伤害提高至1.5倍且不再自伤。',
    witheredVine: '远离玩家时潜地不可瞄准，靠近后减速玩家并持续自伤1点；潜地时仍可被持续伤害等其他效果作用。',
    fawnBeast: '高速接近玩家，绕着玩家移动并治疗附近受伤的非丰饶麒兽敌人，自身承受等量真伤；冰系易伤50%。极难难度下会发射低速射弹。',
    fertileRock: '持续回血5/6/8，死亡时治疗附近其他敌人20/25/30；冰系易伤50%。',
    fertileTurtle: '附近有单位死亡时叠加1伤害和0.1移速，最多10层；冰系易伤50%。',
    newbornWraith: '精英；物理减伤50%，接触范围隐形且比看起来大，附近任意单位死亡/复活时回10血、加速0.1。',
    fungus: '被击杀后进入倒地状态3s，附近单位死亡提供足够的养料将使其复活，每次复活需要的养料提高；受到能量伤害提高50%。',
    gatekeeper: '精英；周期性静止吟唱，结束后加速60%；吟唱可被击退打断，极难下它存在时敌方死亡/复活会对玩家造成2点脉冲伤害，冷却4s。',
    deathCoffin: 'BOSS；生成时直接出现在玩家位置；不移动且免疫位移，玩家离开8m后传送到玩家上并造成高额伤害；可消耗自身生命复活附近非 BOSS 敌人。偶尔发射环形弹幕。',
    earthGuardian: '与玩家一定距离时投出一次长枪，之后继续靠近；投掷后外观状态改变。',
    earthCrossbow: '与玩家接近后停下，每1秒射出一支弩箭；离得太远会重新靠近，不会后撤。',
    elementShifter: '第一次受到的伤害翻倍；之后对该属性获得高额减伤（90%）。。',
    undergroundGhost: '免疫物理伤害，受到能量伤害提高50%。',
    ironWorm: '生命值较高，三节共用生命，每节都有固定减伤1/2/3。',
    waterElement: '冰系易伤50%，受冰系伤害后80%减速；免疫毒系和尖刺伤害。',
    perfectOrb: '精英；免疫爆炸和减速，从静止开始加速并追踪玩家，具有很高的惯性，速度越高伤害越高。受到击退会减速',
    lostTreasure: '免疫能量且受到其他伤害提高200%；无视减速；每2秒朝玩家冲刺一次，死亡时治疗玩家5HP，并提供10点人物经验。',
    gluttonWorm: '精英；六节共用生命，接触玩家会施加黑暗和减速。',
    geneBoss: 'BOSS；每6秒记录下一次受到的基础属性伤害（物理/毒/冰/能量）并免疫该属性；每6秒会交替使用领域、精神箭和精神混乱。领域：玩家离开领域会受到伤害。精神箭：攻击到的敌人恢复HP且不消耗穿透。精神混乱：反转玩家移动方向。',
    absurdPlate: '随机以叉子或餐勺形态出现，接近后投掷；投出后变成空盘，仍会接触伤害。物理易伤50%，免疫毒系。',
    dramaPot: '周期性治疗自身周围生命值未满的敌方10/20/30HP，不治疗自己；会显示鸡腿回血粒子。',
    pineappleBread: '死亡后留下1秒爆炸预警，然后对周围玩家及其造物造成范围伤害。',
    flameBottle: '首次降至半血时破碎并加速，原地留下持续火圈，为范围内玩家及其造物施加着火。',
    jumpingFish: '不移动，每0.8秒朝玩家冲刺一次，无视减速和嘲讽，冲刺距离为普通1.3米、困难1.4米、极难1.6米；每次冲刺对同一目标只结算一次接触伤害。冰系易伤50%、能量减伤75%。',
    frozenPlatter: '受到伤害时原地掉落冻肉，玩家踩到会被减速；能量易伤50%、冰系减伤75%。',
    candleDinner: '精英；每5秒召唤烈焰酒瓶、蹦跳红烧鱼或冻肉拼盘；极难下每次受伤会缩短召唤冷却。',
    tomatoSoup: '受到伤害时在周围撒下3/4/5处热汤汁，玩家及其造物接触会受到1点伤害并消耗汤汁。',
    layerCake: '精英；血量越低体型越小、速度越快；极难下造成接触伤害会回复50生命。',
    dinnerHost: 'BOSS；远离玩家时传送到玩家身边，周期性使用大乱炖、热情点燃或酣醉时刻。大乱炖：所有敌方随机到玩家为中心的环形区域。热情点燃，放出5个大炸弹。酣醉时刻：玩家身边多出4个分身（存在8秒），受到伤害50%给予玩家。',
    activationFactor: '随机事件“活化潭”的敌人；受到毒系伤害×2、冰系伤害-25%；每1.8秒停止0.6秒后发射无限穿透、会治疗敌人的精神箭，可被嘲讽。'
  };
// 战利品价格设置、背包道具
  const LOOT_ITEMS = {
    slimeGel: { name: '史莱姆粘液', value: 1 },
    frozenMeat: { name: '冻肉', value: 1 },
    moldyMeat: { name: '霉肉', value: 1 },
    phantomYarn: { name: '幻纱', value: 2 },
    rustShield: { name: '锈盾', value: 2 },
    purpleThorn: { name: '紫棘', value: 3 },
    venom: { name: '毒液', value: 3 },
    floatingRock: { name: '漂浮岩', value: 3 },
    curseTalisman: { name: '咒符', value: 10 },
    witheredCore: { name: '枯萎核心', value: 1 },
    fertileCore: { name: '丰饶核心', value: 2 },
    otherShoreCore: { name: '彼岸核心', value: 3 },
    edibleFungus: { name: '食用菌', value: 1 },
    soulCoffin: { name: '灵魂棺木', value: 10 },
    undergroundCore: { name: '地下核心', value: 1 },
    geneCell: { name: '幻造细胞', value: 1 },
    oscillationWisp: { name: '振荡灵', value: 2 },
    hardIron: { name: '硬铁', value: 2 },
    lifeWater: { name: '生命水', value: 2 },
    gyroscope: { name: '陀螺仪', value: 3 },
    silverCoin: { name: '银币', value: 5 },
    corruptedCarapace: { name: '腐化甲壳', value: 3 },
    geneSoma: { name: '幻造胞体', value: 10 },
    ruinSilver: { name: '遗迹银币', value: 5 },
    porcelainShard: { name: '破碎瓷片', value: 1 },
    aftertaste: { name: '回味', value: 2 },
    mellow: { name: '香醇', value: 2 },
    souvenir: { name: '纪念', value: 5 },
    mask: { name: '面具', value: 10 },
    activator: { name: '活化剂', value: 2 },
    glitchLoot: { name: '▓▒▓▒', value: 1 },
    omniscience: {
      name: '全知体验',
      value: 0,
      price: 50,
      usable: true,
      effect: 'proficiency',
      desc: '在背包中使用：所有已解锁武器的熟练度 +50，最高不超过 1200。'
    },
    bottledSoul: {
      name: '瓶装魂魄',
      value: 0,
      price: 50,
      usable: true,
      effect: 'experience',
      desc: '在背包中使用：增加 100 人物经验。'
    },
    packedMeal: {
      name: '打包饭菜',
      value: 0,
      price: 10,
      usable: true,
      effect: 'randomLoot',
      desc: '在背包中使用：随机获得 1 个战利品（不包含商店道具和制造蓝图）。'
    },
    blueprintFleshPillar: {
      name: '血肉柱蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'fleshPillar',
      desc: '制造台材料：与史莱姆粘液×80、冻肉×80、霉肉×80 一起制造血肉柱。购买上限 1 张，无法出售。'
    },
    blueprintUndertaker: {
      name: '送葬人蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'undertaker',
      desc: '制造台材料：与灵魂棺木、枯萎核心×80、丰饶核心×60 一起制造送葬人。购买上限 1 张，无法出售。'
    },
    blueprintChimera: {
      name: '幻造兽蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'chimera',
      desc: '制造台材料：与幻造细胞×80、幻造胞体一起制造幻造兽。购买上限 1 张，无法出售。'
    },
    blueprintGauzeShield: {
      name: '纱盾蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'gauzeShield',
      desc: '制造台材料：与幻纱×40、锈盾×60、史莱姆粘液×80、毒液×20 一起制造纱盾。购买上限 1 张，无法出售。'
    },
    blueprintWondrousVineRock: {
      name: '邪恶蔓岩蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'wondrousVineRock',
      desc: '制造台材料：与紫棘、漂浮岩、咒符各 1 个一起制造神奇蔓岩。购买上限 1 张，无法出售。'
    },
    blueprintWitheredNucleus: {
      name: '枯萎原核蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'witheredNucleus',
      desc: '制造台材料：与枯萎核心×120、彼岸核心一起制造枯萎原核。购买上限 1 张，无法出售。'
    },
    blueprintFertileNucleus: {
      name: '丰饶原核蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'fertileNucleus',
      desc: '制造台材料：与丰饶核心×80、彼岸核心一起制造丰饶原核。购买上限 1 张，无法出售。'
    },
    blueprintCorruptedMushroom: {
      name: '腐化蘑菇蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'corruptedMushroom',
      desc: '制造台材料：与食用菌×50、地下核心×50、腐化甲壳一起制造腐化蘑菇。购买上限 1 张，无法出售。'
    },
    blueprintOscillationSafe: {
      name: '振荡保险箱蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'oscillationSafe',
      desc: '制造台材料：与振荡灵×50、硬铁×50、遗迹银币×20、银币×20 一起制造振荡保险箱。购买上限 1 张，无法出售。'
    },
    blueprintWaterShuriken: {
      name: '飞水手里剑蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'waterShuriken',
      desc: '制造台材料：与硬铁×20、生命水×50、陀螺仪×2 一起制造飞水手里剑。购买上限 1 张，无法出售。'
    },
    blueprintShardPlate: {
      name: '破片瓷盘蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'shardPlate',
      desc: '制造台材料：与破碎瓷片×100、回味×50 一起制造破片瓷盘。购买上限 1 张，无法出售。'
    },
    blueprintAromaTornado: {
      name: '香味龙卷蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'aromaTornado',
      desc: '制造台材料：与香醇×60、生命水×20、陀螺仪×1 一起制造香味龙卷。购买上限 1 张，无法出售。'
    },
    blueprintDoubleDrama: {
      name: '双面戏剧蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'doubleDrama',
      desc: '制造台材料：与咒符×1、幻造细胞×80、面具×1 一起制造双面戏剧。购买上限 1 张，无法出售。'
    },
    blueprintPsychicBow: {
      name: '念力弓蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'psychicBow',
      desc: '制造台材料：与活化剂×20 一起制造念力弓。购买上限 1 张，无法出售。'
    },
    blueprintStickyBallBook: {
      name: '粘球蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'stickyBallBook',
      desc: '制造台材料：与活化剂×20 一起制造粘球召唤书。购买上限 1 张，无法出售。'
    },
    blueprintStarCoreArmor: {
      name: '星核铠甲蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'starCoreArmor',
      desc: '制造台材料：与地下核心×120、腐化甲壳×2、漂浮岩×1 一起制造星核铠甲。购买上限 1 张，无法出售。'
    },
    blueprintMissingNo: {
      name: 'MissingNo.蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'weapon',
      targetId: 'missingNo',
      desc: '制造台材料：与▓▒▓▒×1 一起制造 MissingNo.。购买上限 1 张，无法出售。'
    },
    blueprintLv999Cassette: {
      name: 'Lv999卡带蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'lv999Cassette',
      desc: '制造台材料：与幻造细胞×80、回味×120 一起制造Lv999卡带。购买上限 1 张，无法出售。'
    },
    blueprintBanquetMask: {
      name: '晚宴面具蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'banquetMask',
      desc: '制造台材料：与回味×50、面具×1 一起制造晚宴面具。购买上限 1 张，无法出售。'
    },
    blueprintMemorialCoat: {
      name: '纪念风衣蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'memorialCoat',
      desc: '制造台材料：与生命水×40、回味×50、纪念×2 一起制造纪念风衣。购买上限 1 张，无法出售。'
    },
    blueprintEngineeringGuide: {
      name: '工程指南蓝图',
      value: 0,
      price: BLUEPRINT_PRICE,
      blueprint: true,
      craftType: 'relic',
      targetId: 'engineeringGuide',
      desc: '制造台材料：与陀螺仪×1、硬铁×25 一起制造工程指南。购买上限 1 张，无法出售。'
    }
  };
// 战利品掉率
  const ENEMY_LOOT = {
    slime: [{ id: 'slimeGel', chance: 0.25 }],
    frozen: [{ id: 'frozenMeat', chance: 0.25 }],
    poison: [{ id: 'moldyMeat', chance: 0.25 }],
    ghost: [{ id: 'phantomYarn', chance: 0.2 }],
    shieldDog: [{ id: 'rustShield', chance: 0.2 }],
    shieldSheep: [{ id: 'rustShield', chance: 0.2 }],
    vine: [{ id: 'purpleThorn', chance: 0.5 }],
    poisonLizard: [{ id: 'venom', chance: 0.2 }],
    dreamRock: [{ id: 'floatingRock', chance: 0.5 }],
    spellcaster: [{ id: 'curseTalisman', chance: 1 }],
    witheredRose: [{ id: 'witheredCore', chance: 0.25 }],
    witheredKnight: [{ id: 'witheredCore', chance: 0.25 }],
    witheredVine: [{ id: 'witheredCore', chance: 0.25 }],
    fawnBeast: [{ id: 'fertileCore', chance: 0.2 }],
    fertileRock: [{ id: 'fertileCore', chance: 0.2 }],
    fertileTurtle: [{ id: 'fertileCore', chance: 0.2 }],
    newbornWraith: [{ id: 'otherShoreCore', chance: 0.5 }],
    gatekeeper: [{ id: 'otherShoreCore', chance: 0.5 }],
    fungus: [{ id: 'edibleFungus', chance: 1 }],
    deathCoffin: [{ id: 'soulCoffin', chance: 1 }],
    earthGuardian: [{ id: 'undergroundCore', chance: 0.25 }],
    earthCrossbow: [{ id: 'undergroundCore', chance: 0.25 }],
    elementShifter: [{ id: 'geneCell', chance: 0.25 }],
    undergroundGhost: [{ id: 'oscillationWisp', chance: 0.2 }],
    ironWorm: [{ id: 'hardIron', chance: 0.2 }],
    waterElement: [{ id: 'lifeWater', chance: 0.25 }],
    perfectOrb: [{ id: 'gyroscope', chance: 0.5 }],
    lostTreasure: [{ id: 'silverCoin', chance: 0.5 }],
    gluttonWorm: [{ id: 'corruptedCarapace', chance: 0.5 }],
    geneBoss: [{ id: 'geneSoma', chance: 1 }],
    absurdPlate: [{ id: 'porcelainShard', chance: 0.25 }],
    dramaPot: [{ id: 'aftertaste', chance: 0.2 }],
    pineappleBread: [{ id: 'aftertaste', chance: 0.2 }],
    flameBottle: [{ id: 'mellow', chance: 0.2 }],
    jumpingFish: [{ id: 'aftertaste', chance: 0.2 }],
    frozenPlatter: [{ id: 'aftertaste', chance: 0.2 }],
    candleDinner: [{ id: 'souvenir', chance: 0.5 }],
    tomatoSoup: [{ id: 'aftertaste', chance: 0.2 }],
    layerCake: [{ id: 'souvenir', chance: 0.5 }],
    dinnerHost: [{ id: 'mask', chance: 1 }],
    activationFactor: [{ id: 'activator', chance: 0.5 }]
  };
// 敌方出场时间
  const LEVELS = {
    1: {
      id: 1,
      name: '第一大关',
      short: '被饲养的怪物和咒术师',
      desc: '7 种普通敌人、2 种精英，BOSS 为咒术师。',
      initialType: 'slime',
      normals: [
        { id: 'slime', time: 0 },
        { id: 'frozen', time: 50 },
        { id: 'poison', time: 100 },
        { id: 'ghost', time: 180 },
        { id: 'shieldDog', time: 240 },
        { id: 'shieldSheep', time: 330 },
        { id: 'poisonLizard', time: 420 }
      ],
      elites: [
        { id: 'vine', time: 300 },
        { id: 'dreamRock', time: 450 }
      ],
      boss: { id: 'spellcaster', time: 600 }
    },
    2: {
      id: 2,
      name: '第二大关',
      short: '枯萎与丰饶',
      desc: '7 种普通敌人、2 种精英，BOSS 为死神棺。',
      initialType: 'witheredRose',
      normals: [
        { id: 'witheredRose', time: 0 },
        { id: 'witheredKnight', time: 60 },
        { id: 'witheredVine', time: 120 },
        { id: 'fawnBeast', time: 180 },
        { id: 'fertileRock', time: 240 },
        { id: 'fertileTurtle', time: 360 },
        { id: 'fungus', time: 420 }
      ],
      elites: [
        { id: 'newbornWraith', time: 300 },
        { id: 'gatekeeper', time: 450 }
      ],
      boss: { id: 'deathCoffin', time: 600 }
    },
    3: {
      id: 3,
      name: '第三大关',
      short: '地底与幻造',
      desc: '7 种普通敌人、2 种精英，BOSS 为幻造基因。',
      initialType: 'earthGuardian',
      normals: [
        { id: 'earthGuardian', time: 0 },
        { id: 'earthCrossbow', time: 40 },
        { id: 'elementShifter', time: 100 },
        { id: 'undergroundGhost', time: 180 },
        { id: 'ironWorm', time: 240 },
        { id: 'waterElement', time: 360 },
        { id: 'lostTreasure', time: 470 }
      ],
      elites: [
        { id: 'perfectOrb', time: 300 },
        { id: 'gluttonWorm', time: 450 }
      ],
      boss: { id: 'geneBoss', time: 600 }
    },
    4: {
      id: 4,
      name: '第四大关',
      short: '怪诞晚宴',
      desc: '7 种普通敌人、2 种精英，BOSS 为怪诞主理人。',
      initialType: 'absurdPlate',
      normals: [
        { id: 'absurdPlate', time: 0 },
        { id: 'dramaPot', time: 50 },
        { id: 'pineappleBread', time: 100 },
        { id: 'flameBottle', time: 160 },
        { id: 'jumpingFish', time: 240 },
        { id: 'frozenPlatter', time: 320 },
        { id: 'tomatoSoup', time: 400 }
      ],
      elites: [
        { id: 'candleDinner', time: 300 },
        { id: 'layerCake', time: 450 }
      ],
      boss: { id: 'dinnerHost', time: 600 }
    }
  };

  const LEVEL_ORDER = [1, 2, 3, 4];
  const ALL_NORMAL_ENEMY_IDS = LEVEL_ORDER.flatMap(
    (levelId) => LEVELS[levelId].normals.map((entry) => entry.id)
  );
  const ALL_ELITE_ENEMY_IDS = LEVEL_ORDER.flatMap(
    (levelId) => LEVELS[levelId].elites.map((entry) => entry.id)
  );

  const EVENT_CHECK_INTERVAL = 30;
  const EVENT_CHECK_COUNT = 20;
  const ACTIVATION_POOL_SPAWN_INTERVAL = 0.8;
  const ACTIVATION_POOL_SPAWN_DISTANCE = 13.5;
  const EVENT_DEFS = [
    { id: 'slimeCloud', name: '史莱姆云', desc: '气球史莱姆和钱包从边缘飘来。', duration: 20 },
    { id: 'sandstorm', name: '沙尘暴', desc: '沙尘牵引。', duration: 25 },
    { id: 'abyssRift', name: '深渊裂隙', desc: '随机敌怪从裂隙溢出，击杀裂隙提高生命上限。', duration: 20 },
    { id: 'scavengerSupport', name: '拾荒猴支援', desc: '两只拾荒猴前来支援。', duration: 2 },
    { id: 'scorchingSun', name: '烈日', desc: '敌人燃烧，但刷怪加快且体力停止恢复。', duration: 20 },
    { id: 'bloodAltar', name: '鲜血祭坛', desc: '寻找祭坛，激活后大幅提高 BOSS 生命上限以换取祝福。', duration: 4 },
    { id: 'bloodMoon', name: '血月', desc: '刷怪加快，战利品概率提高。', duration: 20 },
    { id: 'meteorShower', name: '流星雨', desc: '陨石随机落下。', duration: 20 },
    { id: 'merchant', name: '商队', desc: '站在商品上，用资源购买临时强化。', duration: 30 },
    { id: 'windyDay', name: '大风天', desc: '强风来袭。', duration: 20 },
    { id: 'activationPool', name: '活化潭', desc: '活化因子不断出现，你的体能大幅提高。', duration: 20 }
  ];
  const BLESSINGS = [
    { id: 'vitality', name: '生命祝福', desc: '生命上限 +5，并回复 5 点生命。' },
    { id: 'protection', name: '守护祝福', desc: '受到的伤害 -10%。' },
    { id: 'regen', name: '恢复祝福', desc: '自然恢复 +0.1/s。' },
    { id: 'haste', name: '迅捷祝福', desc: '移动速度 +5%。' },
    { id: 'staminaRegen', name: '体力祝福', desc: '体力恢复 +1/s。' },
    { id: 'staminaMax', name: '体力容量', desc: '体力上限 +10，并回复 10 点体力。' }
  ];

  const SAVE_STORAGE_KEY = 'survivor-prototype-save-v1';
  const SAVE_SLOT_COUNT = 3;
  const DEFAULT_KEYBINDS = {
    up: 'KeyW',
    down: 'KeyS',
    left: 'KeyA',
    right: 'KeyD',
    run: 'ShiftLeft',
    pause: 'Escape',
    weapon1: 'Digit1',
    weapon2: 'Digit2',
    weapon3: 'Digit3'
  };
  const DEFAULT_SETTINGS = {
    background: 'industrial',
    brightness: 100,
    musicVolume: 70,
    sfxVolume: 70,
    joystickSide: 'left',
    playerSkin: 'cell',
    playerEffect: 'direction',
    playerEffectColor: 'auto',
    keys: { ...DEFAULT_KEYBINDS }
  };
//设置
  const BACKGROUND_OPTIONS = [
    { id: 'industrial', name: '工厂', desc: '钢灰工业' },
    { id: 'none', name: '虚空', desc: '深空星海' },
    { id: 'desert', name: '赤沙峡谷', desc: '暖沙赤金' },
    { id: 'abyss', name: '深渊巨兽', desc: '猩红深渊' }
  ];
  const MENU_THEME_CLASSES = {
    industrial: 'theme-industrial',
    none: 'theme-void',
    desert: 'theme-desert',
    abyss: 'theme-abyss'
  };
  const DESERT_FLOW = {
    stepInterval: 3,
    amplitude: 1.35,
    strataSpacing: 4.2,
    strataSample: 2.2,
    dotSpacing: 2.4
  };
  const ABYSS_RINGS = [
    { radius: 10, band: 0.8, teeth: 96, toothMin: 0.55, toothMax: 1.15, direction: -1, speed: 0.06, phase: 0 },
    { radius: 20, band: 0.9, teeth: 168, toothMin: 0.65, toothMax: 1.35, direction: 1, speed: 0.06, phase: 0.8 },
    { radius: 30, band: 1, teeth: 240, toothMin: 0.75, toothMax: 1.5, direction: -1, speed: 0.06, phase: 1.6 }
  ];
  const VOID_STAR_COUNT = 520;
  const VOID_TWINKLE_COUNT = 64;
  const VOID_DUST_COUNT = 80;
  const VOID_STAR_COLORS = ['236, 243, 255', '183, 155, 255', '107, 228, 255'];
  const VOID_NEBULA_DEFS = [
    { x: 12, y: 12, r: 18, phase: 0, alpha: 0.2, rgb: '117, 83, 206' },
    { x: 38, y: 14, r: 16, phase: 1.3, alpha: 0.16, rgb: '53, 190, 218' },
    { x: 14, y: 38, r: 17, phase: 2.1, alpha: 0.16, rgb: '183, 155, 255' },
    { x: 38, y: 38, r: 18, phase: 3.2, alpha: 0.14, rgb: '53, 190, 218' },
    { x: 25, y: 25, r: 20, phase: 4.4, alpha: 0.18, rgb: '117, 83, 206' }
  ];
  const TOUCH_SIDE_OPTIONS = [
    { id: 'left', name: '摇杆在左', desc: '武器 HUD 在右' },
    { id: 'right', name: '摇杆在右', desc: '武器 HUD 在左' }
  ];
  const PLAYER_SKIN_OPTIONS = [
    { id: 'cell', name: '蓝色细胞', desc: '默认', accent: '#7bd5ff', rgb: '123, 213, 255' },
    { id: 'coin', name: '方孔铜钱', desc: '旋转 / 透明方孔', accent: '#d79a4b', rgb: '215, 154, 75' },
    { id: 'loader', name: '加载中...', desc: '旋转蓝色光环', accent: '#6bd5ff', rgb: '107, 213, 255' },
    { id: 'meatball', name: '肉丸', desc: '棕色肉丸', accent: '#b06a3b', rgb: '176, 106, 59' },
    { id: 'waterdrop', name: '水珠', desc: '轻微晃动', accent: '#8fd8ff', rgb: '143, 216, 255' },
    { id: 'egg', name: '荷包蛋', desc: '蛋白与蛋黄', accent: '#ffd166', rgb: '255, 209, 102' }
  ];
  const PLAYER_EFFECT_OPTIONS = [
    { id: 'direction', name: '指示线' },
    { id: 'afterimage', name: '残影' },
    { id: 'trail', name: '拖尾' }
  ];
  const PLAYER_EFFECT_COLORS = [
    { id: 'blue', name: '冰蓝', color: '#7bd5ff', rgb: '123, 213, 255' },
    { id: 'cyan', name: '青色', color: '#6be4ff', rgb: '107, 228, 255' },
    { id: 'gold', name: '金色', color: '#ffcf72', rgb: '255, 207, 114' },
    { id: 'red', name: '赤红', color: '#ff6b75', rgb: '255, 107, 117' },
    { id: 'green', name: '绿色', color: '#7bffb2', rgb: '123, 255, 178' },
    { id: 'violet', name: '紫色', color: '#b79bff', rgb: '183, 155, 255' }
  ];
  const CANDY_COLORS = ['#b8b8c8', '#7ee08a', '#6fb7ff', '#ff6b6b', '#ff9ad5'];
  const KEY_ACTION_LABELS = {
    up: '上',
    down: '下',
    left: '左',
    right: '右',
    run: '奔跑',
    pause: '暂停',
    weapon1: '武器 1 主动',
    weapon2: '武器 2 主动',
    weapon3: '武器 3 主动'
  };

  let saveData = null;

  const QUERY = new URLSearchParams(window.location.search);
  const DEBUG = QUERY.has('debug');
  const AUTOSTART = QUERY.has('autostart');

  // 仅调试/自动试玩使用：可暂停实时模拟、固定随机种子、对状态做快照与恢复。
  // 玩法随机走 gameRandom()：普通游玩时等同 Math.random()，调试固定种子时走独立 PRNG，
  // 这样渲染、音频等非玩法随机不会打乱玩法随机序列。
  let debugRandomState = null;
  let debugSimPaused = false;

  function gameRandom() {
    if (debugRandomState === null) return Math.random();
    debugRandomState = (debugRandomState + 0x6d2b79f5) >>> 0;
    let t = debugRandomState;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const TOUCH_DEVICE = window.matchMedia('(pointer: coarse)').matches
    || (navigator.maxTouchPoints || 0) > 0;
  const QUERY_DIFFICULTY = QUERY.get('difficulty');
  const INITIAL_DIFFICULTY = DIFFICULTY_ORDER.includes(QUERY_DIFFICULTY)
    ? QUERY_DIFFICULTY
    : 'normal';
  const QUERY_LEVEL = Number(QUERY.get('level'));
  const INITIAL_LEVEL = LEVEL_ORDER.includes(QUERY_LEVEL) ? QUERY_LEVEL : 1;

  // ============================================================
  // DOM
  // ============================================================

  const $ = (id) => document.getElementById(id);

  const ui = {
    canvas: $('game'),
    ctx: null,
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: 1,
    menu: $('menu'),
    menuPanel: $('menu-panel'),
    menuDemoBadge: $('menu-demo-badge'),
    menuDemoToggle: $('menu-demo-toggle'),
    menuDemoToggleIcon: $('menu-demo-toggle-icon'),
    menuDemoToggleLabel: $('menu-demo-toggle-label'),
    menuDemoWeapons: $('menu-demo-weapons'),
    help: $('help'),
    hud: $('hud'),
    pause: $('pause'),
    pauseBlessings: $('pause-blessings'),
    result: $('result'),
    records: $('records'),
    recordsList: $('records-list'),
    recordsHistory: $('records-history'),
    recordsHistoryBtn: $('records-history-btn'),
    recordsStats: $('records-stats'),
    recordsStatsBtn: $('records-stats-btn'),
    recordsSubtitle: $('records-subtitle'),
    guide: $('guide'),
    inventory: $('inventory'),
    shopCurrency: $('shop-currency'),
    shopList: $('shop-list'),
    shopHint: $('shop-hint'),
    inventoryList: $('inventory-list'),
    crafting: $('crafting'),
    craftingList: $('crafting-list'),
    craftingInventory: $('crafting-inventory'),
    craftingHint: $('crafting-hint'),
    craftingCurrency: $('crafting-currency'),
    saveDeleteConfirm: $('save-delete-confirm'),
    saveDeleteText: $('save-delete-text'),
    blessingSelect: $('blessing-select'),
    blessingOptions: $('blessing-options'),
    eventStatus: $('event-status'),
    eventStatusName: $('event-status-name'),
    eventStatusDesc: $('event-status-desc'),
    eventStatusTimer: $('event-status-timer'),
    codex: $('codex'),
    codexContent: $('codex-content'),
    debug: $('debug'),
    startBtn: $('start-btn'),
    levelPicker: $('level-picker'),
    levelDesc: $('level-desc'),
    difficultyPicker: $('difficulty-picker'),
    difficultyDesc: $('difficulty-desc'),
    difficultyBadge: $('difficulty-badge'),
    weaponSelect: $('weapon-select'),
    weaponSelectGrid: $('weapon-select-grid'),
    weaponSelectCount: $('weapon-select-count'),
    weaponSelectHint: $('weapon-select-hint'),
    weaponSelectConfirm: $('weapon-select-confirm'),
    weaponSelectCancel: $('weapon-select-cancel'),
    weaponSelectBtn: $('weapon-select-btn'),
    menuWeapons: $('menu-weapons'),
    menuRelics: $('menu-relics'),
    relicSelectBtn: $('relic-select-btn'),
    relicSelect: $('relic-select'),
    relicSelectGrid: $('relic-select-grid'),
    relicSelectCount: $('relic-select-count'),
    relicSelectHint: $('relic-select-hint'),
    relicSelectConfirm: $('relic-select-confirm'),
    relicSelectCancel: $('relic-select-cancel'),
    weaponBar: $('weapon-bar'),
    relicBar: $('relic-bar'),
    hudHint: $('hud-hint'),
    joystick: $('joystick'),
    joystickKnob: $('joystick-knob'),
    touchPause: $('touch-pause'),
    touchSidePicker: $('touch-side-picker'),
    hpFill: $('hp-fill'),
    hpText: $('hp-text'),
    moveSpeed: $('move-speed'),
    touchMoveSpeed: $('touch-move-speed'),
    staminaFill: $('stamina-fill'),
    staminaText: $('stamina-text'),
    timer: $('timer'),
    timerCaption: $('timer-caption'),
    bossBar: $('boss-bar'),
    bossName: $('boss-name'),
    bossFill: $('boss-fill'),
    kills: $('kills'),
    damageTotal: $('damage-total'),
    playerLevel: $('player-level'),
    expFill: $('exp-fill'),
    expText: $('exp-text'),
    upgradeReady: $('upgrade-ready'),
    ruinStatus: $('ruin-status'),
    runToast: $('run-toast'),
    tutorialCoach: $('tutorial-coach'),
    tutorialCoachKicker: $('tutorial-coach-kicker'),
    tutorialCoachTitle: $('tutorial-coach-title'),
    tutorialCoachText: $('tutorial-coach-text'),
    tutorialCoachAction: $('tutorial-coach-action'),
    tutorialCoachSkip: $('tutorial-coach-skip'),
    tutorialCompleteToast: $('tutorial-complete-toast'),
    tutorialCompleteClose: $('tutorial-complete-close'),
    welcome: $('welcome'),
    welcomeEnter: $('welcome-enter'),
    starterTutorial: $('starter-tutorial'),
    menuPlayerLevel: $('menu-player-level'),
    menuExpFill: $('menu-exp-fill'),
    menuExpText: $('menu-exp-text'),
    menuUnlockPoints: $('menu-unlock-points'),
    menuHint: $('menu-hint'),
    starterSelectBtn: $('starter-select-btn'),
    levelUnlockBtn: $('level-unlock-btn'),
    levelUnlock: $('level-unlock'),
    levelUnlockGrid: $('level-unlock-grid'),
    levelUnlockCount: $('level-unlock-count'),
    levelUnlockHint: $('level-unlock-hint'),
    levelUnlockConfirm: $('level-unlock-confirm'),
    levelUnlockCancel: $('level-unlock-cancel'),
    starterSelect: $('starter-select'),
    starterSelectGrid: $('starter-select-grid'),
    starterSelectCount: $('starter-select-count'),
    starterSelectHint: $('starter-select-hint'),
    starterSelectConfirm: $('starter-select-confirm'),
    starterSelectCancel: $('starter-select-cancel'),
    weaponCards: [],
    resultEyebrow: $('result-eyebrow'),
    resultTitle: $('result-title'),
    resultSubtitle: $('result-subtitle'),
    resultTutorialNote: $('result-tutorial-note'),
    statTime: $('stat-time'),
    statKills: $('stat-kills'),
    statDealt: $('stat-dealt'),
    statTaken: $('stat-taken'),
    resultDamage: $('result-damage'),
    statDifficulty: $('stat-difficulty'),
    statLevel: $('stat-level'),
    keybindList: $('keybind-list'),
    backgroundPicker: $('background-picker'),
    playerSkinPicker: $('player-skin-picker'),
    playerColorPicker: $('player-color-picker'),
    playerEffectPicker: $('player-effect-picker'),
    brightnessSlider: $('brightness-slider'),
    brightnessValue: $('brightness-value'),
    musicVolumeSlider: $('music-volume-slider'),
    musicVolumeValue: $('music-volume-value'),
    sfxVolumeSlider: $('sfx-volume-slider'),
    sfxVolumeValue: $('sfx-volume-value'),
    saveSlotList: $('save-slot-list'),
    settingsHint: $('settings-hint')
  };

  // ============================================================
  // 状态
  // ============================================================

  let state = {
    mode: 'menu',
    time: 0,
    kills: 0,
    damageDealt: 0,
    damageByWeapon: {},
    damageTaken: 0,
    difficulty: INITIAL_DIFFICULTY,
    levelId: INITIAL_LEVEL,
    loadout: DEFAULT_WEAPON_IDS.slice(),
    weaponLevels: {},
    relicIds: DEFAULT_RELIC_IDS.slice(),
    player: null,
    enemies: [],
    projectiles: [],
    psychicStrings: [],
    enemyProjectiles: [],
    dinnerHazards: [],
    burns: [],
    porcelainDisc: null,
    dramaPuppet: null,
    elementMarks: { ice: null, fire: null },
    elementLinkTimer: 0.5,
    elementLinkPair: '',
    pineappleSlices: [],
    aromaVortex: null,
    frameId: 0,
    traps: [],
    mines: [],
    rods: [],
    gravityFields: [],
    enemyPulls: [],
    enemyFragments: [],
    enemyAfterimages: [],
    fruits: [],
    candies: [],
    patches: [],
    forestRoots: [],
    cart: null,
    effects: [],
    bombs: [],
    clones: [],
    sacs: [],
    stickyBalls: [],
    iceFields: [],
    launchers: [],
    energyTowers: [],
    vulture: null,
    monkeys: [],
    spiderTower: null,
    spiderWebs: [],
    chimeras: [],
    tombstone: null,
    mushroomClusters: [],
    mushroomForests: [],
    undeadGuard: null,
    eventState: null,
    blessings: [],
    runSpawnIntervalMultiplier: 1,
    eventBossHpMultiplier: 1,
    grenades: [],
    balloons: [],
    balloonBursts: [],
    damageNumbers: [],
    ruins: [],
    proficiencyTimer: 0,
    activeRuin: null,
    noticeTimer: 0,
    noticeText: '',
    noticeColor: '#ffe66d',
    noticeQueue: [],
    runRelicUnlocks: [],
    runAcceptanceReward: 0,
    runAcceptanceStacks: 0,
    danmaku: [],
    camera: { x: WORLD.w / 2, y: WORLD.h / 2 },
    shake: 0,
    hitFlash: 0,
    spawnTimer: LEVEL.spawnFirstDelay,
    packTimer: 20,
    initialBurst: true,
    eliteSpawned: {},
    eliteSeen: [],
    eliteRollTimer: 0,
    bossSpawned: false,
    invincible: false,
    keys: new Set(),
    input: {
      up: false,
      down: false,
      left: false,
      right: false,
      run: false,
      stickActive: false,
      stickX: 0,
      stickY: 0,
      stickMagnitude: 0,
      stickRun: false,
      movementLock: false,
      stationaryActions: 0
    },
    acc: 0,
    fps: 60,
    fpsFrames: 0,
    fpsTime: 0,
    settings: JSON.parse(JSON.stringify(DEFAULT_SETTINGS)),
    progress: {
      level: 1,
      exp: 0,
      currency: 0,
      clears: {},
      clearCounts: {},
      totalRuns: 0,
      inventory: [],
      weaponProficiency: {},
      unlockedWeapons: {},
      pendingWeaponUnlocks: 0,
      unlockTokens: createEmptyUnlockTokens(),
      starterSelected: false,
      starterWeaponIds: [],
      welcomeShown: false,
      unlockedRelics: ['fruitBag'],
      tutorial: createDefaultTutorial()
    },
    activeSlot: 1,
    rebindingAction: null,
    pendingDeleteSlot: null
  };

  let lastFrame = performance.now();
  let nextEntityId = 1;
  let weaponDraft = [];
  let weaponLevelDraft = {};
  let unlockDraftId = null;
  let starterDraft = [];
  let relicDraft = [];
  let codexTab = 'weapons';
  let codexReturnToPause = false;
  let recordsView = 'records';
  let tutorialStepKey = null;
  let tutorialTargetElement = null;
  let tutorialCompleteTimer = null;
  let combatTipTimer = null;
  let menuHintTimer = null;
//历史修改
  const CHANGE_HISTORY = [
    {
      date: '2026-12-15',
      title: '限制BOSS分身存在时间',
      status: '已调整',
      problem: '咒术师的分身没有存在时间上限，怪诞主理人的分身存在时间偏长。',
      fix: '咒术师分身存在时间设为5秒，怪诞主理人的分身存在时间设为8秒；时间到后自动消散。'
    },
    {
      date: '2026-12-15',
      title: '做了武器的数值调整',
      status: '已加入',
      problem: '部分武器在后期过于难以使用，有些武器数值过低。',
      fix: '增加了奥术球的眩晕概率和穿透、伤害。增加了食人鱼的减速效果。为毒弓添加了减速效果和调整了强毒模式。提高了兔子饲养手册的伤害和技能持续时间。提高了火焰车的眩晕概率。提高了共生秃鹫的伤害。减少了振荡保险箱的技能冷却。调整了专心王冠的额外倍率。增加了星核铠甲的伤害。'
    },
    {
      date: '2026-12-12',
      title: '永生剑普通斩击添加斩击线',
      status: '已加入',
      problem: '永生剑的非蓄力近身攻击只有伤害数字，没有对应的斩击视觉，看起来很突兀。',
      fix: '普通斩击在敌人靠近玩家一侧0.2m处生成一条短斩击线，线条相对连线随机倾斜±35°到±45°，快速前移并淡出，保留敏捷感。'
    },
    {
      date: '2026-12-12',
      title: '新增熔炼武器星核铠甲',
      status: '已加入',
      problem: '需要一把智能追踪、可在游核与星铠之间切换的熔炼武器。',
      fix: '新增星核铠甲：游核星核在玩家6米内智能索敌，最高12m/s、转向180°/s、加速度8m/s²，近目标减速并命中后重新索敌；星铠模式提供减伤、反伤和眩晕。蓝图与制造配方位于MissingNo.之前。'
    },
    {
      date: '2026-12-11',
      title: '幻造兽朝向跟随攻击方向',
      status: '已修复',
      problem: '幻造兽攻击左侧目标时尖刺向左发射，但图像始终朝右，攻击方向和外观不一致。',
      fix: '幻造兽在发射时根据目标的水平方向更新朝向，绘制时整体水平镜像；血条不镜像，攻击和数值不变。'
    },
    {
      date: '2026-12-11',
      title: '修复图鉴通关奖章与暂停界面主题',
      status: '已修复',
      problem: '通关奖章在武器选择中显示正常，但图鉴卡片的主题边框和标题颜色优先级更高，金色/银色边框没有显示；暂停界面的面板和按钮也没有跟随主题。',
      fix: '图鉴武器卡片为银/金边框和标题增加主题下的高优先级样式；暂停界面接入当前主题的面板、标题、主按钮和次要按钮配色。'
    },
    {
      date: '2026-12-11',
      title: '修复死神棺生成时立即传送并伤害玩家',
      status: '已修复',
      problem: '死神棺原本生成在玩家 13.5–17m 外，第一次更新时距离已超过 8m，会立刻触发传送并造成伤害。',
      fix: '死神棺现在直接生成在玩家当前位置，生成时不会传送或造成伤害；只有生成后玩家离开 8m，才会触发现有传送和高额伤害。'
    },
    {
      date: '2026-12-11',
      title: '新增三个社区圣物',
      status: '已加入',
      problem: '社区圣物缺少与榴莲盒、随机事件和念力弓联动的构筑选项。',
      fix: '新增烘焙手套（榴莲盒攻击间隔×1.5，每次2发间隔0.1秒）、和平年代（不再出现随机事件）和致思想者（念力弓能量弦持续10秒），均+4HP，社区商店售价160。'
    },
    {
      date: '2026-12-11',
      title: '榴莲盒命中附加减速',
      status: '已调整',
      problem: '榴莲盒会放大敌人碰撞体积，但没有对应的减速，增大的体型明显提高了生存压力。',
      fix: '榴莲酥命中目标时，在附加榴莲气味的同时施加20%减速，持续6秒，并与气味持续时间同步刷新。'
    },
    {
      date: '2026-12-11',
      title: '毒弓的中毒状态附加减速',
      status: '已调整',
      problem: '毒弓的穿透不高，会重复刷新中毒给同一个目标，持续伤害的实际效果很差。',
      fix: '毒弓造成的中毒状态现在会使敌人减速15%，持续到该次中毒结束；其他来源的毒不会触发毒弓减速，毒被其他来源覆盖时也会移除该减速。'
    },
    {
      date: '2026-12-10',
      title: '调整小怪群生成规则',
      status: '已调整',
      problem: '6 分钟后的小怪群会在小范围内随机生成不同非精英敌人，看起来不够像同一群怪。',
      fix: '小怪群现在会先选定 1 种当前可出现的非精英敌人，再在半径 3 米内生成同类型的 4–7 只敌人。'
    },
    {
      date: '2026-12-10',
      title: '调整 MissingNo. 光球出生点与冷却显示',
      status: '已调整',
      problem: '光球按玩家周围 18 米外随机生成，玩家靠近地图边缘出现问题；HUD 武器卡只显示“自动”，传送冷却没有明确状态。',
      fix: '光球改为在地图四边边缘随机生成，不再依赖玩家位置；HUD 武器卡新增“传送冷却 Ns / 传送就绪”状态，冷却条继续按 100 秒冷却显示。'
    },
    {
      date: '2026-12-10',
      title: '新增熔炼武器 MissingNo. 与战利品 ▓▒▓▒',
      status: '已加入',
      problem: '需要一把以混乱、随机弹幕和传送为核心的新熔炼武器，并增加只能在打包饭菜中获得的特殊战利品。',
      fix: '新增战利品 ▓▒▓▒（打包饭菜随机获得，售价 1 币）与 MissingNo.蓝图；制造台配方为 MissingNo.蓝图 + ▓▒▓▒×1。武器会在全图随机生成条纹，每 2.5 秒生成穿透光球，主动随机传送并冷却 100 秒；熟练 1/2/3 分别提升光球数量、伤害和眩晕。'
    },
    {
      date: '2026-12-10',
      title: '商店新增打包饭菜',
      status: '已加入',
      problem: '社区道具价格集中在 50，缺少低价的随机战利品来源。',
      fix: '社区商店新增“打包饭菜”，售价 10 社区货币；购买后进入背包，使用后随机获得 1 个战利品，不包含商店道具和制造蓝图，可单独使用或全部使用。'
    },
    {
      date: '2026-12-10',
      title: '新增战利品图鉴',
      status: '已加入',
      problem: '图鉴只有武器、圣物和敌方，无法查询战利品的来源、出售价格和制造用途。',
      fix: '图鉴新增“战利品”标签，按合成材料（31）、商店道具（3）、制造蓝图（21）分组；每个条目显示获得方式与基础掉率、出售价格，以及能制造的武器/圣物和所需数量。'
    },
    {
      date: '2026-12-09',
      title: '新增主角外观与移动特效',
      status: '已加入',
      problem: '主角只有固定的蓝白圆形和短线，长时间游戏视觉单调。',
      fix: '设置新增“主角”板块：6 种外观（蓝色细胞、方孔铜钱、加载圈、肉丸、水珠、荷包蛋），移动特效三选一（默认方向指示线、残影、拖尾），特效颜色可跟随皮肤或自定义。方孔铜钱使用 Canvas 奇偶填充挖出透明方孔，孔内可透出地形；默认蓝色细胞和方向指示线保持原样。'
    },
    {
      date: '2026-12-09',
      title: '设置、说明、背包、制造台和图鉴跟随主题',
      status: '已调整',
      problem: '主题切换只影响主菜单、武器/圣物选择和局内 HUD，设置、游戏说明、背包、制造台和图鉴仍使用固定的深蓝配色，打开后与当前主题脱节。',
      fix: '这些界面的面板、标题、分区卡片、标签页、按钮、输入控件和高亮状态统一使用当前主题的面板底色、边框、圆角、强调色和文字颜色；危险操作按钮保持红色语义色。'
    },
    {
      date: '2026-12-09',
      title: '新增新存档欢迎界面',
      status: '已加入',
      problem: '新建存档后直接进入主菜单，缺少品牌主视觉和进入游戏的欢迎提示。',
      fix: '新增全屏欢迎界面，展示“欢迎来到方形皿”和 assets/icons.png 主视觉；每个新存档首次进入主菜单时显示一次，点击“进入菜单”后写入存档并继续原有新手引导。'
    },
    {
      date: '2026-12-09',
      title: '手机端增加摇杆移动教学卡',
      status: '已加入',
      problem: '手机玩家在首次对局看到武器卡提示后，仍不清楚摇杆内圈调速、外圈步行和推过外圈奔跑的关系。',
      fix: '触屏设备在武器卡提示结束后追加一次“摇杆移动”教练卡：内圈控制速度到步行速度，内圈到外圈固定最大步行速度，推过外圈进入奔跑并消耗体力；可点知道了、跳过、触摸摇杆或10秒后关闭，每个存档只显示一次。'
    },
    {
      date: '2026-12-09',
      title: '开局武器选择改为手动入口',
      status: '已调整',
      problem: '新建存档后直接弹出选择 3 件开局武器的界面太突然；取消后关闭设置、图鉴等界面时还会反复自动弹出，容易打断操作。',
      fix: '主菜单人物等级右侧新增“选择初始武器”按钮，点击后才打开开局选择界面；新手引导第一张教练卡指向该按钮。未选择时点击“开始游戏”不再自动弹窗，只显示提示并定位按钮；确认开局武器后按钮隐藏，并继续圣物等后续引导。'
    },
    {
      date: '2026-12-09',
      title: '修复教学卡在菜单演示重启时自动关闭',
      status: '已修复',
      problem: '主菜单 AI 演示每 38 秒自动重启一次，重启流程会调用开始对局的初始化并关闭当前教练卡；重启路径又没有重新同步教学状态，导致圣物、设置、AI 演示等教学卡会在阅读时突然消失，并且之后不再弹出，直到重新进入主菜单。',
      fix: '菜单演示启动时不再执行隐藏教学卡和完成提示的初始化；演示重启结束后重新同步教学卡。现在无论演示重启多少次，当前教学卡都会保持显示。'
    },
    {
      date: '2026-12-09',
      title: '能量适应环改为红色',
      status: '已调整',
      problem: '元素变形怪适应能量后，环绕特效仍使用蓝色，和能量伤害特效混在一起不易区分。',
      fix: '元素变形怪适应能量后的环绕圈改为红色（#ff4f63），物理、冰、毒适应环保持原色。'
    },
    {
      date: '2026-12-09',
      title: '增加作弊代码与尖刺地雷的就绪指示物',
      status: '已加入',
      problem: '作弊代码的无敌被动和尖刺地雷的受伤自动布置被动在冷却完成后缺少直观提示。',
      fix: '作弊代码无敌被动就绪时在玩家周围显示金色小星星；尖刺地雷自动布置被动就绪时显示金色尖刺球。所有就绪指示物（包括幻影球）共用一条轨道并均匀分布，2个相隔180°、3个相隔120°。'
    },
    {
      date: '2026-12-09',
      title: '优化亡灵之书视觉',
      status: '已优化',
      problem: '亡灵护卫 30 魂魄召唤时没有区别；近战斩击只有一条细弧线，亡灵箭也只是一根短线。',
      fix: '消耗 30 魂魄召唤的亡灵护卫增加维京帽（钢盔、双角、护鼻和金色铆钉）；近战改为带扫掠、内外弧、填充残影和火花的半圆斩击；亡灵箭增加箭头、羽尾、发光箭杆和残影拖尾。'
    },
    {
      date: '2026-12-09',
      title: '尖刺地雷增加受伤自动布置被动',
      status: '已调整',
      problem: '尖刺地雷工具箱需要主动静止布置，实战中操作成本较高。',
      fix: '新增被动：实际扣血时在玩家原地自动布置一颗尖刺地雷，占用场上上限，冷却20秒。尖刺地雷放置上限由3颗提高至5颗；自动地雷达到上限时按现有规则替换最早的一颗。'
    },
    {
      date: '2026-12-09',
      title: '调整狗头金效果',
      status: '已调整',
      problem: '狗头金只有单次伤害上限，作用小，且当前缺少受伤后的生存缓冲的圣物。',
      fix: '狗头金改为：+4HP；单次受到的伤害最多 5；受伤后的无敌时间增加 0.1 秒（0.1s→0.2s），覆盖实际扣血与护盾完全吸收伤害的受伤结算。'
    },
    {
      date: '2026-12-08',
      title: '重做幻影球视觉',
      status: '已优化',
      problem: '幻影球就绪时只在玩家身边画两段黑色圆弧，视觉生硬且不像幻影球。',
      fix: '就绪时改为环绕玩家旋转的紫色幻影球，带发光核心、渐变尾迹和弧形拖影；触发时改为扩散幽光环加两段旋转残影，并保留原有的击退、伤害和冷却机制。'
    },
    {
      date: '2026-12-08',
      title: '武器选择默认最高熟练等级',
      status: '已优化',
      problem: '武器选择界面中，未单独设置过等级的武器默认指向 0 级，即使已经解锁 1/2/3 级也需要手动逐把点高。',
      fix: '未设置过等级的武器现在默认选中当前可用的最高熟练等级；玩家手动改选低阶后仍会保存该低阶选择。'
    },
    {
      date: '2026-12-08',
      title: '枯萎瑰兽只按玩家距离蓄力',
      status: '已修复',
      problem: '枯萎瑰兽按“最近目标”的距离判断蓄力；玩家造物靠近时也会触发蓄力，最终真实伤害仍落在玩家身上，等效扩大了攻击范围。',
      fix: '蓄力条件改为玩家本人距枯萎瑰兽不超过 4.5m；克隆、粘球、炸弹等造物不再触发蓄力。已开始的蓄力仍按原逻辑完成，蓄力期间被击杀仍可打断。'
    },
    {
      date: '2026-12-08',
      title: '通关奖章武器恢复主题效果',
      status: '已修复',
      problem: '武器选择界面中带有银/金/炫彩通关奖章的武器被主题样式排除，只剩深色底板，和普通武器不一致。',
      fix: '有通关奖章的武器也使用当前主题的面板底板、圆角和悬停高亮；银/金/炫彩奖章颜色仍保留在边框、名称和图标上。'
    },
    {
      date: '2026-12-08',
      title: '修复手机横屏背包/商店布局',
      status: '已修复',
      problem: '手机横屏时背包/商店面板高度被头部信息占满，商品列表只剩很矮的一条，商品无法正常显示；关闭按钮位置也不对。',
      fix: '横屏低高度下让面板占满可视区域并压缩标题、货币、标签和间距，把剩余高度全部分配给商品列表；商店与战利品固定双列、列表内部滚动，关闭按钮固定在面板右下角。'
    },
    {
      date: '2026-12-08',
      title: '修复殒命刀斩杀被抢导致收益丢失',
      status: '已修复',
      problem: '殒命刀进入 0.2 秒斩杀锁定后，如果目标被其他武器提前击杀，斩杀标记会被直接移除，不回殒命值也不回血。',
      fix: '敌人死亡时统一检查殒命刀斩杀标记；无论击杀来自殒命刀本身还是其他武器/效果，只要目标带有该标记，都会按斩杀结算恢复 60 殒命值与 1HP，熟练 3 对精英额外恢复 40 殒命值与 2HP。'
    },
    {
      date: '2026-12-08',
      title: '血耀主动期间伤害增加',
      status: '已调整',
      problem: '血耀主动技能只提供持续自伤触发，缺少直接的收益。',
      fix: '血耀主动持续 5 秒期间，被动光芒的每束伤害×1.5。主动结束后恢复正常伤害。'
    },
    {
      date: '2026-12-08',
      title: '修复枯萎地蔓消耗穿透与深渊裂隙余留',
      status: '已修复',
      problem: '潜地的枯萎地蔓不可被瞄准，但部分武器投射物仍会与其碰撞并消耗穿透；深渊裂隙在 20 秒召唤结束时立即消失。',
      fix: '所有玩家投射物碰撞统一跳过不可瞄准的敌人（包括潜地枯萎地蔓），不再错误消耗穿透或触发命中效果。深渊裂隙 20 秒召唤结束后进入 20 秒余留阶段，期间保留裂隙、停止召唤敌怪并继续显示 HUD 倒计时；余留期间击杀仍可获得生命上限奖励。'
    },
    {
      date: '2026-12-08',
      title: '新增熔炼武器粘球召唤书',
      status: '已加入',
      problem: '熔炼武器缺少以召唤、感染和持续接触伤害为核心的武器。',
      fix: '新增粘球蓝图（活化剂×20 合成）。静止吟唱 1.5 秒召唤活化粘球：半径 0.28 米、生命 16、移动速度 0.6-1m/s 正弦变化，追击最近敌人并对接触敌人每 0.6 秒造成 8 物理伤害；击杀生成新粘球，上限 10。熟练 1 生命 20，熟练 2 伤害 10 并附加 25% 减速 3 秒，熟练 3 对生命低于 25% 的敌人伤害提高 25%。活化粘球、召唤特效与武器图标使用粉色系；敌方投射物现在会命中并伤害粘球。'
    },
    {
      date: '2026-12-08',
      title: '新增熔炼武器念力弓',
      status: '已加入',
      problem: '活化剂长期没有制造用途，熔炼武器池也缺少以拉弓和贯穿治疗为核心的新武器。',
      fix: '新增念力弓蓝图（活化剂×20 合成）。每 0.5 秒留下持续 2 秒的能量弦，玩家离开弦心时弦被拉成 V 形、弓臂随拉距增加弯曲，超过 0.6 米后朝弦心发射无限穿透的念力矢，造成 13 能量尖刺伤害并治疗经过的己方造物 1HP。熟练 1 解锁 5 秒五连发主动，熟练 2 伤害 16，熟练 3 弹速 7.5m/s，且自然到期的弦产生 2.5 米、32-16 能量爆炸；发射消失不爆炸。弓与弦的绘制尺寸已放大，箭搭在弦上，弓和弦绘制在玩家上方。武器卡会显示“主动未解锁 / 活化 / 冷却 / 五连就绪”，冷却条按 25 秒计算。'
    },
    {
      date: '2026-12-08',
      title: '祝福选择支持键盘并跟随主题',
      status: '已优化',
      problem: '鲜血祭坛的祝福面板在电脑端只能用鼠标点击，且面板配色不随当前主题变化。',
      fix: '电脑端可按武器 1/2/3 的主动键直接选择对应祝福，并显示当前按键提示；祝福面板、标题、说明和卡片边框/背景/强调色改为读取主题变量。'
    },
    {
      date: '2026-12-08',
      title: '修复武器解锁图标、移速显示与 AI 演示碎片',
      status: '已修复',
      problem: '选择新武器的界面没有武器图标；电脑端 HUD 显示的是理论移速而不是实时位移；主菜单 AI 演示中的敌人死亡时不播放碎片。',
      fix: '升级解锁卡片补回武器图标并执行图标绘制；HUD 移速统一使用 actualMoveSpeed（站立/受阻时为 0.00）；AI 演示不再跳过死亡碎片生成。'
    },
    {
      date: '2026-12-08',
      title: '作弊代码熟练 3 锁定最高生命值目标',
      status: '已调整',
      problem: '作弊代码的随机性大大减少了实用性。',
      fix: '熟练 3 时自动攻击重新锁定会改为选择 8 米内当前生命值最高的可命中敌人；主动技能仍保持随机 3 次结算，锁定距离和伤害不变。'
    },
    {
      date: '2026-12-08',
      title: '音乐与音效音量独立控制',
      status: '已优化',
      problem: '设置里只有一个总音量，无法单独调整背景音乐和战斗音效。',
      fix: '拆分为音乐音量和音效音量两个 0%–100% 滑块，分别控制音乐总线与音效总线；旧存档的单一音量会迁移为两项相同的初始值。'
    },
    {
      date: '2026-12-08',
      title: '修正制造配方文字与代码不一致',
      status: '已修复',
      problem: '腐化蘑菇蓝图写食用菌×80、飞水手里剑蓝图写生命水×60，但实际配方分别是 50。',
      fix: '以代码为准，把蓝图描述和 README 统一为腐化蘑菇食用菌×50、飞水手里剑生命水×50。'
    },
    {
      date: '2026-12-08',
      title: '游戏记录新增游戏统计',
      status: '已加入',
      problem: '游戏记录只显示最近 50 局，无法查看总游戏次数和各关卡各难度的累计通关次数。',
      fix: '游戏记录左下角新增“游戏统计”按钮；显示关卡总通关次数、总游戏次数，以及第一至第四关在普通/困难/极难下的通关次数（用 / 分隔）。新增按存档槽持久化的通关计数与已结算对局计数。'
    },
    {
      date: '2026-12-07',
      title: '虚空主题背景升级为深空星海',
      status: '已优化',
      problem: '虚空主题在局内只有纯色底和单层蓝色网格，和另外三个主题相比过于单调。',
      fix: '新增程序化虚空背景：深空渐变、5 团缓慢漂移的紫青星云、520 个静态星点、64 个闪烁星点、6 组星座连线、80 个漂浮尘埃、发光棋盘网格与暗角；全部使用确定性哈希生成并缓存 Path2D/渐变，不改变碰撞、数值和存档，FPS 与工厂主题持平。'
    },
    {
      date: '2026-12-07',
      title: '棒球棍音色与移动残影表现优化',
      status: '已优化',
      problem: '棒球棍冷却节拍偏低频、容易被其他音效淹没；残影只保留 0.3 秒且大小固定，拖尾不够明显。',
      fix: '节拍改为高频、短促、快速衰减的清脆木棒敲击声，就绪音更响并带低频收尾；残影保留时间延长到 0.8 秒，随剩余时间从 100% 逐渐缩小到 25%，并在生命最后阶段淡出。'
    },
    {
      date: '2026-12-07',
      title: '圣物选择不再强制选满 3 件',
      status: '已修复',
      problem: '圣物选择要求选满 3 件才能确认，已解锁不足 3 件时还会强制全部携带，无法空手开始游戏。',
      fix: '圣物改为 0–3 件均可确认并开始游戏；取消已解锁不足 3 件时“必须全部携带”的限制，确认空选择后菜单显示“未携带圣物”，选择结果会随存档保存。冰晶体与墨鱼丸的互斥和最多 3 件上限保持不变。'
    },
    {
      date: '2026-12-07',
      title: '活化因子限时离场与棒球棍音效调整',
      status: '已调整',
      problem: '活化因子在活化潭事件结束后会长期留在场上并继续射击；棒球棍在释放瞬间也会播放拍球声，不符合“只在冷却中按秒响”的节奏。',
      fix: '活化因子诞生 30 秒后自动潜入泥潭离场：0.45 秒缩小、下沉、淡出并伴随泥浆扩散，离场不结算击杀、不掉落战利品，提前击杀仍按原 50% 掉落活化剂；棒球棍移除释放瞬间的拍球声，只在冷却期间每满 1 秒响一次，冷却归零那一响更响。'
    },
    {
      date: '2026-12-07',
      title: '强化战斗反馈：伤害数字、死亡碎片与移动残影',
      status: '已优化',
      problem: '伤害数字固定大小、敌人死亡瞬间消失、部分精英/BOSS 移动缺少速度感，战斗反馈偏平。',
      fix: '伤害数字在 0.16 秒内由小弹到最终大小，单次伤害 >80/>160 时分别放大 1.45/1.95 倍并加深色描边；敌人死亡时按体型爆出 8–22 片本色碎片并在 0.22 秒内淡出；梦岩、咒术师、生死门卫、幻造基因、活化因子移动时每 0.1 秒生成持续 0.8 秒、逐渐缩小并淡出的残影。'
    },
    {
      date: '2026-12-07',
      title: '棒球棍加入斩击动画与冷却节拍',
      status: '已加入',
      problem: '棒球棍释放时只有静态半圆提示，冷却期间缺少持续反馈，手感与节奏感不足。',
      fix: '每次释放（含未命中）播放 0.26 秒挥击弧光；只在冷却期间发声，每满 1 秒播放一次清脆短促的木棒敲击声，冷却归零时播放更响、更低沉的提示，最后一响与冷却结束同步。'
    },
    {
      date: '2026-12-07',
      title: '怪诞主理人传送加入缩小/放大动画',
      status: '已优化',
      problem: '怪诞主理人传送是瞬间换位，只有到达后的圆环提示，缺少消失和出现的过程。',
      fix: '传送改为 0.18 秒原位置缩小消失、十字星收尾、0.22 秒新位置放大出现；动画期间暂停 BOSS 技能与接触伤害，持续伤害仍正常结算。'
    },
    {
      date: '2026-12-07',
      title: '平滑重力场与粘性手雷的吸引过程',
      status: '已优化',
      problem: '重力场和粘性手雷的吸引会在生成瞬间直接把敌人挪到新位置，缺少过渡，看起来像瞬移。',
      fix: '新增统一的敌人牵引队列：生成时记录方向与总位移，在 0.18/0.16 秒内用 smoothstep 缓动分帧移动，期间敌人自身移动和其他效果仍然生效；精英免疫与减半规则不变。'
    },
    {
      date: '2026-12-07',
      title: '武器随机选择使用最高熟练等级',
      status: '已调整',
      problem: '“随机 3 件”还会随机武器熟练等级，无法稳定按当前最高可用等级配置。',
      fix: '随机抽取 3 件武器后，每件直接使用当前已解锁的最高熟练等级；仍可手动调整后再确认。'
    },
    {
      date: '2026-12-07',
      title: '音乐升级为动态分层编曲',
      status: '已更新',
      problem: '原音乐只有 32 步、4 个和弦的短循环，菜单和战斗共用同一进行，缺少旋律与情绪变化。',
      fix: '菜单/战斗/BOSS 改为多段落长循环，新增主旋律、琶音、鼓点过门和主题调式；BOSS、随机事件、低生命值会改变音乐层；加入压缩器和音乐炸弹兼容。'
    },
    {
      date: '2026-12-07',
      title: '修复破片瓷盘对多节敌人数量的误判',
      status: '已修复',
      problem: '多节蠕虫的每个节都是独立敌人条目，可能被当成多个投掷目标，导致同一只蠕虫吃到多枚瓷盘。',
      fix: '投掷目标按 wormHeadId 去重，范围内 1/2/3/4+ 个实际敌人分别投掷 1/2/3/3 枚瓷盘。'
    },
    {
      date: '2026-12-07',
      title: '调整冥界长斧触发范围与目标',
      status: '已调整',
      problem: '冥界长斧只在 4m 内触发，随机选择目标且伤害偏低。',
      fix: '触发范围与目标搜索范围改为 6m；敌人死亡后对范围内当前生命值最高的敌人造成 10 点真实伤害。'
    },
    {
      date: '2026-12-07',
      title: '新增活化潭事件、活化因子与活化剂',
      status: '已加入',
      problem: '随机事件缺少真正独特的事件，并且打算引入新敌人和新战利品。',
      fix: '新增活化潭：3分钟后避开前6次判定出现，深渊主题权重25，持续20秒并每0.8秒在13.5米外生成活化因子，期间生命自然恢复×10、体力恢复×2；新增粉红色活化因子，毒系易伤、冰系减伤，每1.8秒停止0.6秒后发射与BOSS完全一致的精神箭；新增50%掉落、价值2币的活化剂。'
    },
    {
      date: '2026-12-07',
      title: '固定武器卡状态提示语义色',
      status: '已修正',
      problem: '局内 HUD 跟随主题后，武器卡状态文字被统一覆盖为主题强调色，灰色、绿色和橙色不再能直接区分状态。',
      fix: '取消主题对武器状态文字的覆盖；灰色表示无主动/不可用，绿色表示就绪，橙色表示冷却或蓄力中，其余 HUD 仍跟随主题。'
    },
    {
      date: '2026-12-07',
      title: '设置设备适配与赤沙灌木丛',
      status: '已更新',
      problem: '电脑端设置仍显示触屏板块，手机端仍显示改键板块；赤沙峡谷场景除了沙纹外过于空旷。',
      fix: '按设备隐藏无关设置板块；在赤沙峡谷加入数株枯萎灌木丛，灌木在固定位置轻微晃动，不再跟随沙层跳动。'
    },
    {
      date: '2026-12-06',
      title: '主题样式覆盖选择界面与局内',
      status: '已扩展',
      problem: '主题只改变主菜单，武器/圣物选择和局内 HUD 仍是固定蓝色；主题的关卡/难度选中样式又覆盖了原本的颜色区分。',
      fix: '主题样式扩展到武器/圣物/开局/解锁选择和局内 HUD；关卡 1–4 固定蓝/紫/橙/红，难度普通/困难/极难固定蓝/紫/橙；通关颜色条向列表左侧偏移，避开图标和文字。'
    },
    {
      date: '2026-12-06',
      title: '背景设置改为主题并驱动主菜单样式',
      status: '已更新',
      problem: '原设置只把背景当作场景纹理，主菜单始终使用同一套蓝黑配色。',
      fix: '将用户可见的“背景”统一改为“主题”；工厂、虚空、赤沙峡谷、深渊巨兽分别为主菜单提供独立的配色、边框、圆角、按钮形状和装饰格式。'
    },
    {
      date: '2026-12-06',
      title: '新增武器通关难度颜色',
      status: '已加入',
      problem: '武器通关记录没有独立的永久外观标记（奖章），且不能依赖最多 50 局的游戏记录。',
      fix: '在存档中按武器记录最高通关难度；普通/困难/极难分别显示银色/金色/炫彩，并应用到图鉴、武器选择、HUD 武器卡和主菜单出战武器。'
    },
    {
      date: '2026-12-05',
      title: '避雷针HUD显示建造数量',
      status: '已补充',
      problem: '避雷针工具箱HUD只显示总生命值，没有显示当前数量和建造上限。',
      fix: 'HUD改为显示“当前数量/建造上限”，已有避雷针时追加总生命值。'
    },
    {
      date: '2026-12-05',
      title: '新增制造圣物工程指南',
      status: '已加入',
      problem: '缺少强化建造类武器组合的制造圣物。',
      fix: '新增工程指南：+8HP；同时携带发射器工具箱、避雷针工具箱、能量塔工具箱时，三者建造时间减半、建造上限+1。'
    },
    {
      date: '2026-12-05',
      title: '延后新手引导完成提示',
      status: '已调整',
      problem: '复盘引导结束后就弹出“新手引导完成”，早于第 4 把武器后的选择武器引导。',
      fix: '完成提示现在等待选择武器引导结束；跳过该引导或在武器选择界面关闭后才会弹出。'
    },
    {
      date: '2026-12-05',
      title: '提高能量塔三级作用范围',
      status: '已调整',
      problem: '能量塔的作用范围很尴尬，7.2米总是差一些。',
      fix: '三级时能量线连接范围和绿色光束索敌范围提高至8米；0到2级仍为7.2米。'
    },
    {
      date: '2026-12-05',
      title: '修复菜单演示污染新存档',
      status: '已修复',
      problem: '菜单 AI 演示会临时解锁演示武器，并在启动演示时触发引导存档，导致新存档被写入演示武器和解锁状态。',
      fix: '开始菜单演示时增加“正在启动演示”保护，演示期间不执行新手提示和存档写入；演示结束后恢复真实武器与解锁状态。'
    },
    {
      date: '2026-12-05',
      title: '调整选择武器引导触发时机',
      status: '已调整',
      problem: '选择武器的提示过早出现，选完新手武器时没有对应的武器选择引导。',
      fix: '选择武器提示改为解锁第 4 把武器后才显示；如果玩家已经点过“选择 3 件”或打开过武器选择，则不再显示。'
    },
    {
      date: '2026-12-05',
      title: '修复新手复盘引导跳步与卡步',
      status: '已修复',
      problem: '打开背包时引导会立即跳到制造台；关闭背包又会直接结束全部复盘引导，导致下一步不出现。',
      fix: '背包步骤改为关闭背包后再完成；制造台步骤增加“先打开背包”的兜底提示，打开制造台时才进入制造台说明，关闭制造台后才完成。'
    },
    {
      date: '2026-12-05',
      title: '补充新手武器卡操作提示',
      status: '已补充',
      problem: '新手教程没有说明武器卡可以点击，也没有说明主动效果包含技能、模式、索敌、吟唱、建造和蓄力等不同操作。',
      fix: '首次进入对局时显示一次武器卡操作提示：点击卡牌或按 1 / 2 / 3 释放主动效果，并说明不同武器会触发不同操作。'
    },
    {
      date: '2026-12-05',
      title: '优化伤害数字颜色与傀儡消散提示',
      status: '已优化',
      problem: '能量伤害数字与冰系伤害颜色过于接近；双面戏剧傀儡自然消失时缺少反馈。',
      fix: '能量伤害数字改为红色；双面戏剧傀儡自然消散时显示“傀儡消散~”提示。'
    },
    {
      date: '2026-12-05',
      title: '新增社区武器冰火禁书',
      status: '已加入',
      problem: '现有武器缺少敌人之间的冰火标记连线和冰火模式切换。',
      fix: '新增冰火禁书：冰/火模式各自自动攻击最近/最远敌人并挂标记；两个不同目标同时带标记时形成能量线，持续伤害线上去除标记目标的敌人；主动切换模式；自动攻击附带0.3秒冰块碎裂/火焰消散特效。'
    },
    {
      date: '2026-12-05',
      title: '新增熔炼武器双面戏剧',
      status: '已加入',
      problem: '现有武器缺少“放置回锚、主动引爆、距离转伤害”的能量爆炸交互。',
      fix: '新增双面戏剧：放置无生命值无仇恨的面具傀儡，再次释放时在玩家位置引爆能量爆炸并传送回傀儡；爆炸范围和伤害随距离提高，引爆后进入冷却。'
    },
    {
      date: '2026-12-05',
      title: '鲜血飞刀射弹重做',
      status: '已调整',
      problem: '鲜血飞刀的射弹只有红色圆球，和飞刀武器名称及高速环形弹幕不匹配。',
      fix: '重做为沿飞行方向的血色飞刀：弧形刀身、金属高光、护手、刀柄和血珠，并加入短血痕拖尾；强化状态拖尾更长更深。命中判定不变。'
    },
    {
      date: '2026-12-05',
      title: '星星法杖主动旋转',
      status: '已调整',
      problem: '星星法杖主动技能每个方向的3连发共用同一个方向，覆盖范围有限。',
      fix: '主动技能的五向各发射3枚星星弹，同一方向的3连发逐发顺时针偏转24°，使一轮技能覆盖15个间隔24°的方向；自动攻击、分裂与碎片追踪不受影响。'
    },
    {
      date: '2026-12-04',
      title: '幽灵只追玩家',
      status: '已调整',
      problem: '第一关幽灵不触发陷阱，却会被音乐炸弹、发射器、避雷针等造物吸引，追击行为没有实际意义。',
      fix: '幽灵不再把这些玩家造物作为移动目标，始终朝玩家移动；仍保留不触发陷阱和受到陷阱爆炸伤害的规则。'
    },
    {
      date: '2026-12-04',
      title: '弹簧陷阱群体弹飞',
      status: '已调整',
      problem: '弹簧陷阱一次触发只会弹飞第一个踩中的敌人，面对怪群时触发次数消耗过快。',
      fix: '一次触发改为弹飞陷阱范围内的所有敌人，每个敌人分别落地受伤，但仍只消耗1次使用次数。'
    },
    {
      date: '2026-12-04',
      title: '手机武器卡显示伤害',
      status: '已调整',
      problem: '手机武器卡隐藏了累计伤害，加入后还可能与圣物标签重叠。',
      fix: '手机武器卡恢复显示本局累计伤害，并继续隐藏熟练度；圣物标签按武器卡实际高度自动上移，竖屏和横屏都保持间距。'
    },
    {
      date: '2026-12-03',
      title: '低敌人数刷怪加速',
      status: '已加入',
      problem: '场上敌人少于 10 个时，普通刷怪节奏偏慢，清场后会出现等待。',
      fix: '当场存活敌人少于 10 个时，普通刷怪、6 分钟后的怪群和事件刷怪速率统一 ×1.5；BOSS/精英的固定时间刷新不受影响。'
    },
    {
      date: '2026-12-03',
      title: '新存档新手引导',
      status: '已加入',
      problem: '新存档缺少开局构筑和菜单功能的引导，首局结束后也没有复盘入口提示。',
      fix: '加入按存档槽保存的新手引导：开局武器 → 圣物 → 设置 → 游戏说明 → AI 演示 → 第一局；只有胜利/失败结束一局后，回主菜单才触发游戏记录 → 图鉴 → 背包/商店 → 制造台。中途退出不触发复盘引导，老存档不补引导；全部结束后弹出一次完成提示。'
    },
    {
      date: '2026-12-03',
      title: '局内随机事件与临时祝福',
      status: '已加入',
      problem: '每局流程固定，缺少不依赖随机 build 的局内变化。',
      fix: '加入每 30 秒判定一次的随机事件系统，当前包含史莱姆云、沙尘暴、深渊裂隙、拾荒猴支援、烈日、鲜血祭坛、血月、流星雨、商队和大风天；事件会显示 HUD 提示和剩余时间，祭坛与商队提供临时祝福，祝福仅本局有效。'
    },
    {
      date: '2026-12-02',
      title: '发射器工具箱新增易伤与精英优先',
      status: '已调整',
      problem: '发射器1级缺少功能，3级对精英增伤经常因索敌规则无法触发。',
      fix: '熟练1起，发射器箭矢命中的敌人附加12%易伤，持续5秒；熟练3优先瞄准6米内最近的精英，并保留对精英的额外伤害。易伤与飞水手里剑共用计时，刷新不叠加。'
    },
    {
      date: '2026-12-02',
      title: '武器卡冷却条统一为主动技能冷却',
      status: '已调整',
      problem: '部分武器卡冷却条显示自动攻击间隔，不统一规范会很混乱，模式切换类主动技能有的没有切换冷却。',
      fix: '冷却条只显示主动技能冷却，自动攻击冷却不再占用冷却条；没有主动技能或主动技能没有冷却时冷却条保持为满。奥术球、毒弓和经验卷轴新增1秒模式切换冷却，冰刺枪和榴莲盒可无冷却连续切换索敌目标；已有模式切换冷却的武器沿用原时长。'
    },
    {
      date: '2026-12-02',
      title: '社区武器：泥滚球与棒球棍加入',
      status: '已加入',
      problem: '想加新武器。',
      fix: '加入泥滚球与棒球棍。泥滚球会自动发射慢速泥球，命中后范围爆炸并向两侧分裂出更小的泥球，带有渐变梯形拖尾和旋转滚动特效；棒球棍主动击飞近处非精英敌人，使其撞伤沿途敌人并落地重击，冷却期间提供20%减伤，未命中时显示红色 MISS。'
    },
    {
      date: '2026-12-02',
      title: '蹦跳红烧鱼冲刺距离与森林靴控制调整',
      status: '已调整',
      problem: '蹦跳红烧鱼的冲刺距离在低难度太困难，需要根据难度调整冲刺距离；森林靴原本的 100% 减速对依靠冲刺移动的蹦跳红烧鱼无效。',
      fix: '蹦跳红烧鱼的冲刺距离改为普通 1.3 米、困难 1.4 米、极难 1.6 米；森林靴主动技能改为眩晕半径 4 米内的非精英敌人 3 秒，并让眩晕能够中断红烧鱼的冲刺。'
    },
    {
      date: '2026-12-01',
      title: '第四关熔炼内容、武器调整与图标加入',
      status: '已加入',
      problem: '第四关缺少专属熔炼武器和熔炼圣物；部分武器效果与界面辨识度需要优化。',
      fix: '加入第四关熔炼武器破片瓷盘、香味龙卷，以及熔炼圣物 Lv999 卡带、晚宴面具、纪念风衣；对香味龙卷索敌、验收标准结算、冰寒对峙冰冻等部分武器和圣物效果进行了调整；为全部武器和圣物加入简易图标，并显示在局内 HUD、选择界面、图鉴、主菜单和社区商店。'
    },
    {
      date: '2026-12-01',
      title: '背景更新：深渊巨口与赤沙峡谷黄沙跃变',
      status: '已更新',
      problem: '原先的背景幽光林地太格格不入；赤沙峡谷的沙纹由相机边缘起算，玩家移动时会出现锚点跳变。',
      fix: '将幽光林地替换为深渊巨口，加入 10/20/30 米三层反向旋转齿环；赤沙峡谷改用固定世界格点沙纹，并让黄沙每 3 秒跃变一次垂直位置，其余时间保持静止。'
    },
    {
      date: '2026-12-01',
      title: '第四大关「怪诞晚宴」加入',
      status: '已加入',
      problem: '关卡较少。',
      fix: '新增荒诞餐盘、戏剧汤锅、菠萝面包、烈焰酒瓶、蹦跳红烧鱼、冻肉拼盘、番茄辣汤、烛光晚餐、双层大蛋糕、怪诞主理人，以及第四关时间轴和破碎瓷片、回味、香醇、纪念、面具战利品。'
    },
    {
      date: '2026-12-01',
      title: '第四关 11 件圣物加入',
      status: '已加入',
      problem: '第四关没有专属圣物。',
      fix: '加入回旋瓷盘、怪味汤、菠萝片、烧心烈酒、鱼骨刀、冷宝宝、破碎的邂逅、甜辣酱、魔法蛋糕、怪诞细胞和嘉宾邀请卡；前 10 件接入掉落条件，嘉宾邀请卡为第四关首次通关奖励。'
    },
    {
      date: '2026-11-29',
      title: '极难敌人血量成长修正',
      status: '已修复',
      problem: '极难敌人在配置区间内随机取生命值后，又按整段时间倍率放大，导致 10 分钟时实际可达到区间上限的 2 倍。',
      fix: '改为以极难区间下限为起点、上限为终点，从 1:00 起每分钟增加区间差值的 10%，10:00 到达上限；只影响新生成敌人，单值血量不再成长。'
    }
  ];
  const expandedCodexWeapons = new Set();
  let shopTab = 'weapons';
  let menuDemo = null;
  let startingMenuDemo = false;
  let joystickPointerId = null;
  const touchWeaponPointers = new Map();

  const MENU_DEMO_ZOOM = 1.65;
  const MENU_DEMO_RESET_TIME = 38;

  // ============================================================
  // 工具
  // ============================================================

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const dist2 = (ax, ay, bx, by) => {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy;
  };
  const len = (x, y) => Math.hypot(x, y);
  const lerp = (a, b, t) => a + (b - a) * t;

  function normalizeAngle(angle) {
    while (angle > Math.PI) angle -= Math.PI * 2;
    while (angle < -Math.PI) angle += Math.PI * 2;
    return angle;
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.ceil(seconds));
    const minutes = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatNumber(value) {
    return String(Math.round(value * 10) / 10);
  }

  const BASE_DAMAGE_TYPES = ['physical', 'ice', 'poison', 'energy'];
  const DAMAGE_TYPE_LABELS = {
    physical: '物理',
    ice: '冰系',
    poison: '毒系',
    energy: '能量',
    true: '真实',
    spike: '尖刺',
    explosion: '爆炸',
    dot: '持续'
  };

  function elementLabel(type) {
    return DAMAGE_TYPE_LABELS[type] || type;
  }

  function isBaseDamageType(type) {
    return BASE_DAMAGE_TYPES.includes(type);
  }

  function randomInt(min, max) {
    return Math.floor(gameRandom() * (max - min + 1)) + min;
  }

  function extremeHpAtTime(hpRange, time) {
    // 极难区间是成长上下限：0:00 为下限，1:00 起每分钟增加区间差的 10%，10:00 到达上限。
    const lower = hpRange[0];
    const upper = hpRange[1];
    const progress = Math.min(1, Math.floor(time / 60) * 0.1);
    return Math.round(lower + (upper - lower) * progress);
  }

  function resolveEnemyStats(type, difficulty, time) {
    const stats = type.stats[difficulty] || type.stats.normal;
    const baseHp = Array.isArray(stats.hp)
      ? (difficulty === 'extreme'
        ? extremeHpAtTime(stats.hp, time)
        : randomInt(stats.hp[0], stats.hp[1]))
      : stats.hp;

    return {
      hp: Math.max(1, Math.round(baseHp)),
      damage: stats.damage,
      speed: stats.speed,
      baseSpeed: stats.speed,
      jumpDashDistance: stats.jumpDashDistance || 0,
      splitCount: stats.splitCount || 0,
      damageCap: stats.damageCap === undefined ? Infinity : stats.damageCap,
      flatReduction: stats.flatReduction || 0,
      damageReduction: type.damageReduction || 0,
      physicalReduction: type.physicalReduction || 0,
      energyReduction: type.energyReduction || 0,
      iceVulnerable: type.iceVulnerable || 1,
      energyVulnerable: type.energyVulnerable || 1,
      damageVulnerable: type.damageVulnerable || 1,
      physicalVulnerable: type.physicalVulnerable || 1,
      poisonVulnerable: type.poisonVulnerable || 1,
      iceReduction: type.iceReduction || 0,
      healAlly: stats.healAlly || 0,
      splashCount: stats.splashCount || 0,
      bossSkillInterval: type.bossSkillInterval || 5,
      contactRadius: type.contactRadius || 0,
      knockbackResist: stats.knockbackResist === undefined ? 1 : stats.knockbackResist,
      regen: stats.regen || 0,
      shooterDamage: stats.shooterDamage || 0,
      projectileDamage: stats.projectileDamage || 0,
      teleportDamage: stats.teleportDamage || 0,
      auraHeal: stats.auraHeal || 0,
      deathHeal: stats.deathHeal || 0,
      playerHeal: stats.playerHeal || 0,
      healAmount: stats.healAmount || 0,
      zoneDamage: stats.zoneDamage || 0,
      throwSpeed: type.throwSpeed || 4,
      throwLife: type.throwLife || 3,
      extremeHealAllies: Boolean(stats.extremeHealAllies),
      // 免疫标记可能写在敌人类型层（全难度生效）或难度 stats 层（单难度生效）。
      immunePoison: Boolean(stats.immunePoison || type.immunePoison),
      immuneDot: Boolean(stats.immuneDot || type.immuneDot),
      immuneSlow: Boolean(stats.immuneSlow || type.immuneSlow),
      immuneIce: Boolean(stats.immuneIce || type.immuneIce),
      immunePhysical: Boolean(type.immunePhysical),
      immuneEnergy: Boolean(type.immuneEnergy),
      immuneExplosion: Boolean(type.immuneExplosion),
      immuneSpike: Boolean(type.immuneSpike)
    };
  }

  function setHidden(element, hidden) {
    element.classList.toggle('hidden', hidden);
  }

  // ============================================================
  // 初始化页面
  // ============================================================

  function initUi() {
    ui.ctx = ui.canvas.getContext('2d');
    if (!ui.ctx) {
      document.body.innerHTML = '<p style="padding:24px;color:#fff">当前浏览器不支持 Canvas 2D，无法运行本游戏。</p>';
      return;
    }

    loadSaveData();
    if (window.GameAudio) {
      GameAudio.init();
      GameAudio.setVolumes(state.settings.musicVolume / 100, state.settings.sfxVolume / 100);
      GameAudio.setScene('menu');
    }
    ui.menuRelics.innerHTML = '';
    renderMenuRelics();
    renderMenuLoadout();
    initLevelUi();
    initDifficultyUi();
    buildWeaponCards();

    bindEvents();
    initTouchControls();
    applyTouchLayout();
    refreshControlHint();
    refreshStartButton();
    resizeCanvas();
    startMenuDemo();
    syncTutorialTip();
    maybeShowWelcome();
  }

  function getWeaponById(id) {
    return WEAPONS.find((weapon) => weapon.id === id) || null;
  }

  function getLevelConfig(id = state.levelId) {
    return LEVELS[id] || LEVELS[1];
  }

  function getSpawnCap() {
    const base = DIFFICULTY_SPAWN_CAPS[state.difficulty] || DIFFICULTY_SPAWN_CAPS.normal;
    const reduction = state.player && state.player.hasSweetChiliSauce ? 5 : 0;
    return Math.max(1, base - reduction);
  }

  function getAliveEnemyCount() {
    let count = 0;
    for (const enemy of state.enemies) {
      if (!enemy.dead) count += 1;
    }
    return count;
  }

  // 场上敌人少于 10 个时，刷怪计时按 1.5 倍速率推进（等价于间隔 ÷ 1.5）。
  function getLowEnemySpawnRateMultiplier() {
    return getAliveEnemyCount() < 10 ? 1.5 : 1;
  }

  function refreshStartButton() {
    const level = getLevelConfig();
    const difficulty = DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;
    ui.startBtn.textContent = `开始游戏 · ${level.name} · ${difficulty.name}`;
  }

  function showMenuHint(text, duration = 4000) {
    if (!ui.menuHint) return;
    if (menuHintTimer) {
      clearTimeout(menuHintTimer);
      menuHintTimer = null;
    }
    ui.menuHint.textContent = text;
    setHidden(ui.menuHint, false);
    menuHintTimer = setTimeout(() => {
      menuHintTimer = null;
      setHidden(ui.menuHint, true);
    }, duration);
  }

  function hideMenuHint() {
    if (menuHintTimer) {
      clearTimeout(menuHintTimer);
      menuHintTimer = null;
    }
    if (ui.menuHint) setHidden(ui.menuHint, true);
  }

  function maybeShowWelcome() {
    if (!ui.welcome || !state.progress || state.mode !== 'menu') return;
    if (state.progress.welcomeShown) return;
    if (!ui.welcome.classList.contains('hidden')) return;
    const blockers = [
      ui.help,
      ui.guide,
      ui.records,
      ui.codex,
      ui.weaponSelect,
      ui.relicSelect,
      ui.levelUnlock,
      ui.starterSelect,
      ui.inventory,
      ui.crafting,
      ui.result,
      ui.saveDeleteConfirm,
      ui.blessingSelect,
      ui.pause
    ];
    if (blockers.some((overlay) => overlay && !overlay.classList.contains('hidden'))) return;
    setHidden(ui.welcome, false);
    if (ui.welcomeEnter) ui.welcomeEnter.focus({ preventScroll: true });
    syncTutorialTip();
  }

  function closeWelcome() {
    if (!ui.welcome || ui.welcome.classList.contains('hidden')) return;
    setHidden(ui.welcome, true);
    if (document.activeElement === ui.welcomeEnter) ui.welcomeEnter.blur();
    if (!state.progress.welcomeShown) {
      state.progress.welcomeShown = true;
      saveActiveSlot();
    }
    syncTutorialTip();
  }

  function freshEliteSpawned() {
    return Object.fromEntries(getLevelConfig().elites.map((elite) => [elite.id, false]));
  }

  function cloneData(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function createDefaultTutorial() {
    return {
      version: TUTORIAL_VERSION,
      intro: {
        starter: false,
        relic: false,
        settings: false,
        guide: false,
        demo: false,
        start: false
      },
      introDismissed: false,
      firstRunCompleted: false,
      postRunPending: false,
      postRun: {
        records: false,
        codex: false,
        inventory: false,
        crafting: false
      },
      postRunDismissed: false,
      completeNoticeShown: false,
      weaponCardsShown: false,
      joystickGuideShown: false,
      weaponSelectShown: false,
      weaponSelectClicked: false
    };
  }

  function normalizeTutorial(rawTutorial, legacyHasProgress) {
    const tutorial = createDefaultTutorial();
    if (!rawTutorial || typeof rawTutorial !== 'object') {
      if (legacyHasProgress) {
        for (const step of TUTORIAL_INTRO_STEPS) tutorial.intro[step] = true;
        for (const step of TUTORIAL_POST_STEPS) tutorial.postRun[step] = true;
        tutorial.introDismissed = true;
        tutorial.firstRunCompleted = true;
        tutorial.postRunPending = false;
        tutorial.postRunDismissed = true;
        tutorial.completeNoticeShown = true;
        tutorial.weaponCardsShown = true;
        tutorial.joystickGuideShown = true;
        tutorial.weaponSelectShown = true;
        tutorial.weaponSelectClicked = true;
      }
      return tutorial;
    }
    tutorial.version = TUTORIAL_VERSION;
    tutorial.introDismissed = Boolean(rawTutorial.introDismissed);
    tutorial.firstRunCompleted = Boolean(rawTutorial.firstRunCompleted);
    tutorial.postRunPending = Boolean(rawTutorial.postRunPending);
    tutorial.postRunDismissed = Boolean(rawTutorial.postRunDismissed);
    tutorial.completeNoticeShown = Boolean(rawTutorial.completeNoticeShown)
      || (tutorial.introDismissed && tutorial.firstRunCompleted && tutorial.postRunDismissed);
    tutorial.weaponCardsShown = Boolean(rawTutorial.weaponCardsShown)
      || (tutorial.introDismissed && tutorial.firstRunCompleted);
    tutorial.joystickGuideShown = Boolean(rawTutorial.joystickGuideShown);
    tutorial.weaponSelectShown = Boolean(rawTutorial.weaponSelectShown);
    tutorial.weaponSelectClicked = Boolean(rawTutorial.weaponSelectClicked);
    if (rawTutorial.intro && typeof rawTutorial.intro === 'object') {
      for (const step of TUTORIAL_INTRO_STEPS) {
        tutorial.intro[step] = Boolean(rawTutorial.intro[step]);
      }
    }
    if (rawTutorial.postRun && typeof rawTutorial.postRun === 'object') {
      for (const step of TUTORIAL_POST_STEPS) {
        tutorial.postRun[step] = Boolean(rawTutorial.postRun[step]);
      }
    }
    return tutorial;
  }

  function createDefaultProfile(slot = 1) {
    return {
      slot,
      version: 1,
      player: { level: 1, exp: 0, unlockPoints: 0, unlockTokens: createEmptyUnlockTokens(), currency: 0 },
      clears: {},
      clearCounts: {},
      totalRuns: 0,
      inventory: [],
      weaponLevels: {},
      weaponProficiency: Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, 0])),
      weaponClearTiers: {},
      unlockedWeapons: Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, false])),
      starterSelected: false,
      starterWeaponIds: [],
      welcomeShown: false,
      storeInitialized: true,
      tutorial: createDefaultTutorial(),
      unlockedRelics: ['fruitBag'],
      settings: cloneData(DEFAULT_SETTINGS),
      records: [],
      loadout: [],
      relicIds: ['fruitBag'],
      levelId: 1,
      difficulty: 'normal',
      updatedAt: 0
    };
  }

  function normalizeProfile(raw, slot) {
    const base = createDefaultProfile(slot);
    if (!raw || typeof raw !== 'object') return base;
    const profile = { ...base, ...raw, slot };
    profile.player = { ...base.player, ...(raw.player || {}) };
    profile.player.level = clamp(Math.floor(Number(profile.player.level) || 1), 1, MAX_PLAYER_LEVEL);
    profile.player.exp = Math.max(0, Number(profile.player.exp) || 0);
    profile.player.unlockPoints = Math.max(0, Math.floor(Number(profile.player.unlockPoints) || 0));
    const rawTokens = profile.player.unlockTokens && typeof profile.player.unlockTokens === 'object'
      ? profile.player.unlockTokens
      : null;
    profile.player.unlockTokens = createEmptyUnlockTokens();
    if (rawTokens) {
      for (const key of UNLOCK_TIER_KEYS) {
        profile.player.unlockTokens[key] = Math.max(0, Math.floor(Number(rawTokens[key]) || 0));
      }
    } else if (profile.player.unlockPoints > 0) {
      const legacyTier = unlockTierForLevel(profile.player.level);
      profile.player.unlockTokens[legacyTier] = profile.player.unlockPoints;
    }
    profile.player.unlockPoints = UNLOCK_TIER_KEYS.reduce(
      (sum, key) => sum + profile.player.unlockTokens[key],
      0
    );
    if (profile.player.level >= MAX_PLAYER_LEVEL) profile.player.exp = 0;
    profile.clears = raw.clears && typeof raw.clears === 'object' ? raw.clears : {};
    profile.clearCounts = {};
    const rawClearCounts = raw.clearCounts && typeof raw.clearCounts === 'object' ? raw.clearCounts : {};
    for (const [key, value] of Object.entries(rawClearCounts)) {
      const [levelId, difficulty] = String(key).split(':');
      if (!LEVEL_ORDER.includes(Number(levelId)) || !DIFFICULTY_ORDER.includes(difficulty)) continue;
      profile.clearCounts[key] = Math.max(0, Math.floor(Number(value) || 0));
    }
    for (const key of Object.keys(profile.clears)) {
      if (profile.clears[key] && !profile.clearCounts[key]) profile.clearCounts[key] = 1;
    }
    profile.inventory = Array.isArray(raw.inventory) ? raw.inventory : [];
    profile.weaponLevels = raw.weaponLevels && typeof raw.weaponLevels === 'object'
      ? raw.weaponLevels
      : {};
    profile.weaponProficiency = {
      ...base.weaponProficiency,
      ...((raw.weaponProficiency && typeof raw.weaponProficiency === 'object') ? raw.weaponProficiency : {})
    };
    for (const id of Object.keys(profile.weaponProficiency)) {
      profile.weaponProficiency[id] = clamp(
        Number(profile.weaponProficiency[id]) || 0,
        0,
        PROFICIENCY_MAX
      );
    }
    profile.weaponClearTiers = {};
    const rawClearTiers = raw.weaponClearTiers && typeof raw.weaponClearTiers === 'object'
      ? raw.weaponClearTiers
      : {};
    for (const [id, tier] of Object.entries(rawClearTiers)) {
      if (getWeaponById(id) && WEAPON_CLEAR_TIERS[tier]) {
        profile.weaponClearTiers[id] = tier;
      }
    }
    profile.unlockedWeapons = {
      ...base.unlockedWeapons,
      ...((raw.unlockedWeapons && typeof raw.unlockedWeapons === 'object') ? raw.unlockedWeapons : {})
    };
    // 旧版存档没有 starterSelected 字段：只有确有进度时才沿用“已选开局武器”。
    // 空槽或异常槽（例如旧版遗留的全解锁状态）重新进入开局选择，并重置解锁表。
    const legacyHasProgress = profile.player.level > 1
      || (Array.isArray(raw.loadout) && raw.loadout.length > 0)
      || (Array.isArray(raw.starterWeaponIds) && raw.starterWeaponIds.length > 0)
      || (Array.isArray(raw.records) && raw.records.length > 0)
      || Object.keys(profile.clears).length > 0
      || Object.keys(profile.weaponLevels).length > 0
      || profile.inventory.length > 0
      || Number(profile.player.currency) > 0
      || (raw.weaponProficiency && Object.values(raw.weaponProficiency).some((value) => Number(value) > 0))
      || (Array.isArray(raw.unlockedRelics) && raw.unlockedRelics.length > 1);
    if (!legacyHasProgress) {
      profile.unlockedWeapons = { ...base.unlockedWeapons };
      profile.starterSelected = false;
    } else {
      profile.starterSelected = raw.starterSelected === undefined
        ? true
        : Boolean(raw.starterSelected);
    }
    profile.welcomeShown = raw.welcomeShown === undefined
      ? legacyHasProgress
      : Boolean(raw.welcomeShown);
    profile.tutorial = normalizeTutorial(raw.tutorial, legacyHasProgress);
    profile.starterWeaponIds = Array.isArray(raw.starterWeaponIds)
      ? raw.starterWeaponIds.filter((id) => getWeaponById(id)).slice(0, 3)
      : [];
    if (!raw.storeInitialized) {
      for (const id of COMMUNITY_WEAPON_IDS) profile.unlockedWeapons[id] = false;
    }
    for (const id of COMMUNITY_WEAPON_IDS) {
      if (profile.unlockedWeapons[id] === undefined) profile.unlockedWeapons[id] = false;
    }
    profile.storeInitialized = true;
    const rawUnlockedRelics = Array.isArray(raw.unlockedRelics)
      ? raw.unlockedRelics.filter((id) => getRelicById(id))
      : base.unlockedRelics.slice();
    profile.unlockedRelics = [...new Set(['fruitBag', ...rawUnlockedRelics])];
    profile.settings = {
      ...base.settings,
      ...(raw.settings || {}),
      keys: { ...base.settings.keys, ...((raw.settings && raw.settings.keys) || {}) }
    };
    if (profile.settings.background === 'grass') profile.settings.background = 'abyss';
    if (!BACKGROUND_OPTIONS.some((option) => option.id === profile.settings.background)) {
      profile.settings.background = 'none';
    }
    if (!TOUCH_SIDE_OPTIONS.some((option) => option.id === profile.settings.joystickSide)) {
      profile.settings.joystickSide = 'left';
    }
    if (!PLAYER_SKIN_OPTIONS.some((option) => option.id === profile.settings.playerSkin)) {
      profile.settings.playerSkin = 'cell';
    }
    if (!PLAYER_EFFECT_OPTIONS.some((option) => option.id === profile.settings.playerEffect)) {
      profile.settings.playerEffect = 'direction';
    }
    if (
      profile.settings.playerEffectColor !== 'auto'
      && !/^#[0-9a-fA-F]{6}$/.test(String(profile.settings.playerEffectColor || ''))
    ) {
      profile.settings.playerEffectColor = 'auto';
    }
    profile.settings.brightness = clamp(Number(profile.settings.brightness) || 100, 60, 140);
    const legacyVolume = raw.settings && Number.isFinite(Number(raw.settings.volume))
      ? Number(raw.settings.volume)
      : 70;
    const musicVolume = raw.settings && raw.settings.musicVolume !== undefined
      ? Number(raw.settings.musicVolume)
      : legacyVolume;
    const sfxVolume = raw.settings && raw.settings.sfxVolume !== undefined
      ? Number(raw.settings.sfxVolume)
      : legacyVolume;
    profile.settings.musicVolume = clamp(Number.isFinite(musicVolume) ? musicVolume : 70, 0, 100);
    profile.settings.sfxVolume = clamp(Number.isFinite(sfxVolume) ? sfxVolume : 70, 0, 100);
    delete profile.settings.volume;
    profile.records = Array.isArray(raw.records) ? raw.records.slice(0, 50) : [];
    profile.totalRuns = Math.max(
      Math.max(0, Math.floor(Number(raw.totalRuns) || 0)),
      profile.records.length
    );
    const validWeapons = Array.isArray(raw.loadout)
      ? raw.loadout.filter((id) => getWeaponById(id) && profile.unlockedWeapons[id] !== false)
      : [];
    const uniqueWeapons = [...new Set(validWeapons)].slice(0, 3);
    const defaultWeapons = DEFAULT_WEAPON_IDS.filter((id) => profile.unlockedWeapons[id] !== false);
    profile.loadout = uniqueWeapons.length === 3
      ? uniqueWeapons
      : (defaultWeapons.length === 3 ? defaultWeapons : []);
    if (profile.starterSelected && profile.starterWeaponIds.length !== 3) {
      profile.starterWeaponIds = profile.loadout.slice();
    }
    const rawRelicIds = Array.isArray(raw.relicIds) ? raw.relicIds : base.relicIds;
    const validRelics = rawRelicIds.filter((id) => getRelicById(id) && profile.unlockedRelics.includes(id));
    const uniqueRelics = [...new Set(validRelics)].slice(0, 3);
    profile.relicIds = filterConflictingRelics(uniqueRelics);
    profile.levelId = LEVEL_ORDER.includes(Number(raw.levelId)) ? Number(raw.levelId) : 1;
    profile.difficulty = DIFFICULTY_ORDER.includes(raw.difficulty) ? raw.difficulty : 'normal';
    return profile;
  }

  function loadSaveData() {
    let loaded = null;
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      if (raw) loaded = JSON.parse(raw);
    } catch {
      loaded = null;
    }

    const slots = [];
    for (let i = 0; i < SAVE_SLOT_COUNT; i += 1) {
      slots.push(normalizeProfile(loaded && Array.isArray(loaded.slots) ? loaded.slots[i] : null, i + 1));
    }
    saveData = {
      version: 1,
      activeSlot: loaded && Number(loaded.activeSlot) >= 1 && Number(loaded.activeSlot) <= SAVE_SLOT_COUNT
        ? Number(loaded.activeSlot)
        : 1,
      slots
    };
    applyProfile(saveData.slots[saveData.activeSlot - 1]);
  }

  function applyProfile(profile) {
    if (!profile) return;
    state.activeSlot = profile.slot;
    state.progress = {
      level: Number(profile.player.level) || 1,
      exp: Number(profile.player.exp) || 0,
      currency: Number(profile.player.currency) || 0,
      clears: { ...profile.clears },
      clearCounts: { ...(profile.clearCounts || {}) },
      totalRuns: Math.max(0, Math.floor(Number(profile.totalRuns) || 0)),
      inventory: Array.isArray(profile.inventory) ? profile.inventory.slice() : [],
      weaponProficiency: { ...(profile.weaponProficiency || {}) },
      weaponClearTiers: { ...(profile.weaponClearTiers || {}) },
      unlockedWeapons: { ...(profile.unlockedWeapons || {}) },
      pendingWeaponUnlocks: Math.max(0, Math.floor(Number(profile.player.unlockPoints) || 0)),
      unlockTokens: createEmptyUnlockTokens(),
      starterSelected: Boolean(profile.starterSelected),
      starterWeaponIds: Array.isArray(profile.starterWeaponIds) ? profile.starterWeaponIds.slice(0, 3) : [],
      welcomeShown: Boolean(profile.welcomeShown),
      tutorial: cloneData(profile.tutorial || createDefaultTutorial()),
      unlockedRelics: Array.isArray(profile.unlockedRelics)
        ? [...new Set(['fruitBag', ...profile.unlockedRelics.filter((id) => getRelicById(id))])]
        : ['fruitBag']
    };
    for (const key of UNLOCK_TIER_KEYS) {
      state.progress.unlockTokens[key] = Math.max(
        0,
        Math.floor(Number(profile.player.unlockTokens && profile.player.unlockTokens[key]) || 0)
      );
    }
    state.progress.pendingWeaponUnlocks = UNLOCK_TIER_KEYS.reduce(
      (sum, key) => sum + state.progress.unlockTokens[key],
      0
    );
    state.settings = normalizeProfile(profile, profile.slot).settings;
    applyMenuTheme();
    state.loadout = profile.loadout.slice();
    state.weaponLevels = { ...profile.weaponLevels };
    for (const id of Object.keys(state.weaponLevels)) {
      state.weaponLevels[id] = clamp(Math.floor(Number(state.weaponLevels[id]) || 0), 0, 3);
    }
    state.weaponLevels = {
      ...state.weaponLevels,
      ...Object.fromEntries(state.loadout.map((id) => [id, getWeaponLevel(id)]))
    };
    state.relicIds = profile.relicIds.slice();
    state.levelId = QUERY.has('level') && LEVEL_ORDER.includes(QUERY_LEVEL)
      ? QUERY_LEVEL
      : profile.levelId;
    state.difficulty = QUERY.has('difficulty') && DIFFICULTY_ORDER.includes(QUERY_DIFFICULTY)
      ? QUERY_DIFFICULTY
      : profile.difficulty;
  }

  function saveActiveSlot() {
    if (!saveData) return;
    saveData.activeSlot = state.activeSlot;
    const profile = saveData.slots[state.activeSlot - 1];
    if (!profile) return;
    profile.slot = state.activeSlot;
    profile.player = {
      level: state.progress.level,
      exp: state.progress.exp,
      unlockPoints: state.progress.pendingWeaponUnlocks,
      unlockTokens: { ...(state.progress.unlockTokens || createEmptyUnlockTokens()) },
      currency: state.progress.currency
    };
    profile.clears = { ...state.progress.clears };
    profile.clearCounts = { ...(state.progress.clearCounts || {}) };
    profile.totalRuns = Math.max(0, Math.floor(Number(state.progress.totalRuns) || 0));
    profile.inventory = state.progress.inventory.slice();
    profile.weaponProficiency = { ...(state.progress.weaponProficiency || {}) };
    profile.weaponClearTiers = { ...(state.progress.weaponClearTiers || {}) };
    profile.settings = cloneData(state.settings);
    profile.loadout = state.loadout.slice();
    profile.weaponLevels = { ...state.weaponLevels };
    profile.relicIds = state.relicIds.slice();
    profile.levelId = state.levelId;
    profile.difficulty = state.difficulty;
    profile.unlockedWeapons = { ...(state.progress.unlockedWeapons || {}) };
    profile.starterSelected = Boolean(state.progress.starterSelected);
    profile.starterWeaponIds = Array.isArray(state.progress.starterWeaponIds)
      ? state.progress.starterWeaponIds.slice(0, 3)
      : [];
    profile.welcomeShown = Boolean(state.progress.welcomeShown);
    profile.tutorial = cloneData(state.progress.tutorial || createDefaultTutorial());
    profile.storeInitialized = true;
    profile.unlockedRelics = [...new Set(['fruitBag', ...(state.progress.unlockedRelics || [])])];
    profile.updatedAt = Date.now();
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(saveData));
    } catch {
      // localStorage 不可用时只保留本次会话内的状态。
    }
  }

  function getTutorialData() {
    return state.progress && state.progress.tutorial ? state.progress.tutorial : null;
  }
//指引卡内容
  function getTutorialStepInfo(step) {
    const info = {
      starter: {
        target: 'starter-select-btn',
        title: '选择初始武器',
        text: '新存档需要先选 3 件新手武器作为首套出战武器。点击这里打开选择界面；选好并确认后才能开始游戏，之后升级还能解锁更多武器。',
        action: '选择初始武器'
      },
      relic: {
        target: 'relic-select-btn',
        title: '圣物',
        text: '圣物提供被动强化，最多携带 3 件。新建存档获得水果袋，之后击杀指定敌人、首次通关等途径解锁更多。',
        action: '查看圣物'
      },
      settings: {
        target: 'help-btn',
        title: '设置',
        text: '这里可以改键位、切换主题、调整亮度和音乐/音效音量。主题会同时改变关卡场景和主菜单样式。',
        action: '打开设置'
      },
      guide: {
        target: 'guide-btn',
        title: '游戏说明',
        text: '伤害类型、熟练度、武器解锁和局内成长说明都在这里。遇到不懂的机制可以随时回来查看。',
        action: '打开说明'
      },
      demo: {
        target: 'menu-demo-toggle',
        title: 'AI 演示',
        text: '点击左上角“隐藏菜单”可以观看 AI 实战演示。看完再点一次展开菜单。',
        action: '隐藏菜单'
      },
      start: {
        target: 'start-btn',
        title: '开始第一局',
        text: '构筑已经就绪。进入对局后先保命并积攒熟练度；主动技能使用 1 / 2 / 3 或点击武器卡。',
        action: '开始游戏'
      },
      weaponSelect: {
        target: 'weapon-select-btn',
        title: '选择武器',
        text: '已经获得第 4 把武器。点击“选择 3 件”可以重新配置出战武器，并选择当前已解锁的熟练等级。',
        action: '选择 3 件'
      },
      records: {
        target: 'records-btn',
        title: '游戏记录',
        text: '游戏记录会保存每局的结果、击杀和伤害。可以先看看刚才这一局。',
        action: '查看记录'
      },
      codex: {
        target: 'codex-btn',
        title: '图鉴',
        text: '图鉴可以查武器、圣物、敌人和战利品的详细机制，适合在遇到新敌人或需要查材料来源时查阅。',
        action: '打开图鉴'
      },
      inventory: {
        target: 'inventory-btn',
        title: '背包 / 商店',
        text: '背包里可以出售战利品、查看社区货币，并在商店购买武器和圣物。看完后关闭背包即可继续下一步。',
        action: '打开背包'
      },
      crafting: {
        target: 'crafting-open',
        title: '制造台',
        text: '制造台会消耗蓝图和材料，合成熔炼武器与圣物。现在可以点开看看，也可以跳过。',
        action: '打开制造台'
      }
    };
    return info[step] || null;
  }

  function getTutorialPresentation(step) {
    const info = getTutorialStepInfo(step);
    if (!info) return null;
    if (step === 'crafting') {
      if (!ui.crafting.classList.contains('hidden')) {
        return {
          ...info,
          target: 'crafting-close',
          title: '制造台',
          text: '左侧选择配方，右侧查看材料。制造会消耗蓝图和材料；完成后回到背包即可。',
          action: '返回背包'
        };
      }
      if (!ui.inventory.classList.contains('hidden')) {
        return {
          ...info,
          target: 'crafting-open',
          title: '制造台',
          text: '背包右上角可以打开制造台。制造台会消耗蓝图和材料，合成熔炼武器与圣物。',
          action: '打开制造台'
        };
      }
      return {
        ...info,
        target: 'inventory-btn',
        title: '背包 / 制造台',
        text: '先打开背包，再点击右上角“制造台”查看配方。也可以直接跳过这一步。',
        action: '打开背包'
      };
    }
    return info;
  }

  function getCurrentTutorialStep() {
    if (startingMenuDemo) return null;
    if (state.mode !== 'menu' || !state.progress) return null;
    const tutorial = getTutorialData();
    if (!tutorial) return null;
    if (!tutorial.introDismissed) {
      for (const step of TUTORIAL_INTRO_STEPS) {
        if (tutorial.intro[step]) continue;
        if (step === 'starter') {
          if (state.progress.starterSelected) continue;
          return 'starter';
        }
        if (!state.progress.starterSelected) return null;
        return step;
      }
    }
    if (tutorial.firstRunCompleted && tutorial.postRunPending && !tutorial.postRunDismissed) {
      for (const step of TUTORIAL_POST_STEPS) {
        if (!tutorial.postRun[step]) return step;
      }
    }
    if (
      !tutorial.weaponSelectShown
      && !tutorial.weaponSelectClicked
      && getUnlockedWeaponCount() >= 4
    ) {
      return 'weaponSelect';
    }
    return null;
  }

  function isTutorialOverlayBlocking(step) {
    const overlays = [
      ui.welcome,
      ui.help,
      ui.guide,
      ui.records,
      ui.codex,
      ui.weaponSelect,
      ui.relicSelect,
      ui.levelUnlock,
      ui.starterSelect,
      ui.inventory,
      ui.crafting,
      ui.result,
      ui.saveDeleteConfirm,
      ui.blessingSelect
    ];
    for (const overlay of overlays) {
      if (!overlay || overlay.classList.contains('hidden')) continue;
      if (step === 'crafting' && (overlay === ui.inventory || overlay === ui.crafting)) continue;
      return true;
    }
    return false;
  }

  function clearTutorialTarget() {
    if (tutorialTargetElement) {
      tutorialTargetElement.classList.remove('tutorial-target');
      tutorialTargetElement = null;
    }
  }

  function positionTutorialTip(target) {
    if (!ui.tutorialCoach || !target) return;
    const card = ui.tutorialCoach;
    const rect = target.getBoundingClientRect();
    const margin = 12;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    let left = clamp(rect.left + rect.width / 2 - cardWidth / 2, margin, window.innerWidth - cardWidth - margin);
    let top = rect.bottom + 12;
    if (top + cardHeight > window.innerHeight - margin) {
      top = rect.top - cardHeight - 12;
    }
    if (top < margin) top = window.innerHeight - cardHeight - margin;
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
    card.style.right = 'auto';
    card.style.bottom = 'auto';
  }

  function hideTutorialTip() {
    if (combatTipTimer) {
      clearTimeout(combatTipTimer);
      combatTipTimer = null;
    }
    clearTutorialTarget();
    tutorialStepKey = null;
    setHidden(ui.tutorialCoach, true);
  }

  function isCombatTutorialTip(key) {
    return key === 'weaponCardsTip' || key === 'joystickTip';
  }

  function getCombatTutorialTipConfig(key) {
    if (key === 'weaponCardsTip') {
      return {
        target: ui.weaponBar,
        title: '武器卡',
        text: '武器卡不只能看：触屏点击底部卡牌，或按武器主动键1/2/3可释放主动效果。不同武器会触发技能、切换模式、切换索敌、吟唱、建造或蓄力。'
      };
    }
    if (key === 'joystickTip') {
      return {
        target: ui.joystick,
        title: '摇杆移动',
        text: '摇杆内圈可以控制速度，推得越远越快，最大到步行速度；内圈到外圈之间固定为最大步行速度；把摇杆推过外圈会进入奔跑，持续消耗体力。松开摇杆即可停下。'
      };
    }
    return null;
  }

  function showCombatTutorialTip(key) {
    const config = getCombatTutorialTipConfig(key);
    const target = config && config.target;
    if (!target || target.getClientRects().length === 0) return false;
    if (combatTipTimer) {
      clearTimeout(combatTipTimer);
      combatTipTimer = null;
    }
    tutorialStepKey = key;
    ui.tutorialCoachKicker.textContent = '新手引导';
    ui.tutorialCoachTitle.textContent = config.title;
    ui.tutorialCoachText.textContent = config.text;
    ui.tutorialCoachAction.textContent = '知道了';
    setHidden(ui.tutorialCoachSkip, false);
    setHidden(ui.tutorialCoach, false);
    clearTutorialTarget();
    target.classList.add('tutorial-target');
    tutorialTargetElement = target;
    positionTutorialTip(target);
    combatTipTimer = setTimeout(() => {
      combatTipTimer = null;
      if (tutorialStepKey === key) dismissCombatTutorialTip();
    }, 10000);
    return true;
  }

  function hideCombatTutorialTip() {
    if (combatTipTimer) {
      clearTimeout(combatTipTimer);
      combatTipTimer = null;
    }
    if (isCombatTutorialTip(tutorialStepKey)) tutorialStepKey = null;
    clearTutorialTarget();
    setHidden(ui.tutorialCoach, true);
  }

  function dismissCombatTutorialTip() {
    const dismissedKey = tutorialStepKey;
    hideCombatTutorialTip();
    if (dismissedKey === 'weaponCardsTip') maybeShowJoystickGuideTip();
  }

  function syncTutorialTip() {
    if (isCombatTutorialTip(tutorialStepKey)) {
      const config = getCombatTutorialTipConfig(tutorialStepKey);
      const target = config && config.target;
      if (!target || target.getClientRects().length === 0) {
        hideCombatTutorialTip();
        return;
      }
      clearTutorialTarget();
      target.classList.add('tutorial-target');
      tutorialTargetElement = target;
      positionTutorialTip(target);
      return;
    }
    clearTutorialTarget();
    const step = getCurrentTutorialStep();
    if (!step) {
      tutorialStepKey = null;
      setHidden(ui.tutorialCoach, true);
      return;
    }
    if (ui.menu.classList.contains('is-collapsed') || isTutorialOverlayBlocking(step)) {
      tutorialStepKey = null;
      setHidden(ui.tutorialCoach, true);
      return;
    }
    const info = getTutorialPresentation(step);
    const target = info ? document.getElementById(info.target) : null;
    if (!info || !target || target.getClientRects().length === 0) {
      tutorialStepKey = null;
      setHidden(ui.tutorialCoach, true);
      return;
    }
    tutorialStepKey = step;
    ui.tutorialCoachTitle.textContent = info.title;
    ui.tutorialCoachText.textContent = info.text;
    ui.tutorialCoachAction.textContent = info.action;
    setHidden(ui.tutorialCoach, false);
    target.classList.add('tutorial-target');
    tutorialTargetElement = target;
    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    positionTutorialTip(target);
  }

  function completeTutorialStep(step) {
    const tutorial = getTutorialData();
    if (!tutorial || !step) return;
    if (step === 'weaponSelect') {
      tutorial.weaponSelectShown = true;
      saveActiveSlot();
      syncTutorialTip();
      maybeShowTutorialCompleteNotice();
      return;
    }
    if (TUTORIAL_INTRO_STEPS.includes(step)) {
      tutorial.intro[step] = true;
      if (step === 'start' || TUTORIAL_INTRO_STEPS.every((item) => tutorial.intro[item])) {
        tutorial.introDismissed = true;
      }
    } else if (TUTORIAL_POST_STEPS.includes(step)) {
      tutorial.postRun[step] = true;
      if (TUTORIAL_POST_STEPS.every((item) => tutorial.postRun[item])) {
        tutorial.postRunPending = false;
        tutorial.postRunDismissed = true;
      }
    }
    saveActiveSlot();
    syncTutorialTip();
    maybeShowTutorialCompleteNotice();
  }

  function finishIntroTutorial() {
    const tutorial = getTutorialData();
    if (!tutorial) return;
    for (const step of TUTORIAL_INTRO_STEPS) tutorial.intro[step] = true;
    tutorial.introDismissed = true;
    saveActiveSlot();
    syncTutorialTip();
  }

  function isTutorialFullyComplete(tutorial) {
    return Boolean(
      tutorial
      && tutorial.introDismissed
      && tutorial.firstRunCompleted
      && tutorial.postRunDismissed
      && (tutorial.weaponSelectShown || tutorial.weaponSelectClicked)
    );
  }

  function showTutorialCompleteNotice() {
    if (!ui.tutorialCompleteToast) return;
    if (tutorialCompleteTimer) clearTimeout(tutorialCompleteTimer);
    setHidden(ui.tutorialCompleteToast, false);
    tutorialCompleteTimer = setTimeout(() => {
      tutorialCompleteTimer = null;
      setHidden(ui.tutorialCompleteToast, true);
    }, 10000);
  }

  function hideTutorialCompleteNotice() {
    if (tutorialCompleteTimer) {
      clearTimeout(tutorialCompleteTimer);
      tutorialCompleteTimer = null;
    }
    if (ui.tutorialCompleteToast) setHidden(ui.tutorialCompleteToast, true);
  }

  function maybeShowTutorialCompleteNotice() {
    const tutorial = getTutorialData();
    if (!tutorial || tutorial.completeNoticeShown || !isTutorialFullyComplete(tutorial)) return;
    tutorial.completeNoticeShown = true;
    saveActiveSlot();
    showTutorialCompleteNotice();
  }

  function finishPostRunTutorial() {
    const tutorial = getTutorialData();
    if (!tutorial) return;
    for (const step of TUTORIAL_POST_STEPS) tutorial.postRun[step] = true;
    tutorial.postRunPending = false;
    tutorial.postRunDismissed = true;
    saveActiveSlot();
    syncTutorialTip();
    maybeShowTutorialCompleteNotice();
  }

  function skipTutorialStep() {
    if (isCombatTutorialTip(tutorialStepKey)) {
      dismissCombatTutorialTip();
      return;
    }
    const step = getCurrentTutorialStep();
    if (!step) return;
    if (step === 'start') {
      finishIntroTutorial();
      return;
    }
    if (step === 'inventory' || step === 'crafting') {
      finishPostRunTutorial();
      return;
    }
    completeTutorialStep(step);
  }

  function runTutorialAction(step) {
    if (isCombatTutorialTip(step)) {
      dismissCombatTutorialTip();
      return;
    }
    if (step === 'starter') {
      openStarterSelect();
      return;
    }
    if (step === 'weaponSelect') {
      openWeaponSelect();
      return;
    }
    if (step === 'demo') {
      toggleMenuDemoView();
      return;
    }
    if (step === 'crafting') {
      if (ui.crafting.classList.contains('hidden')) {
        if (ui.inventory.classList.contains('hidden')) {
          showInventory();
        } else {
          showCrafting();
        }
      } else {
        hideCrafting();
      }
      return;
    }
    if (step === 'relic') return openRelicSelect();
    if (step === 'settings') return showHelp();
    if (step === 'guide') return showGuide();
    if (step === 'start') return startRun();
    if (step === 'records') return showRecords();
    if (step === 'codex') return showCodex('weapons');
    if (step === 'inventory') return showInventory();
  }

  function markRunCompletedForTutorial() {
    const tutorial = getTutorialData();
    if (!tutorial) return;
    if (!tutorial.firstRunCompleted) {
      tutorial.firstRunCompleted = true;
      tutorial.postRunPending = true;
      saveActiveSlot();
    }
  }

  function getActiveProfile() {
    return saveData ? saveData.slots[state.activeSlot - 1] : null;
  }

  function switchSaveSlot(slot) {
    if (!saveData || slot < 1 || slot > SAVE_SLOT_COUNT || slot === state.activeSlot) return;
    hideTutorialCompleteNotice();
    saveActiveSlot();
    saveData.activeSlot = slot;
    applyProfile(saveData.slots[slot - 1]);
    if (ui.backgroundPicker) refreshSettingsUi();
    if (ui.saveSlotList) renderSaveSlots();
    renderMenuLoadout();
    renderMenuRelics();
    setLevel(state.levelId);
    setDifficulty(state.difficulty);
    refreshControlHint();
    saveActiveSlot();
    hideMenuHint();
    syncTutorialTip();
  }

  function recordWeaponClearTiers(profile, weapons, difficulty) {
    if (!profile) return;
    const rank = getWeaponClearRank(difficulty);
    if (rank <= 0) return;
    const profileTiers = { ...(profile.weaponClearTiers || {}) };
    const stateTiers = { ...(state.progress.weaponClearTiers || {}) };
    for (const weapon of weapons || []) {
      if (!weapon || !getWeaponById(weapon.id)) continue;
      if (rank <= getWeaponClearRank(profileTiers[weapon.id])) continue;
      profileTiers[weapon.id] = difficulty;
      stateTiers[weapon.id] = difficulty;
    }
    profile.weaponClearTiers = profileTiers;
    state.progress.weaponClearTiers = stateTiers;
  }

  function recordRun(victory) {
    const profile = getActiveProfile();
    if (!profile) return;
    state.progress.totalRuns = Math.max(0, Math.floor(Number(state.progress.totalRuns) || 0)) + 1;
    const acceptanceStacks = state.player
      ? Math.max(0, Math.floor(state.player.acceptanceStacks || 0))
      : 0;
    const acceptanceReward = acceptanceStacks * 10;
    state.runAcceptanceStacks = acceptanceStacks;
    state.runAcceptanceReward = acceptanceReward;
    if (acceptanceReward > 0) {
      state.progress.currency += acceptanceReward;
    }
    const weapons = state.player ? state.player.weapons.map((weapon) => ({
      id: weapon.id,
      name: weapon.name,
      level: weapon.level,
      damage: Math.round(state.damageByWeapon[weapon.id] || 0)
    })) : [];
    profile.records.unshift({
      id: Date.now(),
      timestamp: new Date().toISOString(),
      levelId: state.levelId,
      levelName: getLevelConfig().name,
      difficulty: state.difficulty,
      difficultyName: DIFFICULTIES[state.difficulty].name,
      duration: state.time,
      victory: Boolean(victory),
      kills: state.kills,
      totalDamage: Math.round(state.damageDealt),
      weapons
    });
    if (profile.records.length > 50) profile.records.length = 50;
    if (victory) {
      const clearKey = `${state.levelId}:${state.difficulty}`;
      profile.clearCounts = profile.clearCounts || {};
      state.progress.clearCounts = state.progress.clearCounts || {};
      profile.clears[clearKey] = true;
      state.progress.clears[clearKey] = true;
      profile.clearCounts[clearKey] = Math.max(0, Math.floor(Number(profile.clearCounts[clearKey]) || 0)) + 1;
      state.progress.clearCounts[clearKey] = Math.max(0, Math.floor(Number(state.progress.clearCounts[clearKey]) || 0)) + 1;
      recordWeaponClearTiers(
        profile,
        state.player ? state.player.weapons : [],
        state.difficulty
      );
      grantFirstClearRelic();
    }
    saveActiveSlot();
  }

  const KEY_LABELS = {
    KeyW: 'W', KeyA: 'A', KeyS: 'S', KeyD: 'D',
    KeyQ: 'Q', KeyE: 'E', KeyR: 'R', KeyF: 'F',
    ShiftLeft: 'Shift', ShiftRight: 'Shift', Escape: 'Esc',
    Space: '空格', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→'
  };

  function keyLabel(code) {
    if (!code) return '未设置';
    if (KEY_LABELS[code]) return KEY_LABELS[code];
    if (code.startsWith('Digit')) return code.slice(-1);
    if (code.startsWith('Key')) return code.slice(3);
    return code;
  }

  function getBind(action) {
    return state.settings.keys[action] || DEFAULT_KEYBINDS[action];
  }

  function refreshControlHint() {
    if (!ui.hudHint) return;
    const moveKeys = [getBind('up'), getBind('left'), getBind('down'), getBind('right')]
      .map(keyLabel)
      .join('/');
    ui.hudHint.textContent = `${moveKeys} 移动 · ${keyLabel(getBind('run'))} 奔跑 · ${keyLabel(getBind('weapon1'))}/${keyLabel(getBind('weapon2'))}/${keyLabel(getBind('weapon3'))} 主动 · ${keyLabel(getBind('pause'))} 暂停`;
  }

  function getWeaponIndexForCode(code) {
    for (let i = 0; i < 3; i += 1) {
      if (getBind(`weapon${i + 1}`) === code) return i;
    }
    return -1;
  }

  function renderKeybinds() {
    if (!ui.keybindList) return;
    ui.keybindList.innerHTML = Object.entries(KEY_ACTION_LABELS).map(([action, label]) => {
      const capturing = state.rebindingAction === action;
      return `
        <div class="keybind-row">
          <span>${label}</span>
          <button type="button" class="keybind-button${capturing ? ' capturing' : ''}" data-key-action="${action}">
            ${capturing ? '按下新键…' : keyLabel(getBind(action))}
          </button>
        </div>
      `;
    }).join('');
    ui.keybindList.querySelectorAll('.keybind-button').forEach((button) => {
      button.addEventListener('click', () => startRebind(button.dataset.keyAction));
    });
  }

  function startRebind(action) {
    state.rebindingAction = action;
    renderKeybinds();
    if (ui.settingsHint) ui.settingsHint.textContent = `正在修改“${KEY_ACTION_LABELS[action]}”，按 Esc 取消。`;
  }

  function applyRebind(code) {
    const action = state.rebindingAction;
    if (!action) return;
    if (code === 'Escape') {
      state.rebindingAction = null;
      renderKeybinds();
      if (ui.settingsHint) ui.settingsHint.textContent = '已取消修改。';
      return;
    }
    const duplicate = Object.entries(state.settings.keys).find(([otherAction, otherCode]) => (
      otherAction !== action && otherCode === code
    ));
    if (duplicate) {
      if (ui.settingsHint) ui.settingsHint.textContent = `该键已被“${KEY_ACTION_LABELS[duplicate[0]]}”使用。`;
      return;
    }
    state.settings.keys[action] = code;
    state.rebindingAction = null;
    saveActiveSlot();
    renderKeybinds();
    refreshControlHint();
    if (ui.settingsHint) ui.settingsHint.textContent = `“${KEY_ACTION_LABELS[action]}”已改为 ${keyLabel(code)}。`;
  }

  function applyMenuTheme() {
    if (!ui.menu) return;
    const theme = BACKGROUND_OPTIONS.some((option) => option.id === state.settings.background)
      ? state.settings.background
      : 'none';
    const className = MENU_THEME_CLASSES[theme];
    const themeClasses = Object.values(MENU_THEME_CLASSES);
    if (document.body) {
      themeClasses.forEach((value) => document.body.classList.remove(value));
      document.body.classList.add(className);
      document.body.dataset.theme = theme;
    }
    themeClasses.forEach((value) => ui.menu.classList.remove(value));
    ui.menu.classList.add(className);
    ui.menu.dataset.theme = theme;
    if (window.GameAudio) GameAudio.setTheme(theme);
  }

  function renderBackgroundPicker() {
    if (!ui.backgroundPicker) return;
    ui.backgroundPicker.innerHTML = BACKGROUND_OPTIONS.map((option) => `
      <button type="button" class="background-option${state.settings.background === option.id ? ' is-active' : ''}" data-background="${option.id}">
        <strong>${option.name}</strong>
        <small>${option.desc}</small>
      </button>
    `).join('');
    ui.backgroundPicker.querySelectorAll('.background-option').forEach((button) => {
      button.addEventListener('click', () => {
        state.settings.background = button.dataset.background;
        applyMenuTheme();
        renderBackgroundPicker();
        saveActiveSlot();
      });
    });
  }

  function getPlayerSkinOption(id = state.settings.playerSkin) {
    return PLAYER_SKIN_OPTIONS.find((option) => option.id === id) || PLAYER_SKIN_OPTIONS[0];
  }

  function hexToRgbString(hex) {
    const value = String(hex || '').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(value)) return '123, 213, 255';
    return `${parseInt(value.slice(0, 2), 16)}, ${parseInt(value.slice(2, 4), 16)}, ${parseInt(value.slice(4, 6), 16)}`;
  }

  function getPlayerEffectColor() {
    const value = state.settings.playerEffectColor;
    if (value !== 'auto') {
      return { color: value, rgb: hexToRgbString(value) };
    }
    const skin = getPlayerSkinOption();
    return { color: skin.accent, rgb: skin.rgb };
  }

  function renderPlayerSkinPicker() {
    if (!ui.playerSkinPicker) return;
    ui.playerSkinPicker.innerHTML = PLAYER_SKIN_OPTIONS.map((option) => `
      <button type="button" class="background-option player-skin-option${state.settings.playerSkin === option.id ? ' is-active' : ''}" data-player-skin="${option.id}" title="${option.name}：${option.desc}">
        <canvas class="player-skin-preview" width="68" height="68" aria-hidden="true"></canvas>
        <span class="player-skin-copy"><strong>${option.name}</strong><small>${option.desc}</small></span>
      </button>
    `).join('');
    ui.playerSkinPicker.querySelectorAll('.player-skin-option').forEach((button) => {
      const canvas = button.querySelector('.player-skin-preview');
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.save();
          ctx.translate(canvas.width / 2, canvas.height / 2);
          drawPlayerSkin(ctx, button.dataset.playerSkin, 26, 1.2);
          ctx.restore();
        }
      }
      button.addEventListener('click', () => {
        state.settings.playerSkin = button.dataset.playerSkin;
        saveActiveSlot();
        renderPlayerSkinPicker();
        renderPlayerColorPicker();
      });
    });
  }

  function renderPlayerColorPicker() {
    if (!ui.playerColorPicker) return;
    const custom = state.settings.playerEffectColor;
    const skin = getPlayerSkinOption();
    const preset = PLAYER_EFFECT_COLORS.find((option) => option.color === custom);
    ui.playerColorPicker.innerHTML = `
      <button type="button" class="player-color-option player-color-auto${custom === 'auto' ? ' is-active' : ''}" data-player-color="auto" aria-label="跟随皮肤颜色" title="跟随皮肤颜色">自动</button>
      ${PLAYER_EFFECT_COLORS.map((option) => `
        <button type="button" class="player-color-option${preset && preset.id === option.id ? ' is-active' : ''}" data-player-color="${option.color}" style="--swatch:${option.color}" aria-label="${option.name}" title="${option.name}"></button>
      `).join('')}
      <label class="player-color-custom${custom !== 'auto' && !preset ? ' is-active' : ''}" title="自定义颜色" style="--custom-color:${custom !== 'auto' ? custom : skin.accent}">
        <input id="player-color-input" type="color" value="${custom !== 'auto' ? custom : skin.accent}" aria-label="自定义残影拖尾颜色">
      </label>
    `;
    ui.playerColorPicker.querySelectorAll('[data-player-color]').forEach((button) => {
      button.addEventListener('click', () => {
        state.settings.playerEffectColor = button.dataset.playerColor;
        saveActiveSlot();
        renderPlayerColorPicker();
      });
    });
    const colorInput = ui.playerColorPicker.querySelector('#player-color-input');
    if (colorInput) {
      colorInput.addEventListener('change', () => {
        state.settings.playerEffectColor = colorInput.value;
        saveActiveSlot();
        renderPlayerColorPicker();
      });
    }
  }

  function renderPlayerEffectPicker() {
    if (!ui.playerEffectPicker) return;
    ui.playerEffectPicker.innerHTML = PLAYER_EFFECT_OPTIONS.map((option) => `
      <button type="button" class="background-option player-effect-option${state.settings.playerEffect === option.id ? ' is-active' : ''}" data-player-effect="${option.id}">
        <strong>${option.name}</strong>
      </button>
    `).join('');
    ui.playerEffectPicker.querySelectorAll('.player-effect-option').forEach((button) => {
      button.addEventListener('click', () => {
        state.settings.playerEffect = button.dataset.playerEffect;
        saveActiveSlot();
        renderPlayerEffectPicker();
      });
    });
  }

  function renderTouchSidePicker() {
    if (!ui.touchSidePicker) return;
    ui.touchSidePicker.innerHTML = TOUCH_SIDE_OPTIONS.map((option) => `
      <button type="button" class="background-option${state.settings.joystickSide === option.id ? ' is-active' : ''}" data-touch-side="${option.id}">
        <strong>${option.name}</strong>
        <small>${option.desc}</small>
      </button>
    `).join('');
    ui.touchSidePicker.querySelectorAll('.background-option').forEach((button) => {
      button.addEventListener('click', () => {
        state.settings.joystickSide = button.dataset.touchSide === 'right' ? 'right' : 'left';
        applyTouchLayout();
        resetJoystick();
        saveActiveSlot();
        renderTouchSidePicker();
      });
    });
  }

  function applyTouchLayout() {
    if (!ui.hud) return;
    const side = state.settings.joystickSide === 'right' ? 'right' : 'left';
    document.body.classList.toggle('touch-device', TOUCH_DEVICE);
    ui.hud.classList.toggle('touch-mode', TOUCH_DEVICE);
    ui.hud.classList.toggle('stick-left', TOUCH_DEVICE && side === 'left');
    ui.hud.classList.toggle('stick-right', TOUCH_DEVICE && side === 'right');
    requestAnimationFrame(layoutTouchRelicBar);
  }

  function layoutTouchRelicBar() {
    if (!TOUCH_DEVICE || !ui.hud || !ui.relicBar || !ui.weaponBar) return;
    if (!ui.hud.classList.contains('touch-mode') || ui.hud.classList.contains('hidden')) return;
    const hudRect = ui.hud.getBoundingClientRect();
    const weaponRect = ui.weaponBar.getBoundingClientRect();
    if (weaponRect.width <= 0 || weaponRect.height <= 0) return;
    ui.relicBar.style.width = `${weaponRect.width}px`;
    ui.relicBar.style.left = `${weaponRect.left - hudRect.left}px`;
    ui.relicBar.style.right = 'auto';
    ui.relicBar.style.top = 'auto';
    ui.relicBar.style.bottom = `${Math.max(0, hudRect.bottom - weaponRect.top + 8)}px`;
    const weaponsOnRight = weaponRect.left > hudRect.left + hudRect.width / 2;
    ui.relicBar.style.justifyContent = weaponsOnRight ? 'flex-end' : 'flex-start';
  }

  function renderSaveSlots() {
    if (!ui.saveSlotList || !saveData) return;
    ui.saveSlotList.innerHTML = saveData.slots.map((profile, index) => {
      const active = state.activeSlot === index + 1;
      const clearCount = Object.keys(profile.clears || {}).length;
      return `
        <div class="save-slot-row">
          <button type="button" class="save-slot-button${active ? ' is-active' : ''}" data-save-slot="${index + 1}">
            <span>${index + 1} 号槽${active ? ' · 当前' : ''}</span>
            <small>Lv${profile.player.level} · ${profile.records.length} 局 · 通关${clearCount}</small>
          </button>
          <button type="button" class="save-delete-button" data-delete-save="${index + 1}" aria-label="删除${index + 1}号存档">删除</button>
        </div>
      `;
    }).join('');
    ui.saveSlotList.querySelectorAll('.save-slot-button').forEach((button) => {
      button.addEventListener('click', () => {
        switchSaveSlot(Number(button.dataset.saveSlot));
        if (ui.settingsHint) ui.settingsHint.textContent = `已切换到 ${button.dataset.saveSlot} 号存档槽。`;
      });
    });
    ui.saveSlotList.querySelectorAll('.save-delete-button').forEach((button) => {
      button.addEventListener('click', () => showDeleteSaveConfirm(Number(button.dataset.deleteSave)));
    });
  }

  function showDeleteSaveConfirm(slot) {
    if (!saveData || slot < 1 || slot > SAVE_SLOT_COUNT) return;
    state.pendingDeleteSlot = slot;
    if (ui.saveDeleteText) {
      ui.saveDeleteText.textContent = `确定要删除 ${slot} 号存档吗？该存档的等级、货币、战利品、解锁武器和记录都会清空，此操作不可恢复。`;
    }
    setHidden(ui.saveDeleteConfirm, false);
    syncTutorialTip();
  }

  function hideDeleteSaveConfirm() {
    state.pendingDeleteSlot = null;
    setHidden(ui.saveDeleteConfirm, true);
    syncTutorialTip();
  }

  function confirmDeleteSave() {
    const slot = state.pendingDeleteSlot;
    if (!saveData || !slot) return hideDeleteSaveConfirm();
    hideTutorialCompleteNotice();
    saveData.slots[slot - 1] = createDefaultProfile(slot);
    if (slot === state.activeSlot) {
      applyProfile(saveData.slots[slot - 1]);
      renderMenuLoadout();
      renderMenuRelics();
      setLevel(state.levelId);
      setDifficulty(state.difficulty);
      refreshControlHint();
      if (ui.backgroundPicker) refreshSettingsUi();
    } else {
      try {
        localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(saveData));
      } catch {
        // 忽略本地存储不可用。
      }
    }
    hideDeleteSaveConfirm();
    renderSaveSlots();
    if (ui.settingsHint) ui.settingsHint.textContent = `${slot} 号存档已删除。`;
    if (slot === state.activeSlot) saveActiveSlot();
    hideMenuHint();
    syncTutorialTip();
  }

  function refreshSettingsUi() {
    applyTouchLayout();
    renderKeybinds();
    renderBackgroundPicker();
    renderPlayerSkinPicker();
    renderPlayerColorPicker();
    renderPlayerEffectPicker();
    renderTouchSidePicker();
    renderSaveSlots();
    if (ui.brightnessSlider) {
      ui.brightnessSlider.value = String(state.settings.brightness);
      ui.brightnessValue.textContent = `${state.settings.brightness}%`;
    }
    if (ui.musicVolumeSlider) {
      ui.musicVolumeSlider.value = String(state.settings.musicVolume);
      ui.musicVolumeValue.textContent = `${state.settings.musicVolume}%`;
    }
    if (ui.sfxVolumeSlider) {
      ui.sfxVolumeSlider.value = String(state.settings.sfxVolume);
      ui.sfxVolumeValue.textContent = `${state.settings.sfxVolume}%`;
    }
    if (window.GameAudio) {
      GameAudio.setVolumes(state.settings.musicVolume / 100, state.settings.sfxVolume / 100);
    }
  }

  function renderChangeHistory() {
    ui.recordsHistory.innerHTML = CHANGE_HISTORY.map((entry) => `
      <div class="record-card change-card">
        <strong>${entry.title}</strong>
        <span class="record-win">${entry.status}</span>
        <div class="record-detail">${entry.date}</div>
        <div class="record-detail"><b>问题：</b>${entry.problem}</div>
        <div class="record-detail"><b>修正：</b>${entry.fix}</div>
      </div>
    `).join('') || '<div class="record-empty">暂无修改历史。</div>';
  }

  function renderGameStats() {
    const profile = getActiveProfile();
    const counts = (profile && profile.clearCounts) || {};
    const totalRuns = profile ? Math.max(0, Math.floor(Number(profile.totalRuns) || 0)) : 0;
    const totalClears = Object.values(counts).reduce(
      (sum, value) => sum + Math.max(0, Math.floor(Number(value) || 0)),
      0
    );
    const levelCards = LEVEL_ORDER.map((id) => {
      const level = LEVELS[id];
      const values = DIFFICULTY_ORDER.map((difficulty) => (
        Math.max(0, Math.floor(Number(counts[`${id}:${difficulty}`]) || 0))
      ));
      return `
        <div class="record-card">
          <strong>${level.name}通关次数</strong>
          <div class="record-detail">普通 / 困难 / 极难：${values.join('/')}</div>
        </div>
      `;
    }).join('');
    ui.recordsStats.innerHTML = `
      <div class="record-card">
        <strong>关卡总通关次数</strong>
        <div class="record-detail">${totalClears}</div>
      </div>
      <div class="record-card">
        <strong>总游戏次数</strong>
        <div class="record-detail">${totalRuns}（已结算对局）</div>
      </div>
      ${levelCards}
    `;
  }

  function setRecordsView(view) {
    recordsView = view === 'history' ? 'history' : (view === 'stats' ? 'stats' : 'records');
    const history = recordsView === 'history';
    const stats = recordsView === 'stats';
    setHidden(ui.recordsList, history || stats);
    setHidden(ui.recordsHistory, !history);
    setHidden(ui.recordsStats, !stats);
    ui.recordsHistoryBtn.textContent = history ? '返回游戏记录' : '修改历史';
    ui.recordsHistoryBtn.setAttribute('aria-expanded', history ? 'true' : 'false');
    ui.recordsStatsBtn.textContent = stats ? '返回游戏记录' : '游戏统计';
    ui.recordsStatsBtn.setAttribute('aria-expanded', stats ? 'true' : 'false');
    if (history) {
      ui.recordsSubtitle.textContent = `修改历史 · ${CHANGE_HISTORY.length} 条`;
      renderChangeHistory();
    } else if (stats) {
      ui.recordsSubtitle.textContent = `游戏统计 · ${state.activeSlot} 号存档槽`;
      renderGameStats();
    } else {
      const profile = getActiveProfile();
      ui.recordsSubtitle.textContent = `${state.activeSlot} 号存档槽 · 共 ${profile ? profile.records.length : 0} 局`;
    }
  }

  function toggleRecordsHistory() {
    setRecordsView(recordsView === 'history' ? 'records' : 'history');
  }

  function toggleRecordsStats() {
    setRecordsView(recordsView === 'stats' ? 'records' : 'stats');
  }

  function showRecords() {
    const profile = getActiveProfile();
    if (!profile) return;
    syncTutorialTip();
    const records = profile.records;
    if (records.length === 0) {
      ui.recordsList.innerHTML = '<div class="record-empty">还没有游戏记录。完成一局后会出现在这里。</div>';
    } else {
      ui.recordsList.innerHTML = records.map((record) => {
        const weaponText = (record.weapons || []).map((weapon) => (
          `${weapon.name} Lv${weapon.level} · ${weapon.damage}`
        )).join(' / ');
        const dateText = record.timestamp
          ? new Date(record.timestamp).toLocaleString('zh-CN', { hour12: false })
          : '';
        return `
          <div class="record-card">
            <strong>${record.levelName} · ${record.difficultyName}</strong>
            <span class="${record.victory ? 'record-win' : 'record-lose'}">${record.victory ? '通关' : '失败'}</span>
            <div class="record-detail">${dateText}${dateText ? ' · ' : ''}时长 ${formatTime(record.duration)} · 击杀 ${record.kills} · 总伤 ${record.totalDamage}</div>
            <div class="record-detail">${weaponText}</div>
          </div>
        `;
      }).join('');
    }
    setRecordsView('records');
    setHidden(ui.records, false);
    syncTutorialTip();
  }

  function hideRecords() {
    setHidden(ui.records, true);
    if (getCurrentTutorialStep() === 'records') {
      completeTutorialStep('records');
    }
    syncTutorialTip();
  }

  function showGuide() {
    if (state.mode !== 'menu') return;
    setHidden(ui.guide, false);
    syncTutorialTip();
  }

  function hideGuide() {
    setHidden(ui.guide, true);
    if (getCurrentTutorialStep() === 'guide') {
      completeTutorialStep('guide');
    }
    syncTutorialTip();
  }

  function addLootText(x, y, text) {
    if (state.damageNumbers.length > 70) state.damageNumbers.shift();
    state.damageNumbers.push({
      x,
      y: y - 0.35,
      text,
      color: '#ffe08a',
      life: 1,
      maxLife: 1
    });
  }

  function handleLootDrop(enemy) {
    if (menuDemo) return;
    if (!enemy || enemy.noLoot) return;
    const entries = ENEMY_LOOT[enemy.type];
    if (!entries) return;
    const difficultyMultiplier = state.difficulty === 'hard'
      ? 1.5
      : state.difficulty === 'extreme'
        ? 2
        : 1;
    const banana = getPlayerWeapon('banana');
    const bananaBonus = banana && banana.level >= 2 ? 1.2 : 1;
    for (const entry of entries) {
      const chance = Math.min(1, entry.chance * difficultyMultiplier * bananaBonus * getEventLootMultiplier());
      if (gameRandom() >= chance) continue;
      const item = LOOT_ITEMS[entry.id];
      if (!item) continue;
      state.progress.inventory.push(entry.id);
      addLootText(enemy.x, enemy.y, `${item.name} +1`);
    }
  }

  function getInventoryCounts() {
    const counts = {};
    for (const id of state.progress.inventory) {
      if (LOOT_ITEMS[id]) counts[id] = (counts[id] || 0) + 1;
    }
    return counts;
  }

  function canUseCommunityItem(id) {
    const item = LOOT_ITEMS[id];
    if (!item || !item.usable) return false;
    if (item.effect === 'experience') return state.progress.level < MAX_PLAYER_LEVEL;
    if (item.effect === 'proficiency') {
      return WEAPONS.some((weapon) => (
        isWeaponUnlocked(weapon.id) && getWeaponProficiency(weapon.id) < PROFICIENCY_MAX
      ));
    }
    return true;
  }

  function getInventoryItemCount(id) {
    let count = 0;
    for (const entry of state.progress.inventory) {
      if (entry === id) count += 1;
    }
    return count;
  }

  function getCraftTargetName(recipe) {
    if (recipe.type === 'weapon') {
      const weapon = getWeaponById(recipe.targetId);
      return weapon ? weapon.name : recipe.targetId;
    }
    const relic = getRelicById(recipe.targetId);
    return relic ? relic.name : recipe.targetId;
  }

  function isCraftTargetUnlocked(recipe) {
    return recipe.type === 'weapon'
      ? isWeaponUnlocked(recipe.targetId)
      : isRelicUnlocked(recipe.targetId);
  }

  function getCraftRecipeState(recipe) {
    if (isCraftTargetUnlocked(recipe)) {
      return { canCraft: false, label: '已制造', note: '该物品已解锁，不会重复制造。' };
    }
    if (getInventoryItemCount(recipe.blueprintId) <= 0) {
      return { canCraft: false, label: '缺少蓝图', note: '先在社区道具页购买对应蓝图。' };
    }
    const missing = recipe.materials.filter((entry) => (
      getInventoryItemCount(entry.id) < entry.count
    ));
    if (missing.length > 0) {
      return {
        canCraft: false,
        label: '材料不足',
        note: `还缺 ${missing.map((entry) => LOOT_ITEMS[entry.id].name).join('、')}。`
      };
    }
    return { canCraft: true, label: '制造', note: '制造会消耗蓝图和所列材料。' };
  }

  function removeInventoryItems(id, count) {
    let remaining = Math.max(0, Math.floor(count));
    for (let i = state.progress.inventory.length - 1; i >= 0 && remaining > 0; i -= 1) {
      if (state.progress.inventory[i] !== id) continue;
      state.progress.inventory.splice(i, 1);
      remaining -= 1;
    }
    return remaining === 0;
  }

  function craftRecipe(targetId) {
    const recipe = CRAFTING_RECIPES.find((entry) => entry.targetId === targetId);
    if (!recipe) return;
    const craftState = getCraftRecipeState(recipe);
    if (!craftState.canCraft) {
      if (ui.craftingHint) ui.craftingHint.textContent = craftState.note;
      return;
    }
    const name = getCraftTargetName(recipe);
    removeInventoryItems(recipe.blueprintId, 1);
    for (const entry of recipe.materials) {
      removeInventoryItems(entry.id, entry.count);
    }
    if (recipe.type === 'weapon') {
      state.progress.unlockedWeapons[recipe.targetId] = true;
      if (!Number.isFinite(Number(state.progress.weaponProficiency[recipe.targetId]))) {
        state.progress.weaponProficiency[recipe.targetId] = 0;
      }
    } else {
      if (!state.progress.unlockedRelics.includes(recipe.targetId)) {
        state.progress.unlockedRelics.push(recipe.targetId);
      }
    }
    saveActiveSlot();
    renderCrafting();
    renderInventory();
    renderMenuRelics();
    renderMenuLoadout();
    refreshMenuProgress();
    renderWeaponSelect();
    renderRelicSelect();
    if (ui.craftingHint) {
      ui.craftingHint.textContent = `已制造 ${name}。${recipe.type === 'weapon' ? '可在武器选择中携带。' : '可在圣物选择中携带。'}`;
    }
  }

  function renderCrafting() {
    if (!ui.craftingList || !ui.craftingInventory) return;
    if (ui.craftingCurrency) ui.craftingCurrency.textContent = String(state.progress.currency);
    const counts = getInventoryCounts();

    ui.craftingList.innerHTML = CRAFTING_RECIPES.map((recipe) => {
      const target = recipe.type === 'weapon'
        ? getWeaponById(recipe.targetId)
        : getRelicById(recipe.targetId);
      if (!target) return '';
      const stateInfo = getCraftRecipeState(recipe);
      const typeLabel = recipe.type === 'weapon' ? '熔炼武器' : '制造圣物';
      const description = recipe.type === 'weapon' ? getWeaponDetail(target) : target.desc;
      const ingredients = [
        { id: recipe.blueprintId, count: 1, blueprint: true },
        ...recipe.materials
      ].map((entry) => {
        const item = LOOT_ITEMS[entry.id];
        const owned = getInventoryItemCount(entry.id);
        const missing = owned < entry.count;
        return `<span class="craft-ingredient${missing ? ' is-missing' : ''}">${item ? item.name : entry.id} <b>${owned}/${entry.count}</b></span>`;
      }).join('');
      return `
        <article class="craft-card">
          <div class="craft-card-head">
            <div>
              <span class="craft-type">${typeLabel}</span>
              <strong>${target.name}</strong>
            </div>
            <button type="button" class="craft-button" data-craft-recipe="${recipe.targetId}" ${stateInfo.canCraft ? '' : 'disabled'}>${stateInfo.label}</button>
          </div>
          <p class="craft-desc">${description}</p>
          <div class="craft-materials">${ingredients}</div>
          <small class="craft-note">${stateInfo.note}</small>
        </article>
      `;
    }).join('');

    ui.craftingList.querySelectorAll('[data-craft-recipe]').forEach((button) => {
      button.addEventListener('click', () => craftRecipe(button.dataset.craftRecipe));
    });

    const blueprintIds = COMMUNITY_ITEM_IDS.filter((id) => LOOT_ITEMS[id] && LOOT_ITEMS[id].blueprint);
    const materialIds = [...new Set(CRAFTING_RECIPES.flatMap((recipe) => recipe.materials.map((entry) => entry.id)))];
    const ownedBlueprints = blueprintIds.filter((id) => getInventoryItemCount(id) > 0);
    const ownedMaterials = materialIds.filter((id) => getInventoryItemCount(id) > 0);
    const renderGroup = (title, ids, emptyText, groupClass) => {
      if (ids.length === 0) {
        return `<div class="craft-inv-group ${groupClass}"><h4>${title}</h4><p class="craft-empty">${emptyText}</p></div>`;
      }
      return `
        <div class="craft-inv-group ${groupClass}">
          <h4>${title}</h4>
          ${ids.map((id) => {
            const item = LOOT_ITEMS[id];
            const count = getInventoryItemCount(id);
            const targetName = item.blueprint
              ? (item.craftType === 'weapon'
                ? (getWeaponById(item.targetId) || {}).name
                : (getRelicById(item.targetId) || {}).name)
              : '';
            return `
              <div class="craft-inv-item">
                <span>${item.name}${targetName ? `<small>${targetName}</small>` : ''}</span>
                <b>×${count}</b>
              </div>
            `;
          }).join('')}
        </div>
      `;
    };
    ui.craftingInventory.innerHTML = [
      renderGroup('蓝图', ownedBlueprints, '还没有蓝图。可在“背包 / 商店 → 社区道具”购买。', 'blueprint-group'),
      renderGroup('合成材料', ownedMaterials, '还没有任何合成材料。击杀敌人可获得战利品。', 'material-group')
    ].join('');
    if (ui.craftingHint && !ui.craftingHint.textContent) {
      ui.craftingHint.textContent = '蓝图每种限购 1 张；制造后蓝图和材料会被消耗。';
    }
  }

  function renderInventory() {
    ui.shopCurrency.textContent = String(state.progress.currency);
    document.querySelectorAll('.shop-tab').forEach((button) => {
      const active = button.dataset.shopTab === shopTab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const counts = getInventoryCounts();

    if (shopTab === 'items') {
      ui.shopList.innerHTML = COMMUNITY_ITEM_IDS.map((id) => {
        const item = LOOT_ITEMS[id];
        if (!item) return '';
        const owned = counts[id] || 0;
        if (item.blueprint) {
          const targetUnlocked = item.craftType === 'weapon'
            ? isWeaponUnlocked(item.targetId)
            : isRelicUnlocked(item.targetId);
          const disabled = targetUnlocked || owned > 0 || state.progress.currency < item.price;
          const label = targetUnlocked ? '已制造' : owned > 0 ? '已购买' : `${item.price} 币`;
          return `
            <div class="shop-item blueprint-shop-item">
              <strong>${item.name}</strong>
              <button type="button" data-buy-item="${id}" ${disabled ? 'disabled' : ''}>${label}</button>
              <small>${item.desc}</small>
              ${owned > 0 ? `<small class="shop-owned-count">背包已有 ${owned} 张</small>` : ''}
            </div>
          `;
        }
        return `
          <div class="shop-item">
            <strong>${item.name}</strong>
            <button type="button" data-buy-item="${id}" ${state.progress.currency < item.price ? 'disabled' : ''}>${item.price} 币</button>
            <small>${item.desc}</small>
            ${owned > 0 ? `<small class="shop-owned-count">背包已有 ${owned}</small>` : ''}
          </div>
        `;
      }).join('');
      ui.shopList.querySelectorAll('[data-buy-item]').forEach((button) => {
        button.addEventListener('click', () => purchaseCommunityItem(button.dataset.buyItem));
      });
    } else if (shopTab === 'relics') {
      ui.shopList.innerHTML = COMMUNITY_RELIC_IDS.map((id) => {
        const relic = getRelicById(id);
        if (!relic) return '';
        const owned = isRelicUnlocked(id);
        return `
          <div class="shop-item">
            <strong class="shop-item-title">${relicIconMarkup(id, 'shop')}<span>${relic.name}</span></strong>
            ${owned
              ? '<span class="owned">已拥有</span>'
              : `<button type="button" data-buy-relic="${id}" ${state.progress.currency < COMMUNITY_RELIC_PRICE ? 'disabled' : ''}>${COMMUNITY_RELIC_PRICE} 币</button>`}
            <small>${relic.desc}</small>
          </div>
        `;
      }).join('');
      ui.shopList.querySelectorAll('[data-buy-relic]').forEach((button) => {
        button.addEventListener('click', () => purchaseCommunityRelic(button.dataset.buyRelic));
      });
    } else {
      ui.shopList.innerHTML = COMMUNITY_WEAPON_IDS.map((id) => {
        const weapon = getWeaponById(id);
        if (!weapon) return '';
        const owned = isWeaponUnlocked(id);
        return `
          <div class="shop-item">
            <strong class="shop-item-title">${weaponIconMarkup(id, 'shop')}<span>${weapon.name}</span></strong>
            ${owned
              ? '<span class="owned">已拥有</span>'
              : `<button type="button" data-buy-weapon="${id}" ${state.progress.currency < COMMUNITY_WEAPON_PRICE ? 'disabled' : ''}>${COMMUNITY_WEAPON_PRICE} 币</button>`}
            <small>${getWeaponDetail(weapon)}</small>
          </div>
        `;
      }).join('');
      ui.shopList.querySelectorAll('[data-buy-weapon]').forEach((button) => {
        button.addEventListener('click', () => purchaseCommunityWeapon(button.dataset.buyWeapon));
      });
    }
    hydrateWeaponIcons(ui.shopList);
    hydrateRelicIcons(ui.shopList);

    const ownedLoot = Object.keys(LOOT_ITEMS)
      .filter((id) => counts[id] > 0)
      .sort((a, b) => {
        const rank = (id) => {
          const item = LOOT_ITEMS[id];
          if (item.blueprint) return 0;
          return item.usable ? 1 : 2;
        };
        return rank(a) - rank(b);
      });
    ui.inventoryList.innerHTML = ownedLoot.length === 0
      ? '<div class="record-empty">背包还是空的。击杀敌人有概率获得战利品。</div>'
      : ownedLoot.map((id) => {
          const item = LOOT_ITEMS[id];
          if (item.blueprint) {
            return `
              <div class="shop-item blueprint-item">
                <strong>${item.name} ×${counts[id]}</strong>
                <span class="owned">蓝图 · 不可出售</span>
                <small>${item.desc}</small>
              </div>
            `;
          }
          if (item.usable) {
            const canUse = canUseCommunityItem(id);
            return `
              <div class="shop-item">
                <strong>${item.name} ×${counts[id]}</strong>
                <span class="shop-actions">
                  <button type="button" data-use-item="${id}" ${canUse ? '' : 'disabled'}>使用1</button>
                  <button type="button" data-use-all-item="${id}" ${canUse ? '' : 'disabled'}>全部使用</button>
                </span>
                <small>${item.desc}</small>
              </div>
            `;
          }
          return `
            <div class="shop-item">
              <strong>${item.name} ×${counts[id]}</strong>
              <span class="shop-actions">
                <button type="button" data-sell-loot="${id}">单个出售</button>
                <button type="button" data-sell-all="${id}">全部出售</button>
              </span>
              <small>单价 ${item.value} 社区货币</small>
            </div>
          `;
        }).join('');
    ui.inventoryList.querySelectorAll('[data-use-item]').forEach((button) => {
      button.addEventListener('click', () => useInventoryItem(button.dataset.useItem, false));
    });
    ui.inventoryList.querySelectorAll('[data-use-all-item]').forEach((button) => {
      button.addEventListener('click', () => useInventoryItem(button.dataset.useAllItem, true));
    });
    ui.inventoryList.querySelectorAll('[data-sell-loot]').forEach((button) => {
      button.addEventListener('click', () => sellLoot(button.dataset.sellLoot, false));
    });
    ui.inventoryList.querySelectorAll('[data-sell-all]').forEach((button) => {
      button.addEventListener('click', () => sellLoot(button.dataset.sellAll, true));
    });
  }

  function showInventory() {
    if (ui.shopHint) ui.shopHint.textContent = '';
    renderInventory();
    setHidden(ui.crafting, true);
    setHidden(ui.inventory, false);
    syncTutorialTip();
  }

  function hideInventory() {
    setHidden(ui.inventory, true);
    setHidden(ui.crafting, true);
    const step = getCurrentTutorialStep();
    if (step === 'inventory') {
      completeTutorialStep('inventory');
      return;
    }
    syncTutorialTip();
  }

  function showCrafting() {
    if (ui.craftingHint) ui.craftingHint.textContent = '';
    renderCrafting();
    setHidden(ui.inventory, true);
    setHidden(ui.crafting, false);
    if (getCurrentTutorialStep() === 'inventory') {
      completeTutorialStep('inventory');
    } else {
      syncTutorialTip();
    }
  }

  function hideCrafting() {
    setHidden(ui.crafting, true);
    renderInventory();
    setHidden(ui.inventory, false);
    if (getCurrentTutorialStep() === 'crafting') {
      completeTutorialStep('crafting');
    } else {
      syncTutorialTip();
    }
  }

  function purchaseCommunityWeapon(id) {
    if (!COMMUNITY_WEAPON_IDS.includes(id) || isWeaponUnlocked(id)) return;
    if (state.progress.currency < COMMUNITY_WEAPON_PRICE) return;
    state.progress.currency -= COMMUNITY_WEAPON_PRICE;
    state.progress.unlockedWeapons[id] = true;
    saveActiveSlot();
    renderInventory();
    renderWeaponSelect();
  }

  function purchaseCommunityRelic(id) {
    if (!COMMUNITY_RELIC_IDS.includes(id) || isRelicUnlocked(id)) return;
    if (state.progress.currency < COMMUNITY_RELIC_PRICE) return;
    state.progress.currency -= COMMUNITY_RELIC_PRICE;
    if (!state.progress.unlockedRelics.includes(id)) {
      state.progress.unlockedRelics.push(id);
    }
    saveActiveSlot();
    renderInventory();
    renderMenuRelics();
    if (ui.shopHint) ui.shopHint.textContent = '已解锁该圣物；请在主菜单“圣物”区携带。';
  }

  function purchaseCommunityItem(id) {
    if (!COMMUNITY_ITEM_IDS.includes(id)) return;
    const item = LOOT_ITEMS[id];
    if (!item || !Number.isFinite(item.price)) return;
    if (item.blueprint) {
      const targetUnlocked = item.craftType === 'weapon'
        ? isWeaponUnlocked(item.targetId)
        : isRelicUnlocked(item.targetId);
      if (targetUnlocked || getInventoryItemCount(id) > 0) return;
      if (state.progress.currency < item.price) return;
      state.progress.currency -= item.price;
      state.progress.inventory.push(id);
      saveActiveSlot();
      renderInventory();
      if (ui.shopHint) ui.shopHint.textContent = `已购买 ${item.name} ×1；请到制造台制造。`;
      return;
    }
    if (!item.usable) return;
    if (state.progress.currency < item.price) return;
    state.progress.currency -= item.price;
    state.progress.inventory.push(id);
    saveActiveSlot();
    renderInventory();
    if (ui.shopHint) ui.shopHint.textContent = `已获得 ${item.name} ×1`;
  }

  function useInventoryItem(id, all = false) {
    const item = LOOT_ITEMS[id];
    if (!item || !item.usable) return;
    let available = state.progress.inventory.filter((entry) => entry === id).length;
    if (available <= 0) return;

    if (item.effect === 'randomLoot') {
      const lootPool = Object.keys(LOOT_ITEMS).filter((lootId) => {
        const loot = LOOT_ITEMS[lootId];
        return !loot.blueprint && !loot.usable;
      });
      if (lootPool.length === 0) return;
      let used = 0;
      const gained = {};
      while (available > 0) {
        const index = state.progress.inventory.lastIndexOf(id);
        if (index < 0) break;
        state.progress.inventory.splice(index, 1);
        const lootId = lootPool[Math.floor(gameRandom() * lootPool.length)];
        state.progress.inventory.push(lootId);
        gained[lootId] = (gained[lootId] || 0) + 1;
        used += 1;
        available -= 1;
        if (!all) break;
      }
      if (used <= 0) return;
      saveActiveSlot();
      renderInventory();
      if (ui.shopHint) {
        const lootText = Object.entries(gained)
          .map(([lootId, count]) => `${LOOT_ITEMS[lootId].name}×${count}`)
          .join('、');
        ui.shopHint.textContent = `使用 ${used} 个${item.name}：获得 ${lootText}。`;
      }
      return;
    }

    if (item.effect === 'experience') {
      let used = 0;
      while (available > 0 && state.progress.level < MAX_PLAYER_LEVEL) {
        const beforeLevel = state.progress.level;
        const beforeExp = state.progress.exp;
        addPlayerExperience(100);
        const changed = state.progress.level !== beforeLevel || state.progress.exp !== beforeExp;
        if (!changed) break;
        const index = state.progress.inventory.lastIndexOf(id);
        if (index < 0) break;
        state.progress.inventory.splice(index, 1);
        used += 1;
        available -= 1;
        if (!all) break;
      }
      if (used <= 0) {
        if (ui.shopHint) ui.shopHint.textContent = '人物等级已达到上限。';
        return;
      }
      saveActiveSlot();
      renderInventory();
      renderMenuLoadout();
      if (ui.shopHint) {
        ui.shopHint.textContent = `使用 ${used} 个${item.name}：获得 ${formatNumber(used * 100)} 人物经验，当前人物 Lv.${state.progress.level}。`;
      }
      return;
    }

    const unlocked = WEAPONS.filter((weapon) => isWeaponUnlocked(weapon.id));
    let used = 0;
    let totalGained = 0;
    while (available > 0) {
      let gained = 0;
      for (const weapon of unlocked) {
        const current = getWeaponProficiency(weapon.id);
        const next = Math.min(PROFICIENCY_MAX, current + 50);
        if (next <= current) continue;
        state.progress.weaponProficiency[weapon.id] = next;
        gained += next - current;
      }
      if (gained <= 0) break;
      const index = state.progress.inventory.lastIndexOf(id);
      if (index < 0) break;
      state.progress.inventory.splice(index, 1);
      used += 1;
      totalGained += gained;
      available -= 1;
      if (!all) break;
    }
    if (used <= 0) {
      if (ui.shopHint) ui.shopHint.textContent = '所有已解锁武器的熟练度都已达到上限。';
      return;
    }
    saveActiveSlot();
    renderInventory();
    renderMenuLoadout();
    if (ui.shopHint) {
      ui.shopHint.textContent = `使用 ${used} 个${item.name}：已解锁武器合计获得 ${formatNumber(totalGained)} 熟练度（上限 1200）。`;
    }
  }

  function sellLoot(id, all = false) {
    const item = LOOT_ITEMS[id];
    if (!item || item.usable || item.blueprint) return;
    let sold = 0;
    for (let i = state.progress.inventory.length - 1; i >= 0; i -= 1) {
      if (state.progress.inventory[i] !== id) continue;
      state.progress.inventory.splice(i, 1);
      sold += 1;
      if (!all) break;
    }
    if (sold === 0) return;
    state.progress.currency += item.value * sold;
    saveActiveSlot();
    renderInventory();
  }

  function getRelicCodexSource(relic) {
    return RELIC_SOURCES[relic.id] || '获取方式未知';
  }

  function getEnemyLevelLabels(typeId) {
    const labels = [];
    for (const levelId of LEVEL_ORDER) {
      const level = LEVELS[levelId];
      if (level.normals.some((entry) => entry.id === typeId)) {
        labels.push(level.name);
      } else if (level.elites.some((entry) => entry.id === typeId)) {
        labels.push(`${level.name}（精英）`);
      } else if (level.boss.id === typeId) {
        labels.push(`${level.name}（BOSS）`);
      }
    }
    return labels;
  }

  function getLootSourceText(id) {
    const item = LOOT_ITEMS[id];
    if (!item) return '获取方式未知';
    if (id === 'ruinSilver') return '遗迹共鸣完成（1 个）或开启振荡保险箱（10 个）';
    if (id === 'glitchLoot') return '使用打包饭菜随机获得';
    if (item.blueprint) return `社区商店 → 社区道具（${item.price} 社区货币，限购 1 张）`;
    if (item.usable) return `社区商店 → 社区道具（${item.price} 社区货币，可重复购买）`;
    const drops = new Map();
    for (const [typeId, entries] of Object.entries(ENEMY_LOOT)) {
      const entry = entries.find((candidate) => candidate.id === id);
      if (!entry) continue;
      const levels = getEnemyLevelLabels(typeId);
      const where = levels.length > 0
        ? levels.join(' / ')
        : (typeId === 'activationFactor' ? '深渊裂隙事件' : '特殊事件');
      const name = ENEMY_TYPES[typeId] ? ENEMY_TYPES[typeId].name : typeId;
      const chance = Math.round(entry.chance * 100);
      const key = `${where}|${chance}`;
      if (!drops.has(key)) drops.set(key, []);
      drops.get(key).push(name);
    }
    if (drops.size === 0) return '暂未开放';
    const parts = [];
    for (const [key, names] of drops) {
      const [where, chance] = key.split('|');
      parts.push(`${where} · ${names.join('、')}（${chance}%）`);
    }
    return parts.join('；');
  }

  function getLootCraftText(id) {
    const uses = [];
    for (const recipe of CRAFTING_RECIPES) {
      const target = recipe.type === 'weapon'
        ? getWeaponById(recipe.targetId)
        : getRelicById(recipe.targetId);
      const name = target ? target.name : recipe.targetId;
      const typeLabel = recipe.type === 'weapon' ? '武器' : '圣物';
      if (recipe.blueprintId === id) {
        uses.push(`${name}（${typeLabel}）`);
        continue;
      }
      const material = recipe.materials.find((entry) => entry.id === id);
      if (material) uses.push(`${name} ×${material.count}（${typeLabel}）`);
    }
    return uses.length > 0 ? uses.join('、') : '无';
  }

  function codexLootCard(id) {
    const item = LOOT_ITEMS[id];
    if (!item) return '';
    const sellable = !item.blueprint && !item.usable;
    const sellText = sellable ? `${item.value} 社区货币 / 个` : '不可出售';
    return `
      <div class="codex-card codex-loot-card">
        <div class="codex-card-head">
          <strong>${item.name}</strong>
          <span class="codex-id">${id}</span>
        </div>
        <div class="codex-meta"><b>获得：</b>${getLootSourceText(id)}</div>
        <div class="codex-meta"><b>出售：</b>${sellText}</div>
        <div class="codex-meta"><b>制造：</b>${getLootCraftText(id)}</div>
        ${item.usable && item.desc ? `<p class="codex-detail">${item.desc}</p>` : ''}
      </div>
    `;
  }

  function renderCodexLoot() {
    const ids = Object.keys(LOOT_ITEMS);
    const materials = ids.filter((id) => !LOOT_ITEMS[id].blueprint && !LOOT_ITEMS[id].usable);
    const consumables = ids.filter((id) => LOOT_ITEMS[id].usable);
    const blueprints = ids.filter((id) => LOOT_ITEMS[id].blueprint);
    const section = (title, note, groupIds) => `
      <section class="codex-loot-section">
        <h3>${title}（${groupIds.length}）</h3>
        <p class="codex-loot-note">${note}</p>
        <div class="codex-grid">${groupIds.map(codexLootCard).join('')}</div>
      </section>
    `;
    return `
      <p class="codex-meta">敌方掉率为普通难度基础值；困难 ×1.5、极难 ×2。所有材料均可在背包中按个出售。</p>
      ${section('合成材料', '击杀对应敌人获得，用于制造台配方。', materials)}
      ${section('商店道具', '社区商店购买，不可出售。', consumables)}
      ${section('制造蓝图', '社区商店购买，每种限购 1 张，不可出售。', blueprints)}
    `;
  }

  function codexText(text) {
    return String(text || '')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
//图鉴设置
  function codexWeaponCard(weapon) {
    const meta = WEAPON_CODEX[weapon.id];
    if (!meta) return '';
    const text = WEAPON_CODEX_TEXT[weapon.id] || { passive: '', auto: '', active: '', levels: ['', '', ''] };
    const brief = codexText(meta.detail || getWeaponDetail(weapon));
    const tags = [meta.category, ...meta.tags].map((tag) => `<span class="codex-tag">${tag}</span>`).join('');
    const active = weapon.noActive || weapon.activeUnlockLevel >= 99
      ? '无主动'
      : `主动技能解锁：${weapon.activeUnlockLevel} 级`;
    let activeText = codexText(text.active);
    const unlockMatch = activeText.match(/^熟练([123])级?解锁[。.]?$/);
    if (unlockMatch) {
      activeText = `熟练${unlockMatch[1]}级解锁，具体效果见熟练${unlockMatch[1]}级。`;
    }
    const showActive = activeText && !/^无[。.]?$/.test(activeText);
    const levels = [1, 2, 3].map((level) => {
      const value = codexText(text.levels[level - 1]);
      return value ? `<div class="codex-detail"><b>熟练${level}级：</b>${value}</div>` : '';
    }).join('');
    const expanded = expandedCodexWeapons.has(weapon.id);
    const clearClass = getWeaponClearClass(weapon.id);
    const clearTier = getWeaponClearTier(weapon.id);
    return `
      <article class="codex-card codex-weapon-card${expanded ? ' is-expanded' : ''}${clearClass ? ` ${clearClass}` : ''}" data-codex-weapon="${weapon.id}"${clearTier ? ` data-clear-tier="${clearTier}"` : ''}>
        <button class="codex-toggle" type="button" aria-expanded="${expanded}">
          <span class="codex-card-head"><span class="codex-weapon-title">${weaponIconMarkup(weapon.id, 'codex')}<strong>${weapon.name}</strong></span><span class="codex-id">${weapon.id}</span></span>
          <span class="codex-toggle-icon" aria-hidden="true">${expanded ? '▾' : '▸'}</span>
        </button>
        <div class="codex-tags">${tags}</div>
        <div class="codex-weapon-details">
          <div class="codex-meta"><b>可造成伤害类型：</b>${meta.damage.join(' / ')}</div>
          <p class="codex-brief"><b>粗略描述：</b>${brief}</p>
          <div class="codex-detail"><b>被动效果：</b>${codexText(text.passive) || '无。'}</div>
          <div class="codex-detail"><b>自动攻击：</b>${codexText(text.auto) || '无。'}</div>
          ${showActive ? `<div class="codex-detail"><b>主动释放：</b>${activeText}</div>` : ''}
          ${levels}
        </div>
      </article>
    `;
  }

  function codexRelicCard(relic) {
    const regen = relic.regen ? ` · 自然恢复 +${relic.regen}/s` : '';
    const status = isRelicUnlocked(relic.id) ? '已解锁' : '未解锁';
    return `
      <article class="codex-card">
        <div class="codex-card-head"><span class="codex-weapon-title">${relicIconMarkup(relic.id, 'codex')}<strong>${relic.name}</strong></span><span class="codex-id">${relic.id} · ${status}</span></div>
        <div class="codex-meta"><b>获取方式：</b>${getRelicCodexSource(relic)}</div>
        <div class="codex-meta"><b>额外生命值：</b>+${relic.hp || 0} HP${regen}</div>
        <p class="codex-detail"><b>特殊机制：</b>${relic.desc}</p>
      </article>
    `;
  }

  function codexStatValue(value) {
    return Array.isArray(value) ? `${value[0]}–${value[1]}` : String(value);
  }

  function codexEnemyCard(typeId) {
    const type = ENEMY_TYPES[typeId];
    if (!type) return '';
    const normal = type.stats.normal;
    const hard = type.stats.hard;
    const extreme = type.stats.extreme;
    const role = type.isBoss ? 'BOSS' : type.isElite ? '精英' : '普通';
    return `
      <article class="codex-card codex-enemy-card">
        <canvas class="codex-enemy-preview" data-enemy-preview="${typeId}" width="76" height="76"></canvas>
        <div>
          <div class="codex-card-head"><strong>${type.name}</strong><span class="codex-id">${typeId}</span></div>
          <div class="codex-tags"><span class="codex-tag">${role}</span></div>
          <div class="codex-meta">生命 / 速度 / 接触（普通 · 困难 · 极难）</div>
          <div class="codex-enemy-stats">
            <span>生命<b>${codexStatValue(normal.hp)} / ${codexStatValue(hard.hp)} / ${codexStatValue(extreme.hp)}</b></span>
            <span>速度<b>${codexStatValue(normal.speed)} / ${codexStatValue(hard.speed)} / ${codexStatValue(extreme.speed)}</b></span>
            <span>接触<b>${codexStatValue(normal.damage)} / ${codexStatValue(hard.damage)} / ${codexStatValue(extreme.damage)}</b></span>
          </div>
          <p class="codex-detail"><b>机制：</b>${ENEMY_CODEX_NOTES[typeId] || '暂无说明。'}</p>
        </div>
      </article>
    `;
  }

  function drawCodexEnemyPreview(canvas, typeId) {
    const type = ENEMY_TYPES[typeId];
    if (!type) return;
    const size = 76;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dummy = {
      id: 1,
      type: typeId,
      name: type.name,
      color: type.color,
      r: type.radius,
      x: 0,
      y: 0,
      hp: 1,
      maxHp: 1,
      isElite: Boolean(type.isElite),
      isBoss: Boolean(type.isBoss),
      hitFlash: 0,
      durianScentStacks: 0,
      thrown: false,
      crossbowAdvancing: true,
      shifterElement: 'physical',
      orbAngle: 0,
      orbSpeed: 0,
      wormHeadId: null,
      roseCharging: false,
      gatekeeperCastTimer: 0,
      fungusDowned: false,
      reviving: false
    };
    const previousEnemies = state.enemies;
    state.enemies = [dummy];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.scale(44, 44);
    try {
      drawEnemies(ctx);
    } catch {
      ctx.fillStyle = type.color;
      ctx.beginPath();
      ctx.arc(0, 0, type.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    state.enemies = previousEnemies;
  }

  function renderCodex() {
    document.querySelectorAll('.codex-tab').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.codexTab === codexTab);
    });
    if (codexTab === 'weapons') {
      ui.codexContent.innerHTML = `<div class="codex-grid">${WEAPONS.map(codexWeaponCard).join('')}</div>`;
      hydrateWeaponIcons(ui.codexContent);
      ui.codexContent.querySelectorAll('.codex-weapon-card').forEach((card) => {
        const toggle = card.querySelector('.codex-toggle');
        if (!toggle) return;
        toggle.addEventListener('click', (event) => {
          event.preventDefault();
          const id = card.dataset.codexWeapon;
          const willExpand = !expandedCodexWeapons.has(id);
          if (willExpand) expandedCodexWeapons.add(id);
          else expandedCodexWeapons.delete(id);
          card.classList.toggle('is-expanded', willExpand);
          toggle.setAttribute('aria-expanded', String(willExpand));
          const icon = toggle.querySelector('.codex-toggle-icon');
          if (icon) icon.textContent = willExpand ? '▾' : '▸';
        });
      });
    } else if (codexTab === 'relics') {
      ui.codexContent.innerHTML = `<p class="codex-meta">圣物掉率在困难/极难难度分别 ×1.5/×2；已解锁圣物不会再次掉落，获得时只解锁、不装备。</p><div class="codex-grid">${RELICS.map(codexRelicCard).join('')}</div>`;
      hydrateRelicIcons(ui.codexContent);
    } else if (codexTab === 'loot') {
      ui.codexContent.innerHTML = renderCodexLoot();
    } else {
      ui.codexContent.innerHTML = `<div class="codex-grid">${ENEMY_CODEX_ORDER.map(codexEnemyCard).join('')}</div>`;
      ui.codexContent.querySelectorAll('[data-enemy-preview]').forEach((canvas) => {
        drawCodexEnemyPreview(canvas, canvas.dataset.enemyPreview);
      });
    }
    ui.codexContent.scrollTop = 0;
  }

  function showCodex(tab = 'weapons') {
    codexTab = tab;
    expandedCodexWeapons.clear();
    codexReturnToPause = state.mode === 'paused';
    renderCodex();
    if (codexReturnToPause) setHidden(ui.pause, true);
    setHidden(ui.codex, false);
    syncTutorialTip();
  }

  function hideCodex() {
    setHidden(ui.codex, true);
    const returnToPause = codexReturnToPause && state.mode === 'paused';
    const wasTutorialCodex = getCurrentTutorialStep() === 'codex';
    codexReturnToPause = false;
    if (returnToPause) {
      setHidden(ui.pause, false);
      return;
    }
    if (wasTutorialCodex) completeTutorialStep('codex');
    syncTutorialTip();
  }

  function isWeaponUnlocked(id) {
    return state.progress.unlockedWeapons[id] !== false;
  }

  function getUnlockedWeaponCount() {
    return WEAPONS.reduce((count, weapon) => count + (isWeaponUnlocked(weapon.id) ? 1 : 0), 0);
  }

  function getWeaponClearTier(weaponId) {
    const tiers = state.progress && state.progress.weaponClearTiers;
    const tier = tiers && tiers[weaponId];
    return WEAPON_CLEAR_TIERS[tier] ? tier : null;
  }

  function getWeaponClearRank(tier) {
    return WEAPON_CLEAR_TIERS[tier] ? WEAPON_CLEAR_TIERS[tier].rank : 0;
  }

  function getWeaponClearClass(weaponId) {
    const tier = getWeaponClearTier(weaponId);
    return tier ? WEAPON_CLEAR_TIERS[tier].className : '';
  }

  function getSelectableWeapons() {
    return WEAPONS.filter((weapon) => isWeaponUnlocked(weapon.id));
  }

  function getSelectedWeapons() {
    const selected = state.loadout
      .map((id) => getWeaponById(id))
      .filter((weapon) => weapon && isWeaponUnlocked(weapon.id));
    if (selected.length === 3) return selected;
    const fallback = DEFAULT_WEAPON_IDS
      .map((id) => getWeaponById(id))
      .filter((weapon) => weapon && isWeaponUnlocked(weapon.id));
    if (fallback.length === 3) return fallback;
    return WEAPONS.filter((weapon) => isWeaponUnlocked(weapon.id)).slice(0, 3);
  }

  function getPlayerLevelRequirement(level) {
    return PLAYER_LEVEL_EXP_BASE + PLAYER_LEVEL_EXP_STEP * Math.max(1, level);
  }

  function getWeaponProficiency(id) {
    const value = Number(state.progress.weaponProficiency && state.progress.weaponProficiency[id]);
    return clamp(Number.isFinite(value) ? value : 0, 0, PROFICIENCY_MAX);
  }

  function getWeaponProficiencyTier(id) {
    const proficiency = getWeaponProficiency(id);
    if (proficiency >= PROFICIENCY_LEVEL_THRESHOLDS[2]) return 3;
    if (proficiency >= PROFICIENCY_LEVEL_THRESHOLDS[1]) return 2;
    if (proficiency >= PROFICIENCY_LEVEL_THRESHOLDS[0]) return 1;
    return 0;
  }

  function getWeaponMaxLevel(id) {
    return getWeaponProficiencyTier(id);
  }

  function getWeaponLevel(id) {
    const value = Number(state.weaponLevels[id]);
    const chosen = Number.isFinite(value) ? clamp(Math.floor(value), 0, 3) : 0;
    return Math.min(chosen, getWeaponMaxLevel(id));
  }

  function showRunNotice(text, color = '#ffe66d', duration = 3, immediate = false) {
    if (state.noticeTimer > 0 && !immediate) {
      state.noticeQueue.push({ text, color, duration });
      return;
    }
    if (immediate && state.noticeTimer > 0) {
      state.noticeQueue.unshift({
        text: state.noticeText,
        color: state.noticeColor,
        duration: Math.max(0.8, state.noticeTimer)
      });
    }
    state.noticeText = text;
    state.noticeColor = color;
    state.noticeTimer = duration;
  }

  function getExperienceDecayMultiplier(time) {
    if (time < 180) return 1;
    const step = Math.floor((time - 180) / 60) + 1;
    return Math.max(0.2, 1 - step * 0.1);
  }

  function getEnemyKillExperience(enemy) {
    if (!enemy || enemy.noKillExp) return 0;
    if (enemy.isBoss) return 40;
    if (enemy.isElite) return 10;
    return getExperienceDecayMultiplier(state.time);
  }

  function addPlayerExperience(amount) {
    if (menuDemo) return 0;
    if (!Number.isFinite(amount) || amount <= 0 || !state.progress) return 0;
    let gainedLevels = 0;
    state.progress.exp += amount;
    while (
      state.progress.level < MAX_PLAYER_LEVEL &&
      state.progress.exp >= getPlayerLevelRequirement(state.progress.level)
    ) {
      state.progress.exp -= getPlayerLevelRequirement(state.progress.level);
      state.progress.level += 1;
      const tokenTier = unlockTierForLevel(state.progress.level);
      state.progress.unlockTokens[tokenTier] += 1;
      state.progress.pendingWeaponUnlocks += 1;
      gainedLevels += 1;
    }
    if (state.progress.level >= MAX_PLAYER_LEVEL) {
      state.progress.exp = 0;
    }
    if (gainedLevels > 0) {
      showRunNotice(
        `升级！人物 Lv.${state.progress.level} · 在主菜单选择新武器`,
        '#ffe66d',
        3.5
      );
      if (state.player && state.player.hasBulletScreen) {
        addDanmaku(pickDanmakuLine('levelUp'), { category: 'levelUp' });
      }
    }
    return gainedLevels;
  }

  function grantExperienceScrollShield(overflow) {
    const player = state.player;
    if (!player || overflow <= 0) return;
    const scroll = player.weapons.find((weapon) => weapon.id === 'experienceScroll' && weapon.level >= 3);
    if (!scroll) return;
    const cap = player.maxHp * 0.25;
    const current = Math.max(0, Number(player.experienceShield) || 0);
    player.experienceShield = Math.min(cap, current + overflow * 0.1);
  }

  function addWeaponProficiency(weapon, amount) {
    if (menuDemo) return 0;
    if (!weapon || !state.progress || !Number.isFinite(amount) || amount <= 0) return 0;
    let gain = amount;
    const player = state.player;
    if (player && player.experienceGrowth && weapon.id !== 'experienceScroll') {
      gain *= 2;
    }
    const current = getWeaponProficiency(weapon.id);
    const applied = Math.min(Math.max(0, PROFICIENCY_MAX - current), gain);
    state.progress.weaponProficiency[weapon.id] = clamp(current + applied, 0, PROFICIENCY_MAX);
    const overflow = gain - applied;
    if (overflow > 0) {
      grantExperienceScrollShield(overflow);
    }
    return applied;
  }

  function gainAllWeaponProficiency(amount) {
    const player = state.player;
    if (!player || !Number.isFinite(amount) || amount <= 0) return;
    for (const weapon of player.weapons) {
      addWeaponProficiency(weapon, amount);
    }
  }

  function getPlayerWeapon(id) {
    if (!state.player) return null;
    return state.player.weapons.find((weapon) => weapon.id === id) || null;
  }

  function hasPlayerWeapon(id) {
    return Boolean(getPlayerWeapon(id));
  }

  function hasEngineeringGuideBuildBonus() {
    const player = state.player;
    if (!player || !player.hasEngineeringGuide) return false;
    return ['launcherBox', 'lightningRod', 'energyTowerBox'].every((id) => (
      player.weapons.some((weapon) => weapon.id === id)
    ));
  }

  function getEngineeringBuildTime(baseTime) {
    return hasEngineeringGuideBuildBonus() ? baseTime * 0.75 : baseTime;
  }

  function getEngineeringBuildCapBonus() {
    return hasEngineeringGuideBuildBonus() ? 1 : 0;
  }

  function getRelicById(id) {
    return RELICS.find((relic) => relic.id === id) || null;
  }

  function isRelicUnlocked(id) {
    return Array.isArray(state.progress.unlockedRelics) && state.progress.unlockedRelics.includes(id);
  }

  function getUnlockedRelics() {
    return RELICS.filter((relic) => isRelicUnlocked(relic.id));
  }

  function relicIdsHaveConflict(ids) {
    return ids.includes('iceCrystal') && ids.includes('inkBall');
  }

  function filterConflictingRelics(ids) {
    return relicIdsHaveConflict(ids) ? ids.filter((id) => id !== 'inkBall') : ids.slice();
  }

  function unlockRelic(id) {
    if (menuDemo) return false;
    const relic = getRelicById(id);
    if (!relic || isRelicUnlocked(id)) return false;
    state.progress.unlockedRelics.push(id);
    if (!state.runRelicUnlocks.includes(id)) state.runRelicUnlocks.push(id);
    showRunNotice(`解锁圣物：${relic.name}`, '#c9a7ff', 4, true);
    if (state.player) {
      addDamageNumber(state.player.x, state.player.y - 1.1, `圣物 ${relic.name}`, '#c9a7ff');
    }
    return true;
  }

  function getSelectedRelics() {
    const selected = filterConflictingRelics(
      state.relicIds.filter((id) => isRelicUnlocked(id))
    )
      .map((id) => getRelicById(id))
      .filter(Boolean)
      .slice(0, 3);
    return selected;
  }

  function renderMenuRelics() {
    const selected = getSelectedRelics();
    ui.menuRelics.innerHTML = selected.length > 0
      ? selected.map((relic) => (
          `<li><div class="loadout-weapon-head">${relicIconMarkup(relic.id, 'menu')}<strong>${relic.name}</strong></div><span>${relic.desc}</span></li>`
        )).join('')
      : '<li class="loadout-empty">未携带圣物</li>';
    hydrateRelicIcons(ui.menuRelics);
    ui.relicSelectBtn.textContent = `选择圣物（${selected.length} 件）`;
    renderRelicBar();
  }

  function renderRelicBar() {
    const selected = getSelectedRelics();
    ui.relicBar.innerHTML = selected.map((relic) => {
      const icon = window.RelicIcons ? window.RelicIcons.dataUrl(relic.id) : '';
      const style = icon ? ` style="--relic-icon:url('${icon}')"` : '';
      return `<span class="relic-chip" data-relic-id="${relic.id}"${style}>${relic.name}</span>`;
    }).join('');
    layoutTouchRelicBar();
  }

  function openRelicSelect() {
    if (state.mode !== 'menu') return;
    syncTutorialTip();
    relicDraft = filterConflictingRelics(
      state.relicIds.filter((id) => isRelicUnlocked(id))
    ).slice(0, 3);
    renderRelicSelect();
    setHidden(ui.relicSelect, false);
    syncTutorialTip();
  }

  function closeRelicSelect() {
    setHidden(ui.relicSelect, true);
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    if (getCurrentTutorialStep() === 'relic') {
      completeTutorialStep('relic');
    } else {
      syncTutorialTip();
    }
  }

  function renderRelicSelect() {
    const unlockedRelics = getUnlockedRelics();
    const unlockedIdsList = unlockedRelics.map((relic) => relic.id);
    const unlockedIds = new Set(unlockedIdsList);
    ui.relicSelectGrid.innerHTML = RELICS.map((relic) => {
      const unlocked = unlockedIds.has(relic.id);
      const selected = unlocked && relicDraft.includes(relic.id);
      const source = RELIC_SOURCES[relic.id] || '获取方式未知';
      return `
        <div class="weapon-choice relic-choice${selected ? ' is-selected' : ''}${unlocked ? '' : ' is-locked'}" data-relic-id="${relic.id}" role="button" tabindex="0">
          <span class="weapon-choice-tag">${unlocked ? (selected ? '已选' : '未选') : '未解锁'}</span>
          <span class="weapon-choice-name">${relicIconMarkup(relic.id, 'option')}<span>${relic.name}</span></span>
          <span class="weapon-choice-desc">${unlocked ? relic.desc : `获取方式：${source}`}</span>
        </div>
      `;
    }).join('');
    hydrateRelicIcons(ui.relicSelectGrid);

    ui.relicSelectGrid.querySelectorAll('.relic-choice').forEach((card) => {
      if (!unlockedIds.has(card.dataset.relicId)) return;
      card.addEventListener('click', () => toggleRelicDraft(card.dataset.relicId));
      card.addEventListener('keydown', (event) => {
        if (event.code === 'Enter' || event.code === 'Space') {
          event.preventDefault();
          toggleRelicDraft(card.dataset.relicId);
        }
      });
    });

    ui.relicSelectCount.textContent = `已选 ${relicDraft.length} / 3`;
    ui.relicSelectCount.className = 'subtitle compact';
    ui.relicSelectConfirm.disabled = false;
    ui.relicSelectHint.textContent = unlockedIdsList.length === 0
      ? '当前没有已解锁圣物；可以直接开始游戏，未解锁圣物可通过击杀指定敌人或首次通关获得。'
      : '最多选择 3 件，也可以不选圣物直接开始；冰晶体与墨鱼丸不能同时装备；未解锁圣物可查看获取方式。';
    ui.relicSelectHint.className = 'weapon-select-hint';
  }

  function toggleRelicDraft(id) {
    const relic = getRelicById(id);
    if (!relic || !isRelicUnlocked(id)) return;
    if (relicDraft.includes(id)) {
      relicDraft = relicDraft.filter((item) => item !== id);
    } else if (relicDraft.length >= 3) {
      ui.relicSelectHint.textContent = '最多携带 3 件圣物，先取消一件。';
      ui.relicSelectHint.className = 'weapon-select-hint warn';
      return;
    } else if (
      (id === 'iceCrystal' && relicDraft.includes('inkBall')) ||
      (id === 'inkBall' && relicDraft.includes('iceCrystal'))
    ) {
      ui.relicSelectHint.textContent = '冰晶体与墨鱼丸不能同时装备。';
      ui.relicSelectHint.className = 'weapon-select-hint warn';
      return;
    } else {
      relicDraft.push(id);
    }
    renderRelicSelect();
  }

  function confirmRelicSelect() {
    state.relicIds = filterConflictingRelics(relicDraft).slice(0, 3);
    saveActiveSlot();
    renderMenuRelics();
    closeRelicSelect();
  }

  function renderMenuLoadout() {
    const selected = getSelectedWeapons();
    ui.menuWeapons.innerHTML = selected.length > 0
      ? selected.map((weapon) => {
          const clearClass = getWeaponClearClass(weapon.id);
          return `<li${clearClass ? ` class="${clearClass}"` : ''}><div class="loadout-weapon-head">${weaponIconMarkup(weapon.id, 'menu')}<strong>${weapon.name}<em>Lv${getWeaponLevel(weapon.id)} · 熟练 ${formatNumber(getWeaponProficiency(weapon.id))}</em></strong></div><span>${getWeaponDetail(weapon)}</span></li>`;
        }).join('')
      : '<li class="loadout-empty">尚未选择开局武器</li>';
    hydrateWeaponIcons(ui.menuWeapons);
    ui.weaponSelectBtn.textContent = state.progress.starterSelected
      ? `选择 3 件（${state.loadout.length}/3）`
      : '请先选择初始武器';
    ui.weaponSelectBtn.disabled = !state.progress.starterSelected;
    refreshMenuProgress();
  }

  function getWeaponCategory(id) {
    return (WEAPON_CODEX[id] && WEAPON_CODEX[id].category) || '';
  }

  function getWeaponDetail(weapon) {
    const meta = weapon && WEAPON_CODEX[weapon.id];
    return (meta && meta.detail) || '';
  }

  function getNoviceWeapons() {
    return WEAPONS.filter((weapon) => getWeaponCategory(weapon.id) === '新手');
  }

  function createEmptyUnlockTokens() {
    return { novice: 0, advanced: 0, veteran: 0 };
  }

  function unlockTierForLevel(level) {
    if (level <= 5) return 'novice';
    if (level <= 15) return 'advanced';
    return 'veteran';
  }

  function unlockTierForCategory(category) {
    if (category === '新手') return 'novice';
    if (category === '进阶') return 'advanced';
    if (category === '老手') return 'veteran';
    return null;
  }

  function getWeaponUnlockTier(id) {
    return unlockTierForCategory(getWeaponCategory(id));
  }

  function getUnlockTokenCounts() {
    const tokens = state.progress.unlockTokens || createEmptyUnlockTokens();
    return Object.fromEntries(UNLOCK_TIER_KEYS.map((key) => [
      key,
      Math.max(0, Math.floor(Number(tokens[key]) || 0))
    ]));
  }

  function getUnlockTokenSummary() {
    const tokens = getUnlockTokenCounts();
    return UNLOCK_TIER_KEYS
      .filter((key) => tokens[key] > 0)
      .map((key) => `${UNLOCK_TIER_LABELS[key]} ${tokens[key]}`)
      .join(' / ');
  }

  function getUpgradeableWeapons() {
    const tokens = getUnlockTokenCounts();
    return WEAPONS.filter((weapon) => {
      if (COMMUNITY_WEAPON_IDS.includes(weapon.id) || SMELTING_WEAPON_IDS.includes(weapon.id)) return false;
      if (state.progress.unlockedWeapons[weapon.id] !== false) return false;
      const tier = getWeaponUnlockTier(weapon.id);
      return Boolean(tier) && tokens[tier] > 0;
    });
  }

  function openStarterSelect() {
    if (state.mode !== 'menu' || state.progress.starterSelected) return;
    hideMenuHint();
    starterDraft = [];
    renderStarterSelect();
    setHidden(ui.starterSelect, false);
    syncTutorialTip();
  }

  function hideStarterSelect() {
    starterDraft = [];
    setHidden(ui.starterSelect, true);
    syncTutorialTip();
  }

  function renderStarterSelect() {
    const noviceWeapons = getNoviceWeapons();
    ui.starterSelectGrid.innerHTML = noviceWeapons.map((weapon) => {
      const selected = starterDraft.includes(weapon.id);
      return `
        <div class="weapon-choice${selected ? ' is-selected' : ''}" data-starter-weapon="${weapon.id}" role="button" tabindex="0">
          <span class="weapon-choice-tag">${selected ? '已选' : '新手'}</span>
          <span class="weapon-choice-name">${weaponIconMarkup(weapon.id, 'option')}<span>${weapon.name}</span></span>
          <span class="weapon-choice-desc">${getWeaponDetail(weapon)}</span>
        </div>
      `;
    }).join('');
    hydrateWeaponIcons(ui.starterSelectGrid);
    ui.starterSelectGrid.querySelectorAll('.weapon-choice[data-starter-weapon]').forEach((card) => {
      const toggle = () => toggleStarterDraft(card.dataset.starterWeapon);
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (event) => {
        if (event.code === 'Enter' || event.code === 'Space') {
          event.preventDefault();
          toggle();
        }
      });
    });
    ui.starterSelectCount.textContent = `已选 ${starterDraft.length} / 3`;
    ui.starterSelectCount.className = starterDraft.length === 3 ? 'subtitle compact' : 'subtitle compact warn';
    ui.starterSelectConfirm.disabled = starterDraft.length !== 3;
    ui.starterSelectHint.textContent = starterDraft.length === 3
      ? '确认后这 3 件新手武器将成为本存档的开局武器。'
      : '必须正好选择 3 件新手武器，之后升级解锁会按人物等级开放对应品质。';
    ui.starterSelectHint.className = starterDraft.length === 3 ? 'weapon-select-hint' : 'weapon-select-hint warn';
  }

  function toggleStarterDraft(id) {
    const weapon = getWeaponById(id);
    if (!weapon || getWeaponCategory(id) !== '新手') return;
    if (starterDraft.includes(id)) {
      starterDraft = starterDraft.filter((weaponId) => weaponId !== id);
    } else if (starterDraft.length >= 3) {
      ui.starterSelectHint.textContent = '只能选择 3 件开局武器，先取消一件再选。';
      ui.starterSelectHint.className = 'weapon-select-hint warn';
      return;
    } else {
      starterDraft = [...starterDraft, id];
    }
    renderStarterSelect();
  }

  function confirmStarterSelect() {
    if (starterDraft.length !== 3) return;
    if (starterDraft.some((id) => getWeaponCategory(id) !== '新手')) return;
    for (const weapon of WEAPONS) {
      if (COMMUNITY_WEAPON_IDS.includes(weapon.id) || SMELTING_WEAPON_IDS.includes(weapon.id)) continue;
      state.progress.unlockedWeapons[weapon.id] = starterDraft.includes(weapon.id);
    }
    state.loadout = starterDraft.slice();
    state.weaponLevels = Object.fromEntries(starterDraft.map((id) => [id, 0]));
    state.progress.starterSelected = true;
    state.progress.starterWeaponIds = starterDraft.slice();
    hideStarterSelect();
    saveActiveSlot();
    completeTutorialStep('starter');
    renderMenuLoadout();
    refreshMenuProgress();
    refreshStartButton();
  }

  function getUpgradeableWeaponIds() {
    return new Set(getUpgradeableWeapons().map((weapon) => weapon.id));
  }

  function refreshMenuProgress() {
    if (!ui.menuPlayerLevel) return;
    const level = state.progress.level;
    const exp = level >= MAX_PLAYER_LEVEL ? 0 : state.progress.exp;
    const requirement = getPlayerLevelRequirement(level);
    const ratio = level >= MAX_PLAYER_LEVEL
      ? 1
      : clamp(exp / Math.max(1, requirement), 0, 1);
    ui.menuPlayerLevel.textContent = String(level);
    ui.menuExpFill.style.width = `${ratio * 100}%`;
    ui.menuExpText.textContent = level >= MAX_PLAYER_LEVEL
      ? '已满级'
      : `${formatNumber(exp)} / ${requirement} XP`;
    const pending = state.progress.pendingWeaponUnlocks;
    ui.menuUnlockPoints.textContent = pending > 0 ? `升级额度 ${getUnlockTokenSummary()}` : '';
    const hasChoice = pending > 0 && getUpgradeableWeapons().length > 0;
    setHidden(ui.levelUnlockBtn, !hasChoice);
    ui.levelUnlockBtn.textContent = pending > 1 ? `选择新武器（${pending}）` : '选择新武器';
    setHidden(ui.starterSelectBtn, state.progress.starterSelected);
  }

  function openLevelUnlock() {
    if (state.mode !== 'menu') return;
    if (state.progress.pendingWeaponUnlocks <= 0 || getUpgradeableWeapons().length === 0) return;
    unlockDraftId = null;
    renderLevelUnlock();
    setHidden(ui.levelUnlock, false);
    syncTutorialTip();
  }

  function hideLevelUnlock() {
    unlockDraftId = null;
    setHidden(ui.levelUnlock, true);
    syncTutorialTip();
  }

  function renderLevelUnlock() {
    const locked = getUpgradeableWeapons();
    ui.levelUnlockGrid.innerHTML = locked.map((weapon) => {
      const selected = unlockDraftId === weapon.id;
      const category = getWeaponCategory(weapon.id);
      return `
        <div class="weapon-choice${selected ? ' is-selected' : ''}" data-unlock-weapon="${weapon.id}" role="button" tabindex="0">
          <span class="weapon-choice-tag">${selected ? '已选' : category}</span>
          <span class="weapon-choice-name">${weaponIconMarkup(weapon.id, 'option')}<span>${weapon.name}</span></span>
          <span class="weapon-choice-desc">${getWeaponDetail(weapon)}</span>
        </div>
      `;
    }).join('');
    hydrateWeaponIcons(ui.levelUnlockGrid);
    ui.levelUnlockGrid.querySelectorAll('.weapon-choice[data-unlock-weapon]').forEach((card) => {
      const choose = () => {
        unlockDraftId = card.dataset.unlockWeapon;
        renderLevelUnlock();
      };
      card.addEventListener('click', choose);
      card.addEventListener('keydown', (event) => {
        if (event.code === 'Enter' || event.code === 'Space') {
          event.preventDefault();
          choose();
        }
      });
    });
    const pending = state.progress.pendingWeaponUnlocks;
    ui.levelUnlockCount.textContent = `可用升级额度 ${pending} · ${getUnlockTokenSummary()}`;
    ui.levelUnlockConfirm.disabled = !unlockDraftId;
    ui.levelUnlockHint.textContent = locked.length > 0
      ? '只能解锁仍有对应升级额度的武器；新手额度解新手、进阶额度解进阶、老手额度解老手，社区与熔炼武器不进入升级池。'
      : '当前没有可解锁的武器。';
    ui.levelUnlockHint.className = locked.length > 0 ? 'weapon-select-hint' : 'weapon-select-hint warn';
  }

  function confirmLevelUnlock() {
    if (!unlockDraftId || state.progress.pendingWeaponUnlocks <= 0) return;
    if (!getUpgradeableWeaponIds().has(unlockDraftId)) return;
    const tier = getWeaponUnlockTier(unlockDraftId);
    if (!tier || (state.progress.unlockTokens[tier] || 0) <= 0) return;
    const weapon = getWeaponById(unlockDraftId);
    if (!weapon || state.progress.unlockedWeapons[weapon.id] !== false) return;
    state.progress.unlockedWeapons[weapon.id] = true;
    state.progress.unlockTokens[tier] -= 1;
    state.progress.pendingWeaponUnlocks = Math.max(0, state.progress.pendingWeaponUnlocks - 1);
    saveActiveSlot();
    unlockDraftId = null;
    hideLevelUnlock();
    renderMenuLoadout();
    refreshMenuProgress();
  }

  function bindTouchWeaponCard(card, index) {
    if (!TOUCH_DEVICE) return;
    card.classList.add('touch-weapon-card');
    card.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' || state.mode !== 'playing') return;
      const player = state.player;
      const weapon = player && player.weapons[index];
      if (!weapon || !weapon.activeUnlocked) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        card.setPointerCapture(event.pointerId);
      } catch {
        // 某些浏览器不支持在此元素上捕获指针。
      }
      touchWeaponPointers.set(event.pointerId, { card, index });
      card.classList.add('is-pressed');
      activateWeapon(index);
    });

    const releaseCard = (event) => {
      const pressed = touchWeaponPointers.get(event.pointerId);
      if (!pressed || pressed.index !== index) return;
      event.preventDefault();
      touchWeaponPointers.delete(event.pointerId);
      card.classList.remove('is-pressed');
      const player = state.player;
      if (player && player.heldWeaponIndex === index) {
        releaseHeldWeapon(index);
      }
    };

    card.addEventListener('pointerup', releaseCard);
    card.addEventListener('pointercancel', releaseCard);
    card.addEventListener('lostpointercapture', releaseCard);
    card.addEventListener('contextmenu', (event) => event.preventDefault());
  }

  function buildWeaponCards() {
    ui.weaponBar.innerHTML = '';
    ui.weaponCards = getSelectedWeapons().map((weapon, index) => {
      const card = document.createElement('div');
      card.className = 'weapon-card';
      card.dataset.weaponIndex = String(index);
      const clearClass = getWeaponClearClass(weapon.id);
      if (clearClass) card.classList.add(clearClass);
      if ((weapon.activeUnlockLevel || 0) > getWeaponLevel(weapon.id)) {
        card.classList.add('no-active');
      }
      card.innerHTML = `
        <div class="weapon-head">
          <span class="weapon-key">${index + 1}</span>
          <span class="weapon-name">${weapon.name}</span>
          <span class="weapon-level">Lv${getWeaponLevel(weapon.id)}</span>
          <span class="weapon-state">自动</span>
        </div>
        <div class="cd-track"><div class="cd-fill"></div></div>
        <div class="weapon-damage">伤害 0</div>
        <div class="weapon-proficiency">熟练 0/1200</div>
        ${weaponIconMarkup(weapon.id, 'hud')}
      `;
      ui.weaponBar.appendChild(card);
      bindTouchWeaponCard(card, index);
      return {
        root: card,
        fill: card.querySelector('.cd-fill'),
        state: card.querySelector('.weapon-state'),
        damage: card.querySelector('.weapon-damage'),
        proficiency: card.querySelector('.weapon-proficiency'),
        index
      };
    });
    hydrateWeaponIcons(ui.weaponBar);
  }

  function weaponIconMarkup(id, variant) {
    return window.WeaponIcons ? window.WeaponIcons.markup(id, variant) : '';
  }

  function hydrateWeaponIcons(root) {
    if (window.WeaponIcons) window.WeaponIcons.hydrate(root);
  }

  function relicIconMarkup(id, variant) {
    return window.RelicIcons ? window.RelicIcons.markup(id, variant) : '';
  }

  function hydrateRelicIcons(root) {
    if (window.RelicIcons) window.RelicIcons.hydrate(root);
  }

  function shuffleArray(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(gameRandom() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function resetWeaponDraft() {
    weaponDraft = [];
    weaponLevelDraft = {};
    renderWeaponSelect();
    ui.weaponSelectHint.textContent = '已清空当前武器选择，请重新选择 3 件武器。';
    ui.weaponSelectHint.className = 'weapon-select-hint';
  }

  function resetRelicDraft() {
    relicDraft = [];
    renderRelicSelect();
    ui.relicSelectHint.textContent = '已清空当前圣物选择，请重新选择。';
    ui.relicSelectHint.className = 'weapon-select-hint';
  }

  function randomizeWeaponDraft() {
    weaponDraft = shuffleArray(getSelectableWeapons().map((weapon) => weapon.id)).slice(0, 3);
    weaponLevelDraft = {};
    for (const id of weaponDraft) {
      weaponLevelDraft[id] = getWeaponMaxLevel(id);
    }
    renderWeaponSelect();
    ui.weaponSelectHint.textContent = '已随机选择 3 件武器和当前可用的最高熟练等级。';
    ui.weaponSelectHint.className = 'weapon-select-hint';
  }

  function randomizeRelicDraft() {
    const unlockedRelics = getUnlockedRelics();
    const picks = [];
    for (const relic of shuffleArray(unlockedRelics)) {
      if (relic.id === 'iceCrystal' && picks.includes('inkBall')) continue;
      if (relic.id === 'inkBall' && picks.includes('iceCrystal')) continue;
      picks.push(relic.id);
      if (picks.length >= 3) break;
    }
    relicDraft = picks;
    renderRelicSelect();
    ui.relicSelectHint.textContent = '已从已解锁圣物中随机选择。';
    ui.relicSelectHint.className = 'weapon-select-hint';
  }

  function openWeaponSelect() {
    if (state.mode !== 'menu') return;
    if (!state.progress.starterSelected) return;
    const tutorial = getTutorialData();
    if (tutorial) {
      tutorial.weaponSelectClicked = true;
      tutorial.weaponSelectShown = true;
      saveActiveSlot();
    }
    syncTutorialTip();
    weaponDraft = state.loadout.filter((id) => isWeaponUnlocked(id)).slice(0, 3);
    weaponLevelDraft = { ...state.weaponLevels };
    renderWeaponSelect();
    setHidden(ui.weaponSelect, false);
    syncTutorialTip();
  }

  function closeWeaponSelect() {
    setHidden(ui.weaponSelect, true);
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    syncTutorialTip();
    maybeShowTutorialCompleteNotice();
  }

  function getDraftLevel(id) {
    const value = Number(weaponLevelDraft[id]);
    const maxLevel = getWeaponMaxLevel(id);
    const chosen = Number.isFinite(value) ? clamp(Math.floor(value), 0, 3) : maxLevel;
    return Math.min(chosen, maxLevel);
  }

  function renderWeaponSelect() {
    ui.weaponSelectGrid.innerHTML = WEAPONS.map((weapon) => {
      const unlocked = isWeaponUnlocked(weapon.id);
      const selected = weaponDraft.includes(weapon.id);
      const level = getDraftLevel(weapon.id);
      const proficiency = getWeaponProficiency(weapon.id);
      const maxLevel = getWeaponMaxLevel(weapon.id);
      const isCommunity = COMMUNITY_WEAPON_IDS.includes(weapon.id);
      const isSmelting = SMELTING_WEAPON_IDS.includes(weapon.id);
      const lockedText = isCommunity
        ? '社区武器，请在社区商店购买。'
        : isSmelting
          ? '熔炼武器，请在制造台使用蓝图合成。'
          : '尚未解锁：通过人物升级选择解锁。';
      const lockedNote = isCommunity
        ? '商店购买后解锁'
        : isSmelting
          ? '制造台合成后解锁'
          : '升级解锁';
      const levelButtons = [0, 1, 2, 3].map((value) => {
        const locked = value > maxLevel;
        const threshold = value > 0 ? PROFICIENCY_LEVEL_THRESHOLDS[value - 1] : 0;
        const title = locked ? `熟练度达到 ${threshold} 后解锁` : `使用熟练 ${value} 级`;
        return `<button type="button" class="level-pill${value === level ? ' is-active' : ''}${locked ? ' is-locked-level' : ''}" data-weapon-level="${weapon.id}" data-level="${value}"${locked ? ' disabled' : ''} title="${title}">${value}</button>`;
      }).join('');
      const codexDetail = WEAPON_CODEX[weapon.id] && WEAPON_CODEX[weapon.id].detail;
      const description = unlocked ? (codexDetail || getWeaponDetail(weapon)) : lockedText;
      const clearClass = getWeaponClearClass(weapon.id);
      const clearTier = getWeaponClearTier(weapon.id);

      return `
        <div class="weapon-choice${selected ? ' is-selected' : ''}${unlocked ? '' : ' is-locked'}${clearClass ? ` ${clearClass}` : ''}" data-weapon-id="${weapon.id}"${clearTier ? ` data-clear-tier="${clearTier}"` : ''} role="button" tabindex="0">
          <span class="weapon-choice-tag">${unlocked ? (selected ? '已选' : '未选') : '未解锁'}</span>
          <span class="weapon-choice-name">${weaponIconMarkup(weapon.id, 'option')}<span>${weapon.name}</span></span>
          <span class="weapon-choice-desc">${description}</span>
          <span class="weapon-level-row">
            <span>熟练度 ${formatNumber(proficiency)}/1200</span>
            <span class="weapon-levels">${unlocked ? levelButtons : `<span class="weapon-locked-note">${lockedNote}</span>`}</span>
          </span>
        </div>
      `;
    }).join('');
    hydrateWeaponIcons(ui.weaponSelectGrid);

    ui.weaponSelectGrid.querySelectorAll('.weapon-choice').forEach((button) => {
      if (button.classList.contains('is-locked')) return;
      button.addEventListener('click', () => toggleWeaponDraft(button.dataset.weaponId));
      button.addEventListener('keydown', (event) => {
        if (event.code === 'Enter' || event.code === 'Space') {
          event.preventDefault();
          toggleWeaponDraft(button.dataset.weaponId);
        }
      });
    });

    ui.weaponSelectGrid.querySelectorAll('.level-pill').forEach((button) => {
      button.addEventListener('keydown', (event) => event.stopPropagation());
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        setWeaponLevelDraft(button.dataset.weaponLevel, Number(button.dataset.level));
      });
    });

    ui.weaponSelectCount.textContent = `已选 ${weaponDraft.length} / 3`;
    ui.weaponSelectCount.className = weaponDraft.length === 3 ? 'subtitle compact' : 'subtitle compact warn';
    ui.weaponSelectConfirm.disabled = weaponDraft.length !== 3;
    ui.weaponSelectHint.textContent = '点击武器卡选择或取消；熟练度达到 300/700/1200 后才会解锁 1/2/3 级，也可以继续使用低阶。熔炼武器需在制造台合成后才会解锁。';
    ui.weaponSelectHint.className = 'weapon-select-hint';
  }

  function setWeaponLevelDraft(id, level) {
    if (!getWeaponById(id) || !isWeaponUnlocked(id)) return;
    weaponLevelDraft[id] = clamp(Math.floor(level), 0, getWeaponMaxLevel(id));
    renderWeaponSelect();
  }

  function toggleWeaponDraft(id) {
    if (!isWeaponUnlocked(id)) return;
    if (weaponDraft.includes(id)) {
      weaponDraft = weaponDraft.filter((weaponId) => weaponId !== id);
    } else if (weaponDraft.length < 3) {
      weaponDraft = [...weaponDraft, id];
    } else {
      ui.weaponSelectHint.textContent = '已选满 3 件，先取消一件再选。';
      ui.weaponSelectHint.className = 'weapon-select-hint warn';
      return;
    }
    renderWeaponSelect();
  }

  function confirmWeaponSelect() {
    if (weaponDraft.length !== 3 || weaponDraft.some((id) => !isWeaponUnlocked(id))) return;
    state.loadout = weaponDraft.slice();
    state.weaponLevels = Object.fromEntries(weaponDraft.map((id) => [id, getDraftLevel(id)]));
    renderMenuLoadout();
    closeWeaponSelect();
  }

  function initLevelUi() {
    ui.levelPicker.innerHTML = LEVEL_ORDER.map((id) => {
      const level = LEVELS[id];
      return `
        <button type="button" class="difficulty-option level-option" data-level="${id}" role="radio" aria-checked="false">
          <span>${level.name}</span>
          <small>${level.short}</small>
        </button>
      `;
    }).join('');

    ui.levelPicker.querySelectorAll('.level-option').forEach((button) => {
      button.addEventListener('click', () => setLevel(Number(button.dataset.level)));
    });

    setLevel(state.levelId);
  }

  function setLevel(id) {
    state.levelId = LEVEL_ORDER.includes(id) ? id : 1;
    const level = getLevelConfig();
    ui.levelPicker.querySelectorAll('.level-option').forEach((button) => {
      const selected = Number(button.dataset.level) === state.levelId;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-checked', selected ? 'true' : 'false');
    });
    ui.levelDesc.textContent = level.desc;
    ui.statLevel.textContent = level.name;
    refreshStartButton();
  }

  function initDifficultyUi() {
    ui.difficultyPicker.innerHTML = DIFFICULTY_ORDER.map((id) => {
      const difficulty = DIFFICULTIES[id];
      return `
        <button type="button" class="difficulty-option" data-difficulty="${id}" role="radio" aria-checked="false">
          <span>${difficulty.name}</span>
          <small>${difficulty.short}</small>
        </button>
      `;
    }).join('');

    ui.difficultyPicker.querySelectorAll('.difficulty-option').forEach((button) => {
      button.addEventListener('click', () => setDifficulty(button.dataset.difficulty));
    });

    setDifficulty(state.difficulty);
  }

  function setDifficulty(id) {
    state.difficulty = DIFFICULTY_ORDER.includes(id) ? id : 'normal';
    const difficulty = DIFFICULTIES[state.difficulty];

    ui.difficultyPicker.querySelectorAll('.difficulty-option').forEach((button) => {
      const selected = button.dataset.difficulty === state.difficulty;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-checked', selected ? 'true' : 'false');
    });

    ui.difficultyDesc.textContent = difficulty.desc;
    refreshStartButton();
    ui.difficultyBadge.textContent = difficulty.name;
    ui.difficultyBadge.className = state.difficulty === 'normal'
      ? 'difficulty-badge'
      : `difficulty-badge ${state.difficulty}`;
    ui.statDifficulty.textContent = difficulty.name;
  }

  function bindEvents() {
    $('start-btn').addEventListener('click', startRun);
    ui.tutorialCoachAction.addEventListener('click', () => {
      if (tutorialStepKey) runTutorialAction(tutorialStepKey);
    });
    ui.tutorialCoachSkip.addEventListener('click', skipTutorialStep);
    ui.tutorialCompleteClose.addEventListener('click', hideTutorialCompleteNotice);
    ui.welcomeEnter.addEventListener('click', closeWelcome);
    window.addEventListener('resize', () => {
      if (tutorialStepKey) syncTutorialTip();
    });
    ui.menuDemoToggle.addEventListener('click', toggleMenuDemoView);
    $('weapon-select-btn').addEventListener('click', openWeaponSelect);
    $('starter-select-btn').addEventListener('click', openStarterSelect);
    $('weapon-select-reset').addEventListener('click', resetWeaponDraft);
    $('weapon-random').addEventListener('click', randomizeWeaponDraft);
    $('weapon-select-confirm').addEventListener('click', confirmWeaponSelect);
    $('weapon-select-cancel').addEventListener('click', closeWeaponSelect);
    $('relic-select-btn').addEventListener('click', openRelicSelect);
    $('relic-select-reset').addEventListener('click', resetRelicDraft);
    $('relic-random').addEventListener('click', randomizeRelicDraft);
    $('relic-select-confirm').addEventListener('click', confirmRelicSelect);
    $('relic-select-cancel').addEventListener('click', closeRelicSelect);
    $('level-unlock-btn').addEventListener('click', openLevelUnlock);
    $('level-unlock-confirm').addEventListener('click', confirmLevelUnlock);
    $('level-unlock-cancel').addEventListener('click', hideLevelUnlock);
    $('starter-select-confirm').addEventListener('click', confirmStarterSelect);
    $('starter-select-cancel').addEventListener('click', hideStarterSelect);
    $('help-btn').addEventListener('click', showHelp);
    $('help-close').addEventListener('click', hideHelp);
    $('records-btn').addEventListener('click', showRecords);
    $('settings-records').addEventListener('click', showRecords);
    $('records-history-btn').addEventListener('click', toggleRecordsHistory);
    ui.recordsStatsBtn.addEventListener('click', toggleRecordsStats);
    $('records-close').addEventListener('click', hideRecords);
    $('guide-btn').addEventListener('click', showGuide);
    $('guide-close').addEventListener('click', hideGuide);
    $('inventory-btn').addEventListener('click', showInventory);
    $('inventory-close').addEventListener('click', hideInventory);
    $('crafting-open').addEventListener('click', showCrafting);
    $('crafting-close').addEventListener('click', hideCrafting);
    $('crafting-close-x').addEventListener('click', hideCrafting);
    document.querySelectorAll('.shop-tab').forEach((button) => {
      button.addEventListener('click', () => {
        const tab = button.dataset.shopTab;
        shopTab = ['weapons', 'relics', 'items'].includes(tab) ? tab : 'weapons';
        if (ui.shopHint) ui.shopHint.textContent = '';
        renderInventory();
      });
    });
    $('save-delete-confirm-btn').addEventListener('click', confirmDeleteSave);
    $('save-delete-cancel').addEventListener('click', hideDeleteSaveConfirm);
    $('codex-btn').addEventListener('click', () => showCodex('weapons'));
    $('codex-close').addEventListener('click', hideCodex);
    document.querySelectorAll('.codex-tab').forEach((button) => {
      button.addEventListener('click', () => {
        codexTab = button.dataset.codexTab;
        renderCodex();
      });
    });
    $('keybind-reset').addEventListener('click', () => {
      state.settings.keys = { ...DEFAULT_KEYBINDS };
      state.rebindingAction = null;
      renderKeybinds();
      refreshControlHint();
      saveActiveSlot();
      if (ui.settingsHint) ui.settingsHint.textContent = '已恢复默认按键。';
    });
    ui.brightnessSlider.addEventListener('input', () => {
      state.settings.brightness = Number(ui.brightnessSlider.value);
      ui.brightnessValue.textContent = `${state.settings.brightness}%`;
    });
    ui.brightnessSlider.addEventListener('change', () => saveActiveSlot());
    ui.musicVolumeSlider.addEventListener('input', () => {
      state.settings.musicVolume = Number(ui.musicVolumeSlider.value);
      ui.musicVolumeValue.textContent = `${state.settings.musicVolume}%`;
      if (window.GameAudio) GameAudio.setMusicVolume(state.settings.musicVolume / 100);
    });
    ui.musicVolumeSlider.addEventListener('change', () => saveActiveSlot());
    ui.sfxVolumeSlider.addEventListener('input', () => {
      state.settings.sfxVolume = Number(ui.sfxVolumeSlider.value);
      ui.sfxVolumeValue.textContent = `${state.settings.sfxVolume}%`;
      if (window.GameAudio) GameAudio.setSfxVolume(state.settings.sfxVolume / 100);
    });
    ui.sfxVolumeSlider.addEventListener('change', () => saveActiveSlot());
    $('pause-resume').addEventListener('click', resumeGame);
    $('pause-codex').addEventListener('click', () => showCodex('weapons'));
    $('pause-restart').addEventListener('click', restartRun);
    $('pause-menu').addEventListener('click', showMenu);
    $('result-restart').addEventListener('click', restartRun);
    $('result-menu').addEventListener('click', showMenu);

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', () => {
      resetInput();
      if (state.mode === 'playing') pauseGame();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state.mode === 'playing') pauseGame();
    });
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('orientationchange', () => {
      resetJoystick();
      window.setTimeout(resizeCanvas, 80);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', resizeCanvas);
    }
  }

  function resizeCanvas() {
    ui.width = window.innerWidth;
    ui.height = window.innerHeight;
    ui.dpr = Math.min(window.devicePixelRatio || 1, 2);
    ui.canvas.width = Math.floor(ui.width * ui.dpr);
    ui.canvas.height = Math.floor(ui.height * ui.dpr);
    ui.canvas.style.width = `${ui.width}px`;
    ui.canvas.style.height = `${ui.height}px`;
    layoutTouchRelicBar();
  }

  // ============================================================
  // 输入
  // ============================================================

  function isMovementCode(code) {
    return ['up', 'down', 'left', 'right'].some((action) => getBind(action) === code);
  }

  function updateInputFromKeys() {
    if (state.input.movementLock) {
      state.input.up = false;
      state.input.down = false;
      state.input.left = false;
      state.input.right = false;
      state.input.run = false;
      return;
    }
    const keys = state.keys;
    state.input.up = keys.has(getBind('up'));
    state.input.down = keys.has(getBind('down'));
    state.input.left = keys.has(getBind('left'));
    state.input.right = keys.has(getBind('right'));
    state.input.run = keys.has(getBind('run'));
  }

  function resetInput() {
    state.input.movementLock = false;
    state.input.stationaryActions = 0;
    state.keys.clear();
    updateInputFromKeys();
    resetJoystick();
    clearTouchWeaponPresses();
    const player = state.player;
    if (player) {
      player.heldWeaponIndex = -1;
      for (const weapon of player.weapons) {
        if (weapon.id === 'colorBalloon') {
          weapon.balloonCharging = false;
          weapon.balloonHoldTimer = 0;
        }
        if (weapon.id === 'frostCannon') {
          weapon.frostCharging = false;
          weapon.frostChargeTimer = 0;
          weapon.frostNuclei = 0;
        }
      }
    }
  }

  function clearTouchWeaponPresses() {
    for (const { card } of touchWeaponPointers.values()) {
      card.classList.remove('is-pressed');
    }
    touchWeaponPointers.clear();
  }

  function resetJoystick() {
    joystickPointerId = null;
    state.input.stickActive = false;
    state.input.stickX = 0;
    state.input.stickY = 0;
    state.input.stickMagnitude = 0;
    state.input.stickRun = false;
    if (ui.joystick) {
      ui.joystick.classList.remove('is-active', 'zone-inner', 'zone-middle', 'zone-outer');
    }
    if (ui.joystickKnob) {
      ui.joystickKnob.style.transform = 'translate(-50%, -50%)';
    }
  }

  function updateJoystickFromPointer(event) {
    const joystick = ui.joystick;
    if (!joystick) return;
    const rect = joystick.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const innerRadius = rect.width * 0.19;
    const maxDistance = rect.width * 0.38;
    const runRadius = maxDistance * 0.99;
    let dx = event.clientX - centerX;
    let dy = event.clientY - centerY;
    const distance = Math.hypot(dx, dy);
    if (distance > maxDistance) {
      dx = (dx / distance) * maxDistance;
      dy = (dy / distance) * maxDistance;
    }
    const clampedDistance = Math.min(distance, maxDistance);
    const magnitude = clampedDistance <= innerRadius
      ? clamp(clampedDistance / innerRadius, 0, 1)
      : 1;
    state.input.stickX = maxDistance > 0 ? dx / maxDistance : 0;
    state.input.stickY = maxDistance > 0 ? dy / maxDistance : 0;
    state.input.stickMagnitude = magnitude;
    state.input.stickRun = distance >= runRadius;
    state.input.stickActive = magnitude > 0.12;
    joystick.classList.toggle('zone-inner', distance > 0 && distance <= innerRadius);
    joystick.classList.toggle('zone-middle', distance > innerRadius && distance < runRadius);
    joystick.classList.toggle('zone-outer', distance >= runRadius);
    if (ui.joystickKnob) {
      ui.joystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    }
  }

  function initTouchControls() {
    if (!TOUCH_DEVICE || !ui.joystick) return;
    const joystick = ui.joystick;
    joystick.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' || state.mode !== 'playing') return;
      if (tutorialStepKey === 'joystickTip') dismissCombatTutorialTip();
      if (joystickPointerId !== null) return;
      event.preventDefault();
      event.stopPropagation();
      joystickPointerId = event.pointerId;
      joystick.classList.add('is-active');
      if (state.input.movementLock) {
        state.input.movementLock = false;
        state.input.stationaryActions = 0;
      }
      try {
        joystick.setPointerCapture(event.pointerId);
      } catch {
        // 某些浏览器不支持在此元素上捕获指针。
      }
      updateJoystickFromPointer(event);
    });
    joystick.addEventListener('pointermove', (event) => {
      if (event.pointerId !== joystickPointerId) return;
      event.preventDefault();
      updateJoystickFromPointer(event);
    });
    const releaseJoystick = (event) => {
      if (event.pointerId !== joystickPointerId) return;
      event.preventDefault();
      resetJoystick();
    };
    joystick.addEventListener('pointerup', releaseJoystick);
    joystick.addEventListener('pointercancel', releaseJoystick);
    joystick.addEventListener('lostpointercapture', releaseJoystick);
    joystick.addEventListener('contextmenu', (event) => event.preventDefault());

    if (ui.touchPause) {
      ui.touchPause.addEventListener('click', (event) => {
        event.preventDefault();
        if (state.mode === 'playing') pauseGame();
      });
    }

    document.addEventListener('contextmenu', (event) => {
      if (TOUCH_DEVICE && state.mode === 'playing') event.preventDefault();
    });
  }

  function onKeyDown(event) {
    const code = event.code;
    const buttonFocused = document.activeElement && document.activeElement.tagName === 'BUTTON';

    if (state.rebindingAction) {
      event.preventDefault();
      applyRebind(code);
      return;
    }

    if (!ui.welcome.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        closeWelcome();
      }
      return;
    }

    if (!ui.guide.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideGuide();
      }
      return;
    }

    if (!ui.records.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideRecords();
      }
      return;
    }

    if (!ui.saveDeleteConfirm.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideDeleteSaveConfirm();
      }
      return;
    }

    if (!ui.crafting.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideCrafting();
      }
      return;
    }

    if (!ui.inventory.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideInventory();
      }
      return;
    }

    if (!ui.codex.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideCodex();
      }
      return;
    }

    if (!ui.starterSelect.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideStarterSelect();
      }
      return;
    }

    if (!ui.levelUnlock.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideLevelUnlock();
      }
      return;
    }

    if (!ui.weaponSelect.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        closeWeaponSelect();
      } else if (code === 'KeyR') {
        event.preventDefault();
        randomizeWeaponDraft();
      }
      return;
    }

    if (!ui.relicSelect.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        closeRelicSelect();
      } else if (code === 'KeyR') {
        event.preventDefault();
        randomizeRelicDraft();
      }
      return;
    }

    if (!ui.help.classList.contains('hidden')) {
      if (code === 'Escape') {
        event.preventDefault();
        hideHelp();
      }
      return;
    }

    if (state.mode === 'blessing') {
      const blessingActions = ['weapon1', 'weapon2', 'weapon3'];
      const blessingIndex = blessingActions.findIndex((action) => code === getBind(action));
      if (blessingIndex >= 0 && state.eventState) {
        const blessingId = state.eventState.blessingChoices[blessingIndex];
        if (blessingId) {
          event.preventDefault();
          chooseBlessing(blessingId);
        }
      }
      return;
    }

    if (code === getBind('pause') && (state.mode === 'playing' || state.mode === 'paused')) {
      event.preventDefault();
      if (state.mode === 'playing') pauseGame();
      else resumeGame();
      return;
    }

    if (state.mode === 'menu' && (code === 'Enter' || code === 'Space') && !buttonFocused && !event.repeat) {
      event.preventDefault();
      startRun();
      return;
    }

    if (state.mode === 'playing') {
      const weaponIndex = getWeaponIndexForCode(code);
      if (weaponIndex >= 0) {
        event.preventDefault();
        if (!event.repeat) activateWeapon(weaponIndex);
        return;
      }

      if (DEBUG && code === 'KeyT' && !event.repeat) {
        state.time += 30;
        return;
      }
      if (DEBUG && code === 'KeyH' && !event.repeat) {
        state.invincible = !state.invincible;
        return;
      }
    }

    if (isMovementCode(code) || code === getBind('run')) {
      event.preventDefault();
      if (state.input.movementLock && isMovementCode(code)) {
        if (event.repeat) return;
        state.input.movementLock = false;
        state.input.stationaryActions = 0;
      }
      state.keys.add(code);
      updateInputFromKeys();
    }
  }

  function onKeyUp(event) {
    state.keys.delete(event.code);
    updateInputFromKeys();
    const player = state.player;
    if (!player || player.heldWeaponIndex < 0) return;
    if (event.code === getBind(`weapon${player.heldWeaponIndex + 1}`)) {
      releaseHeldWeapon(player.heldWeaponIndex);
    }
  }

  function releaseHeldWeapon(index) {
    const player = state.player;
    if (!player) return;
    const weapon = player.weapons[index];
    player.heldWeaponIndex = -1;
    if (!weapon) return;
    if (weapon.id === 'colorBalloon') {
      if (state.mode === 'playing') {
        releaseColorBalloonCharge(weapon);
      } else {
        weapon.balloonCharging = false;
        weapon.balloonHoldTimer = 0;
      }
    } else if (weapon.id === 'frostCannon') {
      if (state.mode === 'playing') {
        releaseFrostCannon(weapon);
      } else {
        weapon.frostCharging = false;
        weapon.frostChargeTimer = 0;
        weapon.frostNuclei = 0;
      }
    }
  }

  // ============================================================
  // 流程
  // ============================================================

  function createEventState() {
    const offset = 20 + gameRandom() * 5;
    return {
      offset,
      checks: 0,
      spawned: 0,
      seen: [],
      nextCheck: EVENT_CHECK_INTERVAL - offset,
      active: null,
      flyers: [],
      wallets: [],
      sands: [],
      rift: null,
      altar: null,
      merchant: null,
      meteors: [],
      wind: null,
      sunTick: 0,
      slimeSpawnTimer: 0,
      blessingChoices: []
    };
  }

  function getBlessingById(id) {
    return BLESSINGS.find((blessing) => blessing.id === id) || null;
  }

  function applyBlessing(id) {
    const blessing = getBlessingById(id);
    const player = state.player;
    if (!blessing || !player) return;
    if (id === 'vitality') {
      player.maxHp += 5;
      player.hp = Math.min(player.maxHp, player.hp + 5);
    } else if (id === 'protection') {
      player.blessingDamageReduction = Math.min(0.6, (player.blessingDamageReduction || 0) + 0.1);
    } else if (id === 'regen') {
      player.regen += 0.1;
    } else if (id === 'haste') {
      player.moveSpeedMultiplier += 0.05;
    } else if (id === 'staminaRegen') {
      player.staminaRegen += 1;
    } else if (id === 'staminaMax') {
      player.staminaMax += 10;
      player.stamina = Math.min(player.staminaMax, player.stamina + 10);
    }
    state.blessings.push(id);
    addDamageNumber(player.x, player.y - 0.95, `祝福 · ${blessing.name}`, '#ffe2a6', 1.2);
    showRunNotice(`获得祝福：${blessing.name}`, '#ffe2a6', 3);
  }

  function renderBlessingChoices() {
    if (!ui.blessingOptions || !state.eventState) return;
    const choices = state.eventState.blessingChoices;
    ui.blessingOptions.innerHTML = choices.map((id) => {
      const blessing = getBlessingById(id);
      if (!blessing) return '';
      return `
        <button type="button" class="blessing-card" data-blessing="${blessing.id}">
          <strong>${blessing.name}</strong>
          <span>${blessing.desc}</span>
        </button>
      `;
    }).join('');
    ui.blessingOptions.querySelectorAll('[data-blessing]').forEach((button) => {
      button.addEventListener('click', () => chooseBlessing(button.dataset.blessing));
    });
  }

  function openBlessingSelect(count = 3) {
    if (!state.eventState || state.mode !== 'playing') return;
    const pool = BLESSINGS.map((blessing) => blessing.id);
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(gameRandom() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.eventState.blessingChoices = pool.slice(0, Math.min(count, pool.length));
    state.mode = 'blessing';
    resetInput();
    renderBlessingChoices();
    const hotkeyHint = document.getElementById('blessing-hotkey-hint');
    if (hotkeyHint) {
      hotkeyHint.textContent = `电脑端可按 ${keyLabel(getBind('weapon1'))} / ${keyLabel(getBind('weapon2'))} / ${keyLabel(getBind('weapon3'))} 主动键选择。`;
    }
    setHidden(ui.blessingSelect, false);
    if (window.GameAudio) GameAudio.setPaused(true);
  }

  function chooseBlessing(id) {
    if (state.mode !== 'blessing' || !state.eventState) return;
    const picked = state.eventState.blessingChoices.includes(id) ? id : state.eventState.blessingChoices[0];
    if (!picked) return;
    applyBlessing(picked);
    state.eventState.blessingChoices = [];
    setHidden(ui.blessingSelect, true);
    state.mode = 'playing';
    state.acc = 0;
    lastFrame = performance.now();
    resetInput();
    if (window.GameAudio) GameAudio.setPaused(false);
    if (state.eventState.altar) {
      state.eventState.altar = null;
    }
    if (state.eventState.active && state.eventState.active.id === 'bloodAltar') {
      finishEvent('祝福已选择');
    }
    updateHud();
  }

  function maybeShowJoystickGuideTip() {
    if (!TOUCH_DEVICE || menuDemo || startingMenuDemo) return;
    if (state.mode !== 'playing') return;
    const tutorial = getTutorialData();
    if (!tutorial || tutorial.joystickGuideShown) return;
    if (!showCombatTutorialTip('joystickTip')) return;
    tutorial.joystickGuideShown = true;
    saveActiveSlot();
  }

  function showFirstRunCombatTutorialTips() {
    if (menuDemo || startingMenuDemo) return;
    const tutorial = getTutorialData();
    if (!tutorial) return;
    if (!tutorial.weaponCardsShown) {
      tutorial.weaponCardsShown = true;
      saveActiveSlot();
      if (showCombatTutorialTip('weaponCardsTip')) return;
    }
    maybeShowJoystickGuideTip();
  }

  function beginRun() {
    hideMenuHint();
    if (!startingMenuDemo) {
      hideTutorialTip();
      hideTutorialCompleteNotice();
      setHidden(ui.welcome, true);
    }
    state.rebindingAction = null;
    state.mode = 'playing';
    if (window.GameAudio && !menuDemo) {
      GameAudio.setPaused(false);
      GameAudio.setBossActive(false);
      GameAudio.setEventMusic(null);
      GameAudio.setLowHp(false);
      GameAudio.setScene('battle');
    }
    state.time = 0;
    state.kills = 0;
    state.damageDealt = 0;
    state.damageByWeapon = {};
    state.damageTaken = 0;
    state.proficiencyTimer = 0;
    state.activeRuin = null;
    state.noticeTimer = 0;
    state.noticeText = '';
    state.noticeQueue = [];
    state.runRelicUnlocks = [];
    state.runAcceptanceReward = 0;
    state.runAcceptanceStacks = 0;
    state.ruins = [];
    state.enemies = [];
    state.projectiles = [];
    state.psychicStrings = [];
    state.enemyProjectiles = [];
    state.dinnerHazards = [];
    state.burns = [];
    state.porcelainDisc = null;
    state.dramaPuppet = null;
    state.elementMarks = { ice: null, fire: null };
    state.elementLinkTimer = 0.5;
    state.elementLinkPair = '';
    state.pineappleSlices = [];
    state.aromaVortex = null;
    state.frameId = 0;
    state.traps = [];
    state.mines = [];
    state.rods = [];
    state.gravityFields = [];
    state.enemyPulls = [];
    state.enemyFragments = [];
    state.enemyAfterimages = [];
    state.fruits = [];
    state.candies = [];
    state.patches = [];
    state.forestRoots = [];
    state.cart = null;
    state.effects = [];
    state.bombs = [];
    state.clones = [];
    state.sacs = [];
    state.stickyBalls = [];
    state.iceFields = [];
    state.launchers = [];
    state.energyTowers = [];
    state.vulture = null;
    state.monkeys = [];
    state.spiderTower = null;
    state.spiderWebs = [];
    state.chimeras = [];
    state.tombstone = null;
    state.mushroomClusters = [];
    state.mushroomForests = [];
    state.undeadGuard = null;
    state.grenades = [];
    state.eventState = createEventState();
    state.blessings = [];
    state.runSpawnIntervalMultiplier = 1;
    state.eventBossHpMultiplier = 1;
    state.balloons = [];
    state.balloonBursts = [];
    state.damageNumbers = [];
    state.danmaku = [];
    state.spawnTimer = LEVEL.spawnFirstDelay;
    state.packTimer = 20;
    state.initialBurst = true;
    state.eliteSpawned = freshEliteSpawned();
    state.eliteSeen = [];
    state.eliteRollTimer = 0;
    state.bossSpawned = false;
    state.invincible = false;
    state.shake = 0;
    state.hitFlash = 0;
    state.acc = 0;
    state.player = createPlayer();
    nextEntityId = 1;
    state.ruins = generateRuins();
    fillSlimeCandySpawnCap();
    state.camera.x = state.player.x;
    state.camera.y = state.player.y;
    buildWeaponCards();
    renderRelicBar();

    resetInput();
    setHidden(ui.menu, true);
    setHidden(ui.weaponSelect, true);
    setHidden(ui.help, true);
    setHidden(ui.records, true);
    setHidden(ui.guide, true);
    setHidden(ui.inventory, true);
    setHidden(ui.crafting, true);
    setHidden(ui.saveDeleteConfirm, true);
    setHidden(ui.codex, true);
    codexReturnToPause = false;
    setHidden(ui.pause, true);
    setHidden(ui.result, true);
    setHidden(ui.levelUnlock, true);
    setHidden(ui.starterSelect, true);
    setHidden(ui.blessingSelect, true);
    setHidden(ui.eventStatus, true);
    setHidden(ui.runToast, true);
    setHidden(ui.hud, false);
    ui.resultTitle.className = '';
    layoutTouchRelicBar();

    showFirstRunCombatTutorialTips();
    lastFrame = performance.now();
    updateHud();
  }

  function startRun() {
    if (!state.progress.starterSelected) {
      ui.starterSelectBtn.scrollIntoView({ block: 'nearest' });
      if (tutorialStepKey) syncTutorialTip();
      showMenuHint('请先选择初始武器：点击人物等级右侧的“选择初始武器”按钮。');
      return;
    }
    hideMenuHint();
    finishIntroTutorial();
    stopMenuDemo();
    beginRun();
  }

  function restartRun() {
    stopMenuDemo();
    if (state.player) {
      saveActiveSlot();
    }
    beginRun();
  }

  function showMenu() {
    if (isCombatTutorialTip(tutorialStepKey)) hideCombatTutorialTip();
    stopMenuDemo();
    saveActiveSlot();
    state.rebindingAction = null;
    state.mode = 'menu';
    applyMenuTheme();
    if (window.GameAudio) {
      GameAudio.setPaused(false);
      GameAudio.setBossActive(false);
      GameAudio.setEventMusic(null);
      GameAudio.setLowHp(false);
      GameAudio.setScene('menu');
    }
    state.player = null;
    state.enemies = [];
    state.projectiles = [];
    state.psychicStrings = [];
    state.enemyProjectiles = [];
    state.dinnerHazards = [];
    state.burns = [];
    state.porcelainDisc = null;
    state.dramaPuppet = null;
    state.elementMarks = { ice: null, fire: null };
    state.elementLinkTimer = 0.5;
    state.elementLinkPair = '';
    state.pineappleSlices = [];
    state.aromaVortex = null;
    state.frameId = 0;
    state.traps = [];
    state.mines = [];
    state.rods = [];
    state.gravityFields = [];
    state.enemyPulls = [];
    state.enemyFragments = [];
    state.enemyAfterimages = [];
    state.fruits = [];
    state.candies = [];
    state.patches = [];
    state.forestRoots = [];
    state.cart = null;
    state.effects = [];
    state.bombs = [];
    state.clones = [];
    state.sacs = [];
    state.stickyBalls = [];
    state.iceFields = [];
    state.launchers = [];
    state.energyTowers = [];
    state.vulture = null;
    state.monkeys = [];
    state.spiderTower = null;
    state.spiderWebs = [];
    state.chimeras = [];
    state.tombstone = null;
    state.mushroomClusters = [];
    state.mushroomForests = [];
    state.undeadGuard = null;
    state.grenades = [];
    state.eventState = createEventState();
    state.blessings = [];
    state.runSpawnIntervalMultiplier = 1;
    state.eventBossHpMultiplier = 1;
    state.balloons = [];
    state.balloonBursts = [];
    state.damageNumbers = [];
    state.danmaku = [];
    state.damageByWeapon = {};
    state.eliteSpawned = freshEliteSpawned();
    state.eliteSeen = [];
    state.eliteRollTimer = 0;
    state.bossSpawned = false;
    state.ruins = [];
    state.activeRuin = null;
    state.noticeTimer = 0;
    state.noticeQueue = [];
    state.runRelicUnlocks = [];
    state.runAcceptanceReward = 0;
    state.runAcceptanceStacks = 0;
    resetInput();
    renderMenuLoadout();
    renderMenuRelics();

    setHidden(ui.menu, false);
    setMenuPanelCollapsed(false);
    setHidden(ui.weaponSelect, true);
    setHidden(ui.help, true);
    setHidden(ui.records, true);
    setHidden(ui.guide, true);
    setHidden(ui.inventory, true);
    setHidden(ui.crafting, true);
    setHidden(ui.saveDeleteConfirm, true);
    setHidden(ui.codex, true);
    codexReturnToPause = false;
    setHidden(ui.pause, true);
    setHidden(ui.result, true);
    setHidden(ui.hud, true);
    setHidden(ui.runToast, true);
    setHidden(ui.eventStatus, true);
    setHidden(ui.blessingSelect, true);
    setHidden(ui.levelUnlock, true);
    setHidden(ui.starterSelect, true);
    setHidden(ui.welcome, true);
    hideMenuHint();
    startMenuDemo();
    syncTutorialTip();
    maybeShowWelcome();
  }

  function stopMenuDemo() {
    if (!menuDemo) return;
    menuDemo = null;
  }

  function setMenuPanelCollapsed(collapsed) {
    if (!ui.menu) return;
    ui.menu.classList.toggle('is-collapsed', collapsed);
    if (ui.menuPanel) ui.menuPanel.inert = collapsed;
    if (ui.menuDemoToggle) {
      ui.menuDemoToggle.setAttribute('aria-expanded', String(!collapsed));
      ui.menuDemoToggle.title = collapsed ? '展开主菜单' : '隐藏菜单，观看 AI 演示';
    }
    if (ui.menuDemoToggleIcon) {
      ui.menuDemoToggleIcon.textContent = collapsed ? '▸' : '▾';
    }
    if (ui.menuDemoToggleLabel) {
      ui.menuDemoToggleLabel.textContent = collapsed ? '展开菜单' : '隐藏菜单';
    }
  }

  function toggleMenuDemoView() {
    if (!menuDemo || state.mode !== 'menu') return;
    const collapsed = !ui.menu.classList.contains('is-collapsed');
    setMenuPanelCollapsed(collapsed);
    if (collapsed && ui.menuDemoToggle) {
      ui.menuDemoToggle.focus({ preventScroll: true });
    }
    updateCamera();
    if (collapsed && getCurrentTutorialStep() === 'demo') {
      completeTutorialStep('demo');
    } else {
      syncTutorialTip();
    }
  }

  function canRestartMenuDemo() {
    const overlays = [
      ui.welcome,
      ui.help,
      ui.inventory,
      ui.crafting,
      ui.codex,
      ui.records,
      ui.guide,
      ui.weaponSelect,
      ui.relicSelect,
      ui.saveDeleteConfirm,
      ui.levelUnlock,
      ui.starterSelect
    ];
    return overlays.every((overlay) => !overlay || overlay.classList.contains('hidden'));
  }

  function pickMenuDemoWeapons() {
    return shuffleArray(WEAPONS).slice(0, 3).map((weapon) => weapon.id);
  }

  function startMenuDemo() {
    const starterWasVisible = !ui.starterSelect.classList.contains('hidden');
    stopMenuDemo();
    startingMenuDemo = true;

    const demoIds = pickMenuDemoWeapons();
    const saved = {
      loadout: state.loadout.slice(),
      weaponLevels: { ...state.weaponLevels },
      relicIds: state.relicIds.slice(),
      weaponProficiency: { ...(state.progress.weaponProficiency || {}) },
      unlockedWeapons: { ...(state.progress.unlockedWeapons || {}) },
      unlockedRelics: state.progress.unlockedRelics.slice()
    };

    state.loadout = demoIds;
    state.weaponLevels = { ...state.weaponLevels };
    state.relicIds = [];
    state.progress.unlockedRelics = [];
    for (const id of demoIds) {
      state.weaponLevels[id] = 3;
      state.progress.weaponProficiency[id] = PROFICIENCY_MAX;
      state.progress.unlockedWeapons[id] = true;
    }

    beginRun();

    state.loadout = saved.loadout;
    state.weaponLevels = saved.weaponLevels;
    state.relicIds = saved.relicIds;
    state.progress.weaponProficiency = saved.weaponProficiency;
    state.progress.unlockedWeapons = saved.unlockedWeapons;
    state.progress.unlockedRelics = saved.unlockedRelics;
    startingMenuDemo = false;

    state.mode = 'menu';
    state.ruins = [];
    state.invincible = true;
    state.acc = 0;
    state.initialBurst = false;
    state.spawnTimer = 1.2;

    const player = state.player;
    if (player) {
      player.hp = player.maxHp;
      player.lastHp = player.maxHp;
      player.invuln = 0;
      player.currentMoveSpeed = 0;
      player.actualMoveSpeed = 0;
    }

    seedMenuDemoEnemies();

    menuDemo = {
      active: true,
      age: 0,
      aiTimer: 0,
      actionTimer: 1.2,
      stationaryTimer: 0,
      nextStationary: 4,
      moveAngle: 0,
      weaponIds: demoIds
    };

    setHidden(ui.menu, false);
    setHidden(ui.hud, true);
    setHidden(ui.pause, true);
    setHidden(ui.result, true);
    setHidden(ui.runToast, true);
    setHidden(ui.starterSelect, !starterWasVisible);
    if (ui.menuDemoBadge) setHidden(ui.menuDemoBadge, false);
    if (ui.menuDemoWeapons) {
      ui.menuDemoWeapons.textContent = demoIds
        .map((id) => getWeaponById(id)?.name || id)
        .join(' · ');
    }

    resetInput();
    if (window.GameAudio) {
      GameAudio.setPaused(false);
      GameAudio.setScene('menu');
    }
    updateCamera();
    syncTutorialTip();
  }

  function seedMenuDemoEnemies() {
    const level = getLevelConfig();
    const earlyTypes = level.normals
      .filter((entry) => entry.time <= 60)
      .map((entry) => entry.id);
    const types = earlyTypes.length > 0 ? earlyTypes : [level.initialType];
    const player = state.player;
    if (!player) return;
    for (let i = 0; i < 5; i += 1) {
      const type = types[Math.floor(gameRandom() * types.length)];
      const angle = gameRandom() * Math.PI * 2;
      const distance = 4.5 + gameRandom() * 3.5;
      const x = clamp(player.x + Math.cos(angle) * distance, 1, WORLD.w - 1);
      const y = clamp(player.y + Math.sin(angle) * distance, 1, WORLD.h - 1);
      spawnEnemy(type, x, y);
    }
  }

  function clearMenuDemoInput() {
    state.input.up = false;
    state.input.down = false;
    state.input.left = false;
    state.input.right = false;
    state.input.run = false;
  }

  function chooseMenuDemoMoveAngle(player) {
    const target = nearestEnemy(player.x, player.y, 12);
    let angle;
    if (target) {
      const dx = player.x - target.x;
      const dy = player.y - target.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 3.4) {
        angle = Math.atan2(dy, dx);
      } else if (distance > 6.5) {
        angle = Math.atan2(-dy, -dx);
      } else {
        angle = Math.atan2(dy, dx) + (gameRandom() < 0.5 ? 1 : -1) * 1.35;
      }
    } else {
      const dx = WORLD.w / 2 - player.x;
      const dy = WORLD.h / 2 - player.y;
      angle = Math.hypot(dx, dy) < 1
        ? gameRandom() * Math.PI * 2
        : Math.atan2(dy, dx) + (gameRandom() - 0.5) * 0.8;
    }

    let mx = Math.cos(angle);
    let my = Math.sin(angle);
    if (player.x < 7) mx += 1;
    if (player.x > WORLD.w - 7) mx -= 1;
    if (player.y < 7) my += 1;
    if (player.y > WORLD.h - 7) my -= 1;
    return Math.atan2(my, mx);
  }

  function updateMenuDemoAI(dt) {
    if (!menuDemo || !state.player) return;
    const demo = menuDemo;
    const player = state.player;

    demo.age += dt;
    demo.aiTimer -= dt;
    demo.actionTimer -= dt;
    demo.stationaryTimer = Math.max(0, demo.stationaryTimer - dt);
    demo.nextStationary = Math.max(0, demo.nextStationary - dt);

    player.hp = player.maxHp;
    player.lastHp = player.maxHp;
    player.invuln = 0;

    if (demo.stationaryTimer > 0) {
      clearMenuDemoInput();
    } else if (demo.nextStationary <= 0) {
      demo.stationaryTimer = 2.4 + gameRandom() * 1.3;
      demo.nextStationary = 9 + gameRandom() * 5;
      clearMenuDemoInput();

      const stationaryWeapons = player.weapons
        .map((weapon, index) => ({ weapon, index }))
        .filter(({ weapon }) => (
          weapon.activeUnlocked &&
          ['springTrap', 'lightningRod', 'launcherBox', 'energyTowerBox', 'poisonSacBook', 'necroBook', 'iceWhisper', 'iceStandoff'].includes(weapon.id)
        ));
      if (stationaryWeapons.length > 0) {
        const pick = stationaryWeapons[Math.floor(gameRandom() * stationaryWeapons.length)];
        activateWeapon(pick.index);
      }
    } else {
      if (demo.aiTimer <= 0) {
        demo.aiTimer = 0.8 + gameRandom() * 0.9;
        demo.moveAngle = chooseMenuDemoMoveAngle(player);
      }
      const mx = Math.cos(demo.moveAngle);
      const my = Math.sin(demo.moveAngle);
      state.input.right = mx > 0.25;
      state.input.left = mx < -0.25;
      state.input.down = my > 0.25;
      state.input.up = my < -0.25;
      state.input.run = false;
    }

    if (demo.actionTimer <= 0) {
      demo.actionTimer = 1.4 + gameRandom() * 1.8;
      const moving = isMovingInput();
      const options = player.weapons
        .map((weapon, index) => ({ weapon, index }))
        .filter(({ weapon }) => weapon.activeUnlocked)
        .filter(({ weapon }) => (
          !moving ||
          !['springTrap', 'lightningRod', 'launcherBox', 'energyTowerBox', 'poisonSacBook', 'necroBook', 'iceWhisper', 'iceStandoff'].includes(weapon.id)
        ));
      if (options.length > 0) {
        const pick = options[Math.floor(gameRandom() * options.length)];
        activateWeapon(pick.index);
      }
    }
  }

  function updateMenuDemo(dt) {
    if (!menuDemo || menuDemo.restart) return;
    const previousMode = state.mode;
    state.mode = 'playing';
    try {
      updateMenuDemoAI(dt);
      update(dt);
    } finally {
      state.mode = previousMode;
    }
    if (!menuDemo) return;
    const player = state.player;
    if (player) {
      player.hp = player.maxHp;
      player.lastHp = player.maxHp;
      player.invuln = 0;
    }
    if (menuDemo.age >= MENU_DEMO_RESET_TIME) {
      menuDemo.restart = true;
    }
  }


  function showHelp() {
    state.rebindingAction = null;
    refreshSettingsUi();
    if (ui.settingsHint) ui.settingsHint.textContent = '关卡结算、返回主菜单和修改设置后自动保存。';
    setHidden(ui.help, false);
    syncTutorialTip();
  }

  function hideHelp() {
    state.rebindingAction = null;
    saveActiveSlot();
    setHidden(ui.help, true);
    if (getCurrentTutorialStep() === 'settings') {
      completeTutorialStep('settings');
    }
    syncTutorialTip();
    maybeShowWelcome();
  }

  function pauseGame() {
    if (state.mode !== 'playing') return;
    if (isCombatTutorialTip(tutorialStepKey)) hideCombatTutorialTip();
    state.mode = 'paused';
    if (window.GameAudio) GameAudio.setPaused(true);
    resetInput();
    if (ui.pauseBlessings) {
      if (state.blessings.length > 0) {
        const names = state.blessings
          .map((id) => getBlessingById(id))
          .filter(Boolean)
          .map((blessing) => blessing.name)
          .join('、');
        ui.pauseBlessings.textContent = `本局祝福：${names}`;
        setHidden(ui.pauseBlessings, false);
      } else {
        setHidden(ui.pauseBlessings, true);
      }
    }
    setHidden(ui.pause, false);
  }

  function resumeGame() {
    if (state.mode !== 'paused') return;
    state.mode = 'playing';
    if (window.GameAudio) {
      GameAudio.setPaused(false);
      GameAudio.setScene('battle');
    }
    resetInput();
    setHidden(ui.pause, true);
    state.acc = 0;
    lastFrame = performance.now();
  }

  function endRun(victory) {
    if (menuDemo) return;
    if (state.mode !== 'playing') return;
    if (isCombatTutorialTip(tutorialStepKey)) hideCombatTutorialTip();
    if (!victory && trySoulWoodArmorRevive()) return;
    state.mode = victory ? 'victory' : 'defeat';
    if (window.GameAudio) {
      GameAudio.setPaused(false);
      GameAudio.setBossActive(false);
      GameAudio.setEventMusic(null);
      GameAudio.setLowHp(false);
      GameAudio.sfx(victory ? 'victory' : 'defeat');
      GameAudio.setScene('menu');
    }
    markRunCompletedForTutorial();
    recordRun(victory);
    resetInput();
    setHidden(ui.pause, true);
    showResult(victory);
  }

  function showResult(victory) {
    const difficulty = DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;
    const level = getLevelConfig();
    const bossName = ENEMY_TYPES[level.boss.id]?.name || 'BOSS';
    ui.resultEyebrow.textContent = victory ? 'VICTORY' : 'DEFEAT';
    ui.resultTitle.textContent = victory ? '胜利' : '失败';
    ui.resultTitle.className = victory ? 'win' : 'lose';
    ui.resultSubtitle.textContent = victory
      ? `${level.name} · ${difficulty.name}难度 · 你撑过了 10 分钟并击败了 ${bossName}。`
      : `${level.name} · ${difficulty.name}难度 · 你撑到了 ${formatTime(state.time)}，再试一次。`;
    ui.statTime.textContent = formatTime(state.time);
    ui.statKills.textContent = String(state.kills);
    ui.statDealt.textContent = String(Math.round(state.damageDealt));
    ui.statTaken.textContent = String(Math.round(state.damageTaken));
    ui.statDifficulty.textContent = difficulty.name;
    ui.statLevel.textContent = level.name;
    const tutorial = getTutorialData();
    const showTutorialNote = Boolean(tutorial && tutorial.postRunPending && !tutorial.postRunDismissed);
    setHidden(ui.resultTutorialNote, !showTutorialNote);
    if (showTutorialNote) {
      ui.resultTutorialNote.textContent = '首次对局结束：回主菜单后，引导会带你看记录、图鉴、背包和制造台。';
    }
    const weapons = state.player ? state.player.weapons : [];
    const relicUnlockRows = state.runRelicUnlocks.map((id) => {
      const relic = getRelicById(id);
      return relic
        ? `<div class="result-damage-row relic-unlock-row"><span>解锁圣物</span><strong>${relic.name}</strong></div>`
        : '';
    }).join('');
    const acceptanceRow = state.runAcceptanceReward > 0
      ? `<div class="result-damage-row acceptance-reward-row"><span>验收标准 · 清场完成×${state.runAcceptanceStacks}</span><strong>+${state.runAcceptanceReward} 社区货币</strong></div>`
      : '';
    ui.resultDamage.innerHTML = weapons.map((weapon) => (
      `<div class="result-damage-row"><span>${weapon.name} Lv${weapon.level}</span><strong>${Math.round(state.damageByWeapon[weapon.id] || 0)}</strong></div>`
    )).join('') + acceptanceRow + relicUnlockRows;
    state.noticeTimer = 0;
    state.noticeQueue = [];
    setHidden(ui.runToast, true);
    setHidden(ui.ruinStatus, true);
    setHidden(ui.eventStatus, true);
    setHidden(ui.blessingSelect, true);
    setHidden(ui.result, false);
    syncTutorialTip();
  }

  // ============================================================
  // 玩家
  // ============================================================

  function createPlayer() {
    const selectedRelics = getSelectedRelics();
    const hasRelic = (id) => selectedRelics.some((relic) => relic.id === id);
    const bonusHp = selectedRelics.reduce((sum, relic) => sum + (relic.hp || 0), 0);
    const bonusRegen = selectedRelics.reduce((sum, relic) => sum + (relic.regen || 0), 0);
    const contactFlat = selectedRelics.reduce((sum, relic) => sum + (relic.contactFlat || 0), 0);
    const damageCap = selectedRelics.reduce((best, relic) => (
      relic.damageCap === undefined ? best : Math.min(best, relic.damageCap)
    ), Infinity);
    const iframeBonus = hasRelic('dogGold') ? 0.1 : 0;
    const scarf = hasRelic('scarf');
    const hasFalseSerpent = hasRelic('falseSerpent');
    const staminaScale = hasFalseSerpent ? 2 : 1;
    const staminaBonus = hasRelic('memorialCoat') ? -20 : 0;
    const conversionRelic = hasRelic('iceCrystal')
      ? 'ice'
      : hasRelic('inkBall')
        ? 'poison'
        : null;

    const maxHp = PLAYER.baseHp + bonusHp;
    const selectedWeapons = getSelectedWeapons();
    const starCoreLevel = selectedWeapons.some((weapon) => weapon.id === 'starCoreArmor')
      ? getWeaponLevel('starCoreArmor')
      : 0;
    const starCoreHpBonus = starCoreLevel >= 3 ? 5 : 0;
    const totalMaxHp = maxHp + starCoreHpBonus;
    const moveSpeedMultiplier = (1 + selectedWeapons.reduce(
      (sum, weapon) => sum + (weapon.passiveMoveSpeed || 0),
      0
    )) * (hasRelic('acidArmor') ? 0.92 : 1);
    const focusCrownMultiplier = hasRelic('focusCrown')
      ? 1 + 0.15 * Math.max(0, 3 - selectedRelics.length) : 1;
    const hasRabbit = selectedWeapons.some((weapon) => weapon.id === 'rabbit');
    const hasBareHand = selectedWeapons.some((weapon) => weapon.id === 'bareHand');
    const bareHandLevel = getWeaponLevel('bareHand');

    return {
      x: WORLD.w / 2,
      y: WORLD.h / 2,
      r: PLAYER.radius,
      hp: totalMaxHp,
      maxHp: totalMaxHp,
      lastHp: totalMaxHp,
      bloodGloryCooldown: 0,
      stamina: (PLAYER.staminaMax + staminaBonus) * staminaScale,
      staminaMax: (PLAYER.staminaMax + staminaBonus) * staminaScale,
      staminaDelay: 0,
      invuln: 0,
      slowTimer: 0,
      slowFactor: 1,
      auraSlowFactor: 1,
      undergroundSlowFactor: 1,
      blindTimer: 0,
      confusionTimer: 0,
      poisonTicks: 0,
      poisonTimer: 0,
      regen: PLAYER.baseRegen + bonusRegen,
      blessingDamageReduction: 0,
      runSpeed: PLAYER.runSpeed + (scarf ? 0.4 : 0),
      staminaRegen: (PLAYER.staminaRegen + (scarf ? 2 : 0)) * staminaScale,
      staminaDrain: PLAYER.staminaDrain * staminaScale,
      hasFalseSerpent,
      hasCalmNightLight: hasRelic('calmNightLight'),
      hasRitualCandle: hasRelic('ritualCandle'),
      hasWishingStar: hasRelic('wishingStar'),
      wishingStarTimer: 120,
      hasSpinachCan: hasRelic('spinachCan'),
      spinachTimer: 120,
      hasFocusCrown: hasRelic('focusCrown'),
      focusCrownMultiplier,
      hasSlimeCandy: hasRelic('slimeCandy'),
      hasAcidArmor: hasRelic('acidArmor'),
      hasZenShield: hasRelic('zenShield'),
      hasFrostSuppression: hasRelic('frostSuppression'),
      hasAcceptanceTest: hasRelic('acceptanceTest'),
      acceptanceStacks: 0,
      acceptanceTimer: 30,
      hasFalseAdvertising: hasRelic('falseAdvertising'),
      hasBulletScreen: hasRelic('bulletScreen'),
      danmakuDamageCooldown: 0,
      danmakuWarningTimer: 0,
      danmakuWarningBurstDone: false,
      staminaFullAnnounced: false,
      staminaEmptyAnnounced: false,
      lowHpDanmakuAnnounced: false,
      hasPorcelainDisc: hasRelic('porcelainDisc'),
      hasOddSoup: hasRelic('oddSoup'),
      oddSoupTimer: 2,
      hasPineappleSlice: hasRelic('pineappleSlice'),
      hasHeartburnLiquor: hasRelic('heartburnLiquor'),
      heartburnLiquorTimer: 1,
      hasFishboneKnife: hasRelic('fishboneKnife'),
      fishboneKnifeTimer: 2,
      burnImmune: hasRelic('coldBaby'),
      hasBrokenEncounter: hasRelic('brokenEncounter'),
      hasSweetChiliSauce: hasRelic('sweetChiliSauce'),
      hasMagicCake: hasRelic('magicCake'),
      hasGrotesqueCell: hasRelic('grotesqueCell'),
      grotesqueCellReady: true,
      hasGuestInvite: hasRelic('guestInvite'),
      hasLv999Cassette: hasRelic('lv999Cassette'),
      hasBanquetMask: hasRelic('banquetMask'),
      hasMemorialCoat: hasRelic('memorialCoat'),
      hasEngineeringGuide: hasRelic('engineeringGuide'),
      isMoving: false,
      contactFlat,
      damageCap,
      iframeBonus,
      moveSpeedMultiplier,
      relicIds: selectedRelics.map((relic) => relic.id),
      reviveAvailable: hasRelic('slimeCore'),
      damageConversion: conversionRelic,
      fullHpReduction: hasRelic('vineShield') ? 0.5 : 0,
      lowHpAmp: hasRelic('lizardTooth') ? 1.25 : 1,
      hasDebuffShield: hasRelic('spellArmor'),
      debuffShieldCooldown: 0,
      hasVictoryGem: hasRelic('victoryGem'),
      victoryGemTimer: hasRelic('victoryGem') ? 12 : 0,
      hasWitheringRose: hasRelic('witheringRose'),
      witheringRoseTimer: 6,
      hasDarkSpear: hasRelic('darkSpear'),
      darkSpearTimer: 4,
      darkSpearBuffTimer: 0,
      hasThornTotem: hasRelic('thornTotem'),
      hasLeapingScale: hasRelic('leapingScale'),
      leapingScaleTimer: 6,
      hasNurtureStone: hasRelic('nurtureStone'),
      nurtureStoneCooldown: 0,
      hasGoldenShell: hasRelic('goldenShell'),
      goldenShellStacks: 0,
      hasOtherShoreReef: hasRelic('otherShoreReef'),
      goldenHp: 0,
      hasEntangleOrb: hasRelic('entangleOrb'),
      entangleOrbUsed: false,
      hasUnderworldAxe: hasRelic('underworldAxe'),
      hasSoulWoodArmor: hasRelic('soulWoodArmor'),
      soulWoodArmorUsed: false,
      soulWoodArmorTimer: 0,
      hasKarmaFruit: hasRelic('karmaFruit'),
      hasSpearSpirit: hasRelic('spearSpirit'),
      hasCrossbowSpirit: hasRelic('crossbowSpirit'),
      crossbowSpiritTimer: 1,
      hasMutationCell: hasRelic('mutationCell'),
      mutationCellBuffTimer: 0,
      hasOscillationSpirit: hasRelic('oscillationSpirit'),
      oscillationShield: false,
      oscillationTimer: 10,
      hasIronCarapace: hasRelic('ironCarapace'),
      hasElementPearl: hasRelic('elementPearl'),
      hasPhantomOrb: hasRelic('phantomOrb'),
      phantomCooldown: 0,
      phantomContactTimer: 0,
      currentMoveSpeed: 0,
      actualMoveSpeed: 0,
      hasRelicJewelry: hasRelic('relicJewelry'),
      hasFruitBag: hasRelic('fruitBag'),
      fruitBagUsed: false,
      hasCorruptedShell: hasRelic('corruptedShell'),
      hasMysticCell: hasRelic('mysticCell'),
      starArmorActive: false,
      hasRegenDish: hasRelic('regenDish'),
      hasGauzeShield: hasRelic('gauzeShield'),
      gauzeLayers: 0,
      gauzeTimer: 5,
      hasWondrousVineRock: hasRelic('wondrousVineRock'),
      vineRockTimer: 0,
      vineRockCooldown: 0,
      hasWitheredNucleus: hasRelic('witheredNucleus'),
      hasFertileNucleus: hasRelic('fertileNucleus'),
      fertileBlessing: 0,
      fertileLastHp: totalMaxHp,
      whiteBlades: 0,
      whiteBladeMax: hasBareHand ? 1 + (bareHandLevel >= 3 ? 1 : 0) : 0,
      whiteBladeTimer: hasBareHand ? (bareHandLevel >= 1 ? 6 : 7) : 0,
      thermalSpeedBonus: 0,
      rodSpeedTimer: 0,
      experienceGrowth: false,
      fruitSpeedBonus: 0,
      standoffSpeedTimer: 0,
      waterShurikenSpeedTimer: 0,
      shardPlateSpeedTimer: 0,
      cheatCooldown: 0,
      cheatSpeedTimer: 0,
      deathSpeedBonus: 0,
      diceShield: false,
      experienceShield: 0,
      necroSpeedBonus: 0,
      balloonFlightTimer: 0,
      balloonSpeedTimer: 0,
      heldWeaponIndex: -1,
      facing: { x: 0, y: 1 },
      afterimages: [],
      afterimageTimer: 0,
      afterimageDistance: 0,
      afterimageX: null,
      afterimageY: null,
      trailAlpha: 0,
      weapons: selectedWeapons.map((weapon, index) => {
        const level = getWeaponLevel(weapon.id);
        return {
          ...weapon,
          key: String(index + 1),
          level,
          activeUnlocked: (weapon.activeUnlockLevel || 0) <= level,
          timer: 0,
          activeTimer: 0,
          activeCooldown: 0,
          batTickAccum: 0,
          elementMode: 'ice',
          monkeySpawnTimer: 0,
          monkeyFrenzyTimer: 0,
          monkeyInitialized: false,
          bloodTickTimer: 0,
          placeTimer: 0,
          targetId: null,
          stacks: 0,
          bitePulse: 0,
          tickTimer: 0.5,
          chargeTimer: 0,
          charged: false,
          focusMode: false,
          strongMode: false,
          resting: false,
          switchCooldown: 0,
          attackCount: 0,
          bombs: weapon.id === 'musicBomb' && level >= 3 ? 2 : 0,
          musicPlacementCount: 0,
          bombTimer: weapon.id === 'musicBomb' ? (level >= 1 ? 4.8 : 5.6) : 0,
          heat: 0,
          heatGainTimer: 0.5,
          heatFullTimer: 0.5,
          refundTimer: 0,
          refundHeat: 0,
          prepTimer: 0,
          spareMines: 0,
          autoMineTimer: 1.6,
          passiveMineCooldown: 0,
          fastMode: false,
          orbs: 0,
          orbTimer: 0.5,
          growthMode: false,
          buildTimer: 0,
          building: false,
          activeShots: 0,
          shotTimer: 0,
          activeDir: 0,
          knifeTimer: 0,
          cartMode: false,
          cartSwitchCooldown: 0,
          nutrition: getWeaponLevel('fruitStaff') >= 1 ? 30 : 0,
          growMode: true,
          fruitTimer: 0.5,
          lowNutritionCooldown: 0,
          rampTimer: 0,
          rampTargetId: null,
          focusDamage: weapon.id === 'focusGauntlet' ? 15 : 0,
          punchPulse: 0,
          punchSide: 1,
          punchX: 0,
          punchY: 0,
          punchAngle: 0,
          channelTimer: 0,
          channelHp: 0,
          standoffTimer: 0,
          standoffTick: 0,
          candyTimer: 0,
          candyActiveTimer: 0,
          deathValue: getWeaponLevel('deathKnife') >= 1 ? 60 : 0,
          deathAmp: false,
          patchTimer: 0.5,
          bloodHealCooldown: 0,
          bloodBuffTimer: 0,
          cheatTimer: 0,
          cheatTargetId: null,
          farMode: false,
          lastRoll: 0,
          souls: 0,
          entrySummoned: false,
          spikeMode: 'random',
          durianMode: 'nearest',
          lastStacks: 0,
          balloonCharging: false,
          balloonHoldTimer: 0,
          frostCharging: false,
          frostChargeTimer: 0,
          frostNuclei: 0,
          outlawPierceReady: false,
          flightTimer: 0,
          autoPuffTimer: 2,
          sprayTimer: 0,
          fleshStacks: weapon.id === 'fleshPillar' && level >= 1 ? 5 : 0,
          fleshSwingTimer: 0,
          hpTimer: 4.8,
          returnCount: 0,
          myceliumStacks: weapon.id === 'corruptedMushroom' && level >= 3 ? 5 : 0,
          passwordSlots: weapon.id === 'oscillationSafe'
            ? Array.from({ length: 4 }, () => 'ABCD'[Math.floor(gameRandom() * 4)])
            : [],
          passwordTarget: weapon.id === 'oscillationSafe'
            ? Array.from({ length: 4 }, () => 'ABCD'[Math.floor(gameRandom() * 4)])
            : [],
          passwordTimer: 1,
          safeOpened: false,
          coinTimer: 0,
          waterEssence: weapon.id === 'waterShuriken' && level >= 2 ? 1 : 0,
          waterEssenceTimer: 60,
          giantTimer: 0,
          giantAngle: 0,
          aromaPassiveTimer: weapon.id === 'aromaTornado' ? 40 : 0
        };
      }),
      rabbits: hasRabbit
        ? Array.from({ length: 1 + (getWeaponLevel('rabbit') >= 1 ? 1 : 0) }, (_, index) => ({
            x: WORLD.w / 2 + (index === 0 ? 0 : 0.6),
            y: WORLD.h / 2 + 0.8,
            r: 0.3,
            timer: 0,
            dash: null
          }))
        : [],
    };
  }

  function syncMagicCakeRadius() {
    const player = state.player;
    if (!player || !player.hasMagicCake) return;
    player.r = player.hp > 0 && player.hp < player.maxHp * 0.5
      ? PLAYER.radius * 0.5
      : PLAYER.radius;
  }

  function updatePlayer(dt) {
    const player = state.player;
    if (!player) return;
    let moveX = state.input.movementLock
      ? 0
      : (state.input.right ? 1 : 0) - (state.input.left ? 1 : 0);
    let moveY = state.input.movementLock
      ? 0
      : (state.input.down ? 1 : 0) - (state.input.up ? 1 : 0);
    let moveIntensity = 1;
    const stickActive = !state.input.movementLock
      && state.input.stickActive
      && state.input.stickMagnitude > 0.12;
    if (stickActive) {
      moveX = state.input.stickX;
      moveY = state.input.stickY;
      moveIntensity = clamp(state.input.stickMagnitude, 0, 1);
    }
    if (player.confusionTimer > 0) {
      moveX = -moveX;
      moveY = -moveY;
    }
    const moving = stickActive ? moveIntensity > 0.12 : moveX !== 0 || moveY !== 0;
    player.isMoving = moving;

    if (moving) {
      const length = Math.hypot(moveX, moveY) || 1;
      moveX /= length;
      moveY /= length;
      player.facing.x = moveX;
      player.facing.y = moveY;
    }

    if (player.slowTimer > 0) {
      player.slowTimer = Math.max(0, player.slowTimer - dt);
      if (player.slowTimer === 0) player.slowFactor = 1;
    }

    let auraSlow = 1;
    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.auraSlow >= 1) continue;
      if (dist2(player.x, player.y, enemy.x, enemy.y) <= enemy.auraRange * enemy.auraRange) {
        auraSlow = Math.min(auraSlow, enemy.auraSlow);
      }
    }
    player.auraSlowFactor = auraSlow;

    let undergroundSlow = 1;
    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.type !== 'witheredVine') continue;
      if (dist2(player.x, player.y, enemy.x, enemy.y) <= 16) {
        undergroundSlow *= 0.8;
        enemy.vineSlowActive = true;
      } else {
        enemy.vineSlowActive = false;
      }
    }
    player.undergroundSlowFactor = undergroundSlow;

    const running = moving
      && (state.input.run || (stickActive && state.input.stickRun))
      && player.stamina > 0;
    const frostChargeSpeed = player.weapons.some((weapon) => (
      weapon.id === 'frostCannon' && weapon.level >= 2 && weapon.frostCharging
    ));
    const dramaWeapon = getPlayerWeapon('doubleDrama');
    const dramaRunBonus = running && state.dramaPuppet && dramaWeapon && dramaWeapon.level >= 2 ? 0.3 : 0;
    const baseSpeed = (
      running
        ? player.runSpeed + dramaRunBonus
        : PLAYER.walkSpeed + player.goldenShellStacks * 0.01
    ) + (player.hasBanquetMask ? Math.floor(getAliveEnemyCount() / 10) * 0.03 : 0);
    const speed = baseSpeed
      * player.slowFactor
      * player.moveSpeedMultiplier
      * player.auraSlowFactor
      * player.undergroundSlowFactor
      * (1 + player.thermalSpeedBonus)
      * (player.rodSpeedTimer > 0 ? 1.2 : 1)
      * (player.experienceGrowth ? 0.8 : 1)
      * (1 + player.fruitSpeedBonus)
      * (player.standoffSpeedTimer > 0 ? 1.2 : 1)
      * (player.cheatSpeedTimer > 0 ? 1.2 : 1)
      * (player.balloonSpeedTimer > 0 ? 1.25 : 1)
      * (1 + player.deathSpeedBonus)
      * (1 + player.necroSpeedBonus)
      * (player.waterShurikenSpeedTimer > 0 ? 2 : 1)
      * (player.shardPlateSpeedTimer > 0 ? 1.2 : 1)
      * (player.vineRockTimer > 0 && !running ? 1.5 : 1)
      * (player.hasHeartburnLiquor ? 1.2 : 1)
      * (player.hasMagicCake && player.hp < player.maxHp * 0.5 ? 1.12 : 1)
      * (player.starArmorActive ? 0.6 : 1)
      * (frostChargeSpeed ? 1.2 : 1)
      * getEventPlayerSpeedMultiplier();

    player.currentMoveSpeed = moving ? speed * moveIntensity : 0;
    player.displayMoveSpeed = speed;
    const beforeMoveX = player.x;
    const beforeMoveY = player.y;
    if (moving) {
      const step = speed * moveIntensity * dt;
      player.x = clamp(player.x + moveX * step, PLAYER.radius, WORLD.w - PLAYER.radius);
      player.y = clamp(player.y + moveY * step, PLAYER.radius, WORLD.h - PLAYER.radius);
    }
    if (state.eventState && state.eventState.wind) {
      player.x = clamp(player.x + state.eventState.wind.vx * dt, PLAYER.radius, WORLD.w - PLAYER.radius);
      player.y = clamp(player.y + state.eventState.wind.vy * dt, PLAYER.radius, WORLD.h - PLAYER.radius);
    }
    player.actualMoveSpeed = dt > 0
      ? Math.hypot(player.x - beforeMoveX, player.y - beforeMoveY) / dt
      : 0;

    updatePlayerAfterimages(player, dt);
    updatePlayerTrailAlpha(player, dt);

    if (running) {
      player.stamina = Math.max(0, player.stamina - player.staminaDrain * dt);
      player.staminaDelay = player.hasMemorialCoat ? 0 : PLAYER.staminaDelay;
    } else {
      player.staminaDelay = Math.max(0, player.staminaDelay - dt);
      if (player.staminaDelay === 0 && !isSunEventActive()) {
        player.stamina = Math.min(
          player.staminaMax,
          player.stamina + player.staminaRegen * getEventStaminaRegenMultiplier() * dt
        );
      }
    }

    player.invuln = Math.max(0, player.invuln - dt);
    player.debuffShieldCooldown = Math.max(0, player.debuffShieldCooldown - dt);
    player.rodSpeedTimer = Math.max(0, player.rodSpeedTimer - dt);
    player.standoffSpeedTimer = Math.max(0, player.standoffSpeedTimer - dt);
    player.cheatSpeedTimer = Math.max(0, player.cheatSpeedTimer - dt);
    player.cheatCooldown = Math.max(0, player.cheatCooldown - dt);
    player.balloonSpeedTimer = Math.max(0, player.balloonSpeedTimer - dt);
    player.blindTimer = Math.max(0, player.blindTimer - dt);
    player.confusionTimer = Math.max(0, player.confusionTimer - dt);
    player.phantomCooldown = Math.max(0, player.phantomCooldown - dt);
    player.phantomContactTimer = Math.max(0, player.phantomContactTimer - dt);
    player.bloodGloryCooldown = Math.max(0, player.bloodGloryCooldown - dt);
    player.waterShurikenSpeedTimer = Math.max(0, player.waterShurikenSpeedTimer - dt);
    player.shardPlateSpeedTimer = Math.max(0, player.shardPlateSpeedTimer - dt);
    player.vineRockTimer = Math.max(0, player.vineRockTimer - dt);
    player.vineRockCooldown = Math.max(0, player.vineRockCooldown - dt);

    if (player.hasVictoryGem && state.mode === 'playing') {
      player.victoryGemTimer -= dt;
      if (player.victoryGemTimer <= 0) {
        const targets = state.enemies.filter((enemy) => (
          isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 9
        ));
        if (targets.length > 0) {
          for (const enemy of targets) applyEnemyStun(enemy, 1);
          player.victoryGemTimer = 12;
        } else {
          player.victoryGemTimer = 0;
        }
      }
    }

    if (player.hasFertileNucleus) {
      const lostHp = Math.max(0, player.fertileLastHp - player.hp);
      if (lostHp > 0) {
        player.fertileBlessing = Math.min(20, player.fertileBlessing + lostHp * 0.2);
      }
      player.fertileLastHp = player.hp;
      if (player.hp > 0 && player.hp < 15 && player.fertileBlessing > 0) {
        const heal = Math.min(player.fertileBlessing, player.maxHp - player.hp);
        if (heal > 0) {
          player.hp += heal;
          addDamageNumber(player.x, player.y - 0.8, `丰饶赐福 +${formatNumber(heal)}`, '#b8f58a');
        }
        player.fertileBlessing = 0;
      }
    }

    if (player.hp > 0 && player.hp < player.maxHp) {
      const dishBonus = player.hasRegenDish && player.hp < 30 ? 0.4 : 0;
      const undertakerRegen = player.weapons.some(
        (weapon) => weapon.id === 'undertaker' && weapon.level >= 3
      ) ? 0.2 : 0;
      const bloodGloryRegen = player.weapons.some(
        (weapon) => weapon.id === 'bloodGlory' && weapon.level >= 3
      ) && player.hp < 30 ? 0.2 : 0;
      const naturalRegen = player.regen * getEventHealthRegenMultiplier();
      player.hp = Math.min(
        player.maxHp,
        player.hp + (naturalRegen + dishBonus + undertakerRegen + bloodGloryRegen) * dt
      );
    }

    if (player.poisonTicks > 0) {
      player.poisonTimer -= dt;
      if (player.poisonTimer <= 0) {
        player.poisonTicks -= 1;
        player.poisonTimer += 1;
        damagePlayer(1, 'poison');
      }
    }

    syncMagicCakeRadius();
    if (player.hasGrotesqueCell && player.hp >= player.maxHp - 0.001) {
      player.grotesqueCellReady = true;
    }
  }

  function updateRelicEffects(dt) {
    const player = state.player;
    if (!player) return;

    player.nurtureStoneCooldown = Math.max(0, player.nurtureStoneCooldown - dt);
    player.soulWoodArmorTimer = Math.max(0, player.soulWoodArmorTimer - dt);
    player.darkSpearBuffTimer = Math.max(0, player.darkSpearBuffTimer - dt);
    player.mutationCellBuffTimer = Math.max(0, player.mutationCellBuffTimer - dt);

    if (player.hasOddSoup) {
      player.oddSoupTimer -= dt;
      if (player.oddSoupTimer <= 0) {
        player.oddSoupTimer += 1;
        const candidates = [];
        forEachPlayerCreation((kind, ref) => {
          if (ref === player || !Number.isFinite(ref.maxHp) || ref.hp >= ref.maxHp - 0.001) return;
          if (dist2(player.x, player.y, ref.x, ref.y) > 25) return;
          candidates.push(ref);
        });
        if (candidates.length > 0) {
          const ally = candidates[Math.floor(gameRandom() * candidates.length)];
          ally.hp = Math.min(ally.maxHp, ally.hp + 1);
          addDamageNumber(ally.x, ally.y - 0.5, '+1', '#9ff0b0');
          addEffect({
            kind: 'chicken',
            x: ally.x,
            y: ally.y - 0.2,
            life: 0.5,
            maxLife: 0.5
          });
        }
      }
    }

    if (player.hasFishboneKnife) {
      player.fishboneKnifeTimer -= dt;
      if (player.fishboneKnifeTimer <= 0) {
        player.fishboneKnifeTimer += 2;
        const target = nearestEnemy(player.x, player.y, 2.5);
        if (target) {
          damageEnemy(target, 20, 'physical', false, 'fishboneKnife', { spike: true });
          if (!target.dead) applyEnemyStun(target, 0.6);
          addEffect({
            kind: 'ring',
            x: target.x,
            y: target.y,
            r: 0.65,
            life: 0.22,
            maxLife: 0.22,
            color: '#f4ead8'
          });
        }
      }
    }

    if (player.hasHeartburnLiquor && state.time >= 300) {
      player.heartburnLiquorTimer -= dt;
      if (player.heartburnLiquorTimer <= 0) {
        player.heartburnLiquorTimer += 1;
        if (gameRandom() < 0.05) applyBurn('player', player);
      }
    }

    if (player.hasAcceptanceTest) {
      player.acceptanceTimer -= dt;
      if (player.acceptanceTimer <= 0) {
        player.acceptanceTimer += 30;
        const nearbyEnemy = state.enemies.some((enemy) => (
          !enemy.dead &&
          dist2(player.x, player.y, enemy.x, enemy.y) <= 25
        ));
        if (!nearbyEnemy) {
          player.acceptanceStacks += 1;
          addDamageNumber(
            player.x,
            player.y - 0.85,
            `清场完成 ×${player.acceptanceStacks}`,
            '#ffe66d',
            1
          );
        }
      }
    }

    if (player.hasWishingStar) {
      player.wishingStarTimer -= dt;
      if (player.wishingStarTimer <= 0) {
        player.wishingStarTimer = 120;
        if (player.hp > 0 && player.hp < player.maxHp) {
          player.hp = player.maxHp;
          addDamageNumber(player.x, player.y - 0.85, '祈愿星星 · 生命回满', '#ffe89a');
          addEffect({
            kind: 'ring',
            x: player.x,
            y: player.y,
            r: 1.1,
            life: 0.45,
            maxLife: 0.45,
            color: '#ffe89a'
          });
        }
      }
    }

    if (player.hasSpinachCan) {
      player.spinachTimer -= dt;
      if (player.spinachTimer <= 0) {
        player.spinachTimer = 120;
        if (player.stamina < player.staminaMax) {
          player.stamina = player.staminaMax;
          addDamageNumber(player.x, player.y - 0.85, '菠菜罐头 · 体力回满', '#b8f58a');
        }
      }
    }

    if (player.hasGauzeShield) {
      player.gauzeTimer -= dt;
      if (player.gauzeTimer <= 0) {
        player.gauzeTimer += 5;
        if (player.gauzeLayers < 3) {
          player.gauzeLayers += 1;
          addDamageNumber(player.x, player.y - 0.8, `灵纱 ${player.gauzeLayers}/3`, '#d8e8ff');
        }
      }
    }

    if (player.hasWitheredNucleus) {
      for (const enemy of state.enemies) {
        if (!isEnemyTargetable(enemy)) continue;
        enemy.witheredNucleusCooldown = Math.max(0, (enemy.witheredNucleusCooldown || 0) - dt);
        if (enemy.witheredNucleusCooldown > 0) continue;
        const contactDistance = player.r + enemy.r + 0.08;
        if (dist2(player.x, player.y, enemy.x, enemy.y) > contactDistance * contactDistance) continue;
        enemy.witheredNucleusCooldown = 1;
        damageEnemy(enemy, 20, 'energy', true, 'witheredNucleus');
        addEffect({
          kind: 'ring',
          x: player.x,
          y: player.y,
          r: 0.55,
          life: 0.16,
          maxLife: 0.16,
          color: '#a9e6a0'
        });
      }
    }

    if (player.hasOscillationSpirit && !player.oscillationShield) {
      player.oscillationTimer -= dt;
      if (player.oscillationTimer <= 0) {
        player.oscillationShield = true;
        player.oscillationTimer = 7;
        addDamageNumber(player.x, player.y - 0.8, '灵体护盾', '#9fd8ff');
      }
    }

    if (player.hasCrossbowSpirit && player.balloonFlightTimer <= 0) {
      player.crossbowSpiritTimer -= dt;
      if (player.crossbowSpiritTimer <= 0) {
        player.crossbowSpiritTimer = 1;
        const target = nearestEnemy(player.x, player.y, Infinity);
        if (target) {
          const angle = Math.atan2(target.y - player.y, target.x - player.x);
          state.projectiles.push({
            kind: 'relicBolt',
            x: player.x,
            y: player.y,
            vx: Math.cos(angle) * 6,
            vy: Math.sin(angle) * 6,
            life: 2,
            r: 0.1,
            damage: 7,
            pierce: 3,
            hitIds: new Set(),
            dead: false
          });
        }
      }
    }

    if (player.hasPhantomOrb && player.phantomCooldown <= 0 && player.currentMoveSpeed > 0) {
      const hits = state.enemies.filter((enemy) => (
        isEnemyTargetable(enemy) &&
        dist2(player.x, player.y, enemy.x, enemy.y) <= (player.r + enemy.r) ** 2
      ));
      if (hits.length > 0) {
        player.phantomCooldown = 15;
        player.phantomContactTimer = 0.12;
        const damage = player.currentMoveSpeed * 20;
        for (const enemy of hits) {
          damageEnemy(enemy, damage, 'physical', false, 'phantomOrb');
          if (!enemy.dead) {
            applyEnemyKnockback(enemy, 2, Math.atan2(enemy.y - player.y, enemy.x - player.x));
          }
        }
        addEffect({
          kind: 'phantomBurst',
          x: player.x,
          y: player.y,
          angle: Math.atan2(player.facing.y, player.facing.x),
          life: 0.42,
          maxLife: 0.42
        });
      }
    }

    if (player.hasThornTotem) {
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        if (dist2(player.x, player.y, enemy.x, enemy.y) <= 16) {
          applyEnemySlow(enemy, 0.9, 0.15, 'thornTotem');
        }
      }
    }

    if (player.hasLeapingScale) {
      player.leapingScaleTimer -= dt;
      if (player.leapingScaleTimer <= 0) {
        player.leapingScaleTimer = 6;
        healFriendlyUnits(1);
      }
    }

    if (player.hasWitheringRose) {
      player.witheringRoseTimer -= dt;
      if (player.witheringRoseTimer <= 0) {
        player.witheringRoseTimer = 6;
        const lethalBefore = player.hp <= 1;
        damagePlayer(1, 'true', true, true);
        if (!lethalBefore && player.hp > 0 && state.mode === 'playing') {
          const target = highestHpEnemyWithin(player.x, player.y, Infinity);
          if (target) damageEnemy(target, 80, 'energy', true, 'witheringRose');
        }
      }
    }

    if (player.hasDarkSpear) {
      player.darkSpearTimer -= dt;
      if (player.darkSpearTimer <= 0) {
        player.darkSpearTimer = 4;
        const lethalBefore = player.hp <= 1;
        damagePlayer(1, 'true', true, true);
        if (!lethalBefore && player.hp > 0 && state.mode === 'playing') {
          player.darkSpearBuffTimer = 3;
        }
      }
    }
  }

  function spawnBossWarningDanmaku() {
    const text = gameRandom() < 0.7 ? '前方高能' : pickDanmakuLine('bossWarning');
    addDanmaku(text, { warning: true, category: 'bossWarning' });
  }

  function triggerDamageDanmaku() {
    const player = state.player;
    if (!player || !player.hasBulletScreen || player.danmakuDamageCooldown > 0) return;
    player.danmakuDamageCooldown = 0.5;
    addDanmaku(pickDanmakuLine('damage'), { category: 'damage' });
  }

  function triggerKillDanmaku(enemy) {
    const player = state.player;
    if (!player || !player.hasBulletScreen || !enemy) return;
    if (enemy.isBoss) {
      addDanmaku(pickDanmakuLine('bossKill'), { category: 'bossKill', size: 20 });
      return;
    }
    if (gameRandom() >= 0.1) return;
    const pool = enemy.isElite
      ? [...DANMAKU_LINES.kill, ...DANMAKU_LINES.eliteKill]
      : DANMAKU_LINES.kill;
    const text = pool[Math.floor(gameRandom() * pool.length)];
    addDanmaku(text, { category: enemy.isElite ? 'eliteKill' : 'kill' });
  }

  function updateBulletScreenEffects(dt) {
    const player = state.player;
    if (!player) return;
    player.danmakuDamageCooldown = Math.max(0, player.danmakuDamageCooldown - dt);
    if (!player.hasBulletScreen) return;

    const level = getLevelConfig();
    const warningStart = level.boss.time - 10;
    if (!state.bossSpawned && state.time >= warningStart && state.time < level.boss.time) {
      if (!player.danmakuWarningBurstDone) {
        player.danmakuWarningBurstDone = true;
        player.danmakuWarningTimer = 0.6;
        for (let i = 0; i < 5; i += 1) spawnBossWarningDanmaku();
      } else {
        player.danmakuWarningTimer -= dt;
        if (player.danmakuWarningTimer <= 0) {
          player.danmakuWarningTimer += 0.6;
          spawnBossWarningDanmaku();
          spawnBossWarningDanmaku();
        }
      }
    }

    const fullStamina = player.stamina >= player.staminaMax - 0.001;
    if (!fullStamina) {
      player.staminaFullAnnounced = false;
    } else if (!player.staminaFullAnnounced) {
      player.staminaFullAnnounced = true;
      addDanmaku(pickDanmakuLine('staminaFull'), { category: 'staminaFull' });
    }

    if (player.stamina > player.staminaMax * 0.2) {
      player.staminaEmptyAnnounced = false;
    } else if (player.stamina <= 0.001 && !player.staminaEmptyAnnounced) {
      player.staminaEmptyAnnounced = true;
      addDanmaku(pickDanmakuLine('staminaEmpty'), { category: 'staminaEmpty' });
    }

    if (player.hp > player.maxHp * 0.35) {
      player.lowHpDanmakuAnnounced = false;
    }
    if (player.hp > 0 && player.hp <= player.maxHp * 0.25 && !player.lowHpDanmakuAnnounced) {
      player.lowHpDanmakuAnnounced = true;
      addDanmaku(pickDanmakuLine('lowHp'), { category: 'lowHp' });
    }
  }

  function healFriendlyUnits(amount) {
    const player = state.player;
    if (!player) return;
    player.hp = Math.min(player.maxHp, player.hp + amount);
    if (state.undeadGuard && !state.undeadGuard.dead) {
      state.undeadGuard.hp = Math.min(state.undeadGuard.maxHp, state.undeadGuard.hp + amount);
    }
    for (const launcher of state.launchers) {
      if (!launcher.dead) launcher.hp = Math.min(launcher.maxHp, launcher.hp + amount);
    }
    for (const bomb of state.bombs) {
      if (!bomb.dead) bomb.hp = Math.min(bomb.maxHp, bomb.hp + amount);
    }
    for (const rod of state.rods) {
      rod.hp = Math.min(rod.maxHp, rod.hp + amount);
    }
    for (const chimera of state.chimeras) {
      if (!chimera.dead) chimera.hp = Math.min(chimera.maxHp, chimera.hp + amount);
    }
  }

  function tryPlayerDebuff() {
    const player = state.player;
    if (!player || player.balloonFlightTimer > 0 || player.soulWoodArmorTimer > 0) return false;
    if (!player.hasDebuffShield || player.debuffShieldCooldown > 0) return true;
    player.debuffShieldCooldown = 15;
    addDamageNumber(player.x, player.y - 0.75, '抵御', '#9be7ff');
    return false;
  }

  function onPlayerDebuff() {
    const player = state.player;
    if (!player || !player.hasMysticCell || player.hp <= 0) return;
    player.hp = Math.min(player.maxHp, player.hp + 2);
    addDamageNumber(player.x, player.y - 0.7, '+2', '#b7f0c8');
  }

  function playerDebuffDuration(duration) {
    const player = state.player;
    return player && player.hasMysticCell ? duration * 0.5 : duration;
  }

  function applyPlayerSlow(factor, duration) {
    const player = state.player;
    if (!player || !tryPlayerDebuff()) return;
    player.slowTimer = Math.max(player.slowTimer, playerDebuffDuration(duration));
    player.slowFactor = Math.min(player.slowFactor, factor);
    onPlayerDebuff();
  }

  function applyPlayerPoison() {
    const player = state.player;
    if (!player || !tryPlayerDebuff()) return;
    player.poisonTicks = player.hasMysticCell ? 2 : 3;
    player.poisonTimer = 1;
    onPlayerDebuff();
  }

  function applyPlayerBlind(duration) {
    const player = state.player;
    if (!player || !tryPlayerDebuff()) return;
    player.blindTimer = Math.max(player.blindTimer, playerDebuffDuration(duration));
    onPlayerDebuff();
  }

  function applyPlayerConfusion(duration) {
    const player = state.player;
    if (!player || !tryPlayerDebuff()) return;
    player.confusionTimer = Math.max(player.confusionTimer, playerDebuffDuration(duration));
    onPlayerDebuff();
  }

  function trySoulWoodArmorRevive() {
    const player = state.player;
    if (!player || !player.hasSoulWoodArmor || player.soulWoodArmorUsed) return false;
    player.soulWoodArmorUsed = true;
    player.hp = player.maxHp;
    player.soulWoodArmorTimer = 5;
    player.invuln = 5;
    player.slowTimer = 0;
    player.slowFactor = 1;
    player.poisonTicks = 0;
    player.poisonTimer = 0;
    player.blindTimer = 0;
    player.confusionTimer = 0;
    for (const enemy of state.enemies) {
      if (!enemy.dead) enemy.hp = enemy.maxHp;
    }
    afterPlayerRevive();
    addDamageNumber(player.x, player.y - 0.65, '灵魂木甲 生效', '#ffe6a6');
    return true;
  }

  function tryUndertakerTombstoneRevive() {
    const player = state.player;
    const weapon = player ? getPlayerWeapon('undertaker') : null;
    if (!player || !weapon || !state.tombstone) return false;
    const tombstone = state.tombstone;
    state.tombstone = null;
    player.x = tombstone.x;
    player.y = tombstone.y;
    player.hp = Math.min(player.maxHp, weapon.level >= 2 ? 30 : 20);
    player.invuln = 1.2;
    player.slowTimer = 0;
    player.slowFactor = 1;
    player.poisonTicks = 0;
    player.poisonTimer = 0;
    player.blindTimer = 0;
    player.confusionTimer = 0;
    weapon.returnCount += 1;
    afterPlayerRevive();
    addDamageNumber(player.x, player.y - 0.7, `返渡复活 ${player.hp}HP`, '#c9a7ff');
    showRunNotice(`送葬人 · 返渡复活（返渡值 ${weapon.returnCount}）`, '#c9a7ff', 3, true);
    return true;
  }

  function triggerNurtureStone() {
    const player = state.player;
    if (!player || !player.hasNurtureStone || player.nurtureStoneCooldown > 0 || player.hp <= 0) return;
    player.nurtureStoneCooldown = 12;
    player.hp = Math.min(player.maxHp, player.hp + 3);
    addDamageNumber(player.x, player.y - 0.7, '+3', '#9bf0b0');
  }

  function afterPlayerRevive() {
    const player = state.player;
    if (!player) return;
    if (player.hasEntangleOrb && !player.entangleOrbUsed) {
      player.entangleOrbUsed = true;
      player.maxHp *= 1.5;
      player.hp = Math.min(player.maxHp, player.hp * 1.5);
      addDamageNumber(player.x, player.y - 0.8, '缠绕球 生效', '#c9a6ff');
    }
    player.goldenShellStacks = 0;
    if (player.hasBulletScreen) {
      addDanmaku(pickDanmakuLine('revive'), { category: 'revive' });
    }
  }

  function tryFruitBag(projectedHp = state.player ? state.player.hp : 0) {
    const player = state.player;
    if (!player || !player.hasFruitBag || player.fruitBagUsed) return false;
    if (projectedHp >= 15) return false;
    player.fruitBagUsed = true;
    player.hp = Math.min(player.maxHp, 30);
    player.invuln = Math.max(player.invuln, PLAYER.iframe);
    addDamageNumber(player.x, player.y - 0.8, '水果袋 +30', '#8fffc4');
    showRunNotice('水果袋发动 · 生命恢复至 30', '#8fffc4', 2.5);
    return true;
  }

  function handlePlayerHpLoss() {
    const player = state.player;
    if (!player || player.hp <= 0) return;

    if (player.hasBrokenEncounter && gameRandom() < 0.2) {
      state.progress.inventory.push('aftertaste');
      state.damageTaken += 1;
      player.hp = Math.max(0, player.hp - 1);
      addLootText(player.x, player.y, '回味 +1');
      addDamageNumber(player.x, player.y - 0.9, '-1', '#ff8398');
    }

    if (
      player.hasGrotesqueCell &&
      player.grotesqueCellReady &&
      player.hp > 0 &&
      player.hp < player.maxHp * 0.5
    ) {
      player.grotesqueCellReady = false;
      const oldX = player.x;
      const oldY = player.y;
      player.x = 1 + gameRandom() * (WORLD.w - 2);
      player.y = 1 + gameRandom() * (WORLD.h - 2);
      player.invuln = Math.max(player.invuln, 0.5);
      addEffect({
        kind: 'ring',
        x: oldX,
        y: oldY,
        r: 0.8,
        life: 0.3,
        maxLife: 0.3,
        color: '#c9a7ff'
      });
      addEffect({
        kind: 'ring',
        x: player.x,
        y: player.y,
        r: 0.9,
        life: 0.35,
        maxLife: 0.35,
        color: '#d9c8ff'
      });
      addDamageNumber(player.x, player.y - 0.8, '怪诞细胞', '#d9c8ff');
    }

    syncMagicCakeRadius();
  }

  function damagePlayer(amount, kind, isTrue = false, ignoreIframe = false, attacker = null) {
    const player = state.player;
    if (!player || state.mode !== 'playing' || player.hp <= 0) return false;
    if (state.invincible) return false;
    if (player.balloonFlightTimer > 0 || player.soulWoodArmorTimer > 0) return false;
    if (player.invuln > 0 && !ignoreIframe) return false;

    const originalDamage = Math.max(0, Number(amount) || 0);
    let damage = amount;
    if (player.starArmorActive) {
      damage *= 0.25;
    }
    if (damage > 0 && !isTrue && player.hasMutationCell) {
      const buffed = player.mutationCellBuffTimer > 0;
      damage *= 2;
      if (buffed) {
        damage *= 0.1;
      } else {
        player.mutationCellBuffTimer = 5;
      }
    }
    if (!isTrue && player.hp >= player.maxHp && player.fullHpReduction > 0) {
      damage *= 1 - player.fullHpReduction;
    }
    if (kind === 'contact') {
      damage = Math.max(0, damage - player.contactFlat);
    }
    if (player.hasZenShield && !player.isMoving) {
      damage *= 0.5;
    }
    if (player.gauzeLayers > 0) {
      damage *= 1 - player.gauzeLayers * 0.25;
    }
    const cooldownGuard = player.weapons.find(
      (weapon) => weapon.cooldownDamageReduction && weapon.activeCooldown > 0
    );
    if (cooldownGuard) {
      damage *= 1 - cooldownGuard.cooldownDamageReduction;
    }
    if (player.blessingDamageReduction > 0) {
      damage *= 1 - player.blessingDamageReduction;
    }
    if (damage > 0 && player.damageCap < Infinity) {
      damage = Math.min(damage, player.damageCap);
    }
    if (damage <= 0) return false;

    if (kind === 'contact' && player.phantomContactTimer > 0) {
      return false;
    }

    if (player.diceShield) {
      player.diceShield = false;
      addDamageNumber(player.x, player.y - 0.65, '骰盾', '#ffe66d');
      return true;
    }

    if (player.whiteBlades > 0 && kind === 'contact') {
      player.whiteBlades -= 1;
      const target = nearestEnemy(player.x, player.y, 8);
      if (target) {
        damageEnemy(target, damage * 25, 'physical', true, 'bareHand');
      }
      addDamageNumber(player.x, player.y - 0.65, '白刃', '#d9f3ff');
      return true;
    }

    if (kind === 'projectile') {
      const guard = state.undeadGuard;
      if (guard && !guard.dead) {
        damageUndeadGuard(guard, damage, isTrue);
        return true;
      }
    }

    if (player.experienceShield > 0 && damage > 0) {
      const absorbed = Math.min(player.experienceShield, damage);
      player.experienceShield = Math.max(0, player.experienceShield - absorbed);
      damage -= absorbed;
      state.damageTaken += absorbed;
      addDamageNumber(player.x, player.y - 0.65, `经验盾 ${formatNumber(absorbed)}`, '#a8ffb8');
      if (damage <= 0.0001) {
        player.invuln = Math.max(player.invuln, PLAYER.iframe + player.iframeBonus);
        triggerNurtureStone();
        return true;
      }
    }

    if (player.goldenHp > 0) {
      const absorbed = Math.min(player.goldenHp, damage);
      player.goldenHp -= absorbed;
      damage -= absorbed;
      state.damageTaken += absorbed;
      addDamageNumber(player.x, player.y - 0.65, `金血 ${formatNumber(absorbed)}`, '#ffd86b');
      if (damage <= 0.0001) {
        player.invuln = Math.max(player.invuln, PLAYER.iframe + player.iframeBonus);
        triggerNurtureStone();
        return true;
      }
    }

    if (player.hasOscillationSpirit && player.oscillationShield && damage > 0) {
      damage *= 0.5;
      player.oscillationShield = false;
      player.oscillationTimer = 10;
      addDamageNumber(player.x, player.y - 0.65, '灵体护盾', '#9fd8ff');
    }

    if (player.starArmorActive && originalDamage > 0 && damage > 0 && attacker) {
      const weapon = getStarCoreWeapon();
      const level = weapon ? weapon.level : 0;
      let source = attacker;
      if (source.wormHeadId) {
        source = state.enemies.find((enemy) => enemy.id === source.wormHeadId && !enemy.dead) || null;
      }
      if (source && !source.dead) {
        const multiplier = level >= 2 ? 10 : 8;
        damageEnemy(source, originalDamage * multiplier, 'physical', true, 'starCoreArmor');
        if (!source.dead) {
          const stunDuration = 0.8 * (level >= 1 ? 1.25 : 1);
          applyEnemyStun(source, stunDuration);
        }
        addEffect({
          kind: 'ring',
          x: source.x,
          y: source.y,
          r: 0.8,
          life: 0.2,
          maxLife: 0.2,
          color: '#ffe7a3'
        });
      }
    }

    if (player.hp - damage <= 0 && tryUndertakerTombstoneRevive()) {
      return true;
    }

    if (player.hp - damage < 15 && tryFruitBag(player.hp - damage)) {
      state.damageTaken += Math.max(0, damage);
      state.hitFlash = Math.max(state.hitFlash, 0.18);
      state.shake = Math.max(state.shake, 0.12);
      return true;
    }

    if (player.hp - damage <= 0 && trySoulWoodArmorRevive()) {
      return true;
    }

    if (player.hp - damage <= 0 && player.reviveAvailable) {
      player.reviveAvailable = false;
      player.hp = Math.ceil(player.maxHp / 2);
      player.invuln = 1;
      player.slowTimer = 0;
      player.slowFactor = 1;
      player.poisonTicks = 0;
      player.poisonTimer = 0;
      player.blindTimer = 0;
      player.confusionTimer = 0;
      afterPlayerRevive();
      addDamageNumber(player.x, player.y - 0.65, '复活', '#8fffc4');
      return true;
    }

    player.hp -= damage;
    state.damageTaken += damage;
    player.invuln = PLAYER.iframe + (player.iframeBonus || 0);
    tryTriggerSpikeMinePassive();
    state.hitFlash = Math.max(state.hitFlash, 0.18);
    state.shake = Math.max(state.shake, 0.12);
    if (window.GameAudio) GameAudio.sfx('hurt');
    addDamageNumber(player.x, player.y - 0.65, formatNumber(damage), '#ff8398');
    triggerDamageDanmaku();

    if (player.gauzeLayers > 0) {
      player.gauzeLayers -= 1;
      addDamageNumber(player.x, player.y - 0.95, `灵纱 ${player.gauzeLayers}/3`, '#d8e8ff');
    }
    if (player.hasWondrousVineRock && player.vineRockCooldown <= 0) {
      player.vineRockTimer = 2.5;
      player.vineRockCooldown = 10;
      addDamageNumber(player.x, player.y - 0.95, '蔓岩加速', '#c8f58d');
    }

    if (player.hp > 0) triggerNurtureStone();

    const cheat = player.weapons.find((weapon) => weapon.id === 'cheatCode');
    if (cheat && player.hp > 0 && player.cheatCooldown <= 0) {
      player.cheatCooldown = cheat.level >= 3 ? 25 : 30;
      player.invuln = Math.max(player.invuln, 3);
      if (cheat.level >= 3) player.cheatSpeedTimer = 3;
    }

    handlePlayerHpLoss();

    if (player.hp <= 0) {
      player.hp = 0;
      endRun(false);
    }
    return true;
  }

  // ============================================================
  // 武器
  // ============================================================

  function updateWeapons(dt) {
    const player = state.player;
    if (!player) return;

    if (player.balloonFlightTimer > 0) {
      for (const weapon of player.weapons) {
        if (weapon.id === 'balloonPump') updateBalloonPumpWeapon(weapon, dt);
      }
      return;
    }

    for (const weapon of player.weapons) {
      switch (weapon.id) {
        case 'arcane':
          updateArcaneWeapon(weapon, dt);
          break;
        case 'poisonBow':
          updatePoisonBowWeapon(weapon, dt);
          break;
        case 'rabbit':
          updateRabbitWeapon(weapon, dt);
          break;
        case 'springTrap':
          updateSpringTrapWeapon(weapon, dt);
          break;
        case 'piranha':
          updatePiranhaWeapon(weapon, dt);
          break;
        case 'immortalSword':
          updateImmortalSwordWeapon(weapon, dt);
          break;
        case 'musicBomb':
          updateMusicBombWeapon(weapon, dt);
          break;
        case 'thermalGun':
          updateThermalGunWeapon(weapon, dt);
          break;
        case 'spikeMine':
          updateSpikeMineWeapon(weapon, dt);
          break;
        case 'gravityBook':
          updateGravityBookWeapon(weapon, dt);
          break;
        case 'experienceScroll':
          updateExperienceScrollWeapon(weapon, dt);
          break;
        case 'lightningRod':
          updateLightningRodWeapon(weapon, dt);
          break;
        case 'iceBurst':
          updateIceBurstWeapon(weapon, dt);
          break;
        case 'bareHand':
          updateBareHandWeapon(weapon, dt);
          break;
        case 'flameCart':
          updateFlameCartWeapon(weapon, dt);
          break;
        case 'shadowSpear':
          updateShadowSpearWeapon(weapon, dt);
          break;
        case 'banana':
          updateBananaWeapon(weapon, dt);
          break;
        case 'fruitStaff':
          updateFruitStaffWeapon(weapon, dt);
          break;
        case 'focusGauntlet':
          updateFocusGauntletWeapon(weapon, dt);
          break;
        case 'iceWhisper':
          updateIceWhisperWeapon(weapon, dt);
          break;
        case 'evilEntangle':
          updateEvilEntangleWeapon(weapon, dt);
          break;
        case 'iceStandoff':
          updateIceStandoffWeapon(weapon, dt);
          break;
        case 'colorCandy':
          updateColorCandyWeapon(weapon, dt);
          break;
        case 'deathKnife':
          updateDeathKnifeWeapon(weapon, dt);
          break;
        case 'forestBoots':
          updateForestBootsWeapon(weapon, dt);
          break;
        case 'bloodKnife':
          updateBloodKnifeWeapon(weapon, dt);
          break;
        case 'cheatCode':
          updateCheatCodeWeapon(weapon, dt);
          break;
        case 'poisonSacBook':
          updatePoisonSacBookWeapon(weapon, dt);
          break;
        case 'iceSpikeGun':
          updateIceSpikeGunWeapon(weapon, dt);
          break;
        case 'deathDice':
          updateDeathDiceWeapon(weapon, dt);
          break;
        case 'launcherBox':
          updateLauncherBoxWeapon(weapon, dt);
          break;
        case 'necroBook':
          updateNecroBookWeapon(weapon, dt);
          break;
        case 'durianBox':
          updateDurianBoxWeapon(weapon, dt);
          break;
        case 'stickyGrenade':
          updateStickyGrenadeWeapon(weapon, dt);
          break;
        case 'colorBalloon':
          updateColorBalloonWeapon(weapon, dt);
          break;
        case 'frostCannon':
          updateFrostCannonWeapon(weapon, dt);
          break;
        case 'outlawShotgun':
          updateOutlawShotgunWeapon(weapon, dt);
          break;
        case 'mudRoller':
          updateMudRollerWeapon(weapon, dt);
          break;
        case 'baseballBat':
          updateBaseballBatWeapon(weapon, dt);
          break;
        case 'balloonPump':
          updateBalloonPumpWeapon(weapon, dt);
          break;
        case 'starStaff':
          updateStarStaffWeapon(weapon, dt);
          break;
        case 'iceFireTome':
          updateIceFireTomeWeapon(weapon, dt);
          break;
        case 'energyTowerBox':
          updateEnergyTowerWeapon(weapon, dt);
          break;
        case 'symbioticVulture':
          updateSymbioticVultureWeapon(weapon, dt);
          break;
        case 'bloodGlory':
          updateBloodGloryWeapon(weapon, dt);
          break;
        case 'scavengerCrown':
          updateScavengerCrownWeapon(weapon, dt);
          break;
        case 'spiderTowerBox':
          updateSpiderTowerWeapon(weapon, dt);
          break;
        case 'fleshPillar':
          updateFleshPillarWeapon(weapon, dt);
          break;
        case 'undertaker':
          updateUndertakerWeapon(weapon, dt);
          break;
        case 'chimera':
          updateChimeraWeapon(weapon, dt);
          break;
        case 'corruptedMushroom':
          updateCorruptedMushroomWeapon(weapon, dt);
          break;
        case 'oscillationSafe':
          updateOscillationSafeWeapon(weapon, dt);
          break;
        case 'waterShuriken':
          updateWaterShurikenWeapon(weapon, dt);
          break;
        case 'shardPlate':
          updateShardPlateWeapon(weapon, dt);
          break;
        case 'aromaTornado':
          updateAromaTornadoWeapon(weapon, dt);
          break;
        case 'doubleDrama':
          weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
          break;
        case 'psychicBow':
          updatePsychicBowWeapon(weapon, dt);
          break;
        case 'stickyBallBook':
          updateStickyBallBookWeapon(weapon, dt);
          break;
        case 'missingNo':
          updateMissingNoWeapon(weapon, dt);
          break;
        case 'starCoreArmor':
          updateStarCoreWeapon(weapon, dt);
          break;
        default:
          break;
      }
    }
  }

  function activateWeapon(index) {
    if (isCombatTutorialTip(tutorialStepKey)) dismissCombatTutorialTip();
    const player = state.player;
    if (!player || state.mode !== 'playing') return;
    const weapon = player.weapons[index];
    if (!weapon || !weapon.activeUnlocked) return;
    if (window.GameAudio && weapon.id !== 'baseballBat') GameAudio.weaponActive(weapon.id);

    switch (weapon.id) {
      case 'rabbit':
        if (weapon.activeTimer <= 0 && weapon.activeCooldown <= 0) {
          weapon.activeTimer = 5 + (weapon.level >= 3 ? 3 : 0);
        }
        break;
      case 'arcane':
        if (weapon.switchCooldown <= 0) {
          weapon.focusMode = !weapon.focusMode;
          weapon.switchCooldown = 1;
          weapon.timer = 0;
        }
        break;
      case 'poisonBow':
        if (weapon.switchCooldown <= 0) {
          weapon.strongMode = !weapon.strongMode;
          weapon.switchCooldown = 1;
        }
        break;
      case 'springTrap':
        if (weapon.placeTimer <= 0) {
          beginStationaryAction();
          weapon.placeTimer = 0.8;
        }
        break;
      case 'piranha':
        if (weapon.activeCooldown <= 0) {
          activatePiranha(weapon);
          weapon.activeCooldown = 1;
        }
        break;
      case 'musicBomb':
        placeMusicBomb(weapon);
        break;
      case 'immortalSword':
        if (weapon.level >= 1 && weapon.switchCooldown <= 0) {
          weapon.resting = !weapon.resting;
          weapon.switchCooldown = 3;
          weapon.charged = false;
          weapon.chargeTimer = 0;
        }
        break;
      case 'thermalGun':
        fireThermalRay(weapon);
        break;
      case 'spikeMine':
        activateSpikeMine(weapon);
        break;
      case 'gravityBook':
        if (weapon.switchCooldown <= 0) {
          weapon.fastMode = !weapon.fastMode;
          weapon.switchCooldown = 1;
          weapon.timer = 0;
        }
        break;
      case 'experienceScroll':
        if (weapon.switchCooldown <= 0) {
          weapon.growthMode = !weapon.growthMode;
          weapon.switchCooldown = 1;
          state.player.experienceGrowth = weapon.growthMode;
        }
        break;
      case 'lightningRod':
        if (!weapon.building) {
          beginStationaryAction();
          weapon.building = true;
          weapon.buildTimer = getEngineeringBuildTime(2);
        }
        break;
      case 'iceBurst':
        if (weapon.activeCooldown <= 0) {
          startIceBurstVolley(weapon);
        }
        break;
      case 'bareHand':
        if (state.player.whiteBlades > 0 && weapon.activeTimer <= 0) {
          state.player.whiteBlades -= 1;
          weapon.activeTimer = weapon.level >= 2 ? 1.0 : 0.8;
          weapon.knifeTimer = 0;
        }
        break;
      case 'flameCart':
        if (weapon.cartSwitchCooldown <= 0) {
          weapon.cartMode = !weapon.cartMode;
          weapon.cartSwitchCooldown = 2;
          if (state.cart) state.cart.orbitAngle = gameRandom() * Math.PI * 2;
        }
        break;
      case 'shadowSpear':
        activateShadowDash(weapon);
        break;
      case 'banana':
        if (weapon.activeCooldown <= 0) {
          state.player.stamina = Math.min(state.player.staminaMax, state.player.stamina + 50);
          weapon.activeCooldown = 15;
        }
        break;
      case 'fruitStaff':
        if (weapon.switchCooldown <= 0) {
          weapon.growMode = !weapon.growMode;
          weapon.switchCooldown = 1;
          weapon.fruitTimer = 0.5;
        } else {
          addDamageNumber(state.player.x, state.player.y - 0.8, '切换冷却中...', '#ffd479');
        }
        break;
      case 'focusGauntlet':
        if (weapon.switchCooldown <= 0) {
          weapon.farMode = !weapon.farMode;
          weapon.switchCooldown = 1;
        }
        break;
      case 'iceWhisper':
        if (weapon.channelTimer <= 0 && weapon.activeCooldown <= 0) {
          beginStationaryAction();
          weapon.channelTimer = weapon.level >= 1 ? 0.6 : 0.8;
          weapon.channelHp = state.player.hp;
        }
        break;
      case 'evilEntangle':
        if (weapon.activeCooldown <= 0) {
          for (const enemy of state.enemies) {
            if (enemy.dead) continue;
            if (dist2(state.player.x, state.player.y, enemy.x, enemy.y) <= 36) {
              curseEnemy(enemy, weapon);
            }
          }
          weapon.activeCooldown = weapon.level >= 1 ? 25 : 30;
        }
        break;
      case 'iceStandoff':
        if (weapon.channelTimer <= 0 && weapon.standoffTimer <= 0) {
          beginStationaryAction();
          weapon.channelTimer = weapon.level >= 3 ? 0.5 : 0.7;
          weapon.channelHp = state.player.hp;
        }
        break;
      case 'colorCandy':
        if (weapon.activeCooldown <= 0 && weapon.level >= 1) {
          weapon.candyActiveTimer = 2;
          weapon.candyTimer = 0;
          weapon.activeCooldown = 20;
        }
        break;
      case 'deathKnife':
        fireDeathKnife(weapon);
        break;
      case 'forestBoots':
        activateForestBoots(weapon);
        break;
      case 'bloodKnife':
        activateBloodBuff(weapon);
        break;
      case 'cheatCode':
        activateCheatCode(weapon);
        break;
      case 'poisonSacBook':
        if (weapon.channelTimer <= 0) {
          beginStationaryAction();
          weapon.channelTimer = weapon.level >= 2 ? 1.5 : 2;
          weapon.channelHp = state.player.hp;
        }
        break;
      case 'iceSpikeGun':
        if (weapon.level >= 2) cycleIceSpikeMode(weapon);
        break;
      case 'launcherBox':
        if (weapon.channelTimer <= 0 && !weapon.building) {
          beginStationaryAction();
          weapon.building = true;
          weapon.buildTimer = getEngineeringBuildTime(1.5);
        }
        break;
      case 'necroBook':
        if (weapon.channelTimer <= 0) {
          beginStationaryAction();
          weapon.channelTimer = 2;
          weapon.channelHp = state.player.hp;
        }
        break;
      case 'durianBox':
        if (weapon.level >= 2) {
          cycleDurianTargetMode(weapon);
        }
        break;
      case 'stickyGrenade':
        if (weapon.level >= 2) activateStickyGrenadeBarrage(weapon);
        break;
      case 'colorBalloon':
        if (!hasPlayerWeapon('balloonPump') && !weapon.balloonCharging) {
          weapon.balloonCharging = true;
          weapon.balloonHoldTimer = 0;
          state.player.heldWeaponIndex = index;
        }
        break;
      case 'frostCannon':
        if (weapon.activeCooldown <= 0 && !weapon.frostCharging) {
          weapon.frostCharging = true;
          weapon.frostChargeTimer = 0;
          weapon.frostNuclei = 0;
          state.player.heldWeaponIndex = index;
        }
        break;
      case 'outlawShotgun':
        if (weapon.activeCooldown <= 0 && !weapon.outlawPierceReady) {
          weapon.outlawPierceReady = true;
          weapon.activeCooldown = 10;
          addDamageNumber(state.player.x, state.player.y - 0.85, '贯穿装填', '#ffd27a');
        }
        break;
      case 'baseballBat':
        activateBaseballBat(weapon);
        break;
      case 'balloonPump':
        activateBalloonFlight(weapon);
        break;
      case 'starStaff':
        activateStarStaff(weapon);
        break;
      case 'iceFireTome':
        activateIceFireTome(weapon);
        break;
      case 'doubleDrama':
        activateDoubleDrama(weapon);
        break;
      case 'energyTowerBox':
        startEnergyTowerBuild(weapon);
        break;
      case 'bloodGlory':
        activateBloodGlory(weapon);
        break;
      case 'fleshPillar':
        activateFleshPillar(weapon);
        break;
      case 'undertaker':
        activateUndertaker(weapon);
        break;
      case 'chimera':
        activateChimera(weapon);
        break;
      case 'corruptedMushroom':
        activateCorruptedMushroom(weapon);
        break;
      case 'oscillationSafe':
        activateOscillationSafe(weapon);
        break;
      case 'waterShuriken':
        activateWaterShuriken(weapon);
        break;
      case 'shardPlate':
        activateShardPlate(weapon);
        break;
      case 'aromaTornado':
        activateAromaTornado(weapon);
        break;
      case 'scavengerCrown':
        activateScavengerCrown(weapon);
        break;
      case 'spiderTowerBox':
        activateSpiderTower(weapon);
        break;
      case 'psychicBow':
        activatePsychicBow(weapon);
        break;
      case 'stickyBallBook':
        activateStickyBallBook(weapon);
        break;
      case 'missingNo':
        activateMissingNo(weapon);
        break;
      case 'starCoreArmor':
        activateStarCore(weapon);
        break;
      default:
        break;
    }
  }

  function beginStationaryAction() {
    if (menuDemo) {
      clearMenuDemoInput();
      return;
    }
    state.input.stationaryActions = (state.input.stationaryActions || 0) + 1;
    state.input.movementLock = true;
    updateInputFromKeys();
  }

  function endStationaryAction() {
    const remaining = Math.max(0, (state.input.stationaryActions || 0) - 1);
    state.input.stationaryActions = remaining;
    if (remaining > 0) return;
    if (!state.input.movementLock) return;
    state.input.movementLock = false;
    updateInputFromKeys();
  }

  function isMovingInput() {
    if (state.input.movementLock) return false;
    return state.input.up
      || state.input.down
      || state.input.left
      || state.input.right
      || (state.input.stickActive && state.input.stickMagnitude > 0.12);
  }

  function showChannelInterrupted() {
    const player = state.player;
    if (!player) return;
    addDamageNumber(player.x, player.y - 0.8, '吟唱中断', '#8ea3c4');
  }

  function updateArcaneWeapon(weapon, dt) {
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer <= 0) {
      fireArcane(weapon);
      weapon.timer = weapon.focusMode ? 0.6 : 0.2;
    }
  }

  function updatePoisonBowWeapon(weapon, dt) {
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    const strong = weapon.level >= 1 && weapon.strongMode;
    const target = strong
      ? highestHpEnemyWithin(player.x, player.y, 10)
      : nearestEnemy(player.x, player.y, 10);

    if (target) {
      weapon.attackCount += 1;
      const special = weapon.level >= 2 && weapon.attackCount % 4 === 0;
      const pierce = strong ? 1 : special ? 8 : 3;
      const speed = special && !strong ? 9 : 6;
      firePoisonArrow(target, weapon, { special, pierce, speed, strong });
      weapon.timer = weapon.level >= 2 ? 0.6 : 0.7;
    } else {
      weapon.timer = 0.1;
    }
  }

  function updateRabbitWeapon(weapon, dt) {
    if (weapon.activeTimer > 0) {
      weapon.activeTimer -= dt;
      if (weapon.activeTimer <= 0) {
        weapon.activeTimer = 0;
        weapon.activeCooldown = 16;
      }
    } else if (weapon.activeCooldown > 0) {
      weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    }

    updateRabbit(dt, weapon);
  }

  function updateSpringTrapWeapon(weapon, dt) {
    if (weapon.placeTimer <= 0) return;
    if (isMovingInput()) {
      weapon.placeTimer = 0;
      endStationaryAction();
      return;
    }

    weapon.placeTimer -= dt;
    if (weapon.placeTimer <= 0) {
      weapon.placeTimer = 0;
      placeSpringTrap(weapon);
      endStationaryAction();
    }
  }

  function updatePiranhaWeapon(weapon, dt) {
    const player = state.player;
    weapon.bitePulse = Math.max(0, (weapon.bitePulse || 0) - dt);
    if (weapon.activeCooldown > 0) {
      weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    }

    let target = state.enemies.find(
      (enemy) => enemy.id === weapon.targetId && isEnemyTargetable(enemy)
    );

    if (target && Math.hypot(target.x - player.x, target.y - player.y) > 10) {
      target = null;
    }

    if (!target) {
      const nextTarget = highestHpEnemyWithin(player.x, player.y, 10);
      if (nextTarget) {
        lockPiranha(weapon, nextTarget);
        target = nextTarget;
      } else {
        weapon.targetId = null;
        weapon.stacks = 0;
        weapon.timer = 0;
        return;
      }
    }

    applyEnemySlow(target, weapon.level >= 3 ? 0.25 : 0.5, 0.2, 'piranha');
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const baseDamage = weapon.level >= 1 ? 30 : 22;
    const damage = baseDamage + 2 * weapon.stacks;
    damageEnemy(target, damage, 'physical', false, 'piranha');
    weapon.bitePulse = 0.22;
    if (!target.dead) {
      weapon.stacks = Math.min(10, weapon.stacks + 1);
    } else {
      weapon.targetId = null;
      weapon.stacks = 0;
    }
    weapon.timer = weapon.level >= 2 ? 0.4 : 0.5;
  }

  function lockPiranha(weapon, target) {
    weapon.targetId = target ? target.id : null;
    weapon.stacks = 0;
    weapon.timer = weapon.level >= 2 ? 0.4 : 0.5;
    if (target) applyEnemySlow(target, weapon.level >= 3 ? 0.65 : 0.75, 0.2, 'piranha');
  }

  function activatePiranha(weapon) {
    const player = state.player;
    const current = state.enemies.find(
      (enemy) => enemy.id === weapon.targetId && isEnemyTargetable(enemy)
    );
    const highest = highestHpEnemyWithin(player.x, player.y, 10);
    let target = highest;

    if (current && highest && current.id === highest.id) {
      const candidates = state.enemies.filter((enemy) => (
        isEnemyTargetable(enemy) && Math.hypot(enemy.x - player.x, enemy.y - player.y) <= 10
      ));
      if (candidates.length > 0) {
        target = candidates[Math.floor(gameRandom() * candidates.length)];
      }
    }

    if (target) {
      lockPiranha(weapon, target);
      if (weapon.level >= 3) weapon.stacks = 2;
    } else {
      weapon.targetId = null;
      weapon.stacks = 0;
    }
  }

  function updateImmortalSwordWeapon(weapon, dt) {
    const player = state.player;
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);

    if (weapon.resting) {
      player.hp = Math.min(player.maxHp, player.hp + 1 * dt);
      return;
    }

    const near = nearestEnemy(player.x, player.y, 1.6);
    const chargeTime = weapon.level >= 2 ? 3 : 4;

    if (weapon.charged) {
      if (near) {
        fireSwordWave(weapon, near);
        weapon.charged = false;
        weapon.chargeTimer = 0;
      }
    } else if (near) {
      weapon.chargeTimer = 0;
    } else {
      weapon.chargeTimer = Math.min(chargeTime, weapon.chargeTimer + dt);
      if (weapon.chargeTimer >= chargeTime) {
        weapon.charged = true;
        weapon.chargeTimer = chargeTime;
      }
    }

    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    if (near) {
      const damage = weapon.level >= 3 ? 34 : weapon.level >= 2 ? 29 : 23;
      const slashAngle = Math.atan2(near.y - player.y, near.x - player.x);
      const slashDistance = Math.max(0, Math.hypot(near.x - player.x, near.y - player.y) - 0.2);
      damageEnemy(near, damage, 'physical', false, 'immortalSword');
      applyEnemySlow(near, 0.7, 0.5, 'immortalSword');
      addEffect({
        kind: 'immortalSlash',
        x: player.x + Math.cos(slashAngle) * slashDistance,
        y: player.y + Math.sin(slashAngle) * slashDistance,
        angle: slashAngle + (gameRandom() < 0.5 ? -1 : 1)
          * (35 + gameRandom() * 10) * (Math.PI / 180),
        length: 0.9,
        life: 0.14,
        maxLife: 0.14,
        color: '#bdeaff'
      });
      weapon.timer = 0.4;
    } else {
      weapon.timer = 0.1;
    }
  }

  function getMusicBombStorageMax(level) {
    return level >= 3 ? 3 : 2;
  }

  function getMusicBombFieldMax(level) {
    return level >= 2 ? 5 : 4;
  }

  function updateMusicBombWeapon(weapon, dt) {
    const maxBombs = getMusicBombStorageMax(weapon.level);
    if (weapon.bombs >= maxBombs) {
      weapon.bombTimer = 0;
      return;
    }

    weapon.bombTimer -= dt;
    if (weapon.bombTimer <= 0) {
      weapon.bombs += 1;
      const interval = weapon.level >= 1 ? 4.8 : 5.6;
      weapon.bombTimer = weapon.bombs >= maxBombs ? 0 : interval;
    }
  }

  function pickWeightedEnemy() {
    const enemies = state.enemies.filter((enemy) => isEnemyTargetable(enemy));
    if (enemies.length === 0) return null;

    let total = 0;
    const weights = enemies.map((enemy) => {
      const distance = Math.hypot(enemy.x - state.player.x, enemy.y - state.player.y);
      const weight = 1 / (distance + 1);
      total += weight;
      return weight;
    });

    let roll = gameRandom() * total;
    for (let i = 0; i < enemies.length; i += 1) {
      roll -= weights[i];
      if (roll <= 0) return enemies[i];
    }
    return enemies[enemies.length - 1];
  }

  function fireArcane(weapon) {
    const player = state.player;
    const target = pickWeightedEnemy();
    const angle = gameRandom() * Math.PI * 2;
    const spike = Boolean(weapon.focusMode);
    const speed = spike ? 6 : 4;

    state.projectiles.push({
      kind: 'arcane',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      speed,
      life: 7,
      r: 0.2,
      damage: weapon.level >= 1 ? 16 : 13,
      stunChance: weapon.level >= 3 ? 0.5 : 0,
      pierce: spike ? 6 : 0,
      spike,
      straight: false,
      hitIds: new Set(),
      targetId: target ? target.id : null,
      turn: (Math.PI / 2) * (weapon.level >= 1 ? 1.25 : 1),
      dead: false
    });
  }

  function firePoisonArrow(target, weapon, options = {}) {
    const player = state.player;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    const speed = options.speed || 4;
    state.projectiles.push({
      kind: 'poisonArrow',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 3,
      r: 0.1,
      damage: 19,
      pierce: options.pierce || 3,
      hitIds: new Set(),
      strong: Boolean(options.strong),
      special: Boolean(options.special),
      lockedTargetId: options.strong ? target.id : null,
      level: weapon.level,
      dead: false
    });
  }

  function updateRabbit(dt, weapon) {
    const player = state.player;
    if (!player || player.rabbits.length === 0) return;

    for (let rabbitIndex = 0; rabbitIndex < player.rabbits.length; rabbitIndex += 1) {
      const rabbit = player.rabbits[rabbitIndex];
      if (rabbit.dash) {
        const dash = rabbit.dash;
        dash.elapsed += dt;
        const t = Math.min(1, dash.elapsed / dash.duration);
        rabbit.x = lerp(dash.sx, dash.tx, t);
        rabbit.y = lerp(dash.sy, dash.ty, t);

        for (const enemy of state.enemies) {
          if (enemy.dead || dash.hit.has(enemy.id)) continue;
          const hitDistance = rabbit.r + enemy.r;
          if (dist2(rabbit.x, rabbit.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            dash.hit.add(enemy.id);
            const baseDamage = weapon.level == 1 ? 16 : 24;
            const damage = baseDamage * (weapon.activeTimer > 0 ? 1.5 : 1);
            damageEnemy(enemy, damage, 'physical', false, 'rabbit');
          }
        }

        if (t >= 1) {
          rabbit.x = dash.tx;
          rabbit.y = dash.ty;
          rabbit.dash = null;
        }
      } else {
        rabbit.timer -= dt;
        if (rabbit.timer <= 0) {
          const target = rabbitIndex === 1
            ? highestHpEnemyWithin(player.x, player.y, Infinity)
            : nearestEnemy(player.x, player.y, Infinity);
          const chosen = target || nearestEnemy(player.x, player.y, Infinity);
          if (chosen) {
            const dashDistance = weapon.level >= 2 ? 5 : 4;
            startRabbitDash(rabbit, chosen, dashDistance);
            rabbit.timer = weapon.activeTimer > 0 ? 0.25 : 0.5;
          } else {
            rabbit.timer = 0.1;
          }
        }
      }

      rabbit.x = clamp(rabbit.x, rabbit.r, WORLD.w - rabbit.r);
      rabbit.y = clamp(rabbit.y, rabbit.r, WORLD.h - rabbit.r);
    }
  }

  function startRabbitDash(rabbit, target, distanceToDash = 4) {
    let dx = target.x - rabbit.x;
    let dy = target.y - rabbit.y;
    let distance = Math.hypot(dx, dy);

    if (distance < 0.001) {
      const angle = gameRandom() * Math.PI * 2;
      dx = Math.cos(angle);
      dy = Math.sin(angle);
      distance = 1;
    } else {
      dx /= distance;
      dy /= distance;
    }

    rabbit.dash = {
      sx: rabbit.x,
      sy: rabbit.y,
      tx: clamp(rabbit.x + dx * distanceToDash, rabbit.r, WORLD.w - rabbit.r),
      ty: clamp(rabbit.y + dy * distanceToDash, rabbit.r, WORLD.h - rabbit.r),
      elapsed: 0,
      duration: distanceToDash / 20,
      hit: new Set()
    };
  }

  function highestHpEnemyWithin(x, y, range) {
    let best = null;
    let bestHp = -1;
    const maxDistance = range * range;

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      if (dist2(x, y, enemy.x, enemy.y) > maxDistance) continue;
      if (enemy.hp > bestHp) {
        best = enemy;
        bestHp = enemy.hp;
      }
    }
    return best;
  }

  function recomputeEnemySlow(enemy) {
    let factor = 1;
    let slowTimer = 0;
    for (const stack of Object.values(enemy.slowSources || {})) {
      factor *= stack.factor;
      slowTimer = Math.max(slowTimer, stack.timer);
    }
    enemy.slowFactor = factor;
    enemy.slowTimer = slowTimer;
  }

  function applyEnemySlow(enemy, factor, duration, source = 'unknown') {
    if (!enemy || enemy.dead || enemy.immuneSlow) return;
    if (!enemy.slowSources) enemy.slowSources = {};
    const current = enemy.slowSources[source];
    enemy.slowSources[source] = {
      factor,
      timer: Math.max(current ? current.timer : 0, duration)
    };
    recomputeEnemySlow(enemy);
  }

  function updateEnemySlowSources(enemy, dt) {
    if (!enemy.slowSources) {
      enemy.slowFactor = 1;
      enemy.slowTimer = 0;
      return;
    }
    for (const [source, stack] of Object.entries(enemy.slowSources)) {
      if (stack.timer === Infinity) continue;
      stack.timer -= dt;
      if (stack.timer <= 0) delete enemy.slowSources[source];
    }
    recomputeEnemySlow(enemy);
  }

  function applyVulnerability(enemy, source, duration) {
    if (!enemy || enemy.dead) return;
    let target = enemy;
    if (enemy.wormHeadId) {
      const head = state.enemies.find((item) => item.id === enemy.wormHeadId && !item.dead);
      if (head) target = head;
    }
    const field = source === 'waterShuriken'
      ? 'waterVulnerableTimer'
      : source === 'launcherBox'
        ? 'launcherVulnerableTimer'
        : null;
    if (!field) return;
    target[field] = Math.max(target[field] || 0, duration);
  }

  function applyEnemyStun(enemy, duration) {
    if (!enemy || enemy.dead) return;
    if (enemy.isBoss) return;
    const actual = enemy.isElite ? duration * 0.5 : duration;
    enemy.stunTimer = Math.max(enemy.stunTimer, actual);
  }

  function applyEnemyKnockback(enemy, distance, angle) {
    if (!enemy || enemy.dead || enemy.bounce || enemy.immuneKnockback) return;
    if (enemy.type === 'perfectOrb') {
      enemy.orbSpeed = Math.max(0, enemy.orbSpeed - 1);
      enemy.damage = enemy.baseDamage + enemy.orbSpeed;
    }
    if (enemy.type === 'gatekeeper' && enemy.gatekeeperCastTimer > 0) {
      enemy.gatekeeperCastTimer = 0;
      enemy.gatekeeperSkillTimer = 5;
      enemy.speedMultiplier = 1;
      addDamageNumber(enemy.x, enemy.y - 0.8, '吟唱中断', '#ffcf72');
    }
    const resist = enemy.knockbackResist || 1;
    const actual = distance * resist * (enemy.isElite ? 0.5 : 1);
    enemy.bounce = {
      elapsed: 0,
      duration: 0.25,
      sx: enemy.x,
      sy: enemy.y,
      tx: clamp(enemy.x + Math.cos(angle) * actual, enemy.r, WORLD.w - enemy.r),
      ty: clamp(enemy.y + Math.sin(angle) * actual, enemy.r, WORLD.h - enemy.r),
      damage: 0,
      slow: false
    };
  }

  function placeSpringTrap(weapon) {
    const player = state.player;
    if (!player) return;
    const maxTraps = 4 + (weapon.level >= 1 ? 1 : 0);
    if (state.traps.length >= maxTraps) state.traps.shift();
    state.traps.push({
      id: nextEntityId++,
      kind: 'spring',
      x: player.x,
      y: player.y,
      size: weapon.level >= 3 ? 1.2 : 1,
      triggers: 3 + (weapon.level >= 1 ? 1 : 0),
      cooldown: 0,
      normalDamage: weapon.level >= 2 ? 48 : 24,
      eliteDamage: weapon.level >= 2 ? 72 : 36,
      knockback: weapon.level >= 2 ? 2.0 : 1.6,
      slowOnHit: weapon.level >= 3,
      dead: false
    });
  }

  function placeMusicBomb(weapon) {
    const player = state.player;
    const storageMax = getMusicBombStorageMax(weapon.level);
    const fieldMax = getMusicBombFieldMax(weapon.level);
    if (!player || weapon.bombs <= 0) return;
    const fieldBombs = state.bombs.filter((bomb) => !bomb.dead);
    if (fieldBombs.length >= fieldMax) {
      explodeBomb(fieldBombs[0]);
    }

    let musicTrack = 'A';
    if (weapon.level >= 2) {
      const activeBombs = state.bombs.filter((bomb) => !bomb.dead);
      const countA = activeBombs.filter((bomb) => bomb.musicTrack === 'A').length;
      const countB = activeBombs.filter((bomb) => bomb.musicTrack === 'B').length;
      const placementIndex = weapon.musicPlacementCount || 0;
      if (countA < countB) musicTrack = 'A';
      else if (countB < countA) musicTrack = 'B';
      else musicTrack = placementIndex % 2 === 0 ? 'A' : 'B';
      weapon.musicPlacementCount = placementIndex + 1;
    }

    weapon.bombs -= 1;
    state.bombs.push({
      id: nextEntityId++,
      x: player.x,
      y: player.y,
      r: 0.3,
      hp:25,
      maxHp: 25,
      musicTrack,
      damageMax: weapon.level >= 2 ? 80 : 64,
      damageMin: weapon.level >= 2 ? 40 : 32,
      hitFlash: 0,
      dead: false
    });

    if (weapon.bombs < storageMax && weapon.bombTimer <= 0) {
      weapon.bombTimer = weapon.level >= 1 ? 4.8 : 5.6;
    }
  }

  function updateThermalGunWeapon(weapon, dt) {
    const player = state.player;
    const inRange = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 36
    )).length;

    weapon.refundTimer = Math.max(0, weapon.refundTimer - dt);
    if (weapon.refundTimer === 0 && weapon.refundHeat > 0) {
      weapon.heat = Math.min(200, weapon.heat + weapon.refundHeat);
      weapon.refundHeat = 0;
    }

    if (weapon.heat < 200) {
      weapon.heatGainTimer -= dt;
      if (weapon.heatGainTimer <= 0) {
        weapon.heat = Math.min(200, weapon.heat + 16 + inRange);
        weapon.heatGainTimer = 0.5;
      }
    }

    const full = weapon.heat >= 200;
    player.thermalSpeedBonus = full && weapon.level >= 1 ? 0.1 : 0;
    if (full && weapon.level < 1) {
      weapon.heatFullTimer -= dt;
      if (weapon.heatFullTimer <= 0) {
        weapon.heatFullTimer = 0.5;
        player.hp -= 1;
        addDamageNumber(player.x, player.y - 0.65, '1', '#ffb06b');
        handlePlayerHpLoss();
        if (player.hp <= 0) {
          player.hp = 0;
          endRun(false);
        }
      }
    } else {
      weapon.heatFullTimer = 0.5;
    }
  }

  function fireThermalRay(weapon) {
    const player = state.player;
    if (weapon.heat <= 0) return;
    const target = highestHpEnemyWithin(player.x, player.y, 6);
    if (!target) return;

    const damage = weapon.heat;
    weapon.heat = 0;
    damageEnemy(target, damage, 'energy', false, 'thermalGun');
    addEffect({
      kind: 'beam',
      x1: player.x,
      y1: player.y,
      x2: target.x,
      y2: target.y,
      life: 0.16,
      maxLife: 0.16,
      color: '#ffb15c'
    });

    if (weapon.level >= 3) {
      for (const enemy of state.enemies) {
        if (enemy.dead || enemy === target) continue;
        if (dist2(target.x, target.y, enemy.x, enemy.y) <= 4) {
          damageEnemy(enemy, damage * 0.2, 'energy', false, 'thermalGun');
        }
      }
    }

    if (weapon.level >= 2) {
      weapon.refundHeat = damage * 0.2;
      weapon.refundTimer = 0.5;
    }
  }

  function updateSpikeMineWeapon(weapon, dt) {
    weapon.passiveMineCooldown = Math.max(0, (weapon.passiveMineCooldown || 0) - dt);
    const moving = isMovingInput();
    if (weapon.level >= 2) {
      if (!moving && weapon.spareMines < 2) {
        weapon.autoMineTimer -= dt;
        if (weapon.autoMineTimer <= 0) {
          weapon.spareMines += 1;
          weapon.autoMineTimer = 1.6;
        }
      }
      return;
    }

    if (weapon.prepTimer > 0) {
      if (moving) {
        weapon.prepTimer = 0;
        endStationaryAction();
      } else {
        weapon.prepTimer -= dt;
        if (weapon.prepTimer <= 0) {
          weapon.prepTimer = 0;
          placeSpikeMine(weapon);
          endStationaryAction();
        }
      }
    }
  }

  function activateSpikeMine(weapon) {
    if (weapon.level >= 2) {
      if (weapon.spareMines > 0) {
        weapon.spareMines -= 1;
        placeSpikeMine(weapon);
      }
      return;
    }
    if (weapon.prepTimer <= 0) {
      beginStationaryAction();
      weapon.prepTimer = weapon.level >= 1 ? 1.6 : 2;
    }
  }

  function placeSpikeMine(weapon) {
    if (state.mines.length >= 5) {
      const oldest = state.mines.shift();
      if (oldest) explodeSpikeMine(oldest);
    }
    state.mines.push({
      id: nextEntityId++,
      x: state.player.x,
      y: state.player.y,
      spike: weapon.level >= 3 ? 240 : weapon.level >= 1 ? 200 : 150,
      level: weapon.level,
      dead: false
    });
  }

  function tryTriggerSpikeMinePassive() {
    const player = state.player;
    if (!player || player.hp <= 0) return;
    const weapon = player.weapons.find((item) => item.id === 'spikeMine');
    if (!weapon || (weapon.passiveMineCooldown || 0) > 0) return;
    weapon.passiveMineCooldown = 20;
    placeSpikeMine(weapon);
    addDamageNumber(player.x, player.y - 0.75, '尖刺地雷', '#ffd166');
  }

  function updateMines() {
    for (const mine of state.mines) {
      if (mine.dead) continue;
      for (const enemy of state.enemies) {
        if (enemy.dead || enemy.immuneTraps) continue;
        if (dist2(mine.x, mine.y, enemy.x, enemy.y) > (enemy.r + 0.35) ** 2) continue;
        if (mine.spike > enemy.hp) {
          const consumed = enemy.hp;
          mine.spike -= consumed;
          damageEnemy(enemy, consumed, 'physical', true, 'spikeMine', { spike: true });
        } else {
          damageEnemy(enemy, mine.spike, 'physical', true, 'spikeMine', { spike: true });
          mine.spike = 0;
          explodeSpikeMine(mine);
        }
        break;
      }
    }
    state.mines = state.mines.filter((mine) => !mine.dead);
  }

  function explodeSpikeMine(mine) {
    if (mine.dead) return;
    mine.dead = true;
    if (window.GameAudio) GameAudio.explosion('spikeMine');
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const distance = Math.hypot(enemy.x - mine.x, enemy.y - mine.y);
      if (distance > 3) continue;
      const damage = 48 - 24 * (distance / 3);
      damageEnemy(enemy, damage, 'physical', false, 'spikeMine', { explosion: true });
      if (mine.level >= 3 && !enemy.isElite) applyEnemyStun(enemy, 0.8);
    }
    addEffect({
      kind: 'ring',
      x: mine.x,
      y: mine.y,
      r: 3,
      life: 0.25,
      maxLife: 0.25,
      color: '#ffbf69'
    });
  }

  function updateGravityBookWeapon(weapon, dt) {
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    let x = 0;
    let y = 0;
    if (weapon.fastMode && weapon.level >= 1) {
      const targets = state.enemies.filter((enemy) => (
        isEnemyTargetable(enemy) &&
        dist2(player.x, player.y, enemy.x, enemy.y) <= 7.2 * 7.2
      ));
      if (targets.length === 0) {
        weapon.timer = 0.1;
        return;
      }
      const target = targets[Math.floor(gameRandom() * targets.length)];
      x = target.x;
      y = target.y;
    } else {
      const target = highestHpEnemyWithin(player.x, player.y, 7.2);
      if (!target) {
        weapon.timer = 0.1;
        return;
      }
      x = target.x;
      y = target.y;
    }

    createGravityField(weapon, x, y);
    weapon.timer = weapon.fastMode && weapon.level >= 1 ? 0.5 : 1;
  }

  function createGravityField(weapon, x, y) {
    const fast = weapon.fastMode && weapon.level >= 1;
    const radius = weapon.level >= 3 ? 3.6 : 2.7;
    const damage = (weapon.level >= 3 ? 20 : 12) * (fast ? 0.5 : 1);
    const field = {
      x,
      y,
      r: radius,
      life: fast ? 3 : 4,
      maxLife: fast ? 3 : 4,
      slow: weapon.level >= 1 ? 0.67 : 0.75,
      fast,
      dead: false
    };
    state.gravityFields.push(field);

    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      if (dist2(x, y, enemy.x, enemy.y) <= radius * radius) {
        damageEnemy(enemy, damage, 'energy', true, 'gravityBook');
      }
    }

    if (weapon.level >= 2) {
      queueEnemyPull(x, y, radius, 0.25, 0.18, { skipElite: true });
    }

    addEffect({
      kind: 'ring',
      x,
      y,
      r: radius,
      life: 0.25,
      maxLife: 0.25,
      color: '#a98bff'
    });
  }

  function updateGravityFields(dt) {
    for (const field of state.gravityFields) {
      field.life -= dt;
      if (field.life <= 0) {
        field.dead = true;
        continue;
      }
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        if (dist2(field.x, field.y, enemy.x, enemy.y) <= field.r * field.r) {
          applyEnemySlow(enemy, field.slow, 0.15, 'gravityBook');
        }
      }
    }
    state.gravityFields = state.gravityFields.filter((field) => !field.dead);
  }

  function queueEnemyPull(x, y, radius, strength, duration, options = {}) {
    const skipElite = Boolean(options.skipElite);
    const eliteFactor = options.eliteFactor === undefined ? 1 : options.eliteFactor;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy) || enemy.isBoss) continue;
      if (skipElite && enemy.isElite) continue;
      const dx = x - enemy.x;
      const dy = y - enemy.y;
      const distance = Math.hypot(dx, dy);
      if (distance > radius || distance < 0.001) continue;
      const factor = strength * (enemy.isElite ? eliteFactor : 1);
      if (factor <= 0) continue;
      state.enemyPulls.push({
        enemy,
        dirX: dx / distance,
        dirY: dy / distance,
        total: distance * factor,
        moved: 0,
        elapsed: 0,
        duration: Math.max(0.01, duration),
        dead: false
      });
    }
  }

  function updateEnemyPulls(dt) {
    if (state.enemyPulls.length === 0) return;
    for (const pull of state.enemyPulls) {
      if (pull.dead) continue;
      if (pull.enemy.dead) {
        pull.dead = true;
        continue;
      }
      pull.elapsed += dt;
      const progress = clamp(pull.elapsed / pull.duration, 0, 1);
      const eased = progress * progress * (3 - 2 * progress);
      const targetMoved = pull.total * eased;
      const step = targetMoved - pull.moved;
      pull.moved = targetMoved;
      if (step > 0) {
        pull.enemy.x = clamp(pull.enemy.x + pull.dirX * step, pull.enemy.r, WORLD.w - pull.enemy.r);
        pull.enemy.y = clamp(pull.enemy.y + pull.dirY * step, pull.enemy.r, WORLD.h - pull.enemy.r);
      }
      if (progress >= 1) pull.dead = true;
    }
    state.enemyPulls = state.enemyPulls.filter((pull) => !pull.dead);
  }

  function updateExperienceScrollWeapon(weapon, dt) {
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);
    const player = state.player;
    const maxOrbs = weapon.level >= 2 ? 24 : 12;
    weapon.orbTimer -= dt;
    if (weapon.orbTimer <= 0 && weapon.orbs < maxOrbs) {
      weapon.orbs += 1;
      weapon.orbTimer = weapon.level >= 1 ? 0.4 : 0.5;
    }

    player.experienceGrowth = weapon.growthMode;
    weapon.timer -= dt;
    if (weapon.orbs <= 0 || weapon.timer > 0) return;

    const target = nearestEnemy(player.x, player.y, 1.8);
    if (!target) return;
    weapon.orbs -= 1;
    weapon.timer = 0.1;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'experienceOrb',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 8,
      vy: Math.sin(angle) * 8,
      life: 1.5,
      r: 0.1,
      damage: weapon.level >= 3 ? 18 : weapon.level >= 1 ? 15 : 12,
      targetId: target.id,
      level: weapon.level,
      dead: false
    });
  }

  function updateLightningRodWeapon(weapon, dt) {
    if (!weapon.building) return;
    if (isMovingInput()) {
      weapon.building = false;
      weapon.buildTimer = 0;
      endStationaryAction();
      return;
    }
    weapon.buildTimer -= dt;
    if (weapon.buildTimer <= 0) {
      weapon.building = false;
      placeLightningRod(weapon);
      endStationaryAction();
    }
  }

  function placeLightningRod(weapon) {
    const maxRods = 3 + (weapon.level >= 1 ? 1 : 0) + getEngineeringBuildCapBonus();
    if (state.rods.length >= maxRods) state.rods.shift();
    const min = weapon.level >= 2 ? 1 : 1;
    const max = weapon.level >= 2 ? 2.4 : 3.2;
    state.rods.push({
      id: nextEntityId++,
      x: state.player.x,
      y: state.player.y,
      r: 0.3,
      hp: 60,
      maxHp: 60,
      range: weapon.level >= 3 ? 4.2 : 3.6,
      damageMax: weapon.level >= 2 ? 50 : 40,
      damageMin: weapon.level >= 2 ? 25 : 20,
      intervalMin: min,
      intervalMax: max,
      timer: min + gameRandom() * (max - min),
      level: weapon.level
    });
    showBuildComplete();
  }

  function updateRods(dt) {
    for (const rod of state.rods) {
      if (rod.dead) continue;
      rod.hitFlash = Math.max(0, (rod.hitFlash || 0) - dt);
      rod.timer -= dt;
      if (rod.timer > 0) continue;
      rod.timer = rod.intervalMin + gameRandom() * (rod.intervalMax - rod.intervalMin);
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        const distance = Math.hypot(enemy.x - rod.x, enemy.y - rod.y);
        if (distance > rod.range) continue;
        const damage = rod.damageMax - (rod.damageMax - rod.damageMin) * (distance / rod.range);
        damageEnemy(enemy, damage, 'energy', false, 'lightningRod');
      }
      const player = state.player;
      if (rod.level >= 3 && dist2(player.x, player.y, rod.x, rod.y) <= rod.range * rod.range) {
        player.rodSpeedTimer = 1.5;
      }
      addEffect({
        kind: 'lightning',
        x: rod.x,
        y: rod.y,
        r: rod.range,
        life: 0.2,
        maxLife: 0.2,
        color: '#b7e5ff'
      });
    }
    state.rods = state.rods.filter((rod) => !rod.dead);
  }

  function damageRod(rod, amount) {
    if (!rod || rod.dead) return;
    rod.hp -= amount;
    rod.hitFlash = 0.12;
    if (rod.hp <= 0) {
      rod.hp = 0;
      rod.dead = true;
      notifyPlayerCreationDeath(rod.x, rod.y);
    }
  }

  function updateIceBurstWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (weapon.activeShots > 0) {
      weapon.shotTimer -= dt;
      if (weapon.shotTimer <= 0) {
        weapon.shotTimer += 0.2;
        fireIceBurst(weapon, weapon.activeDir);
        weapon.activeShots -= 1;
      }
      return;
    }

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    for (let i = 0; i < 6; i += 1) {
      fireIceBurst(weapon, (i / 6) * Math.PI * 2);
    }
    weapon.timer = weapon.level >= 1 ? 1.3 : 1.5;
  }

  function startIceBurstVolley(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    const target = nearestEnemy(player.x, player.y, 10);
    weapon.activeDir = target
      ? Math.atan2(target.y - player.y, target.x - player.x)
      : Math.atan2(player.facing.y, player.facing.x);
    weapon.activeShots = 5;
    weapon.shotTimer = 0;
    weapon.activeCooldown = 30;
  }

  function fireIceBurst(weapon, angle) {
    state.projectiles.push({
      kind: 'iceBurst',
      x: state.player.x,
      y: state.player.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 3,
      age: 0,
      r: 0.3,
      level: weapon.level,
      dead: false
    });
  }

  function explodeIceBurst(projectile) {
    if (projectile.dead) return;
    projectile.dead = true;
    if (window.GameAudio) GameAudio.explosion('iceBurst');
    const radius = projectile.level >= 3 ? 2.7 : 2.4;
    const maxDamage = projectile.level >= 3 ? 28 : 24;
    const minDamage = projectile.level >= 3 ? 14 : 12;
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const distance = Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y);
      if (distance > radius) continue;
      const damage = maxDamage - (maxDamage - minDamage) * (distance / radius);
      damageEnemy(enemy, damage, 'ice', false, 'iceBurst', { explosion: true });
      applyEnemySlow(enemy, 0.85, 2, 'iceBurst');
    }
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: radius,
      life: 0.25,
      maxLife: 0.25,
      color: '#9be7ff'
    });
  }

  function updateBareHandWeapon(weapon, dt) {
    const player = state.player;
    if (player.whiteBlades < player.whiteBladeMax) {
      player.whiteBladeTimer -= dt;
      if (player.whiteBladeTimer <= 0) {
        player.whiteBlades += 1;
        player.whiteBladeTimer = weapon.level >= 1 ? 5 : 6;
      }
    }

    if (weapon.activeTimer <= 0) return;
    weapon.activeTimer -= dt;
    weapon.knifeTimer -= dt;
    while (weapon.knifeTimer <= 0) {
      weapon.knifeTimer += 0.1;
      for (let i = 0; i < 10; i += 1) {
        const angle = gameRandom() * Math.PI * 2;
        state.projectiles.push({
          kind: 'knife',
          x: player.x,
          y: player.y,
          vx: Math.cos(angle) * 6,
          vy: Math.sin(angle) * 6,
          life: 1.8,
          r: 0.1,
          damage: weapon.level >= 2 ? 18 : 15,
          pierce: 2,
          hitIds: new Set(),
          dead: false
        });
      }
    }
  }

  function updateFlameCartWeapon(weapon, dt) {
    const player = state.player;
    weapon.cartSwitchCooldown = Math.max(0, weapon.cartSwitchCooldown - dt);

    if (!state.cart) {
      state.cart = {
        x: player.x,
        y: player.y,
        angle: 0,
        hitIds: new Set(),
        resetTimer: 1,
        orbitAngle: gameRandom() * Math.PI * 2
      };
    }
    const cart = state.cart;
    cart.resetTimer -= dt;
    if (cart.resetTimer <= 0) {
      cart.resetTimer += 1;
      cart.hitIds.clear();
    }

    let targetX;
    let targetY;
    if (weapon.cartMode && weapon.level >= 1) {
      cart.orbitAngle += (15 / 4) * dt;
      targetX = player.x + Math.cos(cart.orbitAngle) * 4;
      targetY = player.y + Math.sin(cart.orbitAngle) * 4;
    } else {
      const facing = Math.hypot(player.facing.x, player.facing.y) > 0.01
        ? player.facing
        : { x: 0, y: 1 };
      targetX = player.x + facing.x * 3.5;
      targetY = player.y + facing.y * 3.5;
    }

    const dx = targetX - cart.x;
    const dy = targetY - cart.y;
    const distance = Math.hypot(dx, dy);
    if (distance > 0.01) {
      const step = Math.min(distance, 15 * dt);
      cart.x += (dx / distance) * step;
      cart.y += (dy / distance) * step;
      cart.angle = Math.atan2(dy, dx);
    }

    for (const enemy of state.enemies) {
      if (enemy.dead || cart.hitIds.has(enemy.id)) continue;
      if (dist2(cart.x, cart.y, enemy.x, enemy.y) > (enemy.r + 0.5) ** 2) continue;
      cart.hitIds.add(enemy.id);
      damageEnemy(enemy, weapon.level >= 2 ? 40 : 34, 'energy', false, 'flameCart');
      if (!enemy.dead && !enemy.immuneDot) {
        enemy.burn = {
          ticks: 3,
          timer: 1,
          tickDamage: 6,
          sourceId: 'flameCart'
        };
      }
      if (weapon.level >= 3 && gameRandom() < 0.4) {
        applyEnemyStun(enemy, 1);
      }
    }
  }

  function updateShadowSpearWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const player = state.player;
    const target = nearestEnemy(player.x, player.y, 10);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    const speed = weapon.level >= 1 ? 10 : 8;
    state.projectiles.push({
      kind: 'shadowSpear',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.2,
      r: 0.1,
      damage: 27,
      pierce: 6,
      hitIds: new Set(),
      level: weapon.level,
      dead: false
    });
    weapon.timer = 0.7;
  }

  function activateShadowDash(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    const inputX = (state.input.right ? 1 : 0) - (state.input.left ? 1 : 0);
    const inputY = (state.input.down ? 1 : 0) - (state.input.up ? 1 : 0);
    const length = Math.hypot(inputX, inputY);
    const dir = length > 0.01
      ? { x: inputX / length, y: inputY / length }
      : { x: player.facing.x, y: player.facing.y };
    const sx = player.x;
    const sy = player.y;
    const tx = clamp(player.x + dir.x * 4, PLAYER.radius, WORLD.w - PLAYER.radius);
    const ty = clamp(player.y + dir.y * 4, PLAYER.radius, WORLD.h - PLAYER.radius);

    player.x = tx;
    player.y = ty;
    player.invuln = Math.max(player.invuln, 0.2);
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      if (distanceToSegment(enemy.x, enemy.y, sx, sy, tx, ty) > enemy.r + 0.4) continue;
      damageEnemy(enemy, 99, 'physical', false, 'shadowSpear', { spike: true });
      if (weapon.level >= 3 && !enemy.dead) enemy.vulnerable = true;
    }
    addEffect({
      kind: 'beam',
      x1: sx,
      y1: sy,
      x2: tx,
      y2: ty,
      life: 0.2,
      maxLife: 0.2,
      color: '#c39bff'
    });
    weapon.activeCooldown = weapon.level >= 2 ? 16 : 20;
  }

  function updateBananaWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const player = state.player;
    const target = nearestEnemy(player.x, player.y, 12);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'banana',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 10,
      r: 0.12,
      damage: weapon.level >= 3 ? 41 : 33,
      targetId: target.id,
      spin: 0,
      dead: false
    });
    weapon.timer = weapon.level >= 1 ? 0.6 : 0.7;
  }

  function updateFruitStaffWeapon(weapon, dt) {
    const player = state.player;
    player.fruitSpeedBonus = weapon.growMode ? 0.12 : 0;
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);
    weapon.lowNutritionCooldown = Math.max(0, weapon.lowNutritionCooldown - dt);
    const maxNutrition = weapon.level >= 2 ? 40 : 32;

    if (weapon.growMode) {
      weapon.fruitTimer -= dt;
      if (weapon.fruitTimer <= 0) {
        weapon.nutrition = Math.min(maxNutrition, weapon.nutrition + 1);
        weapon.fruitTimer = 0.5;
      }
    } else {
      weapon.fruitTimer -= dt;
      if (weapon.fruitTimer <= 0) {
        weapon.fruitTimer = 0.5;
        if (weapon.nutrition > 0) {
          const degree = weapon.nutrition;
          state.fruits.push({
            x: player.x + (gameRandom() - 0.5),
            y: player.y + (gameRandom() - 0.5),
            degree,
            timer: 1.5,
            dead: false
          });
          weapon.nutrition = Math.max(0, weapon.nutrition - (weapon.level >= 1 ? 1 : 2));
        }
      }
    }

    if (weapon.level >= 3 && weapon.nutrition < 30 && weapon.lowNutritionCooldown <= 0) {
      weapon.nutrition = Math.min(maxNutrition, weapon.nutrition + 10);
      weapon.lowNutritionCooldown = 30;
    }
  }

  function updateFruits(dt) {
    for (const fruit of state.fruits) {
      if (fruit.dead) continue;
      fruit.timer -= dt;
      if (fruit.timer > 0) continue;
      fruit.dead = true;
      if (window.GameAudio) GameAudio.explosion('fruitStaff');
      const radius = 1.6 + fruit.degree * 0.1;
      const maxDamage = fruit.degree;
      const minDamage = fruit.degree * 0.5;
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        const distance = Math.hypot(enemy.x - fruit.x, enemy.y - fruit.y);
        if (distance > radius) continue;
        const damage = maxDamage - (maxDamage - minDamage) * (distance / radius);
        damageEnemy(enemy, damage, 'physical', false, 'fruitStaff', { explosion: true });
      }
      addEffect({
        kind: 'ring',
        x: fruit.x,
        y: fruit.y,
        r: radius,
        life: 0.25,
        maxLife: 0.25,
        color: '#8fee4f'
      });
    }
    state.fruits = state.fruits.filter((fruit) => !fruit.dead);
  }

  function updateFocusGauntletWeapon(weapon, dt) {
    const player = state.player;
    weapon.switchCooldown = Math.max(0, weapon.switchCooldown - dt);
    weapon.punchPulse = Math.max(0, (weapon.punchPulse || 0) - dt);
    const radius = weapon.farMode ? 2.7 : 1.8;
    const target = nearestEnemy(player.x, player.y, radius);
    const inRange = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= radius * radius
    )).length;
    const step = weapon.level >= 3 ? 0.5 : 1;
    const maxDamage = weapon.level >= 3 ? 30 : 24;
    const cap = Math.max(15, maxDamage - 3 * Math.max(0, inRange - 1));
    if (!Number.isFinite(weapon.focusDamage)) weapon.focusDamage = 15;

    if (target && weapon.focusDamage < maxDamage) {
      weapon.rampTimer += dt;
      if (weapon.rampTimer >= step) {
        weapon.rampTimer -= step;
        weapon.focusDamage = Math.min(maxDamage, weapon.focusDamage + 3);
      }
    }
    if (weapon.focusDamage > cap) weapon.focusDamage = cap;
    if (weapon.focusDamage >= cap) weapon.rampTimer = 0;

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    if (!target) {
      weapon.timer = 0.1;
      return;
    }

    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const distance = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const punchDistance = Math.max(0.12, distance - 0.3);
    const rightX = -Math.sin(angle);
    const rightY = Math.cos(angle);
    weapon.punchSide = (weapon.punchSide || 1) === 1 ? -1 : 1;
    weapon.punchX = player.x + Math.cos(angle) * punchDistance
      + rightX * weapon.punchSide * 0.2;
    weapon.punchY = player.y + Math.sin(angle) * punchDistance
      + rightY * weapon.punchSide * 0.2;
    weapon.punchAngle = angle;
    weapon.punchPulse = 0.18;

    damageEnemy(target, weapon.focusDamage, 'physical', false, 'focusGauntlet');
    if (weapon.level >= 2 && !target.dead) {
      applyEnemySlow(target, 0.6, 0.4, 'focusGauntlet');
    }
    weapon.timer = 0.2;
  }

  function updateIceWhisperWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (weapon.channelTimer <= 0) return;

    const player = state.player;
    if (isMovingInput() || player.hp < weapon.channelHp) {
      weapon.channelTimer = 0;
      showChannelInterrupted();
      endStationaryAction();
      return;
    }

    weapon.channelTimer -= dt;
    if (weapon.channelTimer > 0) return;

    const radius = weapon.level >= 3 ? 7 : 6;
    const maxDamage = weapon.level >= 3 ? 32 : 24;
    const minDamage = weapon.level >= 3 ? 16 : 12;
    state.effects.push({
      kind: 'iceWave',
      x: player.x,
      y: player.y,
      radius: 0,
      maxRadius: radius,
      speed: 4,
      damageMax: maxDamage,
      damageMin: minDamage,
      level: weapon.level,
      hitIds: new Set(),
      life: radius / 4 + 0.1,
      maxLife: radius / 4 + 0.1,
      dead: false
    });
    weapon.activeCooldown = 1.2;
    endStationaryAction();
  }

  function curseEnemy(enemy, weapon) {
    if (!enemy || enemy.dead || enemy.immuneDot) return;
    enemy.curse = {
      timer: 1,
      bonus: weapon.level >= 2 ? 6 : 0,
      level: weapon.level,
      sigilTimer: 1,
      hitTimer: 0
    };
  }

  function updateEvilEntangleWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const player = state.player;
    const candidates = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && !enemy.immuneDot && !enemy.curse &&
      dist2(player.x, player.y, enemy.x, enemy.y) <= 25
    ));
    if (candidates.length === 0) {
      weapon.timer = 0.1;
      return;
    }
    curseEnemy(candidates[Math.floor(gameRandom() * candidates.length)], weapon);
    weapon.timer = weapon.level >= 3 ? 1.3 : 1.6;
  }

  function updateIceStandoffWeapon(weapon, dt) {
    if (weapon.channelTimer > 0) {
      const player = state.player;
      if (isMovingInput() || player.hp < weapon.channelHp) {
        weapon.channelTimer = 0;
        showChannelInterrupted();
        endStationaryAction();
      } else {
        weapon.channelTimer -= dt;
        if (weapon.channelTimer <= 0) {
          weapon.standoffTimer = weapon.level >= 3 ? 6 : 5;
          weapon.standoffTick = 0;
          player.standoffSpeedTimer = weapon.standoffTimer;
          endStationaryAction();
        }
      }
    }

    if (weapon.standoffTimer <= 0) return;
    weapon.standoffTimer -= dt;
    weapon.standoffTick -= dt;
    if (weapon.standoffTick > 0) return;
    weapon.standoffTick += 0.2;

    const player = state.player;
    const target = highestHpEnemyWithin(player.x, player.y, 4);
    if (!target) return;
    const count = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 16
    )).length;
    let damage = Math.max(weapon.level >= 1 ? 16 : 1, 24 - count);
    if (weapon.level >= 2 && target.hp > 100) damage *= 1.5;
    damageEnemy(target, damage, 'ice', true, 'iceStandoff');
    if (!target.dead && !target.immuneIce) applyEnemyStun(target, 0.2);
    addEffect({
      kind: 'beam',
      x1: player.x,
      y1: player.y,
      x2: target.x,
      y2: target.y,
      life: 0.12,
      maxLife: 0.12,
      color: '#b7eaff'
    });
  }

  function updateColorCandyWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (weapon.candyActiveTimer > 0) {
      weapon.candyActiveTimer -= dt;
      weapon.candyTimer -= dt;
      if (weapon.candyTimer <= 0) {
        weapon.candyTimer += 0.2;
        scatterCandies(weapon);
      }
      return;
    }

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    scatterCandies(weapon);
    weapon.timer = 1;
  }

  function scatterCandies(weapon) {
    const player = state.player;
    const count = weapon.level >= 3 ? 14 : 12;
    for (let i = 0; i < count; i += 1) {
      const angle = gameRandom() * Math.PI * 2;
      const distance = 0.4 + Math.sqrt(gameRandom()) * 2.4;
      const x = player.x + Math.cos(angle) * distance;
      const y = player.y + Math.sin(angle) * distance;
      if (x < 0 || x > WORLD.w || y < 0 || y > WORLD.h) continue;
      state.candies.push({
        x: player.x,
        y: player.y,
        startX: player.x,
        startY: player.y,
        targetX: x,
        targetY: y,
        flightTime: 0.2,
        flightTimer: 0,
        landed: false,
        life: 5,
        damage: weapon.level >= 3 ? 13 + gameRandom() * 2 : 11 + gameRandom() * 2,
        color: CANDY_COLORS[Math.floor(gameRandom() * CANDY_COLORS.length)],
        level: weapon.level,
        dead: false
      });
    }
  }

  function updateCandies(dt) {
    for (const candy of state.candies) {
      if (candy.dead) continue;
      if (!candy.landed) {
        candy.flightTimer = Math.min(candy.flightTime, candy.flightTimer + dt);
        const progress = clamp(candy.flightTimer / candy.flightTime, 0, 1);
        candy.x = candy.startX + (candy.targetX - candy.startX) * progress;
        candy.y = candy.startY + (candy.targetY - candy.startY) * progress;
        if (progress >= 1) candy.landed = true;
      } else {
        candy.life -= dt;
        if (candy.life <= 0) {
          candy.dead = true;
          continue;
        }
      }
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        if (dist2(candy.x, candy.y, enemy.x, enemy.y) > (enemy.r + 0.1) ** 2) continue;
        const type = chooseCandyType(enemy, candy.level >= 2, candy.damage);
        damageEnemy(enemy, candy.damage, type, false, 'colorCandy');
        candy.dead = true;
        break;
      }
    }
    state.candies = state.candies.filter((candy) => !candy.dead);
  }

  function candyTypeDamage(enemy, type, amount) {
    const player = state.player;
    const conversion = player ? player.damageConversion : null;
    const effectiveType = conversion && type === 'physical' ? conversion : type;

    if (effectiveType === 'poison' && enemy.immunePoison) return 0;
    if (effectiveType === 'ice' && enemy.immuneIce) return 0;
    if (effectiveType === 'physical' && enemy.immunePhysical) return 0;
    if (effectiveType === 'energy' && enemy.immuneEnergy) return 0;
    if (
      enemy.type === 'geneBoss' &&
      enemy.geneImmunityTimer > 0 &&
      enemy.geneImmuneType === effectiveType
    ) {
      return 0;
    }

    let damage = amount;
    if (
      enemy.type === 'elementShifter' &&
      !enemy.shifterFirstHit &&
      enemy.shifterElement === effectiveType
    ) {
      damage *= 0.1;
    }
    if (enemy.damageVulnerable > 1) damage *= enemy.damageVulnerable;
    if (effectiveType === 'poison') damage *= enemy.poisonVulnerable || 1;
    if (effectiveType === 'ice') damage *= enemy.iceVulnerable || 1;
    if (effectiveType === 'energy') damage *= enemy.energyVulnerable || 1;

    const ignoreReduction = Boolean(player) && effectiveType === 'ice' && player.hasElementPearl;
    if (!ignoreReduction) {
      if (effectiveType === 'physical') damage *= 1 - (enemy.physicalReduction || 0);
      if (effectiveType === 'energy') damage *= 1 - (enemy.energyReduction || 0);
      damage *= 1 - (enemy.damageReduction || 0);
      damage = Math.max(0, damage - (enemy.flatReduction || 0));
      if (Number.isFinite(enemy.damageCap)) damage = Math.min(damage, enemy.damageCap);
    }
    return Math.max(0, damage);
  }

  function chooseCandyType(enemy, best = false, amount = 13) {
    const types = ['physical', 'ice', 'poison', 'energy'];
    const scores = types.map((type) => candyTypeDamage(enemy, type, amount));
    const available = types.filter((type, index) => scores[index] > 0);
    if (available.length === 0) return 'physical';

    if (!best) {
      return available[Math.floor(gameRandom() * available.length)];
    }

    let bestDamage = 0;
    let bestTypes = [];
    types.forEach((type, index) => {
      if (scores[index] <= 0) return;
      if (scores[index] > bestDamage + 1e-9) {
        bestDamage = scores[index];
        bestTypes = [type];
      } else if (Math.abs(scores[index] - bestDamage) <= 1e-9) {
        bestTypes.push(type);
      }
    });
    return bestTypes[Math.floor(gameRandom() * bestTypes.length)] || 'physical';
  }

  function updateDeathKnifeWeapon(weapon, dt) {
    weapon.deathValue = Math.min(200, weapon.deathValue + (weapon.level >= 1 ? 24 : 18) * (dt / 0.5));
    const player = state.player;
    if (weapon.level >= 2 && weapon.deathValue >= 200) {
      player.deathSpeedBonus = 0.2;
      weapon.deathAmp = true;
    } else if (weapon.deathValue < 200) {
      player.deathSpeedBonus = 0;
    }
  }

  function grantDeathKnifeKill(weapon, target) {
    if (!weapon || !target || !target.dead) return;
    const player = state.player;
    weapon.deathValue = Math.min(200, weapon.deathValue + 60);
    if (player) player.hp = Math.min(player.maxHp, player.hp + 1);
    if (weapon.level >= 3 && target.isElite) {
      weapon.deathValue = Math.min(200, weapon.deathValue + 40);
      if (player) player.hp = Math.min(player.maxHp, player.hp + 2);
    }
  }

  function resolveDeathKnifeExecutionOnDeath(enemy) {
    if (!enemy || !enemy.deathKnifeExecution) return;
    const execution = enemy.deathKnifeExecution;
    delete enemy.deathKnifeExecution;
    grantDeathKnifeKill(execution.weapon, enemy);
  }

  function fireDeathKnife(weapon) {
    const player = state.player;
    if (weapon.deathValue < 80) return;
    const target = nearestEnemy(player.x, player.y, 6);
    if (!target) return;

    let damage = weapon.deathValue;
    if (weapon.deathAmp) damage *= 2;
    weapon.deathValue = 0;
    weapon.deathAmp = false;
    player.deathSpeedBonus = 0;

    const canExecute = damage >= target.hp && !target.immuneEnergy && !target.deathKnifeExecution;
    if (canExecute) {
      target.deathKnifeExecution = {
        timer: 0.2,
        duration: 0.2,
        damage,
        weapon
      };
      return;
    }

    damageEnemy(target, damage, 'energy', false, 'deathKnife');
    grantDeathKnifeKill(weapon, target);
  }

  function updateDeathKnifeExecutions(dt) {
    for (const enemy of state.enemies) {
      const execution = enemy.deathKnifeExecution;
      if (!execution) continue;
      if (enemy.dead) {
        resolveDeathKnifeExecutionOnDeath(enemy);
        delete enemy.deathKnifeExecution;
        continue;
      }
      execution.timer -= dt;
      if (execution.timer > 0) continue;
      delete enemy.deathKnifeExecution;
      damageEnemy(enemy, execution.damage, 'energy', false, 'deathKnife');
      grantDeathKnifeKill(execution.weapon, enemy);
    }
  }

  function updateForestBootsWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    weapon.timer = 0.5;
    const spikes = Array.from({ length: 12 }, () => {
      const start = 0.12 + gameRandom() * 0.42;
      return {
        angle: gameRandom() * Math.PI * 2,
        start,
        end: Math.min(0.96, start + 0.2 + gameRandom() * 0.24),
        width: 0.022 + gameRandom() * 0.018,
        color: gameRandom() < 0.5 ? '#b47bff' : '#8ee06a'
      };
    });
    state.patches.push({
      x: state.player.x,
      y: state.player.y,
      r: weapon.level >= 1 ? 0.4 : 0.3,
      life: weapon.level >= 3 ? 4 : 3,
      uses: weapon.level >= 1 ? 8 : 6,
      damage: weapon.level >= 2 ? 19 : 16,
      used: new Set(),
      spikes,
      dead: false
    });
  }

  function activateForestBoots(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    weapon.activeCooldown = 25;
    addEffect({
      kind: 'forestBurst',
      x: player.x,
      y: player.y,
      r: 4,
      life: 0.35,
      maxLife: 0.35,
      color: '#8ee06a'
    });
    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.isElite || enemy.isBoss) continue;
      if (dist2(player.x, player.y, enemy.x, enemy.y) > 4 * 4) continue;
      applyEnemyStun(enemy, 3);
      state.forestRoots.push({
        enemyId: enemy.id,
        timer: 3,
        contactHits: new Set()
      });
    }
    addDamageNumber(player.x, player.y - 0.9, '森林藤蔓', '#b6f28c');
  }

  function updateForestRoots(dt) {
    for (const root of state.forestRoots) {
      const target = state.enemies.find((enemy) => enemy.id === root.enemyId && !enemy.dead);
      if (!target) {
        root.timer = 0;
        continue;
      }
      for (const enemy of state.enemies) {
        if (enemy === target || enemy.dead || enemy.isElite || enemy.isBoss) continue;
        if (root.contactHits.has(enemy.id)) continue;
        if (dist2(target.x, target.y, enemy.x, enemy.y) > (target.r + enemy.r + 0.1) ** 2) continue;
        root.contactHits.add(enemy.id);
        damageEnemy(enemy, 16, 'poison', false, 'forestBoots', { spike: true });
      }
      root.timer -= dt;
    }
    state.forestRoots = state.forestRoots.filter((root) => root.timer > 0);
  }

  function updatePatches(dt) {
    for (const patch of state.patches) {
      if (patch.dead) continue;
      if (!patch.used) patch.used = new Set();
      patch.life -= dt;
      if (patch.life <= 0) {
        patch.dead = true;
        continue;
      }
      for (const enemy of state.enemies) {
        if (enemy.dead || patch.used.has(enemy.id)) continue;
        if (dist2(patch.x, patch.y, enemy.x, enemy.y) > (patch.r + enemy.r) ** 2) continue;
        patch.used.add(enemy.id);
        patch.uses -= 1;
        damageEnemy(enemy, patch.damage, 'poison', false, 'forestBoots', { spike: true });
        applyEnemySlow(enemy, 0.8, 2, 'forestBoots');
        if (patch.uses <= 0) {
          patch.dead = true;
          break;
        }
      }
    }
    state.patches = state.patches.filter((patch) => !patch.dead);
  }

  function updateBloodKnifeWeapon(weapon, dt) {
    const player = state.player;
    weapon.bloodHealCooldown = Math.max(0, weapon.bloodHealCooldown - dt);
    if (player.hp < 25 && weapon.bloodHealCooldown <= 0) {
      player.hp = Math.min(player.maxHp, player.hp + 10);
      weapon.bloodHealCooldown = 20;
    }

    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (weapon.bloodBuffTimer > 0) {
      weapon.bloodBuffTimer -= dt;
      if (weapon.bloodBuffTimer <= 0) weapon.activeCooldown = 10;
    }

    weapon.timer -= dt;
    if (weapon.timer > 0 || player.hp < 15) return;
    player.hp = Math.max(1, player.hp - 2);
    const damage = (weapon.level >= 3 ? 28 : 24) * (weapon.bloodBuffTimer > 0 ? 2 : 1);
    for (let i = 0; i < 24; i += 1) {
      const angle = (i / 24) * Math.PI * 2;
      state.projectiles.push({
        kind: 'bloodKnife',
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * 6,
        vy: Math.sin(angle) * 6,
        life: 2,
        r: 0.1,
        damage,
        trail: weapon.bloodBuffTimer > 0,
        dead: false
      });
    }
    weapon.timer = 1.5;
  }

  function activateBloodBuff(weapon) {
    if (weapon.level < 2 || weapon.activeCooldown > 0 || weapon.bloodBuffTimer > 0) return;
    const player = state.player;
    player.hp -= 10;
    handlePlayerHpLoss();
    if (player.hp <= 0) {
      player.hp = 0;
      endRun(false);
      return;
    }
    weapon.bloodBuffTimer = 10;
  }

  function updateCheatCodeWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    const player = state.player;
    let target = state.enemies.find((enemy) => enemy.id === weapon.cheatTargetId && isEnemyTargetable(enemy));
    if (!target) {
      const candidates = state.enemies.filter((enemy) => (
        isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 64
      ));
      if (candidates.length === 0) {
        weapon.cheatTimer = 0;
        weapon.cheatTargetId = null;
        return;
      }
      target = weapon.level >= 3
        ? highestHpEnemyWithin(player.x, player.y, 8)
        : candidates[Math.floor(gameRandom() * candidates.length)];
      if (!target) {
        weapon.cheatTimer = 0;
        weapon.cheatTargetId = null;
        return;
      }
      weapon.cheatTargetId = target.id;
      weapon.cheatTimer = (weapon.level >= 1 ? 2.1 : 2.4) * (player.hasLv999Cassette ? 2/3 : 1);
      return;
    }

    weapon.cheatTimer -= dt;
    if (weapon.cheatTimer > 0) return;
    executeCheatStrike(target);
    weapon.cheatTargetId = null;
    weapon.cheatTimer = 0;
  }

  function executeCheatStrike(enemy) {
    if (!enemy || enemy.dead) return;
    if (enemy.isElite) {
      damageEnemy(enemy, 240, 'energy', true, 'cheatCode');
    } else {
      damageEnemy(enemy, enemy.hp, 'true', true, 'cheatCode');
    }
  }

  function activateCheatCode(weapon) {
    if (weapon.level < 2 || weapon.activeCooldown > 0) return;
    const player = state.player;
    const candidates = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 64
    ));
    if (candidates.length === 0) return;
    for (let i = 0; i < 3; i += 1) {
      const target = candidates[Math.floor(gameRandom() * candidates.length)];
      executeCheatStrike(target);
    }
    weapon.activeCooldown = 20;
  }

  function updatePoisonSacBookWeapon(weapon, dt) {
    if (weapon.channelTimer <= 0) return;
    const player = state.player;
    if (isMovingInput() || player.hp < weapon.channelHp) {
      weapon.channelTimer = 0;
      showChannelInterrupted();
      endStationaryAction();
      return;
    }
    weapon.channelTimer -= dt;
    if (weapon.channelTimer > 0) return;
    weapon.channelTimer = 0;
    const count = weapon.level >= 3 ? 2 : 1;
    for (let i = 0; i < count; i += 1) {
      const angle = gameRandom() * Math.PI * 2;
      spawnPoisonSac(
        player.x + Math.cos(angle) * 0.5,
        player.y + Math.sin(angle) * 0.5,
        weapon.level
      );
    }
    addDamageNumber(player.x, player.y - 0.8, '毒胞诞生', '#b6f28c');
    endStationaryAction();
  }

  function spawnPoisonSac(x, y, level) {
    state.sacs.push({
      id: nextEntityId++,
      x: clamp(x, 0.3, WORLD.w - 0.3),
      y: clamp(y, 0.3, WORLD.h - 0.3),
      r: 0.28,
      speed: level >= 2 ? 0.9 : 0.6,
      level,
      primeTimer: 0,
      dead: false
    });
  }

  function updateSacs(dt) {
    for (const sac of state.sacs) {
      if (sac.dead) continue;
      if (sac.primeTimer > 0) {
        sac.primeTimer -= dt;
        if (sac.primeTimer <= 0) explodePoisonSac(sac);
        continue;
      }

      const target = nearestEnemy(sac.x, sac.y, Infinity);
      if (!target) continue;
      const distance = Math.hypot(target.x - sac.x, target.y - sac.y);
      if (distance <= 1.2) {
        sac.primeTimer = 1;
        continue;
      }
      if (distance > 0.001) {
        const step = Math.min(distance, sac.speed * dt);
        sac.x += ((target.x - sac.x) / distance) * step;
        sac.y += ((target.y - sac.y) / distance) * step;
      }
    }
    state.sacs = state.sacs.filter((sac) => !sac.dead);
  }

  function explodePoisonSac(sac) {
    if (sac.dead) return;
    sac.dead = true;
    if (window.GameAudio) GameAudio.explosion('poisonSacBook');
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const distance = Math.hypot(enemy.x - sac.x, enemy.y - sac.y);
      if (distance > 3.2) continue;
      const damage = 40 - 20 * (distance / 3.2);
      applySporeBlight(enemy, sac.level);
      damageEnemy(enemy, damage, 'poison', false, 'poisonSacBook', { explosion: true });
    }
    addEffect({
      kind: 'ring',
      x: sac.x,
      y: sac.y,
      r: 3.2,
      life: 0.3,
      maxLife: 0.3,
      color: '#9ae36b'
    });
  }

  function applySporeBlight(enemy, level) {
    if (!enemy || enemy.dead || enemy.immunePoison || enemy.immuneDot) return;
    enemy.sporeBlight = true;
    enemy.sporeLevel = level;
    enemy.sporeDotTimer = 1;
  }

  function updateIceSpikeGunWeapon(weapon, dt) {
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const target = selectIceSpikeTarget(weapon);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const player = state.player;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'iceSpikeOrb',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 2,
      r: 0.22,
      level: weapon.level,
      fieldCreated: false,
      dead: false
    });
    weapon.timer = 0.5;
  }

  function selectIceSpikeTarget(weapon) {
    const player = state.player;
    const candidates = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 64
    ));
    if (candidates.length === 0) return null;
    if (weapon.level < 2 || weapon.spikeMode === 'random') {
      return candidates[Math.floor(gameRandom() * candidates.length)];
    }
    let best = candidates[0];
    let bestValue = -Infinity;
    for (const enemy of candidates) {
      const distance = Math.hypot(enemy.x - player.x, enemy.y - player.y);
      const value = weapon.spikeMode === 'nearest'
        ? -distance
        : weapon.spikeMode === 'farthest'
          ? distance
          : enemy.hp;
      if (value > bestValue) {
        best = enemy;
        bestValue = value;
      }
    }
    return best;
  }

  function cycleIceSpikeMode(weapon) {
    const modes = ['random', 'farthest', 'nearest', 'highest'];
    const index = modes.indexOf(weapon.spikeMode);
    weapon.spikeMode = modes[(index + 1) % modes.length];
    const labels = {
      random: '随机',
      farthest: '最远',
      nearest: '最近',
      highest: '最高血量'
    };
    addDamageNumber(state.player.x, state.player.y - 0.8, labels[weapon.spikeMode], '#9be7ff');
  }

  function spawnIceSpikeField(projectile) {
    if (projectile.fieldCreated) return;
    projectile.fieldCreated = true;
    const level = projectile.level || 0;
    state.iceFields.push({
      id: nextEntityId++,
      x: projectile.x,
      y: projectile.y,
      r: level >= 3 ? 2.2 : 1.8,
      life: level >= 3 ? 2.5 : 2,
      maxLife: level >= 3 ? 2.5 : 2,
      level,
      dead: false
    });
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: level >= 3 ? 2.5 : 2,
      life: 0.25,
      maxLife: 0.25,
      color: '#9be7ff'
    });
  }

  function updateIceSpikeFields(dt) {
    for (const field of state.iceFields) {
      field.life -= dt;
      if (field.life <= 0) field.dead = true;
    }
    state.iceFields = state.iceFields.filter((field) => !field.dead);

    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      let inside = false;
      for (const field of state.iceFields) {
        if (dist2(enemy.x, enemy.y, field.x, field.y) <= field.r * field.r) {
          inside = true;
          break;
        }
      }
      if (!inside) {
        enemy.iceLastX = undefined;
        enemy.iceLastY = undefined;
        enemy.iceMoveAccum = 0;
        continue;
      }

      if (enemy.iceLastX === undefined) {
        enemy.iceLastX = enemy.x;
        enemy.iceLastY = enemy.y;
        continue;
      }
      const moved = Math.hypot(enemy.x - enemy.iceLastX, enemy.y - enemy.iceLastY);
      enemy.iceLastX = enemy.x;
      enemy.iceLastY = enemy.y;
      enemy.iceMoveAccum = (enemy.iceMoveAccum || 0) + moved;
      while (enemy.iceMoveAccum >= 0.1) {
        enemy.iceMoveAccum -= 0.1;
        damageEnemy(enemy, 1, 'physical', false, 'iceSpikeGun', { spike: true });
        if (enemy.dead) break;
      }
    }
  }

  function updateDeathDiceWeapon(weapon, dt) {
    if (weapon.diceFollowupRolls > 0) {
      weapon.diceFollowupTimer -= dt;
      if (weapon.diceFollowupTimer <= 0) {
        const rolls = weapon.diceFollowupRolls;
        weapon.diceFollowupRolls = 0;
        for (let i = 0; i < rolls && state.mode === 'playing'; i += 1) {
          resolveDeathDiceFace(weapon, { extraRolls: 0 }, 0, rollDiceFollowupFace(weapon));
        }
      }
      return;
    }
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    weapon.timer = weapon.level >= 3 ? 1.6 : 2;
    rollDeathDice(weapon);
  }

  function rollDeathDice(weapon) {
    const rollState = { extraRolls: 0 };
    resolveDeathDiceFace(weapon, rollState, 0);
  }

  function resolveDeathDiceFace(weapon, rollState, depth, forcedFace = null) {
    const face = forcedFace ?? rollDeathDiceFace(weapon);
    weapon.lastRoll = face;

    const player = state.player;
    if (face === 1) {
      if (weapon.level >= 1) {
        player.hp = Math.min(player.maxHp, player.hp + 3);
        addDamageNumber(player.x, player.y - 0.75, '骰子 1 · +3HP', '#8fffc4');
      } else {
        addDamageNumber(player.x, player.y - 0.75, '骰子 1', '#8ea3c4');
      }
    } else if (face === 2) {
      const target = highestHpEnemyWithin(player.x, player.y, 2);
      if (target) {
        damageEnemy(target, 200, 'physical', false, 'deathDice');
        addDamageNumber(player.x, player.y - 0.75, '骰子 2', '#ffcf72');
      }
    } else if (face === 3) {
      addDamageNumber(player.x, player.y - 0.75, '骰子 3', '#ffe66d');
      player.hp -= 2;
      state.damageTaken += 1;
      handlePlayerHpLoss();
      if (player.hp <= 0) {
        player.hp = 0;
        endRun(false);
        return;
      }
      player.diceShield = true;
    } else if (face === 4) {
      addDamageNumber(player.x, player.y - 0.75, '骰子 4', '#ffcf72');
      for (let i = 0; i < 16; i += 1) {
        const angle = (i / 16) * Math.PI * 2;
        state.projectiles.push({
          kind: 'diceShot',
          x: player.x,
          y: player.y,
          vx: Math.cos(angle) * 6,
          vy: Math.sin(angle) * 6,
          life: 1.5,
          r: 0.1,
          damage: 25,
          dead: false
        });
      }
    } else if (face === 5) {
      addDamageNumber(player.x, player.y - 0.75, '骰子 5', '#ffcf72');
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        if (dist2(player.x, player.y, enemy.x, enemy.y) <= 100) {
          damageEnemy(enemy, 15, 'physical', true, 'deathDice');
        }
      }
      addEffect({
        kind: 'ring',
        x: player.x,
        y: player.y,
        r: 10,
        life: 0.3,
        maxLife: 0.3,
        color: '#ffcf72'
      });
    } else if (face === 6) {
      addDamageNumber(player.x, player.y - 0.75, '骰子 6', '#ffe66d');
      weapon.diceFollowupTimer = 0.2;
      weapon.diceFollowupRolls = 2;
    }
  }

  function rollDiceFollowupFace(weapon) {
    return chooseDiceFace(weapon, true);
  }

  function rollDeathDiceFace(weapon) {
    return chooseDiceFace(weapon, false);
  }

  function chooseDiceFace(weapon, followup) {
    let allowed = followup ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6];

    if (weapon.level >= 2) {
      const player = state.player;
      allowed = allowed.filter((face) => {
        if (face === 1) return player.hp < player.maxHp;
        if (face === 2) return Boolean(highestHpEnemyWithin(player.x, player.y, 2));
        if (face === 3) return !player.diceShield;
        return true;
      });
    }

    if (allowed.length === 0) return followup ? 4 : 6;
    return allowed[Math.floor(gameRandom() * allowed.length)];
  }

  function updateLauncherBoxWeapon(weapon, dt) {
    if (!weapon.building) return;
    if (isMovingInput()) {
      weapon.building = false;
      weapon.buildTimer = 0;
      endStationaryAction();
      return;
    }
    weapon.buildTimer -= dt;
    if (weapon.buildTimer <= 0) {
      weapon.building = false;
      weapon.buildTimer = 0;
      placeLauncher(weapon);
      endStationaryAction();
    }
  }

  function placeLauncher(weapon) {
    const maxLaunchers = 4 + (weapon.level >= 1 ? 1 : 0) + getEngineeringBuildCapBonus();
    if (state.launchers.length >= maxLaunchers) state.launchers.shift();
    const hp = weapon.level >= 2 ? 40 : 30;
    state.launchers.push({
      id: nextEntityId++,
      x: state.player.x,
      y: state.player.y,
      r: 0.3,
      hp,
      maxHp: hp,
      timer: 0.8,
      level: weapon.level,
      dead: false
    });
    showBuildComplete();
  }

  function findLauncherTarget(launcher) {
    if (launcher.level >= 3) {
      let elite = null;
      let bestDistance = 8 * 8;
      for (const enemy of state.enemies) {
        if (!isEnemyTargetable(enemy) || !enemy.isElite) continue;
        const distance = dist2(launcher.x, launcher.y, enemy.x, enemy.y);
        if (distance <= bestDistance) {
          bestDistance = distance;
          elite = enemy;
        }
      }
      if (elite) return elite;
    }
    return nearestEnemy(launcher.x, launcher.y, 8);
  }

  function updateLaunchers(dt) {
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      enemy.launcherContactCd = Math.max(0, (enemy.launcherContactCd || 0) - dt);
      if (enemy.launcherContactCd > 0) continue;
      for (const launcher of state.launchers) {
        if (launcher.dead) continue;
        if (dist2(enemy.x, enemy.y, launcher.x, launcher.y) > (enemy.r + launcher.r) ** 2) continue;
        if (enemy.target && enemy.target.type === 'launcher' && enemy.target.ref === launcher) {
          enemy.launcherContactCd = 1;
          break;
        }
        damageLauncher(launcher, enemy.damage);
        enemy.launcherContactCd = 1;
        break;
      }
    }

    for (const launcher of state.launchers) {
      if (launcher.dead) continue;
      launcher.timer -= dt;
      if (launcher.timer > 0) continue;
      const target = findLauncherTarget(launcher);
      if (!target) {
        launcher.timer = 0.1;
        continue;
      }
      launcher.timer = 0.8;
      const angle = Math.atan2(target.y - launcher.y, target.x - launcher.x);
      state.projectiles.push({
        kind: 'launcherArrow',
        x: launcher.x,
        y: launcher.y,
        vx: Math.cos(angle) * 6,
        vy: Math.sin(angle) * 6,
        life: 2,
        r: 0.1,
        damage: 10,
        pierce: launcher.level >= 2 ? 5 : 4,
        eliteBonus: launcher.level >= 3 ? 10 : 0,
        vulnerable: launcher.level >= 1,
        hitIds: new Set(),
        dead: false
      });
    }
    state.launchers = state.launchers.filter((launcher) => !launcher.dead);
  }

  function damageLauncher(launcher, amount) {
    if (!launcher || launcher.dead) return;
    launcher.hp -= amount;
    if (launcher.hp <= 0) {
      launcher.hp = 0;
      launcher.dead = true;
      notifyPlayerCreationDeath(launcher.x, launcher.y);
      addDamageNumber(launcher.x, launcher.y - 0.5, '损坏', '#ff8398');
    }
  }

  function necroSoulCap(weapon) {
    return weapon.level >= 2 ? 30 : 20;
  }

  function gainNecroSouls(amount) {
    const weapon = getPlayerWeapon('necroBook');
    if (!weapon) return;
    const cap = necroSoulCap(weapon);
    const guard = state.undeadGuard;
    if (weapon.souls >= cap) {
      if (weapon.level >= 1 && guard && !guard.dead) {
        guard.hp = Math.min(guard.maxHp, guard.hp + amount);
      }
      return;
    }
    const gained = Math.min(amount, cap - weapon.souls);
    weapon.souls += gained;
    const overflow = amount - gained;
    if (overflow > 0 && weapon.level >= 1 && guard && !guard.dead) {
      guard.hp = Math.min(guard.maxHp, guard.hp + overflow);
    }
  }

  function updateNecroBookWeapon(weapon, dt) {
    const player = state.player;
    player.necroSpeedBonus = weapon.souls * 0.006;

    if (weapon.level >= 1 && !weapon.entrySummoned) {
      weapon.entrySummoned = true;
      summonNecroGuard(weapon, 10);
    }

    if (weapon.channelTimer <= 0) return;
    if (isMovingInput() || player.hp < weapon.channelHp) {
      weapon.channelTimer = 0;
      showChannelInterrupted();
      endStationaryAction();
      return;
    }
    weapon.channelTimer -= dt;
    if (weapon.channelTimer > 0) return;
    weapon.channelTimer = 0;
    const souls = weapon.souls;
    weapon.souls = 0;
    summonNecroGuard(weapon, souls);
    endStationaryAction();
  }

  function summonNecroGuard(weapon, soulsUsed) {
    const player = state.player;
    if (state.undeadGuard) state.undeadGuard.dead = true;
    const highLevel = weapon.level >= 2;
    const hp = 5 + 0.5 * soulsUsed;
    const meleeDamage = highLevel ? 26 + 0.8 * soulsUsed : 18 + 0.5 * soulsUsed;
    state.undeadGuard = {
      id: nextEntityId++,
      x: player.x - 0.7,
      y: player.y,
      r: 0.34,
      hp,
      maxHp: hp,
      meleeDamage,
      attackTimer: 0.8,
      hitFlash: 0,
      level: weapon.level,
      soulsUsed,
      dead: false
    };
    addDamageNumber(player.x, player.y - 0.9, `护卫 ${Math.round(hp)}HP`, '#a9d7ff');
  }

  function updateUndeadGuard(dt) {
    const guard = state.undeadGuard;
    const player = state.player;
    if (!guard || guard.dead || !player) return;
    guard.hitFlash = Math.max(0, guard.hitFlash - dt);
    guard.x = player.x - 0.7;
    guard.y = player.y;

    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      enemy.undeadContactCd = Math.max(0, (enemy.undeadContactCd || 0) - dt);
      if (enemy.undeadContactCd > 0) continue;
      if (dist2(guard.x, guard.y, enemy.x, enemy.y) > (guard.r + enemy.r) ** 2) continue;
      damageUndeadGuard(guard, enemy.damage, false);
      enemy.undeadContactCd = 1;
      if (guard.dead) return;
    }

    guard.attackTimer -= dt;
    if (guard.attackTimer > 0) return;

    const meleeTarget = nearestEnemy(guard.x, guard.y, 2.4);
    if (meleeTarget) {
      const angle = Math.atan2(meleeTarget.y - guard.y, meleeTarget.x - guard.x);
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        if (dist2(guard.x, guard.y, enemy.x, enemy.y) > 2.4 * 2.4) continue;
        const enemyAngle = Math.atan2(enemy.y - guard.y, enemy.x - guard.x);
        if (Math.abs(normalizeAngle(enemyAngle - angle)) > Math.PI / 2) continue;
        damageEnemy(enemy, guard.meleeDamage, 'energy', false, 'necroBook');
      }
      addEffect({
        kind: 'necroSlash',
        x: guard.x,
        y: guard.y,
        r: 2.4,
        angle,
        life: 0.26,
        maxLife: 0.26,
        color: '#a9d7ff'
      });
      guard.attackTimer = 0.8;
      return;
    }

    if (guard.level >= 3) {
      const rangedTarget = nearestEnemy(guard.x, guard.y, 8);
      if (rangedTarget) {
        const angle = Math.atan2(rangedTarget.y - guard.y, rangedTarget.x - guard.x);
        for (let i = -1; i <= 1; i += 1) {
          const spread = angle + i * (15 * Math.PI / 180);
          state.projectiles.push({
            kind: 'undeadArrow',
            x: guard.x,
            y: guard.y,
            vx: Math.cos(spread) * 4,
            vy: Math.sin(spread) * 4,
            life: 3,
            r: 0.1,
            damage: guard.meleeDamage / 4,
            pierce: 3,
            hitIds: new Set(),
            dead: false
          });
        }
        guard.attackTimer = 0.8;
        return;
      }
    }

    guard.attackTimer = 0.15;
  }

  function damageUndeadGuard(guard, amount, isTrue = false) {
    if (!guard || guard.dead) return;
    const damage = isTrue ? amount : amount * 0.5;
    guard.hp -= damage;
    guard.hitFlash = 0.08;
    addDamageNumber(guard.x, guard.y - 0.5, formatNumber(damage), '#a9d7ff');
    if (guard.hp <= 0) {
      guard.hp = 0;
      guard.dead = true;
      notifyPlayerCreationDeath(guard.x, guard.y);
      state.undeadGuard = null;
      notifyUnitDeath(guard.x, guard.y);
    }
  }

  const DURIAN_TARGET_MODES = ['nearest', 'random', 'farthest', 'highest'];
  const DURIAN_TARGET_LABELS = {
    random: '随机',
    farthest: '最远',
    nearest: '最近',
    highest: '最高血'
  };

  function cycleDurianTargetMode(weapon) {
    const modes = DURIAN_TARGET_MODES;
    const index = modes.indexOf(weapon.durianMode);
    weapon.durianMode = modes[(index + 1) % modes.length];
    addDamageNumber(
      state.player.x,
      state.player.y - 0.8,
      `索敌 ${DURIAN_TARGET_LABELS[weapon.durianMode]}`,
      '#c7e36b'
    );
  }

  function findDurianTarget(player, mode) {
    const candidates = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) &&
      dist2(player.x, player.y, enemy.x, enemy.y) <= 8 * 8
    ));
    if (candidates.length === 0) return null;
    if (mode === 'random') return candidates[Math.floor(gameRandom() * candidates.length)];
    if (mode === 'highest') {
      return candidates.reduce((best, enemy) => (enemy.hp > best.hp ? enemy : best), candidates[0]);
    }
    if (mode === 'farthest') {
      return candidates.reduce((best, enemy) => (
        dist2(player.x, player.y, enemy.x, enemy.y) > dist2(player.x, player.y, best.x, best.y)
          ? enemy
          : best
      ), candidates[0]);
    }
    return candidates.reduce((best, enemy) => (
      dist2(player.x, player.y, enemy.x, enemy.y) < dist2(player.x, player.y, best.x, best.y)
        ? enemy
        : best
    ), candidates[0]);
  }

  function fireDurianProjectile(weapon, angle) {
    state.projectiles.push({
      kind: 'durian',
      x: state.player.x,
      y: state.player.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 3,
      r: 0.18,
      damage: weapon.level >= 1 ? 14 : 10,
      level: weapon.level,
      dead: false
    });
  }

  function updateDurianBoxWeapon(weapon, dt) {
    updateDurianStatuses(weapon, dt);
    if (weapon.bakingGlovesSecondShot) {
      weapon.bakingGlovesSecondShot.timer -= dt;
      if (weapon.bakingGlovesSecondShot.timer <= 0) {
        fireDurianProjectile(weapon, weapon.bakingGlovesSecondShot.angle);
        weapon.bakingGlovesSecondShot = null;
      }
    }
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    const mode = weapon.level >= 2 ? weapon.durianMode : 'nearest';
    const target = findDurianTarget(player, mode);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    fireDurianProjectile(weapon, angle);
    const hasBakingGloves = player.relicIds && player.relicIds.includes('bakingGloves');
    if (hasBakingGloves) {
      weapon.bakingGlovesSecondShot = { timer: 0.1, angle };
      weapon.timer = 0.9;
    } else {
      weapon.timer = 0.6;
    }
  }

  function updateDurianStatuses(weapon, dt) {
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      if (enemy.durianScentTimer > 0) {
        enemy.durianScentTimer = Math.max(0, enemy.durianScentTimer - dt);
        if (enemy.durianScentTimer === 0) {
          enemy.durianScentStacks = 0;
          enemy.durianScale = 1;
          enemy.r = enemy.baseR;
        }
      }
      enemy.durianInsideAura = false;
    }

    const auraRadius = weapon.level >= 3 ? 3.2 : 2.8;
    for (const carrier of state.enemies) {
      if (carrier.dead || carrier.durianScentStacks < 2) continue;
      carrier.durianAuraRadius = auraRadius;
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        if (dist2(carrier.x, carrier.y, enemy.x, enemy.y) <= auraRadius * auraRadius) {
          enemy.durianInsideAura = true;
        }
      }
    }

    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      if (!enemy.durianInsideAura) {
        enemy.durianPoison = null;
        enemy.durianVulnerable = false;
        continue;
      }
      if (enemy.immunePoison || enemy.immuneDot) {
        enemy.durianPoison = null;
        enemy.durianVulnerable = false;
        continue;
      }
      if (!enemy.durianPoison) {
        enemy.durianPoison = { timer: 0.5, tickDamage: weapon.level >= 3 ? 8 : 6 };
      }
      enemy.durianVulnerable = weapon.level >= 2;
      enemy.durianPoison.timer -= dt;
      if (enemy.durianPoison.timer <= 0) {
        enemy.durianPoison.timer += 0.5;
        damageEnemy(enemy, enemy.durianPoison.tickDamage, 'poison', false, 'durianBox', { dot: true });
        if (enemy.dead) continue;
      }
    }
  }

  function applyDurianScent(enemy, level) {
    if (!enemy || enemy.dead) return;
    enemy.durianScentStacks = Math.min(3, (enemy.durianScentStacks || 0) + 1);
    enemy.durianScentTimer = 6;
    enemy.durianScale = level >= 1 ? 1.2 : 1.1;
    enemy.r = enemy.baseR * enemy.durianScale;
    applyEnemySlow(enemy, 0.8, 6, 'durianBoxScent');
  }

  function updateStickyGrenadeWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    const candidates = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 25
    ));
    if (candidates.length === 0) {
      weapon.timer = 0.1;
      return;
    }
    const target = candidates[Math.floor(gameRandom() * candidates.length)];
    throwStickyGrenade(target, weapon, true);
    weapon.timer = weapon.level >= 2 ? 1.4 : 1.6;
  }

  function activateStickyGrenadeBarrage(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    const targets = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(player.x, player.y, enemy.x, enemy.y) <= 25
    ));
    if (targets.length === 0) return;
    for (const target of targets) {
      throwStickyGrenade(target, weapon, false);
    }
    weapon.activeCooldown = 45;
  }

  function throwStickyGrenade(target, weapon, pull) {
    state.grenades.push({
      id: nextEntityId++,
      x: target.x,
      y: target.y,
      targetId: target.id,
      r: 3,
      damageMax: weapon.level >= 3 ? 60 : 50,
      damageMin: weapon.level >= 3 ? 30 : 25,
      timer: 1,
      pull,
      dead: false
    });
    if (pull) pullEnemiesToward(target.x, target.y, 3);
  }

  function pullEnemiesToward(x, y, radius) {
    queueEnemyPull(x, y, radius, 0.33, 0.16, { eliteFactor: 0.5 });
  }

  function updateGrenades(dt) {
    for (const grenade of state.grenades) {
      if (grenade.dead) continue;
      const target = state.enemies.find((enemy) => enemy.id === grenade.targetId && !enemy.dead);
      if (target) {
        grenade.x = target.x;
        grenade.y = target.y;
      }
      grenade.timer -= dt;
      if (grenade.timer <= 0) explodeStickyGrenade(grenade);
    }
    state.grenades = state.grenades.filter((grenade) => !grenade.dead);
  }

  function explodeStickyGrenade(grenade) {
    if (grenade.dead) return;
    grenade.dead = true;
    if (window.GameAudio) GameAudio.explosion('stickyGrenade');
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const distance = Math.hypot(enemy.x - grenade.x, enemy.y - grenade.y);
      if (distance > grenade.r) continue;
      const damage = grenade.damageMax
        - (grenade.damageMax - grenade.damageMin) * (distance / grenade.r);
      damageEnemy(enemy, damage, 'physical', false, 'stickyGrenade', { explosion: true });
    }
    addEffect({
      kind: 'ring',
      x: grenade.x,
      y: grenade.y,
      r: grenade.r,
      life: 0.3,
      maxLife: 0.3,
      color: '#ffb86b'
    });
  }

  function updateColorBalloonWeapon(weapon, dt) {
    if (hasPlayerWeapon('balloonPump')) {
      weapon.balloonCharging = false;
      weapon.balloonHoldTimer = 0;
      return;
    }
    if (!weapon.balloonCharging) return;
    weapon.balloonHoldTimer += dt;
    if (weapon.balloonHoldTimer >= 3) {
      weapon.balloonCharging = false;
      weapon.balloonHoldTimer = 0;
      state.player.heldWeaponIndex = -1;
      explodeFullHoldBalloon(weapon);
    }
  }

  function releaseColorBalloonCharge(weapon) {
    if (!weapon.balloonCharging) return;
    const held = weapon.balloonHoldTimer;
    weapon.balloonCharging = false;
    weapon.balloonHoldTimer = 0;
    if (held < 2) {
      addDamageNumber(state.player.x, state.player.y - 0.8, '蓄气不足', '#8ea3c4');
      return;
    }
    spawnColorBalloon(weapon, Math.min(held, 2.99));
  }

  function balloonRadius(weapon, holdSeconds) {
    return (weapon.level >= 3 ? 1.8 : 1.2) + holdSeconds;
  }

  function balloonDamage(weapon) {
    const max = weapon.level >= 3 ? 64 : 52;
    return { max, min: max * 0.5 };
  }

  function spawnColorBalloon(weapon, holdSeconds) {
    const player = state.player;
    const target = nearestEnemy(player.x, player.y, Infinity);
    let dx = player.facing.x;
    let dy = player.facing.y;
    if (target) {
      const angle = Math.atan2(target.y - player.y, target.x - player.x);
      dx = Math.cos(angle);
      dy = Math.sin(angle);
    }
    const damage = balloonDamage(weapon);
    state.balloons.push({
      x: player.x,
      y: player.y,
      dx,
      dy,
      speed: weapon.level >= 1 ? 1.5 : 1,
      life: 10,
      radius: balloonRadius(weapon, holdSeconds),
      damageMax: damage.max,
      damageMin: damage.min,
      knockback: weapon.level >= 1 ? 1 : 0.8,
      level: weapon.level,
      dead: false
    });
    addDamageNumber(player.x, player.y - 0.8, '气球', '#ff9ad5');
  }

  function updateBalloons(dt) {
    for (const balloon of state.balloons) {
      if (balloon.dead) continue;
      balloon.life -= dt;
      if (balloon.life <= 0) {
        balloon.dead = true;
        continue;
      }
      const target = nearestEnemy(balloon.x, balloon.y, Infinity);
      if (target) {
        const angle = Math.atan2(target.y - balloon.y, target.x - balloon.x);
        balloon.dx = Math.cos(angle);
        balloon.dy = Math.sin(angle);
      }
      balloon.x += balloon.dx * balloon.speed * dt;
      balloon.y += balloon.dy * balloon.speed * dt;

      let hit = false;
      for (const enemy of state.enemies) {
        if (enemy.dead) continue;
        const hitDistance = 0.1 + enemy.r;
        if (dist2(balloon.x, balloon.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
          hit = true;
          break;
        }
      }
      if (hit) explodeColorBalloon(balloon);
    }
    state.balloons = state.balloons.filter((balloon) => !balloon.dead);
  }

  function explodeColorBalloon(balloon) {
    if (balloon.dead) return;
    balloon.dead = true;
    const pump = getPlayerWeapon('balloonPump');
    applyBalloonExplosion(
      balloon.x,
      balloon.y,
      balloon.radius,
      balloon.damageMax,
      balloon.damageMin,
      balloon.knockback,
      balloon.level,
      pump ? pump.level : 0,
      true
    );
  }

  function explodeFullHoldBalloon(weapon) {
    const player = state.player;
    const radius = balloonRadius(weapon, 3);
    const damage = balloonDamage(weapon);
    applyBalloonExplosion(
      player.x,
      player.y,
      radius,
      damage.max,
      damage.min,
      weapon.level >= 1 ? 1 : 0.8,
      weapon.level,
      hasPlayerWeapon('balloonPump') ? getPlayerWeapon('balloonPump').level : 0,
      true
    );
    player.hp -= 5;
    state.damageTaken += 5;
    addDamageNumber(player.x, player.y - 0.7, '自伤 5', '#ff8398');
    handlePlayerHpLoss();
    if (player.hp <= 0) {
      player.hp = 0;
      endRun(false);
    }
  }

  function applyBalloonExplosion(x, y, radius, damageMax, damageMin, knockback, balloonLevel, pumpLevel, scheduleSecondary, sourceId = 'colorBalloon') {
    if (window.GameAudio) GameAudio.explosion(sourceId);
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const distance = Math.hypot(enemy.x - x, enemy.y - y);
      if (distance > radius) continue;
      const damage = damageMax - (damageMax - damageMin) * (distance / radius);
      damageEnemy(enemy, damage, 'physical', false, sourceId, { explosion: true });
      if (enemy.dead) continue;
      const angle = Math.atan2(enemy.y - y, enemy.x - x);
      applyEnemyKnockback(enemy, knockback, angle);
      if (balloonLevel >= 2) applyEnemyStun(enemy, 0.8);
      if (pumpLevel >= 2) {
        damageEnemy(enemy, 3, 'ice', false, 'balloonPump');
        if (!enemy.dead) damageEnemy(enemy, 3, 'poison', false, 'balloonPump');
        if (!enemy.dead) damageEnemy(enemy, 3, 'energy', true, 'balloonPump');
      }
    }
    addEffect({
      kind: 'ring',
      x,
      y,
      r: radius,
      life: 0.3,
      maxLife: 0.3,
      color: '#ff9ad5'
    });

    if (scheduleSecondary && pumpLevel >= 3) {
      state.balloonBursts.push({
        x,
        y,
        radius,
        damageMax: damageMax * 0.25,
        damageMin: damageMin * 0.25,
        knockback,
        balloonLevel,
        pumpLevel,
        sourceId,
        timer: 0.3,
        dead: false
      });
    }
  }

  function updateBalloonBursts(dt) {
    for (const burst of state.balloonBursts) {
      if (burst.dead) continue;
      burst.timer -= dt;
      if (burst.timer > 0) continue;
      burst.dead = true;
      applyBalloonExplosion(
        burst.x,
        burst.y,
        burst.radius,
        burst.damageMax,
        burst.damageMin,
        burst.knockback,
        burst.balloonLevel,
        burst.pumpLevel,
        false,
        burst.sourceId || 'colorBalloon'
      );
    }
    state.balloonBursts = state.balloonBursts.filter((burst) => !burst.dead);
  }

  function updateBalloonPumpWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);

    if (weapon.flightTimer > 0) {
      weapon.flightTimer -= dt;
      if (weapon.flightTimer <= 0) {
        weapon.flightTimer = 0;
        player.balloonFlightTimer = 0;
        player.balloonSpeedTimer = 0;
        const balloon = getPlayerWeapon('colorBalloon');
        const balloonLevel = balloon ? balloon.level : 0;
        const maxDamage = weapon.level >= 3 ? 120 : 100;
        applyBalloonExplosion(
          player.x,
          player.y,
          4,
          maxDamage,
          maxDamage * 0.5,
          weapon.level >= 3 ? 2.4 : 2,
          balloonLevel,
          weapon.level,
          true,
          'balloonPump'
        );
        weapon.activeCooldown = 30;
      }
      return;
    }

    const balloon = getPlayerWeapon('colorBalloon');
    if (balloon) {
      weapon.autoPuffTimer -= dt;
      if (weapon.autoPuffTimer <= 0) {
        weapon.autoPuffTimer = 2;
        spawnColorBalloon(balloon, weapon.level >= 1 ? 2.5 : 2);
      }
      return;
    }

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const range = weapon.level >= 2 ? 3.2 : weapon.level >= 1 ? 2.8 : 2.4;
    const target = nearestEnemy(player.x, player.y, range);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    const halfAngle = (weapon.level >= 2 ? 22 : 15) * Math.PI / 180;
    const damage = weapon.level >= 3 ? 19 : weapon.level >= 1 ? 13 : 11;
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      if (dist2(player.x, player.y, enemy.x, enemy.y) > range * range) continue;
      const enemyAngle = Math.atan2(enemy.y - player.y, enemy.x - player.x);
      if (Math.abs(normalizeAngle(enemyAngle - angle)) > halfAngle) continue;
      damageEnemy(enemy, damage, 'energy', false, 'balloonPump');
      if (!enemy.dead) applyEnemyKnockback(enemy, 0.2, angle);
    }
    addEffect({
      kind: 'cone',
      x: player.x,
      y: player.y,
      r: range,
      angle,
      halfAngle,
      life: 0.15,
      maxLife: 0.15,
      color: '#ffd1ee'
    });
    weapon.timer = 0.3;
  }

  function activateBalloonFlight(weapon) {
    const balloon = getPlayerWeapon('colorBalloon');
    if (!balloon || weapon.activeCooldown > 0 || weapon.flightTimer > 0) return;
    if (state.player.balloonFlightTimer > 0) return;
    weapon.flightTimer = 3;
    state.player.balloonFlightTimer = 3;
    state.player.balloonSpeedTimer = 3;
    state.player.invuln = Math.max(state.player.invuln, 3.1);
    addDamageNumber(state.player.x, state.player.y - 0.9, '升空', '#ff9ad5d1');
  }

  const STAR_STAFF_SHOT_ROTATION = Math.PI * 24 / 180;

  function activateIceFireTome(weapon) {
    if (!weapon || weapon.activeCooldown > 0) return;
    weapon.elementMode = weapon.elementMode === 'fire' ? 'ice' : 'fire';
    weapon.activeCooldown = 1;
    addDamageNumber(
      state.player.x,
      state.player.y - 0.85,
      weapon.elementMode === 'fire' ? '火模式' : '冰模式',
      weapon.elementMode === 'fire' ? '#ffba72' : '#8fdcff'
    );
  }

  function updateIceFireTomeWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    const fireMode = weapon.elementMode === 'fire';
    const target = fireMode
      ? farthestEnemy(player.x, player.y, 10)
      : nearestEnemy(player.x, player.y, 10);

    if (!target) {
      weapon.timer = 0.1;
      return;
    }

    const damage = weapon.level >= 3 ? 32 : 24;
    addEffect({
      kind: fireMode ? 'flameFade' : 'iceShatter',
      x: target.x,
      y: target.y,
      r: (target.r || 0.4) + 0.42,
      life: 0.3,
      maxLife: 0.3,
      seed: gameRandom() * Math.PI * 2
    });
    damageEnemy(target, damage, fireMode ? 'energy' : 'ice', false, 'iceFireTome');
    if (!target.dead) {
      state.elementMarks[fireMode ? 'fire' : 'ice'] = target.id;
      if (weapon.level >= 2) applyEnemyStun(target, 0.4);
    }
    weapon.timer = 1;
  }

  function getElementMarkedEnemy(kind) {
    const id = state.elementMarks[kind];
    if (id === null || id === undefined) return null;
    const enemy = state.enemies.find((item) => item.id === id && !item.dead);
    return enemy || null;
  }

  function updateElementLink(dt) {
    const ice = getElementMarkedEnemy('ice');
    const fire = getElementMarkedEnemy('fire');
    if (!ice) state.elementMarks.ice = null;
    if (!fire) state.elementMarks.fire = null;

    if (!ice || !fire || ice === fire) {
      state.elementLinkTimer = 0.5;
      state.elementLinkPair = '';
      return;
    }

    const key = `${ice.id}:${fire.id}`;
    if (state.elementLinkPair !== key) {
      state.elementLinkPair = key;
      state.elementLinkTimer = 0.5;
    }

    state.elementLinkTimer -= dt;
    if (state.elementLinkTimer > 0) return;
    state.elementLinkTimer += 0.5;

    const weapon = getPlayerWeapon('iceFireTome');
    if (!weapon) return;
    const lineDamage = weapon.level >= 1 ? 10 : 8;
    const halfWidth = 0.25;

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy) || enemy === ice || enemy === fire) continue;
      if (distanceToSegment(enemy.x, enemy.y, ice.x, ice.y, fire.x, fire.y) > enemy.r + halfWidth) continue;
      damageEnemy(enemy, lineDamage, 'energy', false, 'iceFireTome', { dot: true });
      if (!enemy.dead) {
        damageEnemy(enemy, lineDamage, 'ice', false, 'iceFireTome', { dot: true });
      }
    }
  }

  function activateDoubleDrama(weapon) {
    const player = state.player;
    if (!player) return;

    const puppet = state.dramaPuppet;
    if (!puppet) {
      if (weapon.activeCooldown > 0) return;
      state.dramaPuppet = {
        x: player.x,
        y: player.y,
        timer: weapon.level >= 2 ? 80 : 60
      };
      addEffect({
        kind: 'ring',
        x: player.x,
        y: player.y,
        r: 0.9,
        life: 0.35,
        maxLife: 0.35,
        color: '#c7a6ff'
      });
      addDamageNumber(player.x, player.y - 0.85, '面具傀儡', '#d9c4ff');
      return;
    }

    const distance = Math.hypot(player.x - puppet.x, player.y - puppet.y);
    const radius = (weapon.level >= 3 ? 3 : 2) + 0.1 * distance;
    const maxDamage = (weapon.level >= 3 ? 70 : 30) + 3 * distance;
    const minDamage = maxDamage * 0.5;
    const explosionX = player.x;
    const explosionY = player.y;

    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const enemyDistance = Math.hypot(enemy.x - explosionX, enemy.y - explosionY);
      if (enemyDistance > radius) continue;
      const falloff = radius > 0 ? clamp(enemyDistance / radius, 0, 1) : 0;
      const damage = maxDamage - (maxDamage - minDamage) * falloff;
      damageEnemy(enemy, damage, 'energy', false, 'doubleDrama', { explosion: true });
    }

    state.dramaPuppet = null;
    weapon.activeCooldown = weapon.level >= 1 ? 25 : 30;
    player.x = clamp(puppet.x, player.r, WORLD.w - player.r);
    player.y = clamp(puppet.y, player.r, WORLD.h - player.r);
    state.camera.x = player.x;
    state.camera.y = player.y;
    updateCamera();
    state.shake = Math.max(state.shake, 0.32);

    addEffect({
      kind: 'ring',
      x: explosionX,
      y: explosionY,
      r: radius,
      life: 0.4,
      maxLife: 0.4,
      color: '#d7b8ff'
    });
    addEffect({
      kind: 'ring',
      x: player.x,
      y: player.y,
      r: 1.1,
      life: 0.3,
      maxLife: 0.3,
      color: '#ff9ab8'
    });
    addDamageNumber(explosionX, explosionY - 0.9, '双面戏剧', '#e4ccff');
  }

  function updateDramaPuppet(dt) {
    if (!state.dramaPuppet) return;
    state.dramaPuppet.timer -= dt;
    if (state.dramaPuppet.timer <= 0) {
      state.dramaPuppet = null;
      showRunNotice('傀儡消散~', '#c7a6ff', 1.5);
    }
  }

  function starStaffDamage(level) {
    return level >= 1 ? 30 : 24;
  }

  function spawnStarProjectile(x, y, angle, level) {
    state.projectiles.push({
      kind: 'star',
      x,
      y,
      vx: Math.cos(angle) * 3,
      vy: Math.sin(angle) * 3,
      speed: 3,
      life: 5,
      r: 0.2,
      damage: starStaffDamage(level),
      level,
      age: 0,
      spin: 0,
      spinSpeed: 7,
      dead: false
    });
  }

  function updateStarStaffWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const player = state.player;
    const target = nearestEnemy(player.x, player.y, Infinity);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    spawnStarProjectile(player.x, player.y, angle, weapon.level);
    weapon.timer = weapon.level >= 2 ? 1 : 1.2;
  }

  function activateStarStaff(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    for (let direction = 0; direction < 5; direction += 1) {
      const baseAngle = direction * (Math.PI * 2 / 5);
      for (let index = 0; index < 3; index += 1) {
        // 同一方向的3连发逐发顺时针偏转24°，把五向覆盖扩展成15个方向。
        const angle = baseAngle + index * STAR_STAFF_SHOT_ROTATION;
        spawnStarProjectile(
          player.x + Math.cos(angle) * index * 0.5,
          player.y + Math.sin(angle) * index * 0.5,
          angle,
          weapon.level
        );
      }
    }
    weapon.activeCooldown = weapon.level >= 1 ? 25 : 30;
    addDamageNumber(player.x, player.y - 0.85, '星雨', '#ffe9a3');
  }

  function splitStarProjectile(projectile, excludedId = null) {
    const baseAngle = gameRandom() * Math.PI * 2;
    for (let i = 0; i < 5; i += 1) {
      const angle = baseAngle + i * (Math.PI * 2 / 5);
      state.projectiles.push({
        kind: 'starShard',
        x: projectile.x,
        y: projectile.y,
        vx: Math.cos(angle) * 3,
        vy: Math.sin(angle) * 3,
        speed: 3,
        life: 4,
        r: 0.07,
        damage: 10,
        level: projectile.level,
        age: 0,
        excludedId,
        dead: false
      });
    }
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: 0.32,
      life: 0.2,
      maxLife: 0.2,
      color: '#ffe9a3'
    });
  }

  function updateEnergyTowerWeapon(weapon, dt) {
    if (!weapon.building) return;
    if (isMovingInput()) {
      weapon.building = false;
      weapon.buildTimer = 0;
      addDamageNumber(state.player.x, state.player.y - 0.8, '建造中断', '#8ea3c4');
      endStationaryAction();
      return;
    }
    weapon.buildTimer -= dt;
    if (weapon.buildTimer > 0) return;
    weapon.building = false;
    weapon.buildTimer = 0;
    placeEnergyTower(weapon);
    endStationaryAction();
  }

  function startEnergyTowerBuild(weapon) {
    if (weapon.building) return;
    beginStationaryAction();
    weapon.building = true;
    weapon.buildTimer = getEngineeringBuildTime(3);
    addDamageNumber(state.player.x, state.player.y - 0.8, '建造能量塔', '#7bd5ff');
  }

  function placeEnergyTower(weapon) {
    const player = state.player;
    const maxTowers = 3 + getEngineeringBuildCapBonus();
    if (state.energyTowers.length >= maxTowers) {
      const oldest = state.energyTowers.shift();
    }
    state.energyTowers.push({
      id: nextEntityId++,
      x: player.x,
      y: player.y,
      r: 0.3,
      level: weapon.level,
      lineTimer: 0.2,
      beamTimer: 1.5,
      dead: false
    });
    showBuildComplete();
  }

  function getEnergyTowerRange(level) {
    return level >= 3 ? 8 : 7.2;
  }

  function updateEnergyTowers(dt) {
    const player = state.player;
    if (!player) return;
    for (const enemy of state.enemies) enemy.energyLineSlow = false;

    for (const tower of state.energyTowers) {
      if (tower.dead) continue;
      const range = getEnergyTowerRange(tower.level);
      const lineActive = dist2(player.x, player.y, tower.x, tower.y) <= range * range;
      if (lineActive) {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          if (distanceToSegment(enemy.x, enemy.y, tower.x, tower.y, player.x, player.y) > enemy.r + 0.3) {
            continue;
          }
          if (tower.level >= 3) enemy.energyLineSlow = true;
        }
        tower.lineTimer -= dt;
        if (tower.lineTimer <= 0) {
          tower.lineTimer += 0.2;
          const damage = tower.level >= 1 ? 18 : 15;
          for (const enemy of state.enemies) {
            if (!isEnemyTargetable(enemy)) continue;
            if (distanceToSegment(enemy.x, enemy.y, tower.x, tower.y, player.x, player.y) > enemy.r + 0.3) {
              continue;
            }
            damageEnemy(enemy, damage, 'energy', false, 'energyTowerBox');
          }
        }
      } else {
        tower.lineTimer = 0.2;
      }

      if (tower.level >= 2) {
        tower.beamTimer -= dt;
        if (tower.beamTimer <= 0) {
          const targets = state.enemies.filter((enemy) => (
            isEnemyTargetable(enemy) &&
            dist2(enemy.x, enemy.y, tower.x, tower.y) <= range * range
          ));
          if (targets.length === 0) {
            tower.beamTimer = 0.2;
          } else {
            tower.beamTimer = 1.5;
            const target = targets[Math.floor(gameRandom() * targets.length)];
            const angle = Math.atan2(target.y - tower.y, target.x - tower.x);
            state.projectiles.push({
              kind: 'energyTowerBeam',
              x: tower.x,
              y: tower.y,
              vx: Math.cos(angle) * 12,
              vy: Math.sin(angle) * 12,
              life: 1,
              r: 0.1,
              damage: 8,
              pierce: 5,
              hitIds: new Set(),
              dead: false
            });
          }
        }
      }
    }
  }

  function lowestHpEnemyWithin(x, y, range) {
    let best = null;
    let bestHp = Infinity;
    const maxDistance = range * range;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      if (dist2(x, y, enemy.x, enemy.y) > maxDistance) continue;
      if (enemy.hp < bestHp) {
        best = enemy;
        bestHp = enemy.hp;
      }
    }
    return best;
  }

  function updateSymbioticVultureWeapon(weapon, dt) {
    const player = state.player;
    if (!state.vulture) {
      state.vulture = {
        x: player.x - 0.65,
        y: player.y - 0.45,
        r: 0.2,
        targetId: null,
        attackTimer: 0.3,
        level: weapon.level,
        dead: false
      };
    }
    const vulture = state.vulture;
    vulture.level = weapon.level;

    let target = state.enemies.find((enemy) => (
      enemy.id === vulture.targetId && isEnemyTargetable(enemy)
    ));
    if (target && dist2(player.x, player.y, target.x, target.y) > 25) target = null;
    if (!target) target = lowestHpEnemyWithin(player.x, player.y, 5);
    vulture.targetId = target ? target.id : null;

    const speed = 12 * (weapon.level >= 1 ? 1.25 : 1);
    if (target) {
      const dx = target.x - vulture.x;
      const dy = target.y - vulture.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0.1) {
        const step = Math.min(distance, speed * dt);
        vulture.x += (dx / distance) * step;
        vulture.y += (dy / distance) * step;
      }
      vulture.attackTimer = Math.max(0, vulture.attackTimer - dt);
      if (distance <= 0.1 && vulture.attackTimer <= 0) {
        vulture.attackTimer += 0.3;
        const missing = clamp(1 - target.hp / Math.max(1, target.maxHp), 0, 1);
        const damage = (weapon.level >= 2 ? 27 : 22) * (1 + missing);
        damageEnemy(target, damage, 'physical', false, 'symbioticVulture');
        addEffect({
          kind: 'ring',
          x: target.x,
          y: target.y,
          r: 0.26,
          life: 0.12,
          maxLife: 0.12,
          color: '#e3b56a'
        });
        if (target.dead) {
          const chance = weapon.level >= 3 ? 0.5 : 0.33;
          if (gameRandom() < chance) {
            const amount = weapon.level >= 3 && player.hp < 15 ? 2 : 1;
            const healed = Math.min(amount, player.maxHp - player.hp);
            if (healed > 0) {
              player.hp += healed;
              addDamageNumber(player.x, player.y - 0.75, `+${formatNumber(healed)}`, '#8fffc4');
            }
          }
          vulture.targetId = null;
        }
      }
      return;
    }

    const homeX = player.x - 0.65;
    const homeY = player.y - 0.45;
    const followRate = 1 - Math.exp(-20 * dt);
    vulture.x += (homeX - vulture.x) * followRate;
    vulture.y += (homeY - vulture.y) * followRate;
    vulture.attackTimer = 0.3;
  }

  function updateBloodGloryWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (weapon.activeTimer <= 0) return;
    const player = state.player;
    weapon.activeTimer = Math.max(0, weapon.activeTimer - dt);
    weapon.bloodTickTimer -= dt;
    while (weapon.bloodTickTimer <= 0 && player.hp > 0) {
      weapon.bloodTickTimer += 0.5;
      player.hp -= 1;
      state.damageTaken += 1;
      addDamageNumber(player.x, player.y - 0.65, '-1', '#ffb45e');
      handlePlayerHpLoss();
      if (player.hp <= 0) {
        player.hp = 0;
        endRun(false);
        return;
      }
      triggerBloodGlory();
    }
    if (weapon.activeTimer > 0) return;
    weapon.activeTimer = 0;
    weapon.activeCooldown = 15;
    if (weapon.level >= 2 && player.hp > 0) {
      const healed = Math.min(6, player.maxHp - player.hp);
      if (healed > 0) {
        player.hp += healed;
        addDamageNumber(player.x, player.y - 0.7, `+${formatNumber(healed)}`, '#8fffc4');
      }
    }
  }

  function activateBloodGlory(weapon) {
    if (weapon.activeCooldown > 0 || weapon.activeTimer > 0) return;
    weapon.activeTimer = 5;
    weapon.bloodTickTimer = 0.5;
    addDamageNumber(state.player.x, state.player.y - 0.85, '血耀', '#ffb45e');
  }

  function triggerBloodGlory() {
    const player = state.player;
    const weapon = getPlayerWeapon('bloodGlory');
    if (!weapon || !player || state.mode !== 'playing' || player.hp <= 0) return;
    if (player.bloodGloryCooldown > 0) return;
    player.bloodGloryCooldown = 0.1;
    const length = weapon.level >= 1 ? 5.5 : 5;
    const baseDamage = weapon.level >= 1 ? 24 : 20;
    const damage = weapon.activeTimer > 0 ? baseDamage * 1.5 : baseDamage;
    const beamCount = 12;
    for (let i = 0; i < beamCount; i += 1) {
      const angle = (i / beamCount) * Math.PI * 2;
      const endX = player.x + Math.cos(angle) * length;
      const endY = player.y + Math.sin(angle) * length;
      for (const enemy of state.enemies) {
        if (!isEnemyTargetable(enemy)) continue;
        if (distanceToSegment(enemy.x, enemy.y, player.x, player.y, endX, endY) > enemy.r + 0.12) {
          continue;
        }
        damageEnemy(enemy, damage, 'energy', false, 'bloodGlory', { spike: true });
      }
    }
    addEffect({
      kind: 'bloodBeams',
      x: player.x,
      y: player.y,
      length,
      count: beamCount,
      life: 0.25,
      maxLife: 0.25
    });
  }

  // ============================================================
  // 熔炼武器：血肉柱 / 送葬人 / 幻造兽
  // ============================================================

  function randomScavengerMonkeyPoint() {
    const player = state.player;
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const x = 2 + gameRandom() * (WORLD.w - 4);
      const y = 2 + gameRandom() * (WORLD.h - 4);
      if (player && dist2(x, y, player.x, player.y) < 4) continue;
      if (state.monkeys.some((monkey) => dist2(x, y, monkey.x, monkey.y) < 4)) continue;
      if (state.spiderTower && dist2(x, y, state.spiderTower.x, state.spiderTower.y) < 9) continue;
      if (state.ruins.some((ruin) => dist2(x, y, ruin.x, ruin.y) < (ruin.r + 0.6) ** 2)) continue;
      return { x, y };
    }
    return {
      x: 2 + gameRandom() * (WORLD.w - 4),
      y: 2 + gameRandom() * (WORLD.h - 4)
    };
  }

  function spawnScavengerMonkey(pointOverride = null) {
    const point = pointOverride || randomScavengerMonkeyPoint();
    state.monkeys.push({
      id: nextEntityId++,
      x: point.x,
      y: point.y,
      r: 0.28,
      following: false,
      attackTimer: 0.4,
      facingAngle: 0,
      wanderAngle: gameRandom() * Math.PI * 2,
      wanderRadius: 0.55 + gameRandom() * 0.7,
      wanderTimer: 0.4 + gameRandom() * 0.8
    });
  }

  function chooseMonkeyWanderTarget(monkey, player) {
    for (let attempt = 0; attempt < 14; attempt += 1) {
      const angle = gameRandom() * Math.PI * 2;
      const radius = 0.45 + gameRandom() * 0.85;
      const x = player.x + Math.cos(angle) * radius;
      const y = player.y + Math.sin(angle) * radius;
      const clear = state.monkeys.every((other) => (
        other === monkey ||
        !other.following ||
        dist2(x, y, other.x, other.y) >= 0.55 * 0.55
      ));
      if (!clear) continue;
      monkey.wanderAngle = angle;
      monkey.wanderRadius = radius;
      monkey.wanderTimer = 0.6 + gameRandom() * 1.2;
      return;
    }
    monkey.wanderAngle = gameRandom() * Math.PI * 2;
    monkey.wanderRadius = 0.65 + gameRandom() * 0.65;
    monkey.wanderTimer = 0.6 + gameRandom() * 1.2;
  }

  function clampMonkeyFollowPosition(monkey, player) {
    const dx = monkey.x - player.x;
    const dy = monkey.y - player.y;
    const distance = Math.hypot(dx, dy);
    if (distance > 1.5) {
      monkey.x = player.x + (dx / distance) * 1.5;
      monkey.y = player.y + (dy / distance) * 1.5;
    }
    monkey.x = clamp(monkey.x, monkey.r, WORLD.w - monkey.r);
    monkey.y = clamp(monkey.y, monkey.r, WORLD.h - monkey.r);
  }

  function updateScavengerCrownWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.monkeyFrenzyTimer = Math.max(0, (weapon.monkeyFrenzyTimer || 0) - dt);
    if (!weapon.monkeyInitialized) {
      weapon.monkeyInitialized = true;
      spawnScavengerMonkey();
      spawnScavengerMonkey();
      weapon.monkeySpawnTimer = weapon.level >= 1 ? 50 : 60;
    }

    weapon.monkeySpawnTimer = Math.max(0, (weapon.monkeySpawnTimer || 0) - dt);
    if (weapon.monkeySpawnTimer <= 0) {
      spawnScavengerMonkey();
      weapon.monkeySpawnTimer += weapon.level >= 1 ? 50 : 60;
    }

    const baseInterval = weapon.level >= 2 ? 1 : 1.2;
    for (const monkey of state.monkeys) {
      const dx = player.x - monkey.x;
      const dy = player.y - monkey.y;
      const distance = Math.hypot(dx, dy);
      if (!monkey.following && distance <= 1.5) {
        monkey.following = true;
        monkey.wanderTimer = 0;
        addEffect({
          kind: 'followRing',
          x: monkey.x,
          y: monkey.y,
          r: 0.28,
          rMax: 0.95,
          life: 0.5,
          maxLife: 0.5,
          color: '#ffd166'
        });
      }

      if (monkey.following) {
        if (distance > 1.5) {
          const step = Math.min(distance - 1.5, 4 * dt);
          monkey.x += (dx / distance) * step;
          monkey.y += (dy / distance) * step;
          monkey.facingAngle = Math.atan2(dy, dx);
        } else {
          monkey.wanderTimer = Math.max(0, (monkey.wanderTimer || 0) - dt);
          if (monkey.wanderTimer <= 0) chooseMonkeyWanderTarget(monkey, player);
          const angle = monkey.wanderAngle || 0;
          const radius = monkey.wanderRadius || 0.8;
          const targetX = player.x + Math.cos(angle) * radius;
          const targetY = player.y + Math.sin(angle) * radius;
          const wanderX = targetX - monkey.x;
          const wanderY = targetY - monkey.y;
          const wanderDistance = Math.hypot(wanderX, wanderY);
          if (wanderDistance > 0.08) {
            const step = Math.min(wanderDistance, 1.1 * dt);
            monkey.x += (wanderX / wanderDistance) * step;
            monkey.y += (wanderY / wanderDistance) * step;
            monkey.facingAngle = Math.atan2(wanderY, wanderX);
          }
        }
        clampMonkeyFollowPosition(monkey, player);
      }

      const frenzy = weapon.monkeyFrenzyTimer > 0 && monkey.following;
      const interval = frenzy ? baseInterval / 3 : baseInterval;
      monkey.attackTimer = Math.max(0, (monkey.attackTimer || 0) - dt);
      if (monkey.attackTimer > 0) continue;
      const target = nearestEnemy(monkey.x, monkey.y, 6);
      if (!target) {
        monkey.attackTimer = 0.2;
        continue;
      }
      monkey.facingAngle = Math.atan2(target.y - monkey.y, target.x - monkey.x);
      fireScavengerProjectile(monkey, target);
      monkey.attackTimer = interval;
    }

    const followers = state.monkeys.filter((monkey) => monkey.following);
    for (let i = 0; i < followers.length; i += 1) {
      for (let j = i + 1; j < followers.length; j += 1) {
        const first = followers[i];
        const second = followers[j];
        const dx = second.x - first.x;
        const dy = second.y - first.y;
        const distance = Math.hypot(dx, dy);
        if (distance >= 0.5 || distance < 0.0001) continue;
        const push = (0.5 - distance) * 0.5;
        const nx = dx / distance;
        const ny = dy / distance;
        first.x -= nx * push;
        first.y -= ny * push;
        second.x += nx * push;
        second.y += ny * push;
        clampMonkeyFollowPosition(first, player);
        clampMonkeyFollowPosition(second, player);
      }
    }
  }

  function activateScavengerCrown(weapon) {
    if (weapon.activeCooldown > 0) return;
    weapon.monkeyFrenzyTimer = 6;
    weapon.activeCooldown = 30;
    const baseInterval = weapon.level >= 2 ? 1 : 1.2;
    for (const monkey of state.monkeys) {
      if (!monkey.following) continue;
      monkey.attackTimer = Math.min(monkey.attackTimer || 0, baseInterval / 3);
    }
    addDamageNumber(state.player.x, state.player.y - 0.85, '拾荒者狂暴', '#ffd166');
  }

  function fireScavengerProjectile(monkey, target) {
    const angle = Math.atan2(target.y - monkey.y, target.x - monkey.x);
    const bomb = gameRandom() < 0.25;
    if (bomb) {
      state.projectiles.push({
        kind: 'monkeyBomb',
        x: monkey.x,
        y: monkey.y,
        r: 0.14,
        vx: Math.cos(angle) * 4,
        vy: Math.sin(angle) * 4,
        life: 1,
        damageMax: 22,
        damageMin: 11,
        radius: 2.5,
        sourceId: 'scavengerCrown',
        dead: false
      });
      return;
    }
    state.projectiles.push({
      kind: 'monkeySpear',
      x: monkey.x,
      y: monkey.y,
      r: 0.09,
      vx: Math.cos(angle) * 8,
      vy: Math.sin(angle) * 8,
      life: 1,
      damage: 16,
      pierce: 3,
      sourceId: 'scavengerCrown',
      hitIds: new Set(),
      dead: false
    });
  }

  function explodeMonkeyBomb(projectile) {
    if (!projectile || projectile.dead) return;
    projectile.dead = true;
    if (window.GameAudio) GameAudio.explosion(projectile.sourceId || 'scavengerCrown');
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y);
      if (distance > projectile.radius) continue;
      const damage = projectile.damageMax
        - (projectile.damageMax - projectile.damageMin) * (distance / projectile.radius);
      damageEnemy(enemy, damage, 'physical', false, projectile.sourceId || 'scavengerCrown', { explosion: true });
    }
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: projectile.radius,
      life: 0.3,
      maxLife: 0.3,
      color: '#b1e76a'
    });
  }

  function createSpiderTower(weapon) {
    const buildTime = weapon.level >= 2 ? 36 : weapon.level >= 1 ? 42 : 50;
    state.spiderTower = {
      x: WORLD.w / 2,
      y: WORLD.h / 2,
      r: 2,
      buildTime,
      buildProgress: 0,
      built: false,
      mode: 'idle',
      newborn: weapon.level >= 3 ? 1 : 0,
      attackTimer: 0,
      signalCount: 0,
      signalTimer: 0,
      moltTimer: 0
    };
  }

  function updateSpiderTowerWeapon(weapon, dt) {
    const player = state.player;
    if (!state.spiderTower) createSpiderTower(weapon);
    const tower = state.spiderTower;

    if (!tower.built) {
      if (dist2(player.x, player.y, tower.x, tower.y) <= tower.r * tower.r) {
        tower.buildProgress = Math.min(tower.buildTime, tower.buildProgress + dt);
        if (tower.buildProgress >= tower.buildTime) {
          tower.built = true;
          tower.mode = 'idle';
          tower.attackTimer = 0;
          tower.signalCount = 0;
          tower.signalTimer = 0;
          tower.moltTimer = 0;
          addDamageNumber(tower.x, tower.y - 1.8, '蜘蛛塔建成', '#d9b8ff');
          addEffect({
            kind: 'ring',
            x: tower.x,
            y: tower.y,
            r: tower.r,
            life: 0.5,
            maxLife: 0.5,
            color: '#d9b8ff'
          });
        }
      }
      return;
    }

    if (tower.signalTimer > 0) {
      tower.signalTimer = Math.max(0, tower.signalTimer - dt);
      if (tower.signalTimer <= 0 && tower.signalCount > 0) {
        applySpiderTowerSignal(weapon, tower);
      }
    }

    if (tower.mode === 'molt') {
      tower.moltTimer = Math.max(0, tower.moltTimer - dt);
      if (tower.moltTimer <= 0) {
        tower.built = false;
        tower.mode = 'idle';
        tower.buildProgress = 0;
        tower.attackTimer = 0;
        tower.signalCount = 0;
        tower.signalTimer = 0;
        tower.newborn += 1;
        addDamageNumber(tower.x, tower.y - 1.8, `蜕壳完成 · 新生 ${tower.newborn}`, '#f0c75e');
        addEffect({
          kind: 'ring',
          x: tower.x,
          y: tower.y,
          r: tower.r,
          life: 0.6,
          maxLife: 0.6,
          color: '#f0c75e'
        });
      }
      return;
    }

    if (tower.mode === 'spray') {
      tower.attackTimer -= dt;
      if (tower.attackTimer > 0) return;
      const candidates = state.enemies.filter((enemy) => (
        isEnemyTargetable(enemy) && dist2(tower.x, tower.y, enemy.x, enemy.y) <= 18 * 18
      ));
      if (candidates.length === 0) {
        tower.attackTimer = 0.3;
        return;
      }
      tower.attackTimer += 0.6;
      const target = candidates[Math.floor(gameRandom() * candidates.length)];
      damageEnemy(target, 24 + 8 * tower.newborn, 'poison', false, 'spiderTowerBox');
      state.spiderWebs.push({
        id: nextEntityId++,
        x: target.x,
        y: target.y,
        r: 3,
        life: 6,
        maxLife: 6,
        newborn: tower.newborn,
        dead: false
      });
      addEffect({
        kind: 'beam',
        x1: tower.x,
        y1: tower.y,
        x2: target.x,
        y2: target.y,
        life: 0.18,
        maxLife: 0.18,
        color: '#d8c2ff'
      });
      addEffect({
        kind: 'ring',
        x: target.x,
        y: target.y,
        r: 0.8,
        life: 0.25,
        maxLife: 0.25,
        color: '#c7e8a8'
      });
      return;
    }

    if (tower.mode === 'snipe') {
      tower.attackTimer -= dt;
      if (tower.attackTimer > 0) return;
      const target = highestHpEnemyWithin(tower.x, tower.y, 18);
      if (!target) {
        tower.attackTimer = 0.5;
        return;
      }
      tower.attackTimer = 3;
      damageEnemy(target, 240 + 80 * tower.newborn, 'poison', false, 'spiderTowerBox');
      if (!target.dead && !target.immuneSlow) target.spiderTowerSlow = true;
      addEffect({
        kind: 'beam',
        x1: tower.x,
        y1: tower.y,
        x2: target.x,
        y2: target.y,
        life: 0.3,
        maxLife: 0.3,
        color: '#ffb6d9'
      });
    }
  }

  function activateSpiderTower(weapon) {
    const tower = state.spiderTower;
    const player = state.player;
    if (!tower || !tower.built) {
      addDamageNumber(player.x, player.y - 0.85, '蜘蛛塔尚未建成', '#8ea3c4');
      return;
    }
    if (dist2(player.x, player.y, tower.x, tower.y) > 18 * 18) {
      addDamageNumber(player.x, player.y - 0.85, '距离过远，无法发送信号', '#8ea3c4');
      return;
    }
    tower.signalCount = tower.signalTimer > 0
      ? Math.min(3, tower.signalCount + 1)
      : 1;
    tower.signalTimer = 1;
    addDamageNumber(player.x, player.y - 0.85, `信号 ${tower.signalCount}/3`, '#d9b8ff');
  }

  function applySpiderTowerSignal(weapon, tower) {
    const player = state.player;
    const count = tower.signalCount;
    tower.signalCount = 0;
    tower.signalTimer = 0;
    if (count >= 3) {
      tower.mode = 'molt';
      tower.moltTimer = 5;
      tower.attackTimer = 0;
      addDamageNumber(player.x, player.y - 0.95, '蜘蛛塔切换为蜕壳模式', '#f0c75e');
      return;
    }
    if (count === 2) {
      tower.mode = 'snipe';
      tower.moltTimer = 0;
      tower.attackTimer = 3;
      addDamageNumber(player.x, player.y - 0.95, '蜘蛛塔切换为狙杀模式', '#ffb6d9');
      return;
    }
    tower.mode = 'spray';
    tower.moltTimer = 0;
    tower.attackTimer = 0.6;
    addDamageNumber(player.x, player.y - 0.95, '蜘蛛塔切换为喷丝模式', '#c7e8a8');
  }

  function updateSpiderWebs(dt) {
    for (const web of state.spiderWebs) {
      if (web.dead) continue;
      web.life -= dt;
      if (web.life <= 0) web.dead = true;
    }
    state.spiderWebs = state.spiderWebs.filter((web) => !web.dead);

    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      let inWeb = false;
      let poisonDamage = 0;
      for (const web of state.spiderWebs) {
        if (web.dead) continue;
        if (dist2(enemy.x, enemy.y, web.x, web.y) <= web.r * web.r) {
          inWeb = true;
          poisonDamage = Math.max(poisonDamage, 3 + web.newborn);
        }
      }
      if (!inWeb) {
        enemy.spiderWebSlow = false;
        enemy.spiderWebPoison = null;
        continue;
      }
      enemy.spiderWebSlow = !enemy.immuneSlow;
      if (!enemy.immuneDot) {
        if (!enemy.spiderWebPoison) {
          enemy.spiderWebPoison = {
            timer: 0.5,
            damage: poisonDamage,
            sourceId: 'spiderTowerBox'
          };
        } else {
          enemy.spiderWebPoison.damage = Math.max(enemy.spiderWebPoison.damage, poisonDamage);
        }
      } else {
        enemy.spiderWebPoison = null;
      }
    }
  }

  function updateFleshPillarWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const target = nearestEnemy(player.x, player.y, 2.5);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      if (dist2(player.x, player.y, enemy.x, enemy.y) > 2.5 * 2.5) continue;
      const enemyAngle = Math.atan2(enemy.y - player.y, enemy.x - player.x);
      if (Math.abs(normalizeAngle(enemyAngle - angle)) > Math.PI / 2) continue;
      damageEnemy(enemy, 12, 'physical', false, 'fleshPillar');
      if (!enemy.dead) damageEnemy(enemy, 12, 'ice', false, 'fleshPillar');
      if (!enemy.dead) damageEnemy(enemy, 12, 'poison', false, 'fleshPillar');
    }
    addEffect({
      kind: 'fleshSwing',
      x: player.x,
      y: player.y,
      angle,
      r: 2.5,
      life: 0.26,
      maxLife: 0.26
    });
    weapon.timer = weapon.level >= 3 ? 1 : 1.2;
  }

  function activateFleshPillar(weapon) {
    const player = state.player;
    if (weapon.activeCooldown > 0) return;
    if (weapon.fleshStacks <= 0) {
      addDamageNumber(player.x, player.y - 0.85, '血肉原料不足', '#ff9aa8');
      return;
    }
    const target = nearestEnemy(player.x, player.y, 8);
    if (!target) {
      addDamageNumber(player.x, player.y - 0.85, '找不到目标', '#8ea3c4');
      return;
    }
    weapon.fleshStacks -= 1;
    weapon.activeCooldown = 0.1;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'fleshBomb',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 2,
      r: 0.3,
      level: weapon.level,
      damage: 12,
      hitIds: new Set(),
      dead: false
    });
    addDamageNumber(player.x, player.y - 0.85, `血肉原料 ${weapon.fleshStacks}/${weapon.level >= 3 ? 25 : 20}`, '#ff9aa8');
  }

  function explodeFleshBomb(projectile) {
    if (projectile.dead) return;
    projectile.dead = true;
    if (window.GameAudio) GameAudio.explosion('fleshPillar');
    const radius = projectile.level >= 2 ? 2.8 : 2.5;
    const damageMax = projectile.level >= 3 ? 36 : 30;
    const damageMin = damageMax * 0.5;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y);
      if (distance > radius) continue;
      const damage = damageMax - (damageMax - damageMin) * (distance / radius);
      damageEnemy(enemy, damage, 'poison', false, 'fleshPillar', { explosion: true });
    }
    addEffect({
      kind: 'fleshExplosion',
      x: projectile.x,
      y: projectile.y,
      r: radius,
      life: 0.34,
      maxLife: 0.34
    });
  }

  function losePlayerHp(amount, label = '送葬') {
    const player = state.player;
    if (!player || state.mode !== 'playing' || player.hp <= 0 || amount <= 0) return;
    player.hp -= amount;
    state.damageTaken += amount;
    addDamageNumber(player.x, player.y - 0.65, `-${formatNumber(amount)} ${label}`, '#ff9aa8');
    handlePlayerHpLoss();
    if (player.hp <= 0) {
      if (tryUndertakerTombstoneRevive()) return;
      player.hp = 0;
      endRun(false);
    }
  }

  function spawnSoulOrb(weapon, target) {
    const player = state.player;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'soulOrb',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 1.5,
      vy: Math.sin(angle) * 1.5,
      life: 8,
      r: 0.3,
      damage: weapon.level >= 3 ? 24 : weapon.level >= 1 ? 20 : 16,
      pierce: 10,
      hitIds: new Set(),
      dead: false
    });
  }

  function updateUndertakerWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.hpTimer -= dt;
    if (weapon.hpTimer <= 0) {
      weapon.hpTimer += 4.8;
      losePlayerHp(1, '送葬');
      if (state.mode !== 'playing') return;
    }

    if (weapon.channelTimer > 0) {
      if (isMovingInput()) {
        weapon.channelTimer = 0;
        weapon.activeCooldown = 1;
        showChannelInterrupted();
        endStationaryAction();
      } else {
        weapon.channelTimer = Math.max(0, weapon.channelTimer - dt);
        if (weapon.channelTimer <= 0) {
          state.tombstone = {
            x: player.x,
            y: player.y,
            r: 0.34,
            level: weapon.level
          };
          weapon.activeCooldown = 1;
          addDamageNumber(player.x, player.y - 0.85, '墓碑已立', '#c9a7ff');
          showRunNotice('送葬人 · 墓碑已建造', '#c9a7ff', 2.5);
          endStationaryAction();
        }
      }
    }

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const target = nearestEnemy(player.x, player.y, Infinity);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    spawnSoulOrb(weapon, target);
    weapon.timer = 1;
  }

  function activateUndertaker(weapon) {
    const player = state.player;
    if (weapon.activeCooldown > 0 || weapon.channelTimer > 0) return;
    if (state.tombstone) {
      addDamageNumber(player.x, player.y - 0.85, '已有墓碑', '#c9a7ff');
      return;
    }
    beginStationaryAction();
    weapon.channelTimer = 2 + weapon.returnCount;
    weapon.channelHp = player.hp;
    addDamageNumber(player.x, player.y - 0.85, `立碑 ${weapon.channelTimer.toFixed(1)}s`, '#c9a7ff');
  }

  function updateChimeraWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    for (const chimera of state.chimeras) {
      if (chimera.dead) continue;
      chimera.level = weapon.level;
      chimera.hitFlash = Math.max(0, chimera.hitFlash - dt);
      chimera.attackTimer -= dt;
      const target = nearestEnemy(chimera.x, chimera.y, Infinity);
      if (target && chimera.attackTimer <= 0) {
        const angle = Math.atan2(target.y - chimera.y, target.x - chimera.x);
        const horizontalDelta = target.x - chimera.x;
        if (Math.abs(horizontalDelta) > 0.01) {
          chimera.facing = horizontalDelta < 0 ? -1 : 1;
        }
        const damage = weapon.level >= 2 ? 22 : 18;
        state.projectiles.push({
          kind: 'chimeraSpike',
          x: chimera.x,
          y: chimera.y,
          vx: Math.cos(angle) * 12,
          vy: Math.sin(angle) * 12,
          life: 0.6,
          r: 0.1,
          damage,
          pierce: 8,
          hitIds: new Set(),
          dead: false
        });
        chimera.attackTimer = weapon.level >= 3 ? 1 : 1.2;
        const jumpAngle = gameRandom() * Math.PI * 2;
        chimera.jump = {
          elapsed: 0,
          duration: 0.2,
          sx: chimera.x,
          sy: chimera.y,
          tx: clamp(chimera.x + Math.cos(jumpAngle) * 0.3, 0.2, WORLD.w - 0.2),
          ty: clamp(chimera.y + Math.sin(jumpAngle) * 0.3, 0.2, WORLD.h - 0.2)
        };
      } else if (!target) {
        chimera.attackTimer = Math.max(0, chimera.attackTimer);
      }

      if (chimera.jump) {
        chimera.jump.elapsed += dt;
        const t = Math.min(1, chimera.jump.elapsed / chimera.jump.duration);
        chimera.x = lerp(chimera.jump.sx, chimera.jump.tx, t);
        chimera.y = lerp(chimera.jump.sy, chimera.jump.ty, t);
        if (t >= 1) chimera.jump = null;
      } else {
        const distance = Math.hypot(player.x - chimera.x, player.y - chimera.y);
        if (distance > 3.5) chimera.following = true;
        if (distance <= 1.5) chimera.following = false;
        if (chimera.following && distance > 1.5) {
          const step = Math.min(distance - 1.5, 4 * dt);
          chimera.x += ((player.x - chimera.x) / distance) * step;
          chimera.y += ((player.y - chimera.y) / distance) * step;
          chimera.x = clamp(chimera.x, 0.2, WORLD.w - 0.2);
          chimera.y = clamp(chimera.y, 0.2, WORLD.h - 0.2);
        }
      }
    }
    state.chimeras = state.chimeras.filter((chimera) => !chimera.dead);
  }

  function activateChimera(weapon) {
    const player = state.player;
    if (weapon.activeCooldown > 0) return;
    if (player.maxHp < 6) {
      addDamageNumber(player.x, player.y - 0.85, '生命上限不足', '#ff9aa8');
      return;
    }
    player.maxHp = Math.max(1, player.maxHp - 5);
    player.hp = Math.min(player.hp, player.maxHp);
    const angle = gameRandom() * Math.PI * 2;
    state.chimeras.push({
      id: nextEntityId++,
      x: player.x + Math.cos(angle) * 0.5,
      y: player.y + Math.sin(angle) * 0.5,
      r: 0.3,
      hp: weapon.level >= 1 ? 25 : 20,
      maxHp: weapon.level >= 1 ? 25 : 20,
      level: weapon.level,
      attackTimer: 0.4,
      following: false,
      jump: null,
      hitFlash: 0,
      facing: player.facing.x < 0 ? -1 : 1,
      dead: false
    });
    weapon.activeCooldown = 8;
    addDamageNumber(player.x, player.y - 0.85, '召唤幻造兽', '#b58cff');
  }

  function damageChimera(chimera, amount) {
    if (!chimera || chimera.dead) return;
    chimera.hp -= amount;
    chimera.hitFlash = 0.08;
    if (chimera.hp > 0) return;
    chimera.dead = true;
    notifyPlayerCreationDeath(chimera.x, chimera.y);
    const player = state.player;
    if (player) {
      player.maxHp += 5;
      addDamageNumber(chimera.x, chimera.y - 0.5, '幻造兽消散', '#b58cff');
    }
    notifyUnitDeath(chimera.x, chimera.y);
  }

  function getStarCoreWeapon() {
    const player = state.player;
    if (!player) return null;
    return player.weapons.find((weapon) => weapon.id === 'starCoreArmor') || null;
  }

  function ensureStarCore(weapon) {
    if (!weapon || !state.player) return null;
    if (!weapon.starCore) {
      const player = state.player;
      const heading = Math.atan2(player.facing.y, player.facing.x);
      weapon.starMode = 'orbit';
      weapon.starCore = {
        x: player.x,
        y: player.y,
        speed: 0,
        heading: Number.isFinite(heading) ? heading : 0,
        targetId: null,
        hitCooldowns: new Map()
      };
    }
    if (!weapon.starMode) weapon.starMode = 'orbit';
    return weapon.starCore;
  }

  function starCoreEnemyKey(enemy) {
    return enemy.wormHeadId || enemy.id;
  }

  function selectStarCoreTarget(weapon, core) {
    const player = state.player;
    if (!player) return null;
    const current = core.targetId === null
      ? null
      : state.enemies.find((enemy) => enemy.id === core.targetId);
    if (current && isEnemyTargetable(current)
      && Math.hypot(current.x - player.x, current.y - player.y) <= STAR_CORE.targetRange
      && !core.hitCooldowns.has(starCoreEnemyKey(current))) {
      return current;
    }

    let best = null;
    let bestScore = Infinity;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      if (Math.hypot(enemy.x - player.x, enemy.y - player.y) > STAR_CORE.targetRange) continue;
      if (core.hitCooldowns.has(starCoreEnemyKey(enemy))) continue;
      const dx = enemy.x - core.x;
      const dy = enemy.y - core.y;
      const distance = Math.hypot(dx, dy);
      const angleDiff = Math.abs(normalizeAngle(Math.atan2(dy, dx) - core.heading));
      const effectiveSpeed = Math.max(core.speed, STAR_CORE.maxSpeed * 0.5);
      const score = angleDiff / STAR_CORE.turnRate + distance / effectiveSpeed;
      if (score < bestScore) {
        bestScore = score;
        best = enemy;
      }
    }
    core.targetId = best ? best.id : null;
    return best;
  }

  function steerStarCore(weapon, core, target, dt, slowNearTarget = true, approachRadius = 4, minFactor = 0.35) {
    const dx = target.x - core.x;
    const dy = target.y - core.y;
    const distance = Math.hypot(dx, dy);
    const desiredAngle = Math.atan2(dy, dx);
    const angleDiff = normalizeAngle(desiredAngle - core.heading);
    const maxTurn = STAR_CORE.turnRate * dt;
    core.heading = normalizeAngle(core.heading + clamp(angleDiff, -maxTurn, maxTurn));

    const nearFactor = slowNearTarget ? clamp(distance / approachRadius, minFactor, 1) : 1;
    const turnFactor = slowNearTarget ? clamp(1 - Math.abs(angleDiff) / Math.PI, 0.45, 1) : 1;
    const desiredSpeed = distance < 0.15
      ? 0
      : STAR_CORE.maxSpeed * nearFactor * turnFactor;
    const acceleration = STAR_CORE.acceleration * (weapon.level >= 2 ? 1.25 : 1);
    const maxSpeedDelta = acceleration * dt;
    core.speed += clamp(desiredSpeed - core.speed, -maxSpeedDelta, maxSpeedDelta);
    core.speed = clamp(core.speed, 0, STAR_CORE.maxSpeed);
    core.x += Math.cos(core.heading) * core.speed * dt;
    core.y += Math.sin(core.heading) * core.speed * dt;
    const nextX = clamp(core.x, 0.2, WORLD.w - 0.2);
    const nextY = clamp(core.y, 0.2, WORLD.h - 0.2);
    if (nextX !== core.x || nextY !== core.y) core.speed = Math.min(core.speed, 2);
    core.x = nextX;
    core.y = nextY;
  }

  function enterStarArmor(weapon, core) {
    const player = state.player;
    if (!player) return;
    weapon.starMode = 'armor';
    core.x = player.x;
    core.y = player.y;
    core.speed = 0;
    core.targetId = null;
    player.starArmorActive = true;
    addEffect({
      kind: 'ring',
      x: player.x,
      y: player.y,
      r: 1.2,
      life: 0.3,
      maxLife: 0.3,
      color: '#ffe7a3'
    });
    addDamageNumber(player.x, player.y - 0.85, '星铠', '#ffe7a3');
  }

  function updateStarCoreWeapon(weapon, dt) {
    const player = state.player;
    if (!player) return;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    const core = ensureStarCore(weapon);
    if (!core) return;

    for (const [key, timer] of core.hitCooldowns) {
      const next = timer - dt;
      if (next <= 0) core.hitCooldowns.delete(key);
      else core.hitCooldowns.set(key, next);
    }

    if (weapon.starMode === 'armor') {
      core.x = player.x;
      core.y = player.y;
      core.speed = 0;
      return;
    }

    const previousX = core.x;
    const previousY = core.y;

    if (weapon.starMode === 'returning') {
      steerStarCore(weapon, core, player, dt);
      if (Math.hypot(player.x - core.x, player.y - core.y) <= player.r + 0.45) {
        enterStarArmor(weapon, core);
      }
      return;
    }

    const target = selectStarCoreTarget(weapon, core);
    if (target) {
      steerStarCore(weapon, core, target, dt);
    } else {
      const distance = Math.hypot(player.x - core.x, player.y - core.y);
      if (distance > 1.2) {
        steerStarCore(weapon, core, player, dt, false);
      } else {
        core.speed = Math.max(0, core.speed - STAR_CORE.acceleration * dt);
        core.x += Math.cos(core.heading) * core.speed * dt;
        core.y += Math.sin(core.heading) * core.speed * dt;
      }
    }

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      if (Math.hypot(enemy.x - player.x, enemy.y - player.y) > STAR_CORE.targetRange) continue;
      const key = starCoreEnemyKey(enemy);
      if (core.hitCooldowns.has(key)) continue;
      if (Math.hypot(enemy.x - core.x, enemy.y - core.y) > enemy.r + 0.22) continue;
      const damage = weapon.level >= 1 ? 40 : 32;
      damageEnemy(enemy, damage, 'physical', false, 'starCoreArmor');
      core.hitCooldowns.set(key, STAR_CORE.hitCooldown);
      core.targetId = null;
      addEffect({
        kind: 'ring',
        x: core.x,
        y: core.y,
        r: 0.55,
        life: 0.18,
        maxLife: 0.18,
        color: '#ffe7a3'
      });
      break;
    }

    if (core.x === previousX && core.y === previousY && !target) {
      core.speed = 0;
    }
  }

  function activateStarCore(weapon) {
    if (!weapon || weapon.activeCooldown > 0) return;
    const player = state.player;
    if (!player) return;
    const core = ensureStarCore(weapon);
    if (!core) return;
    if (weapon.starMode === 'orbit') {
      weapon.starMode = 'returning';
      weapon.activeCooldown = getWeaponActiveCooldownDuration(weapon);
      addDamageNumber(player.x, player.y - 0.85, '星核返回', '#ffe7a3');
    } else if (weapon.starMode === 'armor') {
      weapon.starMode = 'orbit';
      player.starArmorActive = false;
      core.x = player.x;
      core.y = player.y;
      core.speed = 0;
      core.targetId = null;
      weapon.activeCooldown = getWeaponActiveCooldownDuration(weapon);
      addEffect({
        kind: 'ring',
        x: player.x,
        y: player.y,
        r: 1,
        life: 0.25,
        maxLife: 0.25,
        color: '#ffe7a3'
      });
      addDamageNumber(player.x, player.y - 0.85, '游核', '#ffe7a3');
    }
  }

  function drawStarCore(ctx) {
    const weapon = getStarCoreWeapon();
    if (!weapon) return;
    const core = ensureStarCore(weapon);
    if (!core) return;
    const glow = '#ffe7a3';
    if (weapon.starMode === 'armor') {
      const player = state.player;
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(state.time * 1.5);
      ctx.strokeStyle = glow;
      ctx.lineWidth = 0.06;
      ctx.globalAlpha = 0.85;
      for (let layer = 0; layer < 2; layer += 1) {
        const outer = 0.92 + layer * 0.12;
        const inner = 0.42 + layer * 0.06;
        ctx.beginPath();
        for (let i = 0; i < 12; i += 1) {
          const angle = -Math.PI / 2 + (Math.PI * 2 * i) / 12;
          const radius = i % 2 === 0 ? outer : inner;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.translate(core.x, core.y);
    ctx.rotate(state.time * 3);
    ctx.fillStyle = glow;
    ctx.strokeStyle = '#fff6d2';
    ctx.lineWidth = 0.035;
    ctx.beginPath();
    for (let i = 0; i < 12; i += 1) {
      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / 12;
      const radius = i % 2 === 0 ? 0.23 : 0.1;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function randomEnemyWithin(x, y, range) {
    const candidates = state.enemies.filter((enemy) => (
      isEnemyTargetable(enemy) && dist2(x, y, enemy.x, enemy.y) <= range * range
    ));
    if (candidates.length === 0) return null;
    return candidates[Math.floor(gameRandom() * candidates.length)];
  }

  function randomMushroomClusterPoint() {
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const x = 2 + gameRandom() * (WORLD.w - 4);
      const y = 2 + gameRandom() * (WORLD.h - 4);
      const clear = state.mushroomClusters.every((cluster) => (
        dist2(x, y, cluster.x, cluster.y) > 4 * 4
      ));
      if (clear) return { x, y };
    }
    return { x: 2 + gameRandom() * (WORLD.w - 4), y: 2 + gameRandom() * (WORLD.h - 4) };
  }

  function spawnMushroomCluster() {
    const point = randomMushroomClusterPoint();
    state.mushroomClusters.push({
      id: nextEntityId++,
      x: point.x,
      y: point.y,
      r: 1.4,
      progress: 0
    });
  }

  function ensureMushroomClusters(weapon) {
    const desired = weapon.level >= 1 ? 4 : 3;
    while (state.mushroomClusters.length < desired) {
      spawnMushroomCluster();
    }
    if (state.mushroomClusters.length > desired) {
      state.mushroomClusters.length = desired;
    }
  }

  function updateCorruptedMushroomWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    ensureMushroomClusters(weapon);
  }

  function updateMushroomClusters(dt) {
    const weapon = getPlayerWeapon('corruptedMushroom');
    if (!weapon) return;
    ensureMushroomClusters(weapon);
    const player = state.player;
    const required = weapon.level >= 2 ? 3.6 : 5;
    const collected = [];
    for (const cluster of state.mushroomClusters) {
      if (dist2(player.x, player.y, cluster.x, cluster.y) <= cluster.r * cluster.r) {
        cluster.progress += dt;
        if (cluster.progress >= required) collected.push(cluster);
      } else {
        cluster.progress = 0;
      }
    }
    for (const cluster of collected) {
      const index = state.mushroomClusters.indexOf(cluster);
      if (index >= 0) state.mushroomClusters.splice(index, 1);
      if (weapon.myceliumStacks < 80) weapon.myceliumStacks += 1;
      addEffect({
        kind: 'ring',
        x: cluster.x,
        y: cluster.y,
        r: 1.8,
        life: 0.4,
        maxLife: 0.4,
        color: '#9be27a'
      });
      addDamageNumber(player.x, player.y - 0.9, `菌丝之力 ${weapon.myceliumStacks}/80`, '#9be27a');
      showRunNotice(`菌群收集完成 · 菌丝之力 ${weapon.myceliumStacks}/80`, '#9be27a', 2.2);
      spawnMushroomCluster();
    }
  }

  function activateCorruptedMushroom(weapon) {
    if (weapon.activeCooldown > 0) return;
    const radius = weapon.level >= 3 ? 3.6 : 3.2;
    const duration = weapon.level >= 1 ? 15 : 12;
    state.mushroomForests.push({
      x: state.player.x,
      y: state.player.y,
      r: radius,
      life: duration,
      maxLife: duration,
      tickTimer: 1,
      dead: false
    });
    weapon.activeCooldown = 6;
    addDamageNumber(state.player.x, state.player.y - 0.85, '腐化蘑菇林', '#b7e986');
  }

  function updateMushroomForests(dt) {
    const weapon = getPlayerWeapon('corruptedMushroom');
    const stacks = weapon ? weapon.myceliumStacks : 0;
    for (const forest of state.mushroomForests) {
      if (forest.dead) continue;
      forest.life -= dt;
      if (forest.life <= 0) {
        forest.dead = true;
        continue;
      }
      for (const enemy of state.enemies) {
        if (!isEnemyTargetable(enemy)) continue;
        if (dist2(forest.x, forest.y, enemy.x, enemy.y) > forest.r * forest.r) continue;
        applyEnemySlow(enemy, 0.75, 0.2, 'corruptedMushroom');
      }
      forest.tickTimer -= dt;
      if (forest.tickTimer <= 0) {
        forest.tickTimer += 1;
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          if (dist2(forest.x, forest.y, enemy.x, enemy.y) > forest.r * forest.r) continue;
          damageEnemy(enemy, 14 + stacks, 'poison', false, 'corruptedMushroom');
        }
      }
    }
    state.mushroomForests = state.mushroomForests.filter((forest) => !forest.dead);
  }

  function randomSafeLetter() {
    return 'ABCD'[Math.floor(gameRandom() * 4)];
  }

  function openOscillationSafe(weapon) {
    if (weapon.safeOpened) return;
    weapon.safeOpened = true;
    weapon.passwordSlots = ['D', 'D', 'D', 'D'];
    const player = state.player;
    for (let i = 0; i < 10; i += 1) state.progress.inventory.push('ruinSilver');
    addDamageNumber(player.x, player.y - 1, '遗迹银币 +10', '#ffe08a');
    showRunNotice('振荡保险箱开启 · 遗迹银币+10', '#ffe08a', 4, true);
  }

  function updateOscillationSafeWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    const player = state.player;

    if (!weapon.safeOpened) {
      weapon.passwordTimer -= dt;
      while (weapon.passwordTimer <= 0) {
        weapon.passwordTimer += 1;
        const index = Math.floor(gameRandom() * 4);
        weapon.passwordSlots[index] = randomSafeLetter();
        if (weapon.passwordSlots.join('') === weapon.passwordTarget.join('')) {
          openOscillationSafe(weapon);
          break;
        }
      }
    }

    weapon.coinTimer -= dt;
    if (weapon.coinTimer <= 0) {
      weapon.coinTimer += 1;
      const target = randomEnemyWithin(player.x, player.y, 6);
      if (target) spawnCopperCoin(weapon, target);
    }
  }

  function spawnCopperCoin(weapon, target) {
    const player = state.player;
    const angle = target
      ? Math.atan2(target.y - player.y, target.x - player.x)
      : gameRandom() * Math.PI * 2;
    const speed = 8 * (weapon.level >= 1 ? 1.25 : 1);
    state.projectiles.push({
      kind: 'copperCoin',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      speed,
      life: 4,
      r: 0.12,
      damage: weapon.level >= 2 ? 14 : 12,
      level: weapon.level,
      bounces: weapon.level >= 2 ? 4 : 3,
      hits: 0,
      hitIds: new Set(),
      dead: false
    });
  }

  function activateOscillationSafe(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    const values = { A: 1, B: 2, C: 3, D: 4 };
    const total = weapon.passwordSlots.reduce((sum, letter) => sum + (values[letter] || 0), 0);
    const count = 1 + total;
    for (let i = 0; i < count; i += 1) {
      spawnCopperCoin(weapon, randomEnemyWithin(player.x, player.y, 6));
    }
    weapon.activeCooldown = 20;
    addDamageNumber(player.x, player.y - 0.85, `铜币 ${count}`, '#ffd27a');
  }

  function spawnWaterShuriken(angle, damage, level) {
    const player = state.player;
    state.projectiles.push({
      kind: 'waterShuriken',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 8,
      vy: Math.sin(angle) * 8,
      speed: 8,
      life: 4,
      r: 0.2,
      damage,
      level,
      pierce: 2,
      hitIds: new Set(),
      age: 0,
      spin: 0,
      targetId: null,
      dead: false
    });
  }

  function updateWaterShurikenWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.waterEssenceTimer -= dt;
    if (weapon.waterEssenceTimer <= 0) {
      weapon.waterEssenceTimer += 60;
      weapon.waterEssence = Math.min(15, weapon.waterEssence + 1);
    }
    weapon.giantTimer = Math.max(0, weapon.giantTimer - dt);
    if (weapon.giantTimer > 0) return;

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    const count = 2 + weapon.waterEssence;
    const baseAngle = Math.atan2(player.facing.y, player.facing.x);
    const damage = weapon.level >= 1 ? 9 : 7;
    for (let i = 0; i < count; i += 1) {
      const angle = baseAngle + (i - (count - 1) / 2) * (Math.PI / 18);
      spawnWaterShuriken(angle, damage, weapon.level);
    }
    weapon.timer = 1;
  }

  function activateWaterShuriken(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    weapon.giantTimer = 3;
    weapon.activeCooldown = 20;
    weapon.timer = 0;
    player.waterShurikenSpeedTimer = 3;
    addEffect({
      kind: 'ring',
      x: player.x,
      y: player.y,
      r: 1.6,
      life: 0.45,
      maxLife: 0.45,
      color: '#8fe8ff'
    });
    addDamageNumber(player.x, player.y - 0.85, '巨大手里剑', '#8fe8ff');
  }

  function spawnShardPlate(weapon, target) {
    const player = state.player;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'shardPlate',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 1.5,
      r: 0.32,
      damage: 17,
      level: weapon.level,
      split: false,
      dead: false
    });
  }

  function updateShardPlateWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    weapon.timer = 1;

    const candidates = [];
    const seenTargets = new Set();
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      if (dist2(player.x, player.y, enemy.x, enemy.y) > 5.5 * 5.5) continue;
      // 多节蠕虫的每个节都是独立敌人条目，但只应算作一个投掷目标。
      const targetKey = enemy.wormHeadId || enemy.id;
      if (seenTargets.has(targetKey)) continue;
      seenTargets.add(targetKey);
      candidates.push(enemy);
    }
    if (candidates.length === 0) return;
    const targetCount = Math.min(3, candidates.length);
    for (const target of shuffleArray(candidates).slice(0, targetCount)) {
      spawnShardPlate(weapon, target);
    }
  }

  function splitShardPlate(projectile) {
    if (!projectile || projectile.split) return;
    projectile.split = true;
    projectile.dead = true;
    const count = projectile.level >= 1 ? randomInt(7, 9) : randomInt(5, 7);
    const pierce = projectile.level >= 3 ? 3 : 2;
    for (let i = 0; i < count; i += 1) {
      const angle = gameRandom() * Math.PI * 2;
      state.projectiles.push({
        kind: 'shardPlateShard',
        x: projectile.x,
        y: projectile.y,
        vx: Math.cos(angle) * 6,
        vy: Math.sin(angle) * 6,
        life: 1.1,
        r: 0.1,
        damage: 5,
        pierce,
        level: projectile.level,
        age: 0,
        reversed: false,
        hitIds: new Set(),
        dead: false
      });
    }
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: 0.55,
      life: 0.18,
      maxLife: 0.18,
      color: '#f4ead8'
    });
  }

  function activateShardPlate(weapon) {
    if (menuDemo) return;
    if (weapon.activeCooldown > 0) return;
    if (getInventoryItemCount('aftertaste') <= 0) {
      addDamageNumber(state.player.x, state.player.y - 0.8, '缺少回味', '#ffb36b');
      return;
    }
    const player = state.player;
    removeInventoryItems('aftertaste', 1);
    const heal = weapon.level >= 2 ? 5 : 4;
    const healed = Math.min(heal, player.maxHp - player.hp);
    player.hp = Math.min(player.maxHp, player.hp + heal);
    player.shardPlateSpeedTimer = 3;
    weapon.activeCooldown = weapon.level >= 2 ? 12 : 15;
    addDamageNumber(
      player.x,
      player.y - 0.8,
      healed > 0 ? `回味 -1 · +${formatNumber(healed)}HP` : '回味 -1 · 满血',
      '#ffe08a'
    );
    addEffect({
      kind: 'ring',
      x: player.x,
      y: player.y,
      r: 1.15,
      life: 0.4,
      maxLife: 0.4,
      color: '#ffe08a'
    });
  }

  function spawnAromaTornado(weapon, target) {
    const player = state.player;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    const speed = 24 * (weapon.level >= 2 ? 1.25 : 1);
    const pierce = weapon.level >= 2 ? 10 : 8;
    state.projectiles.push({
      kind: 'aromaTornado',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 10,
      r: 0.5,
      damage: 17,
      pierce,
      level: weapon.level,
      hitIds: new Set(),
      spin: gameRandom() * Math.PI * 2,
      dead: false
    });
  }

  function updateAromaTornadoWeapon(weapon, dt) {
    const player = state.player;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.aromaPassiveTimer -= dt;
    if (weapon.aromaPassiveTimer <= 0) {
      weapon.aromaPassiveTimer += 40;
      if (!menuDemo) {
        state.progress.inventory.push('aftertaste');
        addLootText(player.x, player.y, '回味 +1');
      }
    }

    weapon.timer -= dt;
    if (weapon.timer > 0) return;
    weapon.timer = 1;
    const target = nearestEnemy(player.x, player.y, Infinity);
    if (target) spawnAromaTornado(weapon, target);
  }

  function activateAromaTornado(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    const target = highestHpEnemyWithin(player.x, player.y, 6);
    if (!target) {
      addDamageNumber(player.x, player.y - 0.8, '没有目标', '#9ff0b0');
      return;
    }
    const radius = weapon.level >= 3 ? 2.7 : 2.4;
    const duration = weapon.level >= 3 ? 7 : 6;
    const damage = weapon.level >= 3 ? 7 : 6;
    state.aromaVortex = {
      x: target.x,
      y: target.y,
      r: radius,
      life: duration,
      maxLife: duration,
      damage,
      tickTimer: 0.2,
      spin: 0,
      dead: false
    };
    weapon.activeCooldown = weapon.level >= 1 ? 25 : 30;
    addEffect({
      kind: 'ring',
      x: target.x,
      y: target.y,
      r: radius,
      life: 0.4,
      maxLife: 0.4,
      color: '#d8e88a'
    });
    addDamageNumber(target.x, target.y - 1, '香味漩涡', '#d8e88a');
  }

  function updatePsychicBowWeapon(weapon, dt) {
    const player = state.player;
    if (!player) return;
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (weapon.activeTimer > 0) {
      weapon.activeTimer = Math.max(0, weapon.activeTimer - dt);
    }
    weapon.timer -= dt;
    let spawned = 0;
    while (weapon.timer <= 0 && spawned < 8) {
      spawnPsychicString(weapon);
      weapon.timer += 0.5;
      spawned += 1;
    }
    if (spawned >= 20 && weapon.timer <= 0) weapon.timer = 0.5;
  }

  function spawnPsychicString(weapon) {
    const player = state.player;
    if (!player) return;
    let fx = player.facing.x;
    let fy = player.facing.y;
    if (Math.hypot(fx, fy) < 0.01) {
      fx = 1;
      fy = 0;
    }
    state.psychicStrings.push({
      id: nextEntityId++,
      x: player.x,
      y: player.y,
      angle: Math.atan2(fy, fx) + Math.PI / 2,
      life: player.relicIds && player.relicIds.includes('thinker') ? 10 : 2,
      maxLife: player.relicIds && player.relicIds.includes('thinker') ? 10 : 2,
      exploded: false,
      dead: false,
      weaponId: weapon.id
    });
  }

  function getPsychicBowWeapon() {
    const player = state.player;
    if (!player) return null;
    return player.weapons.find((weapon) => weapon.id === 'psychicBow') || null;
  }

  function updatePsychicStrings(dt) {
    const player = state.player;
    if (!player || !state.psychicStrings.length) return;
    const weapon = getPsychicBowWeapon();
    for (const string of state.psychicStrings) {
      if (string.dead) continue;
      string.life -= dt;
      const dx = string.x - player.x;
      const dy = string.y - player.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0.02) {
        string.angle = Math.atan2(dy, dx) + Math.PI / 2;
      }
      if (distance > 0.6) {
        firePsychicString(string, weapon);
        string.dead = true;
        continue;
      }
      if (string.life <= 0) {
        if (weapon && weapon.level >= 3) detonatePsychicString(string);
        string.dead = true;
      }
    }
    state.psychicStrings = state.psychicStrings.filter((string) => !string.dead);
  }

  function firePsychicString(string, weapon) {
    const player = state.player;
    if (!player || !string) return;
    const dx = string.x - player.x;
    const dy = string.y - player.y;
    const baseAngle = Math.atan2(dy, dx);
    const active = Boolean(weapon && weapon.activeTimer > 0);
    const offsets = active ? [-30, -15, 0, 15, 30] : [0];
    const damage = weapon && weapon.level >= 2 ? 34 : 27;
    const speed = weapon && weapon.level >= 3 ? 7.5 : 6;
    for (const offset of offsets) {
      const angle = baseAngle + offset * Math.PI / 180;
      state.projectiles.push({
        kind: 'psychicArrow',
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        speed,
        angle,
        r: 0.12,
        life: 3,
        damage,
        hitIds: new Set(),
        healedIds: new Set(),
        dead: false
      });
    }
  }

  function detonatePsychicString(string) {
    if (!string || string.exploded) return;
    string.exploded = true;
    const radius = 3.2;
    addEffect({
      kind: 'ring',
      x: string.x,
      y: string.y,
      r: radius,
      life: 0.35,
      maxLife: 0.35,
      color: '#b9a6ff'
    });
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = Math.hypot(enemy.x - string.x, enemy.y - string.y);
      if (distance > radius) continue;
      const damage = 40 - 20 * clamp(distance / radius, 0, 1);
      damageEnemy(enemy, damage, 'energy', false, 'psychicBow', { explosion: true });
    }
  }

  function activatePsychicBow(weapon) {
    if (weapon.activeCooldown > 0 || weapon.activeTimer > 0) return;
    weapon.activeTimer = 5;
    weapon.activeCooldown = 25;
  }

  function updateStickyBallBookWeapon(weapon, dt) {
    if (weapon.channelTimer <= 0) return;
    const player = state.player;
    if (isMovingInput() || player.hp < weapon.channelHp) {
      weapon.channelTimer = 0;
      showChannelInterrupted();
      endStationaryAction();
      return;
    }
    weapon.channelTimer -= dt;
    if (weapon.channelTimer > 0) return;
    weapon.channelTimer = 0;
    const activeCount = state.stickyBalls.reduce((count, ball) => count + (ball.dead ? 0 : 1), 0);
    if (activeCount >= 10) {
      showRunNotice('活化粘球已达上限', '#ff8fc7', 2);
      endStationaryAction();
      return;
    }
    const angle = gameRandom() * Math.PI * 2;
    const radius = gameRandom() * 0.8;
    spawnStickyBall(
      player.x + Math.cos(angle) * radius,
      player.y + Math.sin(angle) * radius,
      weapon.level
    );
    addDamageNumber(player.x, player.y - 0.8, '活化粘球', '#ff9ecf');
    endStationaryAction();
  }

  function activateStickyBallBook(weapon) {
    if (weapon.channelTimer > 0) return;
    const activeCount = state.stickyBalls.reduce((count, ball) => count + (ball.dead ? 0 : 1), 0);
    if (activeCount >= 10) {
      showRunNotice('活化粘球已达上限', '#ff8fc7', 2);
      return;
    }
    beginStationaryAction();
    weapon.channelTimer = 1.5;
    weapon.channelHp = state.player.hp;
  }

  function spawnStickyBall(x, y, level) {
    const activeCount = state.stickyBalls.reduce((count, ball) => count + (ball.dead ? 0 : 1), 0);
    if (activeCount >= 10) return null;
    const maxHp = level >= 1 ? 20 : 16;
    const ball = {
      id: nextEntityId++,
      x: clamp(x, 0.3, WORLD.w - 0.3),
      y: clamp(y, 0.3, WORLD.h - 0.3),
      r: 0.28,
      hp: maxHp,
      maxHp,
      level,
      phase: gameRandom() * Math.PI * 2,
      hitFlash: 0,
      hitCooldowns: new Map(),
      dead: false
    };
    state.stickyBalls.push(ball);
    addEffect({
      kind: 'ring',
      x: ball.x,
      y: ball.y,
      r: 0.55,
      life: 0.25,
      maxLife: 0.25,
      color: '#ff8fc7'
    });
    return ball;
  }

  function damageStickyBall(ball, amount) {
    if (!ball || ball.dead) return;
    ball.hp -= amount;
    ball.hitFlash = 0.08;
    if (ball.hp <= 0) {
      ball.hp = 0;
      ball.dead = true;
      notifyPlayerCreationDeath(ball.x, ball.y);
    }
  }

  function updateStickyBalls(dt) {
    const balls = state.stickyBalls.slice();
    for (const ball of balls) {
      if (ball.dead) continue;
      ball.hitFlash = Math.max(0, ball.hitFlash - dt);
      for (const [key, timer] of ball.hitCooldowns) {
        const next = timer - dt;
        if (next <= 0) ball.hitCooldowns.delete(key);
        else ball.hitCooldowns.set(key, next);
      }

      const target = nearestEnemy(ball.x, ball.y, Infinity);
      if (target) {
        const distance = Math.hypot(target.x - ball.x, target.y - ball.y);
        const contactDistance = ball.r + target.r;
        if (distance > contactDistance) {
          const speed = 0.8 + 0.2 * Math.sin(state.time * 2 + ball.phase);
          const step = Math.min(distance - contactDistance, speed * dt);
          ball.x += ((target.x - ball.x) / distance) * step;
          ball.y += ((target.y - ball.y) / distance) * step;
        }
      }

      for (const enemy of state.enemies) {
        if (!isEnemyTargetable(enemy)) continue;
        const hitDistance = ball.r + enemy.r;
        if (dist2(ball.x, ball.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
        const key = enemy.wormHeadId || enemy.id;
        if ((ball.hitCooldowns.get(key) || 0) > 0) continue;
        ball.hitCooldowns.set(key, 0.6);
        let damage = ball.level >= 2 ? 10 : 8;
        if (ball.level >= 3 && enemy.maxHp > 0 && enemy.hp / enemy.maxHp < 0.25) {
          damage = Math.round(damage * 1.25);
        }
        const wasAlive = !enemy.dead;
        damageEnemy(enemy, damage, 'physical', false, 'stickyBallBook');
        if (ball.level >= 2 && !enemy.dead) {
          applyEnemySlow(enemy, 0.75, 3, 'stickyBallBook');
        }
        if (wasAlive && enemy.dead) {
          spawnStickyBall(enemy.x, enemy.y, ball.level);
        }
      }
    }
    state.stickyBalls = state.stickyBalls.filter((ball) => !ball.dead);
  }

  function getMissingNoWeapon() {
    const player = state.player;
    if (!player) return null;
    return player.weapons.find((weapon) => weapon.id === 'missingNo') || null;
  }

  function randomMissingNoColor(minChannel = 40) {
    const channel = () => Math.floor(minChannel + gameRandom() * (256 - minChannel));
    return `rgb(${channel()}, ${channel()}, ${channel()})`;
  }

  function regenerateMissingNoStripes(weapon) {
    const minChannel = state.settings.background === 'abyss' ? 127 : 40;
    weapon.stripes = [];
    const count = 10 + Math.floor(gameRandom() * 9);
    for (let i = 0; i < count; i += 1) {
      const vertical = gameRandom() < 0.5;
      const length = 2 + gameRandom() * 8;
      const thickness = 0.6 + gameRandom() * 2.2;
      const width = vertical ? thickness : length;
      const height = vertical ? length : thickness;
      const x = gameRandom() * Math.max(0.5, WORLD.w - width);
      const y = gameRandom() * Math.max(0.5, WORLD.h - height);
      weapon.stripes.push({
        x,
        y,
        width,
        height,
        color: randomMissingNoColor(minChannel)
      });
    }
  }

  function randomMissingNoSpawnPoint() {
    const margin = 0.6;
    const side = Math.floor(gameRandom() * 4);
    if (side === 0) {
      return { x: margin, y: margin + gameRandom() * (WORLD.h - margin * 2) };
    }
    if (side === 1) {
      return { x: WORLD.w - margin, y: margin + gameRandom() * (WORLD.h - margin * 2) };
    }
    if (side === 2) {
      return { x: margin + gameRandom() * (WORLD.w - margin * 2), y: margin };
    }
    return { x: margin + gameRandom() * (WORLD.w - margin * 2), y: WORLD.h - margin };
  }

  function spawnMissingNoOrbs(weapon) {
    const player = state.player;
    if (!player) return;
    const count = weapon.level >= 1 ? 16 : 12;
    if (!weapon.orbs) weapon.orbs = [];
    for (let i = 0; i < count; i += 1) {
      const point = randomMissingNoSpawnPoint();
      weapon.orbs.push({
        x: point.x,
        y: point.y,
        r: 0.2,
        speed: 4.5 + gameRandom() * 4.5,
        life: 17,
        tick: 0,
        hitIds: new Set(),
        color: randomMissingNoColor(80),
        dead: false
      });
    }
    if (weapon.orbs.length > 96) weapon.orbs = weapon.orbs.slice(-96);
  }

  function updateMissingNoOrbs(weapon, dt) {
    const player = state.player;
    if (!player || !weapon.orbs || weapon.orbs.length === 0) return;
    const damage = weapon.level >= 2 ? 26 : 21;
    const elements = ['physical', 'poison', 'ice', 'energy'];
    for (const orb of weapon.orbs) {
      if (orb.dead) continue;
      orb.life -= dt;
      if (orb.life <= 0) {
        orb.dead = true;
        continue;
      }
      orb.tick += dt;
      let steps = 0;
      while (orb.tick >= 0.25 && !orb.dead && steps < 4) {
        orb.tick -= 0.25;
        steps += 1;
        const dx = player.x - orb.x;
        const dy = player.y - orb.y;
        const distance = Math.hypot(dx, dy);
        if (distance <= player.r + orb.r) {
          orb.dead = true;
          break;
        }
        const step = Math.min(orb.speed * 0.25, distance);
        const nextX = orb.x + (dx / distance) * step;
        const nextY = orb.y + (dy / distance) * step;
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const key = enemy.wormHeadId || enemy.id;
          if (orb.hitIds.has(key)) continue;
          if (distanceToSegment(enemy.x, enemy.y, orb.x, orb.y, nextX, nextY) > enemy.r + orb.r + 0.1) continue;
          orb.hitIds.add(key);
          const element = elements[Math.floor(gameRandom() * elements.length)];
          damageEnemy(enemy, damage, element, true, 'missingNo');
          if (weapon.level >= 3) applyEnemyStun(enemy, 0.6);
        }
        orb.x = nextX;
        orb.y = nextY;
        if (Math.hypot(player.x - orb.x, player.y - orb.y) <= player.r + orb.r) {
          orb.dead = true;
        }
      }
    }
    weapon.orbs = weapon.orbs.filter((orb) => !orb.dead);
  }

  function updateMissingNoWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (!weapon.orbs) weapon.orbs = [];
    if (typeof weapon.stripeTimer !== 'number') weapon.stripeTimer = 0;
    weapon.stripeTimer -= dt;
    if (weapon.stripeTimer <= 0) {
      regenerateMissingNoStripes(weapon);
      weapon.stripeTimer = 5;
    }
    weapon.timer -= dt;
    if (weapon.timer <= 0) {
      spawnMissingNoOrbs(weapon);
      weapon.timer += 2.5;
      if (weapon.timer <= 0) weapon.timer = 2.5;
    }
    updateMissingNoOrbs(weapon, dt);
  }

  function activateMissingNo(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    if (!player) return;
    const oldX = player.x;
    const oldY = player.y;
    player.x = clamp(1 + gameRandom() * (WORLD.w - 2), PLAYER.radius, WORLD.w - PLAYER.radius);
    player.y = clamp(1 + gameRandom() * (WORLD.h - 2), PLAYER.radius, WORLD.h - PLAYER.radius);
    weapon.activeCooldown = 100;
    state.camera.x = player.x;
    state.camera.y = player.y;
    updateCamera();
    state.shake = Math.max(state.shake, 0.28);
    addEffect({
      kind: 'ring',
      x: oldX,
      y: oldY,
      r: 1.6,
      life: 0.35,
      maxLife: 0.35,
      color: randomMissingNoColor(80)
    });
    addEffect({
      kind: 'ring',
      x: player.x,
      y: player.y,
      r: 1.6,
      life: 0.35,
      maxLife: 0.35,
      color: randomMissingNoColor(80)
    });
    addDamageNumber(player.x, player.y - 1, 'MISSINGNO.', randomMissingNoColor(80));
  }

  function drawMissingNoStripes(ctx) {
    const weapon = getMissingNoWeapon();
    if (!weapon || !weapon.stripes || weapon.stripes.length === 0) return;
    ctx.save();
    ctx.globalAlpha = 0.55;
    for (const stripe of weapon.stripes) {
      ctx.fillStyle = stripe.color;
      ctx.fillRect(stripe.x, stripe.y, stripe.width, stripe.height);
    }
    ctx.restore();
  }

  function drawMissingNoOrbs(ctx) {
    const weapon = getMissingNoWeapon();
    if (!weapon || !weapon.orbs || weapon.orbs.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const orb of weapon.orbs) {
      if (orb.dead) continue;
      ctx.save();
      ctx.translate(orb.x, orb.y);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, orb.r * 2.6);
      glow.addColorStop(0, orb.color);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, orb.r * 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = orb.color;
      ctx.beginPath();
      ctx.arc(0, 0, orb.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function updateAromaVortex(dt) {
    const vortex = state.aromaVortex;    if (!vortex) return;
    vortex.life -= dt;
    vortex.spin += dt * 3.5;
    if (vortex.life <= 0) {
      state.aromaVortex = null;
      return;
    }

    const pullFactor = 0.25 * clamp(dt / 0.2, 0, 1);
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy) || enemy.isBoss) continue;
      if (dist2(vortex.x, vortex.y, enemy.x, enemy.y) > vortex.r * vortex.r) continue;
      const dx = vortex.x - enemy.x;
      const dy = vortex.y - enemy.y;
      if (Math.abs(dx) + Math.abs(dy) <= 0.001) continue;
      enemy.x = clamp(enemy.x + dx * pullFactor, enemy.r, WORLD.w - enemy.r);
      enemy.y = clamp(enemy.y + dy * pullFactor, enemy.r, WORLD.h - enemy.r);
    }

    vortex.tickTimer -= dt;
    if (vortex.tickTimer <= 0) {
      vortex.tickTimer += 0.2;
      for (const enemy of state.enemies) {
        if (!isEnemyTargetable(enemy) || enemy.isBoss) continue;
        if (dist2(vortex.x, vortex.y, enemy.x, enemy.y) > vortex.r * vortex.r) continue;
        damageEnemy(enemy, vortex.damage, 'energy', false, 'aromaTornado');
      }
    }
  }

  function frostNucleiCap(level) {
    return level >= 2 ? 100 : 80;
  }

  function frostNucleiFromTimer(timer, level) {
    return Math.min(frostNucleiCap(level), Math.max(0, Math.floor((timer + 1e-6) / 0.1)));
  }

  function updateFrostCannonWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    if (!weapon.frostCharging) return;
    weapon.frostChargeTimer += dt;
    weapon.frostNuclei = frostNucleiFromTimer(weapon.frostChargeTimer, weapon.level);
    // 菜单 AI 没有按键松开事件；演示中蓄力 3 秒后自动发射。
    // 正式游玩时 menuDemo 为 null，不会触发这段逻辑。
    if (menuDemo && weapon.frostChargeTimer >= 3) {
      const player = state.player;
      if (player) {
        const index = player.weapons.indexOf(weapon);
        if (index >= 0 && player.heldWeaponIndex === index) {
          player.heldWeaponIndex = -1;
        }
      }
      releaseFrostCannon(weapon);
    }
  }

  function applyFrostFreeze(enemy) {
    if (!enemy || enemy.dead || enemy.immuneIce) return;
    applyEnemyStun(enemy, 1);
  }

  function releaseFrostCannon(weapon) {
    if (!weapon.frostCharging) return;
    const nuclei = frostNucleiFromTimer(weapon.frostChargeTimer, weapon.level);
    weapon.frostCharging = false;
    weapon.frostChargeTimer = 0;
    weapon.frostNuclei = 0;
    const player = state.player;
    if (!player) return;
    if (nuclei <= 0) {
      addDamageNumber(player.x, player.y - 0.85, '凝核不足', '#8ea3c4');
      return;
    }

    weapon.activeCooldown = 0.5;
    let fx = player.facing.x;
    let fy = player.facing.y;
    const facingLength = Math.hypot(fx, fy);
    if (facingLength <= 0.01) {
      fx = 0;
      fy = 1;
    } else {
      fx /= facingLength;
      fy /= facingLength;
    }

    const length = 8 + nuclei / 8;
    const width = 0.4 + nuclei / 40;
    const halfWidth = width / 2;
    const angle = Math.atan2(fy, fx);
    addEffect({
      kind: 'frostBeam',
      x: player.x,
      y: player.y,
      angle,
      length,
      width,
      life: 0.18,
      maxLife: 0.18,
      color: '#a9eaff'
    });

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const dx = enemy.x - player.x;
      const dy = enemy.y - player.y;
      const along = dx * fx + dy * fy;
      if (along < 0 || along > length + enemy.r) continue;
      const perpendicular = Math.abs(dx * fy - dy * fx);
      if (perpendicular > halfWidth + enemy.r) continue;

      damageEnemy(enemy, nuclei * 2, 'ice', false, 'frostCannon');
      if (
        weapon.level >= 3 &&
        !enemy.dead &&
        !enemy.immuneIce &&
        !enemy.immuneEnergy
      ) {
        damageEnemy(enemy, nuclei, 'energy', false, 'frostCannon');
      }
      if (weapon.level >= 1 && nuclei >= 10 && !enemy.dead) {
        applyFrostFreeze(enemy);
      }
    }

    if (window.GameAudio) GameAudio.sfx('frostBeam');
  }

  function outlawMedals() {
    return Math.floor(Math.max(0, state.kills || 0) / 50);
  }

  function updateOutlawShotgunWeapon(weapon, dt) {
    weapon.activeCooldown = Math.max(0, weapon.activeCooldown - dt);
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    if (!player) return;
    const target = nearestEnemy(player.x, player.y, 6);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    fireOutlawShotgun(weapon, target);
    weapon.timer = 1.2;
  }

  function fireOutlawShotgun(weapon, target) {
    const player = state.player;
    if (!player || !target) return;
    const medals = outlawMedals();
    const count = 10 + medals;
    const baseAngle = Math.atan2(target.y - player.y, target.x - player.x);
    const pierce = weapon.outlawPierceReady ? 5 : 1;
    const doubleChance = weapon.level >= 2
      ? Math.min(1, (10 + medals) / 100)
      : 0;
    const damage = weapon.level >= 3 ? 10 : (weapon.level >= 1 ? 9 : 7);

    for (let i = 0; i < count; i += 1) {
      const spread = count <= 1 ? 0 : -21 + (42 * i) / (count - 1);
      const deviation = gameRandom() * 2 - 1;
      const angle = baseAngle + ((spread + deviation) * Math.PI) / 180;
      state.projectiles.push({
        kind: 'outlawPellet',
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * 16,
        vy: Math.sin(angle) * 16,
        life: 0.4,
        r: 0.08,
        damage,
        pierce,
        doubleDamage: doubleChance > 0 && gameRandom() < doubleChance,
        hitIds: new Set(),
        dead: false
      });
    }
    if (weapon.outlawPierceReady) weapon.outlawPierceReady = false;
    if (window.GameAudio) GameAudio.sfx('shotgunBlast');
  }

  function updateMudRollerWeapon(weapon, dt) {
    weapon.timer -= dt;
    if (weapon.timer > 0) return;

    const player = state.player;
    if (!player) return;
    const target = nearestEnemy(player.x, player.y, Infinity);
    if (!target) {
      weapon.timer = 0.1;
      return;
    }
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'mudRoller',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 2,
      vy: Math.sin(angle) * 2,
      life: 10,
      r: 0.6,
      explosionRadius: weapon.level >= 3 ? 2.4 : 2,
      damageMax: weapon.level >= 2 ? 50 : 40,
      damageMin: weapon.level >= 2 ? 25 : 25,
      level: weapon.level,
      generation: 0,
      ignoreEnemyId: null,
      spin: gameRandom() * Math.PI * 2,
      dead: false
    });
    weapon.timer = weapon.level >= 1 ? 2.5 : 3;
  }

  function explodeMudRoller(projectile, triggerEnemy) {
    if (!projectile || projectile.dead) return;
    projectile.dead = true;
    const radius = projectile.explosionRadius || 2;
    const damageMax = projectile.damageMax || 46;
    const damageMin = projectile.damageMin === undefined ? damageMax * 0.5 : projectile.damageMin;
    if (window.GameAudio) GameAudio.explosion('mudRoller');
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y);
      if (distance > radius) continue;
      const damage = damageMax - (damageMax - damageMin) * (distance / radius);
      damageEnemy(enemy, damage, 'physical', false, 'mudRoller', { explosion: true });
    }
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: radius,
      life: 0.28,
      maxLife: 0.28,
      color: '#b98555'
    });
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: Math.max(0.45, radius * 0.55),
      life: 0.2,
      maxLife: 0.2,
      color: '#e2b07a'
    });
    state.shake = Math.max(state.shake, 0.08);

    if (projectile.r <= 0.1501 || projectile.life <= 2) return;
    const nextRadius = Math.max(0.15, projectile.r - 0.15);
    const nextExplosionRadius = Math.max(0.1, radius - 0.3);
    const nextLife = projectile.life - 2;
    const baseAngle = Math.atan2(projectile.vy, projectile.vx);
    for (const side of [-1, 1]) {
      const spread = (20 + gameRandom() * 10) * Math.PI / 180;
      const angle = baseAngle + side * spread;
      state.projectiles.push({
        kind: 'mudRoller',
        x: projectile.x,
        y: projectile.y,
        vx: Math.cos(angle) * 2,
        vy: Math.sin(angle) * 2,
        life: nextLife,
        r: nextRadius,
        explosionRadius: nextExplosionRadius,
        damageMax: damageMax * 0.75,
        damageMin: damageMin * 0.75,
        level: projectile.level,
        generation: (projectile.generation || 0) + 1,
        ignoreEnemyId: triggerEnemy ? triggerEnemy.id : null,
        spin: gameRandom() * Math.PI * 2,
        dead: false
      });
    }
  }

  function updateBaseballBatWeapon(weapon, dt) {
    const before = weapon.activeCooldown;
    if (before <= 0.000001) {
      if (weapon.batTickAccum) weapon.batTickAccum = 0;
      return;
    }
    weapon.activeCooldown = Math.max(0, before - dt);
    if (weapon.activeCooldown <= 0.000001) {
      weapon.activeCooldown = 0;
      weapon.batTickAccum = 0;
      if (window.GameAudio) GameAudio.baseballBatTick(true);
      return;
    }
    weapon.batTickAccum = (weapon.batTickAccum || 0) + dt;
    if (weapon.batTickAccum >= 1) {
      weapon.batTickAccum -= 1;
      if (window.GameAudio) GameAudio.baseballBatTick(false);
    }
  }

  function addBaseballBatSlash(player, range, angle) {
    addEffect({
      kind: 'batSlash',
      x: player.x,
      y: player.y,
      angle,
      r: range + 0.9,
      life: 0.26,
      maxLife: 0.26,
      color: '#ffd27a'
    });
  }

  function activateBaseballBat(weapon) {
    if (weapon.activeCooldown > 0) return;
    const player = state.player;
    if (!player) return;
    const range = weapon.level >= 1 ? 1.4 : 1.2;
    weapon.activeCooldown = weapon.level >= 2 ? 3 : 4;
    weapon.batTickAccum = 0;

    let target = null;
    let bestDistance = range * range;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy) || enemy.isBoss || enemy.wormHeadId || enemy.isRift) continue;
      const distance = dist2(player.x, player.y, enemy.x, enemy.y);
      if (distance <= bestDistance) {
        bestDistance = distance;
        target = enemy;
      }
    }

    const facing = player.facing || { x: 0, y: 1 };
    if (!target) {
      if (weapon.level >= 2) weapon.activeCooldown = Math.max(0, weapon.activeCooldown - 2);
      addBaseballBatSlash(player, range, Math.atan2(facing.y, facing.x));
      addDamageNumber(player.x, player.y - 0.85, 'MISS', '#ff4d5e', 0.8);
      return;
    }

    const gap = Math.hypot(target.x - player.x, target.y - player.y);
    const angle = gap < 0.001
      ? gameRandom() * Math.PI * 2
      : Math.atan2(target.y - player.y, target.x - player.x);
    addBaseballBatSlash(player, range, angle);

    if (target.isElite) {
      const eliteDamage = weapon.level >= 3 ? 188 : 160;
      damageEnemy(target, eliteDamage, 'physical', false, 'baseballBat');
      addEffect({
        kind: 'ring',
        x: target.x,
        y: target.y,
        r: 1.35,
        life: 0.28,
        maxLife: 0.28,
        color: '#ffd27a'
      });
      state.shake = Math.max(state.shake, 0.2);
      return;
    }

    target.bounce = null;
    target.baseballLaunch = {
      elapsed: 0,
      duration: 1,
      speed: 15,
      angle,
      dirX: Math.cos(angle),
      dirY: Math.sin(angle),
      hitIds: new Set(),
      level: weapon.level,
      damage: weapon.level >= 3 ? 54 : 45
    };
    addDamageNumber(target.x, target.y - target.r - 0.35, '击飞', '#ffd27a');
  }

  function updateBaseballLaunch(enemy, dt) {
    const flight = enemy.baseballLaunch;
    if (!flight) return;
    flight.elapsed += dt;
    const step = flight.speed * dt;
    enemy.x = clamp(enemy.x + flight.dirX * step, enemy.r, WORLD.w - enemy.r);
    enemy.y = clamp(enemy.y + flight.dirY * step, enemy.r, WORLD.h - enemy.r);

    for (const other of state.enemies) {
      if (other === enemy || !isEnemyTargetable(other)) continue;
      if (other.wormHeadId === enemy.id) continue;
      const hitId = other.wormHeadId || other.id;
      if (flight.hitIds.has(hitId)) continue;
      const hitDistance = enemy.r + other.r + 0.05;
      if (dist2(enemy.x, enemy.y, other.x, other.y) > hitDistance * hitDistance) continue;
      flight.hitIds.add(hitId);
      damageEnemy(other, flight.damage, 'physical', false, 'baseballBat');
      if (!other.dead) {
        let hitAngle = Math.atan2(other.y - enemy.y, other.x - enemy.x);
        if (dist2(enemy.x, enemy.y, other.x, other.y) < 0.0001) hitAngle = flight.angle;
        applyEnemyKnockback(other, 1.2, hitAngle);
      }
      addEffect({
        kind: 'ring',
        x: other.x,
        y: other.y,
        r: 0.55,
        life: 0.18,
        maxLife: 0.18,
        color: '#ffd27a'
      });
    }

    if (flight.elapsed < flight.duration) return;
    enemy.baseballLaunch = null;
    const landingDamage = flight.level >= 3 ? 188 : 160;
    damageEnemy(enemy, landingDamage, 'physical', false, 'baseballBat');
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: 1.4,
      life: 0.28,
      maxLife: 0.28,
      color: '#ffd27a'
    });
    state.shake = Math.max(state.shake, 0.2);
  }

  function distanceToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const length2 = dx * dx + dy * dy;
    if (length2 <= 0.0001) return Math.hypot(px - ax, py - ay);
    const t = clamp(((px - ax) * dx + (py - ay) * dy) / length2, 0, 1);
    return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
  }

  function addEffect(effect) {
    effect.dead = false;
    state.effects.push(effect);
  }

  function updateEffects(dt) {
    for (const effect of state.effects) {
      if (effect.dead) continue;
      if (effect.kind === 'iceWave') {
        effect.radius += effect.speed * dt;
        for (const enemy of state.enemies) {
          if (enemy.dead || effect.hitIds.has(enemy.id)) continue;
          const distance = Math.hypot(enemy.x - effect.x, enemy.y - effect.y);
          if (distance > effect.radius) continue;
          effect.hitIds.add(enemy.id);
          const damage = effect.damageMax
            - (effect.damageMax - effect.damageMin) * (distance / effect.maxRadius);
          damageEnemy(enemy, damage, 'ice', false, 'iceWhisper');
          applyEnemySlow(enemy, 0.75, 5, 'iceWhisper');
          enemy.fragileTimer = 5;
          if (effect.level >= 2) applyEnemyStun(enemy, 0.8);
        }
        if (effect.radius >= effect.maxRadius) effect.dead = true;
      }
      effect.life -= dt;
      if (effect.life <= 0) effect.dead = true;
    }
    state.effects = state.effects.filter((effect) => !effect.dead);
  }

  function fireSwordWave(weapon, target) {
    const player = state.player;
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    state.projectiles.push({
      kind: 'swordWave',
      x: player.x,
      y: player.y,
      vx: Math.cos(angle) * 14,
      vy: Math.sin(angle) * 14,
      life: 2,
      r: 0.2,
      damage:97,
      pierce: Infinity,
      hitIds: new Set(),
      knockback: weapon.level >= 3 ? 1 : 0,
      dead: false
    });
  }

  function updateTraps(dt) {
    for (const trap of state.traps) {
      if (trap.dead) continue;
      trap.cooldown = Math.max(0, trap.cooldown - dt);
      if (trap.cooldown > 0) continue;

      const trappedEnemies = [];
      const half = trap.size / 2;
      for (const enemy of state.enemies) {
        if (enemy.dead || enemy.bounce || enemy.immuneTraps || enemy.immuneKnockback) continue;
        if (
          Math.abs(enemy.x - trap.x) <= half + enemy.r &&
          Math.abs(enemy.y - trap.y) <= half + enemy.r
        ) {
          trappedEnemies.push(enemy);
        }
      }
      if (trappedEnemies.length === 0) continue;

      // 一次触发弹飞陷阱范围内的全部敌人，但只消耗一次使用次数。
      for (const enemy of trappedEnemies) startEnemyBounce(enemy, trap);
      trap.triggers -= 1;
      trap.cooldown = 0.6;
      if (trap.triggers <= 0) trap.dead = true;
    }

    state.traps = state.traps.filter((trap) => !trap.dead);
  }

  function startEnemyBounce(enemy, trap) {
    if (enemy.immuneKnockback) return;
    if (enemy.type === 'perfectOrb') {
      enemy.orbSpeed = Math.max(0, enemy.orbSpeed - 1);
      enemy.damage = enemy.baseDamage + enemy.orbSpeed;
    }
    if (enemy.type === 'gatekeeper' && enemy.gatekeeperCastTimer > 0) {
      enemy.gatekeeperCastTimer = 0;
      enemy.gatekeeperSkillTimer = 5;
      enemy.speedMultiplier = 1;
      addDamageNumber(enemy.x, enemy.y - 0.8, '吟唱中断', '#ffcf72');
    }
    let dx = enemy.x - trap.x;
    let dy = enemy.y - trap.y;
    let distance = Math.hypot(dx, dy);
    if (distance < 0.001) {
      const angle = gameRandom() * Math.PI * 2;
      dx = Math.cos(angle);
      dy = Math.sin(angle);
      distance = 1;
    } else {
      dx /= distance;
      dy /= distance;
    }

    const baseDistance = enemy.isElite ? 0.8 : trap.knockback;
    const baseDuration = enemy.isElite ? 0.3 : 0.6;
    const resist = enemy.knockbackResist || 1;
    const knockback = baseDistance * resist;

    enemy.bounce = {
      elapsed: 0,
      duration: baseDuration,
      sx: enemy.x,
      sy: enemy.y,
      tx: clamp(enemy.x + dx * knockback, enemy.r, WORLD.w - enemy.r),
      ty: clamp(enemy.y + dy * knockback, enemy.r, WORLD.h - enemy.r),
      damage: enemy.isElite ? trap.eliteDamage : trap.normalDamage,
      slow: trap.slowOnHit,
      sourceId: 'springTrap'
    };
  }

  function updateBombs(dt) {
    for (const bomb of state.bombs) {
      bomb.hitFlash = Math.max(0, bomb.hitFlash - dt);
    }
    state.bombs = state.bombs.filter((bomb) => !bomb.dead);
  }

  function damageBomb(bomb, amount) {
    if (!bomb || bomb.dead) return;
    bomb.hp -= amount;
    bomb.hitFlash = 0.08;
    if (bomb.hp <= 0) explodeBomb(bomb);
  }

  function explodeBomb(bomb) {
    if (!bomb || bomb.dead) return;
    bomb.dead = true;
    notifyPlayerCreationDeath(bomb.x, bomb.y);
    if (window.GameAudio) GameAudio.explosion('musicBomb');
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      const distance = Math.hypot(enemy.x - bomb.x, enemy.y - bomb.y);
      if (distance > 4) continue;
      const falloff = distance / 4;
      const damage = bomb.damageMax - (bomb.damageMax - bomb.damageMin) * falloff;
      damageEnemy(enemy, damage, 'physical', false, 'musicBomb', { explosion: true });
    }
    addEffect({
      kind: 'ring',
      x: bomb.x,
      y: bomb.y,
      r: 4,
      life: 0.25,
      maxLife: 0.25,
      color: '#ff8fa3'
    });
  }

  function selectEnemyTarget(enemy) {
    const player = state.player;
    let target = {
      type: 'player',
      x: player.x,
      y: player.y,
      r: player.r,
      ref: player
    };
    let bestDistance = dist2(enemy.x, enemy.y, player.x, player.y);

    // 幽灵不触发陷阱，也不会把玩家造物当作移动目标，始终只追玩家。
    if (enemy.isBoss || enemy.type === 'ghost') return target;

    for (const clone of state.clones) {
      if (clone.dead) continue;
      if (dist2(enemy.x, enemy.y, clone.x, clone.y) > 9) continue;
      return {
        type: 'clone',
        x: clone.x,
        y: clone.y,
        r: clone.r,
        ref: clone
      };
    }

    for (const ball of state.stickyBalls) {
      if (ball.dead) continue;
      const distance = dist2(enemy.x, enemy.y, ball.x, ball.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        target = {
          type: 'stickyBall',
          x: ball.x,
          y: ball.y,
          r: ball.r,
          ref: ball
        };
      }
    }

    for (const bomb of state.bombs) {
      if (bomb.dead) continue;
      const distance = dist2(enemy.x, enemy.y, bomb.x, bomb.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        target = {
          type: 'bomb',
          x: bomb.x,
          y: bomb.y,
          r: bomb.r,
          ref: bomb
        };
      }
    }

    for (const launcher of state.launchers) {
      if (launcher.dead) continue;
      const distance = dist2(enemy.x, enemy.y, launcher.x, launcher.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        target = {
          type: 'launcher',
          x: launcher.x,
          y: launcher.y,
          r: launcher.r,
          ref: launcher
        };
      }
    }

    for (const rod of state.rods) {
      if (rod.dead) continue;
      const distance = dist2(enemy.x, enemy.y, rod.x, rod.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        target = {
          type: 'rod',
          x: rod.x,
          y: rod.y,
          r: rod.r,
          ref: rod
        };
      }
    }
    return target;
  }

  function fireShooterProjectiles(enemy, target) {
    enemy.hasThrownProjectile = true;
    const baseAngle = Math.atan2(target.y - enemy.y, target.x - enemy.x);
    for (let i = 0; i < enemy.shooter.count; i += 1) {
      const angle = baseAngle + (i - (enemy.shooter.count - 1) / 2) * 0.12;
      state.enemyProjectiles.push({
        kind: 'rock',
        attacker: enemy,
        x: enemy.x,
        y: enemy.y,
        vx: Math.cos(angle) * enemy.shooter.speed,
        vy: Math.sin(angle) * enemy.shooter.speed,
        life: enemy.shooter.life,
        r: enemy.shooter.radius,
        damage: enemy.shooterDamage,
        targetType: target.type,
        targetId: target.type === 'bomb' || target.type === 'clone' || target.type === 'launcher' || target.type === 'rod' || target.type === 'undead' || target.type === 'stickyBall'
          ? target.ref.id
          : null,
        dead: false
      });
    }
  }

  function damageClone(clone, amount) {
    if (!clone || clone.dead) return;
    clone.hp -= amount;
    clone.hitFlash = 0.08;
    damagePlayer(amount * 0.5, 'clone');
    if (clone.hp <= 0) {
      clone.dead = true;
      notifyPlayerCreationDeath(clone.x, clone.y);
      notifyUnitDeath(clone.x, clone.y);
    }
  }

  function updateClones(dt) {
    const player = state.player;
    for (const clone of state.clones) {
      clone.hitFlash = Math.max(0, clone.hitFlash - dt);
      if (clone.followOffsetX !== undefined && player) {
        clone.x = clamp(player.x + clone.followOffsetX, 0.5, WORLD.w - 0.5);
        clone.y = clamp(player.y + clone.followOffsetY, 0.5, WORLD.h - 0.5);
      }
      if (clone.expires !== undefined) {
        clone.expires -= dt;
        if (clone.expires <= 0) {
          clone.dead = true;
          notifyPlayerCreationDeath(clone.x, clone.y);
        }
      }
    }
    state.clones = state.clones.filter((clone) => !clone.dead);
  }

  function randomRingPoint(x, y, minRadius, maxRadius) {
    const angle = gameRandom() * Math.PI * 2;
    const radius = lerp(minRadius, maxRadius, gameRandom());
    return {
      x: clamp(x + Math.cos(angle) * radius, 1, WORLD.w - 1),
      y: clamp(y + Math.sin(angle) * radius, 1, WORLD.h - 1)
    };
  }

  function pushDinnerHazard(hazard) {
    state.dinnerHazards.push(hazard);
    if (state.dinnerHazards.length > 200) {
      state.dinnerHazards.splice(0, state.dinnerHazards.length - 200);
    }
  }

  function forEachPlayerCreation(callback) {
    for (const clone of state.clones) {
      if (!clone.dead) callback('clone', clone);
    }
    for (const bomb of state.bombs) {
      if (!bomb.dead) callback('bomb', bomb);
    }
    for (const launcher of state.launchers) {
      if (!launcher.dead) callback('launcher', launcher);
    }
    for (const rod of state.rods) {
      if (!rod.dead) callback('rod', rod);
    }
    const guard = state.undeadGuard;
    if (guard && !guard.dead) callback('undead', guard);
    for (const chimera of state.chimeras) {
      if (!chimera.dead) callback('chimera', chimera);
    }
    for (const ball of state.stickyBalls) {
      if (!ball.dead) callback('stickyBall', ball);
    }
    if (state.porcelainDisc && !state.porcelainDisc.dead) {
      callback('porcelainDisc', state.porcelainDisc);
    }
  }

  function forEachPlayerSideUnitInRadius(x, y, radius, callback) {
    const player = state.player;
    if (player && player.hp > 0 && dist2(x, y, player.x, player.y) <= (radius + player.r) ** 2) {
      callback('player', player);
    }
    forEachPlayerCreation((kind, ref) => {
      if (dist2(x, y, ref.x, ref.y) <= (radius + ref.r) ** 2) callback(kind, ref);
    });
  }

  function damagePlayerSideUnit(kind, ref, amount, damageKind = 'explosion') {
    if (!ref || ref.dead) return false;
    if (kind === 'player') return damagePlayer(amount, damageKind);
    if (kind === 'porcelainDisc') return true;
    if (kind === 'clone') {
      damageClone(ref, amount);
      return true;
    }
    if (kind === 'bomb') {
      damageBomb(ref, amount);
      return true;
    }
    if (kind === 'launcher') {
      damageLauncher(ref, amount);
      return true;
    }
    if (kind === 'rod') {
      damageRod(ref, amount);
      return true;
    }
    if (kind === 'undead') {
      damageUndeadGuard(ref, amount, false);
      return true;
    }
    if (kind === 'chimera') {
      damageChimera(ref, amount);
      return true;
    }
    if (kind === 'stickyBall') {
      damageStickyBall(ref, amount);
      return true;
    }
    return false;
  }

  function damagePlayerSideInRadius(x, y, radius, amount, damageKind = 'explosion') {
    forEachPlayerSideUnitInRadius(x, y, radius, (kind, ref) => {
      damagePlayerSideUnit(kind, ref, amount, damageKind);
    });
  }

  function notifyPlayerCreationDeath(x, y) {
    const player = state.player;
    if (!player || !player.hasPineappleSlice) return;
    state.pineappleSlices.push({
      id: nextEntityId++,
      x,
      y,
      r: 0.3,
      life: 5,
      maxLife: 5,
      phase: gameRandom() * Math.PI * 2,
      dead: false
    });
    if (state.pineappleSlices.length > 100) {
      state.pineappleSlices.splice(0, state.pineappleSlices.length - 100);
    }
  }

  function updatePorcelainDisc(dt) {
    const player = state.player;
    if (!player || !player.hasPorcelainDisc) {
      state.porcelainDisc = null;
      return;
    }
    if (!state.porcelainDisc) {
      state.porcelainDisc = {
        id: nextEntityId++,
        x: player.x + 2.5,
        y: player.y,
        r: 0.4,
        hp: Infinity,
        maxHp: Infinity,
        angle: 0,
        dead: false
      };
    }
    const disc = state.porcelainDisc;
    if (disc.dead) return;
    disc.angle = (disc.angle + dt * 0.7) % (Math.PI * 2);
    disc.x = clamp(player.x + Math.cos(disc.angle) * 2.5, disc.r, WORLD.w - disc.r);
    disc.y = clamp(player.y + Math.sin(disc.angle) * 2.5, disc.r, WORLD.h - disc.r);
  }

  function updatePineappleSlices(dt) {
    const player = state.player;
    for (const slice of state.pineappleSlices) {
      if (slice.dead) continue;
      slice.life -= dt;
      if (slice.life <= 0) {
        slice.dead = true;
        continue;
      }
      if (!player || player.hp <= 0) continue;
      if (dist2(player.x, player.y, slice.x, slice.y) > (slice.r + player.r) ** 2) continue;
      const healed = Math.min(2, player.maxHp - player.hp);
      player.hp = Math.min(player.maxHp, player.hp + 2);
      slice.dead = true;
      addDamageNumber(
        player.x,
        player.y - 0.75,
        healed > 0 ? `菠萝片 +${formatNumber(healed)}` : '菠萝片 · 满血',
        '#ffe08a'
      );
      addEffect({
        kind: 'ring',
        x: slice.x,
        y: slice.y,
        r: 0.5,
        life: 0.25,
        maxLife: 0.25,
        color: '#ffe08a'
      });
    }
    state.pineappleSlices = state.pineappleSlices.filter((slice) => !slice.dead);
  }

  function applyBurn(kind, ref) {
    if (!ref || ref.dead) return;
    if (kind === 'player' && ref.burnImmune) return;
    if (kind === 'player' && !tryPlayerDebuff()) return;
    const existing = state.burns.find((burn) => burn.kind === kind && burn.ref === ref);
    if (existing) {
      existing.timer = 2;
      existing.dead = false;
    } else {
      state.burns.push({ kind, ref, timer: 2, tickTimer: 0.5, dead: false });
    }
    if (kind === 'player') onPlayerDebuff();
  }

  function updateBurns(dt) {
    for (const burn of state.burns) {
      if (burn.dead || !burn.ref || burn.ref.dead || (burn.kind === 'player' && burn.ref.hp <= 0)) {
        burn.dead = true;
        continue;
      }
      burn.timer -= dt;
      burn.tickTimer -= dt;
      while (burn.tickTimer <= 0 && burn.timer > -0.0001) {
        burn.tickTimer += 0.5;
        damagePlayerSideUnit(burn.kind, burn.ref, 1, 'burn');
      }
      if (burn.timer <= 0) burn.dead = true;
    }
    state.burns = state.burns.filter((burn) => !burn.dead);
  }

  function updateDinnerHazards(dt) {
    const player = state.player;
    if (!player) return;
    for (const hazard of state.dinnerHazards) {
      if (hazard.dead) continue;

      if (hazard.kind === 'fireRing') {
        hazard.life -= dt;
        hazard.tickTimer -= dt;
        if (hazard.tickTimer <= 0 && hazard.life > 0) {
          hazard.tickTimer += 1;
          forEachPlayerSideUnitInRadius(hazard.x, hazard.y, hazard.r, (kind, ref) => {
            applyBurn(kind, ref);
          });
        }
        if (hazard.life <= 0) hazard.dead = true;
      } else if (hazard.kind === 'soupPuddle') {
        hazard.life -= dt;
        let hit = false;
        forEachPlayerSideUnitInRadius(hazard.x, hazard.y, hazard.r, (kind, ref) => {
          damagePlayerSideUnit(kind, ref, hazard.damage, 'hazard');
          hit = true;
        });
        if (hit) hazard.dead = true;
        if (hazard.life <= 0) hazard.dead = true;
      } else if (hazard.kind === 'frozenMeat') {
        hazard.life -= dt;
        if (dist2(player.x, player.y, hazard.x, hazard.y) <= (hazard.r + player.r) ** 2) {
          applyPlayerSlow(0.7, 2);
          hazard.dead = true;
        }
        if (hazard.life <= 0) hazard.dead = true;
      } else if (hazard.kind === 'pineappleBomb' || hazard.kind === 'bossBomb') {
        hazard.timer -= dt;
        if (hazard.timer <= 0) {
          hazard.dead = true;
          damagePlayerSideInRadius(hazard.x, hazard.y, hazard.r, hazard.damage, 'explosion');
          addEffect({
            kind: 'ring',
            x: hazard.x,
            y: hazard.y,
            r: hazard.r,
            life: 0.35,
            maxLife: 0.35,
            color: hazard.kind === 'bossBomb' ? '#ff9b5e' : '#ffd06a'
          });
          if (hazard.kind === 'bossBomb') state.shake = Math.max(state.shake, 0.35);
        }
      }
    }
    state.dinnerHazards = state.dinnerHazards.filter((hazard) => !hazard.dead);
  }

  function useBossSkill(boss) {
    const player = state.player;
    const difficulty = state.difficulty;
    const skill = boss.bossSkillIndex % (difficulty === 'extreme' ? 3 : 4);
    boss.bossSkillIndex += 1;

    if (skill === 0) {
      state.clones = state.clones.filter((clone) => clone.id !== boss.cloneId);
      const clone = {
        id: nextEntityId++,
        x: boss.x + 1,
        y: boss.y,
        r: 0.4,
        hp: 12,
        maxHp: 12,
        hitFlash: 0,
        dead: false,
        expires: 5
      };
      boss.cloneId = clone.id;
      state.clones.push(clone);
    } else if (skill === 1) {
      for (let ring = 0; ring < 2; ring += 1) {
        for (let i = 0; i < 16; i += 1) {
          const angle = (i / 16) * Math.PI * 2 + ring * (Math.PI / 16);
          state.enemyProjectiles.push({
            kind: 'bossRing',
            attacker: boss,
            x: boss.x,
            y: boss.y,
            vx: Math.cos(angle) * 2,
            vy: Math.sin(angle) * 2,
            life: 6,
            r: 0.1,
            damage: boss.projectileDamage,
            targetType: 'player',
            targetId: null,
            dead: false
          });
        }
      }
    } else if (skill === 2) {
      applyPlayerSlow(0.6, 3);
    } else if (skill === 3) {
      boss.hp -= 30;
      if (boss.hp <= 0) {
        boss.hp = 0;
        killEnemy(boss);
      }
    }
  }

  // ============================================================
  // 敌人
  // ============================================================

  function useDinnerHostSkill(boss) {
    const player = state.player;
    if (!player) return;
    const skill = Math.floor(gameRandom() * 3);

    if (skill === 0) {
      for (const enemy of state.enemies) {
        if (enemy.dead || enemy.isElite || enemy.isBoss) continue;
        const point = randomRingPoint(player.x, player.y, 8, 10);
        enemy.x = point.x;
        enemy.y = point.y;
      }
      addEffect({
        kind: 'ring',
        x: player.x,
        y: player.y,
        r: 10,
        life: 0.5,
        maxLife: 0.5,
        color: '#ffb36b'
      });
      addDamageNumber(boss.x, boss.y - 1, '大乱炖', '#ffb36b');
    } else if (skill === 1) {
      const points = [
        { x: WORLD.w / 2, y: WORLD.h / 2 },
        { x: 0, y: 0 },
        { x: WORLD.w, y: 0 },
        { x: 0, y: WORLD.h },
        { x: WORLD.w, y: WORLD.h }
      ];
      for (const point of points) {
        pushDinnerHazard({
          kind: 'bossBomb',
          x: point.x,
          y: point.y,
          r: 15,
          timer: 6,
          maxTimer: 6,
          damage: 8,
          dead: false
        });
      }
      addDamageNumber(boss.x, boss.y - 1, '热情点燃', '#ff7b6b');
    } else {
      state.clones = state.clones.filter((clone) => clone.ownerBossId !== boss.id);
      const offsets = [
        { x: 0, y: -1 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
        { x: 1, y: 0 }
      ];
      for (const offset of offsets) {
        state.clones.push({
          id: nextEntityId++,
          x: clamp(player.x + offset.x, 0.5, WORLD.w - 0.5),
          y: clamp(player.y + offset.y, 0.5, WORLD.h - 0.5),
          r: 0.4,
          hp: 30,
          maxHp: 30,
          hitFlash: 0,
          dead: false,
          followOffsetX: offset.x,
          followOffsetY: offset.y,
          expires: 8,
          ownerBossId: boss.id
        });
      }
      addDamageNumber(boss.x, boss.y - 1, '酣醉时刻', '#d8a8ff');
    }
  }

  function unlockedEnemyTypes() {
    if (state.player && state.player.hasGuestInvite) return ALL_NORMAL_ENEMY_IDS;
    const level = getLevelConfig();
    return level.normals
      .filter((entry) => state.time >= entry.time)
      .map((entry) => entry.id);
  }

  function randomGuestInviteEnemyType() {
    return ALL_NORMAL_ENEMY_IDS[Math.floor(gameRandom() * ALL_NORMAL_ENEMY_IDS.length)];
  }

  function randomSpawnPoint() {
    const player = state.player;
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const angle = gameRandom() * Math.PI * 2;
      const distance = lerp(
        LEVEL.minSpawnDistance,
        LEVEL.maxSpawnDistance,
        gameRandom()
      );
      const x = player.x + Math.cos(angle) * distance;
      const y = player.y + Math.sin(angle) * distance;
      if (x >= 1 && x <= WORLD.w - 1 && y >= 1 && y <= WORLD.h - 1) {
        return { x, y };
      }
    }
    return {
      x: clamp(player.x + (gameRandom() < 0.5 ? -12 : 12), 1, WORLD.w - 1),
      y: clamp(player.y + (gameRandom() < 0.5 ? -12 : 12), 1, WORLD.h - 1)
    };
  }

  function spawnEnemy(typeId, x, y, force = false, wormInfo = null) {
    if (!force && state.enemies.length >= getSpawnCap()) return null;
    const type = ENEMY_TYPES[typeId];
    if (!type) return null;

    const stats = resolveEnemyStats(type, state.difficulty, state.time);
    if (type.isBoss && state.eventBossHpMultiplier > 1) {
      stats.hp *= state.eventBossHpMultiplier;
    }
    const point = x === undefined || y === undefined ? randomSpawnPoint() : { x, y };
    if (typeId === 'deathCoffin' && state.player && (x === undefined || y === undefined)) {
      point.x = state.player.x;
      point.y = state.player.y;
    }
    const enemy = {
      id: nextEntityId++,
      type: typeId,
      name: type.name,
      x: clamp(point.x, 0.5, WORLD.w - 0.5),
      y: clamp(point.y, 0.5, WORLD.h - 0.5),
      r: type.radius,
      baseR: type.radius,
      hp: stats.hp,
      maxHp: stats.hp,
      damage: stats.damage,
      baseDamage: stats.damage,
      speed: stats.speed,
      baseSpeed: stats.baseSpeed,
      speedMultiplier: 1,
      splitCount: stats.splitCount,
      immunePoison: stats.immunePoison,
      immuneDot: stats.immuneDot,
      immuneSlow: stats.immuneSlow,
      immuneIce: stats.immuneIce,
      damageCap: stats.damageCap,
      flatReduction: stats.flatReduction,
      damageReduction: stats.damageReduction,
      physicalReduction: stats.physicalReduction,
      energyReduction: stats.energyReduction,
      iceVulnerable: stats.iceVulnerable,
      energyVulnerable: stats.energyVulnerable,
      damageVulnerable: stats.damageVulnerable,
      physicalVulnerable: stats.physicalVulnerable,
      poisonVulnerable: stats.poisonVulnerable,
      iceReduction: stats.iceReduction,
      healAlly: stats.healAlly,
      splashCount: stats.splashCount,
      contactRadius: stats.contactRadius,
      immunePhysical: stats.immunePhysical,
      immuneEnergy: stats.immuneEnergy,
      immuneExplosion: stats.immuneExplosion,
      immuneSpike: stats.immuneSpike,
      knockbackResist: stats.knockbackResist,
      regen: stats.regen,
      shooterDamage: stats.shooterDamage,
      projectileDamage: stats.projectileDamage,
      teleportDamage: stats.teleportDamage,
      auraHeal: stats.auraHeal,
      deathHeal: stats.deathHeal,
      playerHeal: stats.playerHeal,
      healAmount: stats.healAmount,
      zoneDamage: stats.zoneDamage,
      throwSpeed: stats.throwSpeed,
      throwLife: stats.throwLife,
      extremeHealAllies: stats.extremeHealAllies,
      isElite: Boolean(type.isElite),
      isBoss: Boolean(type.isBoss),
      noLoot: false,
      noKillExp: false,
      lastDamageSource: null,
      lastDamageType: null,
      lastDamageIsTrue: false,
      lastDamageWasDot: false,
      lastHitWasFullHpLethal: false,
      lastHitWasAboveHalfHpLethal: false,
      totalDamageTaken: 0,
      everDamaged: false,
      hasThrownProjectile: false,
      diedFromSelfDamage: false,
      immuneKnockback: Boolean(type.immuneKnockback),
      immuneTraps: Boolean(type.immuneTraps),
      auraSlow: type.auraSlow || 1,
      auraRange: type.auraRange || 0,
      keepDistance: type.keepDistance || 0,
      contactPoison: Boolean(type.contactPoison),
      shooter: type.shooter ? { ...type.shooter, timer: type.shooter.interval } : null,
      bossSkillTimer: type.isBoss ? (type.bossSkillInterval || 5) : 0,
      bossSkillInterval: type.bossSkillInterval || 5,
      bossSkillIndex: 0,
      visualScale: 1,
      visualAlpha: 1,
      visualOffsetY: 0,
      age: 0,
      leaving: false,
      leaveTimer: 0,
      leaveDuration: 0.45,
      teleportPhase: null,
      teleportTimer: 0,
      factorShotTimer: typeId === 'activationFactor' ? 1.2 : 0,
      factorStopTimer: 0,
      cloneId: null,
      stunTimer: 0,
      color: type.color,
      thrower: type.thrower || null,
      throwRange: type.throwRange || 0,
      thrown: false,
      bounce: null,
      baseballLaunch: null,
      slowTimer: 0,
      slowFactor: 1,
      slowSources: {},
      contactCd: 0,
      undeadContactCd: 0,
      launcherContactCd: 0,
      confusedTimer: 0,
      hitFlash: 0,
      poison: null,
      sporeBlight: false,
      sporeLevel: 0,
      sporeDotTimer: 0,
      sporeSpawned: false,
      durianScentStacks: 0,
      durianScentTimer: 0,
      durianScale: 1,
      durianPoison: null,
      durianVulnerable: false,
      durianInsideAura: false,
      acidVulnerableTimer: 0,
      waterVulnerableTimer: 0,
      launcherVulnerableTimer: 0,
      frostbite: null,
      iceLastX: undefined,
      iceLastY: undefined,
      iceMoveAccum: 0,
      roseCharging: false,
      roseChargeTimer: 0,
      selfDamageTimer: 0.5,
      reviving: false,
      reviveTimer: 0,
      revived: false,
      noSelfDamage: false,
      underground: false,
      vineSlowActive: false,
      vineSelfTimer: 0.5,
      orbitAngle: gameRandom() * Math.PI * 2,
      orbitDir: gameRandom() < 0.5 ? -1 : 1,
      orbitRadius: 5.5,
      fawnShotTimer: 3,
      turtleStacks: 0,
      fungusDowned: false,
      fungusDownTimer: 0,
      fungusNutrients: 0,
      fungusRequired: 3,
      fungusRevives: 0,
      gatekeeperSkillTimer: 5,
      gatekeeperCastTimer: 0,
      gatekeeperSpeedTimer: 0,
      gatekeeperPulseCd: 0,
      coffinRingTimer: 5,
      coffinTeleportCd: 0,
      coffinReviveMap: typeId === 'deathCoffin' ? new Map() : null,
      coffinKey: null,
      crossbowAdvancing: true,
      crossbowShotTimer: 1,
      shifterFirstHit: true,
      shifterElement: null,
      orbSpeed: 0,
      orbMaxSpeed: stats.speed,
      orbAngle: typeId === 'perfectOrb' && state.player
        ? Math.atan2(state.player.y - point.y, state.player.x - point.x)
        : 0,
      treasureTeleportTimer: 2,
      treasureDashTimer: 0,
      treasureDashVx: 0,
      treasureDashVy: 0,
      treasureDashHit: new Set(),
      wormHeadId: wormInfo ? wormInfo.headId : null,
      wormSegmentIndex: wormInfo ? wormInfo.index : 0,
      wormSpacing: wormInfo ? wormInfo.spacing : 0,
      wormSegmentCount: type.segments || 1,
      geneCycleTimer: 6,
      geneWindowTimer: 0,
      geneWindowActive: false,
      geneImmunityTimer: 0,
      geneImmuneType: null,
      geneSkillTimer: 6,
      geneSkillIndex: 0,
      geneZone: null,
      plateForm: typeId === 'absurdPlate' ? (gameRandom() < 0.5 ? 'fork' : 'spoon') : null,
      plateThrown: false,
      flameTriggered: false,
      brokenBottle: false,
      healedByOtherDramaPot: false,
      healAllyTimer: type.healer ? type.healer.interval : 0,
      healAllyInterval: type.healer ? type.healer.interval : 0,
      healAllyRange: type.healer ? type.healer.range : 0,
      summonTimer: type.summoner ? type.summoner.interval : 0,
      summonTypes: type.summoner ? type.summoner.types : [],
      summonRange: type.summoner ? type.summoner.range : 0,
      summonReductions: 0,
      summonReduceFrame: -1,
      soupSpawnFrame: -1,
      frozenDropAt: -Infinity,
      jumpTimer: type.jumpDash ? type.jumpDash.interval : 0,
      jumpDashInterval: type.jumpDash ? type.jumpDash.interval : 0,
      jumpDashDuration: type.jumpDash ? type.jumpDash.duration : 0,
      jumpDashDistance: stats.jumpDashDistance || 0,
      jumpDashTimer: 0,
      jumpElapsed: 0,
      fishSide: 1,
      jumpDirX: 0,
      jumpDirY: 0,
      jumpHit: new Set(),
      bossTeleportTimer: 0,
      dead: false
    };

    if (wormInfo) {
      enemy.hp = wormInfo.hp;
      enemy.maxHp = wormInfo.maxHp;
      enemy.damage = 0;
      enemy.speed = 0;
      enemy.contactRadius = 0;
      enemy.contactPoison = false;
      enemy.isBoss = false;
      enemy.r = type.radius;
      enemy.baseR = enemy.r;
      enemy.color = type.color;
    }

    state.enemies.push(enemy);

    if (enemy.isBoss && state.player && state.player.hasRitualCandle) {
      const loss = enemy.maxHp * 0.2;
      enemy.hp = Math.max(1, enemy.hp - loss);
      enemy.hitFlash = 0.08;
      addDamageNumber(enemy.x, enemy.y - 0.8, `仪式蜡烛 -${Math.round(loss)}`, '#ffb36b');
      addEffect({
        kind: 'ring',
        x: enemy.x,
        y: enemy.y,
        r: 1.4,
        life: 0.5,
        maxLife: 0.5,
        color: '#ffb36b'
      });
    }

    if (enemy.isBoss && state.player && state.player.hasBulletScreen) {
      addDanmaku(pickDanmakuLine('bossSpawn'), {
        category: 'bossSpawn',
        size: 20
      });
    }

    if (type.segments > 1 && !wormInfo) {
      const spacing = type.totalLength / (type.segments - 1);
      enemy.wormSpacing = spacing;
      for (let index = 1; index < type.segments; index += 1) {
        spawnEnemy(
          typeId,
          enemy.x - spacing * index,
          enemy.y,
          true,
          {
            headId: enemy.id,
            index,
            spacing,
            hp: enemy.hp,
            maxHp: enemy.maxHp
          }
        );
      }
    }

    return enemy;
  }

  function generateRuins() {
    const ruins = [];
    const center = WORLD.w / 2;
    const innerHalf = 25 / 2;
    const outerHalf = 45 / 2;
    for (let attempt = 0; attempt < 400 && ruins.length < RUIN_COUNT; attempt += 1) {
      const x = center - outerHalf + gameRandom() * outerHalf * 2;
      const y = center - outerHalf + gameRandom() * outerHalf * 2;
      if (Math.abs(x - center) < innerHalf && Math.abs(y - center) < innerHalf) continue;
      if (ruins.some((ruin) => dist2(x, y, ruin.x, ruin.y) < 36)) continue;
      ruins.push({
        id: nextEntityId++,
        x,
        y,
        r: RUIN_RADIUS,
        progress: 0,
        used: false
      });
    }
    const fallback = [
      { x: 6, y: 6 },
      { x: 44, y: 6 },
      { x: 6, y: 44 },
      { x: 44, y: 44 },
      { x: 25, y: 6 },
      { x: 25, y: 44 }
    ];
    for (const point of fallback) {
      if (ruins.length >= RUIN_COUNT) break;
      if (ruins.some((ruin) => dist2(point.x, point.y, ruin.x, ruin.y) < 36)) continue;
      ruins.push({
        id: nextEntityId++,
        x: point.x,
        y: point.y,
        r: RUIN_RADIUS,
        progress: 0,
        used: false
      });
    }
    return ruins;
  }

  function updateRuins(dt) {
    const player = state.player;
    if (!player) {
      state.activeRuin = null;
      return;
    }
    let inside = null;
    for (const ruin of state.ruins) {
      if (ruin.used) continue;
      if (dist2(player.x, player.y, ruin.x, ruin.y) <= ruin.r * ruin.r) {
        inside = ruin;
        break;
      }
    }
    for (const ruin of state.ruins) {
      if (!ruin.used && ruin !== inside) ruin.progress = 0;
    }
    state.activeRuin = inside;
    if (!inside) return;
    inside.progress += dt;
    if (inside.progress < RUIN_HOLD_TIME) return;
    inside.progress = RUIN_HOLD_TIME;
    inside.used = true;
    state.activeRuin = null;
    gainAllWeaponProficiency(RUIN_PROFICIENCY);
    state.progress.inventory.push('ruinSilver');
    showRunNotice('遗迹共鸣完成 · 熟练度 +20 · 遗迹银币 +1', '#8fffc4', 3);
    addDamageNumber(player.x, player.y - 0.9, '遗迹 +20熟练 · 银币+1', '#8fffc4');
    addEffect({
      kind: 'ring',
      x: inside.x,
      y: inside.y,
      r: 2.2,
      life: 0.5,
      maxLife: 0.5,
      color: '#8fffc4'
    });
  }

  function updateProficiencyTimer(dt) {
    state.proficiencyTimer += dt;
    while (state.proficiencyTimer >= 10) {
      state.proficiencyTimer -= 10;
      gainAllWeaponProficiency(1);
    }
  }

  function fillSlimeCandySpawnCap() {
    const player = state.player;
    if (!player || !player.hasSlimeCandy) return;
    const cap = getSpawnCap();
    let guard = cap + 1;
    while (state.enemies.length < cap && guard > 0) {
      guard -= 1;
      if (!spawnEnemy('slime')) break;
    }
    if (state.enemies.length >= cap) state.initialBurst = false;
  }

  function updateSpawner(dt) {
    const level = getLevelConfig();
    if (!state.bossSpawned && state.time >= level.boss.time) {
      state.bossSpawned = true;
      spawnEnemy(level.boss.id, undefined, undefined, true);
      if (window.GameAudio) GameAudio.setBossActive(true);
    }

    for (const elite of level.elites) {
      if (state.eliteSpawned[elite.id] || state.time < elite.time) continue;
      state.eliteSpawned[elite.id] = true;
      state.eliteSeen.push(elite.id);
      if (state.eliteRollTimer <= 0) state.eliteRollTimer = 60;
      spawnEnemy(elite.id, undefined, undefined, true);
    }

    if (state.eliteSeen.length > 0) {
      state.eliteRollTimer -= dt;
      if (state.eliteRollTimer <= 0) {
        state.eliteRollTimer += 60;
        if (gameRandom() < 0.5) spawnExtraElite();
      }
    }

    if (state.time >= 360) {
      state.packTimer -= dt * getLowEnemySpawnRateMultiplier();
      if (state.packTimer <= 0) {
        state.packTimer = 20;
        if (gameRandom() < 0.25) spawnEnemyPack();
      }
    }

    if (state.enemies.length >= getSpawnCap()) {
      state.spawnTimer = Math.max(state.spawnTimer, 0);
      return;
    }

    state.spawnTimer -= dt * getLowEnemySpawnRateMultiplier();
    if (state.spawnTimer > 0) return;

    if (state.initialBurst) {
      const guest = state.player && state.player.hasGuestInvite;
      spawnEnemy(guest ? randomGuestInviteEnemyType() : level.initialType);
      spawnEnemy(guest ? randomGuestInviteEnemyType() : level.initialType);
      state.initialBurst = false;
    } else {
      const types = unlockedEnemyTypes();
      const count = Math.min(3, 1 + Math.floor(state.time / 120));
      for (let i = 0; i < count; i += 1) {
        const type = types[Math.floor(gameRandom() * types.length)];
        spawnEnemy(type);
      }
    }

    const progress = clamp(state.time / LEVEL.bossTime, 0, 1);
    let intervalMultiplier = state.player && state.player.hasCalmNightLight ? 1.1 : 1;
    if (state.player && state.player.hasBanquetMask && getAliveEnemyCount() < 40) {
      intervalMultiplier *= 0.25;
    }
    state.spawnTimer = lerp(
      LEVEL.spawnIntervalStart,
      LEVEL.spawnIntervalEnd,
      progress
    ) * intervalMultiplier
      * (state.runSpawnIntervalMultiplier || 1)
      * getEventSpawnIntervalMultiplier();
  }

  function spawnEnemyPack() {
    const types = unlockedEnemyTypes();
    if (types.length === 0) return;
    const center = randomSpawnPoint();
    const type = types[Math.floor(gameRandom() * types.length)];
    const count = randomInt(4, 7);
    for (let i = 0; i < count; i += 1) {
      if (state.enemies.length >= getSpawnCap()) break;
      const angle = gameRandom() * Math.PI * 2;
      const distance = Math.sqrt(gameRandom()) * 3;
      const x = clamp(center.x + Math.cos(angle) * distance, 1, WORLD.w - 1);
      const y = clamp(center.y + Math.sin(angle) * distance, 1, WORLD.h - 1);
      spawnEnemy(type, x, y);
    }
  }

  function spawnExtraElite() {
    const cap = state.difficulty === 'extreme' ? 2 : 1;
    const eligible = state.eliteSeen.filter((type) => {
      const alive = state.enemies.filter((enemy) => enemy.type === type && !enemy.dead).length;
      return alive < cap;
    });
    if (eligible.length === 0) return;
    const type = eligible[Math.floor(gameRandom() * eligible.length)];
    spawnEnemy(type, undefined, undefined, true);
  }

  function updateEnemyPreliminaryState(enemy, dt, player) {
    if (enemy.type === 'witheredKnight') {
      if (enemy.reviving) {
        enemy.reviveTimer -= dt;
        if (enemy.reviveTimer <= 0) {
          enemy.reviving = false;
          enemy.revived = true;
          enemy.hp = enemy.maxHp * 0.5;
          enemy.damage = enemy.baseDamage * 1.5;
          enemy.noSelfDamage = true;
          onEnemyRevived(enemy);
          addEffect({
            kind: 'ring',
            x: enemy.x,
            y: enemy.y,
            r: 1.2,
            life: 0.35,
            maxLife: 0.35,
            color: '#cbb5ea'
          });
        }
        return true;
      }
      if (!enemy.revived && !enemy.noSelfDamage) {
        enemy.selfDamageTimer -= dt;
        if (enemy.selfDamageTimer <= 0) {
          enemy.selfDamageTimer += 0.5;
          enemy.hp -= 2;
          enemy.lastDamageSource = 'self';
          enemy.lastDamageType = 'true';
          enemy.lastDamageIsTrue = true;
          enemy.totalDamageTaken = (enemy.totalDamageTaken || 0) + 2;
          enemy.everDamaged = true;
          addDamageNumber(enemy.x, enemy.y - 0.5, '2', '#d8c4f5');
          if (enemy.hp <= 0) {
            enemy.hp = 0;
            enemy.diedFromSelfDamage = true;
            enemy.reviving = true;
            enemy.reviveTimer = 2;
            return true;
          }
        }
      }
    }

    if (enemy.type === 'fungus' && enemy.fungusDowned) {
      enemy.fungusDownTimer -= dt;
      if (enemy.fungusDownTimer <= 0) {
        finalizeFungusDeath(enemy);
      }
      return true;
    }

    if (enemy.type === 'witheredVine') {
      enemy.underground = Math.hypot(enemy.x - player.x, enemy.y - player.y) > 4;
      if (enemy.vineSlowActive) {
        enemy.vineSelfTimer -= dt;
        if (enemy.vineSelfTimer <= 0) {
          enemy.vineSelfTimer += 0.5;
          enemy.hp -= 1;
          enemy.lastDamageSource = 'self';
          enemy.lastDamageType = 'true';
          enemy.lastDamageIsTrue = true;
          enemy.totalDamageTaken = (enemy.totalDamageTaken || 0) + 1;
          enemy.everDamaged = true;
          addDamageNumber(enemy.x, enemy.y - 0.5, '1', '#c8b58c');
          if (enemy.hp <= 0) {
            enemy.hp = 0;
            silentKillEnemy(enemy);
            return true;
          }
        }
      } else {
        enemy.vineSelfTimer = 0.5;
      }
    }

    if (enemy.type === 'gatekeeper') {
      enemy.gatekeeperPulseCd = Math.max(0, enemy.gatekeeperPulseCd - dt);
    }

    return false;
  }

  function fireActivationFactorArrow(enemy, target) {
    if (!enemy || !target) return;
    const angle = Math.atan2(target.y - enemy.y, target.x - enemy.x);
    state.enemyProjectiles.push({
      kind: 'geneArrow',
      attacker: enemy,
      x: enemy.x,
      y: enemy.y,
      vx: Math.cos(angle) * 4,
      vy: Math.sin(angle) * 4,
      life: 5,
      r: 0.1,
      damage: enemy.projectileDamage || enemy.damage,
      healAmount: enemy.healAmount || 0,
      sourceId: enemy.id,
      hitIds: new Set(),
      targetType: target.type,
      targetId: target.type === 'player' ? null : (target.ref ? target.ref.id : null),
      dead: false
    });
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: 0.75,
      life: 0.3,
      maxLife: 0.3,
      color: '#d4a0ff'
    });
    addDamageNumber(enemy.x, enemy.y - 0.65, '精神箭', '#d4a0ff');
  }

  function updateEnemySpecialMovement(enemy, dt, player, target, distance) {
    if (enemy.type === 'activationFactor') {
      if (enemy.factorStopTimer > 0) {
        enemy.factorStopTimer -= dt;
        if (enemy.factorStopTimer <= 0) {
          const fireTarget = selectEnemyTarget(enemy);
          fireActivationFactorArrow(enemy, fireTarget);
          enemy.factorShotTimer = 1.2;
        }
        return true;
      }
      enemy.factorShotTimer -= dt;
      if (enemy.factorShotTimer <= 0) {
        enemy.factorStopTimer = 0.6;
        return true;
      }
      return false;
    }

    if (enemy.type === 'dinnerHost') {
      return true;
    }

    if (enemy.type === 'jumpingFish') {
      if (enemy.stunTimer > 0) return false;
      if (enemy.jumpDashTimer > 0) {
        enemy.jumpDashTimer -= dt;
        enemy.jumpElapsed += dt;
        enemy.jumpTimer = Math.max(0, enemy.jumpTimer - dt);
        const dashSpeed = enemy.jumpDashDistance / enemy.jumpDashDuration;
        enemy.x = clamp(enemy.x + enemy.jumpDirX * dashSpeed * dt, enemy.r, WORLD.w - enemy.r);
        enemy.y = clamp(enemy.y + enemy.jumpDirY * dashSpeed * dt, enemy.r, WORLD.h - enemy.r);

        forEachPlayerSideUnitInRadius(enemy.x, enemy.y, enemy.r, (kind, ref) => {
          const key = kind === 'player' ? 'player' : `${kind}:${ref.id}`;
          if (enemy.jumpHit.has(key)) return;
          enemy.jumpHit.add(key);
          damagePlayerSideUnit(kind, ref, enemy.damage, 'contact');
        });

        if (enemy.jumpDashTimer <= 0) enemy.jumpDashTimer = 0;
        return true;
      }

      enemy.jumpTimer -= dt;
      if (enemy.jumpTimer <= 0) {
        enemy.jumpTimer = enemy.jumpDashInterval;
        enemy.jumpDashTimer = enemy.jumpDashDuration;
        enemy.jumpElapsed = 0;
        enemy.fishSide = -(enemy.fishSide || 1);
        enemy.jumpHit.clear();
        const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
        enemy.jumpDirX = Math.cos(angle);
        enemy.jumpDirY = Math.sin(angle);
      }
      return true;
    }

    if (enemy.type === 'layerCake') {
      const ratio = clamp(enemy.hp / enemy.maxHp, 0, 1);
      enemy.r = enemy.baseR * (0.25 + 0.75 * ratio);
      enemy.speedMultiplier = 1 + 3 * (1 - ratio);
      return false;
    }

    if (enemy.type === 'witheredRose') {
      const playerDistance = Math.hypot(player.x - enemy.x, player.y - enemy.y);
      if (!enemy.roseCharging && playerDistance <= 4.5) {
        enemy.roseCharging = true;
        enemy.roseChargeTimer = 3;
        addDamageNumber(enemy.x, enemy.y - 0.7, '蓄力', '#ff9fae');
        return true;
      }
      if (enemy.roseCharging) {
        enemy.roseChargeTimer -= dt;
        if (enemy.roseChargeTimer <= 0) {
          // 献祭伤害无视距离：即使玩家在蓄力期间跑远也会结算。
          damagePlayer(enemy.damage, 'true', true, false, enemy);
          enemy.lastDamageSource = 'self';
          enemy.lastDamageType = 'true';
          enemy.lastDamageIsTrue = true;
          enemy.everDamaged = true;
          silentKillEnemy(enemy);
        }
        return true;
      }
      return false;
    }

    if (enemy.type === 'fawnBeast') {
      if (state.difficulty === 'extreme') {
        enemy.fawnShotTimer -= dt;
        if (enemy.fawnShotTimer <= 0) {
          enemy.fawnShotTimer = 3;
          const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
          state.enemyProjectiles.push({
            kind: 'fawnBolt',
            attacker: enemy,
            x: enemy.x,
            y: enemy.y,
            vx: Math.cos(angle) * 1,
            vy: Math.sin(angle) * 1,
            life: 10,
            r: 0.1,
            damage: 3,
            trueDamage: true,
            targetType: 'player',
            targetId: null,
            dead: false
          });
        }
      }
      if (distance > 6.5) {
        enemy.orbitAngle = Math.atan2(enemy.y - player.y, enemy.x - player.x);
        return false;
      }
      const orbitDir = enemy.confusedTimer > 0 ? -enemy.orbitDir : enemy.orbitDir;
      enemy.orbitAngle += orbitDir * (enemy.speed / enemy.orbitRadius) * dt;
      enemy.x = clamp(player.x + Math.cos(enemy.orbitAngle) * enemy.orbitRadius, enemy.r, WORLD.w - enemy.r);
      enemy.y = clamp(player.y + Math.sin(enemy.orbitAngle) * enemy.orbitRadius, enemy.r, WORLD.h - enemy.r);
      return true;
    }

    if (enemy.type === 'deathCoffin') {
      enemy.coffinRingTimer -= dt;
      enemy.coffinTeleportCd = Math.max(0, enemy.coffinTeleportCd - dt);
      if (enemy.coffinRingTimer <= 0) {
        enemy.coffinRingTimer = 5;
        for (let i = 0; i < 16; i += 1) {
          const angle = (i / 16) * Math.PI * 2;
          state.enemyProjectiles.push({
            kind: 'coffinRing',
            attacker: enemy,
            x: enemy.x,
            y: enemy.y,
            vx: Math.cos(angle) * 2,
            vy: Math.sin(angle) * 2,
            life: 5,
            r: 0.1,
            damage: enemy.projectileDamage,
            targetType: 'player',
            targetId: null,
            dead: false
          });
        }
        addEffect({
          kind: 'ring',
          x: enemy.x,
          y: enemy.y,
          r: 0.9,
          life: 0.25,
          maxLife: 0.25,
          color: '#b79bd6'
        });
      }
      if (distance > 8 && enemy.coffinTeleportCd <= 0) {
        enemy.coffinTeleportCd = 0.5;
        enemy.x = clamp(player.x, enemy.r, WORLD.w - enemy.r);
        enemy.y = clamp(player.y, enemy.r, WORLD.h - enemy.r);
        damagePlayer(enemy.teleportDamage, 'magic', false, false, enemy);
        addEffect({
          kind: 'ring',
          x: enemy.x,
          y: enemy.y,
          r: 1.4,
          life: 0.3,
          maxLife: 0.3,
          color: '#8f6bad'
        });
      }
      return true;
    }

    if (enemy.type === 'gatekeeper') {
      if (enemy.gatekeeperCastTimer > 0) {
        enemy.gatekeeperCastTimer -= dt;
        enemy.speedMultiplier = 1;
        if (enemy.gatekeeperCastTimer <= 0) {
          enemy.gatekeeperSpeedTimer = 3;
          addEffect({
            kind: 'ring',
            x: enemy.x,
            y: enemy.y,
            r: 1.4,
            life: 0.3,
            maxLife: 0.3,
            color: '#ffd39a'
          });
        }
        return true;
      }
      if (enemy.gatekeeperSpeedTimer > 0) {
        enemy.gatekeeperSpeedTimer -= dt;
        enemy.speedMultiplier = 1.6;
        if (enemy.gatekeeperSpeedTimer <= 0) enemy.speedMultiplier = 1;
      } else {
        enemy.speedMultiplier = 1;
      }
      enemy.gatekeeperSkillTimer -= dt;
      if (enemy.gatekeeperSkillTimer <= 0) {
        enemy.gatekeeperSkillTimer = 5;
        enemy.gatekeeperCastTimer = 1.2;
        enemy.speedMultiplier = 1;
        addDamageNumber(enemy.x, enemy.y - 0.8, '吟唱', '#ffcf72');
        return true;
      }
    }

    if (enemy.type === 'perfectOrb') {
      enemy.orbSpeed = Math.min(enemy.orbMaxSpeed, enemy.orbSpeed + dt);
      enemy.damage = enemy.baseDamage + enemy.orbSpeed;

      const desiredAngle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      const angleDiff = normalizeAngle(desiredAngle - enemy.orbAngle);
      const maxTurn = (Math.PI / 5) * dt;
      enemy.orbAngle = normalizeAngle(enemy.orbAngle + clamp(angleDiff, -maxTurn, maxTurn));

      enemy.x += Math.cos(enemy.orbAngle) * enemy.orbSpeed * dt;
      enemy.y += Math.sin(enemy.orbAngle) * enemy.orbSpeed * dt;
      enemy.x = clamp(enemy.x, enemy.r, WORLD.w - enemy.r);
      enemy.y = clamp(enemy.y, enemy.r, WORLD.h - enemy.r);
      return true;
    }

    if (enemy.type === 'lostTreasure') {
      if (enemy.treasureDashTimer > 0) {
        enemy.treasureDashTimer -= dt;
        const step = 10 * dt;
        enemy.x = clamp(enemy.x + enemy.treasureDashVx * step, enemy.r, WORLD.w - enemy.r);
        enemy.y = clamp(enemy.y + enemy.treasureDashVy * step, enemy.r, WORLD.h - enemy.r);

        const playerHitDistance = enemy.r + player.r;
        if (
          !enemy.treasureDashHit.has('player') &&
          dist2(enemy.x, enemy.y, player.x, player.y) <= playerHitDistance * playerHitDistance
        ) {
          enemy.treasureDashHit.add('player');
          damagePlayer(enemy.damage, 'contact', false, false, enemy);
        }

        const guard = state.undeadGuard;
        if (guard && !guard.dead && !enemy.treasureDashHit.has(`guard:${guard.id}`)) {
          if (dist2(enemy.x, enemy.y, guard.x, guard.y) <= (enemy.r + guard.r) ** 2) {
            enemy.treasureDashHit.add(`guard:${guard.id}`);
            damageUndeadGuard(guard, enemy.damage, false);
          }
        }

        for (const clone of state.clones) {
          if (clone.dead || enemy.treasureDashHit.has(`clone:${clone.id}`)) continue;
          if (dist2(enemy.x, enemy.y, clone.x, clone.y) > (enemy.r + clone.r) ** 2) continue;
          enemy.treasureDashHit.add(`clone:${clone.id}`);
          damageClone(clone, enemy.damage);
        }

        for (const launcher of state.launchers) {
          if (launcher.dead || enemy.treasureDashHit.has(`launcher:${launcher.id}`)) continue;
          if (dist2(enemy.x, enemy.y, launcher.x, launcher.y) > (enemy.r + launcher.r) ** 2) continue;
          enemy.treasureDashHit.add(`launcher:${launcher.id}`);
          damageLauncher(launcher, enemy.damage);
        }

        for (const bomb of state.bombs) {
          if (bomb.dead || enemy.treasureDashHit.has(`bomb:${bomb.id}`)) continue;
          if (dist2(enemy.x, enemy.y, bomb.x, bomb.y) > (enemy.r + bomb.r) ** 2) continue;
          enemy.treasureDashHit.add(`bomb:${bomb.id}`);
          damageBomb(bomb, enemy.damage);
        }

        for (const rod of state.rods) {
          if (rod.dead || enemy.treasureDashHit.has(`rod:${rod.id}`)) continue;
          if (dist2(enemy.x, enemy.y, rod.x, rod.y) > (enemy.r + rod.r) ** 2) continue;
          enemy.treasureDashHit.add(`rod:${rod.id}`);
          damageRod(rod, enemy.damage);
        }

        if (enemy.treasureDashTimer <= 0) {
          enemy.treasureDashTimer = 0;
          enemy.treasureDashHit.clear();
        }
        return true;
      }

      enemy.treasureTeleportTimer -= dt;
      if (enemy.treasureTeleportTimer <= 0 && distance > 0.001) {
        enemy.treasureTeleportTimer = 2;
        enemy.treasureDashTimer = 0.4;
        const direction = enemy.confusedTimer > 0 ? -1 : 1;
        enemy.treasureDashVx = ((player.x - enemy.x) / distance) * direction;
        enemy.treasureDashVy = ((player.y - enemy.y) / distance) * direction;
        enemy.treasureDashHit.clear();
        addEffect({
          kind: 'ring',
          x: enemy.x,
          y: enemy.y,
          r: 0.8,
          life: 0.25,
          maxLife: 0.25,
          color: '#ffdf7a'
        });
      }
      return true;
    }

    if (enemy.type === 'earthCrossbow') {
      if (distance <= 6 && enemy.crossbowAdvancing) {
        enemy.crossbowAdvancing = false;
        enemy.crossbowShotTimer = 1;
      } else if (distance >= 8 && !enemy.crossbowAdvancing) {
        enemy.crossbowAdvancing = true;
      }
      enemy.color = enemy.crossbowAdvancing ? '#b7a477' : '#7d7058';

      if (enemy.crossbowAdvancing && distance > 6) {
        const direction = enemy.confusedTimer > 0 ? -1 : 1;
        enemy.x += ((player.x - enemy.x) / distance) * enemy.speed * dt * direction;
        enemy.y += ((player.y - enemy.y) / distance) * enemy.speed * dt * direction;
        enemy.x = clamp(enemy.x, enemy.r, WORLD.w - enemy.r);
        enemy.y = clamp(enemy.y, enemy.r, WORLD.h - enemy.r);
      }

      if (!enemy.crossbowAdvancing) {
        enemy.crossbowShotTimer -= dt;
        if (enemy.crossbowShotTimer <= 0) {
          enemy.crossbowShotTimer = 1;
          const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
          state.enemyProjectiles.push({
            kind: 'crossbowArrow',
            attacker: enemy,
            x: enemy.x,
            y: enemy.y,
            vx: Math.cos(angle) * 2,
            vy: Math.sin(angle) * 2,
            life: 5,
            r: 0.1,
            damage: enemy.projectileDamage,
            targetType: 'player',
            targetId: null,
            dead: false
          });
        }
      }
      return true;
    }

    if (enemy.type === 'geneBoss') {
      enemy.geneImmunityTimer = Math.max(0, enemy.geneImmunityTimer - dt);
      enemy.geneCycleTimer -= dt;
      if (enemy.geneCycleTimer <= 0) {
        enemy.geneCycleTimer = 6;
        enemy.geneWindowActive = true;
        enemy.geneWindowTimer = 6;
        enemy.geneImmunityTimer = 0;
        enemy.geneImmuneType = null;
      }
      if (enemy.geneWindowActive) {
        enemy.geneWindowTimer -= dt;
        if (enemy.geneWindowTimer <= 0) enemy.geneWindowActive = false;
      }

      if (enemy.geneZone) {
        enemy.geneZone.timer -= dt;
        if (enemy.geneZone.timer <= 0) {
          enemy.geneZone = null;
        } else if (dist2(player.x, player.y, enemy.geneZone.x, enemy.geneZone.y) > 1.6 * 1.6) {
          damagePlayer(enemy.zoneDamage, 'true', true, false, enemy);
          enemy.geneZone = null;
        }
      }

      enemy.geneSkillTimer -= dt;
      if (enemy.geneSkillTimer <= 0) {
        enemy.geneSkillTimer = 6;
        useGeneBossSkill(enemy);
      }
      return false;
    }

    return false;
  }

  function useGeneBossSkill(boss) {
    const player = state.player;
    if (!player) return;
    const skill = boss.geneSkillIndex % 3;
    boss.geneSkillIndex += 1;

    if (skill === 0) {
      boss.geneZone = { x: player.x, y: player.y, timer: 3 };
      addDamageNumber(player.x, player.y - 1, '领域', '#b9a6ff');
    } else if (skill === 1) {
      const baseAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
      for (let i = -1; i <= 1; i += 1) {
        const angle = baseAngle + i * (15 * Math.PI / 180);
        state.enemyProjectiles.push({
          kind: 'geneArrow',
          attacker: boss,
          x: boss.x,
          y: boss.y,
          vx: Math.cos(angle) * 4,
          vy: Math.sin(angle) * 4,
          life: 5,
          r: 0.1,
          damage: boss.projectileDamage,
          healAmount: boss.healAmount,
          sourceId: boss.id,
          hitIds: new Set(),
          targetType: 'player',
          targetId: null,
          dead: false
        });
      }
      addEffect({
        kind: 'ring',
        x: boss.x,
        y: boss.y,
        r: 1.2,
        life: 0.35,
        maxLife: 0.35,
        color: '#d4c4ff'
      });
      addDamageNumber(boss.x, boss.y - 1, '精神箭', '#b9a6ff');
    } else {
      applyPlayerConfusion(3);
      addDamageNumber(player.x, player.y - 1, '混乱', '#b9a6ff');
    }
  }

  function updateWormSegment(segment, dt) {
    const head = state.enemies.find((enemy) => enemy.id === segment.wormHeadId && !enemy.dead);
    if (!head) {
      segment.dead = true;
      return;
    }
    segment.hp = head.hp;
    segment.maxHp = head.maxHp;
    segment.slowFactor = head.slowFactor;
    segment.slowTimer = head.slowTimer;
    segment.slowSources = head.slowSources ? { ...head.slowSources } : {};

    let previous = head;
    if (segment.wormSegmentIndex > 1) {
      previous = state.enemies.find((enemy) => (
        enemy.wormHeadId === head.id && enemy.wormSegmentIndex === segment.wormSegmentIndex - 1 && !enemy.dead
      )) || head;
    }

    const dx = previous.x - segment.x;
    const dy = previous.y - segment.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 0.001) return;
    const desired = segment.wormSpacing;
    if (distance > desired) {
      segment.x = clamp(previous.x - (dx / distance) * desired, segment.r, WORLD.w - segment.r);
      segment.y = clamp(previous.y - (dy / distance) * desired, segment.r, WORLD.h - segment.r);
    }
  }

  function updateDinnerHostTeleport(enemy, dt, player) {
    if (enemy.teleportPhase === 'out') {
      enemy.teleportTimer -= dt;
      enemy.visualScale = clamp(enemy.teleportTimer / 0.18, 0.08, 1);
      if (enemy.teleportTimer > 0) return true;
      addEffect({
        kind: 'crossStar',
        x: enemy.x,
        y: enemy.y,
        r: 1.1,
        life: 0.22,
        maxLife: 0.22,
        color: '#ffd9a8'
      });
      const point = randomRingPoint(player.x, player.y, 5, 5);
      enemy.x = point.x;
      enemy.y = point.y;
      addEffect({
        kind: 'ring',
        x: enemy.x,
        y: enemy.y,
        r: 1.1,
        life: 0.35,
        maxLife: 0.35,
        color: '#ffb36b'
      });
      addDamageNumber(enemy.x, enemy.y - 1, '瞬移', '#ffb36b');
      enemy.teleportPhase = 'in';
      enemy.teleportTimer = 0.22;
      enemy.visualScale = 0.08;
      return true;
    }

    if (enemy.teleportPhase === 'in') {
      enemy.teleportTimer -= dt;
      enemy.visualScale = clamp(1 - enemy.teleportTimer / 0.22, 0.08, 1);
      if (enemy.teleportTimer <= 0) {
        enemy.teleportPhase = null;
        enemy.teleportTimer = 0;
        enemy.visualScale = 1;
      }
      return true;
    }

    if (Math.hypot(player.x - enemy.x, player.y - enemy.y) < 8) return false;
    enemy.teleportPhase = 'out';
    enemy.teleportTimer = 0.18;
    enemy.visualScale = 1;
    return true;
  }

  function updateEnemies(dt) {
    const player = state.player;
    if (!player) return;

    for (const enemy of state.enemies) {
      if (enemy.dead || state.mode !== 'playing') continue;
      if (enemy.isRift) continue;

      if (enemy.baseballLaunch) {
        updateBaseballLaunch(enemy, dt);
        continue;
      }

      if (enemy.wormHeadId) {
        updateWormSegment(enemy, dt);
        continue;
      }

      if (enemy.leaving) {
        updateEnemyLeave(enemy, dt);
        continue;
      }

      if (enemy.type === 'activationFactor') {
        enemy.age += dt;
        if (enemy.age >= 30) {
          startEnemyLeave(enemy);
          continue;
        }
      }

      enemy.contactCd = Math.max(0, enemy.contactCd - dt);
      enemy.confusedTimer = Math.max(0, (enemy.confusedTimer || 0) - dt);
      enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);

      updateEnemySlowSources(enemy, dt);

      if (enemy.acidVulnerableTimer > 0) {
        enemy.acidVulnerableTimer = Math.max(0, enemy.acidVulnerableTimer - dt);
      }

      if (enemy.poison) {
        enemy.poison.timer -= dt;
        if (enemy.poison.timer <= 0) {
          enemy.poison.timer += 0.7;
          enemy.poison.ticks -= 1;
          damageEnemy(enemy, enemy.poison.tickDamage * enemy.poison.stacks, 'poison', false, enemy.poison.sourceId, { dot: true });
          if (enemy.poison.ticks <= 0) enemy.poison = null;
        }
      }

      if (enemy.spiderWebPoison && !enemy.dead) {
        enemy.spiderWebPoison.timer -= dt;
        if (enemy.spiderWebPoison.timer <= 0) {
          enemy.spiderWebPoison.timer += 0.5;
          damageEnemy(
            enemy,
            enemy.spiderWebPoison.damage,
            'poison',
            false,
            enemy.spiderWebPoison.sourceId || 'spiderTowerBox',
            { dot: true }
          );
        }
      }

      if (enemy.burn) {
        enemy.burn.timer -= dt;
        if (enemy.burn.timer <= 0) {
          enemy.burn.timer += 1;
          enemy.burn.ticks -= 1;
          damageEnemy(enemy, enemy.burn.tickDamage, 'energy', false, enemy.burn.sourceId, { dot: true });
          if (enemy.burn.ticks <= 0) enemy.burn = null;
        }
      }

      if (enemy.sporeBlight) {
        enemy.sporeDotTimer -= dt;
        if (enemy.sporeDotTimer <= 0) {
          enemy.sporeDotTimer += 1;
          damageEnemy(enemy, 2, 'poison', false, 'poisonSacBook', { dot: true });
        }
      }

      if (enemy.frostbite) {
        const frostbite = enemy.frostbite;
        frostbite.duration -= dt;
        frostbite.timer -= dt;
        if (frostbite.timer <= 0 && frostbite.duration > 0) {
          frostbite.timer += 2;
          damageEnemy(enemy, 3, 'ice', false, 'frostSuppression', {
            dot: true,
            frostbiteTick: true
          });
        }
        if (frostbite.duration <= 0) enemy.frostbite = null;
      }

      if (enemy.fragileTimer > 0) {
        enemy.fragileTimer = Math.max(0, enemy.fragileTimer - dt);
      }

      if (enemy.waterVulnerableTimer > 0) {
        enemy.waterVulnerableTimer = Math.max(0, enemy.waterVulnerableTimer - dt);
      }
      if (enemy.launcherVulnerableTimer > 0) {
        enemy.launcherVulnerableTimer = Math.max(0, enemy.launcherVulnerableTimer - dt);
      }

      if (enemy.curse) {
        enemy.curse.sigilTimer = Math.max(0, (enemy.curse.sigilTimer || 0) - dt);
        enemy.curse.hitTimer = Math.max(0, (enemy.curse.hitTimer || 0) - dt);
        enemy.curse.timer -= dt;
        if (enemy.curse.timer <= 0) {
          enemy.curse.timer += 1;
          enemy.curse.hitTimer = 0.35;
          const speedDamage = enemy.speed * enemy.slowFactor * (enemy.energyLineSlow ? 0.75 : 1) * 10 + enemy.curse.bonus;
          damageEnemy(enemy, speedDamage, 'energy', true, 'evilEntangle', { dot: true });
        }
      }

      if (enemy.dead) continue;

      if (updateEnemyPreliminaryState(enemy, dt, player)) continue;

      if (enemy.regen > 0 && enemy.hp < enemy.maxHp) {
        enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.regen * dt);
      }

      // 位移优先于眩晕：彩色气球先击退，击退结束后再开始计算眩晕时间。
      if (enemy.bounce) {
        updateEnemyBounce(enemy, dt);
        continue;
      }

      if (enemy.stunTimer > 0) {
        enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
        continue;
      }

      if (enemy.type === 'dinnerHost' && updateDinnerHostTeleport(enemy, dt, player)) continue;

      const target = selectEnemyTarget(enemy);
      enemy.target = target;
      const dx = target.x - enemy.x;
      const dy = target.y - enemy.y;
      const distance = Math.hypot(dx, dy);

      if (enemy.thrower && !enemy.thrown) {
        const throwTarget = enemy.type === 'earthGuardian' || enemy.type === 'absurdPlate'
          ? { type: 'player', x: player.x, y: player.y, r: player.r, ref: player }
          : target;
        const throwDistance = Math.hypot(throwTarget.x - enemy.x, throwTarget.y - enemy.y);
        if (throwDistance <= enemy.throwRange) {
          if (enemy.type === 'absurdPlate') {
            const form = enemy.plateForm === 'spoon' ? 'spoon' : 'fork';
            enemy.thrower = form;
            enemy.throwSpeed = form === 'fork' ? 3.6 : 2.4;
            enemy.throwLife = form === 'fork' ? 2 : 6;
          }
          spawnEnemyProjectile(enemy, throwTarget);
          enemy.thrown = true;
          enemy.hasThrownProjectile = true;
          if (enemy.type === 'absurdPlate') {
            enemy.plateThrown = true;
            enemy.plateForm = 'empty';
          }
        }
      }

      if (enemy.shooter) {
        enemy.shooter.timer -= dt;
        if (enemy.shooter.timer <= 0) {
          fireShooterProjectiles(enemy, target);
          enemy.shooter.timer = enemy.shooter.interval;
        }
      }

      if (enemy.type === 'dramaPot') {
        enemy.healAllyTimer -= dt;
        if (enemy.healAllyTimer <= 0) {
          enemy.healAllyTimer = enemy.healAllyInterval || 2.5;
          const candidates = state.enemies.filter((ally) => (
            !ally.dead &&
            ally !== enemy &&
            ally.hp < ally.maxHp - 0.001 &&
            dist2(enemy.x, enemy.y, ally.x, ally.y) <= (enemy.healAllyRange || 3) ** 2
          ));
          if (candidates.length > 0) {
            const ally = candidates[Math.floor(gameRandom() * candidates.length)];
            ally.hp = Math.min(ally.maxHp, ally.hp + enemy.healAlly);
            if (ally.type === 'dramaPot') ally.healedByOtherDramaPot = true;
            addDamageNumber(ally.x, ally.y - 0.5, `+${formatNumber(enemy.healAlly)}`, '#8ff0a4');
            addEffect({
              kind: 'chicken',
              x: ally.x,
              y: ally.y - 0.2,
              life: 0.7,
              maxLife: 0.7
            });
          }
        }
      }

      if (enemy.type === 'candleDinner') {
        enemy.summonTimer -= dt;
        if (enemy.summonTimer <= 0) {
          const summonType = enemy.summonTypes[Math.floor(gameRandom() * enemy.summonTypes.length)];
          const point = randomRingPoint(enemy.x, enemy.y, 0.4, enemy.summonRange);
          const minion = spawnEnemy(summonType, point.x, point.y);
          if (minion) {
            minion.noKillExp = true;
            minion.noLoot = true;
          }
          addEffect({
            kind: 'ring',
            x: point.x,
            y: point.y,
            r: 0.8,
            life: 0.35,
            maxLife: 0.35,
            color: '#f1c96d'
          });
          enemy.summonTimer = 5;
          enemy.summonReductions = 0;
        }
      }

      if (enemy.isBoss) {
        enemy.bossSkillTimer -= dt;
        if (enemy.bossSkillTimer <= 0) {
          if (enemy.type === 'dinnerHost') useDinnerHostSkill(enemy);
          else if (enemy.type === 'spellcaster') useBossSkill(enemy);
          enemy.bossSkillTimer = enemy.bossSkillInterval || 5;
        }
      }

      const customMovement = updateEnemySpecialMovement(enemy, dt, player, target, distance);

      if (!customMovement && distance > 0.001) {
        let moveDirection = 1;
        if (enemy.keepDistance > 0) {
          if (distance < enemy.keepDistance) moveDirection = -1;
          else if (distance <= enemy.keepDistance + 2) moveDirection = 0;
        }
        if (enemy.confusedTimer > 0) moveDirection *= -1;

        if (moveDirection !== 0) {
          const step = enemy.speed * enemy.speedMultiplier * enemy.slowFactor
            * (enemy.energyLineSlow ? 0.75 : 1)
            * (enemy.spiderWebSlow ? 0.6 : 1)
            * (enemy.spiderTowerSlow ? 0.75 : 1)
            * getEventEnemySpeedMultiplier()
            * dt * moveDirection;
          enemy.x += (dx / distance) * step;
          enemy.y += (dy / distance) * step;
          enemy.x = clamp(enemy.x, enemy.r, WORLD.w - enemy.r);
          enemy.y = clamp(enemy.y, enemy.r, WORLD.h - enemy.r);
        }
      }

      const contactDistance = target.r
        + (target.type === 'player' && enemy.contactRadius > 0 ? enemy.contactRadius : enemy.r);
      if (distance <= contactDistance && enemy.contactCd <= 0) {
        let applied = false;
        if (target.type === 'player' && player.hasAcidArmor) {
          applyEnemySlow(enemy, 0.8, 5, 'acidArmor');
          enemy.acidVulnerableTimer = Math.max(enemy.acidVulnerableTimer || 0, 5);
        }
        if (target.type === 'bomb') {
          damageBomb(target.ref, enemy.damage);
          applied = true;
        } else if (target.type === 'clone') {
          damageClone(target.ref, enemy.damage);
          applied = true;
        } else if (target.type === 'launcher') {
          damageLauncher(target.ref, enemy.damage);
          applied = true;
        } else if (target.type === 'rod') {
          damageRod(target.ref, enemy.damage);
          applied = true;
        } else if (target.type === 'stickyBall') {
          damageStickyBall(target.ref, enemy.damage);
          applied = true;
        } else {
          let contactDamage = enemy.damage;
          if (enemy.curse && enemy.curse.level >= 3) {
            contactDamage = Math.max(0, contactDamage - 1);
          }
          applied = damagePlayer(contactDamage, 'contact', false, false, enemy);
          if (applied && enemy.contactPoison) {
            applyPlayerPoison();
          }
          if (applied && enemy.type === 'gluttonWorm' && tryPlayerDebuff()) {
            const duration = playerDebuffDuration(2);
            state.player.blindTimer = Math.max(state.player.blindTimer, duration);
            state.player.slowTimer = Math.max(state.player.slowTimer, duration);
            state.player.slowFactor = Math.min(state.player.slowFactor, 0.8);
            onPlayerDebuff();
          }
        }
        if (applied && enemy.type === 'layerCake' && state.difficulty === 'extreme') {
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + 50);
          addDamageNumber(enemy.x, enemy.y - 0.8, '+50', '#9ff0b0');
        }
        enemy.contactCd = applied ? 1 : 0.1;
      }

      if (enemy.damage > 0 && state.chimeras.length > 0) {
        if (!enemy.chimeraContactTimes) enemy.chimeraContactTimes = new Map();
        for (const chimera of state.chimeras) {
          if (chimera.dead) continue;
          const lastContact = enemy.chimeraContactTimes.get(chimera.id);
          if (lastContact !== undefined && state.time - lastContact < 1) continue;
          const chimeraContactDistance = enemy.r + chimera.r;
          if (
            dist2(enemy.x, enemy.y, chimera.x, chimera.y) >
            chimeraContactDistance * chimeraContactDistance
          ) {
            continue;
          }
          enemy.chimeraContactTimes.set(chimera.id, state.time);
          damageChimera(chimera, enemy.damage);
          if (enemy.type === 'layerCake' && state.difficulty === 'extreme') {
            enemy.hp = Math.min(enemy.maxHp, enemy.hp + 50);
            addDamageNumber(enemy.x, enemy.y - 0.8, '+50', '#9ff0b0');
          }
        }
      }
    }
  }

  function updateEnemyAfterimages(dt) {
    if (state.enemyAfterimages.length > 0) {
      for (const image of state.enemyAfterimages) image.life -= dt;
      state.enemyAfterimages = state.enemyAfterimages.filter((image) => image.life > 0);
    }
    if (menuDemo) return;

    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.leaving || !ENEMY_AFTERIMAGE_TYPES.has(enemy.type)) continue;
      if (enemy.afterimageX === undefined) {
        enemy.afterimageX = enemy.x;
        enemy.afterimageY = enemy.y;
        enemy.afterimageTimer = 0;
        enemy.afterimageDistance = 0;
      }
      const dx = enemy.x - enemy.afterimageX;
      const dy = enemy.y - enemy.afterimageY;
      enemy.afterimageDistance += Math.hypot(dx, dy);
      enemy.afterimageX = enemy.x;
      enemy.afterimageY = enemy.y;
      enemy.afterimageTimer += dt;
      if (enemy.afterimageTimer < 0.1) continue;
      enemy.afterimageTimer -= 0.1;
      if (enemy.afterimageDistance < 0.03) continue;
      enemy.afterimageDistance = 0;
      if (state.enemyAfterimages.length > 240) state.enemyAfterimages.shift();
      state.enemyAfterimages.push({
        x: enemy.x,
        y: enemy.y,
        r: enemy.r,
        color: enemy.color,
        isBoss: Boolean(enemy.isBoss),
        life: 0.8,
        maxLife: 0.8
      });
    }
  }

  function startEnemyLeave(enemy) {
    if (!enemy || enemy.dead || enemy.leaving) return;
    enemy.leaving = true;
    enemy.noLoot = true;
    enemy.leaveTimer = enemy.leaveDuration;
    enemy.visualScale = 1;
    enemy.visualAlpha = 1;
    enemy.visualOffsetY = 0;
    addEffect({
      kind: 'mudSink',
      x: enemy.x,
      y: enemy.y + enemy.r * 0.25,
      r: enemy.r * 2.2,
      life: enemy.leaveDuration,
      maxLife: enemy.leaveDuration
    });
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: enemy.r * 1.6,
      life: 0.35,
      maxLife: 0.35,
      color: '#a9714a'
    });
  }

  function updateEnemyLeave(enemy, dt) {
    enemy.leaveTimer -= dt;
    const progress = clamp(1 - enemy.leaveTimer / enemy.leaveDuration, 0, 1);
    enemy.visualScale = Math.max(0.05, 1 - progress * 0.95);
    enemy.visualAlpha = clamp(1 - progress * 1.1, 0, 1);
    enemy.visualOffsetY = progress * enemy.r * 0.8;
    if (enemy.leaveTimer <= 0) {
      enemy.dead = true;
    }
  }

  function updateEnemyBounce(enemy, dt) {
    const bounce = enemy.bounce;
    bounce.elapsed += dt;
    const t = Math.min(1, bounce.elapsed / bounce.duration);
    enemy.x = lerp(bounce.sx, bounce.tx, t);
    enemy.y = lerp(bounce.sy, bounce.ty, t);

    if (t >= 1) {
      enemy.x = bounce.tx;
      enemy.y = bounce.ty;
      enemy.bounce = null;
      if (bounce.damage > 0) damageEnemy(enemy, bounce.damage, 'physical', false, bounce.sourceId || null);
      if (bounce.slow) applyEnemySlow(enemy, 0.75, Infinity, bounce.sourceId || 'springTrap');
    }
  }

  function spawnEnemyProjectile(enemy, target) {
    const angle = Math.atan2(target.y - enemy.y, target.x - enemy.x);
    state.enemyProjectiles.push({
      kind: enemy.thrower,
      attacker: enemy,
      x: enemy.x,
      y: enemy.y,
      vx: Math.cos(angle) * (enemy.throwSpeed || 4),
      vy: Math.sin(angle) * (enemy.throwSpeed || 4),
      life: enemy.throwLife || 3,
      r: 0.1,
      damage: enemy.damage,
      targetType: target.type,
      targetId: target.type === 'bomb' || target.type === 'clone' || target.type === 'launcher' || target.type === 'undead' || target.type === 'stickyBall'
        ? target.ref.id
        : null,
      dead: false
    });
  }

  function updateEnemyProjectiles(dt) {
    const player = state.player;
    if (!player) return;

    for (const projectile of state.enemyProjectiles) {
      if (projectile.dead) continue;

      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      projectile.life -= dt;

      if (
        projectile.life <= 0 ||
        projectile.x < 0 || projectile.x > WORLD.w ||
        projectile.y < 0 || projectile.y > WORLD.h
      ) {
        projectile.dead = true;
        continue;
      }

      const disc = state.porcelainDisc;
      if (disc && !disc.dead) {
        const discDistance = disc.r + projectile.r;
        if (dist2(projectile.x, projectile.y, disc.x, disc.y) <= discDistance * discDistance) {
          projectile.dead = true;
          addEffect({
            kind: 'ring',
            x: disc.x,
            y: disc.y,
            r: 0.6,
            life: 0.18,
            maxLife: 0.18,
            color: '#d9f3ff'
          });
          continue;
        }
      }

      if (projectile.damage > 0) {
        for (const chimera of state.chimeras) {
          if (chimera.dead) continue;
          const chimeraHitDistance = chimera.r + projectile.r;
          if (
            dist2(projectile.x, projectile.y, chimera.x, chimera.y) >
            chimeraHitDistance * chimeraHitDistance
          ) {
            continue;
          }
          damageChimera(chimera, projectile.damage);
          projectile.dead = true;
          break;
        }
      }
      if (projectile.dead) continue;

      let blockedByLauncher = false;
      if (projectile.targetType !== 'launcher') {
        for (const launcher of state.launchers) {
          if (launcher.dead) continue;
          const launcherDistance = launcher.r + projectile.r;
          if (dist2(projectile.x, projectile.y, launcher.x, launcher.y) <= launcherDistance * launcherDistance) {
            projectile.dead = true;
            damageLauncher(launcher, projectile.damage);
            blockedByLauncher = true;
            break;
          }
        }
      }
      if (blockedByLauncher) continue;

      let blockedByRod = false;
      if (projectile.targetType !== 'rod') {
        for (const rod of state.rods) {
          if (rod.dead) continue;
          const rodDistance = rod.r + projectile.r;
          if (dist2(projectile.x, projectile.y, rod.x, rod.y) <= rodDistance * rodDistance) {
            projectile.dead = true;
            damageRod(rod, projectile.damage);
            blockedByRod = true;
            break;
          }
        }
      }
      if (blockedByRod) continue;

      let blockedByStickyBall = false;
      if (projectile.damage > 0) {
        for (const ball of state.stickyBalls) {
          if (ball.dead) continue;
          const ballDistance = ball.r + projectile.r;
          if (dist2(projectile.x, projectile.y, ball.x, ball.y) <= ballDistance * ballDistance) {
            projectile.dead = true;
            damageStickyBall(ball, projectile.damage);
            blockedByStickyBall = true;
            break;
          }
        }
      }
      if (blockedByStickyBall) continue;

      if (projectile.kind === 'geneArrow') {
        for (const enemy of state.enemies) {
          if (enemy.dead || enemy.fungusDowned || enemy.reviving) continue;
          if (enemy.id === projectile.sourceId || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = enemy.r + projectile.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(enemy.id);
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + projectile.healAmount);
          addDamageNumber(enemy.x, enemy.y - 0.5, `+${formatNumber(projectile.healAmount)}`, '#b9a6ff');
        }
      }

      if (projectile.targetType === 'clone') {
        const clone = state.clones.find(
          (item) => item.id === projectile.targetId && !item.dead
        );
        if (!clone) continue;
        const hitDistance = clone.r + projectile.r;
        if (dist2(projectile.x, projectile.y, clone.x, clone.y) <= hitDistance * hitDistance) {
          projectile.dead = true;
          damageClone(clone, projectile.damage);
        }
        continue;
      }

      if (projectile.targetType === 'bomb') {
        const bomb = state.bombs.find(
          (item) => item.id === projectile.targetId && !item.dead
        );
        if (!bomb) continue;
        const hitDistance = bomb.r + projectile.r;
        if (dist2(projectile.x, projectile.y, bomb.x, bomb.y) <= hitDistance * hitDistance) {
          projectile.dead = true;
          damageBomb(bomb, projectile.damage);
        }
        continue;
      }

      if (projectile.targetType === 'launcher') {
        const launcher = state.launchers.find(
          (item) => item.id === projectile.targetId && !item.dead
        );
        if (!launcher) continue;
        const hitDistance = launcher.r + projectile.r;
        if (dist2(projectile.x, projectile.y, launcher.x, launcher.y) <= hitDistance * hitDistance) {
          projectile.dead = true;
          damageLauncher(launcher, projectile.damage);
        }
        continue;
      }

      if (projectile.targetType === 'rod') {
        const rod = state.rods.find(
          (item) => item.id === projectile.targetId && !item.dead
        );
        if (!rod) continue;
        const hitDistance = rod.r + projectile.r;
        if (dist2(projectile.x, projectile.y, rod.x, rod.y) <= hitDistance * hitDistance) {
          projectile.dead = true;
          damageRod(rod, projectile.damage);
        }
        continue;
      }

      if (projectile.targetType === 'stickyBall') {
        const ball = state.stickyBalls.find(
          (item) => item.id === projectile.targetId && !item.dead
        );
        if (!ball) continue;
        const hitDistance = ball.r + projectile.r;
        if (dist2(projectile.x, projectile.y, ball.x, ball.y) <= hitDistance * hitDistance) {
          projectile.dead = true;
          damageStickyBall(ball, projectile.damage);
        }
        continue;
      }

      const hitDistance = player.r + projectile.r;
      if (dist2(projectile.x, projectile.y, player.x, player.y) <= hitDistance * hitDistance) {
        projectile.dead = true;
        if (!damagePlayer(projectile.damage, 'projectile', Boolean(projectile.trueDamage), false, projectile.attacker || null)) continue;

        if (projectile.kind === 'ice') {
          applyPlayerSlow(0.75, 3);
        } else if (projectile.kind === 'poison') {
          applyPlayerPoison();
        }
      }
    }
  }

  function isEnemyTargetable(enemy) {
    return Boolean(enemy) && !enemy.dead && !enemy.leaving && !enemy.underground
      && !enemy.fungusDowned && !enemy.reviving;
  }

  function nearestEnemy(x, y, maxDistance) {
    let best = null;
    let bestDistance = maxDistance * maxDistance;

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = dist2(x, y, enemy.x, enemy.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = enemy;
      }
    }
    return best;
  }

  function farthestEnemy(x, y, maxDistance) {
    let best = null;
    let bestDistance = -1;
    const maxDistanceSq = maxDistance * maxDistance;

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = dist2(x, y, enemy.x, enemy.y);
      if (distance > maxDistanceSq || distance <= bestDistance) continue;
      bestDistance = distance;
      best = enemy;
    }
    return best;
  }

  function nearestEnemyExcluding(x, y, maxDistance, excludedId) {
    let best = null;
    let bestDistance = maxDistance * maxDistance;

    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy) || enemy.id === excludedId) continue;
      const distance = dist2(x, y, enemy.x, enemy.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = enemy;
      }
    }
    return best;
  }

  function nearestEnemyNotIn(x, y, excludedIds, maxDistance) {
    let best = null;
    let bestDistance = maxDistance * maxDistance;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy) || excludedIds.has(enemy.id)) continue;
      const distance = dist2(x, y, enemy.x, enemy.y);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = enemy;
      }
    }
    return best;
  }

  function explodeCopperCoin(projectile) {
    projectile.dead = true;
    if (window.GameAudio) GameAudio.explosion('oscillationSafe');
    const radius = 2;
    for (const enemy of state.enemies) {
      if (!isEnemyTargetable(enemy)) continue;
      const distance = Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y);
      if (distance > radius) continue;
      const damage = 28 - 14 * (distance / radius);
      damageEnemy(enemy, damage, 'physical', false, 'oscillationSafe', { explosion: true });
    }
    addEffect({
      kind: 'ring',
      x: projectile.x,
      y: projectile.y,
      r: radius,
      life: 0.3,
      maxLife: 0.3,
      color: '#ffd27a'
    });
  }

  function applyEnemyPoison(enemy, weapon, special = false) {
    if (!enemy || enemy.dead || enemy.immunePoison || enemy.immuneDot) return;
    const tickDamage = weapon.level >= 1 ? 6 : 4;
    const duration = weapon.level >= 1 ? 3 : 1.5;
    const stacks = weapon.strongMode
      ? Math.min(20, (enemy.poison ? enemy.poison.stacks : 0) + (special ? 3 : 1))
      : 1;
    enemy.poison = {
      ticks: Math.max(1, Math.floor(duration / 0.7)),
      timer: 0.7,
      tickDamage,
      stacks,
      sourceId: weapon.id
    };
    if (weapon.id === 'poisonBow' && !enemy.immuneSlow) {
      if (!enemy.slowSources) enemy.slowSources = {};
      enemy.slowSources.poisonBowPoison = {
        factor: 0.85,
        timer: enemy.poison.ticks * 0.7
      };
      recomputeEnemySlow(enemy);
    } else if (enemy.slowSources && enemy.slowSources.poisonBowPoison) {
      delete enemy.slowSources.poisonBowPoison;
      recomputeEnemySlow(enemy);
    }
  }

  function damageEnemy(enemy, amount, type, isTrue = false, sourceId = null, options = {}) {
    if (!enemy || enemy.dead || enemy.leaving) return;
    if (enemy.wormHeadId) {
      enemy.everDamaged = true;
      const head = state.enemies.find((item) => item.id === enemy.wormHeadId && !item.dead);
      if (head) damageEnemy(head, amount, type, isTrue, sourceId, options);
      return;
    }
    if (enemy.fungusDowned || enemy.reviving) return;
    if (enemy.underground && !options.dot) return;

    if (enemy.isRift) {
      const riftDamage = Math.max(0, Number(amount) || 0);
      enemy.hp -= riftDamage;
      enemy.hitFlash = 0.08;
      enemy.everDamaged = true;
      state.damageDealt += riftDamage;
      if (sourceId) {
        state.damageByWeapon[sourceId] = (state.damageByWeapon[sourceId] || 0) + riftDamage;
      }
      addDamageNumber(enemy.x, enemy.y - 0.5, formatNumber(riftDamage), isTrue ? '#e5f9ff' : '#f2f7ff', 0.6, { damage: riftDamage });
      if (enemy.hp <= 0) completeAbyssRift(enemy);
      return;
    }

    const player = state.player;
    const conversion = player ? player.damageConversion : null;
    const effectiveType = conversion && type === 'physical' ? conversion : type;
    let damage = amount;
    if (damage > 0 && player && player.darkSpearBuffTimer > 0) {
      damage *= 1.2;
    }
    if (damage > 0 && player && player.focusCrownMultiplier > 1) {
      damage *= player.focusCrownMultiplier;
    }

    if (effectiveType === 'poison' && enemy.immunePoison) {
      damage = 0;
    }
    if (effectiveType === 'ice' && enemy.immuneIce) {
      damage = 0;
    }
    if (effectiveType === 'physical' && enemy.immunePhysical) {
      damage = 0;
    }
    if (effectiveType === 'energy' && enemy.immuneEnergy) {
      damage = 0;
    }
    // “持续”是独立伤害类型：极难毒尸会拦截所有带 dot 词条的伤害实例，包括真实伤害。
    if (options.dot && enemy.immuneDot) {
      damage = 0;
    }
    if (options.explosion && enemy.immuneExplosion) {
      damage = 0;
    }
    if (options.spike && enemy.immuneSpike) {
      damage = 0;
    }
    // 幻造基因只记录/免疫基础属性，爆炸、尖刺、持续、真实属于附加词条。
    if (
      enemy.type === 'geneBoss' &&
      enemy.geneImmunityTimer > 0 &&
      isBaseDamageType(effectiveType) &&
      enemy.geneImmuneType === effectiveType
    ) {
      damage = 0;
    }

    if (damage > 0 && !isTrue && enemy.type === 'elementShifter') {
      if (enemy.shifterFirstHit) {
        damage *= 2;
        enemy.shifterFirstHit = false;
        enemy.shifterElement = effectiveType;
      } else if (enemy.shifterElement === effectiveType) {
        damage *= 0.1;
      }
    }

    if (damage > 0 && !isTrue && player && player.lowHpAmp > 1 && enemy.hp < 15) {
      damage *= player.lowHpAmp;
    }

    if (damage > 0 && !isTrue) {
      let vulnerabilityBonus = 0;
      let consumeShadowVulnerability = false;
      if (enemy.fragileTimer > 0) vulnerabilityBonus += 0.25;
      if (enemy.waterVulnerableTimer > 0) vulnerabilityBonus += 0.12;
      if (enemy.launcherVulnerableTimer > 0) vulnerabilityBonus += 0.12;
      if (enemy.durianVulnerable) vulnerabilityBonus += 0.2;
      if (enemy.acidVulnerableTimer > 0) vulnerabilityBonus += 0.2;
      if (enemy.vulnerable) {
        vulnerabilityBonus += 0.25;
        consumeShadowVulnerability = true;
      }
      if (vulnerabilityBonus > 0) damage *= 1 + vulnerabilityBonus;
      if (consumeShadowVulnerability) enemy.vulnerable = false;
    }

    if (damage > 0 && !isTrue && enemy.damageVulnerable > 1) {
      damage *= enemy.damageVulnerable;
    }

    const ignoreReduction = Boolean(player) && (
      (options.spike && player.hasIronCarapace) ||
      (effectiveType === 'ice' && player.hasElementPearl)
    );

    if (damage > 0 && !isTrue) {
      if (effectiveType === 'physical') damage *= enemy.physicalVulnerable || 1;
      if (effectiveType === 'poison') damage *= enemy.poisonVulnerable || 1;
      if (effectiveType === 'ice') damage *= enemy.iceVulnerable || 1;
      if (effectiveType === 'energy') damage *= enemy.energyVulnerable || 1;
      if (!ignoreReduction) {
        if (effectiveType === 'physical') damage *= 1 - (enemy.physicalReduction || 0);
        if (effectiveType === 'ice') damage *= 1 - (enemy.iceReduction || 0);
        if (effectiveType === 'energy') damage *= 1 - (enemy.energyReduction || 0);
        damage *= 1 - enemy.damageReduction;
        damage = Math.max(0, damage - enemy.flatReduction);
        damage = Math.min(damage, enemy.damageCap);
      }
    }

    if (damage > 0 && !isTrue && player && player.hasSpearSpirit) {
      damage += 1;
    }

    if (damage <= 0) {
      addDamageNumber(enemy.x, enemy.y - 0.5, '免疫', '#8ea3c4');
      return;
    }

    const isFalseAdvertisedWeapon = Boolean(
      player &&
      player.hasFalseAdvertising &&
      player.weapons[0] &&
      sourceId &&
      player.weapons[0].id === sourceId
    );
    const recordedDamage = isFalseAdvertisedWeapon ? damage * 2 : damage;
    const hpBefore = enemy.hp;
    enemy.hp -= damage;
    enemy.lastDamageSource = sourceId || enemy.lastDamageSource;
    enemy.lastDamageType = effectiveType;
    enemy.lastDamageIsTrue = Boolean(isTrue);
    enemy.lastDamageWasDot = Boolean(options.dot);
    enemy.lastHitWasFullHpLethal = hpBefore >= enemy.maxHp - 0.001 && damage >= hpBefore;
    enemy.lastHitWasAboveHalfHpLethal = hpBefore > enemy.maxHp * 0.5
      && damage >= hpBefore
      && !options.dot;
    enemy.totalDamageTaken = (enemy.totalDamageTaken || 0) + damage;
    enemy.everDamaged = true;
    state.damageDealt += recordedDamage;
    if (sourceId) {
      state.damageByWeapon[sourceId] = (state.damageByWeapon[sourceId] || 0) + recordedDamage;
    }
    if (window.GameAudio) GameAudio.weaponHit(sourceId, effectiveType, options);
    enemy.hitFlash = 0.08;

    if (
      player &&
      player.hasFrostSuppression &&
      enemy.hp > 0 &&
      !options.frostbiteTick &&
      !enemy.immuneIce &&
      !enemy.immuneDot
    ) {
      if (enemy.frostbite) {
        enemy.frostbite.duration = 3;
      } else {
        enemy.frostbite = { duration: 3, timer: 2 };
      }
    }

    if (enemy.type === 'waterElement' && effectiveType === 'ice') {
      applyEnemySlow(enemy, 0.2, 2, 'waterElementIce');
    }

    if (
      player &&
      player.hasMysticCell &&
      !enemy.isElite &&
      enemy.hp > 0 &&
      gameRandom() < 0.05
    ) {
      enemy.confusedTimer = 0.5;
    }

    if (
      enemy.type === 'geneBoss' &&
      enemy.geneWindowActive &&
      isBaseDamageType(effectiveType)
    ) {
      enemy.geneWindowActive = false;
      enemy.geneWindowTimer = 0;
      enemy.geneImmuneType = effectiveType;
      enemy.geneImmunityTimer = 6;
      addDamageNumber(enemy.x, enemy.y - 1, `记录 ${elementLabel(effectiveType)}`, '#d9c8ff');
    }

    const color = effectiveType === 'poison'
      ? '#c794fe'
      : effectiveType === 'energy'
        ? '#f2939c'
        : effectiveType === 'ice'
          ? '#9be7ff'
          : isTrue
            ? '#e5f9ff'
            : '#f2f7ff';
    addDamageNumber(enemy.x, enemy.y - 0.5, formatNumber(recordedDamage), color, 0.6, { damage: recordedDamage });

    if (enemy.extremeHealAllies) {
      for (const ally of state.enemies) {
        if (ally.dead || ally === enemy) continue;
        if (dist2(enemy.x, enemy.y, ally.x, ally.y) > 2.5 * 2.5) continue;
        ally.hp = Math.min(ally.maxHp, ally.hp + 2);
      }
    }

    if (enemy.hp > 0) triggerFawnAuras(enemy);

    handleDinnerEnemyDamage(enemy);

    if (enemy.hp <= 0 && enemy.isRift) {
      completeAbyssRift(enemy);
      return;
    }

    if (enemy.hp <= 0) {
      killEnemy(enemy);
    }
  }

  function handleDinnerEnemyDamage(enemy) {
    if (!enemy || enemy.dead) return;

    if (enemy.type === 'flameBottle' && !enemy.flameTriggered && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.flameTriggered = true;
      enemy.brokenBottle = true;
      enemy.speedMultiplier = 1.5;
      pushDinnerHazard({
        kind: 'fireRing',
        x: enemy.x,
        y: enemy.y,
        r: 2.5,
        life: 3,
        maxLife: 3,
        tickTimer: 1,
        dead: false
      });
      addDamageNumber(enemy.x, enemy.y - 0.8, '破碎', '#ff8c67');
    }

    if (enemy.type === 'frozenPlatter' && state.time - enemy.frozenDropAt >= 0.2) {
      enemy.frozenDropAt = state.time;
      pushDinnerHazard({
        kind: 'frozenMeat',
        x: enemy.x,
        y: enemy.y,
        r: 0.3,
        life: 5,
        maxLife: 5,
        dead: false
      });
    }

    if (enemy.type === 'tomatoSoup' && enemy.soupSpawnFrame !== state.frameId) {
      enemy.soupSpawnFrame = state.frameId;
      const count = enemy.splashCount || 0;
      for (let index = 0; index < count; index += 1) {
        const point = randomRingPoint(enemy.x, enemy.y, 0, 3.5);
        pushDinnerHazard({
          kind: 'soupPuddle',
          x: point.x,
          y: point.y,
          r: 0.12,
          life: 5,
          maxLife: 5,
          damage: 1,
          dead: false
        });
      }
      addEffect({
        kind: 'ring',
        x: enemy.x,
        y: enemy.y,
        r: 3.5,
        life: 0.45,
        maxLife: 0.45,
        color: '#ff6b5e'
      });
    }

    if (
      enemy.type === 'candleDinner' &&
      state.difficulty === 'extreme' &&
      enemy.summonReductions < 4 &&
      enemy.summonReduceFrame !== state.frameId
    ) {
      enemy.summonReduceFrame = state.frameId;
      enemy.summonReductions += 1;
      enemy.summonTimer = Math.max(0, enemy.summonTimer - 1);
    }
  }

  function handleFleshPillarDeath(enemy) {
    const player = state.player;
    const weapon = getPlayerWeapon('fleshPillar');
    if (!player || !weapon || !enemy) return;
    if (dist2(player.x, player.y, enemy.x, enemy.y) > 6 * 6) return;
    const cap = weapon.level >= 3 ? 25 : 20;
    if (weapon.fleshStacks >= cap) return;
    weapon.fleshStacks = Math.min(cap, weapon.fleshStacks + 1);
    if (weapon.fleshStacks <= 10 || weapon.fleshStacks % 10 === 0) {
      addDamageNumber(player.x, player.y - 0.9, `血肉原料 ${weapon.fleshStacks}/${cap}`, '#ff9aa8');
    }
  }

  function killEnemy(enemy) {
    if (!enemy || enemy.dead) return;

    if (enemy.type === 'fungus' && !enemy.fungusDowned) {
      startFungusDowned(enemy);
      return;
    }

    enemy.dead = true;
    state.kills += 1;
    resolveDeathKnifeExecutionOnDeath(enemy);
    spawnEnemyFragments(enemy);
    if (enemy.type === 'pineappleBread') {
      pushDinnerHazard({
        kind: 'pineappleBomb',
        x: enemy.x,
        y: enemy.y,
        r: 2.5,
        timer: 1,
        maxTimer: 1,
        damage: enemy.damage,
        dead: false
      });
    }
    if (window.GameAudio) GameAudio.sfx(enemy.isBoss ? 'bossDeath' : 'death');
    triggerKillDanmaku(enemy);
    handleFleshPillarDeath(enemy);

    for (const segment of state.enemies) {
      if (segment.wormHeadId === enemy.id) {
        segment.dead = true;
        spawnEnemyFragments(segment, 4);
      }
    }

    handleLootDrop(enemy);
    tryRelicDrop(enemy);
    handleKillProgression(enemy);

    if (enemy.isBoss) {
      endRun(true);
      return;
    }

    gainNecroSouls(1);
    if (enemy.sporeBlight && !enemy.sporeSpawned) {
      enemy.sporeSpawned = true;
      spawnPoisonSac(enemy.x, enemy.y, enemy.sporeLevel || 0);
    }

    handleRelicEnemyDeath(enemy);
    handleFertileRockDeath(enemy);
    handleLostTreasureDeath(enemy);
    handleDeathCoffinRevive(enemy);
    notifyUnitDeath(enemy.x, enemy.y);

    const type = ENEMY_TYPES[enemy.type];
    if (type && type.splitType && enemy.splitCount > 0) {
      const count = enemy.splitCount;
      const angleOffset = gameRandom() * Math.PI * 2;
      for (let i = 0; i < count; i += 1) {
        if (state.enemies.length >= getSpawnCap()) break;
        const angle = angleOffset + (i * Math.PI * 2) / count;
        const minion = spawnEnemy(
          type.splitType,
          enemy.x + Math.cos(angle) * 0.35,
          enemy.y + Math.sin(angle) * 0.35
        );
        if (minion) minion.noKillExp = true;
      }
    }
  }

  function startFungusDowned(enemy) {
    enemy.hp = 0;
    enemy.fungusDowned = true;
    enemy.fungusDownTimer = 3;
    enemy.fungusNutrients = 0;
    enemy.fungusRequired = 3 + enemy.fungusRevives;
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: 0.8,
      life: 0.4,
      maxLife: 0.4,
      color: '#d8e67a'
    });
  }

  function reviveFungus(enemy) {
    enemy.fungusDowned = false;
    enemy.fungusDownTimer = 0;
    enemy.fungusNutrients = 0;
    enemy.fungusRevives += 1;
    enemy.fungusRequired = 3 + enemy.fungusRevives;
    enemy.hp = enemy.maxHp;
    onEnemyRevived(enemy);
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: 1,
      life: 0.35,
      maxLife: 0.35,
      color: '#e9ff9b'
    });
  }

  function finalizeFungusDeath(enemy) {
    if (!enemy || enemy.dead) return;
    enemy.fungusDowned = false;
    state.kills += 1;
    silentKillEnemy(enemy);
  }

  function silentKillEnemy(enemy) {
    if (!enemy || enemy.dead) return;
    enemy.dead = true;
    enemy.hp = 0;
    resolveDeathKnifeExecutionOnDeath(enemy);
    spawnEnemyFragments(enemy);
    handleFleshPillarDeath(enemy);
    for (const segment of state.enemies) {
      if (segment.wormHeadId === enemy.id) segment.dead = true;
    }
    handleLootDrop(enemy);
    tryRelicDrop(enemy);
    handleKillProgression(enemy);
    gainNecroSouls(1);
    if (enemy.sporeBlight && !enemy.sporeSpawned) {
      enemy.sporeSpawned = true;
      spawnPoisonSac(enemy.x, enemy.y, enemy.sporeLevel || 0);
    }
    handleRelicEnemyDeath(enemy);
    handleFertileRockDeath(enemy);
    handleLostTreasureDeath(enemy);
    handleDeathCoffinRevive(enemy);
    notifyUnitDeath(enemy.x, enemy.y);
  }

  function spawnEnemyFragments(enemy, countOverride) {
    if (!enemy) return;
    const baseCount = Math.max(8, Math.round(8 + enemy.r * 12));
    const count = Math.min(22, countOverride || (enemy.isBoss ? Math.round(baseCount * 1.5) : baseCount));
    if (state.enemyFragments.length > 500) {
      state.enemyFragments.splice(0, state.enemyFragments.length - 500);
    }
    for (let i = 0; i < count; i += 1) {
      const angle = gameRandom() * Math.PI * 2;
      const speed = 2.2 + gameRandom() * 2.2;
      const life = 0.2 + gameRandom() * 0.06;
      state.enemyFragments.push({
        x: enemy.x,
        y: enemy.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        size: 0.09 + gameRandom() * 0.11,
        color: enemy.color,
        angle: gameRandom() * Math.PI * 2,
        spin: (gameRandom() - 0.5) * 16,
        shape: i % 3,
        life,
        maxLife: life
      });
    }
  }

  function updateEnemyFragments(dt) {
    if (state.enemyFragments.length === 0) return;
    const drag = Math.max(0, 1 - 4 * dt);
    for (const fragment of state.enemyFragments) {
      fragment.life -= dt;
      fragment.x += fragment.vx * dt;
      fragment.y += fragment.vy * dt;
      fragment.vx *= drag;
      fragment.vy *= drag;
      fragment.angle += fragment.spin * dt;
    }
    state.enemyFragments = state.enemyFragments.filter((fragment) => fragment.life > 0);
  }

  function notifyUnitDeath(x, y) {
    for (const observer of state.enemies) {
      if (observer.dead) continue;
      const distance = Math.hypot(observer.x - x, observer.y - y);

      if (observer.type === 'fertileTurtle' && distance <= 4 && observer.turtleStacks < 10) {
        observer.turtleStacks += 1;
        observer.damage += 1;
        observer.speed += 0.1;
      }

      if (observer.type === 'newbornWraith' && distance <= 3) {
        observer.hp = Math.min(observer.maxHp, observer.hp + 10);
        observer.speed = Math.min(1.8, observer.speed + 0.1);
      }

      if (observer.type === 'gatekeeper' && distance <= 3 && state.difficulty === 'extreme') {
        triggerGatekeeperDeathPulse(observer);
      }

      if (observer.type === 'fungus' && observer.fungusDowned && distance <= 3) {
        observer.fungusNutrients += 1;
        if (observer.fungusNutrients >= observer.fungusRequired) {
          reviveFungus(observer);
        }
      }
    }
  }

  function onEnemyRevived(enemy) {
    if (!enemy || enemy.dead) return;
    enemy.noLoot = true;
    enemy.noKillExp = true;
    notifyUnitRevive(enemy.x, enemy.y);
    const player = state.player;
    if (player && player.hasKarmaFruit) {
      damageEnemy(enemy, 20, 'true', true, 'karmaFruit');
    }
  }

  function notifyUnitRevive(x, y) {
    tryOtherShoreReef(x, y);
    for (const observer of state.enemies) {
      if (observer.dead) continue;
      const distance = Math.hypot(observer.x - x, observer.y - y);
      if (observer.type === 'newbornWraith' && distance <= 3) {
        observer.hp = Math.min(observer.maxHp, observer.hp + 10);
        observer.speed = Math.min(1.8, observer.speed + 0.1);
      }
      if (observer.type === 'gatekeeper' && distance <= 3 && state.difficulty === 'extreme') {
        triggerGatekeeperDeathPulse(observer);
      }
    }
  }

  function triggerGatekeeperDeathPulse(gatekeeper) {
    if (gatekeeper.gatekeeperPulseCd > 0) return;
    gatekeeper.gatekeeperPulseCd = 4;
    damagePlayer(2, 'true', true);
  }

  function allWormSegmentsDamaged(head) {
    if (!head || !head.everDamaged) return false;
    const segments = state.enemies.filter((enemy) => enemy.wormHeadId === head.id);
    return segments.length > 0 && segments.every((segment) => segment.everDamaged);
  }

  function tryRelicDrop(enemy) {
    if (menuDemo) return;
    if (!enemy || state.mode !== 'playing') return;
    if (enemy.noLoot && !(enemy.type === 'witheredKnight' && enemy.diedFromSelfDamage)) return;
    const entries = RELIC_DROPS[enemy.type];
    if (!entries) return;
    const difficultyMultiplier = state.difficulty === 'hard'
      ? 1.5
      : state.difficulty === 'extreme'
        ? 2
        : 1;
    for (const entry of entries) {
      if (isRelicUnlocked(entry.id)) continue;
      if (entry.condition && !entry.condition(enemy)) continue;
      const chance = Math.min(1, entry.chance * difficultyMultiplier * getEventLootMultiplier());
      if (gameRandom() < chance) {
        unlockRelic(entry.id);
        break;
      }
    }
  }

  function grantFirstClearRelic() {
    const reward = state.levelId === 1
      ? 'victoryGem'
      : state.levelId === 2
        ? 'karmaFruit'
        : state.levelId === 3
          ? 'regenDish'
          : state.levelId === 4
            ? 'guestInvite'
            : null;
    if (reward) unlockRelic(reward);
  }

  function handleKillProgression(enemy) {
    if (menuDemo) return;
    const player = state.player;
    if (!player || !enemy || enemy.noKillExp) return;
    const proficiency = enemy.isBoss ? 40 : enemy.isElite ? 10 : 1;
    gainAllWeaponProficiency(proficiency);
    if (player.hasRelicJewelry) {
      for (const weapon of player.weapons) {
        if (gameRandom() < 0.25) addWeaponProficiency(weapon, 1);
      }
    }
    addPlayerExperience(getEnemyKillExperience(enemy));
  }

  function handleRelicEnemyDeath(enemy) {
    const player = state.player;
    if (!player) return;
    const nearPlayer = dist2(player.x, player.y, enemy.x, enemy.y) <= 16;

    if (player.hasGoldenShell && nearPlayer && player.goldenShellStacks < 20) {
      player.goldenShellStacks += 1;
    }

    if (nearPlayer) tryOtherShoreReef(enemy.x, enemy.y);

    if (
      player.hasUnderworldAxe &&
      dist2(player.x, player.y, enemy.x, enemy.y) <= 36
    ) {
      const candidates = state.enemies.filter((target) => (
        isEnemyTargetable(target) && dist2(player.x, player.y, target.x, target.y) <= 36
      ));
      if (candidates.length > 0) {
        let target = candidates[0];
        for (const candidate of candidates) {
          if (candidate.hp > target.hp) target = candidate;
        }
        damageEnemy(target, 10, 'true', true, 'underworldAxe');
      }
    }
  }

  function tryOtherShoreReef(x, y) {
    const player = state.player;
    if (!player || !player.hasOtherShoreReef || player.goldenHp >= 10) return;
    if (dist2(player.x, player.y, x, y) > 36) return;
    if (gameRandom() >= 0.15) return;
    player.goldenHp += 1;
    addDamageNumber(player.x, player.y - 0.75, '+1 金', '#ffd86b');
  }

  function handleFertileRockDeath(enemy) {
    if (enemy.type !== 'fertileRock') return;
    const heal = enemy.deathHeal || 0;
    if (heal <= 0) return;
    for (const ally of state.enemies) {
      if (ally.dead || ally === enemy || ally.fungusDowned || ally.reviving) continue;
      if (dist2(enemy.x, enemy.y, ally.x, ally.y) > 9) continue;
      ally.hp = Math.min(ally.maxHp, ally.hp + heal);
    }
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: 3,
      life: 0.35,
      maxLife: 0.35,
      color: '#b7e986'
    });
  }

  function handleLostTreasureDeath(enemy) {
    if (enemy.type !== 'lostTreasure') return;
    const player = state.player;
    if (!player) return;
    addPlayerExperience(10);
    addDamageNumber(player.x, player.y - 0.95, '经验 +10', '#c9a7ff');
    if (enemy.playerHeal <= 0) return;
    const healed = Math.min(enemy.playerHeal, player.maxHp - player.hp);
    if (healed > 0) {
      player.hp += healed;
      addDamageNumber(player.x, player.y - 0.7, `+${formatNumber(healed)}`, '#8fffc4');
    }
  }

  function handleDeathCoffinRevive(enemy) {
    if (!enemy || enemy.isBoss) return;
    const boss = state.enemies.find((item) => item.type === 'deathCoffin' && !item.dead);
    if (!boss || boss.hp < 40) return;
    if (dist2(boss.x, boss.y, enemy.x, enemy.y) > 100) return;
    const key = enemy.coffinKey || enemy.id;
    const lastTime = boss.coffinReviveMap.get(key);
    if (lastTime !== undefined && state.time - lastTime < 10) return;

    boss.hp -= 40;
    boss.coffinReviveMap.set(key, state.time);
    const revived = spawnEnemy(enemy.type, enemy.x, enemy.y, true);
    if (revived) {
      revived.hp = Math.min(40, revived.maxHp);
      revived.coffinKey = key;
      onEnemyRevived(revived);
    }
    addEffect({
      kind: 'ring',
      x: enemy.x,
      y: enemy.y,
      r: 1.2,
      life: 0.35,
      maxLife: 0.35,
      color: '#b79bd6'
    });
    if (boss.hp <= 0) {
      boss.hp = 0;
      killEnemy(boss);
    }
  }

  function triggerFawnAuras(target) {
    for (const fawn of state.enemies) {
      if (fawn.dead || fawn.type !== 'fawnBeast' || fawn === target) continue;
      if (dist2(fawn.x, fawn.y, target.x, target.y) > 9) continue;
      const heal = fawn.auraHeal || 0;
      if (heal <= 0) continue;
      for (const ally of state.enemies) {
        if (
          ally.dead ||
          ally === fawn ||
          ally.type === 'fawnBeast' ||
          ally.fungusDowned ||
          ally.reviving
        ) continue;
        if (dist2(fawn.x, fawn.y, ally.x, ally.y) > 9) continue;
        ally.hp = Math.min(ally.maxHp, ally.hp + heal);
      }
      fawn.hp -= heal;
      fawn.lastDamageSource = 'self';
      fawn.lastDamageType = 'true';
      fawn.lastDamageIsTrue = true;
      fawn.totalDamageTaken = (fawn.totalDamageTaken || 0) + heal;
      fawn.everDamaged = true;
      addDamageNumber(fawn.x, fawn.y - 0.5, `反噬 ${heal}`, '#c9ff8a');
      if (fawn.hp <= 0) {
        fawn.hp = 0;
        killEnemy(fawn);
      }
    }
  }

  // ============================================================
  // 玩家射弹
  // ============================================================

  function updatePlayerProjectiles(dt) {
    const player = state.player;
    if (!player) return;

    for (const projectile of state.projectiles) {
      if (projectile.dead) continue;

      if (projectile.kind === 'arcane') {
        if (!projectile.straight) {
          const target = state.enemies.find((enemy) => (
            enemy.id === projectile.targetId && isEnemyTargetable(enemy)
          ));

          if (target) {
            const desired = Math.atan2(target.y - projectile.y, target.x - projectile.x);
            const current = Math.atan2(projectile.vy, projectile.vx);
            const difference = normalizeAngle(desired - current);
            const maxTurn = projectile.turn * dt;
            const nextAngle = current + clamp(difference, -maxTurn, maxTurn);
            projectile.vx = Math.cos(nextAngle) * projectile.speed;
            projectile.vy = Math.sin(nextAngle) * projectile.speed;
          } else {
            const newTarget = pickWeightedEnemy();
            if (newTarget) projectile.targetId = newTarget.id;
          }
        }
      } else if (projectile.kind === 'star') {
        projectile.age += dt;
        projectile.spin += projectile.spinSpeed * dt;
        if (projectile.level >= 2 && projectile.age >= 3.3) {
          splitStarProjectile(projectile);
          projectile.dead = true;
          continue;
        }
      } else if (projectile.kind === 'starShard') {
        projectile.age += dt;
        if (projectile.level >= 3 && projectile.age >= 0.3) {
          const target = nearestEnemyExcluding(
            projectile.x,
            projectile.y,
            Infinity,
            projectile.excludedId
          );
          if (target) {
            const desired = Math.atan2(target.y - projectile.y, target.x - projectile.x);
            const current = Math.atan2(projectile.vy, projectile.vx);
            const maxTurn = (Math.PI / 2) * dt;
            const nextAngle = current + clamp(normalizeAngle(desired - current), -maxTurn, maxTurn);
            projectile.vx = Math.cos(nextAngle) * projectile.speed;
            projectile.vy = Math.sin(nextAngle) * projectile.speed;
          }
        }
      } else if (projectile.kind === 'banana') {
        let target = state.enemies.find((enemy) => (
          enemy.id === projectile.targetId && isEnemyTargetable(enemy)
        ));
        if (!target) {
          target = nearestEnemy(player.x, player.y, 12);
          if (target) projectile.targetId = target.id;
        }
        if (target) {
          const desired = Math.atan2(target.y - projectile.y, target.x - projectile.x);
          const current = Math.atan2(projectile.vy, projectile.vx);
          const maxTurn = (Math.PI / 3) * dt;
          const nextAngle = current + clamp(normalizeAngle(desired - current), -maxTurn, maxTurn);
          projectile.vx = Math.cos(nextAngle) * 4;
          projectile.vy = Math.sin(nextAngle) * 4;
        }
        projectile.spin += 9 * dt;
      } else if (projectile.kind === 'experienceOrb') {
        const target = state.enemies.find((enemy) => (
          enemy.id === projectile.targetId && isEnemyTargetable(enemy)
        ));
        if (target) {
          const angle = Math.atan2(target.y - projectile.y, target.x - projectile.x);
          projectile.vx = Math.cos(angle) * 8;
          projectile.vy = Math.sin(angle) * 8;
        }
      } else if (projectile.kind === 'waterShuriken') {
        projectile.age += dt;
        projectile.spin = (projectile.spin || 0) + 14 * dt;
        if (projectile.age >= 0.2) {
          if (!projectile.hitIds) projectile.hitIds = new Set();
          let target = state.enemies.find((enemy) => (
            enemy.id === projectile.targetId &&
            isEnemyTargetable(enemy) &&
            !projectile.hitIds.has(enemy.wormHeadId || enemy.id)
          ));
          if (!target) {
            let best = null;
            let bestDistance = Infinity;
            for (const enemy of state.enemies) {
              if (!isEnemyTargetable(enemy)) continue;
              if (projectile.hitIds.has(enemy.wormHeadId || enemy.id)) continue;
              const distance = dist2(projectile.x, projectile.y, enemy.x, enemy.y);
              if (distance < bestDistance) {
                bestDistance = distance;
                best = enemy;
              }
            }
            target = best;
            projectile.targetId = target ? target.id : null;
          }
          if (target) {
            const desired = Math.atan2(target.y - projectile.y, target.x - projectile.x);
            const current = Math.atan2(projectile.vy, projectile.vx);
            const maxTurn = Math.PI * dt;
            const nextAngle = current + clamp(normalizeAngle(desired - current), -maxTurn, maxTurn);
            projectile.vx = Math.cos(nextAngle) * projectile.speed;
            projectile.vy = Math.sin(nextAngle) * projectile.speed;
          }
        }
      } else if (projectile.kind === 'shardPlateShard') {
        projectile.age += dt;
        if (!projectile.reversed && projectile.age >= 0.5) {
          projectile.vx *= -2;
          projectile.vy *= -2;
          projectile.reversed = true;
        }
      } else if (projectile.kind === 'aromaTornado') {
        projectile.spin += dt * 5;
      } else if (projectile.kind === 'mudRoller') {
        projectile.spin = (projectile.spin || 0) + dt * 6;
      }

      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      projectile.life -= dt;

      if (projectile.kind === 'aromaTornado') {
        let bounced = false;
        if (projectile.x < projectile.r) {
          projectile.x = projectile.r;
          projectile.vx = Math.abs(projectile.vx);
          bounced = true;
        } else if (projectile.x > WORLD.w - projectile.r) {
          projectile.x = WORLD.w - projectile.r;
          projectile.vx = -Math.abs(projectile.vx);
          bounced = true;
        }
        if (projectile.y < projectile.r) {
          projectile.y = projectile.r;
          projectile.vy = Math.abs(projectile.vy);
          bounced = true;
        } else if (projectile.y > WORLD.h - projectile.r) {
          projectile.y = WORLD.h - projectile.r;
          projectile.vy = -Math.abs(projectile.vy);
          bounced = true;
        }
        if (bounced) projectile.hitIds.clear();
      }

      if (projectile.kind === 'shardPlate' && projectile.life <= 0) {
        splitShardPlate(projectile);
        continue;
      }

      if (projectile.kind === 'iceBurst') {
        projectile.age += dt;
        if (projectile.level >= 3 && projectile.age >= 1.5) {
          explodeIceBurst(projectile);
          continue;
        }
      }

      if (projectile.kind === 'fleshBomb' && projectile.life <= 0) {
        explodeFleshBomb(projectile);
        continue;
      }

      if (projectile.kind === 'monkeyBomb' && projectile.life <= 0) {
        explodeMonkeyBomb(projectile);
        continue;
      }

      if (
        projectile.life <= 0 ||
        projectile.x < -1 || projectile.x > WORLD.w + 1 ||
        projectile.y < -1 || projectile.y > WORLD.h + 1
      ) {
        if (projectile.kind === 'iceSpikeOrb') spawnIceSpikeField(projectile);
        projectile.dead = true;
        continue;
      }

      if (projectile.kind === 'psychicArrow') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitKey = enemy.wormHeadId || enemy.id;
          if (projectile.hitIds.has(hitKey)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(hitKey);
          damageEnemy(enemy, projectile.damage, 'energy', false, 'psychicBow', { spike: true });
        }
        forEachPlayerCreation((kind, ref) => {
          if (!ref || ref.dead || projectile.healedIds.has(ref)) return;
          if (!(ref.hp > 0) || !(ref.maxHp > 0)) return;
          const hitDistance = projectile.r + (ref.r || 0);
          if (dist2(projectile.x, projectile.y, ref.x, ref.y) > hitDistance * hitDistance) return;
          projectile.healedIds.add(ref);
          ref.hp = Math.min(ref.maxHp, ref.hp + 5);
        });
      } else if (projectile.kind === 'arcane') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            const isTracked = enemy.id === projectile.targetId;
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'energy', true, 'arcane');
            if (projectile.stunChance > 0 && gameRandom() < projectile.stunChance) {
              applyEnemyStun(enemy, 0.6);
            }

            if (projectile.spike) {
              projectile.pierce -= 1;
              if (isTracked) projectile.straight = true;
              if (projectile.pierce <= 0) projectile.dead = true;
            } else {
              projectile.dead = true;
            }
            if (projectile.dead) break;
          }
        }
      } else if (projectile.kind === 'poisonArrow') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          if (projectile.lockedTargetId && enemy.id !== projectile.lockedTargetId) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            const wasPoisoned = Boolean(enemy.poison);
            damageEnemy(enemy, projectile.damage, 'physical', false, 'poisonBow', { spike: true });
            if (projectile.level >= 3 && wasPoisoned && !enemy.dead) {
              damageEnemy(enemy, 6, 'poison', true, 'poisonBow');
            }
            if (!enemy.dead) {
              applyEnemyPoison(
                enemy,
                { id: 'poisonBow', level: projectile.level, strongMode: projectile.strong },
                projectile.special
              );
            }
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'swordWave') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'physical', true, 'immortalSword');
            if (projectile.knockback > 0 && !enemy.dead) {
              applyEnemyKnockback(enemy, projectile.knockback, Math.atan2(projectile.vy, projectile.vx));
            }
          }
        }
      } else if (projectile.kind === 'experienceOrb') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'energy', false, 'experienceScroll');
            if (enemy.dead && projectile.level >= 2) {
              const scroll = player.weapons.find((weapon) => weapon.id === 'experienceScroll');
              if (scroll) scroll.orbs = Math.min(24, scroll.orbs + 1);
            }
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'iceBurst') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            explodeIceBurst(projectile);
            break;
          }
        }
      } else if (projectile.kind === 'knife') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'physical', false, 'bareHand');
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'relicBolt') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'physical', false, 'crossbowSpirit', { spike: true });
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'star') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'physical', false, 'starStaff');
            splitStarProjectile(projectile, enemy.id);
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'starShard') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || enemy.id === projectile.excludedId) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'physical', false, 'starStaff');
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'energyTowerBeam') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'energy', false, 'energyTowerBox');
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'shadowSpear') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'energy', false, 'shadowSpear', { spike: true });
            if (projectile.level >= 3 && !enemy.dead) enemy.vulnerable = true;
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'banana') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'physical', false, 'banana');
            player.stamina = Math.min(player.staminaMax, player.stamina + 2);
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'bloodKnife') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'physical', false, 'bloodKnife', { spike: true });
            if (enemy.dead) {
              player.hp = Math.min(player.maxHp, player.hp + 1);
            }
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'iceSpikeOrb') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            applyEnemySlow(enemy, 0.75, 1, 'iceSpikeGun');
            if (projectile.level >= 1) {
              damageEnemy(enemy, 20, 'ice', true, 'iceSpikeGun');
            }
            if (projectile.level >= 2 && !enemy.dead) {
              applyEnemyKnockback(enemy, 1, Math.atan2(projectile.vy, projectile.vx));
            }
            spawnIceSpikeField(projectile);
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'diceShot') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'physical', false, 'deathDice');
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'launcherArrow') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            const bonus = projectile.eliteBonus && enemy.isElite ? projectile.eliteBonus : 0;
            damageEnemy(enemy, projectile.damage + bonus, 'physical', false, 'launcherBox', { spike: true });
            if (projectile.vulnerable && !enemy.dead) applyVulnerability(enemy, 'launcherBox', 5);
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'undeadArrow') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'energy', false, 'necroBook');
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'fleshBomb') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            explodeFleshBomb(projectile);
            break;
          }
        }
      } else if (projectile.kind === 'monkeySpear') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            projectile.hitIds.add(enemy.id);
            damageEnemy(enemy, projectile.damage, 'poison', false, projectile.sourceId || 'scavengerCrown', { spike: true });
            projectile.pierce -= 1;
            if (projectile.pierce <= 0) {
              projectile.dead = true;
              break;
            }
          }
        }
      } else if (projectile.kind === 'monkeyBomb') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            explodeMonkeyBomb(projectile);
            break;
          }
        }
      } else if (projectile.kind === 'soulOrb') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(enemy.id);
          damageEnemy(enemy, projectile.damage, 'energy', true, 'undertaker');
          projectile.pierce -= 1;
          if (projectile.pierce <= 0) {
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'chimeraSpike') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(enemy.id);
          damageEnemy(enemy, projectile.damage, 'energy', false, 'chimera', { spike: true });
          projectile.pierce -= 1;
          if (projectile.pierce <= 0) {
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'copperCoin') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(enemy.id);
          projectile.hits += 1;
          damageEnemy(enemy, projectile.damage, 'physical', false, 'oscillationSafe');
          if (projectile.level >= 3 && projectile.hits >= 5) {
            explodeCopperCoin(projectile);
            break;
          }
          const next = nearestEnemyNotIn(projectile.x, projectile.y, projectile.hitIds, Infinity);
          if (next && projectile.bounces > 0) {
            projectile.bounces -= 1;
            const angle = Math.atan2(next.y - projectile.y, next.x - projectile.x);
            projectile.vx = Math.cos(angle) * projectile.speed;
            projectile.vy = Math.sin(angle) * projectile.speed;
          } else {
            projectile.dead = true;
          }
          break;
        }
      } else if (projectile.kind === 'waterShuriken') {
        if (!projectile.hitIds) projectile.hitIds = new Set();
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitId = enemy.wormHeadId || enemy.id;
          if (projectile.hitIds.has(hitId)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(hitId);
          damageEnemy(enemy, projectile.damage, 'ice', false, 'waterShuriken', { spike: true });
          if (projectile.level >= 3 && !enemy.dead) {
            applyVulnerability(enemy, 'waterShuriken', 5);
          }
          projectile.pierce -= 1;
          if (projectile.pierce <= 0) {
            projectile.dead = true;
            break;
          }
          projectile.targetId = null;
        }
      } else if (projectile.kind === 'shardPlate') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          damageEnemy(enemy, projectile.damage, 'physical', false, 'shardPlate');
          if (projectile.level >= 3 && !enemy.isElite && !enemy.dead) {
            applyEnemyStun(enemy, 0.7);
          }
          splitShardPlate(projectile);
          break;
        }
      } else if (projectile.kind === 'shardPlateShard') {
        if (!projectile.hitIds) projectile.hitIds = new Set();
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitId = enemy.wormHeadId || enemy.id;
          if (projectile.hitIds.has(hitId)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(hitId);
          damageEnemy(enemy, projectile.damage, 'physical', false, 'shardPlate', { spike: true });
          projectile.pierce -= 1;
          if (projectile.pierce <= 0) {
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'aromaTornado') {
        if (!projectile.hitIds) projectile.hitIds = new Set();
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitId = enemy.wormHeadId || enemy.id;
          if (projectile.hitIds.has(hitId)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(hitId);
          damageEnemy(enemy, projectile.damage, 'energy', false, 'aromaTornado');
          projectile.pierce -= 1;
          if (projectile.pierce <= 0) {
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'outlawPellet') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || projectile.hitIds.has(enemy.id)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          projectile.hitIds.add(enemy.id);
          const damage = projectile.damage * (projectile.doubleDamage ? 2 : 1);
          damageEnemy(enemy, damage, 'physical', false, 'outlawShotgun');
          projectile.pierce -= 1;
          if (projectile.pierce <= 0) {
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'durian') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy)) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) <= hitDistance * hitDistance) {
            damageEnemy(enemy, projectile.damage, 'physical', false, 'durianBox');
            if (!enemy.dead) applyDurianScent(enemy, projectile.level);
            projectile.dead = true;
            break;
          }
        }
      } else if (projectile.kind === 'mudRoller') {
        for (const enemy of state.enemies) {
          if (!isEnemyTargetable(enemy) || enemy.id === projectile.ignoreEnemyId) continue;
          const hitDistance = projectile.r + enemy.r;
          if (dist2(projectile.x, projectile.y, enemy.x, enemy.y) > hitDistance * hitDistance) continue;
          explodeMudRoller(projectile, enemy);
          break;
        }
      }
    }

    state.enemies = state.enemies.filter((enemy) => !enemy.dead);
    state.projectiles = state.projectiles.filter((projectile) => !projectile.dead);
    state.enemyProjectiles = state.enemyProjectiles.filter((projectile) => !projectile.dead);
  }

  // ============================================================
  // 伤害数字与相机
  // ============================================================
//圣物弹幕开启弹幕内容
  const DANMAKU_LINES = {
    damage: [
      '这操作诗人', '拳头硬了', '这也能吃到？', '走位是选修课吗？',
      '血条先下班了', '建议把受击音效换成掌声', '怪都没用力，主播怎么躺了',
      '别慌，慌也没用', '狂吃三大碗', '操作很稳，稳在原地挨打',
      '早提醒主播了就不听啊'
    ],
    staminaFull: [
      '体力条存着过年？', '弹幕别吵，主播在规划体力条',
      '跑步键被你封印了？', '你就在此地不要走动'
    ],
    kill: [
      '一波带走', '这也有伤害？', '对面在挂机吗？',
      '伤害终于够了', '击杀+1，含金量+0', '别骄傲，是小怪让着你',
      '不怎么滴啊', '这是什么游戏？', '直播间有活人吗？', '有点无敌',
      '来点厉害的', '这配装竟然有伤害？', '听我的，直接冲', '我上我也行',
      '主播你麦没开', '主播怎么不看弹幕？', '坐等翻车'
    ],
    eliteKill: [
      '精英：我死得很有尊严', '这精英是来送快递的？', '精英怪，简直是精英盒饭'
    ],
    bossWarning: [
      '高能预警', 'BOSS：我来收作业了', '准备交学费', '前方高能，操作低能'
    ],
    bossSpawn: [
      'BOSS来了，作业交一下', '上强度了', '终于有人来治你了'
    ],
    bossKill: [
      '就这？', 'BOSS：我还会回来的（不会）', '辛苦了，奖励你一个结算'
    ],
    lowHp: [
      '血条已经开始求饶了', '再挨一下就可以重开了',
      '这血量，建议先深呼吸', '别怕，疼一下就过去了',
      '听劝，别头铁', '战术压血条', '对面强不是主播菜'
    ],
    staminaEmpty: [
      '体力见底，嘴还硬', '主播怎么不跑了？',
      '没体力了，开始用脸走位？','警告，Low Battery！'
    ],
    levelUp: [
      '升级了，操作没升', '等级上去了，脑子没跟上', '升级奖励：继续挨打',
      '赶紧体验新武器'
    ],
    revive: [
      '复活了，然后再挂一遍', '这波复活，下波还死', '仰卧起坐冠军',
      '这游戏还能复活？', '忘川无波澜'
    ]
  };
  const DANMAKU_COLORS = {
    damage: '#ff9aa8',
    staminaFull: '#b8f58a',
    kill: '#ffe66d',
    eliteKill: '#ffd479',
    bossWarning: '#ff9a5c',
    bossSpawn: '#d4b8ff',
    bossKill: '#ffe08a',
    lowHp: '#ff6b7f',
    staminaEmpty: '#9bc7ff',
    levelUp: '#8fe4ff',
    revive: '#c9a7ff'
  };

  function pickDanmakuLine(category) {
    const lines = DANMAKU_LINES[category] || DANMAKU_LINES.damage;
    return lines[Math.floor(gameRandom() * lines.length)];
  }

  function addDanmaku(text, options = {}) {
    if (!text) return;
    const width = Math.max(320, ui.width || window.innerWidth || 1280);
    const height = Math.max(240, ui.height || window.innerHeight || 720);
    const top = height * 0.2;
    const span = height * 0.48;
    const laneCount = Math.max(3, Math.floor(span / 38));
    const lane = options.lane === undefined
      ? state.danmaku.length % laneCount
      : clamp(options.lane, 0, laneCount - 1);
    const warning = Boolean(options.warning);
    const size = options.size || (warning ? 22 : 16);
    const life = 6.8;
    if (state.danmaku.length >= 64) state.danmaku.shift();
    state.danmaku.push({
      text,
      x: width + 30 + gameRandom() * 90,
      y: top + (lane + 0.5) * (span / laneCount),
      vx: -(width + 320) / 6.8,
      life,
      maxLife: life,
      color: options.color || DANMAKU_COLORS[options.category] || '#e8f0ff',
      size,
      warning
    });
  }

  function updateDanmaku(dt) {
    const width = Math.max(320, ui.width || window.innerWidth || 1280);
    for (const item of state.danmaku) {
      item.x += item.vx * dt;
      item.life -= dt;
    }
    state.danmaku = state.danmaku.filter((item) => item.life > 0 && item.x > -width * 1.4);
  }

  function drawDanmaku(ctx) {
    if (state.danmaku.length === 0) return;
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (const item of state.danmaku) {
      const alpha = clamp(item.life / 0.8, 0, 1);
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${item.size}px "Microsoft YaHei", "Segoe UI", sans-serif`;
      ctx.lineWidth = item.warning ? 4 : 3;
      ctx.strokeStyle = 'rgba(4, 8, 16, 0.85)';
      ctx.strokeText(item.text, item.x, item.y);
      ctx.fillStyle = item.color;
      ctx.fillText(item.text, item.x, item.y);
    }
    ctx.restore();
  }

  function drawBulletScreenTargetMarker(ctx) {
    const player = state.player;
    if (!player || !player.hasBulletScreen) return;
    const target = highestHpEnemyWithin(player.x, player.y, Infinity);
    if (!target) return;
    const bob = Math.sin(performance.now() / 160) * 0.05;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 0.46px "Microsoft YaHei", "Segoe UI", sans-serif';
    ctx.lineWidth = 0.09;
    ctx.strokeStyle = 'rgba(15, 12, 4, 0.9)';
    ctx.strokeText('打这个↓', target.x, target.y - target.r - 0.72 + bob);
    ctx.fillStyle = '#ffe66d';
    ctx.fillText('打这个↓', target.x, target.y - target.r - 0.72 + bob);
    ctx.restore();
  }

  function addDamageNumber(x, y, text, color, life = 0.6, options = {}) {
    if (state.damageNumbers.length > 70) state.damageNumbers.shift();
    state.damageNumbers.push({
      x,
      y,
      text,
      color,
      life,
      maxLife: life,
      damage: Number.isFinite(options.damage) ? options.damage : null
    });
  }

  function showBuildComplete() {
    const player = state.player;
    if (!player) return;
    addDamageNumber(player.x, player.y - 0.8, '建造完成', '#9dffb0', 1.2);
  }

  function updateDamageNumbers(dt) {
    for (const number of state.damageNumbers) {
      number.y -= 1.1 * dt;
      number.life -= dt;
    }
    state.damageNumbers = state.damageNumbers.filter((number) => number.life > 0);
  }

  function getViewScale() {
    if (menuDemo) return SCALE * MENU_DEMO_ZOOM;
    if (TOUCH_DEVICE) {
      return Math.min(SCALE, ui.width / 18, ui.height / 13);
    }
    return DESKTOP_VIEW_SCALE;
  }

  function updateCamera() {
    if (!state.player) return;
    const scale = getViewScale();
    const viewWidth = ui.width / scale;
    const viewHeight = ui.height / scale;
    const halfWidth = viewWidth / 2;
    const halfHeight = viewHeight / 2;
    const menuCollapsed = ui.menu && ui.menu.classList.contains('is-collapsed');
    const focusX = menuDemo && !menuCollapsed && ui.width >= 1200 ? 0.74 : 0.5;
    const focusY = menuDemo ? 0.52 : 0.5;
    const targetX = state.player.x - (focusX - 0.5) * ui.width / scale;
    const targetY = state.player.y - (focusY - 0.5) * ui.height / scale;

    state.camera.x = viewWidth >= WORLD.w
      ? WORLD.w / 2
      : clamp(targetX, halfWidth, WORLD.w - halfWidth);
    state.camera.y = viewHeight >= WORLD.h
      ? WORLD.h / 2
      : clamp(targetY, halfHeight, WORLD.h - halfHeight);
  }

  // ============================================================
  // 更新循环
  // ============================================================

  function getActiveEvent() {
    return state.eventState ? state.eventState.active : null;
  }

  function isSunEventActive() {
    const active = getActiveEvent();
    return Boolean(active && active.id === 'scorchingSun');
  }

  function getEventStaminaRegenMultiplier() {
    const active = getActiveEvent();
    return active && active.id === 'activationPool' ? 2 : 1;
  }

  function getEventHealthRegenMultiplier() {
    const active = getActiveEvent();
    return active && active.id === 'activationPool' ? 10 : 1;
  }

  function getEventPlayerSpeedMultiplier() {
    const active = getActiveEvent();
    if (active && active.id === 'sandstorm' && state.eventState.sands.length > 0) return 0.8;
    return 1;
  }

  function getEventEnemySpeedMultiplier() {
    const active = getActiveEvent();
    if (active && active.id === 'sandstorm' && state.eventState.sands.length > 0) return 0.8;
    return 1;
  }

  function getEventSpawnIntervalMultiplier() {
    const active = getActiveEvent();
    if (!active) return 1;
    if (active.id === 'scorchingSun') return 0.8;
    if (active.id === 'bloodMoon') return 0.4;
    return 1;
  }

  function getEventLootMultiplier() {
    const active = getActiveEvent();
    return active && active.id === 'bloodMoon' ? 2 : 1;
  }

  function randomWorldPoint(padding = 3) {
    return {
      x: padding + gameRandom() * Math.max(1, WORLD.w - padding * 2),
      y: padding + gameRandom() * Math.max(1, WORLD.h - padding * 2)
    };
  }

  function hasWeapon(id) {
    return Boolean(state.player && state.player.weapons.some((weapon) => weapon.id === id));
  }

  function getEventWeight(id) {
    const eventState = state.eventState;
    if (!eventState || eventState.seen.includes(id)) return 0;
    const background = state.settings.background;
    switch (id) {
      case 'slimeCloud':
        return 20;
      case 'sandstorm':
        if (state.time < 60) return 0;
        return background === 'desert' ? 25 : 3;
      case 'abyssRift':
        return state.time >= 180 ? 10 : 0;
      case 'scavengerSupport':
        return state.time >= 180 && hasWeapon('scavengerCrown') ? 10 : 0;
      case 'scorchingSun':
        return 15;
      case 'bloodAltar':
        return 20;
      case 'bloodMoon':
        if (state.time < 180) return 0;
        return background === 'abyss' ? 25 : 3;
      case 'meteorShower':
        return background === 'none' ? 25 : 3;
      case 'merchant':
        return state.progress.currency >= 50 ? 25 : 0;
      case 'windyDay':
        return 15;
      case 'activationPool':
        if (state.time < 180 || eventState.checks <= 6) return 0;
        return background === 'abyss' ? 25 : 5;
      default:
        return 0;
    }
  }

  function startRandomEvent() {
    const eventState = state.eventState;
    if (!eventState || eventState.active) return false;
    if (state.player && state.player.relicIds && state.player.relicIds.includes('peacefulEra')) return false;
    const candidates = EVENT_DEFS
      .map((def) => ({ def, weight: getEventWeight(def.id) }))
      .filter((entry) => entry.weight > 0);
    if (candidates.length === 0) return false;
    const total = candidates.reduce((sum, entry) => sum + entry.weight, 0);
    let roll = gameRandom() * total;
    let picked = candidates[candidates.length - 1].def;
    for (const entry of candidates) {
      roll -= entry.weight;
      if (roll <= 0) {
        picked = entry.def;
        break;
      }
    }
    eventState.spawned += 1;
    eventState.seen.push(picked.id);
    startEvent(picked);
    return true;
  }

  function startEvent(def) {
    const eventState = state.eventState;
    if (!eventState || eventState.active) return;
    if (eventState.rift && !eventState.rift.dead && eventState.rift.lingerTimer > 0) return;
    const active = {
      id: def.id,
      name: def.name,
      desc: def.desc,
      duration: def.duration,
      timeLeft: def.duration,
      data: {}
    };
    eventState.active = active;
    eventState.sands = [];
    eventState.rift = null;
    eventState.merchant = null;
    eventState.meteors = [];
    eventState.wind = null;
    eventState.sunTick = 0;

    if (def.id === 'slimeCloud') {
      active.data.spawnTimer = 0;
    } else if (def.id === 'sandstorm') {
      active.data.rewardApplied = false;
      for (let i = 0; i < 2; i += 1) {
        let point = null;
        for (let attempt = 0; attempt < 30; attempt += 1) {
          const candidate = randomWorldPoint(4);
          if (state.player && dist2(candidate.x, candidate.y, state.player.x, state.player.y) < 16) continue;
          if (eventState.sands.some((sand) => dist2(candidate.x, candidate.y, sand.x, sand.y) < 36)) continue;
          point = candidate;
          break;
        }
        point = point || randomWorldPoint(4);
        eventState.sands.push({
          x: point.x,
          y: point.y,
          r: 1,
          maxR: 5,
          vx: Math.cos(gameRandom() * Math.PI * 2) * (0.4 + gameRandom() * 0.6),
          vy: Math.sin(gameRandom() * Math.PI * 2) * (0.4 + gameRandom() * 0.6)
        });
      }
    } else if (def.id === 'abyssRift') {
      spawnAbyssRift();
    } else if (def.id === 'scavengerSupport') {
      const baseAngle = gameRandom() * Math.PI * 2;
      for (let i = 0; i < 2; i += 1) {
        const angle = baseAngle + i * Math.PI;
        spawnScavengerMonkey({
          x: clamp(state.player.x + Math.cos(angle) * 1.3, 1, WORLD.w - 1),
          y: clamp(state.player.y + Math.sin(angle) * 1.3, 1, WORLD.h - 1)
        });
      }
    } else if (def.id === 'bloodAltar') {
      const point = {
        x: WORLD.w / 2 + (gameRandom() - 0.5) * 30,
        y: WORLD.h / 2 + (gameRandom() - 0.5) * 30
      };
      eventState.altar = {
        x: clamp(point.x, 2, WORLD.w - 2),
        y: clamp(point.y, 2, WORLD.h - 2),
        r: 1.15,
        progress: 0,
        used: false
      };
    } else if (def.id === 'bloodMoon') {
      // 仅靠事件状态驱动刷怪与掉落倍率。
    } else if (def.id === 'meteorShower') {
      active.data.spawnTimer = 0;
    } else if (def.id === 'merchant') {
      spawnMerchant();
    } else if (def.id === 'windyDay') {
      const angle = gameRandom() * Math.PI * 2;
      const magnitude = 0.6 + gameRandom() * 0.5;
      eventState.wind = {
        vx: Math.cos(angle) * magnitude,
        vy: Math.sin(angle) * magnitude,
        angle,
        magnitude
      };
    } else if (def.id === 'activationPool') {
      active.data.spawnTimer = 0;
      active.data.spawned = 0;
    }

    if (window.GameAudio) GameAudio.setEventMusic(def.id);
    showRunNotice(`随机事件：${def.name}`, '#ffd27a', 3, true);
  }

  function finishEvent() {
    const eventState = state.eventState;
    if (!eventState || !eventState.active) return;
    const active = eventState.active;
    if (active.id === 'sandstorm' && !active.data.rewardApplied) {
      active.data.rewardApplied = true;
      if (state.player) {
        state.player.moveSpeedMultiplier += 0.1;
        showRunNotice('获得沙之力：本局移速 +10%', '#8fffc4', 3);
      }
    }
    if (active.id === 'abyssRift' && eventState.rift && !eventState.rift.dead) {
      eventState.rift.dead = true;
      eventState.rift.hp = 0;
    }
    if (active.id === 'merchant') eventState.merchant = null;
    if (active.id === 'meteorShower') eventState.meteors = [];
    if (active.id === 'windyDay') eventState.wind = null;
    if (active.id === 'sandstorm') eventState.sands = [];
    if (active.id === 'abyssRift') eventState.rift = null;
    eventState.active = null;
    if (window.GameAudio) GameAudio.setEventMusic(null);
    setHidden(ui.eventStatus, true);
  }

  function spawnAbyssRift() {
    const player = state.player;
    if (!player) return;
    let point = null;
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const candidate = randomWorldPoint(3);
      if (dist2(candidate.x, candidate.y, player.x, player.y) >= 100) {
        point = candidate;
        break;
      }
    }
    if (!point) point = randomWorldPoint(3);
    const hp = state.difficulty === 'hard' ? 300 : state.difficulty === 'extreme' ? 400 : 200;
    const rift = {
      id: nextEntityId++,
      type: 'eventRift',
      name: '深渊裂隙',
      x: point.x,
      y: point.y,
      r: 1.35,
      baseR: 1.35,
      hp,
      maxHp: hp,
      damage: 0,
      baseDamage: 0,
      speed: 0,
      baseSpeed: 0,
      speedMultiplier: 1,
      isRift: true,
      noLoot: true,
      noKillExp: true,
      dead: false,
      hitFlash: 0,
      contactRadius: 0,
      lingerTimer: 0
    };
    state.enemies.push(rift);
    state.eventState.rift = rift;
    state.eventState.active.data.spawnTimer = 0;
    showRunNotice('深渊裂隙出现：击杀它可获得生命上限奖励', '#d8a8ff', 4);
  }

  function completeAbyssRift(rift) {
    if (!rift || rift.dead) return;
    rift.hp = 0;
    rift.dead = true;
    if (state.player) {
      state.player.maxHp += 10;
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + 10);
      addDamageNumber(state.player.x, state.player.y - 0.9, '生命上限 +10', '#8fffc4', 1.2);
    }
    showRunNotice('深渊裂隙已关闭：生命上限 +10', '#8fffc4', 4);
    if (state.eventState) state.eventState.rift = null;
    finishEvent();
  }

  function spawnMerchant() {
    const player = state.player;
    const angle = gameRandom() * Math.PI * 2;
    const distance = 5 + gameRandom() * 3;
    const point = {
      x: clamp((player ? player.x : WORLD.w / 2) + Math.cos(angle) * distance, 3, WORLD.w - 3),
      y: clamp((player ? player.y : WORLD.h / 2) + Math.sin(angle) * distance, 3, WORLD.h - 3)
    };
    const offerPool = [
      { id: 'heal', label: '回复10HP', cost: 10, kind: 'heal' },
      { id: 'currencyHp', label: '+10币', cost: 0, kind: 'currencyHp', hpCost: 20 },
      { id: 'currencyMaxHp', label: '+10币', cost: 0, kind: 'currencyMaxHp', maxHpCost: 10 },
      { id: 'blessing', label: '祝福', cost: 10, kind: 'blessing' },
      { id: 'proficiency', label: '武器熟练+100', cost: 10, kind: 'proficiency' },
      { id: 'speed', label: '移速+10%', cost: 20, kind: 'speed' },
      { id: 'slowSpawn', label: '刷怪间隔×1.1', cost: 10, kind: 'slowSpawn' },
      { id: 'fastSpawn', label: '刷怪间隔×0.9', cost: 10, kind: 'fastSpawn' }
    ];
    for (let i = offerPool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(gameRandom() * (i + 1));
      [offerPool[i], offerPool[j]] = [offerPool[j], offerPool[i]];
    }
    const offers = offerPool.slice(0, 3).map((offer, index) => {
      const blessingId = offer.kind === 'blessing'
        ? BLESSINGS[Math.floor(gameRandom() * BLESSINGS.length)].id
        : null;
      return {
        ...offer,
        index,
        x: point.x + (index - 1) * 1.8,
        y: point.y + 1.8,
        progress: 0,
        sold: false,
        blessingId,
        label: blessingId ? `祝福:${getBlessingById(blessingId).name}` : offer.label
      };
    });
    state.eventState.merchant = { x: point.x, y: point.y, r: 1.1, offers };
    showRunNotice('商队出现：站在商品上 2 秒购买', '#ffd27a', 4);
  }

  function updateEventFlyers(dt) {
    const eventState = state.eventState;
    if (!eventState) return;
    for (const flyer of eventState.flyers) {
      if (flyer.dead) continue;
      flyer.landTimer -= dt;
      flyer.x += (flyer.vx || 0) * dt;
      if (flyer.x < -0.5 || flyer.x > WORLD.w + 0.5) {
        flyer.landTimer = Math.min(flyer.landTimer, 0.1);
      }
      if (flyer.landTimer <= 0) {
        flyer.dead = true;
        flyer.x = clamp(flyer.x, 1, WORLD.w - 1);
        if (flyer.kind === 'wallet') {
          eventState.wallets.push({
            x: flyer.x,
            y: flyer.y,
            r: 0.34,
            value: 2,
            life: 35,
            dead: false
          });
        } else {
          spawnEnemy('slime', flyer.x, flyer.y, true);
        }
        addEffect({
          kind: 'ring',
          x: flyer.x,
          y: flyer.y,
          r: 0.6,
          life: 0.3,
          maxLife: 0.3,
          color: flyer.kind === 'wallet' ? '#ffe08a' : '#a8f0b9'
        });
      }
    }
    eventState.flyers = eventState.flyers.filter((flyer) => !flyer.dead);
  }

  function updateEventWallets(dt) {
    const eventState = state.eventState;
    const player = state.player;
    if (!eventState) return;
    for (const wallet of eventState.wallets) {
      if (wallet.dead) continue;
      wallet.life -= dt;
      if (wallet.life <= 0) {
        wallet.dead = true;
        continue;
      }
      if (player && dist2(player.x, player.y, wallet.x, wallet.y) <= (player.r + wallet.r) ** 2) {
        state.progress.currency += wallet.value;
        wallet.dead = true;
        addDamageNumber(wallet.x, wallet.y - 0.5, `社区货币 +${wallet.value}`, '#ffe08a', 1);
      }
    }
    eventState.wallets = eventState.wallets.filter((wallet) => !wallet.dead);
  }

  function updateSlimeCloud(dt) {
    const active = getActiveEvent();
    const eventState = state.eventState;
    if (!active || active.id !== 'slimeCloud' || !eventState) return;
    active.data.spawnTimer -= dt * getLowEnemySpawnRateMultiplier();
    while (active.data.spawnTimer <= 0 && active.timeLeft > 0) {
      active.data.spawnTimer += 2;
      const viewScale = getViewScale();
      const halfWidth = ui.width / (2 * viewScale);
      const halfHeight = ui.height / (2 * viewScale);
      for (let i = 0; i < 4; i += 1) {
        const side = gameRandom() < 0.5 ? -1 : 1;
        const flyer = {
          kind: gameRandom() < 0.8 ? 'slime' : 'wallet',
          x: clamp(state.camera.x + side * (halfWidth + 0.6), 1, WORLD.w - 1),
          y: clamp(state.camera.y + (gameRandom() - 0.5) * halfHeight * 2, 1, WORLD.h - 1),
          vx: side === 1 ? -1 : 1,
          r: 0.35,
          landTimer: 2 + gameRandom() * 18,
          dead: false
        };
        eventState.flyers.push(flyer);
      }
    }
  }

  function findActivationSpawnPoint(player) {
    const minDistanceSq = ACTIVATION_POOL_SPAWN_DISTANCE ** 2;
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const point = randomWorldPoint(2);
      if (dist2(point.x, point.y, player.x, player.y) >= minDistanceSq) return point;
    }
    const corners = [
      { x: 2, y: 2 },
      { x: WORLD.w - 2, y: 2 },
      { x: 2, y: WORLD.h - 2 },
      { x: WORLD.w - 2, y: WORLD.h - 2 }
    ];
    let farthest = null;
    let farthestDistance = 0;
    for (const corner of corners) {
      const distance = dist2(corner.x, corner.y, player.x, player.y);
      if (distance >= minDistanceSq && distance > farthestDistance) {
        farthest = corner;
        farthestDistance = distance;
      }
    }
    return farthest;
  }

  function updateActivationPool(dt) {
    const active = getActiveEvent();
    const player = state.player;
    if (!active || active.id !== 'activationPool' || !player) return;
    active.data.spawnTimer = (active.data.spawnTimer || 0) - dt;
    while (active.data.spawnTimer <= 0 && active.timeLeft > 0) {
      active.data.spawnTimer += ACTIVATION_POOL_SPAWN_INTERVAL;
      if (state.enemies.length >= getSpawnCap()) continue;
      const point = findActivationSpawnPoint(player);
      if (!point) continue;
      const enemy = spawnEnemy('activationFactor', point.x, point.y);
      if (!enemy) continue;
      active.data.spawned = (active.data.spawned || 0) + 1;
      addEffect({
        kind: 'ring',
        x: point.x,
        y: point.y,
        r: 0.9,
        life: 0.35,
        maxLife: 0.35,
        color: '#ff8fbd'
      });
    }
  }

  function updateSandstorm(dt) {
    const active = getActiveEvent();
    const eventState = state.eventState;
    if (!active || active.id !== 'sandstorm' || !eventState || eventState.sands.length === 0) return;
    const player = state.player;
    const creations = [
      ...(state.player && state.player.rabbits ? state.player.rabbits : []),
      ...state.monkeys,
      ...state.chimeras,
      state.vulture,
      state.undeadGuard
    ].filter(Boolean);
    for (const sand of eventState.sands) {
      sand.r = Math.min(5, sand.r + dt * 0.2);
      sand.x = clamp(sand.x + sand.vx * dt, sand.r, WORLD.w - sand.r);
      sand.y = clamp(sand.y + sand.vy * dt, sand.r, WORLD.h - sand.r);
      if (sand.x <= sand.r || sand.x >= WORLD.w - sand.r) sand.vx *= -1;
      if (sand.y <= sand.r || sand.y >= WORLD.h - sand.r) sand.vy *= -1;
      if (player && dist2(player.x, player.y, sand.x, sand.y) <= (sand.r + 0.5) ** 2) {
        const dx = sand.x - player.x;
        const dy = sand.y - player.y;
        const distance = Math.hypot(dx, dy) || 1;
        player.x = clamp(player.x + (dx / distance) * dt * 1.1, player.r, WORLD.w - player.r);
        player.y = clamp(player.y + (dy / distance) * dt * 1.1, player.r, WORLD.h - player.r);
      }
      for (const enemy of state.enemies) {
        if (enemy.dead || enemy.isRift) continue;
        if (dist2(enemy.x, enemy.y, sand.x, sand.y) > (sand.r + enemy.r) ** 2) continue;
        const dx = sand.x - enemy.x;
        const dy = sand.y - enemy.y;
        const distance = Math.hypot(dx, dy) || 1;
        enemy.x = clamp(enemy.x + (dx / distance) * dt * 0.8, enemy.r, WORLD.w - enemy.r);
        enemy.y = clamp(enemy.y + (dy / distance) * dt * 0.8, enemy.r, WORLD.h - enemy.r);
      }
      for (const creation of creations) {
        if (creation.dead || creation.x === undefined) continue;
        if (dist2(creation.x, creation.y, sand.x, sand.y) > (sand.r + (creation.r || 0.3)) ** 2) continue;
        const dx = sand.x - creation.x;
        const dy = sand.y - creation.y;
        const distance = Math.hypot(dx, dy) || 1;
        creation.x = clamp(creation.x + (dx / distance) * dt * 0.7, 0.3, WORLD.w - 0.3);
        creation.y = clamp(creation.y + (dy / distance) * dt * 0.7, 0.3, WORLD.h - 0.3);
      }
    }
  }

  function updateAbyssRift(dt) {
    const active = getActiveEvent();
    const eventState = state.eventState;
    if (!active || active.id !== 'abyssRift' || !eventState || !eventState.rift) return;
    const rift = eventState.rift;
    if (rift.dead) {
      finishEvent();
      return;
    }
    active.data.spawnTimer -= dt * getLowEnemySpawnRateMultiplier();
    while (active.data.spawnTimer <= 0 && active.timeLeft > 0) {
      active.data.spawnTimer += 1.2;
      const elite = gameRandom() < 0.04 && ALL_ELITE_ENEMY_IDS.length > 0;
      const pool = elite ? ALL_ELITE_ENEMY_IDS : ALL_NORMAL_ENEMY_IDS;
      for (let i = 0; i < 2; i += 1) {
        const type = pool[Math.floor(gameRandom() * pool.length)];
        const angle = gameRandom() * Math.PI * 2;
        const distance = gameRandom() * 2;
        const x = clamp(rift.x + Math.cos(angle) * distance, 1, WORLD.w - 1);
        const y = clamp(rift.y + Math.sin(angle) * distance, 1, WORLD.h - 1);
        spawnEnemy(type, x, y, true);
      }
    }
  }

  function updateAbyssRiftLinger(dt) {
    const eventState = state.eventState;
    if (!eventState) return;
    const rift = eventState.rift;
    if (!rift || rift.dead || !(rift.lingerTimer > 0)) return;
    rift.lingerTimer = Math.max(0, rift.lingerTimer - dt);
    if (rift.lingerTimer <= 0) {
      rift.hp = 0;
      rift.dead = true;
      eventState.rift = null;
      showRunNotice('深渊裂隙已消散', '#d8a8ff', 3);
    }
  }

  function updateBloodAltar(dt) {
    const eventState = state.eventState;
    if (!eventState || !eventState.altar) return;
    if (state.time >= getLevelConfig().boss.time) return;
    const altar = eventState.altar;
    if (altar.used) return;
    const player = state.player;
    if (!player) return;
    if (dist2(player.x, player.y, altar.x, altar.y) <= (altar.r + player.r) ** 2) {
      altar.progress += dt;
      if (altar.progress >= 5) {
        altar.progress = 5;
        altar.used = true;
        state.eventBossHpMultiplier = Math.max(1.25, state.eventBossHpMultiplier);
        showRunNotice('鲜血祭坛生效：BOSS 生命上限 +25%', '#ff9b8a', 4);
        openBlessingSelect(3);
      }
    } else {
      altar.progress = Math.max(0, altar.progress - dt * 1.5);
    }
  }

  function purchaseMerchantOffer(offer) {
    const player = state.player;
    if (!player || offer.sold) return false;
    const currency = state.progress.currency;
    if (offer.kind !== 'currencyHp' && offer.kind !== 'currencyMaxHp' && currency < offer.cost) return false;
    if (offer.kind === 'heal') {
      if (player.hp >= player.maxHp) return false;
      player.hp = Math.min(player.maxHp, player.hp + 10);
      state.progress.currency -= offer.cost;
    } else if (offer.kind === 'currencyHp') {
      if (player.hp <= 20) return false;
      player.hp -= 20;
      state.progress.currency += 10;
    } else if (offer.kind === 'currencyMaxHp') {
      if (player.maxHp <= 20 || player.hp <= 10) return false;
      player.maxHp -= 10;
      player.hp = Math.min(player.hp, player.maxHp);
      state.progress.currency += 10;
    } else if (offer.kind === 'blessing') {
      if (state.progress.currency < offer.cost) return false;
      state.progress.currency -= offer.cost;
      applyBlessing(offer.blessingId);
    } else if (offer.kind === 'proficiency') {
      if (state.progress.currency < offer.cost) return false;
      state.progress.currency -= offer.cost;
      gainAllWeaponProficiency(100);
      showRunNotice('武器熟练度 +100', '#8fffc4', 3);
    } else if (offer.kind === 'speed') {
      if (state.progress.currency < offer.cost) return false;
      state.progress.currency -= offer.cost;
      player.moveSpeedMultiplier += 0.1;
      showRunNotice('本局移速 +10%', '#8fffc4', 3);
    } else if (offer.kind === 'slowSpawn') {
      if (state.progress.currency < offer.cost) return false;
      state.progress.currency -= offer.cost;
      state.runSpawnIntervalMultiplier *= 1.1;
      showRunNotice('本局刷怪间隔 ×1.1', '#8fffc4', 3);
    } else if (offer.kind === 'fastSpawn') {
      if (state.progress.currency < offer.cost) return false;
      state.progress.currency -= offer.cost;
      state.runSpawnIntervalMultiplier *= 0.9;
      showRunNotice('本局刷怪间隔 ×0.9', '#ffd27a', 3);
    }
    offer.sold = true;
    return true;
  }

  function updateMerchant(dt) {
    const active = getActiveEvent();
    const eventState = state.eventState;
    if (!active || active.id !== 'merchant' || !eventState || !eventState.merchant) return;
    const player = state.player;
    if (!player) return;
    const merchant = eventState.merchant;
    for (const offer of merchant.offers) {
      if (offer.sold) continue;
      if (dist2(player.x, player.y, offer.x, offer.y) <= (0.65 + player.r) ** 2) {
        offer.progress += dt;
        if (offer.progress >= 2) {
          if (purchaseMerchantOffer(offer)) {
            addDamageNumber(offer.x, offer.y - 0.7, '已购买', '#ffe08a', 1);
          } else {
            offer.progress = 0;
          }
        }
      } else {
        offer.progress = Math.max(0, offer.progress - dt * 2);
      }
    }
    if (merchant.offers.every((offer) => offer.sold)) finishEvent();
  }

  function updateMeteorShower(dt) {
    const active = getActiveEvent();
    const eventState = state.eventState;
    if (!active || active.id !== 'meteorShower' || !eventState) return;
    active.data.spawnTimer -= dt;
    while (active.data.spawnTimer <= 0 && active.timeLeft > 0) {
      active.data.spawnTimer += 0.5;
      for (let i = 0; i < 2; i += 1) {
        eventState.meteors.push({
          x: 2 + gameRandom() * (WORLD.w - 4),
          y: 2 + gameRandom() * (WORLD.h - 4),
          r: 1.2 + gameRandom() * 1.2,
          delay: 2,
          impacted: false,
          dead: false,
          life: 0.3
        });
      }
    }
    for (const meteor of eventState.meteors) {
      if (meteor.dead) continue;
      meteor.delay -= dt;
      if (meteor.delay <= 0 && !meteor.impacted) {
        meteor.impacted = true;
        for (const enemy of state.enemies) {
          if (enemy.dead || enemy.isRift) continue;
          if (dist2(enemy.x, enemy.y, meteor.x, meteor.y) <= (meteor.r + enemy.r) ** 2) {
            damageEnemy(enemy, 40, 'physical', true, 'eventMeteor');
          }
        }
        if (state.player && dist2(state.player.x, state.player.y, meteor.x, meteor.y) <= (meteor.r + state.player.r) ** 2) {
          damagePlayer(5, 'true', true);
        }
        forEachPlayerSideUnitInRadius(meteor.x, meteor.y, meteor.r, (kind, ref) => {
          if (kind === 'player') return;
          damagePlayerSideUnit(kind, ref, 5, 'true');
        });
        addEffect({
          kind: 'ring',
          x: meteor.x,
          y: meteor.y,
          r: meteor.r,
          life: 0.35,
          maxLife: 0.35,
          color: '#ffb36b'
        });
      }
      if (meteor.impacted) {
        meteor.life -= dt;
        if (meteor.life <= 0) meteor.dead = true;
      }
    }
    eventState.meteors = eventState.meteors.filter((meteor) => !meteor.dead);
  }

  function updateEventSystem(dt) {
    const eventState = state.eventState;
    if (!eventState) return;
    updateEventFlyers(dt);
    updateEventWallets(dt);
    updateBloodAltar(dt);
    updateAbyssRiftLinger(dt);
    if (state.mode !== 'playing') return;
    const active = eventState.active;
    if (active) {
      active.timeLeft -= dt;
      if (active.id === 'slimeCloud') updateSlimeCloud(dt);
      if (active.id === 'sandstorm') updateSandstorm(dt);
      if (active.id === 'abyssRift') updateAbyssRift(dt);
      if (active.id === 'merchant') updateMerchant(dt);
      if (active.id === 'meteorShower') updateMeteorShower(dt);
      if (active.id === 'activationPool') updateActivationPool(dt);
      if (active.id === 'scorchingSun') {
        active.data.tick = (active.data.tick || 0) + dt;
        while (active.data.tick >= 1) {
          active.data.tick -= 1;
          for (const enemy of state.enemies) {
            if (enemy.dead || enemy.isRift) continue;
            damageEnemy(enemy, 2, 'energy', false, 'eventSun', { dot: true });
          }
        }
      }
      if (state.mode !== 'playing') return;
      if (active.timeLeft <= 0) {
        if (
          active.id === 'abyssRift'
          && eventState.rift
          && !eventState.rift.dead
        ) {
          active.timeLeft = 0;
          eventState.rift.lingerTimer = 20;
          eventState.active = null;
          if (window.GameAudio) GameAudio.setEventMusic(null);
          showRunNotice('深渊裂隙召唤结束：裂隙余留20秒', '#d8a8ff', 3);
          return;
        }
        finishEvent();
      }
    }
    if (!state.eventState || state.mode !== 'playing') return;
    const bossTime = getLevelConfig().boss.time;
    if (state.time >= bossTime) {
      if (state.eventState.altar) state.eventState.altar = null;
      if (state.eventState.active) finishEvent();
      return;
    }
    if (state.eventState.active) return;
    if (state.eventState.checks >= EVENT_CHECK_COUNT) return;
    if (state.time < state.eventState.nextCheck) return;
    state.eventState.checks += 1;
    state.eventState.nextCheck += EVENT_CHECK_INTERVAL;
    const checkNumber = state.eventState.checks;
    const probability = clamp(
      0.1 + 0.5 * (checkNumber / EVENT_CHECK_COUNT) - 0.15 * state.eventState.spawned,
      0,
      1
    );
    if (gameRandom() < probability) startRandomEvent();
  }

  function update(dt) {
    if (state.mode !== 'playing') return;

    state.time += dt;
    state.frameId += 1;

    updateEventSystem(dt);
    if (state.mode !== 'playing') return;

    updatePlayer(dt);
    updatePorcelainDisc(dt);
    updatePineappleSlices(dt);
    updateRuins(dt);
    updateProficiencyTimer(dt);
    updateRelicEffects(dt);
    updateWeapons(dt);
    updatePsychicStrings(dt);
    updateDramaPuppet(dt);
    updateAromaVortex(dt);
    updateMushroomClusters(dt);
    updateMushroomForests(dt);
    updateEnergyTowers(dt);
    updateSpawner(dt);
    updateSpiderWebs(dt);
    updateForestRoots(dt);
    updateEnemies(dt);
    updateElementLink(dt);
    updateDeathKnifeExecutions(dt);
    updateIceSpikeFields(dt);
    updateClones(dt);
    updateTraps(dt);
    updateMines();
    updateRods(dt);
    updateGravityFields(dt);
    updateEnemyPulls(dt);
    updateEnemyAfterimages(dt);
    updateFruits(dt);
    updateCandies(dt);
    updatePatches(dt);
    updateSacs(dt);
    updateStickyBalls(dt);
    updateLaunchers(dt);
    updateUndeadGuard(dt);
    updateGrenades(dt);
    updateBalloons(dt);
    updateBalloonBursts(dt);
    updateEnemyProjectiles(dt);
    updatePlayerProjectiles(dt);
    updateDinnerHazards(dt);
    updateBurns(dt);
    updateBombs(dt);
    if (window.GameAudio) GameAudio.setBombMusic(state.bombs, state.player);
    updateBulletScreenEffects(dt);
    updateDamageNumbers(dt);
    updateDanmaku(dt);
    updateEnemyFragments(dt);
    updateEffects(dt);
    updateCamera();

    state.shake = Math.max(0, state.shake - dt * 1.5);
    state.hitFlash = Math.max(0, state.hitFlash - dt * 4);
    state.noticeTimer = Math.max(0, state.noticeTimer - dt);
    if (state.noticeTimer <= 0 && state.noticeQueue.length > 0) {
      const next = state.noticeQueue.shift();
      state.noticeText = next.text;
      state.noticeColor = next.color;
      state.noticeTimer = next.duration;
    }

    if (state.player) {
      if (
        state.mode === 'playing' &&
        state.player.hp > 0 &&
        state.player.hp < state.player.lastHp - 0.0001
      ) {
        triggerBloodGlory();
      }
      state.player.lastHp = state.player.hp;
      tryFruitBag(state.player.hp);
    }
    if (state.player && state.player.hp <= 0 && state.mode === 'playing') {
      endRun(false);
    }
  }

  function loop(now) {
    const rawDt = (now - lastFrame) / 1000;
    lastFrame = now;
    const frameDt = Math.min(rawDt, 0.1);

    state.fpsFrames += 1;
    state.fpsTime += frameDt;
    if (state.fpsTime >= 0.5) {
      state.fps = state.fpsFrames / state.fpsTime;
      state.fpsFrames = 0;
      state.fpsTime = 0;
    }

    if (!debugSimPaused && state.mode === 'playing') {
      state.acc += frameDt;
      let steps = 0;
      while (state.acc >= FIXED_DT && steps < 5) {
        update(FIXED_DT);
        state.acc -= FIXED_DT;
        steps += 1;
      }
      if (steps === 5) state.acc = 0;
    } else if (!debugSimPaused && state.mode === 'menu' && menuDemo) {
      state.acc += frameDt;
      let steps = 0;
      while (state.acc >= FIXED_DT && steps < 3) {
        updateMenuDemo(FIXED_DT);
        state.acc -= FIXED_DT;
        steps += 1;
      }
      if (steps === 3) state.acc = 0;
      if (menuDemo && menuDemo.restart && canRestartMenuDemo()) startMenuDemo();
    }

    render();
    updateHud();
    updateDebug();
    requestAnimationFrame(loop);
  }

  // ============================================================
  // HUD
  // ============================================================

  function getWeaponSwitchCooldownDuration(weapon) {
    switch (weapon.id) {
      case 'arcane':
      case 'poisonBow':
      case 'experienceScroll':
      case 'gravityBook':
      case 'focusGauntlet':
        return 1;
      case 'flameCart':
        return 2;
      case 'immortalSword':
      case 'fruitStaff':
        return 1;
      default:
        return 0;
    }
  }

  function getWeaponActiveCooldownDuration(weapon) {
    switch (weapon.id) {
      case 'rabbit':
        return 16;
      case 'piranha':
        return 1;
      case 'iceBurst':
        return 30;
      case 'shadowSpear':
        return weapon.level >= 2 ? 16 : 20;
      case 'banana':
        return 15;
      case 'evilEntangle':
        return weapon.level >= 1 ? 25 : 30;
      case 'forestBoots':
        return 25;
      case 'bloodKnife':
        return 10;
      case 'cheatCode':
        return 20;
      case 'colorCandy':
        return 20;
      case 'stickyGrenade':
        return 45;
      case 'balloonPump':
        return 30;
      case 'starStaff':
        return weapon.level >= 1 ? 25 : 30;
      case 'bloodGlory':
        return 15;
      case 'scavengerCrown':
        return 30;
      case 'outlawShotgun':
        return 10;
      case 'baseballBat':
        return weapon.level >= 2 ? 3 : 4;
      case 'chimera':
        return 8;
      case 'corruptedMushroom':
        return 6;
      case 'oscillationSafe':
        return 20;
      case 'waterShuriken':
        return 20;
      case 'shardPlate':
        return weapon.level >= 2 ? 12 : 15;
      case 'aromaTornado':
        return weapon.level >= 1 ? 25 : 30;
      case 'doubleDrama':
        return weapon.level >= 1 ? 25 : 30;
      case 'psychicBow':
        return 25;
      case 'missingNo':
        return 100;
      case 'starCoreArmor':
        return weapon.level >= 3 ? 3 : 5;
      case 'iceFireTome':
        return 1;
      case 'iceWhisper':
        return 1.2
      case 'frostCannon':
        return 0.5;
      default:
        return 0;
    }
  }

  function getWeaponSkillCooldownInfo(weapon) {
    if (!weapon || !weapon.activeUnlocked || weapon.noActive || weapon.activeUnlockLevel >= 99) {
      return { ratio: 1, remaining: 0 };
    }
    const switchDuration = getWeaponSwitchCooldownDuration(weapon);
    if (switchDuration > 0) {
      const remaining = weapon.id === 'flameCart'
        ? Math.max(0, weapon.cartSwitchCooldown || 0)
        : Math.max(0, weapon.switchCooldown || 0);
      return { ratio: 1 - clamp(remaining / switchDuration, 0, 1), remaining };
    }
    const duration = getWeaponActiveCooldownDuration(weapon);
    if (duration > 0) {
      const remaining = Math.max(0, weapon.activeCooldown || 0);
      return { ratio: 1 - clamp(remaining / duration, 0, 1), remaining };
    }
    return { ratio: 1, remaining: 0 };
  }

  function updateHud() {
    if (state.mode === 'menu' || !state.player) return;
    const player = state.player;
    if (window.GameAudio) {
      GameAudio.setLowHp(player.hp > 0 && player.hp / player.maxHp < 0.3);
    }

    ui.hpFill.style.width = `${clamp(player.hp / player.maxHp, 0, 1) * 100}%`;
    ui.hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}${player.goldenHp > 0 ? ` +${player.goldenHp}金` : ''}${player.experienceShield > 0 ? ` +${Math.ceil(player.experienceShield)}盾` : ''}`;
    ui.staminaFill.style.width = `${clamp(player.stamina / player.staminaMax, 0, 1) * 100}%`;
    ui.staminaText.textContent = String(Math.round(player.stamina));
    const playerLevel = state.progress.level;
    const playerExp = playerLevel >= MAX_PLAYER_LEVEL ? 0 : state.progress.exp;
    const playerExpRequirement = getPlayerLevelRequirement(playerLevel);
    ui.playerLevel.textContent = `人物 Lv.${playerLevel}`;
    ui.expFill.style.width = `${playerLevel >= MAX_PLAYER_LEVEL ? 100 : clamp(playerExp / Math.max(1, playerExpRequirement), 0, 1) * 100}%`;
    ui.expText.textContent = playerLevel >= MAX_PLAYER_LEVEL
      ? '已满级'
      : `${formatNumber(playerExp)} / ${playerExpRequirement} XP`;
    setHidden(ui.upgradeReady, state.progress.pendingWeaponUnlocks <= 0);
    if (state.progress.pendingWeaponUnlocks > 0) {
      ui.upgradeReady.textContent = `升级待选 ${state.progress.pendingWeaponUnlocks}`;
    }
    if (state.activeRuin) {
      setHidden(ui.ruinStatus, false);
      ui.ruinStatus.textContent = `遗迹共鸣 ${state.activeRuin.progress.toFixed(1)} / ${RUIN_HOLD_TIME}s`;
    } else {
      setHidden(ui.ruinStatus, true);
    }
    const activeEvent = getActiveEvent();
    const lingeringRift = !activeEvent
      && state.eventState
      && state.eventState.rift
      && !state.eventState.rift.dead
      && state.eventState.rift.lingerTimer > 0;
    const persistentAltar = !activeEvent && !lingeringRift && state.eventState && state.eventState.altar;
    if (activeEvent || lingeringRift || persistentAltar) {
      setHidden(ui.eventStatus, false);
      if (activeEvent) {
        ui.eventStatusName.textContent = activeEvent.name;
        ui.eventStatusDesc.textContent = activeEvent.desc;
      } else if (lingeringRift) {
        ui.eventStatusName.textContent = '深渊裂隙';
        ui.eventStatusDesc.textContent = '召唤已结束';
      } else {
        ui.eventStatusName.textContent = '鲜血祭坛';
        ui.eventStatusDesc.textContent = '地图中央 | 站立 5 秒，增加 BOSS 生命上限换取祝福。';
      }
      let distanceText = '';
      const eventTarget = activeEvent
        ? activeEvent.id === 'bloodAltar'
          ? state.eventState.altar
          : activeEvent.id === 'merchant'
            ? state.eventState.merchant
            : activeEvent.id === 'abyssRift'
              ? state.eventState.rift
              : null
        : lingeringRift
          ? state.eventState.rift
          : state.eventState.altar;
      if (eventTarget && player) {
        const distance = Math.hypot(eventTarget.x - player.x, eventTarget.y - player.y);
        distanceText = ` · ${Math.ceil(distance)}m`;
      }
      ui.eventStatusTimer.textContent = activeEvent
        ? `${Math.max(0, Math.ceil(activeEvent.timeLeft))}s${distanceText}`
        : lingeringRift
          ? `${Math.ceil(state.eventState.rift.lingerTimer)}s${distanceText}`
          : `至BOSS${distanceText}`;
    } else {
      setHidden(ui.eventStatus, true);
    }
    if (state.noticeTimer > 0) {
      setHidden(ui.runToast, false);
      ui.runToast.textContent = state.noticeText;
      ui.runToast.style.color = state.noticeColor;
    } else {
      setHidden(ui.runToast, true);
    }
    ui.timer.textContent = formatTime(state.time);
    const level = getLevelConfig();
    const statuses = [];
    if (player.blindTimer > 0) statuses.push(`黑暗 ${Math.ceil(player.blindTimer)}s`);
    if (player.confusionTimer > 0) statuses.push(`混乱 ${Math.ceil(player.confusionTimer)}s`);
    const statusText = statuses.length > 0 ? ` · ${statuses.join(' / ')}` : '';
    ui.timerCaption.textContent = (state.time < LEVEL.bossTime
      ? `${level.name} · BOSS 将在 10:00 出现`
      : `${level.name} · BOSS 已出现，击败它`) + statusText;
    ui.kills.textContent = `击杀 ${state.kills}`;
    ui.damageTotal.textContent = `总伤 ${Math.round(state.damageDealt)}`;
    const boss = state.enemies.find((enemy) => enemy.isBoss && !enemy.dead);
    if (boss) {
      setHidden(ui.bossBar, false);
      ui.bossName.textContent = boss.name;
      ui.bossFill.style.width = `${clamp(boss.hp / boss.maxHp, 0, 1) * 100}%`;
    } else {
      setHidden(ui.bossBar, true);
    }
    const difficulty = DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;
    ui.difficultyBadge.textContent = difficulty.name;
    ui.difficultyBadge.className = state.difficulty === 'normal'
      ? 'difficulty-badge'
      : `difficulty-badge ${state.difficulty}`;
    const shownMoveSpeed = player.actualMoveSpeed || 0;
    ui.moveSpeed.textContent = `移速 ${shownMoveSpeed.toFixed(2)} m/s`;
    if (ui.touchMoveSpeed) {
      ui.touchMoveSpeed.textContent = ui.moveSpeed.textContent;
    }

    for (let i = 0; i < ui.weaponCards.length; i += 1) {
      const card = ui.weaponCards[i];
      const weapon = player.weapons[i];
      const skillCooldown = getWeaponSkillCooldownInfo(weapon);
      card.fill.style.width = `${skillCooldown.ratio * 100}%`;
      card.damage.textContent = `伤害 ${Math.round(state.damageByWeapon[weapon.id] || 0)}`;
      card.proficiency.textContent = `熟练 ${formatNumber(getWeaponProficiency(weapon.id))}/1200`;

      if (weapon.id === 'arcane' && weapon.activeUnlocked) {
        card.state.textContent = weapon.focusMode ? '专注' : '普通';
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'poisonBow' && weapon.activeUnlocked) {
        card.state.textContent = weapon.strongMode ? '强毒' : '普通';
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'immortalSword') {
        if (weapon.resting) {
          card.state.textContent = '静养';
          card.state.className = 'weapon-state ready';
        } else if (weapon.charged) {
          card.state.textContent = '蓄力完毕';
          card.state.className = 'weapon-state ready';
        } else if (weapon.chargeTimer > 0) {
          const chargeTime = weapon.level >= 2 ? 3 : 4;
          card.state.textContent = `蓄力 ${Math.ceil(chargeTime - weapon.chargeTimer)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '自动';
          card.state.className = 'weapon-state';
        }
      } else if (weapon.id === 'symbioticVulture') {
        const vulture = state.vulture;
        const target = vulture && vulture.targetId
          ? state.enemies.find((enemy) => enemy.id === vulture.targetId && !enemy.dead)
          : null;
        card.state.textContent = target ? '追击' : '待命';
        card.state.className = target ? 'weapon-state ready' : 'weapon-state';
      } else if (weapon.id === 'durianBox') {
        if (weapon.level >= 2) {
          card.state.textContent = DURIAN_TARGET_LABELS[weapon.durianMode] || '随机';
          card.state.className = 'weapon-state ready';
        } else {
          const maxStacks = state.enemies.reduce(
            (best, enemy) => Math.max(best, enemy.durianScentStacks || 0),
            0
          );
          card.state.textContent = maxStacks > 0 ? `气味 ${maxStacks}/3` : '自动投掷';
          card.state.className = maxStacks >= 2 ? 'weapon-state ready' : 'weapon-state';
        }
      } else if (weapon.id === 'frostCannon') {
        if (weapon.frostCharging) {
          card.state.textContent = `凝核 ${weapon.frostNuclei}/${frostNucleiCap(weapon.level)}`;
          card.state.className = weapon.frostNuclei >= 10 ? 'weapon-state ready' : 'weapon-state cooling';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${weapon.activeCooldown.toFixed(1)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '按住蓄力';
          card.state.className = 'weapon-state';
        }
      } else if (weapon.id === 'outlawShotgun') {
        const medals = outlawMedals();
        if (weapon.level >= 3 && weapon.outlawPierceReady) {
          card.state.textContent = '贯穿就绪';
          card.state.className = 'weapon-state ready';
        } else if (weapon.level >= 3 && weapon.activeCooldown > 0) {
          card.state.textContent = `贯穿 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = `弹丸数 ${10 + medals}`;
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'baseballBat') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `冷却 ${Math.ceil(weapon.activeCooldown)}s`
          : '击飞就绪';
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.noActive) {
        if (weapon.id === 'deathDice') {
          card.state.textContent = player.diceShield
            ? '骰盾'
            : weapon.lastRoll > 0
              ? `骰子 ${weapon.lastRoll}`
              : '等待投掷';
          card.state.className = player.diceShield ? 'weapon-state ready' : 'weapon-state';
        } else if (weapon.id === 'mudRoller') {
          card.state.textContent = '弹射';
          card.state.className = 'weapon-state';
        } else {
          card.state.textContent = '无主动';
          card.state.className = 'weapon-state';
        }
      } else if (!weapon.activeUnlocked) {
        if (weapon.id === 'iceSpikeGun') {
          card.state.textContent = '自动';
        } else if (weapon.id === 'stickyGrenade') {
          card.state.textContent = '自动粘雷';
        } else {
          card.state.textContent = '主动锁';
        }
        card.state.className = 'weapon-state';
      } else if (weapon.id === 'rabbit') {
        if (weapon.activeTimer > 0) {
          card.state.textContent = '撕咬';
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'springTrap') {
        if (weapon.placeTimer > 0) {
          card.state.textContent = `布置 ${Math.ceil(weapon.placeTimer)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '放置预备';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'piranha') {
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else if (weapon.targetId) {
          card.state.textContent = `咬痕 ${weapon.stacks}`;
          card.state.className = 'weapon-state ready';
        } else {
          card.state.textContent = '重新锁定';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'musicBomb') {
        const maxBombs = getMusicBombStorageMax(weapon.level);
        card.state.textContent = `炸弹 ${weapon.bombs}/${maxBombs}`;
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'thermalGun') {
        card.state.textContent = `热量 ${Math.round(weapon.heat)}`;
        card.state.className = weapon.heat >= 200 ? 'weapon-state ready' : 'weapon-state';
      } else if (weapon.id === 'spikeMine') {
        if (weapon.level >= 2) {
          card.state.textContent = `备用 ${weapon.spareMines}/2`;
        } else if (weapon.prepTimer > 0) {
          card.state.textContent = `布置 ${Math.ceil(weapon.prepTimer)}s`;
        } else {
          card.state.textContent = '布置预备';
        }
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'gravityBook') {
        card.state.textContent = weapon.fastMode && weapon.level >= 1 ? '高速随机' : '锁定最强';
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'experienceScroll') {
        card.state.textContent = weapon.growthMode ? `成长 经验球 ${weapon.orbs}`: `经验球 ${weapon.orbs}`;
        card.state.className = weapon.growthMode ? 'weapon-state ready' : 'weapon-state';
      } else if (weapon.id === 'lightningRod') {
        const totalRodHp = state.rods.reduce((sum, rod) => sum + Math.max(0, rod.hp || 0), 0);
        const maxRods = 3 + (weapon.level >= 1 ? 1 : 0) + getEngineeringBuildCapBonus();
        card.state.textContent = weapon.building
          ? `建造 ${Math.ceil(weapon.buildTimer)}s`
          : `${state.rods.length}/${maxRods}${state.rods.length > 0 ? ` · ${totalRodHp}HP` : ''}`;
        card.state.className = weapon.building ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'iceBurst') {
        if (weapon.activeShots > 0) {
          card.state.textContent = `连投 ${weapon.activeShots}`;
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '五连就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'bareHand') {
        card.state.textContent = weapon.activeTimer > 0
          ? '飞刀'
          : `白刃 ${player.whiteBlades}/${player.whiteBladeMax}`;
        card.state.className = weapon.activeTimer > 0 ? 'weapon-state ready' : 'weapon-state';
      } else if (weapon.id === 'flameCart') {
        card.state.textContent = weapon.cartMode ? '绕圈' : '跟随';
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'shadowSpear') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `冲刺 ${Math.ceil(weapon.activeCooldown)}s`
          : '冲刺就绪';
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'banana') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `体力 ${Math.ceil(weapon.activeCooldown)}s`
          : '恢复就绪';
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'fruitStaff') {
        const maxNutrition = weapon.level >= 2 ? 40 : 32;
        card.state.textContent = `${weapon.growMode ? '生长' : '结果'} ${Math.round(weapon.nutrition)}/${maxNutrition}`;
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'focusGauntlet') {
        const damage = Math.round(weapon.focusDamage || 12);
        card.state.textContent = `${weapon.farMode ? '远距' : '近身'} ${damage}`;
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'iceWhisper') {
        card.state.textContent = weapon.channelTimer > 0 ? '吟唱中' : '吟唱预备';
        card.state.className = weapon.channelTimer > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'evilEntangle') {
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'iceStandoff') {
        card.state.textContent = weapon.channelTimer > 0
          ? '吟唱中'
          : weapon.standoffTimer > 0
            ? '对峙'
            : '吟唱预备';
        card.state.className = weapon.channelTimer > 0 || weapon.standoffTimer > 0
          ? 'weapon-state ready'
          : 'weapon-state';
      } else if (weapon.id === 'colorCandy') {
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '可释放';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'deathKnife') {
        card.state.textContent = `殒命 ${Math.round(weapon.deathValue)}`;
        card.state.className = weapon.deathValue >= 80 ? 'weapon-state ready' : 'weapon-state';
      } else if (weapon.id === 'bloodKnife') {
        if (weapon.bloodBuffTimer > 0) {
          card.state.textContent = `剩余 ${Math.ceil(weapon.bloodBuffTimer)}s`;
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '强化就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'cheatCode') {
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '三连就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'poisonSacBook') {
        card.state.textContent = weapon.channelTimer > 0
          ? `吟唱 ${Math.ceil(weapon.channelTimer)}s`
          : '召唤预备';
        card.state.className = weapon.channelTimer > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'iceSpikeGun') {
        const labels = { random: '随机', farthest: '最远', nearest: '最近', highest: '最强' };
        card.state.textContent = weapon.level >= 2 ? labels[weapon.spikeMode] : '自动';
        card.state.className = 'weapon-state ready';
      } else if (weapon.id === 'launcherBox') {
        const maxLaunchers = (weapon.level >= 1 ? 5 : 4) + getEngineeringBuildCapBonus();
        const totalHp = state.launchers.reduce((sum, launcher) => sum + Math.max(0, launcher.hp), 0);
        card.state.textContent = weapon.building
          ? `建造 ${Math.ceil(weapon.buildTimer)}s`
          : `${state.launchers.length}/${maxLaunchers} ${Math.ceil(totalHp)}HP`;
        card.state.className = weapon.building ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'necroBook') {
        const cap = necroSoulCap(weapon);
        card.state.textContent = weapon.channelTimer > 0
          ? `召唤 ${Math.ceil(weapon.channelTimer)}s`
          : `魂魄 ${Math.round(weapon.souls)}/${cap}`;
        card.state.className = weapon.channelTimer > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'stickyGrenade') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `冷却 ${Math.ceil(weapon.activeCooldown)}s`
          : '粘雷潮就绪';
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'colorBalloon') {
        if (hasPlayerWeapon('balloonPump')) {
          card.state.textContent = '自动吹气';
          card.state.className = 'weapon-state ready';
        } else if (weapon.balloonCharging) {
          card.state.textContent = weapon.balloonHoldTimer >= 2
            ? `释放预备 ${weapon.balloonHoldTimer.toFixed(1)}s`
            : `蓄气 ${weapon.balloonHoldTimer.toFixed(1)}s`;
          card.state.className = weapon.balloonHoldTimer >= 2 ? 'weapon-state ready' : 'weapon-state cooling';
        } else {
          card.state.textContent = '按住蓄力';
          card.state.className = 'weapon-state';
        }
      } else if (weapon.id === 'balloonPump') {
        if (hasPlayerWeapon('colorBalloon')) {
          if (weapon.flightTimer > 0) {
            card.state.textContent = `升空 ${Math.ceil(weapon.flightTimer)}s`;
            card.state.className = 'weapon-state ready';
          } else if (weapon.activeCooldown > 0) {
            card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
            card.state.className = 'weapon-state cooling';
          } else {
            card.state.textContent = '升空就绪';
            card.state.className = 'weapon-state ready';
          }
        } else {
          card.state.textContent = '喷气';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'iceFireTome') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `冷却 ${Math.ceil(weapon.activeCooldown)}s`
          : (weapon.elementMode === 'fire' ? '火模式' : '冰模式');
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'starStaff') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `冷却 ${Math.ceil(weapon.activeCooldown)}s`
          : '星雨就绪';
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'energyTowerBox') {
        const maxTowers = 3 + getEngineeringBuildCapBonus();
        card.state.textContent = weapon.building
          ? `建造 ${Math.ceil(weapon.buildTimer)}s`
          : `能量塔 ${state.energyTowers.length}/${maxTowers}`;
        card.state.className = weapon.building ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'forestBoots') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `藤蔓 ${Math.ceil(weapon.activeCooldown)}s`
          : '藤蔓就绪';
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'bloodGlory') {
        if (weapon.activeTimer > 0) {
          card.state.textContent = `烈阳 ${Math.ceil(weapon.activeTimer)}s`;
          card.state.className = 'weapon-state cooling';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '释放就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'scavengerCrown') {
        if (weapon.monkeyFrenzyTimer > 0) {
          card.state.textContent = `狂暴 ${Math.ceil(weapon.monkeyFrenzyTimer)}s`;
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = `猴子 ${state.monkeys.length} · ${Math.ceil(weapon.monkeySpawnTimer || 0)}s`;
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'spiderTowerBox') {
        const tower = state.spiderTower;
        if (!tower) {
          card.state.textContent = '地基准备';
          card.state.className = 'weapon-state';
        } else if (!tower.built) {
          card.state.textContent = `建造 ${Math.floor(tower.buildProgress)}/${tower.buildTime}s`;
          card.state.className = 'weapon-state cooling';
        } else if (tower.mode === 'molt') {
          const signalText = tower.signalTimer > 0 ? ` · 信号${tower.signalCount}/3` : ' · 可发信号';
          card.state.textContent = `蜕壳 ${Math.ceil(tower.moltTimer)}s${signalText}`;
          card.state.className = 'weapon-state cooling';
        } else if (tower.signalTimer > 0) {
          card.state.textContent = `信号 ${tower.signalCount}/3`;
          card.state.className = 'weapon-state ready';
        } else {
          const labels = { idle: '待命', spray: '喷丝', snipe: '狙杀' };
          card.state.textContent = `${labels[tower.mode] || '待命'} · 新生${tower.newborn}`;
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'fleshPillar') {
        const cap = weapon.level >= 3 ? 25 : 20;
        card.state.textContent = `血肉原料 ${weapon.fleshStacks}/${cap}`;
        card.state.className = weapon.fleshStacks > 0 ? 'weapon-state ready' : 'weapon-state cooling';
      } else if (weapon.id === 'undertaker') {
        if (weapon.channelTimer > 0) {
          card.state.textContent = `立碑 ${weapon.channelTimer.toFixed(1)}s`;
          card.state.className = 'weapon-state cooling';
        } else if (state.tombstone) {
          card.state.textContent = `墓碑就绪 · 返渡 ${weapon.returnCount}`;
          card.state.className = 'weapon-state ready';
        } else {
          card.state.textContent = `返渡 ${weapon.returnCount} · 立碑预备`;
          card.state.className = 'weapon-state';
        }
      } else if (weapon.id === 'chimera') {
        card.state.textContent = weapon.activeCooldown > 0
          ? `召唤 ${Math.ceil(weapon.activeCooldown)}s`
          : `幻造兽 ${state.chimeras.length}`;
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'corruptedMushroom') {
        card.state.textContent = `菌丝 ${weapon.myceliumStacks}/80 `;
        card.state.className = weapon.activeCooldown > 0 ? 'weapon-state cooling' : 'weapon-state ready';
      } else if (weapon.id === 'oscillationSafe') {
        card.state.textContent = weapon.safeOpened
          ? '宝箱已开启'
          : `密码 ${weapon.passwordSlots.join('')}`;
        card.state.className = weapon.safeOpened ? 'weapon-state ready' : 'weapon-state';
      } else if (weapon.id === 'waterShuriken') {
        if (weapon.giantTimer > 0) {
          card.state.textContent = `巨刃 ${weapon.giantTimer.toFixed(1)}s`;
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s · 精华${weapon.waterEssence}`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = `水流精华 ${weapon.waterEssence}/15`;
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'shardPlate') {
        const aftertaste = getInventoryItemCount('aftertaste');
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s · 回味${aftertaste}`;
          card.state.className = 'weapon-state cooling';
        } else if (aftertaste > 0) {
          card.state.textContent = `回味 ${aftertaste} · 就绪`;
          card.state.className = 'weapon-state ready';
        } else {
          card.state.textContent = '缺少回味';
          card.state.className = 'weapon-state cooling';
        }
      } else if (weapon.id === 'doubleDrama') {
        if (state.dramaPuppet) {
          card.state.textContent = `傀儡生命 ${Math.ceil(state.dramaPuppet.timer)}s`;
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '傀儡就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'aromaTornado') {
        const aftertaste = getInventoryItemCount('aftertaste');
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = `漩涡就绪`;
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'psychicBow') {
        if (!weapon.activeUnlocked) {
          card.state.textContent = '主动未解锁';
          card.state.className = 'weapon-state';
        } else if (weapon.activeTimer > 0) {
          card.state.textContent = `活化 ${weapon.activeTimer.toFixed(1)}s`;
          card.state.className = 'weapon-state ready';
        } else if (weapon.activeCooldown > 0) {
          card.state.textContent = `冷却 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '五连就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'stickyBallBook') {
        if (weapon.channelTimer > 0) {
          card.state.textContent = `吟唱 ${weapon.channelTimer.toFixed(1)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          const count = state.stickyBalls.reduce((total, ball) => total + (ball.dead ? 0 : 1), 0);
          card.state.textContent = `粘球 ${count}/10`;
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'missingNo') {
        if (weapon.activeCooldown > 0) {
          card.state.textContent = `传送 ${Math.ceil(weapon.activeCooldown)}s`;
          card.state.className = 'weapon-state cooling';
        } else {
          card.state.textContent = '传送就绪';
          card.state.className = 'weapon-state ready';
        }
      } else if (weapon.id === 'starCoreArmor') {
        card.state.textContent = weapon.starMode === 'armor' ? '星铠' : '游核';
        card.state.className = weapon.starMode === 'armor' ? 'weapon-state ready' : 'weapon-state';
      } else {
        card.state.textContent = '自动';
        card.state.className = 'weapon-state';
      }
    }

    ui.relicBar.querySelectorAll('.relic-chip').forEach((chip) => {
      const id = chip.dataset.relicId;
      if (id === 'fruitBag') {
        chip.textContent = player.fruitBagUsed ? '水果袋 已触发' : '水果袋 待触发';
        chip.className = player.fruitBagUsed ? 'relic-chip cooling' : 'relic-chip ready';
      } else if (id === 'slimeCore') {
        chip.textContent = player.reviveAvailable ? '史莱姆核心 待触发' : '史莱姆核心 已触发';
        chip.className = player.reviveAvailable ? 'relic-chip ready' : 'relic-chip cooling';
      } else if (id === 'spellArmor') {
        if (player.debuffShieldCooldown > 0) {
          chip.textContent = `咒术之铠 ${Math.ceil(player.debuffShieldCooldown)}s`;
          chip.className = 'relic-chip cooling';
        } else {
          chip.textContent = '咒术之铠 就绪';
          chip.className = 'relic-chip ready';
        }
      } else if (id === 'victoryGem') {
        if (player.victoryGemTimer > 0) {
          chip.textContent = `胜利宝石 ${Math.ceil(player.victoryGemTimer)}s`;
          chip.className = 'relic-chip cooling';
        } else {
          chip.textContent = '胜利宝石 就绪';
          chip.className = 'relic-chip ready';
        }
      } else if (id === 'witheringRose') {
        chip.textContent = `凋零玫瑰 ${Math.ceil(player.witheringRoseTimer)}s`;
        chip.className = 'relic-chip cooling';
      } else if (id === 'darkSpear') {
        if (player.darkSpearBuffTimer > 0) {
          chip.textContent = `暗黑之枪 ${Math.ceil(player.darkSpearBuffTimer)}s`;
          chip.className = 'relic-chip ready';
        } else {
          chip.textContent = `暗黑之枪 ${Math.ceil(player.darkSpearTimer)}s`;
          chip.className = 'relic-chip cooling';
        }
      } else if (id === 'leapingScale') {
        chip.textContent = `跃动鳞片 ${Math.ceil(player.leapingScaleTimer)}s`;
        chip.className = 'relic-chip cooling';
      } else if (id === 'nurtureStone') {
        if (player.nurtureStoneCooldown > 0) {
          chip.textContent = `滋养源石 ${Math.ceil(player.nurtureStoneCooldown)}s`;
          chip.className = 'relic-chip cooling';
        } else {
          chip.textContent = '滋养源石 就绪';
          chip.className = 'relic-chip ready';
        }
      } else if (id === 'goldenShell') {
        chip.textContent = `金色空壳 ${player.goldenShellStacks}/20`;
        chip.className = player.goldenShellStacks > 0 ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'otherShoreReef') {
        chip.textContent = `彼岸礁石 金血${player.goldenHp}/10`;
        chip.className = player.goldenHp > 0 ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'entangleOrb') {
        chip.textContent = player.entangleOrbUsed ? '缠绕球 已触发' : '缠绕球 待复活';
        chip.className = player.entangleOrbUsed ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'soulWoodArmor') {
        if (player.soulWoodArmorTimer > 0) {
          chip.textContent = `灵魂木甲 无敌${Math.ceil(player.soulWoodArmorTimer)}s`;
          chip.className = 'relic-chip ready';
        } else if (player.soulWoodArmorUsed) {
          chip.textContent = '灵魂木甲 损坏';
          chip.className = 'relic-chip cooling';
        } else {
          chip.textContent = '灵魂木甲 就绪';
          chip.className = 'relic-chip ready';
        }
      } else if (id === 'mutationCell') {
        if (player.mutationCellBuffTimer > 0) {
          chip.textContent = `变形细胞 减伤${Math.ceil(player.mutationCellBuffTimer)}s`;
          chip.className = 'relic-chip ready';
        } else {
          chip.textContent = '变形细胞 待触发';
          chip.className = 'relic-chip';
        }
      } else if (id === 'oscillationSpirit') {
        if (player.oscillationShield) {
          chip.textContent = '振荡灵体 护盾';
          chip.className = 'relic-chip ready';
        } else {
          chip.textContent = `振荡灵体 ${Math.ceil(player.oscillationTimer)}s`;
          chip.className = 'relic-chip cooling';
        }
      } else if (id === 'phantomOrb') {
        if (player.phantomCooldown > 0) {
          chip.textContent = `幻影球 ${Math.ceil(player.phantomCooldown)}s`;
          chip.className = 'relic-chip cooling';
        } else {
          chip.textContent = '幻影球 就绪';
          chip.className = 'relic-chip ready';
        }
      } else if (id === 'gauzeShield') {
        chip.textContent = player.gauzeLayers > 0
          ? `纱盾 灵纱${player.gauzeLayers}/3`
          : `纱盾 ${Math.ceil(player.gauzeTimer)}s`;
        chip.className = player.gauzeLayers > 0 ? 'relic-chip ready' : 'relic-chip cooling';
      } else if (id === 'wondrousVineRock') {
        if (player.vineRockTimer > 0) {
          chip.textContent = '神奇蔓岩 加速';
          chip.className = 'relic-chip ready';
        } else {
          chip.textContent = `神奇蔓岩 ${player.vineRockCooldown > 0 ? `${Math.ceil(player.vineRockCooldown)}s` : '就绪'}`;
          chip.className = player.vineRockCooldown > 0 ? 'relic-chip cooling' : 'relic-chip';
        }
      } else if (id === 'fertileNucleus') {
        chip.textContent = `丰饶原核 ${formatNumber(player.fertileBlessing)}/20`;
        chip.className = player.fertileBlessing > 0 ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'witheredNucleus') {
        chip.textContent = '枯萎原核 接触反伤';
        chip.className = 'relic-chip ready';
      } else if (id === 'falseSerpent') {
        chip.textContent = `虚与委蛇 `;
        chip.className = 'relic-chip ready';
      } else if (id === 'calmNightLight') {
        chip.textContent = '宁静夜灯 刷怪减缓';
        chip.className = 'relic-chip ready';
      } else if (id === 'ritualCandle') {
        chip.textContent = '仪式蜡烛 BOSS-20%';
        chip.className = 'relic-chip';
      } else if (id === 'wishingStar') {
        chip.textContent = `祈愿星星 ${Math.ceil(player.wishingStarTimer)}s`;
        chip.className = 'relic-chip cooling';
      } else if (id === 'spinachCan') {
        chip.textContent = `菠菜罐头 ${Math.ceil(player.spinachTimer)}s`;
        chip.className = 'relic-chip cooling';
      } else if (id === 'focusCrown') {
        chip.textContent = `专一王冠 ×${player.focusCrownMultiplier.toFixed(2)}`;
        chip.className = player.focusCrownMultiplier > 1 ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'slimeCandy') {
        chip.textContent = '史莱姆糖 生效';
        chip.className = 'relic-chip ready';
      } else if (id === 'acidArmor') {
        chip.textContent = '酸胶盔甲 接触易伤';
        chip.className = 'relic-chip ready';
      } else if (id === 'zenShield') {
        chip.textContent = player.isMoving ? '禅心护盾 移动中' : '禅心护盾 减伤';
        chip.className = player.isMoving ? 'relic-chip cooling' : 'relic-chip ready';
      } else if (id === 'frostSuppression') {
        chip.textContent = '冰寒压制 冻伤';
        chip.className = 'relic-chip ready';
      } else if (id === 'acceptanceTest') {
        chip.textContent = `验收 ${player.acceptanceStacks}层 · ${Math.ceil(player.acceptanceTimer)}s`;
        chip.className = 'relic-chip cooling';
      } else if (id === 'falseAdvertising') {
        chip.textContent = '虚假宣传 宣传中';
        chip.className = 'relic-chip ready';
      } else if (id === 'bulletScreen') {
        chip.textContent = '弹幕开启';
        chip.className = 'relic-chip ready';
      } else if (id === 'lv999Cassette') {
        chip.textContent = hasPlayerWeapon('cheatCode')
          ? 'Lv999卡带 已连接'
          : 'Lv999卡带 未组合';
        chip.className = hasPlayerWeapon('cheatCode') ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'banquetMask') {
        const alive = getAliveEnemyCount();
        const maskBonus = Math.floor(alive / 10) * 0.03;
        chip.textContent = `晚宴面具 移速+${maskBonus.toFixed(2)}`;
        chip.className = alive < 40 ? 'relic-chip ready' : 'relic-chip';
      } else if (id === 'memorialCoat') {
        chip.textContent = `纪念风衣 体力秒回`;
        chip.className = 'relic-chip ready';
      } else if (id === 'engineeringGuide') {
        chip.textContent = hasEngineeringGuideBuildBonus()
          ? '工程指南 建造加速'
          : '工程指南 未组合';
        chip.className = hasEngineeringGuideBuildBonus() ? 'relic-chip ready' : 'relic-chip';
      }
    });
  }

  function updateDebug() {
    if (!DEBUG || state.mode === 'menu') {
      ui.debug.classList.add('hidden');
      return;
    }
    ui.debug.classList.remove('hidden');
    const player = state.player;
    const position = player ? `${player.x.toFixed(1)}, ${player.y.toFixed(1)}` : '-';
    ui.debug.textContent = `${state.fps.toFixed(0)} FPS | ${getLevelConfig().name} | 难度 ${DIFFICULTIES[state.difficulty].name} | 敌人 ${state.enemies.length} | 时间 ${state.time.toFixed(1)}s | 玩家 ${position}${state.invincible ? ' | 无敌' : ''}`;
  }

  // ============================================================
  // 渲染
  // ============================================================

  function drawEventWorld(ctx) {
    const eventState = state.eventState;
    if (!eventState) return;
    const time = performance.now() / 1000;

    for (const sand of eventState.sands) {
      const gradient = ctx.createRadialGradient(sand.x, sand.y, 0, sand.x, sand.y, sand.r);
      gradient.addColorStop(0, 'rgba(190, 155, 95, 0.24)');
      gradient.addColorStop(0.65, 'rgba(160, 125, 80, 0.14)');
      gradient.addColorStop(1, 'rgba(120, 90, 55, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(sand.x, sand.y, sand.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(235, 195, 140, 0.28)';
      ctx.lineWidth = 0.08;
      ctx.beginPath();
      ctx.arc(sand.x, sand.y, sand.r * 0.92, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const wallet of eventState.wallets) {
      if (wallet.dead) continue;
      ctx.save();
      ctx.translate(wallet.x, wallet.y);
      ctx.fillStyle = 'rgba(255, 210, 105, 0.2)';
      ctx.beginPath();
      ctx.arc(0, 0, wallet.r + 0.18 + Math.sin(time * 5) * 0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd86b';
      ctx.strokeStyle = '#fff0b0';
      ctx.lineWidth = 0.04;
      ctx.beginPath();
      ctx.rect(-wallet.r, -wallet.r * 0.7, wallet.r * 2, wallet.r * 1.4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6b4a16';
      ctx.font = 'bold 0.34px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', 0, 0.02);
      ctx.restore();
    }

    for (const flyer of eventState.flyers) {
      if (flyer.dead) continue;
      ctx.save();
      ctx.translate(flyer.x, flyer.y);
      ctx.strokeStyle = 'rgba(255, 226, 170, 0.65)';
      ctx.lineWidth = 0.03;
      ctx.beginPath();
      ctx.moveTo(0, -0.2);
      ctx.lineTo(0, -0.62);
      ctx.stroke();
      ctx.fillStyle = 'rgba(120, 200, 255, 0.32)';
      ctx.strokeStyle = 'rgba(190, 235, 255, 0.55)';
      ctx.lineWidth = 0.035;
      ctx.beginPath();
      ctx.ellipse(0, -0.92, 0.3, 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(235, 250, 255, 0.42)';
      ctx.beginPath();
      ctx.ellipse(-0.08, -1.02, 0.08, 0.12, -0.45, 0, Math.PI * 2);
      ctx.fill();
      if (flyer.kind === 'wallet') {
        ctx.fillStyle = '#ffd86b';
        ctx.strokeStyle = '#fff0b0';
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.rect(-0.25, -0.18, 0.5, 0.36);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#6b4a16';
        ctx.font = 'bold 0.34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 0.02);
      } else {
        ctx.fillStyle = '#a8f0b9';
        ctx.beginPath();
        ctx.arc(0, 0, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.beginPath();
        ctx.arc(-0.08, -0.08, 0.09, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (eventState.rift && !eventState.rift.dead) {
      const rift = eventState.rift;
      ctx.save();
      ctx.translate(rift.x, rift.y);
      const pulse = 1 + Math.sin(time * 4) * 0.06;
      ctx.strokeStyle = 'rgba(207, 132, 255, 0.85)';
      ctx.lineWidth = 0.12;
      ctx.beginPath();
      ctx.arc(0, 0, rift.r * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(26, 4, 35, 0.9)';
      ctx.beginPath();
      ctx.arc(0, 0, rift.r * 0.82, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 155, 240, 0.7)';
      ctx.lineWidth = 0.08;
      ctx.beginPath();
      ctx.moveTo(-rift.r * 0.55, 0);
      ctx.lineTo(rift.r * 0.45, -rift.r * 0.5);
      ctx.lineTo(0, 0);
      ctx.lineTo(rift.r * 0.45, rift.r * 0.5);
      ctx.stroke();
      const barWidth = 2.6;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.fillRect(-barWidth / 2, -rift.r - 0.5, barWidth, 0.16);
      ctx.fillStyle = '#d89aff';
      ctx.fillRect(-barWidth / 2, -rift.r - 0.5, barWidth * clamp(rift.hp / rift.maxHp, 0, 1), 0.16);
      ctx.fillStyle = '#f1dcff';
      ctx.font = '0.24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('深渊裂隙', 0, -rift.r - 0.65);
      ctx.restore();
    }

    if (eventState.altar) {
      const altar = eventState.altar;
      ctx.save();
      ctx.translate(altar.x, altar.y);
      ctx.fillStyle = 'rgba(80, 15, 24, 0.8)';
      ctx.strokeStyle = '#ff8b8b';
      ctx.lineWidth = 0.09;
      ctx.beginPath();
      ctx.arc(0, 0, altar.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 210, 130, 0.8)';
      ctx.lineWidth = 0.06;
      ctx.beginPath();
      ctx.arc(0, 0, altar.r * 0.58, 0, Math.PI * 2);
      ctx.stroke();
      if (altar.progress > 0) {
        ctx.strokeStyle = '#ffe08a';
        ctx.lineWidth = 0.12;
        ctx.beginPath();
        ctx.arc(0, 0, altar.r * 0.8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (altar.progress / 5));
        ctx.stroke();
      }
      ctx.fillStyle = '#ffd6c8';
      ctx.font = '0.24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('鲜血祭坛', 0, -altar.r - 0.35);
      ctx.restore();
    }

    if (eventState.merchant) {
      const merchant = eventState.merchant;
      ctx.save();
      ctx.translate(merchant.x, merchant.y);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.beginPath();
      ctx.ellipse(0, 0.72, 1.15, 0.32, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#5b3b22';
      ctx.strokeStyle = '#2d1b10';
      ctx.lineWidth = 0.05;
      ctx.beginPath();
      ctx.rect(-0.95, 0.02, 1.9, 0.6);
      ctx.fill();
      ctx.stroke();

      for (const wheelX of [-0.58, 0.58]) {
        ctx.fillStyle = '#25170f';
        ctx.strokeStyle = '#c79a55';
        ctx.lineWidth = 0.05;
        ctx.beginPath();
        ctx.arc(wheelX, 0.72, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#c79a55';
        ctx.beginPath();
        ctx.arc(wheelX, 0.72, 0.08, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#a97a44';
      ctx.lineWidth = 0.06;
      ctx.beginPath();
      ctx.moveTo(-0.82, 0);
      ctx.lineTo(-0.82, -1.0);
      ctx.moveTo(0.82, 0);
      ctx.lineTo(0.82, -1.0);
      ctx.stroke();

      ctx.fillStyle = '#a63d32';
      ctx.strokeStyle = '#5d211a';
      ctx.lineWidth = 0.06;
      ctx.beginPath();
      ctx.moveTo(-1.15, -0.95);
      ctx.lineTo(0, -1.45);
      ctx.lineTo(1.15, -0.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e8c27a';
      ctx.fillRect(-1.05, -0.98, 2.1, 0.12);

      ctx.fillStyle = '#3f5b72';
      ctx.strokeStyle = '#203241';
      ctx.lineWidth = 0.04;
      ctx.beginPath();
      ctx.ellipse(0, -0.28, 0.3, 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e0b07f';
      ctx.strokeStyle = '#8e6544';
      ctx.lineWidth = 0.03;
      ctx.beginPath();
      ctx.arc(0, -0.62, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#7d4b2b';
      ctx.beginPath();
      ctx.ellipse(0, -0.78, 0.32, 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3a2a20';
      ctx.beginPath();
      ctx.arc(-0.07, -0.62, 0.025, 0, Math.PI * 2);
      ctx.arc(0.07, -0.62, 0.025, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffe4b0';
      ctx.font = '0.24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('商队', 0, -1.7);
      for (const offer of merchant.offers) {
        ctx.save();
        ctx.translate(offer.x - merchant.x, offer.y - merchant.y);
        ctx.fillStyle = offer.sold ? 'rgba(80, 80, 80, 0.6)' : 'rgba(48, 40, 25, 0.9)';
        ctx.strokeStyle = offer.sold ? '#666' : '#ffd27a';
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.arc(0, 0, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (offer.progress > 0 && !offer.sold) {
          ctx.strokeStyle = '#8fffc4';
          ctx.lineWidth = 0.06;
          ctx.beginPath();
          ctx.arc(0, 0, 0.55, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (offer.progress / 2));
          ctx.stroke();
        }
        ctx.fillStyle = '#ffe8bf';
        ctx.font = '0.26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(offer.label, 0, -0.66);
        ctx.fillStyle = '#ffd27a';
        ctx.font = '0.22px sans-serif';
        ctx.fillText(
          offer.kind === 'currencyHp' ? '-20 HP' : offer.kind === 'currencyMaxHp' ? '-10 生命上限' : `${offer.cost} 币`,
          0,
          -0.44
        );
        ctx.restore();
      }
      ctx.restore();
    }

    for (const meteor of eventState.meteors) {
      if (meteor.dead) continue;
      ctx.save();
      ctx.translate(meteor.x, meteor.y);
      if (meteor.impacted) {
        ctx.strokeStyle = 'rgba(255, 170, 95, 0.75)';
        ctx.lineWidth = 0.1;
        ctx.beginPath();
        ctx.arc(0, 0, meteor.r * (1.08 - meteor.life), 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(255, 155, 80, ${0.08 + clamp(1 - meteor.delay / 2, 0, 1) * 0.2})`;
        ctx.strokeStyle = `rgba(255, 190, 120, ${0.35 + clamp(1 - meteor.delay / 2, 0, 1) * 0.55})`;
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        ctx.arc(0, 0, meteor.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 230, 190, 0.6)';
        ctx.beginPath();
        ctx.arc(0, 0, meteor.r * 0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawEventScreenEffects(ctx, width, height) {
    const active = getActiveEvent();
    if (!active) return;
    if (active.id === 'sandstorm') {
      ctx.fillStyle = 'rgba(32, 22, 12, 0.32)';
      ctx.fillRect(0, 0, width, height);
      const time = performance.now() / 1000;
      ctx.strokeStyle = 'rgba(230, 190, 130, 0.15)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 9; i += 1) {
        const y = ((i * 73 + time * 40) % (height + 80)) - 40;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y + 18);
        ctx.stroke();
      }
    } else if (active.id === 'bloodMoon') {
      ctx.fillStyle = 'rgba(110, 0, 20, 0.2)';
      ctx.fillRect(0, 0, width, height);
    } else if (active.id === 'scorchingSun') {
      ctx.fillStyle = 'rgba(255, 130, 30, 0.08)';
      ctx.fillRect(0, 0, width, height);
    } else if (active.id === 'windyDay' && state.eventState.wind) {
      const time = performance.now() / 1000;
      const wind = state.eventState.wind;
      const len = 22 + wind.magnitude * 28;
      ctx.strokeStyle = 'rgba(220, 240, 255, 0.22)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 16; i += 1) {
        const x = ((i * 131 + time * wind.vx * 80) % (width + 160)) - 80;
        const y = ((i * 79 + time * wind.vy * 80) % (height + 120)) - 60;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + wind.vx / wind.magnitude * len, y + wind.vy / wind.magnitude * len);
        ctx.stroke();
      }
    }
  }

  function render() {
    const ctx = ui.ctx;
    if (!ctx) return;

    const width = ui.width;
    const height = ui.height;
    const dpr = ui.dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (state.mode === 'menu' && !menuDemo) {
      return;
    }

    const backgroundFills = {
      none: '#05060f',
      desert: '#2a2118',
      industrial: '#8f969d',
      abyss: '#2a0409'
    };
    ctx.fillStyle = backgroundFills[state.settings.background] || backgroundFills.none;
    ctx.fillRect(0, 0, width, height);

    const shakeX = (Math.random() - 0.5) * state.shake * 24;
    const shakeY = (Math.random() - 0.5) * state.shake * 24;
    const viewScale = getViewScale();

    ctx.save();
    ctx.translate(width / 2 + shakeX, height / 2 + shakeY);
    ctx.scale(viewScale, viewScale);
    ctx.translate(-state.camera.x, -state.camera.y);

    drawGrid(ctx);
    drawBoundary(ctx);
    drawMissingNoStripes(ctx);
    drawRuins(ctx);
    drawEventWorld(ctx);
    drawMushroomClusters(ctx);
    drawMushroomForests(ctx);
    drawTraps(ctx);
    drawDramaPuppet(ctx);
    drawMines(ctx);
    drawRods(ctx);
    drawGravityFields(ctx);
    drawFruits(ctx);
    drawCandies(ctx);
    drawPatches(ctx);
    drawIceFields(ctx);
    drawSacs(ctx);
    drawStickyBalls(ctx);
    drawLaunchers(ctx);
    drawEnemyZones(ctx);
    drawDinnerHazards(ctx);
    drawAromaVortex(ctx);
    drawSpiderWebs(ctx);
    drawSpiderTower(ctx);
    drawEnergyTowers(ctx);
    drawBalloons(ctx);
    drawBombs(ctx);
    drawCart(ctx);
    drawPineappleSlices(ctx);
    drawElementLink(ctx);
    drawEnemies(ctx);
    drawEnemyFragments(ctx);
    drawElementMarks(ctx);
    drawBaseballLaunches(ctx);
    drawPorcelainDisc(ctx);
    drawBulletScreenTargetMarker(ctx);
    drawForestRoots(ctx);
    drawScavengerMonkeys(ctx);
    drawFocusGauntletPunches(ctx);
    drawGrenades(ctx);
    drawUndeadGuard(ctx);
    drawCheatMarkers(ctx);
    drawClones(ctx);
    drawChimeras(ctx);
    drawTombstone(ctx);
    drawPiranhaLinks(ctx);
    drawRabbit(ctx);
    drawGiantWaterShuriken(ctx);
    drawPlayer(ctx);
    drawStarCore(ctx);
    drawPsychicStrings(ctx);
    drawBurns(ctx);
    drawIceStandoffOrbs(ctx);
    drawSymbioticVulture(ctx);
    drawExperienceOrbs(ctx);
    drawPlayerProjectiles(ctx);
    drawMissingNoOrbs(ctx);
    drawEnemyProjectiles(ctx);
    drawDamageNumbers(ctx);
    drawEffects(ctx);
    drawMenuDemoMarker(ctx);

    ctx.restore();

    drawEventScreenEffects(ctx, width, height);

    if (state.player && state.player.blindTimer > 0) {
      const screenScale = getViewScale();
      const screenX = width / 2 + (state.player.x - state.camera.x) * screenScale;
      const screenY = height / 2 + (state.player.y - state.camera.y) * screenScale;
      const radius = 3 * screenScale;
      const fog = ctx.createRadialGradient(screenX, screenY, radius, screenX, screenY, radius + 90);
      fog.addColorStop(0, 'rgba(0, 0, 0, 0.05)');
      fog.addColorStop(0.2, 'rgba(0, 0, 0, 0.55)');
      fog.addColorStop(1, 'rgba(0, 0, 0, 0.94)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, width, height);
    }

    if (state.player && state.player.confusionTimer > 0) {
      ctx.fillStyle = 'rgba(142, 123, 216, 0.09)';
      ctx.fillRect(0, 0, width, height);
    }

    if (state.hitFlash > 0) {
      ctx.fillStyle = `rgba(255, 50, 80, ${state.hitFlash * 0.25})`;
      ctx.fillRect(0, 0, width, height);
    }

    const brightness = state.settings.brightness / 100;
    if (brightness < 0.99) {
      ctx.fillStyle = `rgba(0, 0, 0, ${(1 - brightness) * 0.78})`;
      ctx.fillRect(0, 0, width, height);
    } else if (brightness > 1.01) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(brightness - 1) * 0.34})`;
      ctx.fillRect(0, 0, width, height);
    }

    drawDanmaku(ctx);
  }

  function backgroundHash(x, y) {
    const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return value - Math.floor(value);
  }

  let abyssRenderCache = null;
  let voidRenderCache = null;

  function polarPoint(angle, radius) {
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    };
  }

  function buildAbyssRenderCache() {
    const cache = {
      rings: [],
      veins: new Path2D(),
      pores: new Path2D(),
      folds: new Path2D()
    };

    for (let ringIndex = 0; ringIndex < ABYSS_RINGS.length; ringIndex += 1) {
      const ring = ABYSS_RINGS[ringIndex];
      const inner = ring.radius - ring.band / 2;
      const outer = ring.radius + ring.band / 2;
      const gum = new Path2D();
      gum.arc(0, 0, outer, 0, Math.PI * 2);
      gum.arc(0, 0, inner, 0, Math.PI * 2, true);

      const grooves = new Path2D();
      const grooveCount = 40 + ringIndex * 8;
      for (let index = 0; index < grooveCount; index += 1) {
        const hash = backgroundHash(index * 2.17 + ringIndex * 19, ringIndex * 13 + 4.2);
        const angle = (index / grooveCount) * Math.PI * 2 + (hash - 0.5) * 0.04;
        const start = polarPoint(angle, inner + ring.band * 0.12);
        const middle = polarPoint(angle + 0.016, ring.radius + ring.band * 0.08);
        const end = polarPoint(angle + 0.01, outer - ring.band * 0.12);
        grooves.moveTo(start.x, start.y);
        grooves.quadraticCurveTo(middle.x, middle.y, end.x, end.y);
      }

      const teeth = new Path2D();
      const fangs = new Path2D();
      for (let index = 0; index < ring.teeth; index += 1) {
        const lengthHash = backgroundHash(index * 1.71 + ringIndex * 31, ringIndex * 17 + 2.4);
        const widthHash = backgroundHash(index * 0.83 + 7, ringIndex * 23 + 5.1);
        const leanHash = backgroundHash(index * 2.41 + 3, ringIndex * 29 + 8.7);
        const angleHash = backgroundHash(index * 1.27 + 11, ringIndex * 37 + 6.3);
        const isFang = index % 7 === 3;
        const angle = (index / ring.teeth) * Math.PI * 2
          + (angleHash - 0.5) * (Math.PI * 2 / ring.teeth) * 0.34;
        const width = ring.band * (0.29 + widthHash * 0.15);
        const length = (ring.toothMin + lengthHash * (ring.toothMax - ring.toothMin))
          * (isFang ? 1.35 : 1);
        const halfAngle = (width * 0.5) / inner;
        const lean = (leanHash - 0.5) * 0.028;
        const baseLeft = polarPoint(angle - halfAngle, inner + 0.02);
        const baseRight = polarPoint(angle + halfAngle, inner + 0.02);
        const tip = polarPoint(angle + lean, inner - length);
        const controlLeft = polarPoint(
          angle - halfAngle * 0.15 + lean * 0.45,
          inner - length * 0.56
        );
        const controlRight = polarPoint(
          angle + halfAngle * 0.15 + lean * 0.45,
          inner - length * 0.56
        );
        const path = isFang ? fangs : teeth;
        path.moveTo(baseLeft.x, baseLeft.y);
        path.quadraticCurveTo(controlLeft.x, controlLeft.y, tip.x, tip.y);
        path.quadraticCurveTo(controlRight.x, controlRight.y, baseRight.x, baseRight.y);
        path.closePath();
      }

      cache.rings.push({ gum, grooves, teeth, fangs });
    }

    for (let index = 0; index < 24; index += 1) {
      const angleHash = backgroundHash(index * 3.7 + 2, 12.4);
      const bendHash = backgroundHash(index * 1.9 + 8, 21.7);
      const endHash = backgroundHash(index * 2.8 + 5, 31.2);
      const angle = (index / 24) * Math.PI * 2 + (angleHash - 0.5) * 0.34;
      const startRadius = 1.6 + angleHash * 2.2;
      const endRadius = 24 + endHash * 9;
      const start = polarPoint(angle, startRadius);
      const control = polarPoint(
        angle + (bendHash - 0.5) * 0.24,
        (startRadius + endRadius) * 0.5
      );
      const end = polarPoint(angle + (bendHash - 0.5) * 0.09, endRadius);
      cache.veins.moveTo(start.x, start.y);
      cache.veins.quadraticCurveTo(control.x, control.y, end.x, end.y);
    }

    for (let index = 0; index < 150; index += 1) {
      const x = backgroundHash(index * 1.31 + 2, 41.8) * WORLD.w;
      const y = backgroundHash(index * 2.07 + 7, 52.3) * WORLD.h;
      const radius = 0.06 + backgroundHash(index * 0.77 + 3, 61.5) * 0.24;
      const rotation = backgroundHash(index * 1.53 + 6, 71.1) * Math.PI;
      cache.pores.ellipse(
        x,
        y,
        radius,
        radius * (0.45 + backgroundHash(index * 2.3 + 9, 83.7) * 0.5),
        rotation,
        0,
        Math.PI * 2
      );
    }

    for (let index = 0; index < 14; index += 1) {
      const angle = (index / 14) * Math.PI * 2;
      const start = polarPoint(angle, 1.1);
      const middle = polarPoint(angle + 0.08, 4.4);
      const end = polarPoint(angle + 0.16, 8.3);
      cache.folds.moveTo(start.x, start.y);
      cache.folds.quadraticCurveTo(middle.x, middle.y, end.x, end.y);
    }

    return cache;
  }

  function ensureAbyssRenderCache() {
    if (!abyssRenderCache) abyssRenderCache = buildAbyssRenderCache();
    return abyssRenderCache;
  }

  function drawAbyssThroat(ctx, cache) {
    const throat = ctx.createRadialGradient(0, 0, 0, 0, 0, 9.8);
    throat.addColorStop(0, '#030001');
    throat.addColorStop(0.55, '#0d0103');
    throat.addColorStop(0.82, '#24040a');
    throat.addColorStop(1, '#3a060e');
    ctx.fillStyle = throat;
    ctx.beginPath();
    ctx.arc(0, 0, 9.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(108, 22, 35, 0.28)';
    ctx.lineWidth = 0.1;
    ctx.stroke(cache.folds);

    for (const radius of [2.2, 4.1, 5.9, 7.8]) {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(88, 13, 25, 0.38)';
      ctx.lineWidth = 0.085;
      ctx.stroke();
    }
  }

  function drawAbyssRing(ctx, ring, cache, time) {
    const inner = ring.radius - ring.band / 2;
    const outer = ring.radius + ring.band / 2;
    const rotation = ring.direction * time * ring.speed + ring.phase;

    ctx.save();
    ctx.rotate(rotation);

    ctx.strokeStyle = 'rgba(12, 0, 2, 0.6)';
    ctx.lineWidth = 0.16;
    ctx.stroke(cache.gum);

    const gumGradient = ctx.createRadialGradient(0, 0, inner, 0, 0, outer);
    gumGradient.addColorStop(0, '#2c040a');
    gumGradient.addColorStop(0.35, '#5d0b15');
    gumGradient.addColorStop(0.7, '#8a1422');
    gumGradient.addColorStop(1, '#39050c');
    ctx.fillStyle = gumGradient;
    ctx.fill(cache.gum, 'evenodd');
    ctx.strokeStyle = 'rgba(42, 2, 8, 0.8)';
    ctx.lineWidth = 0.055;
    ctx.stroke(cache.gum);

    ctx.strokeStyle = 'rgba(35, 0, 6, 0.5)';
    ctx.lineWidth = 0.045;
    ctx.stroke(cache.grooves);

    ctx.beginPath();
    ctx.arc(0, 0, inner, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(206, 72, 82, 0.28)';
    ctx.lineWidth = 0.06;
    ctx.stroke();

    const toothReach = ring.toothMax * 1.35 + 0.3;
    const toothGradient = ctx.createRadialGradient(
      0,
      0,
      Math.max(0, inner - toothReach),
      0,
      0,
      inner
    );
    toothGradient.addColorStop(0, '#fff7e9');
    toothGradient.addColorStop(0.62, '#e6cfad');
    toothGradient.addColorStop(1, '#b58a6d');
    ctx.fillStyle = toothGradient;
    ctx.fill(cache.teeth);

    const fangGradient = ctx.createRadialGradient(
      0,
      0,
      Math.max(0, inner - toothReach),
      0,
      0,
      inner
    );
    fangGradient.addColorStop(0, '#fffdf4');
    fangGradient.addColorStop(0.7, '#f0dfc4');
    fangGradient.addColorStop(1, '#c39c7c');
    ctx.fillStyle = fangGradient;
    ctx.fill(cache.fangs);
    ctx.strokeStyle = 'rgba(45, 3, 9, 0.7)';
    ctx.lineWidth = 0.04;
    ctx.stroke(cache.fangs);

    ctx.restore();
  }

  function drawAbyssBackground(ctx) {
    const cache = ensureAbyssRenderCache();
    const centerX = WORLD.w / 2;
    const centerY = WORLD.h / 2;
    const time = performance.now() / 1000;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, WORLD.w, WORLD.h);
    ctx.clip();

    const flesh = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 36);
    flesh.addColorStop(0, '#080002');
    flesh.addColorStop(0.24, '#2b040a');
    flesh.addColorStop(0.56, '#5c0b16');
    flesh.addColorStop(0.8, '#74101d');
    flesh.addColorStop(1, '#2a0409');
    ctx.fillStyle = flesh;
    ctx.fillRect(0, 0, WORLD.w, WORLD.h);

    ctx.strokeStyle = 'rgba(25, 0, 5, 0.4)';
    ctx.lineWidth = 0.18;
    ctx.stroke(cache.veins);
    ctx.strokeStyle = 'rgba(255, 115, 125, 0.045)';
    ctx.lineWidth = 0.055;
    ctx.stroke(cache.veins);

    ctx.fillStyle = 'rgba(107, 14, 28, 0.18)';
    ctx.fill(cache.pores);

    ctx.save();
    ctx.translate(centerX, centerY);
    drawAbyssThroat(ctx, cache);
    for (let index = ABYSS_RINGS.length - 1; index >= 0; index -= 1) {
      drawAbyssRing(ctx, ABYSS_RINGS[index], cache.rings[index], time);
    }
    ctx.restore();

    ctx.restore();
  }

  function buildVoidRenderCache() {
    const ctx = ui.ctx;
    const starPaths = [new Path2D(), new Path2D(), new Path2D()];
    for (let i = 0; i < VOID_STAR_COUNT; i += 1) {
      const x = backgroundHash(i * 3.17 + 2.1, i * 1.31 + 7.4) * WORLD.w;
      const y = backgroundHash(i * 1.73 + 11.2, i * 2.71 + 4.9) * WORLD.h;
      const radius = 0.022 + backgroundHash(i * 0.91 + 5.3, i * 1.19 + 9.7) * 0.07;
      const pick = backgroundHash(i * 2.03 + 17.2, i * 3.31 + 6.6);
      const group = pick < 0.62 ? 0 : (pick < 0.84 ? 1 : 2);
      starPaths[group].moveTo(x + radius, y);
      starPaths[group].arc(x, y, radius, 0, Math.PI * 2);
    }

    const twinklers = [];
    for (let i = 0; i < VOID_TWINKLE_COUNT; i += 1) {
      const pick = backgroundHash(i * 1.49 + 4.2, i * 2.83 + 12.7);
      twinklers.push({
        x: backgroundHash(i * 4.11 + 9.3, i * 0.71 + 3.7) * WORLD.w,
        y: backgroundHash(i * 0.67 + 21.4, i * 3.73 + 8.1) * WORLD.h,
        r: 0.04 + backgroundHash(i * 1.27 + 6.3, i * 2.17 + 15.9) * 0.05,
        colorIndex: pick < 0.62 ? 0 : (pick < 0.84 ? 1 : 2),
        phase: backgroundHash(i * 2.71 + 3.3, i * 1.37 + 7.7) * Math.PI * 2,
        speed: 0.6 + backgroundHash(i * 1.93 + 8.1, i * 0.79 + 19.3),
        baseAlpha: 0.3 + backgroundHash(i * 3.13 + 5.7, i * 1.91 + 2.9) * 0.35
      });
    }

    const constellations = [];
    const anchors = [[9, 38], [40, 42], [33, 10], [16, 17], [24, 25], [36, 21]];
    for (let c = 0; c < anchors.length; c += 1) {
      const anchor = anchors[c];
      const lines = new Path2D();
      const dots = new Path2D();
      let prevX = null;
      let prevY = null;
      for (let i = 0; i < 5; i += 1) {
        const angle = backgroundHash(c * 5.1 + i * 1.7, 4.3) * Math.PI * 2;
        const distance = 0.8 + backgroundHash(c * 3.7 + i * 2.1, 8.9) * 3.2;
        const x = clamp(anchor[0] + Math.cos(angle) * distance, 1, WORLD.w - 1);
        const y = clamp(anchor[1] + Math.sin(angle) * distance, 1, WORLD.h - 1);
        dots.moveTo(x + 0.035, y);
        dots.arc(x, y, 0.035, 0, Math.PI * 2);
        if (prevX !== null) {
          lines.moveTo(prevX, prevY);
          lines.lineTo(x, y);
        }
        prevX = x;
        prevY = y;
      }
      constellations.push({ lines, dots });
    }

    const dust = [];
    for (let i = 0; i < VOID_DUST_COUNT; i += 1) {
      dust.push({
        x: backgroundHash(i * 0.83 + 7.1, i * 1.57 + 11.3) * WORLD.w,
        y: backgroundHash(i * 2.23 + 15.7, i * 0.61 + 5.9) * WORLD.h,
        r: 0.015 + backgroundHash(i * 1.13 + 2.9, i * 2.47 + 18.1) * 0.025,
        phase: backgroundHash(i * 3.73 + 6.1, i * 1.29 + 9.3) * Math.PI * 2,
        speed: 0.12 + backgroundHash(i * 0.71 + 13.3, i * 2.09 + 4.1) * 0.2,
        amplitude: 0.25 + backgroundHash(i * 1.87 + 3.9, i * 0.93 + 17.7) * 0.5,
        alpha: 0.05 + backgroundHash(i * 2.39 + 8.7, i * 1.41 + 1.3) * 0.07
      });
    }

    const baseGradient = ctx.createLinearGradient(0, 0, WORLD.w, WORLD.h);
    baseGradient.addColorStop(0, '#05040d');
    baseGradient.addColorStop(0.5, '#0a0a22');
    baseGradient.addColorStop(1, '#051420');

    const bandGradient = ctx.createLinearGradient(0, 34, WORLD.w, 16);
    bandGradient.addColorStop(0, 'rgba(90, 64, 170, 0)');
    bandGradient.addColorStop(0.35, 'rgba(96, 76, 190, 0.08)');
    bandGradient.addColorStop(0.62, 'rgba(53, 140, 180, 0.07)');
    bandGradient.addColorStop(1, 'rgba(53, 140, 180, 0)');

    const nebulae = VOID_NEBULA_DEFS.map((def) => {
      const gradient = ctx.createRadialGradient(def.x, def.y, 0, def.x, def.y, def.r);
      gradient.addColorStop(0, `rgba(${def.rgb}, ${def.alpha})`);
      gradient.addColorStop(0.45, `rgba(${def.rgb}, ${def.alpha * 0.42})`);
      gradient.addColorStop(1, `rgba(${def.rgb}, 0)`);
      return { ...def, gradient };
    });

    const vignetteGradient = ctx.createRadialGradient(25, 25, 12, 25, 25, 36);
    vignetteGradient.addColorStop(0, 'rgba(3, 4, 12, 0)');
    vignetteGradient.addColorStop(0.55, 'rgba(3, 4, 12, 0)');
    vignetteGradient.addColorStop(1, 'rgba(3, 4, 12, 0.38)');

    return {
      starPaths,
      twinklers,
      constellations,
      dust,
      nebulae,
      baseGradient,
      bandGradient,
      vignetteGradient
    };
  }

  function ensureVoidRenderCache() {
    if (!voidRenderCache) voidRenderCache = buildVoidRenderCache();
    return voidRenderCache;
  }

  function drawVoidBackground(ctx, left, right, top, bottom) {
    const cache = ensureVoidRenderCache();
    const time = performance.now() / 1000;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, WORLD.w, WORLD.h);
    ctx.clip();

    ctx.fillStyle = cache.baseGradient;
    ctx.fillRect(0, 0, WORLD.w, WORLD.h);
    ctx.fillStyle = cache.bandGradient;
    ctx.fillRect(0, 0, WORLD.w, WORLD.h);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const nebula of cache.nebulae) {
      const driftX = Math.sin(time * 0.05 + nebula.phase) * 0.8;
      const driftY = Math.cos(time * 0.04 + nebula.phase) * 0.5;
      ctx.save();
      ctx.translate(driftX, driftY);
      ctx.globalAlpha = 0.8 + Math.sin(time * 0.12 + nebula.phase) * 0.2;
      ctx.fillStyle = nebula.gradient;
      ctx.fillRect(
        nebula.x - nebula.r,
        nebula.y - nebula.r,
        nebula.r * 2,
        nebula.r * 2
      );
      ctx.restore();
    }
    ctx.restore();

    for (const constellation of cache.constellations) {
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = 'rgba(148, 178, 255, 0.1)';
      ctx.lineWidth = 0.035;
      ctx.stroke(constellation.lines);
      ctx.fillStyle = 'rgba(210, 225, 255, 0.38)';
      ctx.fill(constellation.dots);
    }

    for (let group = 0; group < cache.starPaths.length; group += 1) {
      ctx.globalAlpha = group === 0 ? 0.55 : (group === 1 ? 0.42 : 0.36);
      ctx.fillStyle = `rgba(${VOID_STAR_COLORS[group]}, 1)`;
      ctx.fill(cache.starPaths[group]);
    }

    for (const star of cache.twinklers) {
      const flicker = 0.5 + 0.5 * Math.sin(time * star.speed + star.phase);
      const alpha = star.baseAlpha * (0.35 + 0.65 * flicker);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = `rgba(${VOID_STAR_COLORS[star.colorIndex]}, 1)`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
      if (star.r > 0.07) {
        ctx.globalAlpha = alpha * 0.16;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const mote of cache.dust) {
      const x = mote.x + Math.sin(time * mote.speed + mote.phase) * mote.amplitude;
      const y = mote.y + Math.cos(time * mote.speed * 0.8 + mote.phase) * mote.amplitude * 0.6;
      if (x < left - 1 || x > right + 1 || y < top - 1 || y > bottom + 1) continue;
      ctx.globalAlpha = mote.alpha;
      ctx.fillStyle = 'rgba(150, 200, 255, 1)';
      ctx.beginPath();
      ctx.arc(x, y, mote.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = cache.vignetteGradient;
    ctx.fillRect(0, 0, WORLD.w, WORLD.h);

    ctx.strokeStyle = 'rgba(104, 142, 235, 0.16)';
    ctx.lineWidth = 1 / getViewScale();
    for (let x = left; x <= right; x += 2) {
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
    }
    for (let y = top; y <= bottom; y += 2) {
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }

    const nodeLeft = Math.ceil(left / 4) * 4;
    const nodeTop = Math.ceil(top / 4) * 4;
    ctx.fillStyle = 'rgba(107, 228, 255, 0.3)';
    for (let x = nodeLeft; x <= right; x += 4) {
      for (let y = nodeTop; y <= bottom; y += 4) {
        ctx.beginPath();
        ctx.arc(x, y, 0.045, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = 'rgba(183, 155, 255, 0.32)';
    ctx.lineWidth = 0.022;
    const accentLeft = Math.ceil(left / 10) * 10;
    const accentTop = Math.ceil(top / 10) * 10;
    for (let x = accentLeft; x <= right; x += 10) {
      for (let y = accentTop; y <= bottom; y += 10) {
        ctx.beginPath();
        ctx.moveTo(x - 0.1, y);
        ctx.lineTo(x + 0.1, y);
        ctx.moveTo(x, y - 0.1);
        ctx.lineTo(x, y + 0.1);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawWitheredBush(ctx, x, y, seed, time) {
    const scale = 1 + seed * 0.62;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(time * 1.15 + seed * Math.PI * 2) * 0.04);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(38, 24, 13, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0.08, 0.04, 0.7, 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    const branchCount = 7 + Math.floor(seed * 5);
    for (let i = 0; i < branchCount; i += 1) {
      const spread = (i - (branchCount - 1) / 2) * 0.18;
      const angle = -Math.PI / 2 + spread + (seed - 0.5) * 0.18;
      const length = 0.56 + backgroundHash(seed * 91 + i * 7, 13.7) * 0.44;
      const bend = (backgroundHash(seed * 37 + i * 11, 27.3) - 0.5) * 0.42;
      const endX = Math.cos(angle) * length + bend * 0.35;
      const endY = Math.sin(angle) * length;
      const midX = Math.cos(angle) * length * 0.52 + bend;
      const midY = Math.sin(angle) * length * 0.52;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(midX, midY, endX, endY);
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(139, 96, 49, 0.82)' : 'rgba(167, 119, 62, 0.64)';
      ctx.lineWidth = 0.052;
      ctx.stroke();

      const twigAngle = angle + (i % 2 === 0 ? 0.36 : -0.3);
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(
        midX + Math.cos(twigAngle) * length * 0.34,
        midY + Math.sin(twigAngle) * length * 0.34
      );
      ctx.strokeStyle = 'rgba(185, 133, 70, 0.52)';
      ctx.lineWidth = 0.03;
      ctx.stroke();

      if (i % 2 === 0) {
        ctx.beginPath();
        ctx.arc(endX, endY - 0.05, 0.055, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(178, 126, 66, 0.46)';
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawGrid(ctx) {
    const viewScale = getViewScale();
    const viewWidth = ui.width / viewScale;
    const viewHeight = ui.height / viewScale;
    const left = Math.max(0, Math.floor((state.camera.x - viewWidth / 2) / 2) * 2);
    const right = Math.min(WORLD.w, state.camera.x + viewWidth / 2);
    const top = Math.max(0, Math.floor((state.camera.y - viewHeight / 2) / 2) * 2);
    const bottom = Math.min(WORLD.h, state.camera.y + viewHeight / 2);
    const background = state.settings.background;

    if (background === 'desert') {
      const flowStep = Math.floor(
        (performance.now() / 1000) / DESERT_FLOW.stepInterval
      );
      const flowY = (flowStep % 2) * DESERT_FLOW.amplitude;

      const strataLeft = Math.max(
        0,
        Math.floor(left / DESERT_FLOW.strataSample) * DESERT_FLOW.strataSample
      );
      const strataTop = Math.max(
        0,
        Math.floor((top - flowY) / DESERT_FLOW.strataSpacing) * DESERT_FLOW.strataSpacing + flowY
      );
      ctx.strokeStyle = 'rgba(201, 151, 84, 0.2)';
      ctx.lineWidth = 0.14;
      for (let y = strataTop; y <= bottom; y += DESERT_FLOW.strataSpacing) {
        ctx.beginPath();
        ctx.moveTo(strataLeft, y);
        for (let x = strataLeft; x <= right; x += DESERT_FLOW.strataSample) {
          ctx.lineTo(x, y + Math.sin(x * 0.35 + (y - flowY) * 0.6) * 0.32);
        }
        ctx.stroke();
      }

      const dotLeft = Math.max(
        0,
        Math.floor(left / DESERT_FLOW.dotSpacing) * DESERT_FLOW.dotSpacing
      );
      const dotTop = Math.max(
        0,
        Math.floor((top - flowY) / DESERT_FLOW.dotSpacing) * DESERT_FLOW.dotSpacing
      );
      const dotBottom = bottom - flowY;
      for (let x = dotLeft; x <= right; x += DESERT_FLOW.dotSpacing) {
        for (let baseY = dotTop; baseY <= dotBottom; baseY += DESERT_FLOW.dotSpacing) {
          const hash = backgroundHash(x, baseY);
          if (hash < 0.62) continue;
          const offsetX = (backgroundHash(x + 3, baseY) - 0.5) * 1.2;
          const offsetY = (backgroundHash(x, baseY + 7) - 0.5) * 1.2;
          ctx.beginPath();
          ctx.arc(
            x + offsetX,
            baseY + flowY + offsetY,
            0.03 + hash * 0.045,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = 'rgba(157, 109, 56, 0.26)';
          ctx.fill();
        }
      }

      const desertTime = performance.now() / 1000;
      const bushSpacing = 6.2;
      const bushLeft = Math.max(0, Math.floor(left / bushSpacing) * bushSpacing);
      const bushTop = Math.max(0, Math.floor(top / bushSpacing) * bushSpacing);
      const bushBottom = bottom;
      for (let x = bushLeft; x <= right; x += bushSpacing) {
        for (let baseY = bushTop; baseY <= bushBottom; baseY += bushSpacing) {
          const hash = backgroundHash(x + 17, baseY + 29);
          if (hash < 0.3) continue;
          const offsetX = (backgroundHash(x + 23, baseY + 11) - 0.5) * 4.4;
          const offsetY = (backgroundHash(x + 41, baseY + 37) - 0.5) * 2.4;
          const bushX = x + offsetX;
          const bushY = baseY + offsetY;
          drawWitheredBush(ctx, bushX, bushY, hash, desertTime);
          if (hash > 0.62) {
            const companionSeed = backgroundHash(x + 67, baseY + 53);
            drawWitheredBush(
              ctx,
              bushX + 0.55 + companionSeed * 0.55,
              bushY + 0.12,
              companionSeed * 0.72,
              desertTime
            );
          }
        }
      }
      return;
    }

    if (background === 'abyss') {
      drawAbyssBackground(ctx);
      return;
    }

    if (background === 'industrial') {
      ctx.strokeStyle = 'rgba(60, 67, 74, 0.52)';
      ctx.lineWidth = 0.035;
      for (let x = left; x <= right; x += 2) {
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
        ctx.stroke();
      }
      for (let y = top; y <= bottom; y += 2) {
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
        ctx.stroke();
      }
      for (let x = left; x <= right; x += 2) {
        for (let y = top; y <= bottom; y += 2) {
          ctx.beginPath();
          ctx.arc(x, y, 0.055, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(47, 53, 59, 0.75)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(205, 212, 217, 0.65)';
          ctx.lineWidth = 0.025;
          ctx.beginPath();
          ctx.moveTo(x - 0.035, y);
          ctx.lineTo(x + 0.035, y);
          ctx.moveTo(x, y - 0.035);
          ctx.lineTo(x, y + 0.035);
          ctx.stroke();
        }
      }
      return;
    }

    drawVoidBackground(ctx, left, right, top, bottom);
  }

  function drawBoundary(ctx) {
    if (state.settings.background === 'none') {
      ctx.strokeStyle = 'rgba(151, 132, 255, 0.62)';
      ctx.lineWidth = 0.16;
      ctx.strokeRect(0, 0, WORLD.w, WORLD.h);
      ctx.strokeStyle = 'rgba(107, 228, 255, 0.18)';
      ctx.lineWidth = 0.045;
      ctx.strokeRect(0.1, 0.1, WORLD.w - 0.2, WORLD.h - 0.2);
      return;
    }
    ctx.strokeStyle = state.settings.background === 'abyss'
      ? 'rgba(219, 158, 137, 0.58)'
      : 'rgba(72, 113, 180, 0.7)';
    ctx.lineWidth = 0.16;
    ctx.strokeRect(0, 0, WORLD.w, WORLD.h);
  }

  function drawRuins(ctx) {
    for (const ruin of state.ruins) {
      const used = ruin.used;
      ctx.save();
      ctx.translate(ruin.x, ruin.y);
      ctx.globalAlpha = used ? 0.42 : 1;

      ctx.beginPath();
      ctx.arc(0, 0, ruin.r, 0, Math.PI * 2);
      ctx.fillStyle = used ? 'rgba(95, 110, 125, 0.16)' : 'rgba(143, 255, 196, 0.09)';
      ctx.fill();
      ctx.strokeStyle = used ? 'rgba(160, 176, 190, 0.35)' : 'rgba(143, 255, 196, 0.52)';
      ctx.lineWidth = 0.06;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, ruin.r * 0.64, 0, Math.PI * 2);
      ctx.strokeStyle = used ? 'rgba(160, 176, 190, 0.24)' : 'rgba(210, 255, 232, 0.42)';
      ctx.lineWidth = 0.035;
      ctx.stroke();

      for (let index = 0; index < 4; index += 1) {
        const angle = index * Math.PI / 2 + Math.PI / 4;
        const px = Math.cos(angle) * ruin.r * 0.78;
        const py = Math.sin(angle) * ruin.r * 0.78;
        ctx.beginPath();
        ctx.arc(px, py, 0.12, 0, Math.PI * 2);
        ctx.fillStyle = used ? 'rgba(150, 165, 180, 0.4)' : 'rgba(210, 255, 232, 0.8)';
        ctx.fill();
      }

      ctx.beginPath();
      for (let index = 0; index < 6; index += 1) {
        const angle = index * Math.PI / 3 - Math.PI / 2;
        const px = Math.cos(angle) * 0.28;
        const py = Math.sin(angle) * 0.28;
        if (index === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = used ? 'rgba(160, 176, 190, 0.3)' : 'rgba(143, 255, 196, 0.7)';
      ctx.lineWidth = 0.035;
      ctx.stroke();

      if (!used && ruin.progress > 0) {
        const ratio = clamp(ruin.progress / RUIN_HOLD_TIME, 0, 1);
        ctx.beginPath();
        ctx.arc(0, 0, ruin.r + 0.18, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        ctx.strokeStyle = '#8fffc4';
        ctx.lineWidth = 0.09;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.fillStyle = used ? 'rgba(180, 195, 210, 0.55)' : 'rgba(210, 255, 232, 0.85)';
      ctx.font = '0.32px "Segoe UI", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(used ? '已共鸣' : '遗迹', 0, -ruin.r - 0.3);

      ctx.restore();
    }
  }

  function drawMushroomClusters(ctx) {
    for (const cluster of state.mushroomClusters) {
      ctx.save();
      ctx.translate(cluster.x, cluster.y);
      ctx.beginPath();
      ctx.arc(0, 0, cluster.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120, 184, 92, 0.17)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(166, 231, 126, 0.6)';
      ctx.lineWidth = 0.055;
      ctx.stroke();

      for (let i = 0; i < 5; i += 1) {
        const angle = i * (Math.PI * 2 / 5) + 0.35;
        const distance = i === 0 ? 0 : 0.62;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        ctx.fillStyle = i % 2 === 0 ? '#b8e986' : '#8fce6d';
        ctx.beginPath();
        ctx.arc(x, y, 0.16, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#e6f7c8';
        ctx.fillRect(x - 0.055, y - 0.02, 0.11, 0.18);
      }

      const maxProgress = getPlayerWeapon('corruptedMushroom')
        && getPlayerWeapon('corruptedMushroom').level >= 2 ? 3.6 : 5;
      if (cluster.progress > 0) {
        const ratio = clamp(cluster.progress / maxProgress, 0, 1);
        ctx.beginPath();
        ctx.arc(0, 0, cluster.r + 0.16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        ctx.strokeStyle = '#8fffc4';
        ctx.lineWidth = 0.08;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(225, 255, 205, 0.85)';
      ctx.font = '0.3px "Segoe UI", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('菌群', 0, -cluster.r - 0.3);
      ctx.restore();
    }
  }

  function drawMushroomForests(ctx) {
    for (const forest of state.mushroomForests) {
      if (forest.dead) continue;
      const alpha = clamp(forest.life / forest.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = 0.15 + alpha * 0.6;
      ctx.beginPath();
      ctx.arc(forest.x, forest.y, forest.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(92, 145, 64, 0.38)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(172, 232, 118, 0.7)';
      ctx.lineWidth = 0.09;
      ctx.stroke();
      for (let i = 0; i < 11; i += 1) {
        const angle = i * (Math.PI * 2 / 11) + forest.life * 0.12;
        const distance = forest.r * (0.35 + (i % 3) * 0.22);
        const x = forest.x + Math.cos(angle) * distance;
        const y = forest.y + Math.sin(angle) * distance;
        ctx.fillStyle = i % 2 === 0 ? '#b18cff' : '#8fce6d';
        ctx.beginPath();
        ctx.arc(x, y, 0.16, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawGiantWaterShuriken(ctx) {
    const weapon = getPlayerWeapon('waterShuriken');
    const player = state.player;
    if (!weapon || !player || weapon.giantTimer <= 0) return;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(performance.now() / 180);
    ctx.globalAlpha = 0.82;
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const angle = -Math.PI / 2 + i * Math.PI / 4;
      const radius = i % 2 === 0 ? 1.2 : 0.34;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(116, 223, 255, 0.36)';
    ctx.fill();
    ctx.strokeStyle = '#b8f4ff';
    ctx.lineWidth = 0.07;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 0.25, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();
    ctx.restore();
  }

  function drawMenuDemoMarker(ctx) {
    if (!menuDemo || !state.player) return;
    const player = state.player;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.beginPath();
    ctx.arc(0, 0, player.r + 0.28, 0, Math.PI * 2);
    ctx.setLineDash([0.16, 0.1]);
    ctx.lineDashOffset = -performance.now() / 120;
    ctx.lineWidth = 0.045;
    ctx.strokeStyle = 'rgba(255, 224, 138, 0.7)';
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawPineappleSlices(ctx) {
    for (const slice of state.pineappleSlices) {
      if (slice.dead) continue;
      const alpha = Math.min(1, slice.life / 0.5);
      const pulse = 1 + Math.sin(performance.now() / 260 + slice.phase) * 0.08;
      ctx.save();
      ctx.translate(slice.x, slice.y);
      ctx.globalAlpha = alpha;

      ctx.beginPath();
      ctx.arc(0, 0, slice.r + 0.12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 224, 138, 0.35)';
      ctx.lineWidth = 0.035;
      ctx.stroke();

      ctx.save();
      ctx.scale(pulse, pulse);
      ctx.beginPath();
      ctx.arc(0, 0, slice.r, 0, Math.PI * 2);
      ctx.fillStyle = '#e0a52d';
      ctx.fill();
      ctx.strokeStyle = '#ffe08a';
      ctx.lineWidth = 0.045;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, slice.r * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = '#f8d75a';
      ctx.fill();
      ctx.strokeStyle = 'rgba(142, 78, 24, 0.55)';
      ctx.lineWidth = 0.025;
      ctx.stroke();
      for (let index = 0; index < 6; index += 1) {
        const angle = (index / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 0.07, Math.sin(angle) * 0.07);
        ctx.lineTo(Math.cos(angle) * slice.r * 0.66, Math.sin(angle) * slice.r * 0.66);
        ctx.stroke();
      }
      ctx.fillStyle = '#67b84f';
      for (let index = -1; index <= 1; index += 1) {
        ctx.beginPath();
        ctx.moveTo(index * 0.09, -slice.r * 0.78);
        ctx.lineTo(index * 0.13, -slice.r - 0.17);
        ctx.lineTo(index * 0.04, -slice.r * 0.9);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }
  }

  function drawPorcelainDisc(ctx) {
    const player = state.player;
    const disc = state.porcelainDisc;
    if (!player || !disc || disc.dead) return;

    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.setLineDash([0.16, 0.18]);
    ctx.lineDashOffset = -performance.now() / 900;
    ctx.strokeStyle = 'rgba(255, 230, 180, 0.16)';
    ctx.lineWidth = 0.035;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    ctx.translate(disc.x, disc.y);
    ctx.rotate(performance.now() / 900);
    ctx.beginPath();
    ctx.arc(0, 0, disc.r, 0, Math.PI * 2);
    ctx.fillStyle = '#f6f1e4';
    ctx.fill();
    ctx.strokeStyle = '#ca5a68';
    ctx.lineWidth = 0.055;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, disc.r * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = '#dceaf0';
    ctx.fill();
    ctx.strokeStyle = '#8fb9cf';
    ctx.lineWidth = 0.03;
    ctx.stroke();
    ctx.strokeStyle = '#3f8fb5';
    ctx.lineWidth = 0.045;
    ctx.beginPath();
    ctx.arc(-0.08, -0.03, 0.15, 0.3, Math.PI * 1.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0.12, 0.1, 0.1, Math.PI * 0.85, Math.PI * 1.65);
    ctx.stroke();
    ctx.fillStyle = '#ca5a68';
    ctx.beginPath();
    ctx.arc(0.17, -0.17, 0.035, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPhantomOrbitIndicator(ctx, orbitAngle, orbitRadius) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 3; i >= 1; i -= 1) {
      const trailAngle = orbitAngle - i * 0.34;
      const trailAlpha = 0.13 / i;
      ctx.beginPath();
      ctx.arc(
        Math.cos(trailAngle) * orbitRadius,
        Math.sin(trailAngle) * orbitRadius,
        0.14 + i * 0.025,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `rgba(154, 112, 255, ${trailAlpha})`;
      ctx.fill();
    }

    const orbX = Math.cos(orbitAngle) * orbitRadius;
    const orbY = Math.sin(orbitAngle) * orbitRadius;
    const glow = ctx.createRadialGradient(orbX, orbY, 0.02, orbX, orbY, 0.34);
    glow.addColorStop(0, 'rgba(250, 244, 255, 0.92)');
    glow.addColorStop(0.38, 'rgba(196, 166, 255, 0.62)');
    glow.addColorStop(1, 'rgba(128, 82, 230, 0)');
    ctx.beginPath();
    ctx.arc(orbX, orbY, 0.34, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(orbX, orbY, 0.12, 0, Math.PI * 2);
    ctx.fillStyle = '#f4efff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 166, 255, 0.9)';
    ctx.lineWidth = 0.035;
    ctx.stroke();

    const swoosh = ctx.createLinearGradient(
      Math.cos(orbitAngle - 0.8) * orbitRadius,
      Math.sin(orbitAngle - 0.8) * orbitRadius,
      orbX,
      orbY
    );
    swoosh.addColorStop(0, 'rgba(130, 88, 230, 0)');
    swoosh.addColorStop(1, 'rgba(220, 198, 255, 0.72)');
    ctx.beginPath();
    ctx.arc(0, 0, orbitRadius, orbitAngle - 0.8, orbitAngle - 0.08);
    ctx.strokeStyle = swoosh;
    ctx.lineWidth = 0.05;
    ctx.stroke();
    ctx.restore();
  }

  function drawCheatStarIndicator(ctx, orbitAngle, orbitRadius) {
    const x = Math.cos(orbitAngle) * orbitRadius;
    const y = Math.sin(orbitAngle) * orbitRadius;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const glow = ctx.createRadialGradient(x, y, 0.01, x, y, 0.28);
    glow.addColorStop(0, 'rgba(255, 248, 205, 0.9)');
    glow.addColorStop(0.45, 'rgba(255, 209, 102, 0.38)');
    glow.addColorStop(1, 'rgba(255, 180, 80, 0)');
    ctx.beginPath();
    ctx.arc(x, y, 0.28, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.translate(x, y);
    ctx.rotate(performance.now() / 650);
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? 0.14 : 0.06;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#ffe28a';
    ctx.fill();
    ctx.strokeStyle = '#fff4c2';
    ctx.lineWidth = 0.025;
    ctx.stroke();
    ctx.restore();
  }

  function drawSpikeMineOrbitIndicator(ctx, orbitAngle, orbitRadius) {
    const x = Math.cos(orbitAngle) * orbitRadius;
    const y = Math.sin(orbitAngle) * orbitRadius;
    ctx.save();

    const glow = ctx.createRadialGradient(x, y, 0.01, x, y, 0.27);
    glow.addColorStop(0, 'rgba(255, 222, 156, 0.62)');
    glow.addColorStop(1, 'rgba(255, 160, 70, 0)');
    ctx.beginPath();
    ctx.arc(x, y, 0.27, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.translate(x, y);
    ctx.rotate(performance.now() / 480);
    for (let i = 0; i < 8; i += 1) {
      const angle = i * Math.PI / 4;
      const perp = angle + Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(perp) * 0.055, Math.sin(perp) * 0.055);
      ctx.lineTo(Math.cos(angle) * 0.26, Math.sin(angle) * 0.26);
      ctx.lineTo(-Math.cos(perp) * 0.055, -Math.sin(perp) * 0.055);
      ctx.closePath();
      ctx.fillStyle = '#c98948';
      ctx.fill();
      ctx.strokeStyle = '#ffe0a0';
      ctx.lineWidth = 0.018;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 0.13, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd479';
    ctx.fill();
    ctx.strokeStyle = '#fff0ba';
    ctx.lineWidth = 0.03;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-0.04, -0.04, 0.045, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 250, 224, 0.9)';
    ctx.fill();
    ctx.restore();
  }

  function drawPlayerCellSkin(ctx, r) {
    ctx.beginPath();
    ctx.arc(0, 0, r + 0.12, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(123, 213, 255, 0.16)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = '#e8f7ff';
    ctx.fill();
    ctx.lineWidth = 0.07;
    ctx.strokeStyle = '#7bd5ff';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0.08, 0, r * 0.52, 0, Math.PI * 2);
    ctx.fillStyle = '#3b9bd5';
    ctx.fill();
  }

  function drawPlayerCoinSkin(ctx, r, time) {
    ctx.save();
    ctx.rotate(time * 1.3);

    ctx.beginPath();
    ctx.arc(0, 0, r * 1.12, 0, Math.PI * 2);
    ctx.lineWidth = r * 0.3;
    ctx.strokeStyle = 'rgba(215, 154, 75, 0.22)';
    ctx.stroke();

    const hole = r * 0.42;
    const copper = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.12, 0, 0, r);
    copper.addColorStop(0, '#f7dc9b');
    copper.addColorStop(0.5, '#d79a4b');
    copper.addColorStop(1, '#875326');
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.rect(-hole / 2, -hole / 2, hole, hole);
    ctx.fillStyle = copper;
    ctx.fill('evenodd');

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
    ctx.lineWidth = r * 0.09;
    ctx.strokeStyle = '#8a5a2b';
    ctx.stroke();

    ctx.lineWidth = r * 0.055;
    ctx.strokeStyle = '#8a5a2b';
    ctx.strokeRect(-hole / 2, -hole / 2, hole, hole);

    ctx.strokeStyle = 'rgba(255, 235, 178, 0.55)';
    ctx.lineWidth = r * 0.035;
    for (let i = 0; i < 8; i += 1) {
      const angle = (Math.PI * 2 * i) / 8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * r * 0.72, Math.sin(angle) * r * 0.72);
      ctx.lineTo(Math.cos(angle) * r * 0.85, Math.sin(angle) * r * 0.85);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, Math.PI * 1.08, Math.PI * 1.34);
    ctx.lineWidth = r * 0.055;
    ctx.strokeStyle = 'rgba(255, 244, 205, 0.7)';
    ctx.stroke();
    ctx.restore();
  }

  function drawPlayerLoaderSkin(ctx, r, time) {
    const spokes = 12;
    const spin = time * 2.2;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < spokes; i += 1) {
      const alpha = 0.1 + 0.85 * (i / (spokes - 1));
      const angle = spin + (Math.PI * 2 * i) / spokes;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(r * 0.42, 0);
      ctx.lineTo(r * 1.02, 0);
      ctx.lineWidth = r * 0.17;
      ctx.strokeStyle = `rgba(107, 213, 255, ${alpha.toFixed(3)})`;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawPlayerMeatballSkin(ctx, r, time) {
    const squash = 1 + Math.sin(time * 2.8) * 0.04;
    ctx.save();
    ctx.rotate(Math.sin(time * 1.4) * 0.08);
    ctx.scale(squash, 2 - squash);

    ctx.beginPath();
    ctx.arc(0, 0, r * 1.14, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(176, 106, 59, 0.16)';
    ctx.fill();

    const meat = ctx.createRadialGradient(-r * 0.32, -r * 0.3, r * 0.1, 0, 0, r);
    meat.addColorStop(0, '#d59a67');
    meat.addColorStop(0.55, '#b06a3b');
    meat.addColorStop(1, '#6d3418');
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = meat;
    ctx.fill();
    ctx.lineWidth = r * 0.07;
    ctx.strokeStyle = '#6d3418';
    ctx.stroke();

    ctx.fillStyle = 'rgba(84, 43, 23, 0.55)';
    const speckles = [
      [-0.34, -0.28, 0.09],
      [0.22, -0.42, 0.07],
      [0.4, 0.16, 0.1],
      [-0.12, 0.38, 0.075],
      [0.02, -0.02, 0.06]
    ];
    for (const [sx, sy, sr] of speckles) {
      ctx.beginPath();
      ctx.arc(r * sx, r * sy, r * sr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.ellipse(-r * 0.28, -r * 0.3, r * 0.2, r * 0.12, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 220, 180, 0.42)';
    ctx.fill();
    ctx.restore();
  }

  function drawPlayerWaterdropSkin(ctx, r, time) {
    const wobble = Math.sin(time * 4.2) * 0.06;
    ctx.save();
    ctx.scale(1 + wobble, 1 - wobble);

    ctx.beginPath();
    ctx.arc(0, 0, r * 1.16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(143, 216, 255, 0.14)';
    ctx.fill();

    const water = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.08, 0, 0, r);
    water.addColorStop(0, 'rgba(225, 250, 255, 0.95)');
    water.addColorStop(0.5, 'rgba(143, 216, 255, 0.85)');
    water.addColorStop(1, 'rgba(66, 150, 210, 0.72)');
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = water;
    ctx.fill();
    ctx.lineWidth = r * 0.06;
    ctx.strokeStyle = 'rgba(200, 245, 255, 0.75)';
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(-r * 0.28, -r * 0.32, r * 0.2, r * 0.12, -0.7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fill();
    ctx.restore();
  }

  function drawPlayerEggSkin(ctx, r, time) {
    const wobble = Math.sin(time * 3.6) * 0.03;
    ctx.save();
    ctx.scale(1 + wobble, 1 - wobble);

    ctx.beginPath();
    for (let i = 0; i < 7; i += 1) {
      const angle = (Math.PI * 2 * i) / 7 + 0.35;
      const cx = Math.cos(angle) * r * 0.34;
      const cy = Math.sin(angle) * r * 0.28;
      ctx.moveTo(cx + r * 0.66, cy);
      ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
    }
    ctx.fillStyle = '#fff7e8';
    ctx.fill();
    ctx.lineWidth = r * 0.07;
    ctx.strokeStyle = '#f0d6ae';
    ctx.stroke();

    const yolkX = Math.sin(time * 2.1) * r * 0.05;
    const yolkY = Math.cos(time * 1.8) * r * 0.04;
    const yolk = ctx.createRadialGradient(yolkX - r * 0.1, yolkY - r * 0.1, r * 0.05, yolkX, yolkY, r * 0.45);
    yolk.addColorStop(0, '#ffe28a');
    yolk.addColorStop(0.55, '#ffc94d');
    yolk.addColorStop(1, '#d78a1f');
    ctx.beginPath();
    ctx.arc(yolkX, yolkY, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = yolk;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(yolkX - r * 0.12, yolkY - r * 0.14, r * 0.11, r * 0.06, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fill();
    ctx.restore();
  }

  function drawPlayerSkin(ctx, skinId, radius, time) {
    const scale = radius / PLAYER.radius;
    ctx.save();
    ctx.scale(scale, scale);
    const r = PLAYER.radius;
    if (skinId === 'coin') {
      drawPlayerCoinSkin(ctx, r, time);
    } else if (skinId === 'loader') {
      drawPlayerLoaderSkin(ctx, r, time);
    } else if (skinId === 'meatball') {
      drawPlayerMeatballSkin(ctx, r, time);
    } else if (skinId === 'waterdrop') {
      drawPlayerWaterdropSkin(ctx, r, time);
    } else if (skinId === 'egg') {
      drawPlayerEggSkin(ctx, r, time);
    } else {
      drawPlayerCellSkin(ctx, r);
    }
    ctx.restore();
  }

  function drawPlayerDirectionLine(ctx, player) {
    const accent = getPlayerEffectColor();
    const facingAngle = Math.atan2(player.facing.y, player.facing.x);
    ctx.beginPath();
    ctx.moveTo(Math.cos(facingAngle) * (player.r + 0.02), Math.sin(facingAngle) * (player.r + 0.02));
    ctx.lineTo(Math.cos(facingAngle) * (player.r + 0.34), Math.sin(facingAngle) * (player.r + 0.34));
    ctx.lineWidth = 0.08;
    ctx.strokeStyle = accent.color;
    ctx.stroke();
  }

  function drawPlayerAfterimages(ctx, player) {
    if (!player.afterimages.length) return;
    const accent = getPlayerEffectColor();
    for (const image of player.afterimages) {
      const lifeRatio = clamp(image.life / image.maxLife, 0, 1);
      const radius = image.r * (0.2 + 0.6 * lifeRatio);
      const fade = clamp(lifeRatio / 0.3, 0, 1);
      ctx.globalAlpha = fade * 0.24;
      ctx.fillStyle = `rgb(${accent.rgb})`;
      ctx.beginPath();
      ctx.arc(image.x, image.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = fade * 0.42;
      ctx.strokeStyle = `rgb(${accent.rgb})`;
      ctx.lineWidth = 0.028;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawPlayerTrail(ctx, player) {
    if (player.trailAlpha <= 0.01) return;
    const accent = getPlayerEffectColor();
    const facingAngle = Math.atan2(player.facing.y, player.facing.x);
    const trailStart = -player.r * 0.9;
    const trailEnd = trailStart - 1.6;
    const frontWidth = player.r * 1.2;
    const tailWidth = player.r * 0.35;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(facingAngle);
    ctx.globalAlpha = player.trailAlpha;
    const gradient = ctx.createLinearGradient(trailStart, 0, trailEnd, 0);
    gradient.addColorStop(0, `rgba(${accent.rgb}, 0.34)`);
    gradient.addColorStop(1, `rgba(${accent.rgb}, 0)`);
    ctx.beginPath();
    ctx.moveTo(trailStart, -frontWidth / 2);
    ctx.lineTo(trailEnd, -tailWidth / 2);
    ctx.lineTo(trailEnd, tailWidth / 2);
    ctx.lineTo(trailStart, frontWidth / 2);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();
  }

  function updatePlayerAfterimages(player, dt) {
    for (const image of player.afterimages) image.life -= dt;
    player.afterimages = player.afterimages.filter((image) => image.life > 0);
    if (state.settings.playerEffect !== 'afterimage') {
      player.afterimageTimer = 0;
      player.afterimageDistance = 0;
      player.afterimageX = player.x;
      player.afterimageY = player.y;
      return;
    }
    if (player.afterimageX === null || player.afterimageY === null) {
      player.afterimageX = player.x;
      player.afterimageY = player.y;
      player.afterimageTimer = 0;
      player.afterimageDistance = 0;
      return;
    }
    const dx = player.x - player.afterimageX;
    const dy = player.y - player.afterimageY;
    const moved = Math.hypot(dx, dy);
    if (moved > 2.5) {
      player.afterimages = [];
      player.afterimageDistance = 0;
    } else {
      player.afterimageDistance += moved;
    }
    player.afterimageX = player.x;
    player.afterimageY = player.y;
    player.afterimageTimer += dt;
    if (player.afterimageTimer < 0.1) return;
    player.afterimageTimer -= 0.1;
    if (player.afterimageDistance < 0.03) return;
    player.afterimageDistance = 0;
    if (player.afterimages.length > 12) player.afterimages.shift();
    player.afterimages.push({
      x: player.x,
      y: player.y,
      r: player.r,
      life: 0.8,
      maxLife: 0.8
    });
  }

  function updatePlayerTrailAlpha(player, dt) {
    const target = state.settings.playerEffect === 'trail' && player.isMoving ? 1 : 0;
    player.trailAlpha += (target - player.trailAlpha) * Math.min(1, dt * 14);
    if (player.trailAlpha < 0.01) player.trailAlpha = 0;
  }

  function drawPlayer(ctx) {
    const player = state.player;
    if (!player) return;

    const blinking = player.invuln > 0 && Math.floor(performance.now() / 60) % 2 === 0;

    ctx.save();
    if (state.settings.playerEffect === 'afterimage') drawPlayerAfterimages(ctx, player);
    if (state.settings.playerEffect === 'trail') drawPlayerTrail(ctx, player);
    ctx.translate(player.x, player.y);
    ctx.globalAlpha = blinking ? 0.45 : 1;

    drawPlayerSkin(ctx, state.settings.playerSkin, player.r, performance.now() / 1000);
    if (state.settings.playerEffect === 'direction') drawPlayerDirectionLine(ctx, player);

    if (player.slowTimer > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, player.r + 0.18, 0, Math.PI * 2);
      ctx.lineWidth = 0.05;
      ctx.strokeStyle = 'rgba(123, 213, 255, 0.8)';
      ctx.stroke();
    }

    if (player.poisonTicks > 0) {
      ctx.fillStyle = 'rgba(195, 139, 255, 0.9)';
      for (let i = 0; i < 3; i += 1) {
        const angle = performance.now() / 450 + (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * (player.r + 0.18), Math.sin(angle) * (player.r + 0.18), 0.035, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (player.diceShield) {
      ctx.beginPath();
      ctx.arc(0, 0, player.r + 0.24, performance.now() / 700, performance.now() / 700 + Math.PI * 1.6);
      ctx.strokeStyle = 'rgba(255, 230, 109, 0.9)';
      ctx.lineWidth = 0.07;
      ctx.stroke();
    }

    if (player.experienceShield > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, player.r + 0.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(168, 255, 184, 0.85)';
      ctx.lineWidth = 0.06;
      ctx.stroke();
    }

    if (player.hasOscillationSpirit && player.oscillationShield) {
      ctx.beginPath();
      ctx.arc(0, 0, player.r + 0.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(159, 216, 255, 0.8)';
      ctx.lineWidth = 0.06;
      ctx.stroke();
    }

    const orbitIndicators = [];
    if (player.hasPhantomOrb && player.phantomCooldown <= 0) orbitIndicators.push('phantom');
    const cheatWeapon = player.weapons.find((weapon) => weapon.id === 'cheatCode');
    if (cheatWeapon && player.cheatCooldown <= 0) orbitIndicators.push('cheatCode');
    const spikeWeapon = player.weapons.find((weapon) => weapon.id === 'spikeMine');
    if (spikeWeapon && (spikeWeapon.passiveMineCooldown || 0) <= 0) orbitIndicators.push('spikeMine');
    if (orbitIndicators.length > 0) {
      const orbitRadius = player.r + 0.52;
      const orbitStep = (Math.PI * 2) / orbitIndicators.length;
      const orbitBase = performance.now() / 1000 * 1.35;
      for (let index = 0; index < orbitIndicators.length; index += 1) {
        const orbitAngle = orbitBase + index * orbitStep;
        if (orbitIndicators[index] === 'phantom') {
          drawPhantomOrbitIndicator(ctx, orbitAngle, orbitRadius);
        } else if (orbitIndicators[index] === 'cheatCode') {
          drawCheatStarIndicator(ctx, orbitAngle, orbitRadius);
        } else if (orbitIndicators[index] === 'spikeMine') {
          drawSpikeMineOrbitIndicator(ctx, orbitAngle, orbitRadius);
        }
      }
    }

    if (player.balloonFlightTimer > 0) {
      const sway = Math.sin(performance.now() / 180) * 0.06;
      ctx.beginPath();
      ctx.ellipse(0, -0.9 + sway, 0.32, 0.42, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 154, 213, 0.9)';
      ctx.fill();
      ctx.strokeStyle = '#ffe0f2';
      ctx.lineWidth = 0.04;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -0.48 + sway);
      ctx.lineTo(0, 0);
      ctx.strokeStyle = 'rgba(255, 220, 240, 0.8)';
      ctx.lineWidth = 0.025;
      ctx.stroke();
    }

    for (const weapon of player.weapons) {
      if (weapon.id === 'springTrap' && weapon.placeTimer > 0) {
        const progress = 1 - weapon.placeTimer / 1;
        ctx.beginPath();
        ctx.arc(0, 0, player.r + 0.3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.lineWidth = 0.08;
        ctx.strokeStyle = '#ffcf72';
        ctx.stroke();
      }

      if (weapon.id === 'frostCannon' && weapon.frostCharging) {
        const progress = clamp(weapon.frostNuclei / frostNucleiCap(weapon.level), 0, 1);
        ctx.beginPath();
        ctx.arc(0, 0, player.r + 0.3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.lineWidth = 0.065;
        ctx.strokeStyle = weapon.frostNuclei >= 10 ? '#e6fbff' : '#9fe8ff';
        ctx.stroke();
      }

      if (weapon.id === 'immortalSword') {
        const chargeTime = weapon.level >= 2 ? 3 : 4;
        const chargeProgress = Math.min(weapon.chargeTimer / chargeTime, 1);

        const baseR = player.r + 0.28;

        if (weapon.charged) {

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          const pulse = Math.sin(Date.now() / 100) * 0.05;
          ctx.beginPath();
          ctx.arc(0, 0, baseR + 0.1 + pulse, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(200, 240, 255, 0.15)';
          ctx.fill();


          ctx.beginPath();
          ctx.moveTo(0, -baseR - 0.4);
          ctx.bezierCurveTo(0.1, -baseR * 0.5, 0.15, baseR * 0.5, 0.08, baseR);
          ctx.lineTo(-0.08, baseR);
          ctx.bezierCurveTo(-0.15, baseR * 0.5, -0.1, -baseR * 0.5, 0, -baseR - 0.4);
          ctx.closePath();

          const swordGrad = ctx.createLinearGradient(0, -baseR - 0.4, 0, baseR);
          swordGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
          swordGrad.addColorStop(0.5, 'rgba(160, 230, 255, 0.6)');
          swordGrad.addColorStop(1, 'rgba(100, 200, 255, 0.2)');
          ctx.fillStyle = swordGrad;
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.lineWidth = 0.02;
          ctx.stroke();

          for (let i = 0; i < 6; i++) {
            const angle = (Date.now() / 500) + (i * Math.PI / 3);
            const dist = baseR + 0.15;
            const px = Math.cos(angle) * dist;
            const py = Math.sin(angle) * dist;
            ctx.beginPath();
            ctx.arc(px, py, 0.03, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(229, 249, 255, 0.8)';
            ctx.fill();
          }

          ctx.restore();

        } else if (weapon.chargeTimer > 0) {
          // --- 状态：正在蓄力 (能量汇聚过程) ---
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          const coreSize = 0.05 + chargeProgress * 0.1;
          ctx.beginPath();
          ctx.arc(0, 0, coreSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.5 + chargeProgress * 0.5})`;
          ctx.fill();

          const rotation = Date.now() / 300;
          const arcLength = Math.PI * 2 * chargeProgress;

          ctx.beginPath();

          for (let i = 1; i <= 3; i++) {
            const r = baseR + (i * 0.05);
            const alpha = 0.3 - (i * 0.05);
            ctx.beginPath();
            ctx.arc(0, 0, r, rotation, rotation + arcLength);
            ctx.strokeStyle = `rgba(160, 220, 255, ${alpha + chargeProgress * 0.2})`;
            ctx.lineWidth = 0.04 - (i * 0.01);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i + rotation;
            const startR = baseR + 0.2;
            const endR = baseR * (1 - chargeProgress * 0.5);
            ctx.moveTo(Math.cos(angle) * startR, Math.sin(angle) * startR);
            ctx.lineTo(Math.cos(angle) * endR, Math.sin(angle) * endR);
          }
          ctx.strokeStyle = 'rgba(200, 240, 255, 0.4)';
          ctx.lineWidth = 0.02;
          ctx.stroke();

          ctx.restore();
        }
      }


      if (weapon.id === 'scavengerCrown') {
        ctx.save();
        ctx.translate(0, -player.r - 0.2);
        ctx.fillStyle = '#e8b84f';
        ctx.strokeStyle = '#fff0b0';
        ctx.lineWidth = 0.025;
        ctx.beginPath();
        ctx.moveTo(-0.22, 0.08);
        ctx.lineTo(-0.18, -0.13);
        ctx.lineTo(-0.08, -0.01);
        ctx.lineTo(0, -0.18);
        ctx.lineTo(0.08, -0.01);
        ctx.lineTo(0.18, -0.13);
        ctx.lineTo(0.22, 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b85a54';
        ctx.beginPath();
        ctx.arc(0, 0.02, 0.035, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function drawMines(ctx) {
    for (const mine of state.mines) {
      ctx.save();
      ctx.translate(mine.x, mine.y);
      ctx.beginPath();
      ctx.arc(0, 0, 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#4a2b25';
      ctx.fill();
      ctx.strokeStyle = '#ffbf69';
      ctx.lineWidth = 0.06;
      ctx.stroke();
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 0.25, Math.sin(angle) * 0.25);
        ctx.lineTo(Math.cos(angle) * 0.42, Math.sin(angle) * 0.42);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawRods(ctx) {
    for (const rod of state.rods) {
      if (rod.dead) continue;
      ctx.save();
      ctx.translate(rod.x, rod.y);
      ctx.fillStyle = rod.hitFlash > 0 ? '#ffffff' : '#1d3853';
      ctx.fillRect(-0.18, -0.45, 0.36, 0.9);
      ctx.strokeStyle = '#9be7ff';
      ctx.lineWidth = 0.05;
      ctx.strokeRect(-0.18, -0.45, 0.36, 0.9);
      ctx.beginPath();
      ctx.arc(0, -0.5, 0.12, 0, Math.PI * 2);
      ctx.fillStyle = '#d8f5ff';
      ctx.fill();
      if (rod.hp < rod.maxHp) {
        const width = 0.7;
        ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
        ctx.fillRect(-width / 2, -0.8, width, 0.09);
        ctx.fillStyle = '#9be7ff';
        ctx.fillRect(-width / 2, -0.8, width * clamp(rod.hp / rod.maxHp, 0, 1), 0.09);
      }
      ctx.restore();
    }
  }

  function drawGravityFields(ctx) {
    for (const field of state.gravityFields) {
      ctx.beginPath();
      ctx.arc(field.x, field.y, field.r, 0, Math.PI * 2);
      ctx.fillStyle = field.fast ? 'rgba(196, 178, 255, 0.06)' : 'rgba(145, 112, 255, 0.09)';
      ctx.fill();
      ctx.strokeStyle = field.fast ? 'rgba(220, 208, 255, 0.28)' : 'rgba(183, 155, 255, 0.45)';
      ctx.lineWidth = 0.05;
      ctx.stroke();
    }
  }

  function drawFruits(ctx) {
    for (const fruit of state.fruits) {
      if (fruit.dead) continue;
      ctx.beginPath();
      ctx.arc(fruit.x, fruit.y, 0.22, 0, Math.PI * 2);
      ctx.fillStyle = '#b6f28c';
      ctx.fill();
      ctx.strokeStyle = '#eaffd5';
      ctx.lineWidth = 0.04;
      ctx.stroke();

      const ripeness = clamp(fruit.degree / 50, 0, 1);
      if (ripeness > 0) {
        ctx.save();
        ctx.globalAlpha = ripeness;
        ctx.beginPath();
        ctx.arc(fruit.x, fruit.y, 0.22, 0, Math.PI * 2);
        ctx.fillStyle = '#ff3b2f';
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawCandies(ctx) {
    for (const candy of state.candies) {
      if (candy.dead) continue;
      const color = candy.color || '#ff9ad5';
      if (!candy.landed) {
        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.moveTo(candy.startX, candy.startY);
        ctx.lineTo(candy.x, candy.y);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(candy.x, candy.y, 0.1, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  function drawPatches(ctx) {
    for (const patch of state.patches) {
      if (patch.dead) continue;
      ctx.beginPath();
      ctx.arc(patch.x, patch.y, patch.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(118, 210, 112, 0.2)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(168, 255, 160, 0.55)';
      ctx.lineWidth = 0.05;
      ctx.stroke();

      if (patch.spikes) {
        for (const spike of patch.spikes) {
          const baseX = patch.x + Math.cos(spike.angle) * patch.r * spike.start;
          const baseY = patch.y + Math.sin(spike.angle) * patch.r * spike.start;
          const tipX = patch.x + Math.cos(spike.angle) * patch.r * spike.end;
          const tipY = patch.y + Math.sin(spike.angle) * patch.r * spike.end;
          const perpX = -Math.sin(spike.angle) * spike.width;
          const perpY = Math.cos(spike.angle) * spike.width;
          ctx.beginPath();
          ctx.moveTo(baseX + perpX, baseY + perpY);
          ctx.lineTo(tipX, tipY);
          ctx.lineTo(baseX - perpX, baseY - perpY);
          ctx.closePath();
          ctx.fillStyle = spike.color;
          ctx.fill();
          ctx.strokeStyle = spike.color === '#b47bff' ? '#dec2ff' : '#d6ffb8';
          ctx.lineWidth = 0.018;
          ctx.stroke();
        }
      }
    }
  }

  function drawIceFields(ctx) {
    for (const field of state.iceFields) {
      if (field.dead) continue;
      ctx.beginPath();
      ctx.arc(field.x, field.y, field.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(133, 220, 255, 0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(155, 231, 255, 0.3)';
      ctx.lineWidth = 0.04;
      ctx.stroke();
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * Math.PI * 2;
        const inner = field.r * 0.25;
        const outer = field.r * (0.55 + (i % 2) * 0.2);
        ctx.beginPath();
        ctx.moveTo(field.x + Math.cos(angle) * inner, field.y + Math.sin(angle) * inner);
        ctx.lineTo(field.x + Math.cos(angle) * outer, field.y + Math.sin(angle) * outer);
        ctx.strokeStyle = 'rgba(190, 240, 255, 0.45)';
        ctx.lineWidth = 0.035;
        ctx.stroke();
      }
    }
  }

  function drawSacs(ctx) {
    for (const sac of state.sacs) {
      if (sac.dead) continue;
      const pulse = sac.primeTimer > 0 ? 1 + Math.sin(performance.now() / 60) * 0.12 : 1;
      ctx.beginPath();
      ctx.arc(sac.x, sac.y, sac.r * pulse, 0, Math.PI * 2);
      ctx.fillStyle = '#7fce58';
      ctx.fill();
      ctx.strokeStyle = '#d6ff9f';
      ctx.lineWidth = 0.05;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(sac.x - 0.07, sac.y - 0.05, 0.05, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(240, 255, 220, 0.8)';
      ctx.fill();
      if (sac.primeTimer > 0) {
        const ratio = clamp(sac.primeTimer / 1, 0, 1);
        ctx.beginPath();
        ctx.arc(sac.x, sac.y, sac.r + 0.12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - ratio));
        ctx.strokeStyle = '#ffcf72';
        ctx.lineWidth = 0.05;
        ctx.stroke();
      }
    }
  }

  function drawStickyBalls(ctx) {
    for (const ball of state.stickyBalls) {
      if (ball.dead) continue;
      const wobble = 1 + Math.sin(state.time * 5 + ball.phase) * 0.05;
      ctx.save();
      ctx.translate(ball.x, ball.y);
      ctx.scale(wobble, 2 - wobble);
      ctx.beginPath();
      ctx.arc(0, 0, ball.r, 0, Math.PI * 2);
      ctx.fillStyle = ball.hitFlash > 0 ? '#fff0f6' : '#ff8fc7';
      ctx.fill();
      ctx.strokeStyle = '#ffd6ea';
      ctx.lineWidth = 0.05;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-0.08, -0.07, 0.075, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 240, 247, 0.8)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0.09, 0.08, 0.045, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(176, 63, 116, 0.68)';
      ctx.fill();
      ctx.restore();

      if (ball.hp < ball.maxHp) {
        const ratio = clamp(ball.hp / ball.maxHp, 0, 1);
        ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
        ctx.fillRect(ball.x - 0.28, ball.y - ball.r - 0.18, 0.56, 0.055);
        ctx.fillStyle = ratio > 0.5 ? '#ff9ecf' : ratio > 0.25 ? '#ffd479' : '#ff7288';
        ctx.fillRect(ball.x - 0.28, ball.y - ball.r - 0.18, 0.56 * ratio, 0.055);
      }
    }
  }

  function drawLaunchers(ctx) {
    for (const launcher of state.launchers) {
      if (launcher.dead) continue;
      ctx.save();
      ctx.translate(launcher.x, launcher.y);
      ctx.fillStyle = '#34435a';
      ctx.fillRect(-0.24, -0.18, 0.48, 0.36);
      ctx.strokeStyle = '#b9d7ff';
      ctx.lineWidth = 0.05;
      ctx.strokeRect(-0.24, -0.18, 0.48, 0.36);
      ctx.beginPath();
      ctx.moveTo(-0.1, -0.18);
      ctx.lineTo(-0.05, -0.42);
      ctx.lineTo(0.05, -0.42);
      ctx.lineTo(0.1, -0.18);
      ctx.stroke();
      ctx.restore();

      const ratio = clamp(launcher.hp / launcher.maxHp, 0, 1);
      ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
      ctx.fillRect(launcher.x - 0.3, launcher.y - launcher.r - 0.24, 0.6, 0.06);
      ctx.fillStyle = ratio > 0.5 ? '#9be7ff' : ratio > 0.25 ? '#ffd479' : '#ff7288';
      ctx.fillRect(launcher.x - 0.3, launcher.y - launcher.r - 0.24, 0.6 * ratio, 0.06);
    }
  }

  function drawEnergyTowers(ctx) {
    const player = state.player;
    for (const tower of state.energyTowers) {
      if (tower.dead) continue;
      const range = getEnergyTowerRange(tower.level);
      const active = player && dist2(player.x, player.y, tower.x, tower.y) <= range * range;
      if (active) {
        ctx.strokeStyle = 'rgba(85, 190, 255, 0.18)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(tower.x, tower.y);
        ctx.lineTo(player.x, player.y);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(177, 239, 255, 0.78)';
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        ctx.moveTo(tower.x, tower.y);
        ctx.lineTo(player.x, player.y);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(tower.x, tower.y);
      ctx.globalAlpha = active ? 1 : 0.55;
      ctx.beginPath();
      for (let index = 0; index < 6; index += 1) {
        const angle = index * Math.PI / 3 - Math.PI / 2;
        const x = Math.cos(angle) * tower.r;
        const y = Math.sin(angle) * tower.r;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = '#203a55';
      ctx.fill();
      ctx.strokeStyle = '#8ddcff';
      ctx.lineWidth = 0.05;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 0.12, 0, Math.PI * 2);
      ctx.fillStyle = active ? '#b8f1ff' : '#5f8199';
      ctx.fill();
      ctx.strokeStyle = '#e3fbff';
      ctx.lineWidth = 0.025;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-0.1, -0.18);
      ctx.lineTo(0, -0.44);
      ctx.lineTo(0.1, -0.18);
      ctx.strokeStyle = '#8ddcff';
      ctx.lineWidth = 0.04;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawGrenades(ctx) {
    for (const grenade of state.grenades) {
      if (grenade.dead) continue;
      const target = state.enemies.find((enemy) => enemy.id === grenade.targetId && !enemy.dead);
      let x = grenade.x;
      let y = grenade.y;
      if (target) {
        const offset = target.r * 0.72;
        x = target.x + offset;
        y = target.y - offset;
      }
      ctx.beginPath();
      ctx.arc(x, y, target ? 0.075 : 0.1, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe66d';
      ctx.fill();
      ctx.strokeStyle = '#ffb84d';
      ctx.lineWidth = 0.025;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x - 0.02, y - 0.02, 0.025, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 220, 0.9)';
      ctx.fill();
    }
  }

  function drawBalloons(ctx) {
    for (const balloon of state.balloons) {
      if (balloon.dead) continue;
      ctx.beginPath();
      ctx.ellipse(balloon.x, balloon.y, 0.26, 0.34, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ff9ad5c1';
      ctx.fill();
      ctx.strokeStyle = '#ffe0f2c1';
      ctx.lineWidth = 0.04;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(balloon.x, balloon.y + 0.34);
      ctx.lineTo(balloon.x + 0.05, balloon.y + 0.5);
      ctx.strokeStyle = 'rgba(255, 220, 240, 0.8)';
      ctx.lineWidth = 0.025;
      ctx.stroke();
    }
  }

  function drawUndeadGuard(ctx) {
    const guard = state.undeadGuard;
    if (!guard || guard.dead) return;
    ctx.save();
    ctx.translate(guard.x, guard.y);
    ctx.globalAlpha = 0.9;

    ctx.beginPath();
    ctx.arc(0, 0, guard.r + 0.12, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(120, 190, 255, 0.12)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, guard.r, 0, Math.PI * 2);
    ctx.fillStyle = guard.hitFlash > 0 ? '#ffffff' : '#a9d7ff';
    ctx.fill();
    ctx.strokeStyle = '#5e96c9';
    ctx.lineWidth = 0.05;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-0.08, -0.05, 0.05, 0, Math.PI * 2);
    ctx.arc(0.1, -0.05, 0.05, 0, Math.PI * 2);
    ctx.fillStyle = '#233a55';
    ctx.fill();

    if (guard.soulsUsed >= 30) {
      ctx.save();
      ctx.translate(0, -0.02);

      ctx.beginPath();
      ctx.moveTo(-0.15, -0.1);
      ctx.quadraticCurveTo(-0.32, -0.24, -0.43, -0.42);
      ctx.quadraticCurveTo(-0.26, -0.28, -0.05, -0.22);
      ctx.closePath();
      ctx.fillStyle = '#d9c8a4';
      ctx.fill();
      ctx.strokeStyle = '#f3e6c8';
      ctx.lineWidth = 0.025;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0.15, -0.1);
      ctx.quadraticCurveTo(0.32, -0.24, 0.43, -0.42);
      ctx.quadraticCurveTo(0.26, -0.28, 0.05, -0.22);
      ctx.closePath();
      ctx.fillStyle = '#d9c8a4';
      ctx.fill();
      ctx.strokeStyle = '#f3e6c8';
      ctx.lineWidth = 0.025;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -0.12, 0.21, Math.PI, 0);
      ctx.lineTo(0.21, -0.11);
      ctx.lineTo(-0.21, -0.11);
      ctx.closePath();
      ctx.fillStyle = '#6f8098';
      ctx.fill();
      ctx.strokeStyle = '#d4e4f2';
      ctx.lineWidth = 0.04;
      ctx.stroke();

      ctx.fillStyle = '#c7a45c';
      ctx.fillRect(-0.22, -0.14, 0.44, 0.06);
      ctx.fillStyle = '#8a6a32';
      ctx.fillRect(-0.22, -0.11, 0.44, 0.022);

      ctx.beginPath();
      ctx.moveTo(0, -0.1);
      ctx.lineTo(0, 0.02);
      ctx.strokeStyle = '#c9d9e8';
      ctx.lineWidth = 0.035;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-0.16, -0.11, 0.024, 0, Math.PI * 2);
      ctx.arc(0.16, -0.11, 0.024, 0, Math.PI * 2);
      ctx.fillStyle = '#f2d58a';
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    const ratio = clamp(guard.hp / guard.maxHp, 0, 1);
    ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
    ctx.fillRect(guard.x - 0.4, guard.y - guard.r - 0.28, 0.8, 0.07);
    ctx.fillStyle = '#a9d7ff';
    ctx.fillRect(guard.x - 0.4, guard.y - guard.r - 0.28, 0.8 * ratio, 0.07);
  }

  function drawIceStandoffOrbs(ctx) {
    const player = state.player;
    if (!player) return;
    const weapon = player.weapons.find((item) => item.id === 'iceStandoff' && item.standoffTimer > 0);
    if (!weapon) return;

    const offset = player.r;
    const time = performance.now() / 1000;
    for (const dx of [-1, 1]) {
      for (const dy of [-1, 1]) {
        const x = player.x + dx * offset;
        const y = player.y + dy * offset;
        const pulse = 0.75 + Math.sin(time * 6 + dx + dy) * 0.15;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 0.16);
        glow.addColorStop(0, 'rgba(210, 248, 255, 0.95)');
        glow.addColorStop(0.45, 'rgba(92, 192, 255, 0.55)');
        glow.addColorStop(1, 'rgba(92, 192, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 0.16 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 0.065, 0, Math.PI * 2);
        ctx.fillStyle = '#e8fbff';
        ctx.fill();
        ctx.strokeStyle = 'rgba(123, 213, 255, 0.9)';
        ctx.lineWidth = 0.025;
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function drawSymbioticVulture(ctx) {
    const vulture = state.vulture;
    if (!vulture) return;
    const flap = Math.sin(performance.now() / 90) * 0.16;
    ctx.save();
    ctx.translate(vulture.x, vulture.y);
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.2, 0.15, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#4a3b33';
    ctx.fill();
    ctx.strokeStyle = '#c49a6c';
    ctx.lineWidth = 0.03;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-0.12, -0.06);
    ctx.quadraticCurveTo(-0.42, -0.24 - flap, -0.55, 0.02);
    ctx.quadraticCurveTo(-0.32, 0.02, -0.12, 0.08);
    ctx.closePath();
    ctx.fillStyle = '#6a5344';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0.12, -0.06);
    ctx.quadraticCurveTo(0.42, -0.24 + flap, 0.55, 0.02);
    ctx.quadraticCurveTo(0.32, 0.02, 0.12, 0.08);
    ctx.closePath();
    ctx.fillStyle = '#6a5344';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0.1, -0.04);
    ctx.lineTo(0.27, 0.01);
    ctx.lineTo(0.1, 0.06);
    ctx.closePath();
    ctx.fillStyle = '#e6b35e';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0.11, -0.07, 0.032, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe9b5';
    ctx.fill();
    ctx.restore();
  }

  function drawCart(ctx) {
    const cart = state.cart;
    if (!cart) return;
    const time = performance.now() / 1000;
    const halfW = 0.4;
    const halfH = 0.25;

    ctx.save();
    ctx.translate(cart.x, cart.y);
    ctx.rotate(cart.angle);

    // 尾焰全部从车尾喷出，车头保持干净。
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const rearGlow = ctx.createRadialGradient(-halfW - 0.08, 0, 0, -halfW - 0.08, 0, 0.55);
    rearGlow.addColorStop(0, 'rgba(255, 226, 132, 0.55)');
    rearGlow.addColorStop(0.5, 'rgba(255, 96, 22, 0.22)');
    rearGlow.addColorStop(1, 'rgba(255, 50, 10, 0)');
    ctx.fillStyle = rearGlow;
    ctx.beginPath();
    ctx.arc(-halfW - 0.08, 0, 0.55, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 5; i += 1) {
      const y = -0.17 + i * 0.085;
      const flicker = Math.sin(time * 9 + i * 1.9) * 0.08;
      const length = 0.34 + flicker + (i % 2) * 0.06;
      const half = 0.048 + (i % 2) * 0.012;
      ctx.beginPath();
      ctx.moveTo(-halfW + 0.02, y - half);
      ctx.quadraticCurveTo(-halfW - length * 0.55, y - half * 0.5, -halfW - length, y);
      ctx.quadraticCurveTo(-halfW - length * 0.55, y + half * 0.5, -halfW + 0.02, y + half);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 108, 22, 0.7)' : 'rgba(255, 220, 96, 0.58)';
      ctx.fill();
    }

    for (let i = 0; i < 8; i += 1) {
      const sparkX = -halfW - 0.16 - ((time * 0.9 + i * 0.17) % 0.6);
      const sparkY = Math.sin(time * 4.5 + i * 1.7) * 0.24;
      ctx.beginPath();
      ctx.arc(sparkX, sparkY, 0.014 + (i % 3) * 0.006, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 239, 155, 0.85)' : 'rgba(255, 116, 32, 0.75)';
      ctx.fill();
    }
    ctx.restore();

    // 俯视车体：完整覆盖 0.8 × 0.5 的矩形碰撞箱。
    ctx.save();
    ctx.shadowColor = 'rgba(255, 72, 14, 0.6)';
    ctx.shadowBlur = 12;
    ctx.fillStyle = 'rgba(70, 13, 7, 0.94)';
    ctx.fillRect(-halfW, -halfH, halfW * 2, halfH * 2);
    ctx.restore();

    const bodyGradient = ctx.createLinearGradient(-halfW, 0, halfW, 0);
    bodyGradient.addColorStop(0, 'rgba(148, 30, 8, 0.96)');
    bodyGradient.addColorStop(0.55, 'rgba(255, 104, 24, 0.97)');
    bodyGradient.addColorStop(1, 'rgba(255, 214, 105, 0.98)');
    ctx.fillStyle = bodyGradient;
    ctx.fillRect(-halfW + 0.025, -halfH + 0.025, halfW * 2 - 0.05, halfH * 2 - 0.05);

    ctx.strokeStyle = 'rgba(255, 225, 139, 0.72)';
    ctx.lineWidth = 0.025;
    ctx.beginPath();
    ctx.moveTo(-0.27, -0.205);
    ctx.lineTo(0.27, -0.205);
    ctx.moveTo(-0.27, 0.205);
    ctx.lineTo(0.27, 0.205);
    ctx.stroke();

    // 俯视视角下的四个车轮，全部藏在矩形碰撞箱内部。
    for (const wheelX of [-0.27, 0.27]) {
      for (const wheelY of [-0.21, 0.21]) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(wheelX, wheelY, 0.095, 0.042, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#2b0c08';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 151, 53, 0.9)';
        ctx.lineWidth = 0.022;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(wheelX, wheelY, 0.04, 0.016, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 215, 112, 0.75)';
        ctx.fill();
        ctx.restore();
      }
    }

    // 驾驶舱挡风玻璃。
    ctx.beginPath();
    ctx.moveTo(-0.03, -0.17);
    ctx.lineTo(0.17, -0.135);
    ctx.lineTo(0.2, 0.135);
    ctx.lineTo(-0.03, 0.17);
    ctx.closePath();
    ctx.fillStyle = 'rgba(62, 13, 8, 0.76)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 172, 66, 0.7)';
    ctx.lineWidth = 0.025;
    ctx.stroke();

    // 车头灯与车头火焰核心。
    for (const lightY of [-0.12, 0.12]) {
      ctx.beginPath();
      ctx.arc(0.33, lightY, 0.045, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 254, 218, 0.95)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0.33, lightY, 0.095, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 224, 105, 0.18)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(0.02, 0, 0.14, 0.07, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 247, 191, 0.88)';
    ctx.fill();

    // 车尾排气口。
    for (const ventY of [-0.13, 0.13]) {
      ctx.beginPath();
      ctx.arc(-halfW + 0.02, ventY, 0.055, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(45, 11, 7, 0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 164, 56, 0.85)';
      ctx.lineWidth = 0.022;
      ctx.stroke();
    }

    // 完整矩形碰撞箱边界。
    ctx.strokeStyle = 'rgba(255, 231, 151, 0.95)';
    ctx.lineWidth = 0.045;
    ctx.strokeRect(-halfW, -halfH, halfW * 2, halfH * 2);

    ctx.strokeStyle = 'rgba(255, 255, 232, 0.9)';
    ctx.lineWidth = 0.028;
    const corner = 0.075;
    for (const cornerX of [-halfW, halfW]) {
      for (const cornerY of [-halfH, halfH]) {
        const sx = cornerX < 0 ? 1 : -1;
        const sy = cornerY < 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(cornerX + sx * corner, cornerY);
        ctx.lineTo(cornerX, cornerY);
        ctx.lineTo(cornerX, cornerY + sy * corner);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawExperienceOrbs(ctx) {
    const scroll = state.player
      ? state.player.weapons.find((weapon) => weapon.id === 'experienceScroll')
      : null;
    if (!scroll || scroll.orbs <= 0) return;
    for (let i = 0; i < scroll.orbs; i += 1) {
      const angle = (i / Math.max(1, scroll.orbs)) * Math.PI * 2 + performance.now() / 900;
      const radius = 0.55 + (i % 3) * 0.12;
      ctx.beginPath();
      ctx.arc(
        state.player.x + Math.cos(angle) * radius,
        state.player.y + Math.sin(angle) * radius,
        0.075,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = '#a8ffb8';
      ctx.fill();
    }
  }

  function drawEffects(ctx) {
    for (const effect of state.effects) {
      const alpha = clamp(effect.life / effect.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (effect.kind === 'ring') {
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r * (1.15 - alpha * 0.15), 0, Math.PI * 2);
        ctx.strokeStyle = effect.color;
        ctx.lineWidth = 0.08;
        ctx.stroke();
      } else if (effect.kind === 'phantomBurst') {
        const progress = 1 - alpha;
        ctx.strokeStyle = 'rgba(210, 190, 255, 0.9)';
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, 0.7 + progress * 1.15, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 2; i += 1) {
          const arcAngle = (effect.angle || 0) + i * Math.PI + progress * 0.8;
          ctx.beginPath();
          ctx.arc(
            effect.x,
            effect.y,
            0.55 + progress * 0.8,
            arcAngle - 0.58,
            arcAngle + 0.58
          );
          ctx.strokeStyle = 'rgba(164, 124, 255, 0.9)';
          ctx.lineWidth = 0.14 * (1 - progress * 0.45);
          ctx.stroke();
        }

        const glow = ctx.createRadialGradient(effect.x, effect.y, 0.05, effect.x, effect.y, 0.8);
        glow.addColorStop(0, 'rgba(230, 218, 255, 0.32)');
        glow.addColorStop(1, 'rgba(140, 96, 240, 0)');
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      } else if (effect.kind === 'chicken') {
        ctx.translate(effect.x, effect.y);
        ctx.rotate(-0.45);
        ctx.fillStyle = '#b9783b';
        ctx.beginPath();
        ctx.ellipse(0, 0, 0.11, 0.07, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f5e3c0';
        ctx.lineWidth = 0.035;
        ctx.beginPath();
        ctx.moveTo(0.06, 0.02);
        ctx.lineTo(0.2, 0.12);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0.21, 0.13, 0.04, 0, Math.PI * 2);
        ctx.fillStyle = '#f5e3c0';
        ctx.fill();
      } else if (effect.kind === 'followRing') {
        const progress = 1 - alpha;
        ctx.beginPath();
        ctx.arc(
          effect.x,
          effect.y,
          effect.r + (effect.rMax - effect.r) * progress,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = effect.color;
        ctx.lineWidth = 0.06;
        ctx.stroke();
      } else if (effect.kind === 'forestBurst') {
        const progress = 1 - alpha;
        const radius = effect.r * (0.35 + progress * 0.65);
        ctx.fillStyle = `rgba(80, 130, 55, ${0.1 * alpha})`;
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = effect.color;
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 0.04;
        for (let i = 0; i < 10; i += 1) {
          const angle = (i / 10) * Math.PI * 2 + progress * 0.5;
          ctx.beginPath();
          ctx.moveTo(
            effect.x + Math.cos(angle) * radius * 0.42,
            effect.y + Math.sin(angle) * radius * 0.42
          );
          ctx.quadraticCurveTo(
            effect.x + Math.cos(angle + 0.3) * radius * 0.78,
            effect.y + Math.sin(angle + 0.3) * radius * 0.78,
            effect.x + Math.cos(angle + 0.1) * radius,
            effect.y + Math.sin(angle + 0.1) * radius
          );
          ctx.stroke();
        }
      } else if (effect.kind === 'frostBeam') {
        ctx.save();
        ctx.translate(effect.x, effect.y);
        ctx.rotate(effect.angle || 0);
        ctx.fillStyle = `rgba(126, 232, 255, ${0.2 * alpha})`;
        ctx.fillRect(0, -effect.width / 2, effect.length, effect.width);
        ctx.strokeStyle = `rgba(224, 251, 255, ${0.75 * alpha})`;
        ctx.lineWidth = Math.max(0.035, effect.width * 0.08);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(effect.length, 0);
        ctx.stroke();
        ctx.restore();
      } else if (effect.kind === 'beam') {
        ctx.beginPath();
        ctx.moveTo(effect.x1, effect.y1);
        ctx.lineTo(effect.x2, effect.y2);
        ctx.strokeStyle = effect.color;
        ctx.lineWidth = 0.12;
        ctx.stroke();
      } else if (effect.kind === 'lightning') {
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r, 0, Math.PI * 2);
        ctx.strokeStyle = effect.color;
        ctx.lineWidth = 0.1;
        ctx.stroke();
      } else if (effect.kind === 'iceWave') {
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
        ctx.strokeStyle = '#a9eaff';
        ctx.lineWidth = 0.12;
        ctx.stroke();
      } else if (effect.kind === 'iceShatter') {
        const progress = 1 - alpha;
        const radius = effect.r * (0.55 + progress * 1.15);
        ctx.translate(effect.x, effect.y);

        ctx.fillStyle = `rgba(215, 248, 255, ${0.26 * alpha})`;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(155, 231, 255, ${0.82 * alpha})`;
        ctx.lineWidth = 0.045;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.7, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 9; i += 1) {
          const angle = (i / 9) * Math.PI * 2 + (effect.seed || 0);
          const distance = radius * (0.38 + progress * 0.9);
          const size = 0.16 * (1 - progress * 0.35);
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const px = -sin;
          const py = cos;
          const x = cos * distance;
          const y = sin * distance;
          ctx.beginPath();
          ctx.moveTo(x + cos * size, y + sin * size);
          ctx.lineTo(x + px * size * 0.42, y + py * size * 0.42);
          ctx.lineTo(x - px * size * 0.42, y - py * size * 0.42);
          ctx.closePath();
          ctx.fillStyle = `rgba(196, 243, 255, ${0.75 * alpha})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(245, 253, 255, ${0.55 * alpha})`;
          ctx.lineWidth = 0.012;
          ctx.stroke();
        }
      } else if (effect.kind === 'flameFade') {
        const progress = 1 - alpha;
        ctx.translate(effect.x, effect.y);

        ctx.fillStyle = `rgba(255, 145, 74, ${0.12 * alpha})`;
        ctx.beginPath();
        ctx.arc(0, 0, effect.r * (0.55 + progress * 0.7), 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 186, 100, ${0.62 * alpha})`;
        ctx.lineWidth = 0.045;
        ctx.beginPath();
        ctx.arc(0, 0, effect.r * (0.55 + progress * 0.7), 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 7; i += 1) {
          const angle = (i / 7) * Math.PI * 2 + (effect.seed || 0);
          const distance = effect.r * (0.18 + progress * 0.8) * (0.65 + (i % 3) * 0.18);
          const x = Math.cos(angle) * distance;
          const y = Math.sin(angle) * distance - progress * 0.35;
          const size = 0.1 * (1 - progress * 0.45);
          ctx.fillStyle = i % 2 === 0
            ? `rgba(255, 191, 104, ${0.72 * alpha})`
            : `rgba(255, 96, 72, ${0.58 * alpha})`;
          ctx.beginPath();
          ctx.moveTo(x, y - size * 1.8);
          ctx.quadraticCurveTo(x + size, y, x, y + size * 1.4);
          ctx.quadraticCurveTo(x - size, y, x, y - size * 1.8);
          ctx.fill();
        }
      } else if (effect.kind === 'batSlash') {
        const progress = 1 - alpha;
        const maxSweep = 2.2;
        const lead = effect.angle - maxSweep / 2 + progress * maxSweep;
        const from = lead - 1.35;
        const to = lead;
        ctx.lineCap = 'round';
        ctx.strokeStyle = effect.color;
        ctx.globalAlpha = alpha * 0.32;
        ctx.lineWidth = 0.55 * (1 - progress * 0.75);
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r, from, to);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.9;
        ctx.lineWidth = 0.24 * (1 - progress * 0.7);
        ctx.strokeStyle = '#ffe3a8';
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r, from, to);
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 0.09 * (1 - progress * 0.55);
        ctx.strokeStyle = '#fff7e2';
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r * 0.985, from, to);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 250, 232, ${alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(
          effect.x + Math.cos(lead) * effect.r,
          effect.y + Math.sin(lead) * effect.r,
          0.09 * (1 - progress * 0.5),
          0,
          Math.PI * 2
        );
        ctx.fill();
      } else if (effect.kind === 'immortalSlash') {
        const progress = 1 - alpha;
        const length = effect.length * (0.65 + progress * 0.35);
        const shift = 0.12 * progress;
        ctx.save();
        ctx.translate(
          effect.x + Math.cos(effect.angle) * shift,
          effect.y + Math.sin(effect.angle) * shift
        );
        ctx.rotate(effect.angle);
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(143, 232, 255, 0.35)';
        ctx.lineWidth = 0.24 * (1 - progress * 0.45);
        ctx.beginPath();
        ctx.moveTo(-length / 2, 0);
        ctx.lineTo(length / 2, 0);
        ctx.stroke();
        ctx.strokeStyle = effect.color;
        ctx.lineWidth = 0.09 * (1 - progress * 0.55);
        ctx.beginPath();
        ctx.moveTo(-length / 2, 0);
        ctx.lineTo(length / 2, 0);
        ctx.stroke();
        ctx.strokeStyle = '#f4ffff';
        ctx.lineWidth = 0.035;
        ctx.beginPath();
        ctx.moveTo(-length * 0.42, 0);
        ctx.lineTo(length * 0.42, 0);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(length / 2, 0, 0.055 * (1 - progress * 0.6), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (effect.kind === 'crossStar') {
        const progress = 1 - alpha;
        const radius = effect.r * (0.2 + progress * 0.8);
        const thin = 0.13 * (1 - progress);
        ctx.save();
        ctx.translate(effect.x, effect.y);
        ctx.fillStyle = effect.color;
        for (let i = 0; i < 2; i += 1) {
          ctx.rotate(i === 0 ? 0 : Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(-radius, 0);
          ctx.lineTo(0, -thin);
          ctx.lineTo(radius, 0);
          ctx.lineTo(0, thin);
          ctx.closePath();
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 0.12 * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = '#fff4dc';
        ctx.fill();
        ctx.restore();
      } else if (effect.kind === 'mudSink') {
        const progress = 1 - alpha;
        const radius = effect.r * (0.55 + progress * 0.5);
        ctx.fillStyle = `rgba(74, 44, 26, ${0.4 * alpha})`;
        ctx.beginPath();
        ctx.ellipse(effect.x, effect.y, radius, radius * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(168, 112, 72, ${0.55 * alpha})`;
        ctx.lineWidth = 0.05;
        ctx.stroke();
        ctx.fillStyle = `rgba(196, 148, 104, ${0.6 * alpha})`;
        for (let i = 0; i < 4; i += 1) {
          const angle = (i / 4) * Math.PI * 2 + 0.6;
          const distance = radius * (0.35 + progress * 0.4);
          ctx.beginPath();
          ctx.arc(
            effect.x + Math.cos(angle) * distance,
            effect.y + Math.sin(angle) * distance * 0.55,
            0.04 * (1 - progress),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      } else if (effect.kind === 'necroSlash') {
        const progress = 1 - alpha;
        const sweep = 0.38 * progress;
        const start = effect.angle - Math.PI / 2 + sweep;
        const end = effect.angle + Math.PI / 2 - sweep * 0.25;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r, start, end);
        ctx.arc(effect.x, effect.y, effect.r * 0.78, end, start, true);
        ctx.closePath();
        ctx.fillStyle = 'rgba(112, 184, 255, 0.18)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r, start, end);
        ctx.strokeStyle = 'rgba(90, 170, 255, 0.36)';
        ctx.lineWidth = 0.24;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r, start, end);
        ctx.strokeStyle = '#e8f8ff';
        ctx.lineWidth = 0.065;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r * 0.86, start + 0.08, end);
        ctx.strokeStyle = 'rgba(130, 208, 255, 0.72)';
        ctx.lineWidth = 0.04;
        ctx.stroke();

        for (let i = 0; i < 4; i += 1) {
          const sparkAngle = end + (i - 1.5) * 0.1;
          const sparkRadius = effect.r + 0.08 + Math.sin(i * 2.1) * 0.05;
          const sparkX = effect.x + Math.cos(sparkAngle) * sparkRadius;
          const sparkY = effect.y + Math.sin(sparkAngle) * sparkRadius;
          ctx.beginPath();
          ctx.arc(sparkX, sparkY, 0.035 + i * 0.006, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#eaffff' : '#8dd4ff';
          ctx.fill();
        }
        ctx.restore();
      } else if (effect.kind === 'bloodBeams') {
        const beamCount = effect.count || 12;
        const halfWidth = 0.09;
        for (let i = 0; i < beamCount; i += 1) {
          const angle = (i / beamCount) * Math.PI * 2;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const perpX = -sin;
          const perpY = cos;
          const midX = effect.x + cos * effect.length * 0.5;
          const midY = effect.y + sin * effect.length * 0.5;
          const farX = effect.x + cos * effect.length;
          const farY = effect.y + sin * effect.length;
          ctx.beginPath();
          ctx.moveTo(effect.x, effect.y);
          ctx.lineTo(midX + perpX * halfWidth, midY + perpY * halfWidth);
          ctx.lineTo(farX, farY);
          ctx.lineTo(midX - perpX * halfWidth, midY - perpY * halfWidth);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 146, 55, 0.28)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 196, 104, 0.68)';
          ctx.lineWidth = 0.022;
          ctx.stroke();
        }
      } else if (effect.kind === 'cone') {
        ctx.beginPath();
        ctx.moveTo(effect.x, effect.y);
        ctx.arc(effect.x, effect.y, effect.r, effect.angle - effect.halfAngle, effect.angle + effect.halfAngle);
        ctx.closePath();
        ctx.fillStyle = effect.color;
        ctx.globalAlpha *= 0.18;
        ctx.fill();
      } else if (effect.kind === 'fleshSwing') {
        const progress = 1 - alpha;
        const sweep = -Math.PI / 2 + progress * Math.PI;
        ctx.beginPath();
        ctx.moveTo(effect.x, effect.y);
        ctx.arc(effect.x, effect.y, effect.r, effect.angle + sweep - 0.32, effect.angle + sweep + 0.32);
        ctx.closePath();
        ctx.fillStyle = `rgba(201, 68, 88, ${0.18 + alpha * 0.16})`;
        ctx.fill();
        ctx.save();
        ctx.translate(effect.x, effect.y);
        ctx.rotate(effect.angle + sweep);
        ctx.fillStyle = '#b93045';
        ctx.fillRect(0.25, -0.16, 1.85, 0.32);
        ctx.fillStyle = '#8f3dff';
        ctx.fillRect(0.55, -0.16, 0.16, 0.32);
        ctx.fillRect(1.42, -0.16, 0.14, 0.32);
        ctx.fillStyle = '#45b8ff';
        ctx.fillRect(0.9, -0.16, 0.12, 0.32);
        ctx.fillRect(1.75, -0.16, 0.1, 0.32);
        ctx.strokeStyle = '#ff9aa8';
        ctx.lineWidth = 0.035;
        ctx.strokeRect(0.25, -0.16, 1.85, 0.32);
        ctx.restore();
      } else if (effect.kind === 'fleshExplosion') {
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r * (1.2 - alpha * 0.2), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(160, 68, 214, ${alpha * 0.2})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 154, 220, 0.8)';
        ctx.lineWidth = 0.1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.r * 0.58, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 232, 150, 0.65)';
        ctx.lineWidth = 0.05;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawDramaPuppet(ctx) {
    const puppet = state.dramaPuppet;
    if (!puppet) return;
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 320);
    const bob = Math.sin(performance.now() / 500) * 0.04;

    ctx.save();
    ctx.translate(puppet.x, puppet.y + bob);

    ctx.beginPath();
    ctx.arc(0, 0, 0.72, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180, 140, 255, ${0.1 + pulse * 0.08})`;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, 0.58, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(28, 18, 48, 0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(213, 184, 255, 0.7)';
    ctx.lineWidth = 0.025;
    ctx.stroke();

    // 左半张笑脸。
    ctx.beginPath();
    ctx.moveTo(-0.02, -0.4);
    ctx.quadraticCurveTo(-0.48, -0.3, -0.5, 0.05);
    ctx.quadraticCurveTo(-0.42, 0.42, -0.02, 0.46);
    ctx.closePath();
    ctx.fillStyle = 'rgba(230, 183, 255, 0.9)';
    ctx.fill();

    // 右半张怒脸。
    ctx.beginPath();
    ctx.moveTo(0.02, -0.4);
    ctx.quadraticCurveTo(0.48, -0.3, 0.5, 0.05);
    ctx.quadraticCurveTo(0.42, 0.42, 0.02, 0.46);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 154, 184, 0.9)';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -0.42);
    ctx.lineTo(0, 0.48);
    ctx.strokeStyle = 'rgba(50, 20, 60, 0.8)';
    ctx.lineWidth = 0.025;
    ctx.stroke();

    // 笑眼与怒眼。
    ctx.beginPath();
    ctx.arc(-0.24, -0.08, 0.09, 0, Math.PI * 2);
    ctx.fillStyle = '#2b133d';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0.13, -0.16);
    ctx.lineTo(0.3, -0.08);
    ctx.moveTo(0.13, -0.08);
    ctx.lineTo(0.3, -0.16);
    ctx.strokeStyle = '#2b133d';
    ctx.lineWidth = 0.04;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-0.25, 0.18);
    ctx.quadraticCurveTo(-0.12, 0.32, 0.02, 0.2);
    ctx.moveTo(0.12, 0.2);
    ctx.quadraticCurveTo(0.26, 0.2, 0.31, 0.32);
    ctx.strokeStyle = '#3a1531';
    ctx.lineWidth = 0.035;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 0.48);
    ctx.lineTo(0, 0.7);
    ctx.strokeStyle = 'rgba(205, 175, 255, 0.65)';
    ctx.lineWidth = 0.025;
    ctx.stroke();

    ctx.restore();
  }

  function drawTraps(ctx) {
    for (const trap of state.traps) {
      if (trap.dead) continue;
      const half = trap.size / 2;

      ctx.fillStyle = 'rgba(255, 183, 77, 0.12)';
      ctx.fillRect(trap.x - half, trap.y - half, trap.size, trap.size);
      ctx.strokeStyle = '#ffcf72';
      ctx.lineWidth = 0.06;
      ctx.strokeRect(trap.x - half, trap.y - half, trap.size, trap.size);

      ctx.strokeStyle = 'rgba(255, 207, 114, 0.55)';
      ctx.lineWidth = 0.035;
      ctx.beginPath();
      ctx.moveTo(trap.x - half * 0.6, trap.y);
      ctx.lineTo(trap.x + half * 0.6, trap.y);
      ctx.stroke();

      for (let i = 0; i < trap.triggers; i += 1) {
        ctx.beginPath();
        ctx.arc(trap.x - 0.18 + i * 0.18, trap.y + half * 0.65, 0.035, 0, Math.PI * 2);
        ctx.fillStyle = '#ffcf72';
        ctx.fill();
      }
    }
  }

  function drawBombs(ctx) {
    for (const bomb of state.bombs) {
      if (bomb.dead) continue;
      const accent = bomb.musicTrack === 'B' ? '#8fe0c7' : '#c7a6ff';
      const border = bomb.musicTrack === 'B' ? '#3f8f80' : '#6e4d9f';

      ctx.beginPath();
      ctx.arc(bomb.x, bomb.y, bomb.r, 0, Math.PI * 2);
      ctx.fillStyle = bomb.hitFlash > 0 ? '#ffffff' : accent;
      ctx.fill();
      ctx.lineWidth = 0.06;
      ctx.strokeStyle = border;
      ctx.stroke();

      ctx.fillStyle = '#261a3f';
      ctx.beginPath();
      ctx.arc(bomb.x - 0.08, bomb.y - 0.04, 0.045, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(bomb.x + 0.08, bomb.y - 0.04, 0.045, 0, Math.PI * 2);
      ctx.fill();

      const ratio = clamp(bomb.hp / bomb.maxHp, 0, 1);
      ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
      ctx.fillRect(bomb.x - 0.4, bomb.y - 0.58, 0.8, 0.08);
      ctx.fillStyle = accent;
      ctx.fillRect(bomb.x - 0.4, bomb.y - 0.58, 0.8 * ratio, 0.08);
    }
  }

  function drawUtensilShape(ctx, form, x, y, rotation, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const strokeBody = (color, width) => {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(-0.2, 0);
      ctx.lineTo(0.045, 0);
      ctx.stroke();
      if (form === 'fork') {
        for (let index = -1; index <= 1; index += 1) {
          ctx.beginPath();
          ctx.moveTo(0.035, index * 0.045);
          ctx.lineTo(0.18, index * 0.072);
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.ellipse(0.12, 0, 0.095, 0.062, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    strokeBody('rgba(36, 29, 24, 0.62)', 0.092);
    strokeBody('#f8f4e8', 0.075);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 0.02;
    ctx.beginPath();
    ctx.moveTo(-0.16, -0.018);
    ctx.lineTo(0.03, -0.018);
    ctx.stroke();
    ctx.restore();
  }

  function drawPineappleBomb(ctx, x, y, pulse, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * (1 + pulse * 0.035), scale * (1 + pulse * 0.035));

    // 绿色叶冠
    ctx.fillStyle = '#4d8a3a';
    ctx.strokeStyle = '#285329';
    ctx.lineWidth = 0.025;
    const leaves = [
      { x: -0.1, y: -0.28, tx: -0.18, ty: -0.62 },
      { x: -0.04, y: -0.3, tx: -0.06, ty: -0.7 },
      { x: 0.03, y: -0.3, tx: 0.05, ty: -0.7 },
      { x: 0.1, y: -0.28, tx: 0.18, ty: -0.6 }
    ];
    for (const leaf of leaves) {
      ctx.beginPath();
      ctx.moveTo(leaf.x - 0.045, leaf.y);
      ctx.quadraticCurveTo(leaf.x - 0.02, leaf.ty * 0.65, leaf.tx, leaf.ty);
      ctx.quadraticCurveTo(leaf.x + 0.035, leaf.ty * 0.58, leaf.x + 0.045, leaf.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 果实本体
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.27, 0.36, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#d9a23c';
    ctx.fill();
    ctx.strokeStyle = '#7a4a1d';
    ctx.lineWidth = 0.045;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.245, 0.335, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = 'rgba(126, 76, 26, 0.58)';
    ctx.lineWidth = 0.035;
    for (let offset = -0.5; offset <= 0.5; offset += 0.16) {
      ctx.beginPath();
      ctx.moveTo(-0.35, offset - 0.3);
      ctx.lineTo(0.35, offset + 0.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-0.35, offset + 0.3);
      ctx.lineTo(0.35, offset - 0.3);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(92, 53, 22, 0.4)';
    for (let index = 0; index < 8; index += 1) {
      const angle = index * 2.3;
      const radius = 0.05 + (index % 3) * 0.07;
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * radius, Math.sin(angle) * 0.14, 0.018, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 高光
    ctx.strokeStyle = 'rgba(255, 232, 158, 0.6)';
    ctx.lineWidth = 0.025;
    ctx.beginPath();
    ctx.arc(-0.07, -0.04, 0.15, 2.1, 3.15);
    ctx.stroke();
    ctx.restore();
  }

  function drawClownMask(ctx, x, y, inverted, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    if (inverted) ctx.rotate(Math.PI);
    ctx.scale(scale, scale);

    // 面具轮廓
    ctx.beginPath();
    ctx.moveTo(0, -0.32);
    ctx.bezierCurveTo(0.18, -0.32, 0.25, -0.14, 0.2, 0.08);
    ctx.bezierCurveTo(0.16, 0.26, 0.06, 0.34, 0, 0.36);
    ctx.bezierCurveTo(-0.06, 0.34, -0.16, 0.26, -0.2, 0.08);
    ctx.bezierCurveTo(-0.25, -0.14, -0.18, -0.32, 0, -0.32);
    ctx.closePath();
    ctx.fillStyle = '#f0e4cd';
    ctx.fill();
    ctx.strokeStyle = '#4c2029';
    ctx.lineWidth = 0.035;
    ctx.stroke();

    // 下巴小铃铛，翻面后会出现在上方
    ctx.beginPath();
    ctx.moveTo(0, 0.34);
    ctx.lineTo(0, 0.4);
    ctx.strokeStyle = '#9a6b32';
    ctx.lineWidth = 0.018;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0.415, 0.035, 0, Math.PI * 2);
    ctx.fillStyle = '#d8a65a';
    ctx.fill();
    ctx.strokeStyle = '#6d451f';
    ctx.lineWidth = 0.015;
    ctx.stroke();

    // 眼洞
    ctx.fillStyle = '#26131b';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 0.035, -0.14);
      ctx.lineTo(side * 0.115, -0.1);
      ctx.lineTo(side * 0.07, -0.035);
      ctx.lineTo(side * 0.015, -0.075);
      ctx.closePath();
      ctx.fill();
    }

    // 红色鼻头与笑嘴
    ctx.fillStyle = '#c63d46';
    ctx.beginPath();
    ctx.arc(0, 0.015, 0.045, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8d2633';
    ctx.lineWidth = 0.028;
    ctx.beginPath();
    ctx.moveTo(-0.12, 0.11);
    ctx.quadraticCurveTo(0, 0.28, 0.12, 0.11);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 224, 199, 0.9)';
    ctx.lineWidth = 0.018;
    ctx.beginPath();
    ctx.moveTo(-0.1, 0.13);
    ctx.quadraticCurveTo(0, 0.24, 0.1, 0.13);
    ctx.stroke();

    // 面具裂纹和腮红
    ctx.strokeStyle = 'rgba(94, 55, 58, 0.55)';
    ctx.lineWidth = 0.015;
    ctx.beginPath();
    ctx.moveTo(-0.15, -0.2);
    ctx.lineTo(-0.08, -0.24);
    ctx.lineTo(-0.04, -0.18);
    ctx.moveTo(0.14, 0.2);
    ctx.lineTo(0.09, 0.25);
    ctx.stroke();
    ctx.fillStyle = 'rgba(205, 78, 88, 0.35)';
    ctx.beginPath();
    ctx.ellipse(-0.12, 0.06, 0.04, 0.025, -0.4, 0, Math.PI * 2);
    ctx.ellipse(0.12, 0.06, 0.04, 0.025, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawDinnerHazards(ctx) {
    for (const hazard of state.dinnerHazards) {
      if (hazard.dead) continue;
      if (hazard.kind === 'fireRing') {
        const alpha = clamp(hazard.life / 3, 0, 1);
        ctx.save();
        ctx.globalAlpha = 0.25 + alpha * 0.45;
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, hazard.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(125, 20, 35, 0.35)';
        ctx.fill();
        ctx.strokeStyle = '#ff6f54';
        ctx.lineWidth = 0.12;
        ctx.setLineDash([0.35, 0.22]);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let index = 0; index < 8; index += 1) {
          const angle = (index / 8) * Math.PI * 2 + performance.now() / 900;
          const x = hazard.x + Math.cos(angle) * (hazard.r - 0.18);
          const y = hazard.y + Math.sin(angle) * (hazard.r - 0.18);
          ctx.beginPath();
          ctx.arc(x, y, 0.08 + Math.sin(performance.now() / 160 + index) * 0.02, 0, Math.PI * 2);
          ctx.fillStyle = '#ffb36b';
          ctx.fill();
        }
        ctx.restore();
      } else if (hazard.kind === 'soupPuddle') {
        ctx.save();
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.ellipse(hazard.x, hazard.y, hazard.r, hazard.r * 0.7, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(205, 55, 42, 0.85)';
        ctx.fill();
        ctx.strokeStyle = '#ffb08a';
        ctx.lineWidth = 0.025;
        ctx.stroke();
        ctx.restore();
      } else if (hazard.kind === 'frozenMeat') {
        ctx.save();
        ctx.translate(hazard.x, hazard.y);
        ctx.beginPath();
        ctx.ellipse(0, 0, 0.3, 0.22, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#dceaf2';
        ctx.fill();
        ctx.strokeStyle = '#9cc7dc';
        ctx.lineWidth = 0.04;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, -0.02, 0.2, 0.13, -0.25, 0, Math.PI * 2);
        ctx.fillStyle = '#a9c2cf';
        ctx.fill();
        ctx.strokeStyle = 'rgba(235, 250, 255, 0.8)';
        ctx.lineWidth = 0.03;
        ctx.beginPath();
        ctx.moveTo(-0.18, 0.08);
        ctx.lineTo(0.18, -0.08);
        ctx.stroke();
        ctx.restore();
      } else if (hazard.kind === 'pineappleBomb') {
        const pulse = 0.5 + Math.abs(Math.sin(performance.now() / 120)) * 0.5;
        ctx.save();
        ctx.globalAlpha = 0.18 + pulse * 0.22;
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, hazard.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 84, 64, 0.28)';
        ctx.fill();
        ctx.globalAlpha = 0.65;
        ctx.strokeStyle = '#ff7b5e';
        ctx.lineWidth = 0.08;
        ctx.setLineDash([0.3, 0.22]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawPineappleBomb(ctx, hazard.x, hazard.y, pulse, 0.91);
      } else if (hazard.kind === 'bossBomb') {
        const ratio = clamp(hazard.timer / 6, 0, 1);
        const pulse = 0.5 + Math.abs(Math.sin(performance.now() / 150)) * 0.5;
        ctx.save();
        ctx.globalAlpha = 0.12 + (1 - ratio) * 0.12 + pulse * 0.05;
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, hazard.r, 0, Math.PI * 2);
        ctx.fillStyle = '#ff6d4a';
        ctx.fill();
        ctx.globalAlpha = 0.7;
        ctx.strokeStyle = '#ffb36b';
        ctx.lineWidth = 0.14;
        ctx.setLineDash([0.5, 0.35]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, 0.65, 0, Math.PI * 2);
        ctx.fillStyle = '#2a141b';
        ctx.fill();
        ctx.strokeStyle = '#ffb36b';
        ctx.lineWidth = 0.08;
        ctx.stroke();
        ctx.fillStyle = '#ffd08a';
        ctx.font = '0.55px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(Math.max(0, hazard.timer).toFixed(1), hazard.x, hazard.y + 0.18);
        ctx.restore();
      }
    }
  }

  function drawAromaVortex(ctx) {
    const vortex = state.aromaVortex;
    if (!vortex) return;
    const time = performance.now() / 1000;
    ctx.save();
    ctx.translate(vortex.x, vortex.y);

    const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, vortex.r);
    haze.addColorStop(0, 'rgba(225, 235, 145, 0.2)');
    haze.addColorStop(0.6, 'rgba(184, 208, 105, 0.1)');
    haze.addColorStop(1, 'rgba(184, 208, 105, 0)');
    ctx.fillStyle = haze;
    ctx.beginPath();
    ctx.arc(0, 0, vortex.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = 'lighter';
    for (let index = 0; index < 5; index += 1) {
      const offset = (index / 5) * Math.PI * 2;
      const start = (time * 1.4 + offset) % (Math.PI * 2);
      ctx.beginPath();
      for (let step = 0; step <= 26; step += 1) {
        const ratio = step / 26;
        const angle = start + ratio * Math.PI * 2.1;
        const radius = 0.18 + ratio * (vortex.r - 0.18);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (step === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(219, 235, 139, ${0.16 + index * 0.025})`;
      ctx.lineWidth = 0.055;
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';

    ctx.beginPath();
    ctx.arc(0, 0, vortex.r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(226, 238, 158, 0.42)';
    ctx.lineWidth = 0.055;
    ctx.setLineDash([0.24, 0.18]);
    ctx.lineDashOffset = -time * 0.8;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawBurns(ctx) {
    for (const burn of state.burns) {
      if (burn.dead || !burn.ref || burn.ref.dead) continue;
      const target = burn.ref;
      ctx.save();
      ctx.translate(target.x, target.y - (target.r || 0.4) - 0.2);
      for (let index = 0; index < 3; index += 1) {
        const offset = (index - 1) * 0.12;
        const height = 0.2 + Math.sin(performance.now() / 110 + index) * 0.05;
        ctx.beginPath();
        ctx.moveTo(offset - 0.08, 0.12);
        ctx.quadraticCurveTo(offset - 0.02, -height, offset + 0.07, 0.12);
        ctx.fillStyle = index === 1 ? '#ffd36b' : '#ff7b45';
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawClones(ctx) {
    for (const clone of state.clones) {
      if (clone.dead) continue;
      ctx.save();
      ctx.translate(clone.x, clone.y);
      ctx.globalAlpha = 0.66;
      ctx.beginPath();
      ctx.arc(0, 0, clone.r, 0, Math.PI * 2);
      ctx.fillStyle = clone.hitFlash > 0 ? '#ffffff' : '#dfeaff';
      ctx.fill();
      ctx.lineWidth = 0.05;
      ctx.strokeStyle = '#9fc9ff';
      ctx.stroke();
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = '#ff9be0';
      ctx.beginPath();
      ctx.arc(0.09, -0.02, 0.07, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const ratio = clamp(clone.hp / clone.maxHp, 0, 1);
      ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
      ctx.fillRect(clone.x - 0.4, clone.y - clone.r - 0.28, 0.8, 0.07);
      ctx.fillStyle = '#c9ddff';
      ctx.fillRect(clone.x - 0.4, clone.y - clone.r - 0.28, 0.8 * ratio, 0.07);
    }
  }

  function drawChimeras(ctx) {
    for (const chimera of state.chimeras) {
      if (chimera.dead) continue;
      ctx.save();
      ctx.translate(chimera.x, chimera.y);
      ctx.scale(chimera.facing === -1 ? -1 : 1, 1);
      ctx.beginPath();
      ctx.ellipse(0, 0.24, 0.36, 0.12, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, 0.3, 0.22, 0, 0, Math.PI * 2);
      ctx.fillStyle = chimera.hitFlash > 0 ? '#ffffff' : '#6f56a8';
      ctx.fill();
      ctx.lineWidth = 0.05;
      ctx.strokeStyle = '#c7a6ff';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0.2, -0.08, 0.14, 0, Math.PI * 2);
      ctx.fillStyle = '#9d7bd8';
      ctx.fill();
      ctx.strokeStyle = '#e0ceff';
      ctx.lineWidth = 0.03;
      ctx.stroke();

      ctx.fillStyle = '#ffcf72';
      ctx.beginPath();
      ctx.arc(0.24, -0.12, 0.035, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-0.16, -0.2);
      ctx.lineTo(-0.24, -0.42);
      ctx.lineTo(-0.04, -0.25);
      ctx.closePath();
      ctx.fillStyle = '#b58cff';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0.1, 0.12);
      ctx.lineTo(0.24, 0.27);
      ctx.strokeStyle = '#c7a6ff';
      ctx.lineWidth = 0.06;
      ctx.stroke();
      ctx.restore();

      const ratio = clamp(chimera.hp / chimera.maxHp, 0, 1);
      ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
      ctx.fillRect(chimera.x - 0.38, chimera.y - 0.52, 0.76, 0.07);
      ctx.fillStyle = '#b58cff';
      ctx.fillRect(chimera.x - 0.38, chimera.y - 0.52, 0.76 * ratio, 0.07);
    }
  }

  function drawTombstone(ctx) {
    const tombstone = state.tombstone;
    if (!tombstone) return;
    ctx.save();
    ctx.translate(tombstone.x, tombstone.y);
    ctx.beginPath();
    ctx.ellipse(0, 0.25, 0.42, 0.14, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-0.28, 0.25);
    ctx.lineTo(-0.28, -0.2);
    ctx.arc(0, -0.2, 0.28, Math.PI, 0);
    ctx.lineTo(0.28, 0.25);
    ctx.closePath();
    ctx.fillStyle = '#5a5366';
    ctx.fill();
    ctx.strokeStyle = '#c9a7ff';
    ctx.lineWidth = 0.05;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(201, 167, 255, 0.9)';
    ctx.lineWidth = 0.04;
    ctx.beginPath();
    ctx.moveTo(0, -0.33);
    ctx.lineTo(0, -0.12);
    ctx.moveTo(-0.1, -0.22);
    ctx.lineTo(0.1, -0.22);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0.02, 0.48, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(201, 167, 255, 0.22)';
    ctx.lineWidth = 0.03;
    ctx.stroke();
    ctx.restore();
  }

  function drawMiniPiranha(ctx, x, y, seed, bitePulse = 0, scale = 1) {
    const now = performance.now();
    const bob = Math.sin(now / 220 + seed) * 0.025;
    const bite = clamp(bitePulse / 0.22, 0, 1);
    const chomp = 0.5 + 0.5 * Math.sin(now / 90 + seed * 1.7);
    const mouthOpen = 0.012 + (1 - bite) * (0.008 + chomp * 0.008);
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(scale, scale);

    // 宽厚的食人鱼身体。
    ctx.fillStyle = '#d94a5f';
    ctx.strokeStyle = '#ffc0b8';
    ctx.lineWidth = 0.025;
    ctx.beginPath();
    ctx.ellipse(-0.02, 0, 0.18, 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 137, 118, 0.72)';
    ctx.beginPath();
    ctx.ellipse(-0.01, 0.045, 0.14, 0.07, 0, 0, Math.PI * 2);
    ctx.fill();

    // 背鳍、臀鳍和胸鳍。
    ctx.fillStyle = '#b8324c';
    ctx.beginPath();
    ctx.moveTo(-0.13, -0.1);
    ctx.lineTo(-0.04, -0.23);
    ctx.lineTo(0.04, -0.1);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-0.1, 0.1);
    ctx.lineTo(-0.02, 0.2);
    ctx.lineTo(0.04, 0.1);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0.02, 0.06);
    ctx.lineTo(-0.04, 0.16);
    ctx.lineTo(0.1, 0.1);
    ctx.closePath();
    ctx.fill();

    // 尾鳍。
    ctx.beginPath();
    ctx.moveTo(-0.18, -0.045);
    ctx.lineTo(-0.32, -0.12);
    ctx.lineTo(-0.29, 0);
    ctx.lineTo(-0.32, 0.12);
    ctx.lineTo(-0.18, 0.045);
    ctx.closePath();
    ctx.fillStyle = '#c43c56';
    ctx.fill();

    // 小而短的嘴。
    ctx.beginPath();
    ctx.moveTo(0.1, -0.07);
    ctx.quadraticCurveTo(0.19, -0.062, 0.24, -mouthOpen);
    ctx.quadraticCurveTo(0.18, -0.015, 0.1, -0.02);
    ctx.closePath();
    ctx.fillStyle = '#4a101c';
    ctx.fill();
    ctx.strokeStyle = '#ffb8c6';
    ctx.lineWidth = 0.018;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0.1, 0.07);
    ctx.quadraticCurveTo(0.19, 0.062, 0.24, mouthOpen);
    ctx.quadraticCurveTo(0.18, 0.015, 0.1, 0.02);
    ctx.closePath();
    ctx.fillStyle = '#4a101c';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff4e6';
    for (let i = 0; i < 3; i += 1) {
      const toothX = 0.13 + i * 0.032;
      const upperY = -0.062 + (toothX - 0.1) / 0.14 * (0.062 - mouthOpen);
      ctx.beginPath();
      ctx.moveTo(toothX, upperY);
      ctx.lineTo(toothX + 0.018, upperY);
      ctx.lineTo(toothX + 0.009, upperY + 0.02);
      ctx.closePath();
      ctx.fill();

      const lowerY = 0.062 - (toothX - 0.1) / 0.14 * (0.062 - mouthOpen);
      ctx.beginPath();
      ctx.moveTo(toothX, lowerY);
      ctx.lineTo(toothX + 0.018, lowerY);
      ctx.lineTo(toothX + 0.009, lowerY - 0.02);
      ctx.closePath();
      ctx.fill();
    }

    // 眼睛和鳃线。
    ctx.beginPath();
    ctx.arc(0.045, -0.042, 0.035, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8f4';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0.055, -0.042, 0.015, 0, Math.PI * 2);
    ctx.fillStyle = '#251018';
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 195, 208, 0.62)';
    ctx.lineWidth = 0.018;
    ctx.beginPath();
    ctx.arc(0.055, 0, 0.07, -1.05, 1.05);
    ctx.stroke();

    if (bite > 0.01) {
      ctx.fillStyle = `rgba(255, 92, 118, ${0.85 * bite})`;
      ctx.beginPath();
      ctx.arc(0.23, 0, 0.03, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 4; i += 1) {
        const t = (now / 220 + i * 0.27 + seed * 0.11) % 1;
        const px = 0.36 - t * 0.12;
        const py = (i - 1.5) * 0.022 + Math.sin(t * 6 + i) * 0.01;
        ctx.globalAlpha = (1 - t) * bite;
        ctx.beginPath();
        ctx.arc(px, py, 0.015 * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = `rgba(255, 80, 105, ${0.5 * bite})`;
      ctx.lineWidth = 0.016;
      ctx.beginPath();
      ctx.arc(0.24, 0, 0.045 + 0.025 * (1 - bite), 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawFocusGauntletPunches(ctx) {
    const player = state.player;
    if (!player) return;

    for (const weapon of player.weapons) {
      if (weapon.id !== 'focusGauntlet' || !(weapon.punchPulse > 0)) continue;
      const alpha = clamp(weapon.punchPulse / 0.18, 0, 1);
      if (alpha <= 0) continue;

      ctx.save();
      ctx.translate(weapon.punchX, weapon.punchY);
      ctx.rotate(weapon.punchAngle);
      ctx.scale(1.18 + alpha * 0.1, (weapon.punchSide || 1) * (1.18 + alpha * 0.1));
      ctx.globalAlpha = alpha;

      // 命中冲击环，不连接到玩家。
      ctx.strokeStyle = `rgba(255, 218, 138, ${0.8 * alpha})`;
      ctx.lineWidth = 0.026;
      ctx.beginPath();
      ctx.arc(0.04, 0, 0.15 + (1 - alpha) * 0.1, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(255, 248, 210, ${0.45 * alpha})`;
      ctx.beginPath();
      ctx.arc(0.04, 0, 0.08, 0, Math.PI * 2);
      ctx.fill();

      // 护腕。
      ctx.fillStyle = '#743a23';
      ctx.strokeStyle = '#e19a5a';
      ctx.lineWidth = 0.018;
      ctx.beginPath();
      ctx.rect(-0.22, -0.075, 0.11, 0.15);
      ctx.fill();
      ctx.stroke();

      // 拳套主体。
      ctx.fillStyle = '#ffc45f';
      ctx.strokeStyle = '#fff0c0';
      ctx.lineWidth = 0.022;
      ctx.beginPath();
      ctx.ellipse(-0.025, 0, 0.15, 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 指节。
      ctx.fillStyle = '#ffe08a';
      ctx.strokeStyle = '#9a4e2a';
      ctx.lineWidth = 0.012;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.arc(0.1, -0.058 + i * 0.058, 0.028, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // 拇指。
      ctx.fillStyle = '#e6a54f';
      ctx.beginPath();
      ctx.ellipse(-0.045, 0.1, 0.062, 0.04, 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#9a4e2a';
      ctx.lineWidth = 0.012;
      ctx.stroke();

      // 高光和指缝。
      ctx.strokeStyle = 'rgba(255, 250, 220, 0.9)';
      ctx.lineWidth = 0.016;
      ctx.beginPath();
      ctx.arc(-0.035, -0.01, 0.095, -2.35, -1.15);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(116, 58, 35, 0.55)';
      ctx.lineWidth = 0.01;
      for (let i = 0; i < 2; i += 1) {
        ctx.beginPath();
        ctx.moveTo(0.04, -0.04 + i * 0.047);
        ctx.lineTo(0.04, 0.022 + i * 0.025);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  function drawForestRoots(ctx) {
    for (const root of state.forestRoots) {
      if (root.timer <= 0) continue;
      const target = state.enemies.find((enemy) => enemy.id === root.enemyId && !enemy.dead);
      if (!target || target.isElite || target.isBoss) continue;
      const alpha = clamp(root.timer / 3, 0, 1);
      ctx.save();
      ctx.translate(target.x, target.y);
      ctx.globalAlpha = 0.55 + alpha * 0.4;
      ctx.strokeStyle = '#8ee06a';
      ctx.lineWidth = 0.035;
      for (let i = 0; i < 6; i += 1) {
        const spread = (i - 2.5) / 2.5;
        const startX = spread * target.r * 0.45;
        ctx.beginPath();
        ctx.moveTo(startX, target.r * 0.12);
        ctx.quadraticCurveTo(
          spread * target.r * 0.8,
          target.r * 0.55,
          spread * target.r * 1.05,
          target.r + 0.16
        );
        ctx.stroke();
      }
      ctx.fillStyle = '#b6f28c';
      for (let i = 0; i < 4; i += 1) {
        const x = ((i - 1.5) / 1.5) * target.r * 0.65;
        ctx.beginPath();
        ctx.ellipse(x, target.r + 0.1, 0.055, 0.028, 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawSpiderWebs(ctx) {
    for (const web of state.spiderWebs) {
      if (web.dead) continue;
      const alpha = clamp(web.life / web.maxLife, 0, 1) * 0.42;
      ctx.save();
      ctx.translate(web.x, web.y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(202, 226, 184, 0.12)';
      ctx.beginPath();
      ctx.arc(0, 0, web.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d8e8c2';
      ctx.lineWidth = 0.025;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.arc(0, 0, web.r * (0.35 + i * 0.22), 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * web.r, Math.sin(angle) * web.r);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawSpiderTower(ctx) {
    const tower = state.spiderTower;
    if (!tower) return;
    ctx.save();
    ctx.translate(tower.x, tower.y);

    if (!tower.built) {
      ctx.fillStyle = 'rgba(93, 74, 58, 0.35)';
      ctx.beginPath();
      ctx.arc(0, 0, tower.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(214, 180, 128, 0.7)';
      ctx.lineWidth = 0.06;
      ctx.beginPath();
      ctx.arc(0, 0, tower.r, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * Math.PI * 2;
        ctx.fillStyle = '#635044';
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * 1.65, Math.sin(angle) * 1.65, 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
      const progress = clamp(tower.buildProgress / tower.buildTime, 0, 1);
      ctx.strokeStyle = '#d8b46e';
      ctx.lineWidth = 0.1;
      ctx.beginPath();
      ctx.arc(0, 0, 1.82, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.stroke();
      ctx.fillStyle = '#d8b46e';
      ctx.beginPath();
      ctx.arc(0, 0, 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    const modeColor = tower.mode === 'spray'
      ? '#b9e59c'
      : tower.mode === 'snipe'
        ? '#ffb6d9'
        : tower.mode === 'molt'
          ? '#f0c75e'
          : '#bda8d8';
    ctx.fillStyle = 'rgba(68, 55, 75, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 1.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = modeColor;
    ctx.lineWidth = 0.08;
    ctx.stroke();
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2;
      ctx.fillStyle = '#8f7a9a';
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * 1.05, Math.sin(angle) * 1.05, 0.22, 0, Math.PI * 2);
      ctx.fill();
    }

    const pulse = tower.mode === 'molt' ? 0.5 + 0.5 * Math.sin(performance.now() / 120) : 0.55;
    ctx.strokeStyle = modeColor;
    ctx.globalAlpha = 0.35 + pulse * 0.3;
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2;
      ctx.lineWidth = 0.08;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 0.35, Math.sin(angle) * 0.35);
      ctx.quadraticCurveTo(
        Math.cos(angle + 0.35) * 0.95,
        Math.sin(angle + 0.35) * 0.95,
        Math.cos(angle) * 1.25,
        Math.sin(angle) * 1.25
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#2b2033';
    ctx.beginPath();
    ctx.ellipse(0, 0.05, 0.42, 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d4668';
    ctx.beginPath();
    ctx.ellipse(0, -0.36, 0.28, 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = modeColor;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(side * 0.14, -0.42, 0.055, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f3e6ff';
    ctx.beginPath();
    ctx.arc(0, -0.62, 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d4668';
    ctx.beginPath();
    ctx.arc(0, -0.62, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawScavengerMonkeys(ctx) {
    for (const monkey of state.monkeys) {
      ctx.save();
      ctx.translate(monkey.x, monkey.y);
      ctx.rotate(monkey.facingAngle || 0);
      ctx.strokeStyle = '#8a5d3b';
      ctx.lineWidth = 0.05;
      ctx.beginPath();
      ctx.moveTo(-0.18, 0.03);
      ctx.quadraticCurveTo(-0.42, 0.12, -0.34, -0.06);
      ctx.stroke();
      ctx.fillStyle = '#8a5d3b';
      ctx.beginPath();
      ctx.ellipse(0, 0.02, 0.2, 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c58a58';
      ctx.beginPath();
      ctx.arc(0.12, -0.1, 0.13, 0, Math.PI * 2);
      ctx.fill();
      for (const side of [-1, 1]) {
        ctx.fillStyle = '#a66e46';
        ctx.beginPath();
        ctx.arc(0.1, -0.1 + side * 0.12, 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#2b1b16';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(0.17, -0.13 + side * 0.035, 0.018, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#d9b38a';
      ctx.beginPath();
      ctx.ellipse(0.25, -0.06, 0.06, 0.045, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPiranhaLinks(ctx) {
    const player = state.player;
    if (!player) return;

    for (const weapon of player.weapons) {
      if (weapon.id !== 'piranha' || !weapon.targetId) continue;
      const target = state.enemies.find((enemy) => enemy.id === weapon.targetId && !enemy.dead);
      if (!target) continue;

      ctx.strokeStyle = `rgba(255, 104, 128, ${0.4 + weapon.stacks * 0.04})`;
      ctx.lineWidth = 0.08 + weapon.stacks * 0.01;
      ctx.beginPath();
      ctx.moveTo(player.x, player.y);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();

      const barLeft = target.x - 0.45;
      const barTop = target.y - target.r - 0.45;
      const scale = 1.25 + Math.min(0.2, weapon.stacks * 0.02);
      drawMiniPiranha(
        ctx,
        barLeft - 0.24 * scale + 0.05,
        barTop + 0.045,
        target.id,
        weapon.bitePulse,
        scale
      );
    }
  }


  function drawEnemyZones(ctx) {
    for (const enemy of state.enemies) {
      if (enemy.dead || !enemy.geneZone) continue;
      const zone = enemy.geneZone;
      ctx.beginPath();
      ctx.arc(zone.x, zone.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(142, 123, 216, 0.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(201, 184, 255, 0.7)';
      ctx.lineWidth = 0.07;
      ctx.stroke();
    }
  }

  function drawPerfectOrbTrails(ctx) {
    // 拖尾属于敌人下方的图层，先于所有敌人绘制。
    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.type !== 'perfectOrb') continue;
      const trailLength = Math.min(2.2, (Number(enemy.orbSpeed) || 0) * 0.55);
      if (trailLength <= 0.001) continue;
      const trailStart = -enemy.r * 0.8;
      const trailEnd = trailStart - trailLength;
      const frontWidth = 0.5;
      const tailWidth = 0.22;
      ctx.save();
      ctx.translate(enemy.x, enemy.y);
      ctx.rotate(enemy.orbAngle);
      const gradient = ctx.createLinearGradient(trailStart, 0, trailEnd, 0);
      gradient.addColorStop(0, 'rgba(216, 216, 232, 0.34)');
      gradient.addColorStop(1, 'rgba(216, 216, 232, 0.1)');
      ctx.beginPath();
      ctx.moveTo(trailStart, -frontWidth / 2);
      ctx.lineTo(trailEnd, -tailWidth / 2);
      ctx.lineTo(trailEnd, tailWidth / 2);
      ctx.lineTo(trailStart, frontWidth / 2);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();
    }
  }

  function drawCurseOverlay(ctx, enemy) {
    const curse = enemy.curse;
    if (!curse) return;

    const pulse = 0.75 + Math.sin(performance.now() / 260 + enemy.id) * 0.2;
    ctx.beginPath();
    ctx.arc(0, 0, enemy.r + 0.12, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(190, 150, 255, ${0.24 + pulse * 0.16})`;
    ctx.lineWidth = 0.035;
    ctx.stroke();

    const hitAlpha = clamp((curse.hitTimer || 0) / 0.35, 0, 1);
    if (hitAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = hitAlpha * 0.34;
      ctx.beginPath();
      ctx.arc(0, 0, enemy.r, 0, Math.PI * 2);
      ctx.fillStyle = '#c79cff';
      ctx.fill();
      ctx.restore();
    }

    const sigilTimer = curse.sigilTimer || 0;
    if (sigilTimer <= 0) return;
    const alpha = sigilTimer > 0.5 ? 1 : sigilTimer / 0.5;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(0, -enemy.r * 0.1);
    ctx.rotate(-0.12);

    ctx.beginPath();
    ctx.arc(0, 0, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(196, 158, 255, 0.16)';
    ctx.fill();

    ctx.fillStyle = 'rgba(240, 232, 255, 0.9)';
    ctx.strokeStyle = '#b78cff';
    ctx.lineWidth = 0.035;
    ctx.fillRect(-0.13, -0.2, 0.26, 0.4);
    ctx.strokeRect(-0.13, -0.2, 0.26, 0.4);

    ctx.strokeStyle = 'rgba(112, 72, 170, 0.9)';
    ctx.lineWidth = 0.022;
    ctx.beginPath();
    ctx.moveTo(-0.07, -0.12);
    ctx.lineTo(0.07, -0.12);
    ctx.moveTo(0, -0.12);
    ctx.lineTo(0, 0.04);
    ctx.moveTo(-0.07, 0.04);
    ctx.lineTo(0.07, 0.04);
    ctx.moveTo(-0.07, 0.12);
    ctx.lineTo(0.07, 0.12);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0.15, 0.035, 0, Math.PI * 2);
    ctx.fillStyle = '#8e5be0';
    ctx.fill();
    ctx.restore();
  }

  function drawDeathKnifeExecution(ctx, enemy) {
    const execution = enemy.deathKnifeExecution;
    if (!execution) return;

    const progress = clamp(1 - execution.timer / execution.duration, 0, 1);

    const swordLength = 1.2;
    const bladeWidth = 0.12;
    const guardWidth = 0.35;
    const handleLength = 0.25;
    const pommelSize = 0.08;

    const pommelY = -2 + progress * 1.0;
    const gripBottomY = pommelY + pommelSize;
    const guardY = gripBottomY + handleLength;
    const tipY = guardY + swordLength * 0.8;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const centerY = (guardY + tipY) / 2;
    const height = (tipY - guardY) / 2 + 0.1;

    ctx.beginPath();
    ctx.ellipse(0, centerY, bladeWidth * 4, height, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(142, 92, 255, ${0.1 + progress * 0.2})`;
    ctx.fill();
    ctx.restore();

    ctx.save();

    ctx.beginPath();
    ctx.moveTo(0, tipY);
    ctx.lineTo(-bladeWidth, tipY - (tipY - guardY) * 0.1);
    ctx.lineTo(-bladeWidth * 0.8, guardY);
    ctx.lineTo(bladeWidth * 0.8, guardY);
    ctx.lineTo(bladeWidth, tipY - (tipY - guardY) * 0.1);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(-bladeWidth, 0, bladeWidth, 0);
    gradient.addColorStop(0, '#a9c8ff');
    gradient.addColorStop(0.5, '#ffffff');
    gradient.addColorStop(1, '#a9c8ff');
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = '#eff6ff';
    ctx.lineWidth = 0.02;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, tipY + 0.05);
    ctx.lineTo(0, guardY - 0.02);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 0.03;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-guardWidth, guardY);
    ctx.lineTo(guardWidth, guardY);
    ctx.strokeStyle = '#b79bff';
    ctx.lineWidth = 0.06;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-guardWidth, guardY, 0.03, 0, Math.PI * 2);
    ctx.arc(guardWidth, guardY, 0.03, 0, Math.PI * 2);
    ctx.fillStyle = '#d1c4ff';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, guardY);
    ctx.lineTo(0, gripBottomY);
    ctx.strokeStyle = '#7c5cba';
    ctx.lineWidth = 0.07;
    ctx.lineCap = 'butt';
    ctx.stroke();

    ctx.strokeStyle = 'rgba(100, 80, 150, 0.5)';
    ctx.lineWidth = 0.01;
    for (let i = 0; i < 4; i++) {
        const y = guardY + (handleLength / 5) * (i + 1);
        ctx.beginPath();
        ctx.moveTo(-0.035, y);
        ctx.lineTo(0.035, y);
        ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, pommelY, pommelSize, 0, Math.PI * 2);
    ctx.fillStyle = '#5e428a';
    ctx.fill();
    ctx.strokeStyle = '#b79bff';
    ctx.lineWidth = 0.02;
    ctx.stroke();

    ctx.restore();
  }



  function drawElementLink(ctx) {
    const ice = getElementMarkedEnemy('ice');
    const fire = getElementMarkedEnemy('fire');
    if (!ice || !fire || ice === fire) return;

    const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 260);
    ctx.save();
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(ice.x, ice.y);
    ctx.lineTo(fire.x, fire.y);
    ctx.strokeStyle = `rgba(255, 92, 86, ${0.38 + pulse * 0.18})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ice.x, ice.y);
    ctx.lineTo(fire.x, fire.y);
    ctx.strokeStyle = `rgba(105, 205, 255, ${0.7 + pulse * 0.25})`;
    ctx.lineWidth = 0.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ice.x, ice.y);
    ctx.lineTo(fire.x, fire.y);
    ctx.strokeStyle = `rgba(225, 250, 255, ${0.18 + pulse * 0.18})`;
    ctx.lineWidth = 0.06;
    ctx.stroke();

    ctx.restore();
  }

  function drawElementMarks(ctx) {
    const drawMark = (enemy, kind) => {
      if (!enemy) return;
      const isIce = kind === 'ice';
      const color = isIce ? '#8fdcff' : '#ffba72';
      const x = enemy.x;
      const y = enemy.y - enemy.r - 0.42;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(12, 12, 24, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.035;
      ctx.stroke();

      if (isIce) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.035;
        for (let i = 0; i < 3; i += 1) {
          const angle = i * Math.PI / 3;
          ctx.beginPath();
          ctx.moveTo(Math.cos(angle) * -0.14, Math.sin(angle) * -0.14);
          ctx.lineTo(Math.cos(angle) * 0.14, Math.sin(angle) * 0.14);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -0.16);
        ctx.quadraticCurveTo(0.16, -0.02, 0, 0.16);
        ctx.quadraticCurveTo(-0.16, -0.02, 0, -0.16);
        ctx.fill();
      }
      ctx.restore();
    };

    drawMark(getElementMarkedEnemy('ice'), 'ice');
    drawMark(getElementMarkedEnemy('fire'), 'fire');
  }

  function drawEnemyAfterimages(ctx) {
    for (const image of state.enemyAfterimages) {
      const lifeRatio = clamp(image.life / image.maxLife, 0, 1);
      const radius = image.r * (0.25 + 0.75 * lifeRatio);
      const fade = clamp(lifeRatio / 0.3, 0, 1);
      ctx.globalAlpha = fade * 0.34;
      ctx.fillStyle = image.color;
      ctx.beginPath();
      ctx.arc(image.x, image.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = fade * 0.55;
      ctx.strokeStyle = image.color;
      ctx.lineWidth = image.isBoss ? 0.05 : 0.028;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawEnemyFragments(ctx) {
    for (const fragment of state.enemyFragments) {
      const alpha = clamp(fragment.life / fragment.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(fragment.x, fragment.y);
      ctx.rotate(fragment.angle);
      const size = fragment.size;
      ctx.beginPath();
      if (fragment.shape === 0) {
        ctx.rect(-size / 2, -size / 2, size, size);
      } else if (fragment.shape === 1) {
        ctx.moveTo(0, -size);
        ctx.lineTo(size * 0.9, size * 0.7);
        ctx.lineTo(-size * 0.9, size * 0.7);
        ctx.closePath();
      } else {
        ctx.moveTo(-size, 0);
        ctx.lineTo(0, -size);
        ctx.lineTo(size, 0);
        ctx.lineTo(0, size);
        ctx.closePath();
      }
      ctx.fillStyle = fragment.color;
      ctx.fill();
      ctx.lineWidth = 0.022;
      ctx.strokeStyle = 'rgba(6, 10, 18, 0.5)';
      ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawEnemies(ctx) {
    drawEnemyAfterimages(ctx);
    drawPerfectOrbTrails(ctx);
    for (const enemy of state.enemies) {
      if (enemy.dead || enemy.isRift) continue;

      ctx.save();
      ctx.translate(enemy.x, enemy.y);
      if (enemy.visualOffsetY) ctx.translate(0, enemy.visualOffsetY);
      const visualScale = enemy.visualScale || 1;
      if (visualScale !== 1) ctx.scale(visualScale, visualScale);
      if (enemy.visualAlpha !== undefined && enemy.visualAlpha < 1) {
        ctx.globalAlpha = enemy.visualAlpha;
      }

      if (enemy.wormHeadId) {
        const previous = state.enemies.find((item) => (
          item.wormHeadId === enemy.wormHeadId &&
          item.wormSegmentIndex === enemy.wormSegmentIndex - 1 &&
          !item.dead
        )) || state.enemies.find((item) => item.id === enemy.wormHeadId);
        if (previous) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(previous.x - enemy.x, previous.y - enemy.y);
          ctx.strokeStyle = enemy.color;
          ctx.lineWidth = enemy.r * 1.7;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      if (enemy.type === 'witheredVine' && enemy.underground) {
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.ellipse(0, 0, 0.36, 0.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#55452f';
        ctx.fill();
        ctx.strokeStyle = 'rgba(185, 158, 105, 0.5)';
        ctx.lineWidth = 0.04;
        ctx.stroke();
        ctx.restore();
        continue;
      }

      if (enemy.type === 'fungus' && enemy.fungusDowned) {
        ctx.beginPath();
        ctx.arc(0, 0, 0.26, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(130, 146, 64, 0.55)';
        ctx.fill();
        ctx.strokeStyle = '#d8e67a';
        ctx.lineWidth = 0.05;
        ctx.stroke();
        ctx.fillStyle = '#f0ff9f';
        ctx.font = '0.34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${enemy.fungusNutrients}/${enemy.fungusRequired}`, 0, -0.42);
        if (enemy.fungusRequired > 0) {
          ctx.beginPath();
          ctx.arc(0, 0, 0.36, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(enemy.fungusDownTimer / 3, 0, 1));
          ctx.strokeStyle = 'rgba(216, 230, 122, 0.7)';
          ctx.lineWidth = 0.04;
          ctx.stroke();
        }
        ctx.restore();
        continue;
      }

      if (enemy.type === 'witheredKnight' && enemy.reviving) {
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = '#6b5c7d';
        ctx.fill();
        ctx.strokeStyle = 'rgba(203, 181, 234, 0.7)';
        ctx.lineWidth = 0.05;
        ctx.stroke();
        ctx.restore();
        continue;
      }

      const wobble = enemy.type === 'slime' || enemy.type === 'slimeSmall'
        ? 1 + Math.sin(performance.now() / 180 + enemy.id) * 0.06
        : 1;

      if (enemy.type === 'gluttonWorm') {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(-enemy.r, -enemy.r, enemy.r * 2, enemy.r * 2);
        ctx.lineWidth = 0.06;
        ctx.strokeStyle = 'rgba(6, 14, 26, 0.7)';
        ctx.strokeRect(-enemy.r, -enemy.r, enemy.r * 2, enemy.r * 2);
      } else if (
        enemy.type !== 'absurdPlate' &&
        enemy.type !== 'jumpingFish' &&
        enemy.type !== 'dinnerHost'
      ) {
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r * wobble, 0, Math.PI * 2);
        ctx.fillStyle = enemy.color;
        ctx.fill();
        ctx.lineWidth = 0.06;
        ctx.strokeStyle = 'rgba(6, 14, 26, 0.7)';
        ctx.stroke();
      }

      if (enemy.type === 'absurdPlate') {
        const plateRadius = enemy.r * 1.18;
        ctx.beginPath();
        ctx.arc(0, 0, plateRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#f6efdf';
        ctx.fill();
        ctx.strokeStyle = '#a99678';
        ctx.lineWidth = 0.045;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, plateRadius * 0.82, 0, Math.PI * 2);
        ctx.fillStyle = '#eee2cd';
        ctx.fill();
        ctx.strokeStyle = 'rgba(166, 144, 113, 0.55)';
        ctx.lineWidth = 0.025;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, plateRadius * 0.62, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(216, 201, 175, 0.42)';
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 0.026;
        ctx.beginPath();
        ctx.arc(0, 0, plateRadius * 0.9, -2.7, -1.35);
        ctx.stroke();

        if (enemy.plateForm === 'fork' || enemy.plateForm === 'spoon') {
          drawUtensilShape(ctx, enemy.plateForm, 0, 0, -Math.PI / 2, 1.75);
        }
      } else if (enemy.type === 'dramaPot') {
        const potScale = enemy.r / 0.4;
        ctx.save();
        ctx.scale(potScale, potScale);
        ctx.fillStyle = '#8f4d32';
        ctx.fillRect(-0.26, -0.1, 0.52, 0.32);
        ctx.beginPath();
        ctx.ellipse(0, -0.1, 0.27, 0.12, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#c8784a';
        ctx.fill();
        ctx.strokeStyle = '#f1c96d';
        ctx.lineWidth = 0.035;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-0.3, 0.04, 0.09, 0, Math.PI * 2);
        ctx.arc(0.3, 0.04, 0.09, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 210, 150, 0.45)';
        ctx.lineWidth = 0.03;
        for (let index = 0; index < 3; index += 1) {
          ctx.beginPath();
          ctx.moveTo(-0.12 + index * 0.12, -0.28);
          ctx.quadraticCurveTo(-0.18 + index * 0.12, -0.4, -0.08 + index * 0.12, -0.5);
          ctx.stroke();
        }
        ctx.restore();
      } else if (enemy.type === 'pineappleBread') {
        const breadScale = enemy.r / 0.4;
        ctx.save();
        ctx.scale(breadScale, breadScale);
        ctx.strokeStyle = 'rgba(130, 74, 34, 0.55)';
        ctx.lineWidth = 0.035;
        for (let index = -2; index <= 2; index += 1) {
          ctx.beginPath();
          ctx.moveTo(-0.24, index * 0.1);
          ctx.lineTo(0.24, index * 0.1 - 0.08);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(index * 0.1, -0.24);
          ctx.lineTo(index * 0.1 + 0.08, 0.24);
          ctx.stroke();
        }
        ctx.fillStyle = '#6f9b3d';
        ctx.beginPath();
        ctx.moveTo(-0.06, -0.27);
        ctx.lineTo(0, -0.45);
        ctx.lineTo(0.07, -0.27);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (enemy.type === 'flameBottle') {
        ctx.save();
        ctx.rotate(performance.now() / 1200);
        ctx.fillStyle = enemy.brokenBottle ? '#5f2430' : '#7e2638';
        ctx.beginPath();
        ctx.moveTo(-0.16, 0.24);
        ctx.lineTo(-0.13, -0.1);
        ctx.lineTo(-0.07, -0.18);
        ctx.lineTo(-0.07, -0.29);
        ctx.lineTo(0.07, -0.29);
        ctx.lineTo(0.07, -0.18);
        ctx.lineTo(0.13, -0.1);
        ctx.lineTo(0.16, 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#f1c96d';
        ctx.lineWidth = 0.035;
        ctx.stroke();
        ctx.fillStyle = '#ff8c5e';
        ctx.beginPath();
        ctx.moveTo(0, -0.29);
        ctx.quadraticCurveTo(0.08, -0.42, 0, -0.52);
        ctx.quadraticCurveTo(-0.08, -0.4, 0, -0.29);
        ctx.fill();
        if (enemy.brokenBottle) {
          ctx.strokeStyle = 'rgba(255, 230, 190, 0.8)';
          ctx.lineWidth = 0.025;
          ctx.beginPath();
          ctx.moveTo(-0.15, 0.02);
          ctx.lineTo(0.16, 0.2);
          ctx.moveTo(0.1, -0.02);
          ctx.lineTo(-0.12, 0.2);
          ctx.stroke();
        }
        ctx.restore();
      } else if (enemy.type === 'jumpingFish') {
        const side = enemy.fishSide || 1;
        ctx.save();
        ctx.scale(1.12, 1.12 * side);

        ctx.beginPath();
        ctx.ellipse(0, 0, 0.3, 0.16, 0, 0, Math.PI * 2);
        ctx.fillStyle = side > 0 ? '#c85b38' : '#b94e31';
        ctx.fill();
        ctx.strokeStyle = '#ffd08a';
        ctx.lineWidth = 0.03;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-0.28, 0);
        ctx.lineTo(-0.43, -0.15);
        ctx.lineTo(-0.43, 0.15);
        ctx.closePath();
        ctx.fillStyle = '#e88958';
        ctx.fill();

        // 背鳍和胸鳍
        ctx.fillStyle = '#a8432f';
        ctx.beginPath();
        ctx.moveTo(-0.08, -0.14);
        ctx.lineTo(0.02, -0.27);
        ctx.lineTo(0.08, -0.13);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-0.02, 0.1);
        ctx.lineTo(0.06, 0.22);
        ctx.lineTo(0.12, 0.08);
        ctx.closePath();
        ctx.fill();

        if (side > 0) {
          ctx.fillStyle = '#fff4e6';
          ctx.beginPath();
          ctx.arc(0.14, -0.04, 0.045, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#1e1010';
          ctx.beginPath();
          ctx.arc(0.155, -0.04, 0.023, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 208, 138, 0.65)';
          ctx.lineWidth = 0.018;
          ctx.beginPath();
          ctx.arc(0.02, 0, 0.2, -0.7, 0.25);
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#fff3dc';
          ctx.lineWidth = 0.032;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-0.25, 0);
          ctx.lineTo(0.25, 0);
          ctx.stroke();
          for (let index = 0; index < 5; index += 1) {
            const x = -0.15 + index * 0.085;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x - 0.045, -0.11);
            ctx.moveTo(x, 0);
            ctx.lineTo(x - 0.045, 0.11);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(0.21, 0, 0.055, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0.245, -0.018, 0.018, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      } else if (enemy.type === 'frozenPlatter') {
        ctx.beginPath();
        ctx.ellipse(0, 0.06, 0.3, 0.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#dceaf2';
        ctx.fill();
        ctx.strokeStyle = '#8fb9cf';
        ctx.lineWidth = 0.03;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(0, -0.01, 0.2, 0.12, -0.2, 0, Math.PI * 2);
        ctx.fillStyle = '#9a4b4d';
        ctx.fill();
        ctx.strokeStyle = '#6f333b';
        ctx.lineWidth = 0.025;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(-0.035, -0.025, 0.12, 0.07, -0.3, 0, Math.PI * 2);
        ctx.fillStyle = '#7a343b';
        ctx.fill();

        ctx.strokeStyle = 'rgba(190, 68, 74, 0.55)';
        ctx.lineWidth = 0.018;
        ctx.beginPath();
        ctx.moveTo(-0.17, 0.1);
        ctx.quadraticCurveTo(-0.1, 0.04, -0.04, 0.08);
        ctx.moveTo(0.06, 0.09);
        ctx.quadraticCurveTo(0.12, 0.04, 0.18, 0.07);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(240, 252, 255, 0.88)';
        ctx.lineWidth = 0.025;
        ctx.beginPath();
        ctx.moveTo(-0.16, 0.08);
        ctx.lineTo(0.16, -0.06);
        ctx.moveTo(-0.14, -0.08);
        ctx.lineTo(0.12, 0.04);
        ctx.stroke();
      } else if (enemy.type === 'candleDinner') {
        ctx.fillStyle = '#f5e7c7';
        ctx.fillRect(-0.3, -0.04, 0.6, 0.08);
        ctx.fillStyle = '#e7c98c';
        ctx.beginPath();
        ctx.ellipse(0, 0.02, 0.34, 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9c6b35';
        ctx.lineWidth = 0.03;
        ctx.stroke();
        for (let index = -1; index <= 1; index += 1) {
          const x = index * 0.16;
          ctx.fillStyle = '#f4ead8';
          ctx.fillRect(x - 0.025, -0.36, 0.05, 0.28);
          ctx.fillStyle = '#ffb36b';
          ctx.beginPath();
          ctx.arc(x, -0.4, 0.045, 0, Math.PI * 2);
          ctx.fill();
        }

        // 两只高脚杯
        for (const side of [-1, 1]) {
          const x = side * 0.27;
          ctx.beginPath();
          ctx.moveTo(x - 0.07, -0.26);
          ctx.quadraticCurveTo(x - 0.07, -0.1, x, -0.09);
          ctx.quadraticCurveTo(x + 0.07, -0.1, x + 0.07, -0.26);
          ctx.closePath();
          ctx.fillStyle = 'rgba(246, 238, 218, 0.16)';
          ctx.fill();
          ctx.strokeStyle = '#f1d9a6';
          ctx.lineWidth = 0.022;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x - 0.055, -0.18);
          ctx.quadraticCurveTo(x, -0.15, x + 0.055, -0.18);
          ctx.strokeStyle = 'rgba(132, 24, 47, 0.92)';
          ctx.lineWidth = 0.028;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x, -0.09);
          ctx.lineTo(x, 0.08);
          ctx.strokeStyle = '#f1d9a6';
          ctx.lineWidth = 0.022;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(x, 0.09, 0.065, 0.022, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(241, 217, 166, 0.55)';
          ctx.fill();
          ctx.strokeStyle = '#f1d9a6';
          ctx.stroke();
        }
      } else if (enemy.type === 'tomatoSoup') {
        const soupScale = enemy.r / 0.4;
        ctx.save();
        ctx.scale(soupScale, soupScale);
        ctx.beginPath();
        ctx.ellipse(0, 0.06, 0.28, 0.18, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#8f2f28';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(0, 0.02, 0.22, 0.12, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#d64a3a';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 214, 170, 0.55)';
        ctx.lineWidth = 0.025;
        for (let index = 0; index < 3; index += 1) {
          ctx.beginPath();
          ctx.moveTo(-0.12 + index * 0.1, -0.18);
          ctx.quadraticCurveTo(-0.18 + index * 0.1, -0.3, -0.08 + index * 0.1, -0.4);
          ctx.stroke();
        }
        ctx.restore();
      } else if (enemy.type === 'layerCake') {
        ctx.beginPath();
        ctx.ellipse(0, 0.08, enemy.r * 0.72, enemy.r * 0.34, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f6d6e2';
        ctx.fill();
        ctx.strokeStyle = '#b56d87';
        ctx.lineWidth = 0.04;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, -0.06, enemy.r * 0.58, enemy.r * 0.27, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f9e8ee';
        ctx.fill();
        ctx.stroke();
        for (let index = -1; index <= 1; index += 1) {
          const x = index * enemy.r * 0.34;
          ctx.fillStyle = '#f4ead8';
          ctx.fillRect(x - 0.035, -enemy.r * 0.46, 0.07, enemy.r * 0.28);
          ctx.fillStyle = '#ff9b6b';
          ctx.beginPath();
          ctx.arc(x, -enemy.r * 0.51, 0.04, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (enemy.type === 'dinnerHost') {
        drawClownMask(ctx, -0.34, 0, false, 1.35);
        drawClownMask(ctx, 0.34, 0, true, 1.35);
      }

      if (enemy.type === 'frozen') {
        ctx.strokeStyle = 'rgba(235, 250, 255, 0.85)';
        ctx.lineWidth = 0.04;
        for (let i = 0; i < 3; i += 1) {
          const angle = (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(Math.cos(angle) * 0.12, Math.sin(angle) * 0.12);
          ctx.lineTo(Math.cos(angle) * 0.28, Math.sin(angle) * 0.28);
          ctx.stroke();
        }
      } else if (enemy.type === 'poison') {
        ctx.fillStyle = 'rgba(245, 225, 255, 0.85)';
        for (let i = 0; i < 3; i += 1) {
          const angle = (i * Math.PI * 2) / 3 + performance.now() / 700;
          ctx.beginPath();
          ctx.arc(Math.cos(angle) * 0.16, Math.sin(angle) * 0.16, 0.04, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (
        enemy.type !== 'absurdPlate' &&
        enemy.type !== 'jumpingFish' &&
        enemy.type !== 'dinnerHost'
      ) {
        ctx.fillStyle = 'rgba(235, 255, 242, 0.4)';
        ctx.beginPath();
        ctx.arc(-0.1, -0.12, 0.1, 0, Math.PI * 2);
        ctx.fill();
      }

      if (enemy.type === 'deathCoffin') {
        ctx.strokeStyle = '#d8b8f5';
        ctx.lineWidth = 0.06;
        ctx.strokeRect(-0.32, -0.48, 0.64, 0.96);
        ctx.beginPath();
        ctx.moveTo(-0.22, -0.34);
        ctx.lineTo(0.22, -0.34);
        ctx.moveTo(-0.22, 0.34);
        ctx.lineTo(0.22, 0.34);
        ctx.stroke();
      } else if (enemy.type === 'witheredKnight') {
        ctx.strokeStyle = '#e5d7ff';
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        ctx.moveTo(-0.28, 0.3);
        ctx.lineTo(0.28, -0.3);
        ctx.stroke();
        ctx.strokeStyle = '#9a7eb8';
        ctx.lineWidth = 0.03;
        ctx.strokeRect(-0.12, -0.05, 0.24, 0.12);
      } else if (enemy.type === 'fertileTurtle') {
        ctx.strokeStyle = 'rgba(220, 245, 170, 0.65)';
        ctx.lineWidth = 0.035;
        for (let i = 0; i < 4; i += 1) {
          ctx.beginPath();
          ctx.arc(0, 0, 0.18 + i * 0.055, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (enemy.type === 'fawnBeast') {
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(220, 255, 150, 0.12)';
        ctx.lineWidth = 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#fff0b0';
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.moveTo(-0.18, -0.3);
        ctx.lineTo(-0.3, -0.55);
        ctx.moveTo(0.18, -0.3);
        ctx.lineTo(0.3, -0.55);
        ctx.stroke();
      } else if (enemy.type === 'activationFactor') {
        const pulse = 1 + Math.sin(performance.now() / 260 + enemy.id) * 0.18;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r * pulse * 0.48, 0, Math.PI * 2);
        ctx.fillStyle = '#7d2448';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 205, 226, 0.72)';
        ctx.lineWidth = 0.028;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, enemy.r * pulse * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = '#ffb6d2';
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 214, 231, 0.42)';
        ctx.lineWidth = 0.025;
        for (let i = 0; i < 5; i += 1) {
          const angle = performance.now() / 900 + i * Math.PI * 0.4;
          const orbit = enemy.r * (1.18 + Math.sin(performance.now() / 500 + i) * 0.08);
          ctx.beginPath();
          ctx.arc(Math.cos(angle) * orbit, Math.sin(angle) * orbit, 0.045, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (enemy.factorStopTimer > 0) {
          const progress = 1 - clamp(enemy.factorStopTimer / 0.6, 0, 1);
          ctx.beginPath();
          ctx.arc(0, 0, enemy.r * 1.35, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
          ctx.strokeStyle = 'rgba(255, 125, 174, 0.82)';
          ctx.lineWidth = 0.035;
          ctx.stroke();
        }
      } else if (enemy.type === 'newbornWraith') {
        ctx.strokeStyle = 'rgba(220, 232, 255, 0.7)';
        ctx.lineWidth = 0.035;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.12, 0, Math.PI * 2);
        ctx.stroke();
      } else if (enemy.type === 'perfectOrb') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 0.035;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.1 + Math.sin(performance.now() / 150) * 0.03, 0, Math.PI * 2);
        ctx.stroke();
      } else if (enemy.type === 'lostTreasure') {
        ctx.fillStyle = '#7a5a25';
        ctx.fillRect(-0.28, -0.22, 0.56, 0.44);
        ctx.strokeStyle = '#ffe08a';
        ctx.lineWidth = 0.04;
        ctx.strokeRect(-0.28, -0.22, 0.56, 0.44);
        ctx.beginPath();
        ctx.moveTo(-0.28, -0.02);
        ctx.lineTo(0.28, -0.02);
        ctx.stroke();
      } else if (enemy.type === 'earthGuardian') {
        if (!enemy.thrown) {
          ctx.strokeStyle = '#e0c38d';
          ctx.lineWidth = 0.06;
          ctx.beginPath();
          ctx.moveTo(-0.32, -0.36);
          ctx.lineTo(0.32, 0.36);
          ctx.stroke();
          ctx.fillStyle = '#fff0ba';
          ctx.beginPath();
          ctx.arc(0.32, 0.36, 0.06, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = '#7e6544';
          ctx.lineWidth = 0.06;
          ctx.beginPath();
          ctx.moveTo(-0.22, 0.18);
          ctx.lineTo(0.22, 0.18);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 224, 162, 0.45)';
          ctx.beginPath();
          ctx.arc(0, -0.05, 0.08, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (enemy.type === 'earthCrossbow') {
        ctx.strokeStyle = enemy.crossbowAdvancing ? '#e8d5a8' : '#9f906f';
        ctx.lineWidth = 0.05;
        ctx.beginPath();
        ctx.arc(0, 0, 0.3, -1.1, 1.1);
        ctx.stroke();
        ctx.strokeStyle = '#f0dfb0';
        ctx.lineWidth = 0.025;
        ctx.beginPath();
        ctx.moveTo(0.08, -0.3);
        ctx.lineTo(0.08, 0.3);
        ctx.stroke();
      } else if (enemy.type === 'elementShifter' && enemy.shifterElement) {
        const colors = { physical: '#f2f7ff', ice: '#9be7ff', poison: '#c38bff', energy: '#ff4f63' };
        ctx.strokeStyle = colors[enemy.shifterElement] || '#f2f7ff';
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.12, 0, Math.PI * 2);
        ctx.stroke();
      } else if (enemy.type === 'waterElement') {
        ctx.fillStyle = 'rgba(220, 250, 255, 0.7)';
        for (let i = 0; i < 3; i += 1) {
          const angle = performance.now() / 400 + (i * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.arc(Math.cos(angle) * 0.22, Math.sin(angle) * 0.2, 0.045, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (enemy.type === 'geneBoss') {
        ctx.strokeStyle = '#cbb8ff';
        ctx.lineWidth = 0.04;
        for (let i = 0; i < 2; i += 1) {
          ctx.beginPath();
          for (let step = 0; step <= 8; step += 1) {
            const y = -0.42 + step * 0.105;
            const x = Math.sin(step * 0.9 + performance.now() / 220 + i * Math.PI) * 0.18;
            if (step === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      if (enemy.type === 'witheredRose' && enemy.roseCharging) {
        const progress = 1 - clamp(enemy.roseChargeTimer / 3, 0, 1);
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.strokeStyle = '#fe94a4';
        ctx.lineWidth = 0.07;
        ctx.stroke();
      }

      if (enemy.type === 'gatekeeper' && enemy.gatekeeperCastTimer > 0) {
        const progress = 1 - clamp(enemy.gatekeeperCastTimer / 1.2, 0, 1);
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.35, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.strokeStyle = '#ffd39a';
        ctx.lineWidth = 0.07;
        ctx.stroke();
      }

      if (enemy.durianScentStacks >= 2) {
        const auraRadius = enemy.durianAuraRadius || 2.8;
        ctx.beginPath();
        ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(196, 230, 93, 0.06)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(210, 244, 112, 0.28)';
        ctx.lineWidth = 0.04;
        ctx.stroke();
      }

      if (enemy.durianScentStacks > 0) {
        for (let i = 0; i < enemy.durianScentStacks; i += 1) {
          const angle = (i / 3) * Math.PI * 2 + enemy.id;
          ctx.beginPath();
          ctx.arc(Math.cos(angle) * (enemy.r + 0.14), Math.sin(angle) * (enemy.r + 0.14), 0.035, 0, Math.PI * 2);
          ctx.fillStyle = '#d9f06b';
          ctx.fill();
        }
      }

      if (enemy.frostbite) {
        const frostRatio = clamp(enemy.frostbite.duration / 3, 0, 1);
        ctx.globalAlpha = 0.35 + frostRatio * 0.35;
        ctx.strokeStyle = '#9be7ff';
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.08, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(200, 244, 255, 0.85)';
        for (let i = 0; i < 3; i += 1) {
          const angle = (i / 3) * Math.PI * 2 + enemy.id;
          ctx.beginPath();
          ctx.arc(
            Math.cos(angle) * (enemy.r + 0.12),
            Math.sin(angle) * (enemy.r + 0.12),
            0.035,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (enemy.hitFlash > 0) {
        ctx.globalAlpha = enemy.hitFlash / 0.08 * 0.55;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      drawCurseOverlay(ctx, enemy);
      drawDeathKnifeExecution(ctx, enemy);

      if (enemy.isElite) {
        ctx.beginPath();
        ctx.arc(0, 0, enemy.r + 0.1, 0, Math.PI * 2);
        ctx.lineWidth = enemy.isBoss ? 0.09 : 0.05;
        ctx.strokeStyle = enemy.isBoss ? 'rgba(255, 134, 214, 0.9)' : 'rgba(255, 212, 121, 0.75)';
        ctx.stroke();
      }

      ctx.restore();
      if (!enemy.wormHeadId && !enemy.leaving) drawEnemyHealthBar(ctx, enemy);
    }
  }

  function drawCheatMarkers(ctx) {
    const player = state.player;
    if (!player) return;
    const cheat = player.weapons.find((weapon) => weapon.id === 'cheatCode');
    if (!cheat || !cheat.cheatTargetId) return;
    const enemy = state.enemies.find((item) => item.id === cheat.cheatTargetId && !item.dead);
    if (!enemy) return;

    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#54d8ff';
    ctx.lineWidth = 0.07;
    ctx.beginPath();
    ctx.moveTo(-0.28, 0);
    ctx.lineTo(0.28, 0);
    ctx.moveTo(0, -0.28);
    ctx.lineTo(0, 0.28);
    ctx.stroke();
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(-0.17, -0.17);
    ctx.lineTo(0.17, 0.17);
    ctx.moveTo(0.17, -0.17);
    ctx.lineTo(-0.17, 0.17);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#54d8ff';
    ctx.font = '0.42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`锁定 ${Math.max(0, cheat.cheatTimer).toFixed(1)}s`, 0, -0.55);
    ctx.restore();
  }

  function drawBaseballLaunches(ctx) {
    for (const enemy of state.enemies) {
      if (enemy.dead || !enemy.baseballLaunch) continue;
      const flight = enemy.baseballLaunch;
      const alpha = 1 - clamp(flight.elapsed / flight.duration, 0, 1);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 207, 120, ${0.16 + alpha * 0.45})`;
      ctx.lineWidth = enemy.r * 0.55;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(
        enemy.x - flight.dirX * (enemy.r + 1.6),
        enemy.y - flight.dirY * (enemy.r + 1.6)
      );
      ctx.lineTo(enemy.x, enemy.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawEnemyHealthBar(ctx, enemy) {
    if (enemy.hp >= enemy.maxHp) return;
    const width = 0.9;
    const height = 0.09;
    const x = enemy.x - width / 2;
    const y = enemy.y - enemy.r - 0.45;
    const ratio = clamp(enemy.hp / enemy.maxHp, 0, 1);

    ctx.fillStyle = 'rgba(3, 8, 18, 0.8)';
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = ratio > 0.5 ? '#8ee6a4' : ratio > 0.25 ? '#ffd479' : '#ff7288';
    ctx.fillRect(x, y, width * ratio, height);
  }

  function drawRabbit(ctx) {
    const rabbits = state.player ? state.player.rabbits : [];
    for (const rabbit of rabbits) {
      ctx.save();
      ctx.translate(rabbit.x, rabbit.y);

      if (rabbit.dash) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 0.12;
        ctx.beginPath();
        ctx.moveTo(rabbit.dash.sx - rabbit.x, rabbit.dash.sy - rabbit.y);
        ctx.lineTo(0, 0);
        ctx.stroke();
      }

      ctx.fillStyle = '#f6fbff';
      ctx.beginPath();
      ctx.arc(0, 0, rabbit.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#bfe6ff';
      ctx.lineWidth = 0.05;
      ctx.stroke();

      ctx.fillStyle = '#cfeaff';
      ctx.beginPath();
      ctx.ellipse(-0.1, -0.26, 0.06, 0.16, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0.1, -0.26, 0.06, 0.16, 0.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1b2a44';
      ctx.beginPath();
      ctx.arc(-0.08, -0.02, 0.028, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0.08, -0.02, 0.028, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function drawPsychicStrings(ctx) {
    const player = state.player;
    if (!player) return;
    const weapon = getPsychicBowWeapon();
    if (weapon && weapon.activeTimer > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(185, 166, 255, 0.35)';
      ctx.lineWidth = 0.05;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r + 0.16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (!state.psychicStrings.length) return;
    for (const string of state.psychicStrings) {
      if (string.dead) continue;
      const dx = string.x - player.x;
      const dy = string.y - player.y;
      const distance = Math.hypot(dx, dy);
      const half = 0.65;
      const aimAngle = string.angle - Math.PI / 2;
      const aimX = Math.cos(aimAngle);
      const aimY = Math.sin(aimAngle);
      const tipX = Math.cos(string.angle) * half;
      const tipY = Math.sin(string.angle) * half;
      const ex1 = string.x + tipX;
      const ey1 = string.y + tipY;
      const ex2 = string.x - tipX;
      const ey2 = string.y - tipY;
      const pull = Math.min(distance, 0.6);
      const nockX = player.x;
      const nockY = player.y;
      const bowDepth = (0.7 + pull) * 0.6;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle = 'rgba(150, 120, 255, 0.36)';
      ctx.lineWidth = 0.18;
      ctx.beginPath();
      ctx.moveTo(ex1, ey1);
      ctx.quadraticCurveTo(
        string.x + aimX * bowDepth,
        string.y + aimY * bowDepth,
        ex2,
        ey2
      );
      ctx.stroke();

      ctx.strokeStyle = '#a58cff';
      ctx.lineWidth = 0.075;
      ctx.beginPath();
      ctx.moveTo(ex1, ey1);
      ctx.quadraticCurveTo(
        string.x + aimX * bowDepth,
        string.y + aimY * bowDepth,
        ex2,
        ey2
      );
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 170, 220, 0.24)';
      ctx.lineWidth = 0.14;
      ctx.beginPath();
      ctx.moveTo(ex1, ey1);
      ctx.lineTo(nockX, nockY);
      ctx.lineTo(ex2, ey2);
      ctx.stroke();
      ctx.strokeStyle = '#ffc4ec';
      ctx.lineWidth = 0.05;
      ctx.beginPath();
      ctx.moveTo(ex1, ey1);
      ctx.lineTo(nockX, nockY);
      ctx.lineTo(ex2, ey2);
      ctx.stroke();

      ctx.fillStyle = '#d9c8ff';
      ctx.beginPath();
      ctx.arc(ex1, ey1, 0.055, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex2, ey2, 0.055, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd6f0';
      ctx.beginPath();
      ctx.arc(nockX, nockY, 0.065, 0, Math.PI * 2);
      ctx.fill();

      const opacity = clamp(distance / 0.4, 0, 1);
      if (opacity > 0.01) {
        ctx.save();
        ctx.translate(nockX, nockY);
        ctx.rotate(aimAngle);
        ctx.scale(1.3, 1.3);
        ctx.globalAlpha = opacity;
        ctx.strokeStyle = 'rgba(185, 166, 255, 0.45)';
        ctx.lineWidth = 0.14;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0.62, 0);
        ctx.stroke();
        ctx.strokeStyle = '#fff4dc';
        ctx.lineWidth = 0.065;
        ctx.beginPath();
        ctx.moveTo(0.02, 0);
        ctx.lineTo(0.58, 0);
        ctx.stroke();
        ctx.fillStyle = '#fffaf0';
        ctx.beginPath();
        ctx.moveTo(0.78, 0);
        ctx.lineTo(0.55, -0.11);
        ctx.lineTo(0.6, 0);
        ctx.lineTo(0.55, 0.11);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#b9a6ff';
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.moveTo(0.04, 0);
        ctx.lineTo(-0.04, -0.1);
        ctx.moveTo(0.04, 0);
        ctx.lineTo(-0.04, 0.1);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  function drawPlayerProjectiles(ctx) {
    for (const projectile of state.projectiles) {
      if (projectile.dead) continue;

      if (projectile.kind === 'arcane') {
        const arcaneAngle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = 'rgba(123, 213, 255, 0.35)';
        ctx.lineWidth = 0.05;
        ctx.beginPath();
        ctx.moveTo(
          projectile.x - Math.cos(arcaneAngle) * 0.32,
          projectile.y - Math.sin(arcaneAngle) * 0.32
        );
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(123, 213, 255, 0.18)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = '#d8f7ff';
        ctx.fill();
        ctx.lineWidth = 0.03;
        ctx.strokeStyle = '#7bd5ff';
        ctx.stroke();
      } else if (projectile.kind === 'star') {
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.spin);
        ctx.beginPath();
        for (let i = 0; i < 10; i += 1) {
          const radius = i % 2 === 0 ? projectile.r * 1.35 : projectile.r * 0.55;
          const angle = -Math.PI / 2 + i * Math.PI / 5;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 235, 150, 0.24)';
        ctx.fill();
        ctx.strokeStyle = '#fff0b0';
        ctx.lineWidth = 0.035;
        ctx.stroke();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r * 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 232, 140, 0.3)';
        ctx.lineWidth = 0.025;
        ctx.stroke();
      } else if (projectile.kind === 'starShard') {
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.age * 9);
        ctx.beginPath();
        ctx.moveTo(0, -0.1);
        ctx.lineTo(0.035, 0);
        ctx.lineTo(0, 0.1);
        ctx.lineTo(-0.035, 0);
        ctx.closePath();
        ctx.fillStyle = '#fff0b0';
        ctx.fill();
        ctx.restore();
      } else if (projectile.kind === 'psychicArrow') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        ctx.scale(1.3, 1.3);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(185, 166, 255, 0.35)';
        ctx.lineWidth = 0.1;
        ctx.beginPath();
        ctx.moveTo(-0.82, 0);
        ctx.lineTo(-0.18, 0);
        ctx.stroke();
        ctx.strokeStyle = '#dff7ff';
        ctx.lineWidth = 0.065;
        ctx.beginPath();
        ctx.moveTo(-0.68, 0);
        ctx.lineTo(-0.2, 0);
        ctx.stroke();
        ctx.fillStyle = '#f1ecff';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-0.2, -0.11);
        ctx.lineTo(-0.15, 0);
        ctx.lineTo(-0.2, 0.11);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (projectile.kind === 'energyTowerBeam') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = 'rgba(108, 255, 168, 0.25)';
        ctx.lineWidth = 0.18;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.75, projectile.y - Math.sin(angle) * 0.75);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();
        ctx.strokeStyle = '#8dffbc';
        ctx.lineWidth = 0.055;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.75, projectile.y - Math.sin(angle) * 0.75);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();
      } else if (projectile.kind === 'swordWave') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        const length = 1.8;
        const width = 0.12;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (let i = 3; i >= 1; i--) {
            const offset = i * 0.15;
            const alpha = 0.1 / i;

            ctx.beginPath();
            const tailX = projectile.x - Math.cos(angle) * (length + offset);
            const tailY = projectile.y - Math.sin(angle) * (length + offset);
            const headX = projectile.x + Math.cos(angle) * 0.1;
            const headY = projectile.y + Math.sin(angle) * 0.1;

            const perpX = -Math.sin(angle) * width * (1 - i*0.1);
            const perpY = Math.cos(angle) * width * (1 - i*0.1);

            ctx.moveTo(tailX, tailY);
            ctx.lineTo(headX - perpX, headY - perpY);
            ctx.lineTo(headX + perpX * 0.2, headY + perpY * 0.2);
            ctx.lineTo(headX + perpX, headY + perpY);
            ctx.closePath();

            ctx.fillStyle = `rgba(100, 180, 255, ${alpha})`;
            ctx.fill();
        }

        ctx.beginPath();

        const tailX = projectile.x - Math.cos(angle) * length;
        const tailY = projectile.y - Math.sin(angle) * length;
        const headX = projectile.x + Math.cos(angle) * 0.2;
        const headY = projectile.y + Math.sin(angle) * 0.2;
        const perpX = -Math.sin(angle) * width;
        const perpY = Math.cos(angle) * width;

        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX - perpX, headY - perpY);
        ctx.lineTo(headX, headY);
        ctx.lineTo(headX + perpX, headY + perpY);
        ctx.closePath();

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        grad.addColorStop(0, 'rgba(150, 220, 255, 0.6)');
        grad.addColorStop(0.8, 'rgba(255, 255, 255, 0.9)');
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(200, 240, 255, 0.8)';
        ctx.lineWidth = 0.02;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 0.03;
        ctx.shadowBlur = 0.05;
        ctx.shadowColor = '#ffffff';
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        const spikeLen = 0.15;
        ctx.moveTo(headX, headY);
        ctx.lineTo(headX + Math.cos(angle) * spikeLen, headY + Math.sin(angle) * spikeLen);

        ctx.moveTo(headX, headY);
        ctx.lineTo(headX + Math.cos(angle + 0.2) * spikeLen * 0.6, headY + Math.sin(angle + 0.2) * spikeLen * 0.6);
        ctx.moveTo(headX, headY);
        ctx.lineTo(headX + Math.cos(angle - 0.2) * spikeLen * 0.6, headY + Math.sin(angle - 0.2) * spikeLen * 0.6);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 0.02;
        ctx.stroke();

        ctx.restore();
    }
 else if (projectile.kind === 'iceBurst') {
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(155, 231, 255, 0.85)';
        ctx.fill();
        ctx.strokeStyle = '#d8f7ff';
        ctx.lineWidth = 0.05;
        ctx.stroke();

        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(performance.now() / 650);
        const flakeRadius = projectile.r * 0.78;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 0.022;
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2;
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(dx * flakeRadius, dy * flakeRadius);
          ctx.stroke();
          const branchX = dx * flakeRadius * 0.58;
          const branchY = dy * flakeRadius * 0.58;
          const perpX = -dy;
          const perpY = dx;
          ctx.beginPath();
          ctx.moveTo(branchX, branchY);
          ctx.lineTo(branchX + dx * flakeRadius * 0.18 + perpX * flakeRadius * 0.16, branchY + dy * flakeRadius * 0.18 + perpY * flakeRadius * 0.16);
          ctx.moveTo(branchX, branchY);
          ctx.lineTo(branchX + dx * flakeRadius * 0.18 - perpX * flakeRadius * 0.16, branchY + dy * flakeRadius * 0.18 - perpY * flakeRadius * 0.16);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 0.035, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();
      } else if (projectile.kind === 'relicBolt') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = '#ffd98a';
        ctx.lineWidth = 0.08;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.55, projectile.y - Math.sin(angle) * 0.55);
        ctx.lineTo(projectile.x + Math.cos(angle) * 0.12, projectile.y + Math.sin(angle) * 0.12);
        ctx.stroke();
      } else if (projectile.kind === 'shadowSpear') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = '#c39bff';
        ctx.lineWidth = 0.12;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.5, projectile.y - Math.sin(angle) * 0.5);
        ctx.lineTo(projectile.x + Math.cos(angle) * 0.2, projectile.y + Math.sin(angle) * 0.2);
        ctx.stroke();

        const tipX = projectile.x + Math.cos(angle) * 0.42;
        const tipY = projectile.y + Math.sin(angle) * 0.42;
        const perpX = -Math.sin(angle);
        const perpY = Math.cos(angle);
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX - Math.cos(angle) * 0.3 + perpX * 0.14, tipY - Math.sin(angle) * 0.3 + perpY * 0.14);
        ctx.lineTo(tipX - Math.cos(angle) * 0.3 - perpX * 0.14, tipY - Math.sin(angle) * 0.3 - perpY * 0.14);
        ctx.closePath();
        ctx.fillStyle = '#2a123f';
        ctx.fill();
        ctx.strokeStyle = '#c39bff';
        ctx.lineWidth = 0.04;
        ctx.stroke();
      } else if (projectile.kind === 'banana') {
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.spin || 0);
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-0.44, 0.12);
        ctx.bezierCurveTo(-0.26, -0.4, 0.18, -0.45, 0.44, -0.1);
        ctx.bezierCurveTo(0.18, -0.2, -0.18, -0.16, -0.44, 0.12);
        ctx.closePath();
        ctx.fillStyle = '#ffe36a';
        ctx.fill();
        ctx.strokeStyle = '#b8862d';
        ctx.lineWidth = 0.045;
        ctx.stroke();

        // 左侧果柄、右侧果蒂、反光和熟斑，让轮廓更像香蕉。
        ctx.fillStyle = '#6b4417';
        ctx.beginPath();
        ctx.ellipse(-0.5, 0.12, 0.09, 0.04, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0.44, -0.1, 0.055, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 215, 0.64)';
        ctx.lineWidth = 0.025;
        ctx.beginPath();
        ctx.moveTo(-0.3, -0.03);
        ctx.quadraticCurveTo(0, -0.33, 0.3, -0.09);
        ctx.stroke();

        ctx.fillStyle = 'rgba(120, 80, 20, 0.3)';
        ctx.beginPath();
        ctx.arc(-0.04, -0.22, 0.028, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0.14, -0.25, 0.022, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (projectile.kind === 'knife') {
        ctx.fillStyle = '#e7f7ff';
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, 0.06, 0, Math.PI * 2);
        ctx.fill();
      } else if (projectile.kind === 'experienceOrb') {
        ctx.fillStyle = '#a8ffb8';
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, 0.08, 0, Math.PI * 2);
        ctx.fill();
      } else if (projectile.kind === 'bloodKnife') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);

        // 拖尾：普通状态是一道短血痕，强化状态延长并加深。
        const trailLength = projectile.trail ? 0.9 : 0.46;
        const trailEnd = -0.34;
        const trailGradient = ctx.createLinearGradient(-trailLength, 0, trailEnd, 0);
        trailGradient.addColorStop(0, 'rgba(126, 0, 30, 0)');
        trailGradient.addColorStop(0.55, 'rgba(190, 18, 54, 0.26)');
        trailGradient.addColorStop(1, projectile.trail ? 'rgba(255, 70, 102, 0.58)' : 'rgba(255, 84, 112, 0.38)');
        ctx.beginPath();
        ctx.moveTo(-trailLength, 0);
        ctx.lineTo(trailEnd, projectile.trail ? 0.11 : 0.075);
        ctx.lineTo(trailEnd, projectile.trail ? -0.11 : -0.075);
        ctx.closePath();
        ctx.fillStyle = trailGradient;
        ctx.fill();

        // 血雾光晕，让高速飞行时更容易辨认。
        const glow = ctx.createRadialGradient(0.04, 0, 0.02, 0.04, 0, 0.44);
        glow.addColorStop(0, 'rgba(255, 82, 112, 0.32)');
        glow.addColorStop(1, 'rgba(126, 0, 30, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0.04, 0, 0.44, 0, Math.PI * 2);
        ctx.fill();

        // 刀身：前端尖、后缘带弧度，整体沿飞行方向。
        const bladeGradient = ctx.createLinearGradient(-0.04, 0, 0.52, 0);
        bladeGradient.addColorStop(0, '#8f102e');
        bladeGradient.addColorStop(0.42, '#e22a52');
        bladeGradient.addColorStop(1, '#ff9aab');
        ctx.beginPath();
        ctx.moveTo(0.52, 0);
        ctx.lineTo(-0.045, -0.055);
        ctx.lineTo(-0.045, 0.075);
        ctx.quadraticCurveTo(0.2, 0.19, 0.52, 0);
        ctx.closePath();
        ctx.fillStyle = bladeGradient;
        ctx.fill();
        ctx.strokeStyle = '#ffd0d8';
        ctx.lineWidth = 0.022;
        ctx.stroke();

        // 刀刃高光。
        ctx.beginPath();
        ctx.moveTo(0.02, 0.052);
        ctx.quadraticCurveTo(0.22, 0.105, 0.46, 0.008);
        ctx.strokeStyle = 'rgba(255, 244, 232, 0.78)';
        ctx.lineWidth = 0.016;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0.02, -0.035);
        ctx.lineTo(0.36, -0.012);
        ctx.strokeStyle = 'rgba(80, 0, 18, 0.65)';
        ctx.lineWidth = 0.018;
        ctx.stroke();

        // 刀柄与护手。
        ctx.fillStyle = '#360a18';
        ctx.fillRect(-0.34, -0.045, 0.29, 0.09);
        ctx.strokeStyle = '#a8455a';
        ctx.lineWidth = 0.016;
        ctx.strokeRect(-0.34, -0.045, 0.29, 0.09);
        ctx.fillStyle = '#d8a06c';
        ctx.fillRect(-0.075, -0.16, 0.04, 0.32);
        ctx.strokeStyle = '#7a4a28';
        ctx.lineWidth = 0.012;
        ctx.strokeRect(-0.075, -0.16, 0.04, 0.32);
        ctx.beginPath();
        ctx.arc(-0.365, 0, 0.05, 0, Math.PI * 2);
        ctx.fillStyle = '#7d2138';
        ctx.fill();
        ctx.strokeStyle = '#ffb0bd';
        ctx.lineWidth = 0.015;
        ctx.stroke();

        // 刀根处的一滴血珠。
        ctx.beginPath();
        ctx.arc(0.03, 0.16, 0.038, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 54, 88, 0.9)';
        ctx.fill();

        ctx.restore();
      } else if (projectile.kind === 'iceSpikeOrb') {
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(190, 240, 255, 0.9)';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 0.04;
        ctx.stroke();
      } else if (projectile.kind === 'diceShot') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(-0.08, -0.06, 0.16, 0.12);
        ctx.restore();
      } else if (projectile.kind === 'launcherArrow') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = '#ffd29a';
        ctx.lineWidth = 0.07;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.42, projectile.y - Math.sin(angle) * 0.42);
        ctx.lineTo(projectile.x + Math.cos(angle) * 0.12, projectile.y + Math.sin(angle) * 0.12);
        ctx.stroke();
      } else if (projectile.kind === 'monkeySpear') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = '#c89b54';
        ctx.lineWidth = 0.055;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.34, projectile.y - Math.sin(angle) * 0.34);
        ctx.lineTo(projectile.x + Math.cos(angle) * 0.1, projectile.y + Math.sin(angle) * 0.1);
        ctx.stroke();
        ctx.fillStyle = '#a7e36b';
        ctx.beginPath();
        ctx.moveTo(projectile.x + Math.cos(angle) * 0.14, projectile.y + Math.sin(angle) * 0.14);
        ctx.lineTo(projectile.x + Math.cos(angle + 2.5) * 0.08, projectile.y + Math.sin(angle + 2.5) * 0.08);
        ctx.lineTo(projectile.x + Math.cos(angle - 2.5) * 0.08, projectile.y + Math.sin(angle - 2.5) * 0.08);
        ctx.closePath();
        ctx.fill();
      } else if (projectile.kind === 'monkeyBomb') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        ctx.fillStyle = '#5f914a';
        ctx.fillRect(-0.13, -0.075, 0.26, 0.15);
        ctx.strokeStyle = '#c6ee8e';
        ctx.lineWidth = 0.02;
        ctx.strokeRect(-0.13, -0.075, 0.26, 0.15);
        ctx.fillStyle = '#3f6d35';
        ctx.fillRect(-0.07, -0.075, 0.035, 0.15);
        ctx.fillRect(0.04, -0.075, 0.035, 0.15);
        ctx.strokeStyle = '#d9f5a4';
        ctx.lineWidth = 0.018;
        ctx.beginPath();
        ctx.moveTo(0.12, -0.04);
        ctx.quadraticCurveTo(0.2, -0.12, 0.18, -0.18);
        ctx.stroke();
        ctx.fillStyle = '#a8ff7a';
        ctx.beginPath();
        ctx.arc(0.18, -0.18, 0.035, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (projectile.kind === 'undeadArrow') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        ctx.globalCompositeOperation = 'lighter';

        ctx.strokeStyle = 'rgba(95, 175, 255, 0.22)';
        ctx.lineWidth = 0.13;
        ctx.beginPath();
        ctx.moveTo(-0.68, 0);
        ctx.lineTo(-0.24, 0);
        ctx.stroke();

        ctx.strokeStyle = '#bfe9ff';
        ctx.lineWidth = 0.05;
        ctx.beginPath();
        ctx.moveTo(-0.5, 0);
        ctx.lineTo(-0.14, 0);
        ctx.stroke();

        ctx.fillStyle = '#effbff';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-0.17, -0.075);
        ctx.lineTo(-0.12, 0);
        ctx.lineTo(-0.17, 0.075);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#8fd0ff';
        ctx.lineWidth = 0.03;
        ctx.beginPath();
        ctx.moveTo(-0.5, 0);
        ctx.lineTo(-0.58, -0.08);
        ctx.moveTo(-0.5, 0);
        ctx.lineTo(-0.58, 0.08);
        ctx.stroke();

        for (let i = 1; i <= 3; i += 1) {
          ctx.beginPath();
          ctx.arc(-0.52 - i * 0.08, 0, 0.04 - i * 0.007, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(130, 205, 255, ${0.18 / i})`;
          ctx.fill();
        }
        ctx.restore();
      } else if (projectile.kind === 'fleshBomb') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = 'rgba(255, 118, 160, 0.45)';
        ctx.lineWidth = 0.16;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.55, projectile.y - Math.sin(angle) * 0.55);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = '#c23a56';
        ctx.fill();
        ctx.strokeStyle = '#ff9ad5';
        ctx.lineWidth = 0.045;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(projectile.x - 0.08, projectile.y - 0.08, 0.1, 0, Math.PI * 2);
        ctx.fillStyle = '#8f3dff';
        ctx.fill();
      } else if (projectile.kind === 'soulOrb') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        const trailLength = 1.05;
        const trailStart = -projectile.r * 0.6;
        const trailEnd = trailStart - trailLength;
        const frontWidth = 0.32;
        const tailWidth = 0.16;
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        const gradient = ctx.createLinearGradient(trailStart, 0, trailEnd, 0);
        gradient.addColorStop(0, 'rgba(201, 167, 255, 0.42)');
        gradient.addColorStop(1, 'rgba(201, 167, 255, 0.1)');
        ctx.beginPath();
        ctx.moveTo(trailStart, -frontWidth / 2);
        ctx.lineTo(trailEnd, -tailWidth / 2);
        ctx.lineTo(trailEnd, tailWidth / 2);
        ctx.lineTo(trailStart, frontWidth / 2);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(225, 215, 255, 0.82)';
        ctx.fill();
        ctx.strokeStyle = '#bda6ff';
        ctx.lineWidth = 0.055;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      } else if (projectile.kind === 'chimeraSpike') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0.3, 0);
        ctx.lineTo(-0.16, 0.12);
        ctx.lineTo(-0.16, -0.12);
        ctx.closePath();
        ctx.fillStyle = '#c7a6ff';
        ctx.fill();
        ctx.strokeStyle = '#f0e8ff';
        ctx.lineWidth = 0.025;
        ctx.stroke();
        ctx.restore();
      } else if (projectile.kind === 'copperCoin') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.strokeStyle = 'rgba(255, 205, 110, 0.34)';
        ctx.lineWidth = 0.1;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.45, projectile.y - Math.sin(angle) * 0.45);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = '#d79a46';
        ctx.fill();
        ctx.strokeStyle = '#ffe0a3';
        ctx.lineWidth = 0.03;
        ctx.stroke();
        ctx.fillStyle = '#6b431d';
        ctx.fillRect(projectile.x - 0.035, projectile.y - 0.035, 0.07, 0.07);
      } else if (projectile.kind === 'waterShuriken') {
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.spin || 0);
        ctx.beginPath();
        for (let i = 0; i < 8; i += 1) {
          const angle = -Math.PI / 2 + i * Math.PI / 4;
          const radius = i % 2 === 0 ? projectile.r * 1.6 : projectile.r * 0.45;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(146, 230, 255, 0.56)';
        ctx.fill();
        ctx.strokeStyle = '#d8f8ff';
        ctx.lineWidth = 0.03;
        ctx.stroke();
        ctx.restore();
      } else if (projectile.kind === 'shardPlate') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle + projectile.life * 8);
        ctx.beginPath();
        ctx.arc(0, 0, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = '#f3eadc';
        ctx.fill();
        ctx.strokeStyle = '#c25a5c';
        ctx.lineWidth = 0.045;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, projectile.r * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = '#91b9ca';
        ctx.lineWidth = 0.03;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-0.16, -0.1);
        ctx.lineTo(0.04, 0);
        ctx.lineTo(-0.1, 0.16);
        ctx.strokeStyle = 'rgba(120, 75, 68, 0.7)';
        ctx.lineWidth = 0.022;
        ctx.stroke();
        ctx.restore();
      } else if (projectile.kind === 'shardPlateShard') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(-0.1, -0.055);
        ctx.lineTo(0.13, 0);
        ctx.lineTo(-0.1, 0.055);
        ctx.closePath();
        ctx.fillStyle = '#f6eddc';
        ctx.fill();
        ctx.strokeStyle = 'rgba(110, 62, 58, 0.75)';
        ctx.lineWidth = 0.018;
        ctx.stroke();
        ctx.restore();
      } else if (projectile.kind === 'aromaTornado') {
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.spin || 0);
        ctx.beginPath();
        ctx.ellipse(0, 0, projectile.r, projectile.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(205, 221, 126, 0.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(231, 241, 155, 0.72)';
        ctx.lineWidth = 0.045;
        ctx.stroke();
        for (let i = 0; i < 3; i += 1) {
          ctx.beginPath();
          ctx.arc(0, 0, projectile.r * (0.4 + i * 0.23), i * 1.4, i * 1.4 + Math.PI * 1.35);
          ctx.strokeStyle = `rgba(244, 240, 168, ${0.65 - i * 0.1})`;
          ctx.lineWidth = 0.048;
          ctx.stroke();
        }
        ctx.restore();
      } else if (projectile.kind === 'durian') {
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = '#c7e36b';
        ctx.fill();
        ctx.strokeStyle = '#f3ff9b';
        ctx.lineWidth = 0.035;
        ctx.stroke();
        for (let i = 0; i < 6; i += 1) {
          const angle = (i / 6) * Math.PI * 2 + performance.now() / 400;
          ctx.beginPath();
          ctx.moveTo(projectile.x + Math.cos(angle) * 0.12, projectile.y + Math.sin(angle) * 0.12);
          ctx.lineTo(projectile.x + Math.cos(angle) * 0.24, projectile.y + Math.sin(angle) * 0.24);
          ctx.strokeStyle = '#e6ff8f';
          ctx.lineWidth = 0.03;
          ctx.stroke();
        }
      } else if (projectile.kind === 'mudRoller') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const perpX = -sin;
        const perpY = cos;
        const trailLength = projectile.r * (3.2 + projectile.r * 1.5);
        const headHalf = projectile.r * 0.92;
        const tailHalf = projectile.r * 0.2;
        const tailX = projectile.x - cos * trailLength;
        const tailY = projectile.y - sin * trailLength;
        const trailGradient = ctx.createLinearGradient(tailX, tailY, projectile.x, projectile.y);
        trailGradient.addColorStop(0, 'rgba(106, 70, 40, 0)');
        trailGradient.addColorStop(0.35, 'rgba(126, 87, 52, 0.18)');
        trailGradient.addColorStop(1, 'rgba(168, 115, 70, 0.62)');
        ctx.fillStyle = trailGradient;
        ctx.beginPath();
        ctx.moveTo(tailX + perpX * tailHalf, tailY + perpY * tailHalf);
        ctx.lineTo(projectile.x + perpX * headHalf, projectile.y + perpY * headHalf);
        ctx.lineTo(projectile.x - perpX * headHalf, projectile.y - perpY * headHalf);
        ctx.lineTo(tailX - perpX * tailHalf, tailY - perpY * tailHalf);
        ctx.closePath();
        ctx.fill();

        const ballGradient = ctx.createRadialGradient(
          projectile.x - projectile.r * 0.35,
          projectile.y - projectile.r * 0.38,
          projectile.r * 0.08,
          projectile.x,
          projectile.y,
          projectile.r
        );
        ballGradient.addColorStop(0, '#c99763');
        ballGradient.addColorStop(0.55, '#96613a');
        ballGradient.addColorStop(1, '#5b3a22');
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = ballGradient;
        ctx.fill();
        ctx.strokeStyle = '#d3a36c';
        ctx.lineWidth = Math.max(0.025, projectile.r * 0.07);
        ctx.stroke();

        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.spin || 0);
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 34; i += 1) {
          const t = i / 34;
          const spiralAngle = t * Math.PI * 2.2;
          const spiralRadius = projectile.r * (0.12 + t * 0.58);
          const px = Math.cos(spiralAngle) * spiralRadius;
          const py = Math.sin(spiralAngle) * spiralRadius;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(57, 35, 20, 0.74)';
        ctx.lineWidth = Math.max(0.035, projectile.r * 0.12);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 20; i += 1) {
          const t = i / 20;
          const spiralAngle = t * Math.PI * 1.7 + Math.PI;
          const spiralRadius = projectile.r * (0.08 + t * 0.42);
          const px = Math.cos(spiralAngle) * spiralRadius;
          const py = Math.sin(spiralAngle) * spiralRadius;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(213, 162, 107, 0.48)';
        ctx.lineWidth = Math.max(0.025, projectile.r * 0.075);
        ctx.stroke();
        for (let i = 0; i < 3; i += 1) {
          const speckAngle = i * 2.1;
          const speckRadius = projectile.r * (0.3 + i * 0.12);
          ctx.beginPath();
          ctx.arc(
            Math.cos(speckAngle) * speckRadius,
            Math.sin(speckAngle) * speckRadius,
            projectile.r * 0.075,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = 'rgba(49, 31, 18, 0.8)';
          ctx.fill();
        }
        ctx.restore();

        ctx.beginPath();
        ctx.arc(projectile.x + projectile.r * 0.3, projectile.y + projectile.r * 0.28, projectile.r * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(53, 33, 19, 0.8)';
        ctx.fill();
      } else if (projectile.kind === 'outlawPellet') {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        const color = projectile.doubleDamage ? '#fff2b0' : '#ffd27a';
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.04;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * 0.1, projectile.y - Math.sin(angle) * 0.1);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, 0.055, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        const tail = 0.5;
        ctx.strokeStyle = '#d9ff9f';
        ctx.lineWidth = 0.1;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * tail, projectile.y - Math.sin(angle) * tail);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.stroke();

        ctx.fillStyle = '#efffd0';
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, 0.07, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawEnemyProjectiles(ctx) {
    for (const projectile of state.enemyProjectiles) {
      if (projectile.dead) continue;

      const isCrossbow = projectile.kind === 'crossbowArrow' || projectile.kind === 'spear';
      const isGene = projectile.kind === 'geneArrow';
      const isUtensil = projectile.kind === 'fork' || projectile.kind === 'spoon';

      if (!isUtensil) {
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = projectile.kind === 'ice'
          ? 'rgba(150, 213, 255, 0.25)'
          : projectile.kind === 'fawnBolt'
            ? 'rgba(241, 200, 120, 0.3)'
            : isCrossbow
              ? 'rgba(220, 196, 145, 0.28)'
              : isGene
                ? 'rgba(185, 166, 255, 0.3)'
                : 'rgba(191, 131, 255, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fillStyle = projectile.kind === 'ice'
          ? '#bce9ff'
          : projectile.kind === 'fawnBolt'
            ? '#ffe09a'
            : isCrossbow
              ? '#f0dfb0'
              : isGene
                ? '#d4c4ff'
                : '#d9b6ff';
        ctx.fill();
      }

      if (isUtensil) {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        drawUtensilShape(ctx, projectile.kind, projectile.x, projectile.y, angle, 2);
        continue;
      }

      if (isGene) {
        const angle = Math.atan2(projectile.vy, projectile.vx);
        const tail = 1.1;
        const perpX = -Math.sin(angle);
        const perpY = Math.cos(angle);
        ctx.strokeStyle = 'rgba(185, 166, 255, 0.45)';
        ctx.lineWidth = 0.24;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * tail, projectile.y - Math.sin(angle) * tail);
        ctx.lineTo(projectile.x + Math.cos(angle) * 0.2, projectile.y + Math.sin(angle) * 0.2);
        ctx.stroke();
        ctx.strokeStyle = '#f0e8ff';
        ctx.lineWidth = 0.07;
        ctx.beginPath();
        ctx.moveTo(projectile.x - Math.cos(angle) * tail, projectile.y - Math.sin(angle) * tail);
        ctx.lineTo(projectile.x + Math.cos(angle) * 0.2, projectile.y + Math.sin(angle) * 0.2);
        ctx.stroke();
        const tipX = projectile.x + Math.cos(angle) * 0.35;
        const tipY = projectile.y + Math.sin(angle) * 0.35;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX - Math.cos(angle) * 0.3 + perpX * 0.13, tipY - Math.sin(angle) * 0.3 + perpY * 0.13);
        ctx.lineTo(tipX - Math.cos(angle) * 0.3 - perpX * 0.13, tipY - Math.sin(angle) * 0.3 - perpY * 0.13);
        ctx.closePath();
        ctx.fillStyle = '#fff0ff';
        ctx.fill();
      }
    }
  }

  function damageNumberScale(damage) {
    if (!Number.isFinite(damage)) return 1;
    if (damage > 160) return 1.95;
    if (damage > 80) return 1.45;
    return 1;
  }

  function easeOutBack(t, strength) {
    const c1 = strength;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function drawDamageNumbers(ctx) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const number of state.damageNumbers) {
      const isDamage = number.damage !== null && number.damage !== undefined;
      if (!isDamage) {
        ctx.globalAlpha = clamp(number.life / number.maxLife, 0, 1);
        ctx.font = `${DAMAGE_NUMBER_FONT}px "Segoe UI", "Microsoft YaHei", sans-serif`;
        ctx.fillStyle = number.color;
        ctx.fillText(number.text, number.x, number.y);
        continue;
      }

      const mult = damageNumberScale(number.damage);
      const age = clamp(number.maxLife - number.life, 0, number.maxLife);
      const growProgress = clamp(age / DAMAGE_NUMBER_GROW_TIME, 0, 1);
      const eased = easeOutBack(growProgress, mult > 1.9 ? 2 : mult > 1 ? 1.7 : 1.2);
      const size = DAMAGE_NUMBER_FONT * mult * (0.45 + 0.55 * eased);
      ctx.globalAlpha = clamp(number.life / (number.maxLife * 0.45), 0, 1);
      ctx.font = `${size.toFixed(3)}px "Segoe UI", "Microsoft YaHei", sans-serif`;
      ctx.lineWidth = size * (mult > 1 ? 0.18 : 0.1);
      ctx.strokeStyle = 'rgba(6, 10, 18, 0.8)';
      ctx.strokeText(number.text, number.x, number.y);
      ctx.fillStyle = number.color;
      ctx.fillText(number.text, number.x, number.y);
    }

    ctx.lineWidth = 1;
    ctx.globalAlpha = 1;
  }

  // ============================================================
  // 启动
  // ============================================================

  if (DEBUG) {
    window.__gameDebug = {
      // 用 getter 而不是保存对象引用：restore() 会整体替换 state，外部读取要始终拿到当前对象
      get state() {
        return state;
      },
      content: {
        weaponIds: WEAPONS.map((weapon) => weapon.id),
        relicIds: RELICS.map((relic) => relic.id)
      },
      setDifficulty(id) {
        setDifficulty(id);
      },
      setLevel(id) {
        setLevel(id);
      },
      spawn(typeId, x, y) {
        return spawnEnemy(typeId, x, y);
      },
      event(eventId) {
        const def = EVENT_DEFS.find((entry) => entry.id === eventId);
        if (!def || !state.eventState || state.eventState.active) return null;
        state.eventState.seen.push(def.id);
        state.eventState.spawned += 1;
        startEvent(def);
        updateHud();
        return state.eventState.active;
      },
      endEvent() {
        finishEvent();
        updateHud();
      },
      blessingSelect() {
        openBlessingSelect(3);
        return state.eventState ? state.eventState.blessingChoices.slice() : [];
      },
      hit(typeId, amount, type = 'physical', isTrue = false, options = {}) {
        const enemy = state.enemies.find((item) => item.type === typeId && !item.dead);
        if (enemy) damageEnemy(enemy, amount, type, isTrue, null, options);
        return enemy;
      },
      hitId(id, amount, type = 'physical', isTrue = false, options = {}) {
        const enemy = state.enemies.find((item) => item.id === id && !item.dead);
        if (enemy) damageEnemy(enemy, amount, type, isTrue, null, options);
        return enemy;
      },
      hurt(amount, type = 'true', isTrue = true, ignoreIframe = true) {
        return damagePlayer(amount, type, isTrue, ignoreIframe);
      },
      finish(victory = true) {
        endRun(Boolean(victory));
      },
      restartMenuDemo() {
        startMenuDemo();
      },
      forceMenuDemoRestart() {
        if (menuDemo) menuDemo.restart = true;
      },
      menuDemoState() {
        return menuDemo ? { ...menuDemo } : null;
      },
      advance(seconds) {
        const steps = Math.max(0, Math.round(seconds / FIXED_DT));
        for (let i = 0; i < steps && state.mode === 'playing'; i += 1) {
          update(FIXED_DT);
        }
        updateHud();
      },
      pauseSimulation() {
        debugSimPaused = true;
      },
      resumeSimulation() {
        debugSimPaused = false;
        lastFrame = performance.now();
      },
      isSimulationPaused() {
        return debugSimPaused;
      },
      seedRandom(seed) {
        debugRandomState = (Number(seed) >>> 0) || 1;
        return debugRandomState;
      },
      snapshot() {
        return {
          state: structuredClone(state),
          nextEntityId,
          randomState: debugRandomState,
          seeded: debugRandomState !== null
        };
      },
      restore(snapshot) {
        if (!snapshot || !snapshot.state) throw new Error('invalid snapshot');
        state = structuredClone(snapshot.state);
        nextEntityId = Number(snapshot.nextEntityId) || 1;
        debugRandomState = snapshot.seeded ? snapshot.randomState >>> 0 : null;
        return state.time;
      }
    };
  }

  initUi();
  if (ui.ctx) {
    if (AUTOSTART) {
      startRun();
    }
    requestAnimationFrame(loop);
  }
})();
