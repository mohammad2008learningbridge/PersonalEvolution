// ==================================================================
// نظام التطور الشخصي — منطق البيانات (يبدأ من الصفر ويتراكم فعليًا)
// ==================================================================

const STORAGE_KEY = 'pe_state_v1';
const arabicMonths = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const arabicWeekdays = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const arabicDigits = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];

function toArabicNum(n){
  return String(n).replace(/[0-9]/g, d => arabicDigits[d]);
}

// ---------- أدوات التاريخ ----------
function pad(n){ return n < 10 ? '0'+n : ''+n; }
function dateKey(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function todayDate(){ const d = new Date(); d.setHours(0,0,0,0); return d; }
function todayKey(){ return dateKey(todayDate()); }

// ---------- الحالة ----------
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return { createdAt: todayKey(), habits: [], logs: {} };
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

let state = loadState();

function ensureTodayLog(){
  const key = todayKey();
  if(!state.logs[key]) state.logs[key] = { done: {}, total: state.habits.length };
  else state.logs[key].total = state.habits.length; // يحدّث العدد إذا انضافت عادة اليوم
  return state.logs[key];
}

// ---------- إدارة العادات ----------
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
}

// ---------- الحسابات ----------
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
  Object.values(state.logs).forEach(log=>{
    n += Object.values(log.done).filter(Boolean).length;
  });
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
  Object.values(state.logs).forEach(log=>{
    pts += Object.values(log.done).filter(Boolean).length * 10;
  });
  return pts;
}

function dayRate(key){
  const log = state.logs[key];
  if(!log || !log.total) return null;
  return Math.round((Object.values(log.done).filter(Boolean).length / log.total) * 100);
}

// ==================================================================
// الواجهة — بطاقات الإحصائيات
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
    chip.textContent = '٠/٠ مكتملة';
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
      <div class="habit-icon ${h.color}"><i class="fa-solid ${h.icon}"></i></div>
      <div class="habit-text"><span class="habit-name">${escapeHtml(h.name)}</span><span class="habit-time">${h.time}</span></div>
      <button class="habit-status ${isDone?'done':'pending'}">${isDone?'<i class="fa-solid fa-check"></i>':''}</button>
      <button class="habit-delete"><i class="fa-solid fa-trash"></i></button>
    `;
    li.querySelector('.habit-status').addEventListener('click', ()=>{
      toggleHabit(h.id);
      renderAll();
    });
    li.querySelector('.habit-delete').addEventListener('click', ()=>{
      if(confirm(`حذف عادة "${h.name}"؟`)){
        deleteHabit(h.id);
        renderAll();
      }
    });
    list.appendChild(li);
  });

  chip.textContent = `${toArabicNum(done)}/${toArabicNum(state.habits.length)} مكتملة`;
}

function escapeHtml(s){
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

// ==================================================================
// الرسم البياني للاستمرارية
// ==================================================================
let progressChart;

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

function renderChart(range){
  const hasData = state.habits.length > 0 && Object.keys(state.logs).length > 0;
  document.getElementById('chartEmpty').style.display = hasData ? 'none' : 'flex';
  document.getElementById('chartBadge').style.display = hasData ? 'flex' : 'none';
  document.getElementById('progressChart').style.opacity = hasData ? '1' : '0';

  const { labels, values } = buildRangeSeries(range);
  const ctx = document.getElementById('progressChart').getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 220);
  gradient.addColorStop(0, 'rgba(155,107,250,0.45)');
  gradient.addColorStop(1, 'rgba(155,107,250,0)');

  if(progressChart) progressChart.destroy();
  progressChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: values,
        borderColor: '#b28cff',
        borderWidth: 3,
        backgroundColor: gradient,
        fill: true,
        tension: 0.45,
        pointRadius: (c) => c.dataIndex === values.length - 1 ? 5 : 0,
        pointBackgroundColor: '#b28cff',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display:false }, tooltip:{
        backgroundColor:'#181a26', titleColor:'#fff', bodyColor:'#c9c9d6',
        borderColor:'rgba(155,107,250,0.4)', borderWidth:1, padding:9,
        callbacks:{ label:(c)=> ' ' + c.parsed.y + '%' }
      }},
      scales:{
        x:{ grid:{display:false}, ticks:{ color:'#55586a', font:{family:'Cairo', size:10}, maxRotation:0, autoSkip:true, maxTicksLimit:7 } },
        y:{ min:0, max:100, ticks:{ stepSize:25, color:'#55586a', callback:(v)=>v+'%', font:{family:'Cairo', size:10} },
            grid:{ color:'rgba(255,255,255,0.05)' } }
      }
    }
  });

  if(labels.length){
    document.getElementById('badgeDate').textContent = labels[labels.length-1];
    document.getElementById('badgeValue').innerHTML = '<i class="dot"></i> ' + values[values.length-1] + '%';
  }
}

document.querySelectorAll('.range-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.range-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderChart(btn.dataset.range);
  });
});

// ==================================================================
// حلقة معدل الاستمرارية + المقارنة الأسبوعية
// ==================================================================
let ringChart;
function renderRing(){
  const rate7 = averageRate(7);
  const rate14to7 = averageRate(14, 7); // الأسبوع اللي قبل

  document.getElementById('ringValue').textContent = toArabicNum(rate7) + '%';
  const diff = rate7 - rate14to7;
  const changeEl = document.getElementById('quickChange');
  const noteEl = document.getElementById('quickNote');

  if(state.habits.length === 0){
    changeEl.innerHTML = '٠%';
    changeEl.style.color = 'var(--text-dim)';
    noteEl.textContent = 'ضيف عاداتك وابدأ 🌱';
  } else {
    const sign = diff >= 0 ? '+' : '';
    changeEl.innerHTML = `${sign}${toArabicNum(Math.abs(diff))}% <i class="fa-solid ${diff>=0?'fa-arrow-trend-up':'fa-arrow-trend-down'}"></i>`;
    changeEl.style.color = diff >= 0 ? 'var(--green)' : '#f87171';
    noteEl.textContent = diff > 0 ? 'تحسن رائع! 👍' : (diff < 0 ? 'ركّز أكتر هالأسبوع 💪' : 'ثابت متل الصخرة 🪨');
  }

  const ctx = document.getElementById('ringChart').getContext('2d');
  if(ringChart) ringChart.destroy();
  ringChart = new Chart(ctx, {
    type:'doughnut',
    data:{ datasets:[{ data:[rate7, 100-rate7], backgroundColor:['#9b6bfa','#1a1c29'], borderWidth:0, cutout:'78%' }]},
    options:{ responsive:false, plugins:{ tooltip:{enabled:false}, legend:{display:false} } }
  });
}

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

// ==================================================================
// التقويم
// ==================================================================
let calDate = todayDate();
calDate.setDate(1);

function renderCalendar(){
  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';
  document.getElementById('calMonthLabel').textContent = `${arabicMonths[calDate.getMonth()]} ${calDate.getFullYear()}`;

  const firstDay = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(calDate.getFullYear(), calDate.getMonth()+1, 0).getDate();
  const daysInPrevMonth = new Date(calDate.getFullYear(), calDate.getMonth(), 0).getDate();
  const today = todayDate();

  for(let i = startOffset-1; i >= 0; i--){
    const cell = document.createElement('div');
    cell.className = 'cal-day muted';
    cell.textContent = toArabicNum(daysInPrevMonth - i);
    grid.appendChild(cell);
  }

  for(let d = 1; d <= daysInMonth; d++){
    const dateObj = new Date(calDate.getFullYear(), calDate.getMonth(), d);
    const key = dateKey(dateObj);
    const isToday = dateObj.getTime() === today.getTime();
    const isFuture = dateObj > today;

    const cell = document.createElement('div');
    cell.className = 'cal-day' + (isToday ? ' today' : '');
    const num = document.createElement('span');
    num.textContent = toArabicNum(d);
    cell.appendChild(num);

    if(!isToday && !isFuture){
      const rate = dayRate(key);
      if(rate !== null){
        const dotsWrap = document.createElement('div');
        dotsWrap.className = 'cal-dots';
        const dot = document.createElement('span');
        dot.className = 'dot ' + (rate >= 80 ? 'excellent' : rate >= 50 ? 'good' : rate > 0 ? 'medium' : 'none');
        dotsWrap.appendChild(dot);
        cell.appendChild(dotsWrap);
      }
    }
    grid.appendChild(cell);
  }

  const totalCells = startOffset + daysInMonth;
  const remaining = (7 - (totalCells % 7)) % 7;
  for(let d = 1; d <= remaining; d++){
    const cell = document.createElement('div');
    cell.className = 'cal-day muted';
    cell.textContent = toArabicNum(d);
    grid.appendChild(cell);
  }
}

document.getElementById('calPrev').addEventListener('click', ()=>{
  calDate.setMonth(calDate.getMonth()-1);
  renderCalendar();
});
document.getElementById('calNext').addEventListener('click', ()=>{
  calDate.setMonth(calDate.getMonth()+1);
  renderCalendar();
});

// ==================================================================
// الإنجازات
// ==================================================================
function renderAchievements(){
  const streaks = computeStreaks();
  const total = totalCompletions();
  const unlocked = {
    week7: streaks.longest >= 7,
    goals10: streaks.goalDays >= 10,
    streak10: streaks.longest >= 10,
    habits20: total >= 20,
  };
  document.querySelectorAll('.badge').forEach(b=>{
    const key = b.dataset.key;
    b.classList.toggle('locked', !unlocked[key]);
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
  {icon:'fa-book-open', color:'blue'},
  {icon:'fa-dumbbell', color:'purple'},
  {icon:'fa-bullseye', color:'teal'},
  {icon:'fa-comment-dots', color:'orange'},
  {icon:'fa-pen', color:'pink'},
  {icon:'fa-droplet', color:'cyan'},
  {icon:'fa-moon', color:'purple'},
  {icon:'fa-heart', color:'pink'},
  {icon:'fa-utensils', color:'green'},
  {icon:'fa-bed', color:'blue'},
  {icon:'fa-code', color:'cyan'},
  {icon:'fa-person-running', color:'orange'},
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
    btn.innerHTML = `<i class="fa-solid ${opt.icon}"></i>`;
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
function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
}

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
  if(!name) { document.getElementById('habitNameInput').focus(); return; }
  addHabit(name, selectedIcon.icon, selectedIcon.color, selectedTime);
  closeModal();
  renderAll();
});

// ==================================================================
// القائمة الجانبية + التابات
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

// تبديل الوضع الليلي/النهاري (بصري فقط حاليًا)
document.getElementById('themeBtn').addEventListener('click', function(){
  const icon = this.querySelector('i');
  icon.classList.toggle('fa-sun');
  icon.classList.toggle('fa-moon');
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
}

buildIconPicker();
renderAll();
