/**
 * 20 Standard Amino Acids Interactive Biochemistry Learning Platform
 * Application Core Logic
 */

// State Management
const state = {
  theme: localStorage.getItem('aa_theme') || 'light',
  audioEnabled: localStorage.getItem('aa_audio') !== 'false',
  highlightRGroup: true,
  currentTab: 'gallery', // 'gallery', 'flashcards', 'quiz', 'compare', 'cheatsheet'
  searchQuery: '',
  selectedCategory: 'all',
  selectedTag: 'all',
  
  // Modal State
  activeAminoId: null,
  activeViewerType: '2d', // '2d' or '3d'
  
  // 3D Viewer State
  rotX: 0.2,
  rotY: 0.3,
  rotZ: 0,
  scale3d: 28,
  isDragging: false,
  lastMouseX: 0,
  lastMouseY: 0,
  autoRotate: true,
  animFrameId: null,
  
  // Flashcards State
  flashcardMode: 'struct_to_name', // 'struct_to_name', 'code_to_all', 'traits_to_name'
  flashcardList: [],
  flashcardIndex: 0,
  isFlipped: false,
  masteredIds: new Set(),
  
  // Quiz State
  quizQuestions: [],
  currentQuizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  
  // Compare State
  compareId1: 'asp',
  compareId2: 'glu',
  compareId3: 'asn'
};

// Sound Effects via Web Audio API (No external assets required!)
const sound = {
  ctx: null,
  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },
  playTone(freq, type = 'sine', duration = 0.1, gainVal = 0.08) {
    if (!state.audioEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy catch
    }
  },
  click() { this.playTone(600, 'sine', 0.05, 0.04); },
  flip() { this.playTone(320, 'triangle', 0.08, 0.05); },
  correct() {
    this.playTone(523.25, 'sine', 0.1, 0.08); // C5
    setTimeout(() => this.playTone(659.25, 'sine', 0.15, 0.08), 80); // E5
    setTimeout(() => this.playTone(783.99, 'sine', 0.25, 0.08), 160); // G5
  },
  wrong() {
    this.playTone(300, 'sawtooth', 0.15, 0.06);
    setTimeout(() => this.playTone(220, 'sawtooth', 0.25, 0.06), 120);
  }
};

// DOM Elements
const elements = {
  themeBtn: document.getElementById('themeToggleBtn'),
  audioBtn: document.getElementById('audioToggleBtn'),
  highlightToggle: document.getElementById('highlightRGroupToggle'),
  searchInput: document.getElementById('searchInput'),
  aminoGrid: document.getElementById('aminoGrid'),
  resultCount: document.getElementById('resultCount'),
  
  // Tabs & Views
  navTabs: document.querySelectorAll('.nav-tab-btn'),
  viewSections: {
    gallery: document.getElementById('gallerySection'),
    guide: document.getElementById('guideSection'),
    flashcards: document.getElementById('flashcardsSection'),
    quiz: document.getElementById('quizSection'),
    compare: document.getElementById('compareSection'),
    cheatsheet: document.getElementById('cheatsheetSection')
  },
  
  // Filter Bars
  categoryFilters: document.getElementById('categoryFilters'),
  quickTags: document.getElementById('quickTags'),
  
  // Modal Elements
  detailModal: document.getElementById('detailModal'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  prevAminoBtn: document.getElementById('prevAminoBtn'),
  nextAminoBtn: document.getElementById('nextAminoBtn'),
  modalTitle: document.getElementById('modalTitle'),
  modalSubtitle: document.getElementById('modalSubtitle'),
  modalBadge1: document.getElementById('modalBadge1'),
  modalBadge3: document.getElementById('modalBadge3'),
  modalCategoryPill: document.getElementById('modalCategoryPill'),
  modalEssentialTag: document.getElementById('modalEssentialTag'),
  modal2dBox: document.getElementById('modal2dBox'),
  modal3dBox: document.getElementById('modal3dBox'),
  mol3dCanvas: document.getElementById('mol3dCanvas'),
  viewerTab2d: document.getElementById('viewerTab2d'),
  viewerTab3d: document.getElementById('viewerTab3d'),
  toggleAutoRotateBtn: document.getElementById('toggleAutoRotateBtn'),
  resetView3dBtn: document.getElementById('resetView3dBtn'),
  
  // Modal Data Fields
  modalMw: document.getElementById('modalMw'),
  modalFormula: document.getElementById('modalFormula'),
  modalSideFormula: document.getElementById('modalSideFormula'),
  modalSideGroup: document.getElementById('modalSideGroup'),
  modalChiral: document.getElementById('modalChiral'),
  modalAbsorption: document.getElementById('modalAbsorption'),
  modalPI: document.getElementById('modalPI'),
  modalPK1: document.getElementById('modalPK1'),
  modalPK2: document.getElementById('modalPK2'),
  modalPKR: document.getElementById('modalPKR'),
  modalNetCharge: document.getElementById('modalNetCharge'),
  modalExamNotesList: document.getElementById('modalExamNotesList'),
  modalMnemonicCode: document.getElementById('modalMnemonicCode'),
  modalMnemonicFormula: document.getElementById('modalMnemonicFormula'),
  modalFunctions: document.getElementById('modalFunctions'),
  
  // Flashcards Elements
  flashcardInner: document.getElementById('flashcardInner'),
  flashcardFront: document.getElementById('flashcardFront'),
  flashcardBack: document.getElementById('flashcardBack'),
  flashcardModeSelect: document.getElementById('flashcardModeSelect'),
  shuffleCardsBtn: document.getElementById('shuffleCardsBtn'),
  btnCardAgain: document.getElementById('btnCardAgain'),
  btnCardMaster: document.getElementById('btnCardMaster'),
  flashProgressText: document.getElementById('flashProgressText'),
  flashProgressBar: document.getElementById('flashProgressBar'),
  
  // Quiz Elements
  quizQuestionBox: document.getElementById('quizQuestionBox'),
  quizOptionsGrid: document.getElementById('quizOptionsGrid'),
  quizFeedbackBox: document.getElementById('quizFeedbackBox'),
  quizNextBtn: document.getElementById('quizNextBtn'),
  quizRestartBtn: document.getElementById('quizRestartBtn'),
  quizScoreSpan: document.getElementById('quizScoreSpan'),
  quizProgressSpan: document.getElementById('quizProgressSpan'),
  
  // Compare Elements
  compareSelect1: document.getElementById('compareSelect1'),
  compareSelect2: document.getElementById('compareSelect2'),
  compareSelect3: document.getElementById('compareSelect3'),
  compareCard1: document.getElementById('compareCard1'),
  compareCard2: document.getElementById('compareCard2'),
  compareCard3: document.getElementById('compareCard3'),
  
  // Cheatsheet Elements
  cheatsheetTbody: document.getElementById('cheatsheetTbody'),
  printCheatsheetBtn: document.getElementById('printCheatsheetBtn')
};

// Initialize Application
function initApp() {
  // Apply saved theme
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  updateAudioIcon();
  
  // Setup Event Listeners
  setupEventListeners();
  
  // Render Views
  renderAminoGrid();
  renderCheatsheet();
  initCompareSelects();
  renderCompare();
  
  // Initialize Flashcards
  resetFlashcards();
}

// Event Listeners Setup
function setupEventListeners() {
  // Theme Toggle
  elements.themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('aa_theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
    sound.click();
    if (state.activeViewerType === '3d') render3dFrame();
  });
  
  // Audio Toggle
  elements.audioBtn.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    localStorage.setItem('aa_audio', state.audioEnabled);
    updateAudioIcon();
    if (state.audioEnabled) sound.click();
  });
  
  // Highlight Toggle
  elements.highlightToggle.addEventListener('change', (e) => {
    state.highlightRGroup = e.target.checked;
    renderAminoGrid();
    if (state.activeAminoId) updateModalStructure();
    sound.click();
  });
  
  // Search Input
  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderAminoGrid();
  });
  
  // Navigation Tabs
  elements.navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      switchTab(targetTab);
      sound.click();
    });
  });
  
  // Category Filters
  elements.categoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      elements.categoryFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedCategory = btn.getAttribute('data-category');
      renderAminoGrid();
      sound.click();
    });
  });
  
  // Quick Tags
  elements.quickTags.querySelectorAll('.tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) {
        btn.classList.remove('active');
        state.selectedTag = 'all';
      } else {
        elements.quickTags.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.selectedTag = btn.getAttribute('data-tag');
      }
      renderAminoGrid();
      sound.click();
    });
  });
  
  // Modal Interactions
  elements.modalCloseBtn.addEventListener('click', closeModal);
  elements.detailModal.addEventListener('click', (e) => {
    if (e.target === elements.detailModal) closeModal();
  });
  
  elements.prevAminoBtn.addEventListener('click', () => navigateModal(-1));
  elements.nextAminoBtn.addEventListener('click', () => navigateModal(1));
  
  // 2D / 3D Viewer Tabs in Modal
  elements.viewerTab2d.addEventListener('click', () => switchViewer('2d'));
  elements.viewerTab3d.addEventListener('click', () => switchViewer('3d'));
  
  // 3D Canvas Controls
  elements.toggleAutoRotateBtn.addEventListener('click', () => {
    state.autoRotate = !state.autoRotate;
    elements.toggleAutoRotateBtn.textContent = state.autoRotate ? '⏸️ 停止旋轉' : '▶️ 自動旋轉';
    sound.click();
  });
  
  elements.resetView3dBtn.addEventListener('click', () => {
    state.rotX = 0.2;
    state.rotY = 0.3;
    state.rotZ = 0;
    state.scale3d = 28;
    render3dFrame();
    sound.click();
  });
  
  setup3dCanvasEvents();
  
  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    if (elements.detailModal.classList.contains('active')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') navigateModal(-1);
      if (e.key === 'ArrowRight') navigateModal(1);
    }
  });
  
  // Flashcards Interactions
  elements.flashcardInner.addEventListener('click', flipCard);
  elements.flashcardModeSelect.addEventListener('change', (e) => {
    state.flashcardMode = e.target.value;
    resetFlashcards();
    sound.click();
  });
  elements.shuffleCardsBtn.addEventListener('click', () => {
    shuffleArray(state.flashcardList);
    state.flashcardIndex = 0;
    state.isFlipped = false;
    renderCurrentFlashcard();
    sound.click();
  });
  elements.btnCardAgain.addEventListener('click', () => handleCardAction(false));
  elements.btnCardMaster.addEventListener('click', () => handleCardAction(true));
  
  // Quiz Interactions
  elements.quizNextBtn.addEventListener('click', nextQuizQuestion);
  elements.quizRestartBtn.addEventListener('click', startQuiz);
  
  // Compare Selectors
  elements.compareSelect1.addEventListener('change', (e) => { state.compareId1 = e.target.value; renderCompare(); });
  elements.compareSelect2.addEventListener('change', (e) => { state.compareId2 = e.target.value; renderCompare(); });
  elements.compareSelect3.addEventListener('change', (e) => { state.compareId3 = e.target.value; renderCompare(); });
  
  // Print Cheatsheet
  elements.printCheatsheetBtn.addEventListener('click', () => window.print());

  // Guide Interactions
  document.querySelectorAll('.guide-aa-chip, .special-code-card').forEach(item => {
    item.addEventListener('click', () => {
      const id = item.getAttribute('data-id');
      if (id) {
        openModal(id);
        sound.click();
      }
    });
  });

  document.querySelectorAll('.trap-header').forEach(header => {
    header.addEventListener('click', () => {
      const trapItem = header.parentElement;
      trapItem.classList.toggle('open');
      sound.flip();
    });
  });

  const btnGoFlashcards = document.getElementById('guideGoFlashcardsBtn');
  if (btnGoFlashcards) {
    btnGoFlashcards.addEventListener('click', () => {
      switchTab('flashcards');
      sound.click();
    });
  }

  const btnGoQuiz = document.getElementById('guideGoQuizBtn');
  if (btnGoQuiz) {
    btnGoQuiz.addEventListener('click', () => {
      switchTab('quiz');
      sound.click();
    });
  }
}

function updateThemeIcon() {
  elements.themeBtn.textContent = state.theme === 'light' ? '🌙' : '☀️';
  elements.themeBtn.title = state.theme === 'light' ? '切換為深色模式' : '切換為淺色模式';
}

function updateAudioIcon() {
  elements.audioBtn.textContent = state.audioEnabled ? '🔔' : '🔕';
  elements.audioBtn.title = state.audioEnabled ? '音效已開啟 (點擊關閉)' : '音效已靜音 (點擊開啟)';
}

// Switch Main Tab
function switchTab(tabName) {
  state.currentTab = tabName;
  elements.navTabs.forEach(t => {
    if (t.getAttribute('data-tab') === tabName) {
      t.classList.add('active');
    } else {
      t.classList.remove('active');
    }
  });
  
  Object.keys(elements.viewSections).forEach(key => {
    if (key === tabName) {
      elements.viewSections[key].style.display = 'block';
    } else {
      elements.viewSections[key].style.display = 'none';
    }
  });
  
  if (tabName === 'quiz' && state.quizQuestions.length === 0) {
    startQuiz();
  }
}

// Negation-aware text search: avoids false positives like "不能形成雙硫鍵" when searching "雙硫鍵"
function hasPositiveMatch(text, query) {
  if (!text || !query) return false;
  const lower = text.toLowerCase();
  const negPrefixes = ['不能形成', '不形成', '無法形成', '不會形成', '沒有', '不能', '不會', '不可', '無法', '不含', '非', '無', '不'];
  const queryStartsNeg = negPrefixes.some(neg => query.startsWith(neg));
  let idx = lower.indexOf(query);
  while (idx !== -1) {
    if (queryStartsNeg) return true;
    const before = lower.slice(Math.max(0, idx - 6), idx);
    const isNegated = negPrefixes.some(neg => before.endsWith(neg));
    if (!isNegated) return true;
    idx = lower.indexOf(query, idx + query.length);
  }
  return false;
}

// Render Amino Acids Grid
function renderAminoGrid() {
  const query = state.searchQuery;
  const filtered = AMINO_ACIDS_DATA.filter(aa => {
    // Category filter
    if (state.selectedCategory !== 'all' && aa.categoryKey !== state.selectedCategory) {
      return false;
    }
    
    // Quick Tag filter
    if (state.selectedTag === 'essential' && !aa.essential) return false;
    if (state.selectedTag === 'bcaa' && !aa.tags.some(t => t.includes('BCAA'))) return false;
    if (state.selectedTag === 'sulfur' && !aa.tags.some(t => t.includes('含硫'))) return false;
    if (state.selectedTag === 'hydroxyl' && !aa.tags.some(t => t.includes('含羥基'))) return false;
    if (state.selectedTag === 'chiral2' && aa.chiralCenters !== 2) return false;
    
    // Search query
    if (query) {
      const matchNameZh = aa.nameZh.toLowerCase().includes(query);
      const matchNameEn = aa.nameEn.toLowerCase().includes(query);
      const matchCode3 = aa.code3.toLowerCase().includes(query);
      const matchCode1 = aa.code1.toLowerCase().includes(query);
      const matchFormula = aa.formula.toLowerCase().includes(query);
      const matchSide = aa.sideChainFormula.toLowerCase().includes(query);
      const matchTags = Array.isArray(aa.tags) && aa.tags.some(t => hasPositiveMatch(t, query));
      const matchFunctions = hasPositiveMatch(aa.functions || '', query);
      const matchNotes = aa.examNotes.some(note => hasPositiveMatch(note, query));
      const matchMnemonic = hasPositiveMatch(aa.mnemonicFormula || '', query);
      return matchNameZh || matchNameEn || matchCode3 || matchCode1 || matchFormula || matchSide || matchTags || matchFunctions || matchNotes || matchMnemonic;
    }
    
    return true;
  });
  
  elements.resultCount.textContent = `共顯示 ${filtered.length} 種胺基酸`;
  elements.aminoGrid.innerHTML = '';
  
  if (filtered.length === 0) {
    elements.aminoGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔍</div>
        <p style="font-size: 1.1rem; font-weight: 600;">查無符合條件的胺基酸</p>
        <p style="font-size: 0.85rem; margin-top: 0.3rem;">請嘗試不同關鍵字或切換分類篩選標籤</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(aa => {
    const card = document.createElement('div');
    card.className = 'amino-card fade-in';
    card.style.setProperty('--card-color', aa.categoryColor);
    
    const svgContent = state.highlightRGroup ? aa.svgHighlighted : aa.svgStandard;
    
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-group">
          <h3>${aa.nameZh} <span class="name-en">${aa.nameEn}</span></h3>
          <span class="category-pill" style="background: ${aa.categoryColor}22; color: ${aa.categoryColor};">
            ● ${aa.category}
          </span>
        </div>
        <div class="code-badges">
          <span class="code-3">${aa.code3}</span>
          <span class="code-1" style="background: ${aa.categoryColor};">${aa.code1}</span>
        </div>
      </div>
      
      <div class="structure-box" title="點擊檢視 3D 結構與詳細滴定生化筆記">
        ${svgContent}
      </div>
      
      <div class="side-chain-preview">
        <span>側鏈 (R):</span>
        <code>${aa.sideChainFormula}</code>
      </div>
      
      <div class="card-metrics">
        <div class="metric-item">
          <div class="metric-label">等電點 pI</div>
          <div class="metric-val">${aa.pI.toFixed(2)}</div>
        </div>
        <div class="metric-item">
          <div class="metric-label">分子量</div>
          <div class="metric-val">${aa.mw.toFixed(1)}</div>
        </div>
        <div class="metric-item">
          <div class="metric-label">pH 7.4 淨電荷</div>
          <div class="metric-val" style="color: ${aa.netCharge74 > 0 ? '#2563eb' : (aa.netCharge74 < 0 ? '#ef4444' : 'inherit')}">
            ${aa.netCharge74 > 0 ? '+' + aa.netCharge74 : aa.netCharge74}
          </div>
        </div>
      </div>
      
      <div class="card-footer">
        <span class="${aa.essential ? 'essential-tag' : ''}">
          ${aa.essential ? '⭐ 必需胺基酸' : '非必需'}
        </span>
        <span class="click-hint">
          詳細生化筆記 & 3D ➔
        </span>
      </div>
    `;
    
    card.addEventListener('click', () => {
      openModal(aa.id);
      sound.click();
    });
    
    elements.aminoGrid.appendChild(card);
  });
}

// Modal Functions
function openModal(id) {
  const aa = AMINO_ACIDS_DATA.find(item => item.id === id);
  if (!aa) return;
  state.activeAminoId = id;
  
  elements.modalTitle.textContent = `${aa.nameZh} (${aa.nameEn})`;
  elements.modalSubtitle.textContent = `分子式: ${aa.formula} · 側鏈基團: ${aa.sideChainGroup}`;
  elements.modalBadge1.textContent = aa.code1;
  elements.modalBadge1.style.background = aa.categoryColor;
  elements.modalBadge3.textContent = aa.code3;
  
  elements.modalCategoryPill.textContent = `● ${aa.category}`;
  elements.modalCategoryPill.style.background = `${aa.categoryColor}22`;
  elements.modalCategoryPill.style.color = aa.categoryColor;
  
  elements.modalEssentialTag.textContent = aa.essential ? '⭐ 必需胺基酸 (Essential)' : '非必需胺基酸 (Non-essential)';
  elements.modalEssentialTag.style.display = 'inline-block';
  
  // Numerical values
  elements.modalMw.textContent = `${aa.mw.toFixed(2)} g/mol`;
  elements.modalFormula.textContent = aa.formula;
  elements.modalSideFormula.textContent = aa.sideChainFormula;
  elements.modalSideGroup.textContent = aa.sideChainGroup;
  elements.modalChiral.textContent = aa.chiralCenters === 0 ? '0 (無手性，Achiral)' : (aa.chiralCenters === 2 ? '2 (具雙手性中心！)' : '1 (標準 L-型手性碳)');
  elements.modalAbsorption.textContent = aa.absorption;
  
  // Acid-Base values
  elements.modalPI.textContent = aa.pI.toFixed(2);
  elements.modalPK1.textContent = aa.pK1.toFixed(2);
  elements.modalPK2.textContent = aa.pK2.toFixed(2);
  elements.modalPKR.textContent = aa.pKR !== null ? aa.pKR.toFixed(2) : '無 (不解離)';
  elements.modalNetCharge.textContent = aa.netCharge74 > 0 ? `+${aa.netCharge74}` : `${aa.netCharge74}`;
  elements.modalNetCharge.style.color = aa.netCharge74 > 0 ? '#2563eb' : (aa.netCharge74 < 0 ? '#ef4444' : 'inherit');
  
  // Exam Notes
  elements.modalExamNotesList.innerHTML = aa.examNotes.map(n => `<li>${n}</li>`).join('');
  
  // Mnemonics & Functions
  elements.modalMnemonicCode.textContent = aa.mnemonicCode;
  elements.modalMnemonicFormula.textContent = aa.mnemonicFormula;
  elements.modalFunctions.textContent = aa.functions;
  
  updateModalStructure();
  
  // Reset 3D position
  state.rotX = 0.2;
  state.rotY = 0.3;
  state.rotZ = 0;
  
  elements.detailModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  if (state.activeViewerType === '3d') {
    start3dAnimation();
  }
}

function updateModalStructure() {
  const aa = AMINO_ACIDS_DATA.find(item => item.id === state.activeAminoId);
  if (!aa) return;
  elements.modal2dBox.innerHTML = state.highlightRGroup ? aa.svgHighlighted : aa.svgStandard;
}

function switchViewer(type) {
  state.activeViewerType = type;
  if (type === '2d') {
    elements.viewerTab2d.classList.add('active');
    elements.viewerTab3d.classList.remove('active');
    elements.modal2dBox.style.display = 'flex';
    elements.modal3dBox.style.display = 'none';
    stop3dAnimation();
  } else {
    elements.viewerTab3d.classList.add('active');
    elements.viewerTab2d.classList.remove('active');
    elements.modal2dBox.style.display = 'none';
    elements.modal3dBox.style.display = 'block';
    resizeCanvas();
    start3dAnimation();
  }
  sound.click();
}

function closeModal() {
  elements.detailModal.classList.remove('active');
  document.body.style.overflow = '';
  stop3dAnimation();
  state.activeAminoId = null;
}

function navigateModal(direction) {
  if (!state.activeAminoId) return;
  const currIdx = AMINO_ACIDS_DATA.findIndex(item => item.id === state.activeAminoId);
  let nextIdx = (currIdx + direction + AMINO_ACIDS_DATA.length) % AMINO_ACIDS_DATA.length;
  openModal(AMINO_ACIDS_DATA[nextIdx].id);
  sound.flip();
}

// -------------------------------------------------------------
// Interactive 3D Ball-and-Stick Canvas Renderer
// -------------------------------------------------------------
function setup3dCanvasEvents() {
  const canvas = elements.mol3dCanvas;
  
  canvas.addEventListener('mousedown', (e) => {
    state.isDragging = true;
    state.lastMouseX = e.clientX;
    state.lastMouseY = e.clientY;
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!state.isDragging) return;
    const dx = e.clientX - state.lastMouseX;
    const dy = e.clientY - state.lastMouseY;
    state.rotY += dx * 0.01;
    state.rotX += dy * 0.01;
    state.lastMouseX = e.clientX;
    state.lastMouseY = e.clientY;
    render3dFrame();
  });
  
  window.addEventListener('mouseup', () => {
    state.isDragging = false;
  });
  
  // Wheel Zoom
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    state.scale3d += e.deltaY * -0.04;
    state.scale3d = Math.max(12, Math.min(65, state.scale3d));
    render3dFrame();
  });
  
  // Touch support for mobile/tablet
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      state.isDragging = true;
      state.lastMouseX = e.touches[0].clientX;
      state.lastMouseY = e.touches[0].clientY;
    }
  });
  
  canvas.addEventListener('touchmove', (e) => {
    if (!state.isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - state.lastMouseX;
    const dy = e.touches[0].clientY - state.lastMouseY;
    state.rotY += dx * 0.015;
    state.rotX += dy * 0.015;
    state.lastMouseX = e.touches[0].clientX;
    state.lastMouseY = e.touches[0].clientY;
    render3dFrame();
    e.preventDefault();
  }, { passive: false });
  
  canvas.addEventListener('touchend', () => {
    state.isDragging = false;
  });
}

function resizeCanvas() {
  const canvas = elements.mol3dCanvas;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * window.devicePixelRatio;
  canvas.height = 260 * window.devicePixelRatio;
}

function start3dAnimation() {
  stop3dAnimation();
  resizeCanvas();
  function loop() {
    if (state.autoRotate && !state.isDragging) {
      state.rotY += 0.008;
    }
    render3dFrame();
    state.animFrameId = requestAnimationFrame(loop);
  }
  state.animFrameId = requestAnimationFrame(loop);
}

function stop3dAnimation() {
  if (state.animFrameId) {
    cancelAnimationFrame(state.animFrameId);
    state.animFrameId = null;
  }
}

// Atom Color Palette (CPK standard)
const ATOM_COLORS = {
  C: { fill: '#374151', border: '#1f2937', radius: 0.38 }, // Carbon
  N: { fill: '#2563eb', border: '#1d4ed8', radius: 0.36 }, // Nitrogen
  O: { fill: '#ef4444', border: '#b91c1c', radius: 0.34 }, // Oxygen
  S: { fill: '#eab308', border: '#ca8a04', radius: 0.44 }, // Sulfur
  H: { fill: '#f1f5f9', border: '#94a3b8', radius: 0.24 }  // Hydrogen
};

function render3dFrame() {
  const canvas = elements.mol3dCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.width;
  const height = canvas.height;
  
  ctx.clearRect(0, 0, width, height);
  
  const aa = AMINO_ACIDS_DATA.find(item => item.id === state.activeAminoId);
  if (!aa || !aa.model3D) return;
  
  const atoms = aa.model3D.atoms;
  const bonds = aa.model3D.bonds;
  
  const cosX = Math.cos(state.rotX), sinX = Math.sin(state.rotX);
  const cosY = Math.cos(state.rotY), sinY = Math.sin(state.rotY);
  
  // Transform and project atoms
  const transformedAtoms = atoms.map(a => {
    // Rotate Y
    let x1 = a.x * cosY + a.z * sinY;
    let y1 = a.y;
    let z1 = -a.x * sinY + a.z * cosY;
    // Rotate X
    let x2 = x1;
    let y2 = y1 * cosX - z1 * sinX;
    let z2 = y1 * sinX + z1 * cosX;
    
    // Perspective
    const cameraDist = 8.5;
    const factor = (cameraDist / (cameraDist + z2)) * (state.scale3d * dpr);
    const px = width / 2 + x2 * factor;
    const py = height / 2 + y2 * factor;
    
    return {
      ...a,
      px, py, pz: z2,
      scaleFactor: factor,
      renderRadius: (ATOM_COLORS[a.sym]?.radius || 0.35) * factor
    };
  });
  
  // Render Bonds
  ctx.lineCap = 'round';
  bonds.forEach(bond => {
    const a1 = transformedAtoms[bond.source];
    const a2 = transformedAtoms[bond.target];
    if (!a1 || !a2) return;
    
    const avgZ = (a1.pz + a2.pz) / 2;
    const bondWidth = Math.max(2, 0.12 * ((a1.scaleFactor + a2.scaleFactor) / 2));
    
    ctx.beginPath();
    ctx.moveTo(a1.px, a1.py);
    ctx.lineTo(a2.px, a2.py);
    ctx.lineWidth = bondWidth;
    
    // Check if R-group bond
    const isRGroupBond = a1.isRGroup && a2.isRGroup;
    if (state.highlightRGroup && isRGroupBond) {
      ctx.strokeStyle = aa.categoryColor;
    } else {
      ctx.strokeStyle = state.theme === 'dark' ? '#475569' : '#cbd5e1';
    }
    ctx.stroke();
  });
  
  // Depth Sort Atoms (back to front)
  transformedAtoms.sort((a, b) => b.pz - a.pz);
  
  // Render Spheres
  transformedAtoms.forEach(a => {
    const col = ATOM_COLORS[a.sym] || ATOM_COLORS.C;
    const r = Math.max(3, a.renderRadius);
    
    ctx.beginPath();
    ctx.arc(a.px, a.py, r, 0, Math.PI * 2);
    
    // Gradient Sphere Shading
    const grad = ctx.createRadialGradient(
      a.px - r * 0.35, a.py - r * 0.35, r * 0.1,
      a.px, a.py, r
    );
    
    let fillColor = col.fill;
    if (state.highlightRGroup && a.isRGroup && a.sym !== 'H') {
      fillColor = aa.categoryColor;
    }
    
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, fillColor);
    grad.addColorStop(1, col.border);
    
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = col.border;
    ctx.stroke();
    
    // Symbol Label on Larger Heavy Atoms
    if (a.sym !== 'H' && r > 9) {
      ctx.fillStyle = (a.sym === 'H' || (state.highlightRGroup && a.isRGroup)) ? '#ffffff' : '#f8fafc';
      ctx.font = `bold ${Math.round(r * 0.9)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(a.sym, a.px, a.py);
    }
  });
}

// -------------------------------------------------------------
// Flashcards Learning Mode
// -------------------------------------------------------------
function resetFlashcards() {
  state.flashcardList = [...AMINO_ACIDS_DATA];
  state.flashcardIndex = 0;
  state.isFlipped = false;
  state.masteredIds = new Set();
  renderCurrentFlashcard();
}

function flipCard() {
  state.isFlipped = !state.isFlipped;
  if (state.isFlipped) {
    elements.flashcardInner.classList.add('is-flipped');
  } else {
    elements.flashcardInner.classList.remove('is-flipped');
  }
  sound.flip();
}

function handleCardAction(mastered) {
  const currentAa = state.flashcardList[state.flashcardIndex];
  if (!currentAa) return;
  
  if (mastered) {
    state.masteredIds.add(currentAa.id);
    sound.correct();
  } else {
    state.masteredIds.delete(currentAa.id);
    sound.wrong();
    // Re-insert later in deck for repetition
    state.flashcardList.push(currentAa);
  }
  
  // Next card
  state.isFlipped = false;
  elements.flashcardInner.classList.remove('is-flipped');
  
  setTimeout(() => {
    state.flashcardIndex++;
    if (state.flashcardIndex >= state.flashcardList.length) {
      state.flashcardIndex = 0;
    }
    renderCurrentFlashcard();
  }, 200);
}

function renderCurrentFlashcard() {
  const total = AMINO_ACIDS_DATA.length;
  const masteredCount = state.masteredIds.size;
  const pct = Math.round((masteredCount / total) * 100);
  
  elements.flashProgressText.textContent = `已掌握: ${masteredCount} / ${total} (${pct}%)`;
  elements.flashProgressBar.style.width = `${pct}%`;
  
  const aa = state.flashcardList[state.flashcardIndex];
  if (!aa) return;
  
  let frontHtml = '';
  let backHtml = '';
  
  if (state.flashcardMode === 'struct_to_name') {
    // Front: Structure
    frontHtml = `
      <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); margin-bottom: 0.75rem;">
        請辨識此化學結構對應的胺基酸：
      </div>
      <div style="max-height: 200px; width: 100%; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
        ${aa.svgHighlighted}
      </div>
      <div style="font-size: 0.85rem; color: var(--text-muted);">
        類別提示：<span style="color: ${aa.categoryColor}; font-weight: 600;">${aa.category}</span>
      </div>
    `;
    // Back: Full info
    backHtml = `
      <div style="font-size: 2.2rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.25rem;">
        ${aa.nameZh}
      </div>
      <div style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 1rem;">
        ${aa.nameEn}
      </div>
      <div style="display: flex; gap: 0.75rem; margin-bottom: 1.25rem;">
        <span style="font-size: 1.3rem; font-weight: 800; padding: 0.35rem 0.75rem; border-radius: 8px; background: ${aa.categoryColor}; color: white;">
          ${aa.code1}
        </span>
        <span style="font-size: 1.1rem; font-weight: 700; padding: 0.35rem 0.75rem; border-radius: 8px; background: var(--bg-primary); border: 1px solid var(--border-subtle);">
          ${aa.code3}
        </span>
      </div>
      <div style="font-size: 0.9rem; line-height: 1.6; max-width: 440px; margin-bottom: 1rem;">
        <strong>記憶要點：</strong>${aa.mnemonicFormula}
      </div>
      <div style="font-size: 0.8rem; color: var(--text-muted);">
        等電點 pI: ${aa.pI} · 分子量: ${aa.mw} · ${aa.essential ? '必需胺基酸' : '非必需'}
      </div>
    `;
  } else if (state.flashcardMode === 'code_to_all') {
    // Front: 1-Letter Code
    frontHtml = `
      <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); margin-bottom: 1rem;">
        單字母代碼速記：
      </div>
      <div style="font-size: 5rem; font-weight: 900; color: ${aa.categoryColor}; line-height: 1; margin-bottom: 1.5rem;">
        ${aa.code1}
      </div>
      <div style="font-size: 0.95rem; color: var(--text-muted);">
        三字母代碼為：<strong>${aa.code3}</strong>
      </div>
    `;
    // Back: Structure + Details
    backHtml = `
      <div style="font-size: 1.8rem; font-weight: 800; margin-bottom: 0.5rem;">
        ${aa.nameZh} (${aa.nameEn})
      </div>
      <div style="max-height: 140px; width: 100%; display: flex; align-items: center; justify-content: center; margin-bottom: 0.75rem;">
        ${aa.svgHighlighted}
      </div>
      <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">
        <strong>代碼由來：</strong>${aa.mnemonicCode}
      </div>
    `;
  } else {
    // Front: Traits
    frontHtml = `
      <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); margin-bottom: 1rem;">
        生化特徵猜猜看：
      </div>
      <div style="font-size: 1.05rem; font-weight: 600; line-height: 1.6; max-width: 460px; margin-bottom: 1rem; color: var(--text-main);">
        ${aa.examNotes[0]}
      </div>
      <div style="font-size: 0.85rem; color: var(--text-muted);">
        側鏈基團：${aa.sideChainGroup}
      </div>
    `;
    // Back: Identity
    backHtml = `
      <div style="font-size: 2rem; font-weight: 800; color: ${aa.categoryColor}; margin-bottom: 0.3rem;">
        ${aa.nameZh} (${aa.code3} / ${aa.code1})
      </div>
      <div style="font-size: 1rem; color: var(--text-muted); margin-bottom: 0.75rem;">
        ${aa.nameEn}
      </div>
      <div style="max-height: 150px; width: 100%; display: flex; align-items: center; justify-content: center; margin-bottom: 0.75rem;">
        ${aa.svgHighlighted}
      </div>
      <div style="font-size: 0.85rem; line-height: 1.5; color: var(--text-muted); max-width: 460px;">
        ${aa.examNotes[1] || ''}
      </div>
    `;
  }
  
  elements.flashcardFront.innerHTML = frontHtml + '<div class="flip-hint">🔄 點擊卡片翻轉檢視解答</div>';
  elements.flashcardBack.innerHTML = backHtml + '<div class="flip-hint">🔄 點擊卡片再次翻轉</div>';
}

// -------------------------------------------------------------
// Interactive Quiz Engine
// -------------------------------------------------------------
function startQuiz() {
  state.quizQuestions = generateQuizQuestions(10);
  state.currentQuizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
  elements.quizRestartBtn.style.display = 'none';
  elements.quizNextBtn.style.display = 'inline-block';
  renderCurrentQuizQuestion();
}

function generateQuizQuestions(count = 10) {
  const pool = [];
  const shuffledAas = [...AMINO_ACIDS_DATA].sort(() => 0.5 - Math.random());
  
  shuffledAas.slice(0, count).forEach((aa, i) => {
    const qType = i % 3; // 0: Structure, 1: 1-Letter Code, 2: Bio Property
    
    // Generate 3 wrong options
    const wrongOptions = AMINO_ACIDS_DATA.filter(x => x.id !== aa.id).sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [aa, ...wrongOptions].sort(() => 0.5 - Math.random());
    
    if (qType === 0) {
      // Structure Question
      pool.push({
        type: 'structure',
        question: '請問下方的化學結構是哪一種胺基酸？',
        svg: aa.svgHighlighted,
        correctId: aa.id,
        options: options.map(opt => ({
          id: opt.id,
          text: `${opt.nameZh} (${opt.nameEn}, ${opt.code3}/${opt.code1})`
        })),
        explanation: `正確答案是【${aa.nameZh}】(${aa.code3} / ${aa.code1})！其側鏈結構為 ${aa.sideChainFormula} (${aa.sideChainGroup})，屬於${aa.category}。`
      });
    } else if (qType === 1) {
      // 1-Letter Code Question
      pool.push({
        type: 'code',
        question: `請問【${aa.nameZh}】(${aa.nameEn}) 的「單字母縮寫代碼」是什麼？`,
        svg: null,
        correctId: aa.id,
        options: options.map(opt => ({
          id: opt.id,
          text: `代碼：${opt.code1}  (${opt.code3})`
        })),
        explanation: `正確答案是【${aa.code1}】！${aa.mnemonicCode}`
      });
    } else {
      // Bio Property Question
      pool.push({
        type: 'trait',
        question: `哪一種胺基酸符合以下特性？\n「${aa.examNotes[0].replace(/⭐/g, '')}」`,
        svg: null,
        correctId: aa.id,
        options: options.map(opt => ({
          id: opt.id,
          text: `${opt.nameZh} (${opt.nameEn})`
        })),
        explanation: `正確答案是【${aa.nameZh}】(${aa.code3}/${aa.code1})！${aa.examNotes.slice(0, 2).join(' ')}`
      });
    }
  });
  
  return pool;
}

function renderCurrentQuizQuestion() {
  state.quizAnswered = false;
  elements.quizFeedbackBox.className = 'quiz-feedback-box';
  elements.quizFeedbackBox.innerHTML = '';
  elements.quizNextBtn.disabled = true;
  
  const q = state.quizQuestions[state.currentQuizIndex];
  if (!q) {
    showQuizSummary();
    return;
  }
  
  elements.quizProgressSpan.textContent = `第 ${state.currentQuizIndex + 1} / ${state.quizQuestions.length} 題`;
  elements.quizScoreSpan.textContent = `得分: ${state.quizScore}`;
  
  let qHtml = `<div class="quiz-question-text">${q.question}</div>`;
  if (q.svg) {
    qHtml += `<div class="quiz-structure-preview">${q.svg}</div>`;
  }
  elements.quizQuestionBox.innerHTML = qHtml;
  
  elements.quizOptionsGrid.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.innerHTML = `<span>${opt.text}</span><span class="opt-status"></span>`;
    btn.addEventListener('click', () => handleQuizAnswer(opt.id, btn, q));
    elements.quizOptionsGrid.appendChild(btn);
  });
}

function handleQuizAnswer(selectedId, btnElement, question) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  
  const isCorrect = selectedId === question.correctId;
  const allBtns = elements.quizOptionsGrid.querySelectorAll('.quiz-option-btn');
  
  allBtns.forEach(btn => {
    btn.disabled = true;
    const optId = question.options.find(o => btn.textContent.includes(o.text.split(' ')[0]))?.id;
    if (optId === question.correctId) {
      btn.classList.add('correct');
      btn.querySelector('.opt-status').textContent = '✅';
    }
  });
  
  if (isCorrect) {
    state.quizScore += 10;
    elements.quizScoreSpan.textContent = `得分: ${state.quizScore}`;
    btnElement.classList.add('correct');
    elements.quizFeedbackBox.className = 'quiz-feedback-box correct show';
    elements.quizFeedbackBox.innerHTML = `<strong>🎉 太棒了，回答正確！</strong><p style="margin-top: 0.35rem;">${question.explanation}</p>`;
    sound.correct();
  } else {
    btnElement.classList.add('wrong');
    btnElement.querySelector('.opt-status').textContent = '❌';
    elements.quizFeedbackBox.className = 'quiz-feedback-box wrong show';
    elements.quizFeedbackBox.innerHTML = `<strong>💡 回答錯誤！</strong><p style="margin-top: 0.35rem;">${question.explanation}</p>`;
    sound.wrong();
  }
  
  elements.quizNextBtn.disabled = false;
}

function nextQuizQuestion() {
  state.currentQuizIndex++;
  if (state.currentQuizIndex < state.quizQuestions.length) {
    renderCurrentQuizQuestion();
    sound.click();
  } else {
    showQuizSummary();
  }
}

function showQuizSummary() {
  const total = state.quizQuestions.length * 10;
  const score = state.quizScore;
  const pct = Math.round((score / total) * 100);
  
  let evaluation = '';
  if (pct === 100) evaluation = '🌟 滿分生化大師！你已經徹底精通這20種胺基酸！';
  else if (pct >= 80) evaluation = '👏 表現優異！生化考試幾乎難不倒你！';
  else if (pct >= 60) evaluation = '👍 及格過關！建議針對錯題使用翻牌模式再加強！';
  else evaluation = '💪 再接再厲！建議先切換到「考前速記精華表」複習一下口訣喔！';
  
  elements.quizQuestionBox.innerHTML = `
    <div style="padding: 2rem 1rem;">
      <div style="font-size: 3rem; margin-bottom: 0.5rem;">🏆</div>
      <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem;">測驗完成！</h3>
      <div style="font-size: 2.5rem; font-weight: 900; color: var(--primary); margin-bottom: 0.75rem;">
        ${score} / ${total} 分 (${pct}%)
      </div>
      <p style="font-size: 1.05rem; font-weight: 600; color: var(--text-muted); margin-bottom: 1.5rem;">
        ${evaluation}
      </p>
    </div>
  `;
  elements.quizOptionsGrid.innerHTML = '';
  elements.quizFeedbackBox.className = 'quiz-feedback-box';
  elements.quizFeedbackBox.innerHTML = '';
  elements.quizNextBtn.style.display = 'none';
  elements.quizRestartBtn.style.display = 'inline-block';
  sound.correct();
}

// -------------------------------------------------------------
// Structure Comparison Tool
// -------------------------------------------------------------
function initCompareSelects() {
  const optionsHtml = AMINO_ACIDS_DATA.map(aa => 
    `<option value="${aa.id}">${aa.nameZh} (${aa.nameEn}, ${aa.code3})</option>`
  ).join('');
  
  elements.compareSelect1.innerHTML = optionsHtml;
  elements.compareSelect2.innerHTML = optionsHtml;
  elements.compareSelect3.innerHTML = optionsHtml;
  
  elements.compareSelect1.value = state.compareId1;
  elements.compareSelect2.value = state.compareId2;
  elements.compareSelect3.value = state.compareId3;
}

function renderCompare() {
  const aa1 = AMINO_ACIDS_DATA.find(x => x.id === state.compareId1);
  const aa2 = AMINO_ACIDS_DATA.find(x => x.id === state.compareId2);
  const aa3 = AMINO_ACIDS_DATA.find(x => x.id === state.compareId3);
  
  renderSingleCompareCard(elements.compareCard1, aa1);
  renderSingleCompareCard(elements.compareCard2, aa2);
  renderSingleCompareCard(elements.compareCard3, aa3);
}

function renderSingleCompareCard(container, aa) {
  if (!aa) return;
  container.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
      <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-main);">
        ${aa.nameZh} <span style="font-size: 0.85rem; color: var(--text-muted);">${aa.nameEn}</span>
      </h3>
      <span style="font-size: 1.2rem; font-weight: 800; padding: 0.2rem 0.5rem; background: ${aa.categoryColor}; color: white; border-radius: 6px;">
        ${aa.code1}
      </span>
    </div>
    
    <div style="height: 180px; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem; padding: 0.5rem;">
      ${state.highlightRGroup ? aa.svgHighlighted : aa.svgStandard}
    </div>
    
    <div style="font-size: 0.85rem; margin-bottom: 0.75rem;">
      <strong>側鏈 (R):</strong> <code>${aa.sideChainFormula}</code> (${aa.sideChainGroup})
    </div>
    
    <div style="background: var(--bg-primary); border-radius: 8px; padding: 0.75rem; margin-bottom: 0.75rem; font-size: 0.8rem; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem;">
      <div>分類: <strong>${aa.category}</strong></div>
      <div>必需性: <strong>${aa.essential ? '⭐ 必需' : '非必需'}</strong></div>
      <div>等電點 pI: <strong>${aa.pI.toFixed(2)}</strong></div>
      <div>分子量: <strong>${aa.mw.toFixed(1)}</strong></div>
      <div>pK1 (-COOH): <strong>${aa.pK1.toFixed(2)}</strong></div>
      <div>pK2 (-NH3+): <strong>${aa.pK2.toFixed(2)}</strong></div>
      <div>pKR (側鏈): <strong>${aa.pKR !== null ? aa.pKR.toFixed(2) : '無'}</strong></div>
      <div>pH 7.4 淨電荷: <strong>${aa.netCharge74}</strong></div>
    </div>
    
    <div style="font-size: 0.825rem; color: #b45309; background: #fffbeb; padding: 0.65rem; border-radius: 6px; border-left: 3px solid #f59e0b; line-height: 1.4;">
      <strong>關鍵對比考點：</strong>${aa.examNotes[0]}
    </div>
  `;
}

// -------------------------------------------------------------
// Cheatsheet Summary Table
// -------------------------------------------------------------
function renderCheatsheet() {
  elements.cheatsheetTbody.innerHTML = '';
  
  AMINO_ACIDS_DATA.forEach(aa => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="table-struct-thumb">
          ${aa.svgHighlighted}
        </div>
      </td>
      <td>
        <strong>${aa.nameZh}</strong><br>
        <span style="color: var(--text-muted); font-size: 0.75rem;">${aa.nameEn}</span>
      </td>
      <td>
        <span style="font-weight: 700; font-size: 1rem; color: ${aa.categoryColor};">${aa.code1}</span>
      </td>
      <td>
        <span style="font-weight: 600;">${aa.code3}</span>
      </td>
      <td>
        <code style="font-size: 0.8rem; background: var(--bg-primary); padding: 2px 4px; border-radius: 4px;">${aa.sideChainFormula}</code>
      </td>
      <td>
        <span style="font-size: 0.75rem; color: ${aa.categoryColor}; font-weight: 600;">
          ${aa.category}
        </span>
      </td>
      <td>
        <span style="font-size: 0.75rem;">${aa.essential ? '⭐ 必需' : '非必需'}</span>
      </td>
      <td><strong>${aa.pI.toFixed(2)}</strong></td>
      <td>${aa.pK1.toFixed(2)}</td>
      <td>${aa.pK2.toFixed(2)}</td>
      <td>${aa.pKR !== null ? aa.pKR.toFixed(2) : '-'}</td>
      <td style="font-size: 0.775rem; color: var(--text-muted); max-width: 280px; line-height: 1.4;">
        ${aa.mnemonicFormula}
      </td>
    `;
    tr.style.cursor = 'pointer';
    tr.addEventListener('click', () => {
      openModal(aa.id);
      sound.click();
    });
    elements.cheatsheetTbody.appendChild(tr);
  });
}

// Helper Utilities
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// Run on DOM Load
document.addEventListener('DOMContentLoaded', initApp);
