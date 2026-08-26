// ==================================================================
// نظام التطور الشخصي — بدون أي اعتماد على الإنترنت لغير خط Cairo
// ==================================================================

// ---------- مكتبة أيقونات SVG مدمجة ----------
const ICON_SVGS = {
  bars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  xmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  'chevron-right': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9,6 15,12 9,18"/></svg>',
  'chevron-left': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15,6 9,12 15,18"/></svg>',
  ellipsis: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>',
  house: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z"/></svg>',
  'circle-check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="8,12.5 11,15.5 16,9"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="20" x2="5" y2="12"/><line x1="12" y1="20" x2="12" y2="6"/><line x1="19" y1="20" x2="19" y2="15"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12 C5 6 19 6 22 12 C19 18 5 18 2 12 Z"/><circle cx="12" cy="12" r="3"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4 H17 V9 A5 5 0 0 1 7 9 Z"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="8" y1="20" x2="16" y2="20"/><path d="M7 5 H3 V8 A4 4 0 0 0 7 12"/><path d="M17 5 H21 V8 A4 4 0 0 0 17 12"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3 H18 V21 L12 16 L6 21 Z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7" y2="7"/><line x1="17" y1="17" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="7" y2="17"/><line x1="17" y1="7" x2="19.1" y2="4.9"/></svg>',
  fire: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2 C9 6 6 9 6 13 A6 6 0 0 0 18 13 C18 10 16 9 15 7 C15 9 13 9 13 7 C13 5 12 3 12 2 Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="4,12 9,17 20,6"/></svg>',
  'book-open': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6 C10 4.5 6 4 4 4.5 V18 C6 17.5 10 18 12 19.5 C14 18 18 17.5 20 18 V4.5 C18 4 14 4.5 12 6 Z"/><line x1="12" y1="6" x2="12" y2="19.5"/></svg>',
  dumbbell: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2"/><rect x="1.5" y="9" width="3" height="6" rx="1"/><rect x="19.5" y="9" width="3" height="6" rx="1"/><rect x="6" y="7" width="2.6" height="10" rx="1"/><rect x="15.4" y="7" width="2.6" height="10" rx="1"/></svg>',
  'comment-dots': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5 H20 V16 H9 L5 20 V16 H4 Z"/><circle cx="9" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10.5" r="1" fill="currentColor" stroke="none"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 L4 16 L15 5 L19 9 L8 20 Z"/><line x1="13" y1="7" x2="17" y2="11"/></svg>',
  droplet: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 3 C15 8 18 11.5 18 15 A6 6 0 0 1 6 15 C6 11.5 9 8 12 3 Z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20 14.5 A8.5 8.5 0 1 1 9.5 4 A7 7 0 0 0 20 14.5 Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 20 C6 16 3 12.5 3 9 A4.5 4.5 0 0 1 12 7 A4.5 4.5 0 0 1 21 9 C21 12.5 18 16 12 20 Z"/></svg>',
  utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="2" x2="6" y2="22"/><line x1="3" y1="2" x2="3" y2="9"/><line x1="9" y1="2" x2="9" y2="9"/><path d="M3 9 C3 11 9 11 9 9"/><path d="M18 2 C15 2 15 8 18 9 V22"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18 V8 A2 2 0 0 1 5 6 H19 A2 2 0 0 1 21 8 V18"/><line x1="3" y1="14" x2="21" y2="14"/><rect x="5" y="9" width="6" height="4" rx="1"/><line x1="3" y1="18" x2="3" y2="21"/><line x1="21" y1="18" x2="21" y2="21"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="8,6 3,12 8,18"/><polyline points="16,6 21,12 16,18"/></svg>',
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,12 7,12 9,6 13,18 15,12 22,12"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5 Z"/></svg>',
  gem: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 3 H18 L22 9 L12 21 L2 9 Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="6.6" y2="6.6"/><line x1="17.4" y1="17.4" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="6.6" y2="17.4"/><line x1="17.4" y1="6.6" x2="19.1" y2="4.9"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10 A6 6 0 0 1 18 10 C18 14 19.5 15.5 20 16.5 H4 C4.5 15.5 6 14 6 10 Z"/><path d="M10 19 A2 2 0 0 0 14 19"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7 H19 L18 21 H6 Z"/><line x1="9" y1="10" x2="9" y2="18"/><line x1="15" y1="10" x2="15" y2="18"/><path d="M9 7 V4 H15 V7"/><line x1="3" y1="7" x2="21" y2="7"/></svg>',
  'square-plus': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
  'trend-up': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,17 9,11 13,15 21,6"/><polyline points="15,6 21,6 21,12"/></svg>',
  'trend-down': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,7 9,13 13,9 21,18"/><polyline points="15,18 21,18 21,12"/></svg>',
};

function iconHtml(name){ return ICON_SVGS[name] || ''; }
function mountIcons(root=document){
  root.querySelectorAll('[data-icon]').forEach(el=>{ el.innerHTML = iconHtml(el.dataset.icon); });
}

const STORAGE_KEY = 'pe_state_v1';
const THEME_KEY = 'pe_theme_v1';
const arabicMonths = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const arabicWeekdays = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
function toArabicNum(n){ return String(n); }

// ---------- أدوات التاريخ ----------
function pad(n){ return n < 10 ? '0'+n : ''+n; }
function dateKey(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function todayDate(){ const d = new Date(); d.setHours(0,0,0,0); return d; }
function todayKey(){ return dateKey(todayDate()); }

// ---------- الحالة ----------
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      const s = JSON.parse(raw);
      if(!s.notifications) s.notifications = [];
      if(!s.unlockedAchievements) s.unlockedAchievements = [];
      if(!s.goalNotifDates) s.goalNotifDates = [];
      return s;
    }
  }catch(e){}
  return { createdAt: todayKey(), habits: [], logs: {}, notifications: [], unlockedAchievements: [], goalNotifDates: [] };
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
let state = loadState();

function ensureTodayLog(){
  const key = todayKey();
  if(!state.logs[key]) state.logs[key] = { done: {}, total: state.habits.length };
  else state.logs[key].total = state.habits.length;
  return state.logs[key];
}

function addHabit(name, icon, color, time){
  state.habits.push({ id: 'h'+Date.now(), name, icon, color, time });
  saveState();
}
function deleteHabit(id){
  state.habits = state.habits.filter(h => h.id !== id);
  const t = ensureTodayLog();
  delete t.done[id];
  saveState();
}
function toggleHabit(id){
  const log = ensureTodayLog();
  log.done[id] = !log.done[id];
  saveState();
  checkDailyGoalNotification();
}

function computeStreaks(){
  const start = new Date(state.createdAt);
  const end = todayDate();
  let run = 0, longest = 0, goalDays = 0;
  for(let d = new Date(start); d <= end; d.setDate(d.getDate()+1)){
    const key = dateKey(d);
    const log = state.logs[key];
    const doneCount = log ? Object.values(log.done).filter(Boolean).length : 0;
    const total = log ? log.total : 0;
    const complete = total > 0 && doneCount >= total;
    if(complete){ run++; goalDays++; longest = Math.max(longest, run); }
    else { run = 0; }
  }
  return { current: run, longest, goalDays };
}
function totalCompletions(){
  let n = 0;
  Object.values(state.logs).forEach(log=>{ n += Object.values(log.done).filter(Boolean).length; });
  return n;
}
function pointsInRange(days){
  const end = todayDate();
  const start = new Date(end);
  start.setDate(start.getDate() - (days-1));
  let pts = 0;
  for(let d = new Date(start); d <= end; d.setDate(d.getDate()+1)){
    const log = state.logs[dateKey(d)];
    if(log) pts += Object.values(log.done).filter(Boolean).length * 10;
  }
  return pts;
}
function totalPoints(){
  let pts = 0;
  Object.values(state.logs).forEach(log=>{ pts += Object.values(log.done).filter(Boolean).length * 10; });
  return pts;
}
function dayRate(key){
  const log = state.logs[key];
  if(!log || !log.total) return null;
  return Math.round((Object.values(log.done).filter(Boolean).length / log.total) * 100);
}

// ==================================================================
// الإشعارات — نظام حقيقي مبني على أحداث فعلية بالتطبيق
// ==================================================================
function pushNotification(text){
  state.notifications.unshift({ text, time: new Date().toISOString(), read:false });
  state.notifications = state.notifications.slice(0, 30);
  saveState();
}
function checkDailyGoalNotification(){
  if(state.habits.length === 0) return;
  const log = state.logs[todayKey()];
  if(!log) return;
  const done = Object.values(log.done).filter(Boolean).length;
  if(done >= state.habits.length && !state.goalNotifDates.includes(todayKey())){
    state.goalNotifDates.push(todayKey());
    pushNotification('أنجزت هدفك اليومي بالكامل! 🎉 استمر هيك');
    saveState();
  }
}
function checkAchievementNotifications(){
  const streaks = computeStreaks();
  const total = totalCompletions();
  const unlocked = {
    week7: streaks.longest >= 7,
    goals10: streaks.goalDays >= 10,
    streak10: streaks.longest >= 10,
    habits20: total >= 20,
  };
  const names = { week7:'أسبوع منتج', goals10:'مركز الهدف', streak10:'لا تكسر السلسلة', habits20:'منضبط' };
  let changed = false;
  Object.keys(unlocked).forEach(key=>{
    if(unlocked[key] && !state.unlockedAchievements.includes(key)){
      state.unlockedAchievements.push(key);
      pushNotification(`فتحت إنجاز جديد: ${names[key]} 🏆`);
      changed = true;
    }
  });
  if(changed) saveState();
  return unlocked;
}
function timeAgo(iso){
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs/60000);
  if(mins < 1) return 'الآن';
  if(mins < 60) return `قبل ${mins} دقيقة`;
  const hrs = Math.floor(mins/60);
  if(hrs < 24) return `قبل ${hrs} ساعة`;
  const days = Math.floor(hrs/24);
  return `قبل ${days} يوم`;
}
function renderNotifications(){
  const list = document.getElementById('notifList');
  const dot = document.getElementById('notifDot');
  const unread = state.notifications.filter(n=>!n.read).length;
  dot.style.display = unread > 0 ? 'block' : 'none';

  if(state.notifications.length === 0){
    list.innerHTML = '<div class="notif-empty">لسا ما في إشعارات. لما تحقق عاداتك أو تفتح إنجاز رح تظهر هون 🔔</div>';
    return;
  }
  list.innerHTML = state.notifications.map(n => `
    <div class="notif-item">${escapeHtml(n.text)}<span class="notif-time">${timeAgo(n.time)}</span></div>
  `).join('');
}
function openNotifPanel(){
  document.getElementById('notifPanel').classList.add('open');
  document.getElementById('notifOverlay').classList.add('open');
  state.notifications.forEach(n => n.read = true);
  saveState();
  renderNotifications();
}
function closeNotifPanel(){
  document.getElementById('notifPanel').classList.remove('open');
  document.getElementById('notifOverlay').classList.remove('open');
}

// ==================================================================
// بطاقات الإحصائيات
// ==================================================================
function renderStats(){
  ensureTodayLog();
  const streaks = computeStreaks();
  const todayLog = state.logs[todayKey()];
  const doneToday = todayLog ? Object.values(todayLog.done).filter(Boolean).length : 0;
  const totalToday = state.habits.length;
  const rate = totalToday ? Math.round((doneToday/totalToday)*100) : 0;

  document.getElementById('statStreak').textContent = toArabicNum(streaks.current);
  document.getElementById('statStreakSub').textContent = `أطول سلسلة: ${toArabicNum(streaks.longest)} يوم`;
  document.getElementById('statCompletion').textContent = toArabicNum(rate) + '%';
  document.getElementById('statPoints').textContent = toArabicNum(totalPoints());
  document.getElementById('statPointsSub').textContent = `+${toArabicNum(pointsInRange(7))} نقطة هذا الأسبوع`;
  document.getElementById('statGoal').textContent = `${toArabicNum(doneToday)}/${toArabicNum(totalToday)}`;
}

// ==================================================================
// قائمة عادات اليوم
// ==================================================================
function renderHabits(){
  const list = document.getElementById('habitList');
  const empty = document.getElementById('habitsEmpty');
  const chip = document.getElementById('habitsChip');
  const todayLog = ensureTodayLog();

  list.innerHTML = '';
  if(state.habits.length === 0){
    empty.style.display = 'flex';
    list.style.display = 'none';
    chip.textContent = '0/0 مكتملة';
    return;
  }
  empty.style.display = 'none';
  list.style.display = 'flex';

  let done = 0;
  state.habits.forEach(h=>{
    const isDone = !!todayLog.done[h.id];
    if(isDone) done++;
    const li = document.createElement('li');
    li.className = 'habit-item';
    li.innerHTML = `
      <div class="habit-icon ${h.color}">${iconHtml(h.icon)}</div>
      <div class="habit-text"><span class="habit-name">${escapeHtml(h.name)}</span><span class="habit-time">${h.time}</span></div>
      <button class="habit-status ${isDone?'done':'pending'}">${isDone?iconHtml('check'):''}</button>
      <button class="habit-delete">${iconHtml('trash')}</button>
    `;
    li.querySelector('.habit-status').addEventListener('click', ()=>{ toggleHabit(h.id); renderAll(); });
    li.querySelector('.habit-delete').addEventListener('click', ()=>{
      if(confirm(`حذف عادة "${h.name}"؟`)){ deleteHabit(h.id); renderAll(); }
    });
    list.appendChild(li);
  });

  chip.textContent = `${toArabicNum(done)}/${toArabicNum(state.habits.length)} مكتملة`;
}
function escapeHtml(s){ const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

// ==================================================================
// رسم بياني مرسوم يدويًا على canvas (بدون أي مكتبة خارجية)
// المهم هون: نثبّت حجم الـ canvas بالـ CSS (style.width/height) بشكل صريح
// حتى ما يتمدد لحجم بكسلات الشاشة الحقيقية (اللي كان يكسر الصفحة كلها)
// ==================================================================
function setupCanvasDPR(canvas, cssW, cssH){
  const dpr = window.devicePixelRatio || 1;
  const w = cssW || canvas.clientWidth || 300;
  const h = cssH || canvas.clientHeight || 150;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function buildRangeSeries(range){
  const end = todayDate();
  let days;
  if(range === '7') days = 7;
  else if(range === '30') days = 30;
  else if(range === '90') days = 90;
  else {
    const start = new Date(state.createdAt);
    days = Math.max(1, Math.round((end - start) / 86400000) + 1);
  }
  const labels = [], values = [];
  for(let i = days-1; i >= 0; i--){
    const d = new Date(end);
    d.setDate(d.getDate() - i);
    const key = dateKey(d);
    labels.push(`${toArabicNum(d.getDate())} ${arabicMonths[d.getMonth()].slice(0,4)}`);
    const rate = dayRate(key);
    values.push(rate === null ? 0 : rate);
  }
  return { labels, values };
}

function getCSSColor(varName){
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

function drawLineChart(canvas, labels, values){
  const wrap = canvas.parentElement;
  const rect = wrap.getBoundingClientRect();
  const { ctx, w, h } = setupCanvasDPR(canvas, rect.width, rect.height);
  ctx.clearRect(0, 0, w, h);

  const padL = 30, padR = 6, padT = 14, padB = 20;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const gridColor = document.documentElement.dataset.theme === 'light' ? 'rgba(20,22,40,0.08)' : 'rgba(255,255,255,0.055)';
  const labelColor = getCSSColor('--text-faint') || '#55586a';

  ctx.font = '10px Cairo, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif';
  ctx.fillStyle = labelColor;
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  [0,25,50,75,100].forEach(v=>{
    const y = padT + plotH - (v/100)*plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillText(v+'%', 2, y+3);
  });

  const maxLabels = 6;
  const step = Math.max(1, Math.ceil(labels.length / maxLabels));
  ctx.textAlign = 'center';
  labels.forEach((lab, i)=>{
    if(i % step !== 0 && i !== labels.length-1) return;
    const x = padL + (labels.length===1 ? plotW/2 : (i/(labels.length-1))*plotW);
    ctx.fillText(lab, x, h - 4);
  });

  if(values.length === 0) return;

  const pts = values.map((v,i)=>({
    x: padL + (values.length===1 ? plotW/2 : (i/(values.length-1))*plotW),
    y: padT + plotH - (Math.max(0,Math.min(100,v))/100)*plotH
  }));

  const grad = ctx.createLinearGradient(0, padT, 0, padT+plotH);
  grad.addColorStop(0, 'rgba(155,107,250,0.42)');
  grad.addColorStop(1, 'rgba(155,107,250,0)');

  function smoothPath(){
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for(let i=1;i<pts.length;i++){
      const xc = (pts[i].x + pts[i-1].x)/2;
      const yc = (pts[i].y + pts[i-1].y)/2;
      ctx.quadraticCurveTo(pts[i-1].x, pts[i-1].y, xc, yc);
    }
    ctx.lineTo(pts[pts.length-1].x, pts[pts.length-1].y);
  }

  smoothPath();
  ctx.lineTo(pts[pts.length-1].x, padT+plotH);
  ctx.lineTo(pts[0].x, padT+plotH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.save();
  ctx.shadowColor = 'rgba(178,140,255,0.85)';
  ctx.shadowBlur = 10;
  smoothPath();
  ctx.strokeStyle = '#b28cff';
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  const last = pts[pts.length-1];
  ctx.save();
  ctx.shadowColor = 'rgba(178,140,255,0.9)';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(last.x, last.y, 4.2, 0, Math.PI*2);
  ctx.fillStyle = '#b28cff';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
  ctx.restore();
}

function drawRing(canvas, percent){
  const wrap = canvas.parentElement;
  const rect = wrap.getBoundingClientRect();
  const { ctx, w, h } = setupCanvasDPR(canvas, rect.width, rect.height);
  ctx.clearRect(0,0,w,h);
  const cx = w/2, cy = h/2, r = Math.min(w,h)/2 - 8;

  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI*2);
  ctx.strokeStyle = document.documentElement.dataset.theme === 'light' ? '#e4e6f0' : '#1a1c29';
  ctx.lineWidth = 11;
  ctx.stroke();

  if(percent > 0){
    ctx.save();
    ctx.shadowColor = 'rgba(155,107,250,0.7)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    const start = -Math.PI/2;
    const end = start + (percent/100)*Math.PI*2;
    ctx.arc(cx, cy, r, start, end);
    ctx.strokeStyle = '#9b6bfa';
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.restore();
  }
}

function renderChart(range){
  const hasData = state.habits.length > 0 && Object.keys(state.logs).length > 0;
  document.getElementById('chartEmpty').style.display = hasData ? 'none' : 'flex';
  document.getElementById('chartBadge').style.display = hasData ? 'flex' : 'none';
  document.getElementById('progressChart').style.opacity = hasData ? '1' : '0';
  if(!hasData) return;

  const { labels, values } = buildRangeSeries(range);
  drawLineChart(document.getElementById('progressChart'), labels, values);

  document.getElementById('badgeDate').textContent = labels[labels.length-1];
  document.getElementById('badgeValue').innerHTML = '<i class="dot"></i> ' + values[values.length-1] + '%';
}

document.querySelectorAll('.range-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.range-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderChart(btn.dataset.range);
  });
});

// ==================================================================
// حلقة معدل الاستمرارية
// ==================================================================
function averageRate(daysBack, offset=0){
  const end = todayDate();
  end.setDate(end.getDate() - offset);
  let sum = 0, count = 0;
  for(let i=0; i<daysBack; i++){
    const d = new Date(end);
    d.setDate(d.getDate() - i);
    if(d < new Date(state.createdAt)) continue;
    const r = dayRate(dateKey(d));
    sum += (r === null ? 0 : r);
    count++;
  }
  return count ? Math.round(sum / count) : 0;
}

function renderRing(){
  const rate7 = averageRate(7);
  const ratePrev7 = averageRate(7, 7);

  document.getElementById('ringValue').textContent = toArabicNum(rate7) + '%';
  drawRing(document.getElementById('ringChart'), rate7);

  const diff = rate7 - ratePrev7;
  const changeEl = document.getElementById('quickChange');
  const noteEl = document.getElementById('quickNote');

  if(state.habits.length === 0){
    changeEl.textContent = '0%';
    changeEl.style.color = 'var(--text-dim)';
    noteEl.textContent = 'ضيف عاداتك وابدأ 🌱';
  } else {
    const sign = diff >= 0 ? '+' : '';
    changeEl.innerHTML = `${sign}${toArabicNum(Math.abs(diff))}% <span class="icon" style="font-size:15px">${iconHtml(diff>=0?'trend-up':'trend-down')}</span>`;
    changeEl.style.color = diff >= 0 ? 'var(--green)' : '#f87171';
    noteEl.textContent = diff > 0 ? 'تحسن رائع! 👍' : (diff < 0 ? 'ركّز أكتر هالأسبوع 💪' : 'ثابت متل الصخرة 🪨');
  }
}

// ==================================================================
// التقويم — الخلايا الشهرية مبنية بترتيب Sunday→Saturday منطقيًا،
// وقبل العرض نعكس كل أسبوع (صف من 7) حتى يتوافق مع container مضبوط LTR،
// فيطلع بصريًا "الأحد" أول عمود من اليمين متل النسخة الأصلية بالضبط.
// ==================================================================
let calDate = todayDate();
calDate.setDate(1);

function renderCalendar(){
  const grid = document.getElementById('calGrid');
  document.getElementById('calMonthLabel').textContent = `${arabicMonths[calDate.getMonth()]} ${toArabicNum(calDate.getFullYear())}`;

  const firstDay = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(calDate.getFullYear(), calDate.getMonth()+1, 0).getDate();
  const daysInPrevMonth = new Date(calDate.getFullYear(), calDate.getMonth(), 0).getDate();
  const today = todayDate();

  const cells = [];

  for(let i = startOffset-1; i >= 0; i--){
    cells.push(buildDayCell(toArabicNum(daysInPrevMonth - i), true, false, false, null));
  }
  for(let d = 1; d <= daysInMonth; d++){
    const dateObj = new Date(calDate.getFullYear(), calDate.getMonth(), d);
    const key = dateKey(dateObj);
    const isToday = dateObj.getTime() === today.getTime();
    const isFuture = dateObj > today;
    const rate = (!isToday && !isFuture) ? dayRate(key) : null;
    cells.push(buildDayCell(toArabicNum(d), false, isToday, isFuture, rate));
  }
  const totalCells = startOffset + daysInMonth;
  const remaining = (7 - (totalCells % 7)) % 7;
  for(let d = 1; d <= remaining; d++){
    cells.push(buildDayCell(toArabicNum(d), true, false, false, null));
  }

  // نعكس كل صف أسبوعي (7 خلايا) حتى يطلع "الأحد" أول عمود من اليمين
  const rows = [];
  for(let i=0; i<cells.length; i+=7){
    rows.push(cells.slice(i, i+7).reverse());
  }
  grid.innerHTML = '';
  rows.forEach(row => row.forEach(cell => grid.appendChild(cell)));
}

function buildDayCell(label, muted, isToday, isFuture, rate){
  const cell = document.createElement('div');
  cell.className = 'cal-day' + (muted ? ' muted' : '') + (isToday ? ' today' : '');
  const num = document.createElement('span');
  num.textContent = label;
  cell.appendChild(num);
  if(!muted && !isToday && !isFuture && rate !== null){
    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'cal-dots';
    const dot = document.createElement('span');
    dot.className = 'dot ' + (rate >= 80 ? 'excellent' : rate >= 50 ? 'good' : rate > 0 ? 'medium' : 'none');
    dotsWrap.appendChild(dot);
    cell.appendChild(dotsWrap);
  }
  return cell;
}

document.getElementById('calPrev').addEventListener('click', ()=>{ calDate.setMonth(calDate.getMonth()-1); renderCalendar(); });
document.getElementById('calNext').addEventListener('click', ()=>{ calDate.setMonth(calDate.getMonth()+1); renderCalendar(); });

// ==================================================================
// الإنجازات
// ==================================================================
function renderAchievements(){
  const unlocked = checkAchievementNotifications();
  document.querySelectorAll('.badge').forEach(b=>{
    b.classList.toggle('locked', !unlocked[b.dataset.key]);
  });
}

// ==================================================================
// التاريخ الحالي بالعربي
// ==================================================================
function renderDate(){
  const d = new Date();
  const el = document.getElementById('today-date');
  if(el) el.textContent = `${arabicWeekdays[d.getDay()]}، ${toArabicNum(d.getDate())} ${arabicMonths[d.getMonth()]} ${toArabicNum(d.getFullYear())}`;
}

// ==================================================================
// نافذة إضافة عادة
// ==================================================================
const iconOptions = [
  {icon:'book-open', color:'blue'}, {icon:'dumbbell', color:'purple'}, {icon:'target', color:'teal'},
  {icon:'comment-dots', color:'orange'}, {icon:'pen', color:'pink'}, {icon:'droplet', color:'cyan'},
  {icon:'moon', color:'purple'}, {icon:'heart', color:'pink'}, {icon:'utensils', color:'green'},
  {icon:'bed', color:'blue'}, {icon:'code', color:'cyan'}, {icon:'activity', color:'orange'},
];
let selectedIcon = iconOptions[0];
let selectedTime = 'صباحاً';

function buildIconPicker(){
  const wrap = document.getElementById('iconPicker');
  wrap.innerHTML = '';
  iconOptions.forEach((opt, idx)=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-opt' + (idx===0 ? ' selected' : '');
    btn.innerHTML = iconHtml(opt.icon);
    btn.addEventListener('click', ()=>{
      selectedIcon = opt;
      wrap.querySelectorAll('.icon-opt').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    wrap.appendChild(btn);
  });
}

function openModal(){
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('habitNameInput').value = '';
  document.getElementById('habitNameInput').focus();
}
function closeModal(){ document.getElementById('modalOverlay').classList.remove('open'); }

document.getElementById('openAddHabitInline').addEventListener('click', openModal);
document.getElementById('openAddHabitDrawer').addEventListener('click', ()=>{ closeDrawer(); openModal(); });
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', (e)=>{ if(e.target.id==='modalOverlay') closeModal(); });

document.querySelectorAll('.time-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.time-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    selectedTime = btn.dataset.time;
  });
});

document.getElementById('saveHabitBtn').addEventListener('click', ()=>{
  const name = document.getElementById('habitNameInput').value.trim();
  if(!name){ document.getElementById('habitNameInput').focus(); return; }
  addHabit(name, selectedIcon.icon, selectedIcon.color, selectedTime);
  closeModal();
  renderAll();
});

// ==================================================================
// القائمة الجانبية + التابات + الإشعارات
// ==================================================================
function openDrawer(){
  document.getElementById('drawer').classList.add('open');
  document.getElementById('drawerOverlay').classList.add('open');
}
function closeDrawer(){
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
}
document.getElementById('menuBtn').addEventListener('click', openDrawer);
document.getElementById('drawerClose').addEventListener('click', closeDrawer);
document.getElementById('drawerOverlay').addEventListener('click', closeDrawer);
document.getElementById('moreBtn').addEventListener('click', openDrawer);

document.getElementById('bellBtn').addEventListener('click', (e)=>{
  e.stopPropagation();
  const panel = document.getElementById('notifPanel');
  if(panel.classList.contains('open')) closeNotifPanel();
  else openNotifPanel();
});
document.getElementById('notifOverlay').addEventListener('click', closeNotifPanel);

// ==================================================================
// الوضع الداكن/الفاتح — تبديل حقيقي مع حفظ الاختيار
// ==================================================================
function applyTheme(mode){
  document.documentElement.dataset.theme = mode;
  localStorage.setItem(THEME_KEY, mode);
  const iconHost = document.querySelector('#themeBtn .icon');
  iconHost.dataset.icon = mode === 'light' ? 'sun' : 'moon';
  mountIcons(document.getElementById('themeBtn'));
  // نعيد رسم الكانفاسات لأن ألوان الشبكة/الحلقة بتختلف بين الوضعين
  const activeRange = document.querySelector('.range-btn.active')?.dataset.range || '7';
  renderChart(activeRange);
  renderRing();
}
document.getElementById('themeBtn').addEventListener('click', ()=>{
  const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme(current === 'light' ? 'dark' : 'light');
});

// ==================================================================
// التشغيل
// ==================================================================
function renderAll(){
  renderDate();
  renderStats();
  renderHabits();
  const activeRange = document.querySelector('.range-btn.active')?.dataset.range || '7';
  renderChart(activeRange);
  renderRing();
  renderCalendar();
  renderAchievements();
  renderNotifications();
}

// تطبيق الثيم المحفوظ قبل أي رسم
const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
document.documentElement.dataset.theme = savedTheme;
document.querySelector('#themeBtn .icon').dataset.icon = savedTheme === 'light' ? 'sun' : 'moon';

mountIcons();
buildIconPicker();
renderAll();

let resizeTimer;
window.addEventListener('resize', ()=>{
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(()=>{
    const activeRange = document.querySelector('.range-btn.active')?.dataset.range || '7';
    renderChart(activeRange);
    renderRing();
  }, 150);
});
