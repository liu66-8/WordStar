// 全局变量
let canvas, ctx;
let stars = [];
let alphabetStars = [];
let selectedStar = null;
let isDragging = false;
let isPointerDown = false;
let pointerDownAt = null;
let pressTimer = null;
let longPressTriggered = false;
let lastMousePos = { x: 0, y: 0 };
let camera = { x: 0, y: 0, zoom: 1 };
let currentGrade = 1;
let currentStudyWords = [];
let currentStudyIndex = 0;
let currentStudyMode = 'learn';
let currentReviewMode = false;
let touchState = { active: false, mode: 'tap', startDistance: 0, initialZoom: 1, lastTapAt: 0 };
let selectedAlphabetLetter = null;
let ringRotation = 0;
let ringParticles = [];
let ringWaves = [];
let ringTrails = [];

// 单词状态常量
const STAR_STATUS = {
  UNLEARNED: 0,  // 灰暗（未学习）
  LEARNING: 1,   // 微光（学习中，首次接触）
  MASTERED: 2,   // 闪烁（已掌握，需巩固）
  PROFICIENT: 3, // 璀璨（熟练记忆，永久点亮）
  FORGOTTEN: 4   // 黯淡（遗忘预警，需复习）
};

// 初始化函数
function init() {
  canvas = document.getElementById('star-map');
  ctx = canvas.getContext('2d');
  resizeCanvas();
  loadWords();
  setupEventListeners();
  animate();
}

// 调整画布大小
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// 加载单词数据
function loadWords() {
  // 从数据库加载单词
  try {
    const { getWords, getProgress } = require('./db');
    
    const words = getWords();
    const progress = getProgress();
    const alphabetWords = getAlphabetList();
    alphabetStars = [];
    
    alphabetWords.forEach((word, index) => {
      const orbitRadius = 78;
      const angle = (index / alphabetWords.length) * Math.PI * 2 - Math.PI / 2;
      const position = getCollisionSafePosition(word, angle, orbitRadius);
      alphabetStars.push({
        ...word,
        x: position.x,
        y: position.y,
        orbitRadius: position.orbitRadius,
        angle: position.angle,
        baseAngle: position.angle,
        hitRadius: 22,
        isAlphabet: true,
        selected: false
      });
    });
    ringParticles = createRingParticles();
  ringWaves = createRingWaves();
  ringTrails = createRingTrails();
    ringWaves = createRingWaves();
    ringTrails = createRingTrails();
    
    // 生成星星位置
    words.forEach((word, index) => {
      const orbitRadius = getOrbitRadiusForWord(word);
      const angle = getWordAngle(word, index);
      const position = getCollisionSafePosition(word, angle, orbitRadius);
      
      // 获取单词进度
      const wordProgress = progress[word.id];
      const status = wordProgress ? Number(wordProgress.status) : STAR_STATUS.UNLEARNED;
      
      const star = {
        id: word.id,
        grade: word.grade,
        unit: word.unit,
        english: word.english,
        chinese: word.chinese,
        status: status,
        x: position.x,
        y: position.y,
        orbitRadius: orbitRadius,
        angle: position.angle,
        hitRadius: getHitRadius(word),
        selected: false
      };

      stars.push(star);
    });
  } catch (error) {
    console.error('Error loading database:', error);
    // 使用模拟数据作为 fallback
    loadMockWords();
  }
}

// 加载模拟数据作为 fallback
function loadMockWords() {
  const mockWords = [
    { id: 1, grade: 1, unit: 1, english: 'apple', chinese: '苹果', status: STAR_STATUS.UNLEARNED },
    { id: 2, grade: 1, unit: 1, english: 'banana', chinese: '香蕉', status: STAR_STATUS.UNLEARNED },
    { id: 3, grade: 1, unit: 1, english: 'cat', chinese: '猫', status: STAR_STATUS.UNLEARNED },
    { id: 4, grade: 1, unit: 1, english: 'dog', chinese: '狗', status: STAR_STATUS.UNLEARNED },
    { id: 5, grade: 1, unit: 1, english: 'egg', chinese: '鸡蛋', status: STAR_STATUS.UNLEARNED },
    { id: 6, grade: 2, unit: 1, english: 'fish', chinese: '鱼', status: STAR_STATUS.UNLEARNED },
    { id: 7, grade: 2, unit: 1, english: 'grape', chinese: '葡萄', status: STAR_STATUS.UNLEARNED },
    { id: 8, grade: 2, unit: 1, english: 'hat', chinese: '帽子', status: STAR_STATUS.UNLEARNED },
    { id: 9, grade: 2, unit: 1, english: 'ice', chinese: '冰', status: STAR_STATUS.UNLEARNED },
    { id: 10, grade: 2, unit: 1, english: 'juice', chinese: '果汁', status: STAR_STATUS.UNLEARNED },
    { id: 11, grade: 3, unit: 1, english: 'kite', chinese: '风筝', status: STAR_STATUS.UNLEARNED },
    { id: 12, grade: 3, unit: 1, english: 'lion', chinese: '狮子', status: STAR_STATUS.UNLEARNED },
    { id: 13, grade: 3, unit: 1, english: 'monkey', chinese: '猴子', status: STAR_STATUS.UNLEARNED },
    { id: 14, grade: 3, unit: 1, english: 'notebook', chinese: '笔记本', status: STAR_STATUS.UNLEARNED },
    { id: 15, grade: 3, unit: 1, english: 'orange', chinese: '橙子', status: STAR_STATUS.UNLEARNED }
  ];

  alphabetStars = getAlphabetList().map((word, index) => ({
    ...word,
    x: Math.cos((index / 26) * Math.PI * 2 - Math.PI / 2) * 78,
    y: Math.sin((index / 26) * Math.PI * 2 - Math.PI / 2) * 78,
    orbitRadius: 78,
    angle: (index / 26) * Math.PI * 2 - Math.PI / 2,
    baseAngle: (index / 26) * Math.PI * 2 - Math.PI / 2,
    hitRadius: 22,
    isAlphabet: true,
    selected: false
  }));
  ringParticles = createRingParticles();

  mockWords.forEach((word, index) => {
    const orbitRadius = getOrbitRadiusForWord(word);
    const angle = getWordAngle(word, index);
    const position = getCollisionSafePosition(word, angle, orbitRadius);
    
    stars.push({
      id: word.id,
      grade: word.grade,
      unit: word.unit,
      english: word.english,
      chinese: word.chinese,
      status: word.status,
      x: position.x,
      y: position.y,
      orbitRadius: orbitRadius,
      angle: position.angle,
      hitRadius: getHitRadius(word),
      selected: false
    });
  });
}

// 设置事件监听器
function setupEventListeners() {
  // 窗口大小变化
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('keydown', handleKeyboardNavigation);
  
  // 鼠标事件
  canvas.addEventListener('mousedown', handleMouseDown);
  canvas.addEventListener('mousemove', handleMouseMove);
  canvas.addEventListener('mouseup', handleMouseUp);
  canvas.addEventListener('mouseleave', handleMouseUp);
  
  // 鼠标滚轮缩放
  canvas.addEventListener('wheel', function(e) {
    e.preventDefault();
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    camera.zoom *= zoomFactor;
    camera.zoom = Math.max(0.1, Math.min(camera.zoom, 5));
  }, { passive: false });

  // 触摸事件
  canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
  canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
  canvas.addEventListener('touchend', handleTouchEnd, { passive: false });
  canvas.addEventListener('touchcancel', handleTouchEnd, { passive: false });
  
  // 年级选择
  document.getElementById('grade').addEventListener('change', function(e) {
    currentGrade = parseInt(e.target.value);
    const targetOrbit = currentGrade * 120;
    const targetZoom = 150 / targetOrbit;
    const duration = 1000;
    const startTime = Date.now();
    const startZoom = camera.zoom;
    
    function animateZoom() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      camera.zoom = startZoom + (targetZoom - startZoom) * easeProgress;
      if (progress < 1) requestAnimationFrame(animateZoom);
    }
    
    animateZoom();
  });
  
  // 重置按钮
  document.getElementById('reset-btn').addEventListener('click', function() {
    const duration = 1000;
    const startTime = Date.now();
    const startX = camera.x;
    const startY = camera.y;
    const startZoom = camera.zoom;
    
    function animateReset() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      camera.x = startX + (0 - startX) * easeProgress;
      camera.y = startY + (0 - startY) * easeProgress;
      camera.zoom = startZoom + (1 - startZoom) * easeProgress;
      if (progress < 1) requestAnimationFrame(animateReset);
    }
    
    animateReset();
  });
  
  document.getElementById('next-btn').addEventListener('click', function() {
    document.getElementById('study-modal').classList.add('hidden');
  });
  
  document.getElementById('review-btn').addEventListener('click', function() {
    startReview();
  });
  
  document.getElementById('review-next-btn').addEventListener('click', function() {
    nextReviewWord();
  });
  
  document.getElementById('review-finish-btn').addEventListener('click', function() {
    document.getElementById('review-modal').classList.add('hidden');
  });
  
  document.getElementById('stats-btn').addEventListener('click', function() {
    showStatsModal();
  });
  
  document.getElementById('stats-close-btn').addEventListener('click', function() {
    document.getElementById('stats-modal').classList.add('hidden');
  });
}

// 鼠标按下事件
function handleMouseDown(e) {
  const mousePos = getMousePos(e);
  const star = getStarAtPosition(mousePos);
  isPointerDown = true;
  pointerDownAt = { ...mousePos };
  longPressTriggered = false;

  clearTimeout(pressTimer);
  pressTimer = setTimeout(() => {
    if (!isPointerDown) return;
    if (star) {
      longPressTriggered = true;
      setSelectedStar(star);
      showWordInfo(star, true);
    }
  }, 550);
  
  if (star) {
    selectedStar = star;
  } else {
    // 开始拖拽
    isDragging = true;
    lastMousePos = mousePos;
  }
}

// 鼠标移动事件
function handleMouseMove(e) {
  const mousePos = getMousePos(e);
  const movedEnough = pointerDownAt ? Math.hypot(mousePos.x - pointerDownAt.x, mousePos.y - pointerDownAt.y) > 8 : false;
  
  if (isDragging && movedEnough) {
    // 拖拽星图
    camera.x += (mousePos.x - lastMousePos.x) / camera.zoom;
    camera.y += (mousePos.y - lastMousePos.y) / camera.zoom;
    lastMousePos = mousePos;
    clearTimeout(pressTimer);
  } else if (!isDragging) {
    // 显示单词信息
    const star = getStarAtPosition(mousePos);
    if (star) {
      showWordInfo(star, false);
    } else {
      hideWordInfo();
    }
  }
}

// 鼠标释放事件
function handleMouseUp(e) {
  clearTimeout(pressTimer);
  isPointerDown = false;
  pointerDownAt = null;
  if (selectedStar && !longPressTriggered) {
    showStudyModal(selectedStar);
  }
  selectedStar = null;
  isDragging = false;
}

// 获取鼠标在画布上的位置
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };
}

function getTouchPos(touch) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: touch.clientX - rect.left,
    y: touch.clientY - rect.top
  };
}

function getTouchDistance(touchA, touchB) {
  return Math.hypot(touchA.x - touchB.x, touchA.y - touchB.y);
}

function handleTouchStart(e) {
  e.preventDefault();
  const touches = Array.from(e.touches).map(getTouchPos);
  touchState.active = true;
  pointerDownAt = touches[0] || null;
  isPointerDown = true;
  longPressTriggered = false;
  clearTimeout(pressTimer);

  if (touches.length >= 2) {
    touchState.mode = 'pinch';
    touchState.startDistance = getTouchDistance(touches[0], touches[1]);
    touchState.initialZoom = camera.zoom;
    clearTimeout(pressTimer);
    return;
  }

  touchState.mode = 'tap';
  const star = touches[0] ? getStarAtPosition(touches[0]) : null;
  if (star) {
    selectedStar = star;
    setSelectedStar(star);
    pressTimer = setTimeout(() => {
      if (isPointerDown && selectedStar) {
        longPressTriggered = true;
        showWordInfo(selectedStar, true);
      }
    }, 550);
  } else {
    isDragging = true;
    lastMousePos = touches[0] || lastMousePos;
  }
}

function handleTouchMove(e) {
  e.preventDefault();
  const touches = Array.from(e.touches).map(getTouchPos);

  if (touches.length >= 2 && touchState.mode === 'pinch') {
    const currentDistance = getTouchDistance(touches[0], touches[1]);
    if (touchState.startDistance > 0) {
      const scale = currentDistance / touchState.startDistance;
      camera.zoom = Math.max(0.1, Math.min(touchState.initialZoom * scale, 5));
    }
    clearTimeout(pressTimer);
    return;
  }

  if (isDragging && touches[0]) {
    camera.x += (touches[0].x - lastMousePos.x) / camera.zoom;
    camera.y += (touches[0].y - lastMousePos.y) / camera.zoom;
    lastMousePos = touches[0];
    clearTimeout(pressTimer);
    return;
  }

  if (touches[0] && touchState.mode === 'tap') {
    const star = getStarAtPosition(touches[0]);
    if (star) showWordInfo(star);
    else hideWordInfo();
  }
}

function handleTouchEnd(e) {
  e.preventDefault();
  clearTimeout(pressTimer);
  touchState.active = false;
  touchState.mode = 'tap';
  isPointerDown = false;
  pointerDownAt = null;

  if (selectedStar && !longPressTriggered) {
    showStudyModal(selectedStar);
  }

  selectedStar = null;
  isDragging = false;
}

function isAlphabetWord(word) {
  return /^[A-Za-z]$/.test(String(word?.english || '').trim()) || String(word?.category || '').includes('字母');
}

function getAlphabetList() {
  return 'abcdefghijklmnopqrstuvwxyz'.split('').map((letter, index) => ({
    id: `alphabet-${index + 1}`,
    grade: 0,
    unit: 0,
    english: letter.toUpperCase(),
    chinese: letter.toUpperCase(),
    status: STAR_STATUS.UNLEARNED,
    isAlphabet: true
  }));
}

function getOrbitRadiusForWord(word) {
  if (word && word.isAlphabet) return 55;
  const grade = Number(word.grade || 1);
  const unitOffset = Number(word.unit || 1) === 2 ? 35 : 0;
  return grade * 120 + unitOffset;
}

function getWordAngle(word, index) {
  if (word && word.isAlphabet) {
    return (index / 26) * Math.PI * 2 - Math.PI / 2;
  }
  const gradeOffset = (Number(word.unit || 1) - 1) * 0.48;
  return ((index * 0.28) + gradeOffset) % (Math.PI * 2);
}

function getHitRadius(word) {
  return word && word.isAlphabet ? 18 : 14;
}

function getCollisionSafePosition(word, angle, orbitRadius) {
  const minGap = word && word.isAlphabet ? 28 : 22;
  let safeAngle = angle;
  let safeRadius = orbitRadius;
  let attempts = 0;
  const siblings = word && word.isAlphabet ? alphabetStars : stars;

  while (attempts < 20) {
    const x = Math.cos(safeAngle) * safeRadius;
    const y = Math.sin(safeAngle) * safeRadius;
    const hasCollision = siblings.some(star => {
      const dx = star.x - x;
      const dy = star.y - y;
      return Math.sqrt(dx * dx + dy * dy) < minGap;
    });

    if (!hasCollision) {
      return { x, y, angle: safeAngle, orbitRadius: safeRadius };
    }

    safeAngle += word && word.isAlphabet ? 0.3 : 0.22;
    safeRadius += word && word.isAlphabet ? 1 : 5;
    attempts += 1;
  }

  return {
    x: Math.cos(safeAngle) * safeRadius,
    y: Math.sin(safeAngle) * safeRadius,
    angle: safeAngle,
    orbitRadius: safeRadius
  };
}

function setSelectedStar(star) {
  stars.forEach(item => { item.selected = false; item.focusLevel = 0; });
  alphabetStars.forEach(item => { item.selected = false; item.focusLevel = 0; });
  if (!star) return;
  star.selected = true;
  if (star.isAlphabet) {
    selectedAlphabetLetter = star.english;
    alphabetStars.forEach((item, index) => {
      const selectedIndex = alphabetStars.findIndex(letter => letter.english === selectedAlphabetLetter);
      const distance = Math.min(Math.abs(index - selectedIndex), alphabetStars.length - Math.abs(index - selectedIndex));
      if (distance === 0) {
        item.focusLevel = 1;
      } else if (distance === 1) {
        item.focusLevel = 0.55;
      } else if (distance === 2) {
        item.focusLevel = 0.25;
      } else {
        item.focusLevel = 0;
      }
    });
  } else {
    selectedAlphabetLetter = null;
  }
}

function createRingParticles() {
  const particles = [];
  const count = 40;
  for (let i = 0; i < count; i++) {
    particles.push({
      angle: (i / count) * Math.PI * 2,
      radiusOffset: (i % 3) * 4 - 4,
      size: 1 + (i % 4) * 0.6,
      alpha: 0.25 + (i % 5) * 0.08,
      speed: 0.18 + (i % 6) * 0.03
    });
  }
  return particles;
}

function createRingWaves() {
  return [
    { offset: 0, speed: 0.22, alpha: 0.16, width: 2 },
    { offset: Math.PI / 3, speed: 0.18, alpha: 0.1, width: 1.5 }
  ];
}

function createRingTrails() {
  const trails = [];
  const count = 26;
  for (let i = 0; i < count; i++) {
    trails.push({
      angle: (i / count) * Math.PI * 2,
      length: 12 + (i % 4) * 3,
      alpha: 0.16 + (i % 5) * 0.03,
      size: 1 + (i % 3) * 0.4
    });
  }
  return trails;
}

function createRingWaves() {
  return [
    { phase: 0, speed: 0.18, width: 6, alpha: 0.16 },
    { phase: Math.PI * 0.45, speed: 0.12, width: 8, alpha: 0.12 }
  ];
}

function handleKeyboardNavigation(e) {
  if (e.key === 'Escape') {
    hideWordInfo();
  }
}

// 获取指定位置的星星
function getStarAtPosition(pos) {
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const allStars = [...alphabetStars, ...stars];
  let nearestStar = null;
  let nearestDistance = Infinity;
  
  for (const star of allStars) {
    const screenX = centerX + (star.x - camera.x) * camera.zoom;
    const screenY = centerY + (star.y - camera.y) * camera.zoom;
    const distance = Math.sqrt((pos.x - screenX) ** 2 + (pos.y - screenY) ** 2);
    const hitRadius = (star.hitRadius || 12) * Math.max(1.5, camera.zoom * 1.2);
    
    if (distance < hitRadius && distance < nearestDistance) {
      nearestStar = star;
      nearestDistance = distance;
    }
  }
  
  return nearestStar;
}

// 显示单词信息
function showWordInfo(star, sticky = false) {
  const wordInfo = document.getElementById('word-info');
  document.getElementById('word-english').textContent = star.english;
  document.getElementById('word-chinese').textContent = star.chinese;
  
  let statusText = '';
  switch (star.status) {
    case STAR_STATUS.UNLEARNED:
      statusText = '未学习';
      break;
    case STAR_STATUS.LEARNING:
      statusText = '学习中';
      break;
    case STAR_STATUS.MASTERED:
      statusText = '已掌握';
      break;
    case STAR_STATUS.PROFICIENT:
      statusText = '熟练';
      break;
    case STAR_STATUS.FORGOTTEN:
      statusText = '需复习';
      break;
  }
  
  document.getElementById('word-status').textContent = `状态: ${statusText}`;
  wordInfo.classList.remove('hidden');
  wordInfo.classList.add('visible');
  wordInfo.dataset.sticky = sticky ? 'true' : 'false';
}

// 隐藏单词信息
function hideWordInfo(force = false) {
  const wordInfo = document.getElementById('word-info');
  if (!force && wordInfo.dataset.sticky === 'true') return;
  wordInfo.dataset.sticky = 'false';
  wordInfo.classList.remove('visible');
  wordInfo.classList.add('hidden');
}

// 显示学习模态框
function showStudyModal(star) {
  const modal = document.getElementById('study-modal');
  document.getElementById('word-display').textContent = star.english;
  setSelectedStar(star);
  hideWordInfo(true);
  
  // 生成选项
  const options = document.getElementById('options');
  options.innerHTML = '';
  const candidates = getDistractorOptions(star, stars);
  const optionTexts = shuffleArray([star.chinese, ...candidates]);
  optionTexts.forEach(optionText => {
    const option = document.createElement('div');
    option.className = 'option';
    option.textContent = optionText;
    option.dataset.correct = String(optionText === star.chinese);
    option.addEventListener('click', function() {
      checkAnswer(this, star);
    });
    options.appendChild(option);
  });
  
  // 打乱选项顺序
  shuffleChildren(options);
  
  // 更新进度条
  updateProgressBar(star);
  
  // 发音按钮事件
  document.getElementById('pronounce-btn').onclick = async function() {
    await pronounceWord(star.english);
  };
  
  document.getElementById('feedback').textContent = '';
  modal.classList.remove('hidden');
}

// 发音功能
const audioCache = new Map();

function normalizeWordForAudio(word) {
  return String(word || '')
    .trim()
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function getWordAudioCandidates(word) {
  const normalized = normalizeWordForAudio(word);
  if (!normalized) return [];

  return [
    `assets/audio/${normalized}.mp3`,
    `assets/audio/${normalized}.wav`,
    `assets/audio/${normalized}.ogg`,
    `audio/${normalized}.mp3`,
    `audio/${normalized}.wav`,
    `audio/${normalized}.ogg`
  ];
}

function getBestVoice() {
  const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
  if (!voices.length) return null;

  const preferredMatches = [
    /en[-_]?US/i,
    /en[-_]?GB/i,
    /english/i
  ];

  for (const pattern of preferredMatches) {
    const voice = voices.find(v => pattern.test(v.lang) || pattern.test(v.name));
    if (voice) return voice;
  }

  return voices.find(v => /^en/i.test(v.lang)) || voices[0] || null;
}

function loadVoices(timeout = 1500) {
  return new Promise(resolve => {
    if (typeof speechSynthesis === 'undefined') {
      resolve([]);
      return;
    }

    const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
    if (voices.length) {
      resolve(voices);
      return;
    }

    let settled = false;
    const finish = result => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    const handler = () => finish(speechSynthesis.getVoices ? speechSynthesis.getVoices() : []);
    if ('onvoiceschanged' in speechSynthesis) {
      speechSynthesis.onvoiceschanged = handler;
    }

    setTimeout(() => finish(speechSynthesis.getVoices ? speechSynthesis.getVoices() : []), timeout);
  });
}

function tryPlayAudioElement(src) {
  return new Promise(resolve => {
    const audio = new Audio(src);
    audio.preload = 'auto';
    audioCache.set(src, audio);

    audio.onended = () => resolve(true);
    audio.onerror = () => resolve(false);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => resolve(true)).catch(() => resolve(false));
    }
  });
}

async function playLocalAudio(word) {
  const candidates = getWordAudioCandidates(word);
  for (const src of candidates) {
    const played = await tryPlayAudioElement(src);
    if (played) return true;
  }
  return false;
}

async function pronounceWithSpeechSynthesis(word) {
  if (typeof window === 'undefined' || typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
    return false;
  }

  speechSynthesis.cancel();
  await loadVoices();

  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  const voice = getBestVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || utterance.lang;
  }

  return await new Promise(resolve => {
    utterance.onend = () => resolve(true);
    utterance.onerror = event => {
      console.error('Speech synthesis error:', event.error || event);
      resolve(false);
    };
    try {
      speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('Speech synthesis speak failed:', error);
      resolve(false);
    }
  });
}

async function pronounceWord(word) {
  try {
    const localPlayed = await playLocalAudio(word);
    if (localPlayed) return;

    const spoken = await pronounceWithSpeechSynthesis(word);
    if (spoken) return;

    alert('当前没有可用的本地音频，也无法调用系统语音。请补充音频资源或检查系统语音支持。');
  } catch (error) {
    console.error('Error pronouncing word:', error);
    alert('发音失败，请检查音频资源或系统语音引擎是否可用。');
  }
}

// 更新进度条
function updateProgressBar(star) {
  const totalWords = stars.filter(s => s.grade === currentGrade).length || stars.length;
  const learnedWords = stars.filter(s => s.grade === currentGrade && s.status > STAR_STATUS.UNLEARNED).length;
  const progress = totalWords === 0 ? 0 : (learnedWords / totalWords) * 100;

  document.getElementById('progress-fill').style.width = `${progress}%`;
}

// 检查答案
function checkAnswer(option, star) {
  const isCorrect = option.dataset.correct === 'true';
  const feedback = document.getElementById('feedback');
  const { updateProgress } = require('./db');

  if (isCorrect) {
    feedback.textContent = '正确！🌟';
    option.classList.add('correct');
    playSound('correct');
    correctAnswerAnimation();

    let newStatus = star.status;
    if (star.status === STAR_STATUS.UNLEARNED) {
      newStatus = STAR_STATUS.LEARNING;
    } else if (star.status === STAR_STATUS.LEARNING) {
      newStatus = STAR_STATUS.MASTERED;
    } else if (star.status === STAR_STATUS.MASTERED) {
      newStatus = STAR_STATUS.PROFICIENT;
    }

    star.status = newStatus;
    star.lightUpAnimation = true;
    updateProgress(star.id, newStatus);
    refreshWordProgress(star.id, newStatus);
  } else {
    feedback.textContent = '再试一次吧🌟';
    option.classList.add('incorrect');
    playSound('error');

    const options = document.getElementById('options').children;
    for (const opt of options) {
      if (opt.dataset.correct === 'true') {
        opt.classList.add('correct');
        break;
      }
    }

    updateProgress(star.id, STAR_STATUS.FORGOTTEN);
    refreshWordProgress(star.id, STAR_STATUS.FORGOTTEN);
    star.status = STAR_STATUS.FORGOTTEN;
  }
}

// 打乱子元素顺序
function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function shuffleChildren(parent) {
  const children = Array.from(parent.children);
  shuffleArray(children).forEach(child => parent.appendChild(child));
}

function getDistractorOptions(star, pool) {
  return shuffleArray(
    pool
      .filter(item => item.id !== star.id)
      .map(item => item.chinese)
      .filter((value, index, array) => array.indexOf(value) === index)
  ).slice(0, 3);
}

// 动画循环
function animate() {
  // 清空画布
  ctx.fillStyle = '#0a0a23';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const time = Date.now() / 1000;
  ringRotation += 0.0012;
  
  // 绘制轨道
  for (let grade = 1; grade <= 6; grade++) {
    const orbitRadius = grade * 120;
    const screenRadius = orbitRadius * camera.zoom;
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, screenRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = grade === currentGrade ? 2 : 1;
    ctx.stroke();
  }
  
  drawAlphabetRing(centerX, centerY, time);
  drawAlphabetConnections(centerX, centerY, time);
  drawRingWaves(centerX, centerY, time);
  drawRingParticles(centerX, centerY, time);
  
  // 绘制星星
  for (const star of stars) {
    drawStarItem(star, centerX, centerY, false, time);
  }
  
  requestAnimationFrame(animate);
}

function drawAlphabetRing(centerX, centerY, time) {
  if (!alphabetStars.length) return;
  const ringRadius = 88;
  const total = alphabetStars.length;
  alphabetStars.forEach((star, index) => {
    const baseAngle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const angle = baseAngle + ringRotation;
    const focusLevel = star.focusLevel || 0;
    const pulse = 1 + Math.sin(time * 1.4 + index * 0.35) * 0.025;
    const baseScale = 1 - focusLevel * 0.08;
    const radiusScale = (1 - focusLevel * 0.12) * pulse;
    const x = Math.cos(angle) * ringRadius * radiusScale;
    const y = Math.sin(angle) * ringRadius * radiusScale;
    star.x = x;
    star.y = y;
    star.angle = angle;
    star.hitRadius = 26;
    drawStarItem(star, centerX, centerY, true, time);
  });
}

function drawRingParticles(centerX, centerY, time) {
  if (!ringParticles.length) return;
  const ringRadius = 88;
  for (const particle of ringParticles) {
    const angle = particle.angle + ringRotation * particle.speed;
    const pulse = 1 + Math.sin(time * 1.8 + particle.angle * 8) * 0.03;
    const radius = (ringRadius + particle.radiusOffset) * pulse;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    const alpha = particle.alpha + Math.sin(time * 2.5 + particle.angle * 6) * 0.06;

    ctx.save();
    ctx.fillStyle = `rgba(255, 223, 128, ${Math.max(0.05, alpha)})`;
    ctx.shadowColor = 'rgba(255, 210, 100, 0.9)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(x, y, particle.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawAlphabetConnections(centerX, centerY, time) {
  if (!alphabetStars.length) return;
  const selectedIndex = alphabetStars.findIndex(star => star.english === selectedAlphabetLetter);
  if (selectedIndex < 0) return;

  const current = alphabetStars[selectedIndex];
  const left = alphabetStars[(selectedIndex - 1 + alphabetStars.length) % alphabetStars.length];
  const right = alphabetStars[(selectedIndex + 1) % alphabetStars.length];
  const connections = [left, right].filter(Boolean);

  for (const target of connections) {
    const strength = target === current ? 0.75 : 0.28;
    const pulse = 0.06 + Math.sin(time * 2 + selectedIndex) * 0.02;
    const x1 = centerX + current.x * camera.zoom;
    const y1 = centerY + current.y * camera.zoom;
    const x2 = centerX + target.x * camera.zoom;
    const y2 = centerY + target.y * camera.zoom;

    ctx.save();
    ctx.strokeStyle = `rgba(255, 236, 170, ${strength})`;
    ctx.lineWidth = 1.2;
    ctx.shadowColor = 'rgba(255, 230, 150, 0.85)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(centerX, centerY, x2, y2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawRingWaves(centerX, centerY, time) {
  if (!ringWaves.length) return;
  const ringRadius = 88;
  for (const wave of ringWaves) {
    const waveProgress = (time * wave.speed + wave.offset) % 1;
    const radius = ringRadius + waveProgress * 24;
    const alpha = Math.max(0, wave.alpha * (1 - waveProgress));

    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 230, 150, ${alpha})`;
    ctx.lineWidth = wave.width;
    ctx.shadowColor = 'rgba(255, 220, 120, 0.85)';
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.restore();
  }
}

function drawRingTrails(centerX, centerY, time) {
  if (!ringTrails.length) return;
  const ringRadius = 88;
  for (const trail of ringTrails) {
    const angle = trail.angle + ringRotation * 0.55;
    const headX = centerX + Math.cos(angle) * ringRadius;
    const headY = centerY + Math.sin(angle) * ringRadius;
    const tailAngle = angle - 0.11;
    const tailX = centerX + Math.cos(tailAngle) * (ringRadius - trail.length);
    const tailY = centerY + Math.sin(tailAngle) * (ringRadius - trail.length);
    const alpha = trail.alpha + Math.sin(time * 2 + trail.angle * 10) * 0.04;

    ctx.save();
    ctx.strokeStyle = `rgba(255, 240, 180, ${Math.max(0.04, alpha)})`;
    ctx.lineWidth = trail.size;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255, 220, 120, 0.9)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(headX, headY);
    ctx.stroke();
    ctx.restore();
  }
}

function drawRingWaves(centerX, centerY, time) {
  if (!ringWaves.length) return;
  const ringRadius = 88;
  for (const wave of ringWaves) {
    const progress = (time * wave.speed + wave.phase) % 1;
    const waveRadius = ringRadius + progress * 24;
    const alpha = wave.alpha * (1 - progress);

    ctx.save();
    ctx.strokeStyle = `rgba(255, 240, 170, ${alpha})`;
    ctx.lineWidth = wave.width * (1 - progress * 0.5);
    ctx.shadowColor = 'rgba(255, 220, 120, 0.8)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawStarItem(star, centerX, centerY, isAlphabet, time) {
    const screenX = centerX + (star.x - camera.x) * camera.zoom;
    const screenY = centerY + (star.y - camera.y) * camera.zoom;
    const isSelected = Boolean(star.selected || (isAlphabet && selectedAlphabetLetter === star.english));
    const focusLevel = star.focusLevel || 0;
    const pulseScale = isAlphabet ? 1 + Math.sin(time * 2 + star.id.length) * 0.03 : 1;
    const focusScale = isAlphabet && isSelected ? 1.35 : isAlphabet ? 1 : 1;
    const neighborScale = isAlphabet ? 1 - focusLevel * 0.08 : 1;
    
    let fillStyle, radius, glowStyle;
    if (isAlphabet) {
      fillStyle = isSelected ? 'rgba(255, 245, 120, 1)' : 'rgba(255, 170, 50, 0.95)';
      radius = 18 * pulseScale * focusScale * neighborScale;
      glowStyle = isSelected ? 'rgba(255, 245, 120, 0.35)' : 'rgba(255, 170, 50, 0.2)';
    } else {
      switch (star.status) {
        case STAR_STATUS.UNLEARNED:
          fillStyle = 'rgba(100, 100, 100, 0.5)';
          radius = 5;
          break;
        case STAR_STATUS.LEARNING:
          const learningIntensity = 0.6 + Math.sin(time * 2) * 0.2;
          fillStyle = `rgba(255, 255, 100, ${learningIntensity})`;
          radius = 5;
          break;
        case STAR_STATUS.MASTERED:
          const masteredIntensity = 0.8 + Math.sin(time * 3) * 0.2;
          fillStyle = `rgba(255, 255, 255, ${masteredIntensity})`;
          radius = 6;
          break;
        case STAR_STATUS.PROFICIENT:
          const proficientIntensity = 0.9 + Math.sin(time * 1.5) * 0.1;
          fillStyle = `rgba(100, 255, 255, ${proficientIntensity})`;
          radius = 7;
          break;
        case STAR_STATUS.FORGOTTEN:
          const forgottenIntensity = 0.5 + Math.sin(time * 4) * 0.3;
          fillStyle = `rgba(255, 100, 100, ${forgottenIntensity})`;
          radius = 5;
          break;
      }
      glowStyle = fillStyle;
    }

    drawStarLightUpAnimation(star, screenX, screenY, radius);

    if (isSelected) {
      ctx.save();
      ctx.shadowColor = isAlphabet ? 'rgba(255, 245, 120, 0.95)' : 'rgba(100, 255, 255, 0.95)';
      ctx.shadowBlur = isAlphabet ? 24 : 18;
      ctx.fillStyle = glowStyle;
      ctx.beginPath();
      ctx.arc(screenX, screenY, radius + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
    ctx.fill();

    if (isAlphabet) {
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = isSelected ? 'rgba(255, 245, 120, 1)' : 'rgba(255, 210, 120, 0.8)';
      ctx.shadowBlur = isSelected ? 18 : 8;
      ctx.font = `bold ${isSelected ? 18 : 14}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(star.english).toUpperCase(), screenX, screenY);
      ctx.shadowBlur = 0;
      return;
    }
    
    // 绘制星星光芒
    if (star.status >= STAR_STATUS.MASTERED) {
      ctx.strokeStyle = fillStyle;
      ctx.lineWidth = 1;
      const glowLength = 10 + Math.sin(time * 2) * 2;
      for (let i = 0; i < 8; i++) {
        const angle = (i * 45) * Math.PI / 180;
        const startX = screenX + Math.cos(angle) * radius;
        const startY = screenY + Math.sin(angle) * radius;
        const endX = screenX + Math.cos(angle) * (radius + glowLength);
        const endY = screenY + Math.sin(angle) * (radius + glowLength);
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
    }
}


// 复习系统相关变量
let reviewWords = [];
let currentReviewIndex = 0;

// 开始复习
function startReview() {
  // 选择需要复习的单词（严格依据本地进度）
  try {
    const { getReviewWords } = require('./db');
    const reviewWordData = getReviewWords(currentGrade);
    reviewWords = stars.filter(star => reviewWordData.some(word => word.id === star.id));
  } catch (error) {
    console.error('Error getting review words:', error);
    reviewWords = stars.filter(star => star.status === STAR_STATUS.FORGOTTEN || star.status === STAR_STATUS.MASTERED);
  }
  
  if (reviewWords.length === 0) {
    alert('当前年级没有需要复习的单词！');
    return;
  }
  
  currentReviewIndex = 0;
  currentReviewMode = true;
  
  // 显示第一个复习单词
  showReviewModal(reviewWords[currentReviewIndex]);
}

// 显示复习模态框
function showReviewModal(star) {
  const modal = document.getElementById('review-modal');
  document.getElementById('review-word-display').textContent = star.english;
  
  // 生成选项
  const options = document.getElementById('review-options');
  options.innerHTML = '';
  const candidates = getDistractorOptions(star, reviewWords.length > 8 ? reviewWords : stars);
  const optionTexts = shuffleArray([star.chinese, ...candidates]);
  optionTexts.forEach(optionText => {
    const option = document.createElement('div');
    option.className = 'option';
    option.textContent = optionText;
    option.dataset.correct = String(optionText === star.chinese);
    option.addEventListener('click', function() {
      checkReviewAnswer(this, star);
    });
    options.appendChild(option);
  });
  
  // 打乱选项顺序
  shuffleChildren(options);
  
  // 更新复习进度条
  updateReviewProgressBar();
  
  // 发音按钮事件
  document.getElementById('review-pronounce-btn').onclick = async function() {
    await pronounceWord(star.english);
  };
  
  document.getElementById('review-feedback').textContent = '';
  modal.classList.remove('hidden');
}

// 检查复习答案
function checkReviewAnswer(option, star) {
  const isCorrect = option.dataset.correct === 'true';
  
  // 显示反馈
  const feedback = document.getElementById('review-feedback');
  if (isCorrect) {
    feedback.textContent = '正确！🌟';
    option.classList.add('correct');
    
    // 更新星星状态
    if (star.status === STAR_STATUS.FORGOTTEN) {
      star.status = STAR_STATUS.LEARNING;
    } else if (star.status === STAR_STATUS.MASTERED) {
      star.status = STAR_STATUS.PROFICIENT;
    }
    
    // 保存进度到数据库
    const { updateProgress } = require('./db');
    updateProgress(star.id, {
      status: star.status,
      lastReviewed: Date.now()
    });
  } else {
    feedback.textContent = '再试一次吧🌟';
    option.classList.add('incorrect');
    
    // 找到正确选项并高亮
    const options = document.getElementById('review-options').children;
    for (const opt of options) {
      if (opt.dataset.correct === 'true') {
        opt.classList.add('correct');
        break;
      }
    }
    
    // 如果答错，将状态改为遗忘
    star.status = STAR_STATUS.FORGOTTEN;
    
    // 保存进度到数据库
    const { updateProgress } = require('./db');
    updateProgress(star.id, {
      status: star.status,
      lastReviewed: Date.now()
    });
  }
}

// 下一个复习单词
function nextReviewWord() {
  currentReviewIndex++;
  if (currentReviewIndex < reviewWords.length) {
    showReviewModal(reviewWords[currentReviewIndex]);
  } else {
    alert('复习完成！');
    document.getElementById('review-modal').classList.add('hidden');
  }
}

// 更新复习进度条
function updateReviewProgressBar() {
  const progress = reviewWords.length === 0 ? 0 : (currentReviewIndex / reviewWords.length) * 100;
  document.getElementById('review-progress-fill').style.width = `${progress}%`;
}

function refreshWordProgress(wordId, status) {
  const star = stars.find(item => item.id === wordId);
  if (star) {
    star.status = status;
  }
}

// 成就系统相关变量
const achievements = [
  { id: 1, name: '初学者', condition: '学习第一个单词', unlocked: false },
  { id: 2, name: '单词新手', condition: '学习10个单词', unlocked: false },
  { id: 3, name: '单词达人', condition: '学习50个单词', unlocked: false },
  { id: 4, name: '单词大师', condition: '学习100个单词', unlocked: false },
  { id: 5, name: '复习小能手', condition: '完成10次复习', unlocked: false },
  { id: 6, name: '复习达人', condition: '完成50次复习', unlocked: false },
  { id: 7, name: '一年级学霸', condition: '掌握所有一年级单词', unlocked: false },
  { id: 8, name: '全年级学霸', condition: '掌握所有单词', unlocked: false }
];

// 显示统计模态框
function showStatsModal() {
  const modal = document.getElementById('stats-modal');
  
  // 计算总体进度
  calculateOverallProgress();
  
  // 计算年级进度
  calculateGradeProgress();
  
  // 检查成就
  checkAchievements();
  
  // 显示成就
  displayAchievements();
  
  modal.classList.remove('hidden');
}

// 计算总体进度
function calculateOverallProgress() {
  const totalWords = stars.length;
  const learnedWords = stars.filter(s => s.status > STAR_STATUS.UNLEARNED).length;
  const masteredWords = stars.filter(s => s.status === STAR_STATUS.MASTERED).length;
  const proficientWords = stars.filter(s => s.status === STAR_STATUS.PROFICIENT).length;
  const forgottenWords = stars.filter(s => s.status === STAR_STATUS.FORGOTTEN).length;
  
  const overallProgress = totalWords === 0 ? 0 : (proficientWords / totalWords) * 100;
  
  // 更新统计数据
  document.getElementById('total-words').textContent = totalWords;
  document.getElementById('learned-words').textContent = learnedWords;
  document.getElementById('mastered-words').textContent = masteredWords;
  document.getElementById('proficient-words').textContent = proficientWords;
  document.getElementById('forgotten-words').textContent = forgottenWords;
  document.getElementById('overall-progress-fill').style.width = `${overallProgress}%`;
  document.getElementById('overall-progress-percent').textContent = `${Math.round(overallProgress)}%`;
}

// 计算年级进度
function calculateGradeProgress() {
  const gradeProgressContainer = document.getElementById('grade-progress');
  gradeProgressContainer.innerHTML = '';
  
  for (let grade = 1; grade <= 6; grade++) {
    const gradeWords = stars.filter(s => s.grade === grade);
    const totalGradeWords = gradeWords.length;
    const proficientGradeWords = gradeWords.filter(s => s.status === STAR_STATUS.PROFICIENT).length;
    const gradeProgress = totalGradeWords === 0 ? 0 : (proficientGradeWords / totalGradeWords) * 100;
    
    const gradeProgressItem = document.createElement('div');
    gradeProgressItem.className = 'grade-progress-item';
    gradeProgressItem.innerHTML = `
      <div class="grade-progress-label">
        ${grade}年级：${proficientGradeWords}/${totalGradeWords}
      </div>
      <div class="grade-progress-bar">
        <div class="grade-progress-fill" style="width: ${gradeProgress}%"></div>
      </div>
    `;
    
    gradeProgressContainer.appendChild(gradeProgressItem);
  }
}

// 检查成就
function checkAchievements() {
  const learnedWords = stars.filter(s => s.status > STAR_STATUS.UNLEARNED).length;
  const proficientWords = stars.filter(s => s.status === STAR_STATUS.PROFICIENT).length;
  const reviewCount = stars.filter(s => s.status === STAR_STATUS.FORGOTTEN).length;

  achievements[0].unlocked = learnedWords >= 1;
  achievements[1].unlocked = learnedWords >= 10;
  achievements[2].unlocked = learnedWords >= 50;
  achievements[3].unlocked = learnedWords >= 100;
  achievements[4].unlocked = reviewCount >= 10;
  achievements[5].unlocked = reviewCount >= 50;

  const grade1Words = stars.filter(s => s.grade === 1);
  const grade1Proficient = grade1Words.filter(s => s.status === STAR_STATUS.PROFICIENT).length;
  achievements[6].unlocked = grade1Words.length > 0 && grade1Proficient === grade1Words.length;
  achievements[7].unlocked = stars.length > 0 && proficientWords === stars.length;
}

// 显示成就
function displayAchievements() {
  const achievementsContainer = document.getElementById('achievements');
  achievementsContainer.innerHTML = '';
  
  achievements.forEach(achievement => {
    const achievementItem = document.createElement('div');
    achievementItem.className = `achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`;
    achievementItem.innerHTML = `
      <div class="achievement-name">${achievement.name}</div>
      <div class="achievement-condition">${achievement.condition}</div>
      <div class="achievement-status">${achievement.unlocked ? '已解锁' : '未解锁'}</div>
    `;
    
    achievementsContainer.appendChild(achievementItem);
  });
}

// 音效播放函数
function playSound(type) {
  try {
    // 这里使用Web Audio API播放音效
    // 实际项目中应该使用真实的音效文件
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'correct') {
      // 正确音效：上升音调
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.3);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } else if (type === 'error') {
      // 错误音效：下降音调
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(440, audioContext.currentTime + 0.3);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } else if (type === 'lightup') {
      // 星星点亮音效
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1320, audioContext.currentTime + 0.5);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    }
  } catch (error) {
    console.error('Error playing sound:', error);
    // 忽略音效错误，不影响应用程序运行
  }
}

// 正确答案动画效果
function correctAnswerAnimation() {
  const modal = document.getElementById('study-modal');
  modal.style.animation = 'none';
  setTimeout(() => {
    modal.style.animation = 'pulse 0.5s ease-in-out';
  }, 10);
}

// 星星点亮动画
function drawStarLightUpAnimation(star, screenX, screenY, radius) {
  if (star.lightUpAnimation) {
    const time = Date.now() / 1000;
    const animationProgress = (time % 1) * 2;
    
    if (animationProgress < 1) {
      // 向外扩散的光芒
      const glowRadius = radius + animationProgress * 20;
      const alpha = 1 - animationProgress;
      
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(screenX, screenY, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 动画结束
      star.lightUpAnimation = false;
    }
  }
}

function updateStudyMode(wordList, mode) {
  currentStudyWords = wordList;
  currentStudyIndex = 0;
  currentStudyMode = mode;
  if (currentStudyWords.length > 0) {
    showStudyModal(currentStudyWords[0]);
  }
}

function advanceStudyWord() {
  currentStudyIndex += 1;
  if (currentStudyIndex < currentStudyWords.length) {
    showStudyModal(currentStudyWords[currentStudyIndex]);
  } else {
    document.getElementById('study-modal').classList.add('hidden');
  }
}

function getCurrentGradeWords() {
  return stars.filter(star => star.grade === currentGrade);
}

function syncFromStorage() {
  try {
    const { getWords, getProgress } = require('./db');
    const words = getWords(currentGrade);
    const progress = getProgress();
    stars = words.map((word, index) => ({
      id: word.id,
      grade: word.grade,
      unit: word.unit,
      english: word.english,
      chinese: word.chinese,
      status: progress[word.id] ? Number(progress[word.id].status) : STAR_STATUS.UNLEARNED,
      x: stars[index] ? stars[index].x : 0,
      y: stars[index] ? stars[index].y : 0,
      orbitRadius: stars[index] ? stars[index].orbitRadius : word.grade * 120,
      angle: stars[index] ? stars[index].angle : 0
    }));
  } catch (error) {
    console.error('Failed to sync from storage:', error);
  }
}

// 初始化应用
init();