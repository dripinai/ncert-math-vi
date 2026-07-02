// Core Application State
let state = {
  name: "",
  avatar: "🧙‍♂️",
  xp: 0,
  level: 1,
  streak: 1,
  lastActiveDate: "",
  unlockedChapters: [1],
  completedChapters: [],
  completedWidgets: [],
  badges: [],
  // Dummy Leaderboard
  leaderboard: [
    { name: "Aryabhata Jr. 🇮🇳", avatar: "🤖", xp: 1800 },
    { name: "Srinivasa Fan", avatar: "🤠", xp: 1450 },
    { name: "Shakuntala Star", avatar: "👩‍🚀", xp: 1100 },
    { name: "Hypatia Pioneer", avatar: "🦊", xp: 750 },
    { name: "Euclid Ruler", avatar: "🦄", xp: 400 }
  ]
};

// Badges Database
const BADGES = {
  badge_avatar: { id: "badge_avatar", title: "Hero Born", icon: "🌟", desc: "Created your profile & chose an avatar" },
  badge_widget_1: { id: "badge_widget_1", title: "Lab Innovator", icon: "🧪", desc: "Completed your first interactive Math Lab widget" },
  badge_perfect: { id: "badge_perfect", title: "Perfect 5/5", icon: "👑", desc: "Scored 100% on any chapter quiz" },
  badge_level_3: { id: "badge_level_3", title: "Math Scholar", icon: "📚", desc: "Reached Level 3" },
  badge_champion: { id: "badge_champion", title: "Grand Champion", icon: "🏆", desc: "Completed all 10 NCERT chapters!" }
};

// Web Audio API Synthesizer
let audioCtx = null;
function playSound(type) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'success') {
      // Arpeggio
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.25);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'victory') {
      // Fanfare
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(392.00, now); // G4
      osc.frequency.setValueAtTime(523.25, now + 0.15); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.3); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.45); // G5
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(196.00, now); // G3
      osc2.frequency.setValueAtTime(261.63, now + 0.15); // C4
      osc2.frequency.setValueAtTime(329.63, now + 0.3); // E4
      osc2.frequency.setValueAtTime(392.00, now + 0.45); // G4
      gain2.gain.setValueAtTime(0.1, now);
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

      osc.start(now);
      osc.stop(now + 0.8);
      osc2.start(now);
      osc2.stop(now + 0.8);
    }
  } catch (e) {
    console.warn("Audio Context blocked or unsupported:", e);
  }
}

// Global handle for widget script calls
window.playNotificationSound = playSound;

// Confetti Particle System
let confettiActive = false;
let confettiParticles = [];
const confettiColors = ['#f59e0b', '#3b82f6', '#10b981', '#ec4899', '#8b5cf6', '#ef4444'];

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  confettiActive = true;
  confettiParticles = [];

  for (let i = 0; i < 120; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }

  function drawConfetti() {
    if (!confettiActive) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let remaining = false;

    confettiParticles.forEach((p, idx) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - idx / 3) * 15;

      if (p.y <= canvas.height) {
        remaining = true;
      }

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });

    if (remaining) {
      requestAnimationFrame(drawConfetti);
    } else {
      confettiActive = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  drawConfetti();
  // Auto stop after 5 seconds
  setTimeout(() => { confettiActive = false; }, 5000);
}

// App routing and loading
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initApp();
  setupEventListeners();
  
  // Resize handler to redraw paths
  window.addEventListener('resize', drawConnectingPaths);
});

// Load state from localStorage
function loadState() {
  const saved = localStorage.getItem("ncert_maths_quest_state");
  if (saved) {
    try {
      state = JSON.parse(saved);
      // Ensure arrays exist
      if (!state.unlockedChapters) state.unlockedChapters = [1];
      if (!state.completedChapters) state.completedChapters = [];
      if (!state.completedWidgets) state.completedWidgets = [];
      if (!state.badges) state.badges = [];
      if (!state.leaderboard) {
        state.leaderboard = [
          { name: "Aryabhata Jr. 🇮🇳", avatar: "🤖", xp: 1800 },
          { name: "Srinivasa Fan", avatar: "🤠", xp: 1450 },
          { name: "Shakuntala Star", avatar: "👩‍🚀", xp: 1100 },
          { name: "Hypatia Pioneer", avatar: "🦊", xp: 750 },
          { name: "Euclid Ruler", avatar: "🦄", xp: 400 }
        ];
      }
    } catch (e) {
      console.error("Failed to parse state", e);
    }
  }
}

// Save state to localStorage
function saveState() {
  localStorage.setItem("ncert_maths_quest_state", JSON.stringify(state));
}

// Initialize Application Views
function initApp() {
  updateStreak();
  updateGlobalHeader();
  
  if (!state.name) {
    showView("profile-setup-view");
  } else {
    showView("dashboard-view");
    renderDashboard();
  }
}

// View switcher
function showView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  window.scrollTo(0, 0);
  
  // Redraw SVG path if showing dashboard
  if (viewId === "dashboard-view") {
    setTimeout(drawConnectingPaths, 100);
  }
}

// Update streak calculation
function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastActiveDate) {
    const lastActive = new Date(state.lastActiveDate);
    const timeDiff = new Date(today) - lastActive;
    const dayDiff = timeDiff / (1000 * 60 * 60 * 24);

    if (dayDiff === 1) {
      state.streak += 1;
    } else if (dayDiff > 1) {
      state.streak = 1;
    }
  } else {
    state.streak = 1;
  }
  state.lastActiveDate = today;
  saveState();
}

// Update top header bar statistics
function updateGlobalHeader() {
  document.getElementById("user-name-display").innerText = state.name || "Explorer";
  document.getElementById("header-avatar").innerText = state.avatar || "🧙‍♂️";
  document.getElementById("header-xp-val").innerText = `${state.xp} XP`;
  document.getElementById("header-level-val").innerText = `Lvl ${state.level}`;
  document.getElementById("header-streak-val").innerText = `${state.streak} Days`;
}

// Setup static event handlers
function setupEventListeners() {
  // Profile Submit
  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("username-input").value.trim();
    if (!nameInput) return;
    
    state.name = nameInput;
    playSound('victory');
    awardBadge("badge_avatar");
    saveState();
    
    updateGlobalHeader();
    showView("dashboard-view");
    renderDashboard();
  });

  // Avatar Selection Grid
  const avatarButtons = document.querySelectorAll(".avatar-select-btn");
  avatarButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      avatarButtons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      state.avatar = btn.dataset.avatar;
      playSound('click');
    });
  });

  // Logo home click
  document.getElementById("header-logo").addEventListener("click", () => {
    playSound('click');
    if (state.name) {
      showView("dashboard-view");
      renderDashboard();
    }
  });

  // User Profile stats panel click
  document.getElementById("profile-pill-trigger").addEventListener("click", () => {
    playSound('click');
    if (state.name) {
      showView("dashboard-view");
      renderDashboard();
      // Scroll to profile card
      document.querySelector('.profile-card').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Award badges to user state
function awardBadge(badgeId) {
  if (state.badges.includes(badgeId)) return;
  state.badges.push(badgeId);
  saveState();
  
  const badge = BADGES[badgeId];
  if (!badge) return;

  // Show a notification overlay or toast
  const toast = document.createElement("div");
  toast.style.position = "fixed";
  toast.style.bottom = "30px";
  toast.style.right = "30px";
  toast.style.background = "var(--bg-card)";
  toast.style.border = "2px solid var(--color-accent)";
  toast.style.boxShadow = "var(--shadow-accent)";
  toast.style.borderRadius = "16px";
  toast.style.padding = "20px";
  toast.style.display = "flex";
  toast.style.alignItems = "center";
  toast.style.gap = "15px";
  toast.style.zIndex = "1000";
  toast.style.maxWidth = "350px";
  toast.style.animation = "slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards";
  
  toast.innerHTML = `
    <div style="font-size: 40px;">${badge.icon}</div>
    <div>
      <div style="font-size: 12px; font-weight: 800; color: var(--color-accent-light); text-transform: uppercase;">Badge Unlocked!</div>
      <div style="font-size: 16px; font-weight: bold; color: white;">${badge.title}</div>
      <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">${badge.desc}</div>
    </div>
  `;

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "fadeOut 0.5s ease forwards";
    setTimeout(() => { toast.remove(); }, 600);
  }, 4500);
}

// Award XP & handle leveling up
function addXP(amount) {
  state.xp += amount;
  
  // Simple Level Up Threshold: 300 XP per level
  const newLevel = Math.floor(state.xp / 300) + 1;
  if (newLevel > state.level) {
    state.level = newLevel;
    playSound('victory');
    startConfetti();
    
    // Level Up modal or banner
    setTimeout(() => {
      alert(`🎉 LEVEL UP! You reached Level ${state.level}! Keep going, mathematician!`);
    }, 500);

    if (state.level >= 3) {
      awardBadge("badge_level_3");
    }
  }
  
  saveState();
  updateGlobalHeader();
}

// Render Dashboard View
function renderDashboard() {
  renderJourneyMap();
  renderProfilePanel();
  renderBadgesPanel();
  renderLeaderboardPanel();
}

// Render winding level journey map nodes
function renderJourneyMap() {
  const container = document.getElementById("level-nodes");
  container.innerHTML = "";

  CHAPTERS_DATA.forEach((ch, idx) => {
    const nodeWrapper = document.createElement("div");
    nodeWrapper.className = "level-node-wrapper";

    const node = document.createElement("div");
    node.className = "level-node";
    node.id = `node-${ch.id}`;
    
    // Node Status
    const isCompleted = state.completedChapters.includes(ch.id);
    const isUnlocked = state.unlockedChapters.includes(ch.id);

    if (isCompleted) {
      node.classList.add("completed");
      node.innerHTML = "👑";
    } else if (isUnlocked) {
      node.classList.add("active");
      node.innerHTML = "⭐";
    } else {
      node.classList.add("locked");
      node.innerHTML = "🔒";
    }

    const titleTag = document.createElement("div");
    titleTag.className = "level-node-title";
    titleTag.innerText = `Ch ${ch.id}: ${ch.title}`;
    node.appendChild(titleTag);

    // Click behavior
    node.onclick = () => {
      playSound('click');
      if (isUnlocked || isCompleted) {
        startChapter(ch.id);
      } else {
        alert("🔒 Complete the previous chapters to unlock this level!");
      }
    };

    nodeWrapper.appendChild(node);
    container.appendChild(nodeWrapper);
  });

  setTimeout(drawConnectingPaths, 50);
}

// Redraw connecting SVG line segments between map nodes
function drawConnectingPaths() {
  const svg = document.getElementById("map-path");
  const pathLine = document.getElementById("map-path-line");
  const pathActive = document.getElementById("map-path-line-active");
  
  if (!svg || CHAPTERS_DATA.length === 0) return;

  const containerRect = document.getElementById("level-nodes").getBoundingClientRect();
  const mapRect = document.querySelector(".map-container").getBoundingClientRect();

  svg.setAttribute("width", mapRect.width);
  svg.setAttribute("height", mapRect.height);

  let pathPoints = [];

  CHAPTERS_DATA.forEach(ch => {
    const node = document.getElementById(`node-${ch.id}`);
    if (node) {
      const nodeRect = node.getBoundingClientRect();
      const x = nodeRect.left - mapRect.left + nodeRect.width / 2;
      const y = nodeRect.top - mapRect.top + nodeRect.height / 2;
      pathPoints.push({ x, y, id: ch.id });
    }
  });

  if (pathPoints.length < 2) return;

  // Build straight path
  let dAttr = `M ${pathPoints[0].x} ${pathPoints[0].y}`;
  for (let i = 1; i < pathPoints.length; i++) {
    const p1 = pathPoints[i];
    dAttr += ` L ${p1.x} ${p1.y}`;
  }

  pathLine.setAttribute("d", dAttr);

  // Active path traces unlocked levels
  let activePoints = pathPoints.filter(p => state.unlockedChapters.includes(p.id) || state.completedChapters.includes(p.id));
  if (activePoints.length >= 2) {
    let dActive = `M ${activePoints[0].x} ${activePoints[0].y}`;
    for (let i = 1; i < activePoints.length; i++) {
      const p1 = activePoints[i];
      dActive += ` L ${p1.x} ${p1.y}`;
    }
    pathActive.setAttribute("d", dActive);
  } else {
    pathActive.setAttribute("d", "");
  }
}

// Render User Sidebar Profile Panel
function renderProfilePanel() {
  document.getElementById("profile-name-text").innerText = state.name;
  document.getElementById("profile-rank-text").innerText = `Level ${state.level} Scholar`;
  document.getElementById("profile-avatar").innerText = state.avatar;
  
  // Calculate Progress bar percent
  const xpInCurrentLvl = state.xp % 300;
  const pct = (xpInCurrentLvl / 300) * 100;
  
  document.getElementById("xp-bar-fill").style.width = `${pct}%`;
  document.getElementById("xp-ratio-text").innerText = `${xpInCurrentLvl} / 300 XP to Level Up`;
}

// Render Badge shelf on the sidebar
function renderBadgesPanel() {
  const shelf = document.getElementById("badges-shelf");
  shelf.innerHTML = "";

  Object.values(BADGES).forEach(badge => {
    const isUnlocked = state.badges.includes(badge.id);
    const div = document.createElement("div");
    div.className = `badge-item ${isUnlocked ? '' : 'locked'}`;
    div.title = `${badge.title}: ${badge.desc}`;
    
    div.innerHTML = `
      <div class="badge-icon">${badge.icon}</div>
      <div class="badge-title">${badge.title}</div>
    `;
    
    shelf.appendChild(div);
  });
}

// Render the simulated competitive leaderboard
function renderLeaderboardPanel() {
  const board = document.getElementById("leaderboard-list");
  board.innerHTML = "";

  // Insert user entry into local leaderboard clones for sorting
  let list = [...state.leaderboard];
  const userRowIndex = list.findIndex(e => e.name === state.name);
  if (userRowIndex !== -1) {
    list[userRowIndex].xp = state.xp;
    list[userRowIndex].avatar = state.avatar;
  } else {
    list.push({ name: state.name + " (You)", avatar: state.avatar, xp: state.xp, isUser: true });
  }

  // Sort list descending by XP
  list.sort((a,b) => b.xp - a.xp);

  list.forEach((player, idx) => {
    const row = document.createElement("div");
    row.className = `leaderboard-row ${player.isUser || player.name === state.name ? 'user' : ''}`;
    
    row.innerHTML = `
      <div class="leader-rank">${idx + 1}</div>
      <div class="leader-avatar">${player.avatar}</div>
      <div class="leader-name">${player.name}</div>
      <div class="leader-xp">${player.xp} XP</div>
    `;
    
    board.appendChild(row);
  });
}

// Load and start a specific chapter learning page
let currentChapterId = 1;
function startChapter(chapterId) {
  currentChapterId = chapterId;
  const chapter = CHAPTERS_DATA.find(c => c.id === chapterId);
  if (!chapter) return;

  // Render text data
  document.getElementById("learn-ch-num").innerText = `Chapter ${chapter.id}`;
  document.getElementById("learn-ch-title").innerText = chapter.title;
  document.getElementById("mascot-emoji").innerText = chapter.mascot.split(" ")[0];
  document.getElementById("mascot-name-label").innerText = chapter.mascot;
  document.getElementById("mascot-dialogue-text").innerText = chapter.storyline;
  document.getElementById("learn-theory-text").innerHTML = chapter.intro + chapter.theory;
  
  // Render Interactive Widget container
  const widgetBox = document.getElementById("interactive-widget-box");
  widgetBox.innerHTML = chapter.widgetHTML;

  // Initialize interactive widgets scripts
  if (chapter.initWidget) {
    // Timeout gives browser time to draw elements before bindings execute
    setTimeout(chapter.initWidget, 50);
  }

  // Manage buttons
  const isWidgetCompleted = state.completedWidgets.includes(chapterId);
  const quizBtn = document.getElementById("start-quiz-btn");
  
  if (isWidgetCompleted) {
    quizBtn.disabled = false;
    quizBtn.classList.remove("btn-secondary");
    quizBtn.classList.add("btn-accent");
    quizBtn.innerText = "🏆 Solve Final Quiz";
  } else {
    quizBtn.disabled = true;
    quizBtn.classList.remove("btn-accent");
    quizBtn.classList.add("btn-secondary");
    quizBtn.innerText = "🔒 complete Interactive Lab first";
  }

  showView("learn-view");
}

// Mark interactive widget complete
window.markWidgetCompleted = (chapterId) => {
  if (!state.completedWidgets.includes(chapterId)) {
    state.completedWidgets.push(chapterId);
    addXP(50); // 50 XP for interactive widget
    awardBadge("badge_widget_1");
    saveState();
  }
  
  // Unlock quiz button
  const quizBtn = document.getElementById("start-quiz-btn");
  quizBtn.disabled = false;
  quizBtn.classList.remove("btn-secondary");
  quizBtn.classList.add("btn-accent");
  quizBtn.innerText = "🏆 Solve Final Quiz";
};

// Quiz variables
let quizQuestions = [];
let quizIndex = 0;
let quizLives = 3;
let quizScore = 0;
let hasAnswered = false;

// Launch Quiz
function startQuiz() {
  playSound('click');
  const chapter = CHAPTERS_DATA.find(c => c.id === currentChapterId);
  if (!chapter || !chapter.quiz) return;

  quizQuestions = chapter.quiz;
  quizIndex = 0;
  quizLives = 3;
  quizScore = 0;
  hasAnswered = false;

  document.getElementById("quiz-chapter-title").innerText = `${chapter.title} - Final Test`;
  renderHearts();
  loadQuizQuestion();
  showView("quiz-view");
}

// Export to globally accessible namespace for the Learn page HTML button
window.startQuizTrigger = startQuiz;

// Render lives hearts
function renderHearts() {
  const container = document.getElementById("quiz-lives-container");
  container.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const heart = document.createElement("span");
    heart.className = `heart-icon ${i < quizLives ? '' : 'lost'}`;
    heart.innerText = "❤️";
    container.appendChild(heart);
  }
}

// Load current question
function loadQuizQuestion() {
  hasAnswered = false;
  
  // Progress Bar
  const pct = (quizIndex / quizQuestions.length) * 100;
  document.getElementById("quiz-progress").style.width = `${pct}%`;
  
  const q = quizQuestions[quizIndex];
  document.getElementById("question-title").innerText = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  document.getElementById("question-content").innerText = q.question;

  // Clear options
  const list = document.getElementById("quiz-options");
  list.innerHTML = "";

  // Hide explanation and next buttons initially
  document.getElementById("quiz-explanation-box").style.display = "none";
  document.getElementById("next-question-btn").style.display = "none";

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    btn.innerText = opt;
    btn.onclick = () => selectQuizOption(btn, idx);
    list.appendChild(btn);
  });
}

// Handle option selection
function selectQuizOption(btn, optIndex) {
  if (hasAnswered) return;
  hasAnswered = true;

  const q = quizQuestions[quizIndex];
  const allButtons = document.querySelectorAll(".quiz-option-btn");
  
  // Disable all buttons
  allButtons.forEach(b => b.disabled = true);

  if (optIndex === q.correct) {
    btn.classList.add("correct");
    playSound('success');
    quizScore++;
  } else {
    btn.classList.add("wrong");
    // Show correct button
    allButtons[q.correct].classList.add("correct");
    playSound('error');
    
    quizLives--;
    renderHearts();
  }

  // Show explanation
  const expBox = document.getElementById("quiz-explanation-box");
  const expText = document.getElementById("explanation-content");
  expText.innerText = q.explanation;
  expBox.style.display = "block";

  // Show next button or finish quiz
  const nextBtn = document.getElementById("next-question-btn");
  if (quizLives <= 0) {
    nextBtn.innerText = "Reveal Game Over 💀";
  } else if (quizIndex === quizQuestions.length - 1) {
    nextBtn.innerText = "Finish Quiz 🏁";
  } else {
    nextBtn.innerText = "Next Question ➔";
  }
  nextBtn.style.display = "inline-flex";
}

// Next question or finish quiz trigger
function nextQuizStep() {
  playSound('click');
  if (quizLives <= 0) {
    endQuiz(false); // Defeated
    return;
  }

  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    loadQuizQuestion();
  } else {
    endQuiz(true); // Completed quiz
  }
}

// Export to globally accessible namespace for the Next Question button
window.nextQuizStepTrigger = nextQuizStep;

// End quiz and display scorecard
function endQuiz(success) {
  let xpEarned = 0;
  let textMsg = "";
  let emoji = "💀";
  let title = "Game Over!";

  if (success) {
    xpEarned = quizScore * 20; // 20 XP per correct answer
    
    if (quizScore === 5) {
      title = "Perfect Score!";
      emoji = "👑";
      textMsg = "Stunning work! You solved every single problem correctly. Gigi and Pat are celebrating your mathematical genius!";
      xpEarned += 50; // Perfect bonus!
      awardBadge("badge_perfect");
      startConfetti();
      playSound('victory');
    } else if (quizScore >= 3) {
      title = "Chapter Passed!";
      emoji = "🎉";
      textMsg = `Good effort! You got ${quizScore} out of 5 correct. Let's unlock the next phase in your journey!`;
      playSound('victory');
    } else {
      title = "Keep Practicing!";
      emoji = "✏️";
      textMsg = `You scored ${quizScore}/5. Retake the chapter to improve your score and earn more XP!`;
    }

    // Register completion & unlock next chapter
    if (quizScore >= 3) {
      if (!state.completedChapters.includes(currentChapterId)) {
        state.completedChapters.push(currentChapterId);
      }
      
      const nextCh = currentChapterId + 1;
      if (nextCh <= CHAPTERS_DATA.length && !state.unlockedChapters.includes(nextCh)) {
        state.unlockedChapters.push(nextCh);
      }

      if (state.completedChapters.length === CHAPTERS_DATA.length) {
        awardBadge("badge_champion");
      }
    }
  } else {
    emoji = "💔";
    title = "Out of Lives!";
    textMsg = "You ran out of hearts. Don't worry, even the greatest mathematicians learn by making mistakes! Re-read the chapter and try again.";
    playSound('error');
  }

  // Add XP
  if (xpEarned > 0) {
    addXP(xpEarned);
  }

  // Render Feedback
  document.getElementById("feedback-icon").innerText = emoji;
  document.getElementById("feedback-title-text").innerText = title;
  document.getElementById("feedback-score-radial").innerText = `${quizScore} / 5`;
  document.getElementById("feedback-msg-text").innerText = textMsg;

  // Rewards layout
  const rewardContainer = document.getElementById("feedback-rewards-list");
  rewardContainer.innerHTML = "";

  if (xpEarned > 0) {
    rewardContainer.innerHTML += `
      <div class="reward-pill">+${xpEarned} XP 🌟</div>
    `;
  }
  
  if (quizScore === 5 && success) {
    rewardContainer.innerHTML += `
      <div class="reward-pill badge-reward">Crown Badge 👑</div>
    `;
  }

  saveState();
  showView("feedback-view");
}
