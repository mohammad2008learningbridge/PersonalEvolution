// ============ بيانات تجريبية لكل مدى زمني ============
const chartData = {
  "7": {
    labels: ["18 مايو","19 مايو","20 مايو","21 مايو","22 مايو","23 مايو","24 مايو"],
    values: [30, 62, 48, 65, 50, 78, 85]
  },
  "30": {
    labels: ["أسبوع 1","أسبوع 2","أسبوع 3","أسبوع 4"],
    values: [40, 55, 70, 85]
  },
  "90": {
    labels: ["مارس","أبريل","مايو"],
    values: [35, 60, 85]
  },
  "all": {
    labels: ["2024","بداية 2025","الآن"],
    values: [20, 50, 85]
  }
};

let progressChart;

function renderChart(range){
  const ctx = document.getElementById('progressChart').getContext('2d');
  const data = chartData[range];

  const gradient = ctx.createLinearGradient(0, 0, 0, 260);
  gradient.addColorStop(0, 'rgba(155,107,250,0.45)');
  gradient.addColorStop(1, 'rgba(155,107,250,0)');

  if(progressChart) progressChart.destroy();

  progressChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [{
        data: data.values,
        borderColor: '#a78bfa',
        borderWidth: 3,
        backgroundColor: gradient,
        fill: true,
        tension: 0.45,
        pointRadius: (ctxP) => ctxP.dataIndex === data.values.length - 1 ? 5 : 0,
        pointBackgroundColor: '#a78bfa',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: {
        backgroundColor:'#181a26', titleColor:'#fff', bodyColor:'#c9c9d6',
        borderColor:'rgba(155,107,250,0.4)', borderWidth:1, padding:10,
        callbacks:{ label: (c)=> ' ' + c.parsed.y + '%' }
      }},
      scales: {
        x: { grid: { display:false }, ticks: { color:'#55586a', font:{family:'Cairo', size:11} } },
        y: { min:0, max:100, ticks: { stepSize:25, color:'#55586a', callback:(v)=>v+'%', font:{family:'Cairo', size:11} },
             grid: { color:'rgba(255,255,255,0.05)' } }
      }
    }
  });

  document.getElementById('chartBadge').style.display = 'flex';
  document.querySelector('.badge-date').textContent = data.labels[data.labels.length-1];
  document.querySelector('.badge-value').innerHTML = '<i class="dot"></i> ' + data.values[data.values.length-1] + '%';
}

document.querySelectorAll('.range-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.range-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderChart(btn.dataset.range);
  });
});

renderChart('7');

// ============ حلقة معدل الاستمرارية ============
function renderRing(){
  const ctx = document.getElementById('ringChart').getContext('2d');
  new Chart(ctx, {
    type:'doughnut',
    data:{ datasets:[{ data:[85,15], backgroundColor:['#9b6bfa','#1a1c29'], borderWidth:0, cutout:'78%' }]},
    options:{ responsive:false, plugins:{ tooltip:{enabled:false}, legend:{display:false} } }
  });
}
renderRing();

// ============ قائمة العادات (تبديل الحالة) ============
document.querySelectorAll('.habit-status').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const done = btn.classList.toggle('done');
    btn.classList.toggle('pending', !done);
    btn.innerHTML = done ? '<i class="fa-solid fa-check"></i>' : '';
    updateHabitChip();
  });
});
function updateHabitChip(){
  const total = document.querySelectorAll('.habit-item').length;
  const done = document.querySelectorAll('.habit-status.done').length;
  document.querySelector('.chip').textContent = `${done}/${total} مكتملة`;
}

// ============ التقويم ============
const arabicMonths = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
let calDate = new Date(2025, 4, 1); // مايو 2025
const today = new Date(2025, 4, 24);

function renderCalendar(){
  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';
  document.getElementById('calMonthLabel').textContent = `${arabicMonths[calDate.getMonth()]} ${calDate.getFullYear()}`;

  const firstDay = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
  const startOffset = firstDay.getDay(); // 0 = الأحد
  const daysInMonth = new Date(calDate.getFullYear(), calDate.getMonth()+1, 0).getDate();
  const daysInPrevMonth = new Date(calDate.getFullYear(), calDate.getMonth(), 0).getDate();

  const statusColors = ['excellent','good','medium','none'];

  // أيام الشهر السابق (باهتة)
  for(let i=startOffset-1; i>=0; i--){
    const cell = document.createElement('div');
    cell.className = 'cal-day muted';
    cell.textContent = daysInPrevMonth - i;
    grid.appendChild(cell);
  }

  // أيام الشهر الحالي
  for(let d=1; d<=daysInMonth; d++){
    const cell = document.createElement('div');
    const isToday = d === today.getDate() && calDate.getMonth() === today.getMonth() && calDate.getFullYear() === today.getFullYear();
    cell.className = 'cal-day' + (isToday ? ' today' : '');
    const num = document.createElement('span');
    num.textContent = d;
    cell.appendChild(num);

    if(!isToday){
      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'cal-dots';
      const dotCount = 1 + Math.floor(Math.random()*2);
      for(let k=0;k<dotCount;k++){
        const dot = document.createElement('span');
        const status = statusColors[Math.floor(Math.random()*statusColors.length)];
        dot.className = 'dot ' + status;
        dotsWrap.appendChild(dot);
      }
      cell.appendChild(dotsWrap);
    }
    grid.appendChild(cell);
  }

  // إكمال الشبكة بأيام الشهر القادم
  const totalCells = startOffset + daysInMonth;
  const remaining = (7 - (totalCells % 7)) % 7;
  for(let d=1; d<=remaining; d++){
    const cell = document.createElement('div');
    cell.className = 'cal-day muted';
    cell.textContent = d;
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

renderCalendar();
