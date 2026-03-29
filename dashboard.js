/* ============================
   Social Media Analytics Dashboard
   dashboard.js
============================ */

// ── Global Chart.js defaults ──────────────────────────────────────────────────
Chart.defaults.color = '#8892a4';
Chart.defaults.font.family = 'Inter, sans-serif';
Chart.defaults.font.size = 12;

// ── Palette ───────────────────────────────────────────────────────────────────
const COLORS = {
  instagram : '#e1306c',
  twitter   : '#1da1f2',
  facebook  : '#1877f2',
  linkedin  : '#0a66c2',
  accent    : '#6c63ff',
  accent2   : '#00d4aa',
  accent3   : '#ff6b6b',
  accent4   : '#ffd93d',
  gridLine  : 'rgba(42,45,62,0.6)',
};

const PLATFORM_LABELS = ['Instagram', 'Twitter', 'Facebook', 'LinkedIn'];

// ── Months ────────────────────────────────────────────────────────────────────
const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

// ── Helper: gradient fill ─────────────────────────────────────────────────────
function makeGradient(ctx, colorTop, colorBottom = 'transparent') {
  const g = ctx.createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, colorTop);
  g.addColorStop(1, colorBottom);
  return g;
}

// ── Helper: chart default options ────────────────────────────────────────────
function baseOptions(extras = {}) {
  return {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e2130',
        borderColor: '#2a2d3e',
        borderWidth: 1,
        titleColor: '#e2e8f0',
        bodyColor: '#8892a4',
        padding: 12,
        cornerRadius: 10,
      },
    },
    scales: {
      x: {
        grid: { color: COLORS.gridLine },
        border: { display: false },
      },
      y: {
        grid: { color: COLORS.gridLine },
        border: { display: false },
        beginAtZero: false,
      },
    },
    ...extras,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. KPI Counter Animation
// ─────────────────────────────────────────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const target = +el.dataset.target;
    const duration = 1600;
    const step = 16;
    const steps = duration / step;
    let current = 0;

    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = target >= 1_000_000
        ? (current / 1_000_000).toFixed(1) + 'M'
        : target >= 1000
          ? Math.round(current).toLocaleString()
          : Math.round(current);
    }, step);
  });

  // Engagement rate counter
  const engEl = document.getElementById('engagementKpi');
  let eng = 0;
  const engTarget = 6.4;
  const engTimer = setInterval(() => {
    eng += engTarget / (1600 / 16);
    if (eng >= engTarget) { eng = engTarget; clearInterval(engTimer); }
    engEl.textContent = eng.toFixed(1) + '%';
  }, 16);
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Followers Growth Chart
// ─────────────────────────────────────────────────────────────────────────────
let followersChartInstance = null;

function buildFollowersChart(type = 'line') {
  const ctx = document.getElementById('followersChart').getContext('2d');

  if (followersChartInstance) followersChartInstance.destroy();

  const datasets = [
    {
      label: 'Instagram',
      data: [98000,101500,104200,107800,110200,113500,116000,118400,119900,121200,123100,124500],
      borderColor: COLORS.instagram,
      backgroundColor: type === 'line' ? makeGradient(ctx, 'rgba(225,48,108,0.3)', 'rgba(225,48,108,0)') : 'rgba(225,48,108,0.7)',
      fill: type === 'line',
      tension: 0.4,
      pointRadius: type === 'line' ? 4 : 0,
      borderWidth: 2,
    },
    {
      label: 'Twitter',
      data: [72000,73500,75200,76800,78100,79500,81000,82900,84200,85600,86800,87300],
      borderColor: COLORS.twitter,
      backgroundColor: type === 'line' ? makeGradient(ctx, 'rgba(29,161,242,0.25)', 'rgba(29,161,242,0)') : 'rgba(29,161,242,0.7)',
      fill: type === 'line',
      tension: 0.4,
      pointRadius: type === 'line' ? 4 : 0,
      borderWidth: 2,
    },
    {
      label: 'Facebook',
      data: [218000,217200,216500,215800,215200,214600,214200,213900,213700,213800,213700,213800],
      borderColor: COLORS.facebook,
      backgroundColor: type === 'line' ? makeGradient(ctx, 'rgba(24,119,242,0.2)', 'rgba(24,119,242,0)') : 'rgba(24,119,242,0.7)',
      fill: type === 'line',
      tension: 0.4,
      pointRadius: type === 'line' ? 4 : 0,
      borderWidth: 2,
    },
    {
      label: 'LinkedIn',
      data: [32000,33200,34500,35800,37100,38600,40000,41500,42800,43900,44700,45200],
      borderColor: COLORS.linkedin,
      backgroundColor: type === 'line' ? makeGradient(ctx, 'rgba(10,102,194,0.2)', 'rgba(10,102,194,0)') : 'rgba(10,102,194,0.7)',
      fill: type === 'line',
      tension: 0.4,
      pointRadius: type === 'line' ? 4 : 0,
      borderWidth: 2,
    },
  ];

  followersChartInstance = new Chart(ctx, {
    type,
    data: { labels: MONTHS, datasets },
    options: {
      ...baseOptions(),
      plugins: {
        ...baseOptions().plugins,
        legend: {
          display: true,
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            color: '#8892a4',
            font: { size: 12 },
          },
        },
        tooltip: {
          ...baseOptions().plugins.tooltip,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: { grid: { color: COLORS.gridLine }, border: { display: false } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { display: false },
          ticks: { callback: v => v >= 1000 ? (v / 1000) + 'k' : v },
        },
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Engagement Breakdown Donut
// ─────────────────────────────────────────────────────────────────────────────
function buildEngagementDonut() {
  const ctx = document.getElementById('engagementDonut').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Likes', 'Comments', 'Shares', 'Saves'],
      datasets: [{
        data: [42, 18, 25, 15],
        backgroundColor: [COLORS.accent, COLORS.accent2, COLORS.accent4, COLORS.accent3],
        borderColor: '#1e2130',
        borderWidth: 3,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          ...baseOptions().plugins.tooltip,
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed}%`,
          },
        },
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Post Performance Chart
// ─────────────────────────────────────────────────────────────────────────────
function buildPostPerformanceChart() {
  const ctx = document.getElementById('postPerformanceChart').getContext('2d');
  const labels = ['Reels', 'Carousels', 'Static', 'Stories', 'Videos', 'Articles', 'Threads'];
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Impressions',
          data: [145000, 98000, 72000, 130000, 118000, 55000, 86000],
          backgroundColor: 'rgba(108,99,255,0.7)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Engagements',
          data: [21000, 18200, 9800, 14500, 16300, 8200, 11400],
          backgroundColor: 'rgba(0,212,170,0.7)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      ...baseOptions(),
      plugins: {
        ...baseOptions().plugins,
        legend: {
          display: true,
          position: 'top',
          labels: { usePointStyle: true, padding: 16, color: '#8892a4' },
        },
        tooltip: {
          ...baseOptions().plugins.tooltip,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { display: false },
          ticks: { callback: v => v >= 1000 ? (v / 1000) + 'k' : v },
        },
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. Engagement Rate Trend
// ─────────────────────────────────────────────────────────────────────────────
function buildEngagementRateChart() {
  const ctx = document.getElementById('engagementRateChart').getContext('2d');
  const weeks = ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'];
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: weeks,
      datasets: [
        {
          label: 'Instagram',
          data: [5.2, 5.8, 5.5, 6.1, 6.3, 5.9, 6.4, 6.7, 6.2, 6.8, 6.5, 7.0],
          borderColor: COLORS.instagram,
          backgroundColor: 'transparent',
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: COLORS.instagram,
        },
        {
          label: 'Twitter',
          data: [3.1, 3.4, 3.2, 3.6, 3.8, 3.5, 3.9, 4.1, 3.8, 4.2, 4.0, 4.4],
          borderColor: COLORS.twitter,
          backgroundColor: 'transparent',
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: COLORS.twitter,
        },
        {
          label: 'Facebook',
          data: [2.4, 2.2, 2.5, 2.3, 2.6, 2.4, 2.7, 2.5, 2.8, 2.6, 2.9, 2.7],
          borderColor: COLORS.facebook,
          backgroundColor: 'transparent',
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: COLORS.facebook,
        },
        {
          label: 'LinkedIn',
          data: [7.2, 7.8, 7.5, 8.1, 8.5, 8.2, 8.8, 9.0, 8.7, 9.2, 9.0, 9.5],
          borderColor: COLORS.linkedin,
          backgroundColor: 'transparent',
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: COLORS.linkedin,
        },
      ],
    },
    options: {
      ...baseOptions(),
      plugins: {
        ...baseOptions().plugins,
        legend: {
          display: true,
          position: 'top',
          labels: { usePointStyle: true, padding: 16, color: '#8892a4' },
        },
        tooltip: {
          ...baseOptions().plugins.tooltip,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%`,
          },
        },
      },
      scales: {
        x: { grid: { color: COLORS.gridLine }, border: { display: false } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { display: false },
          ticks: { callback: v => v + '%' },
        },
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. Platform Comparison Chart
// ─────────────────────────────────────────────────────────────────────────────
let platformChartInstance = null;

const PLATFORM_DATA = {
  all: {
    datasets: [
      {
        label: 'Reach (k)',
        data: [980, 720, 1140, 340],
        backgroundColor: 'rgba(108,99,255,0.75)',
        borderRadius: 6, borderSkipped: false,
      },
      {
        label: 'Impressions (k)',
        data: [1450, 980, 1820, 520],
        backgroundColor: 'rgba(0,212,170,0.75)',
        borderRadius: 6, borderSkipped: false,
      },
      {
        label: 'Engagements (k)',
        data: [87, 42, 56, 38],
        backgroundColor: 'rgba(255,217,61,0.8)',
        borderRadius: 6, borderSkipped: false,
      },
      {
        label: 'Clicks (k)',
        data: [34, 28, 41, 19],
        backgroundColor: 'rgba(255,107,107,0.75)',
        borderRadius: 6, borderSkipped: false,
      },
    ],
  },
  reach: {
    datasets: [{
      label: 'Reach',
      data: [980000, 720000, 1140000, 340000],
      backgroundColor: [COLORS.instagram, COLORS.twitter, COLORS.facebook, COLORS.linkedin],
      borderRadius: 6, borderSkipped: false,
    }],
  },
  engagement: {
    datasets: [{
      label: 'Engagement Rate %',
      data: [6.8, 4.2, 2.7, 9.5],
      backgroundColor: [COLORS.instagram, COLORS.twitter, COLORS.facebook, COLORS.linkedin],
      borderRadius: 6, borderSkipped: false,
    }],
  },
};

function buildPlatformChart(metric = 'all') {
  const ctx = document.getElementById('platformCompareChart').getContext('2d');
  if (platformChartInstance) platformChartInstance.destroy();

  const data = PLATFORM_DATA[metric];
  const isAllMetrics = metric === 'all';

  platformChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: PLATFORM_LABELS,
      datasets: data.datasets,
    },
    options: {
      ...baseOptions(),
      plugins: {
        ...baseOptions().plugins,
        legend: {
          display: isAllMetrics,
          position: 'top',
          labels: { usePointStyle: true, padding: 16, color: '#8892a4' },
        },
        tooltip: {
          ...baseOptions().plugins.tooltip,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${
              metric === 'engagement'
                ? ctx.parsed.y.toFixed(1) + '%'
                : ctx.parsed.y.toLocaleString()
            }`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: {
          grid: { color: COLORS.gridLine },
          border: { display: false },
          ticks: {
            callback: v => metric === 'engagement'
              ? v + '%'
              : metric === 'reach'
                ? (v >= 1000 ? (v / 1000) + 'k' : v)
                : v + 'k',
          },
        },
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. Top Posts Table
// ─────────────────────────────────────────────────────────────────────────────
const TOP_POSTS = [
  { title: 'Behind the scenes reel — product launch', platform: 'instagram', reach: '148.2K', likes: '12.4K', comments: '1.8K', rate: 9.6, sparkData: [4,6,8,12,9,11,14,13,16] },
  { title: 'Industry insights: Future of AI in 2026',  platform: 'linkedin',  reach: '96.5K',  likes: '8.1K',  comments: '1.2K', rate: 9.2, sparkData: [5,7,9,8,11,10,12,14,15] },
  { title: 'Thread: 10 growth hacks that actually work', platform: 'twitter', reach: '124.0K', likes: '9.8K',  comments: '2.1K', rate: 8.8, sparkData: [3,5,8,7,10,9,12,11,13] },
  { title: 'Product carousel — summer collection drop', platform: 'instagram', reach: '112.3K', likes: '11.2K', comments: '980',  rate: 8.5, sparkData: [6,8,7,9,8,11,10,12,14] },
  { title: 'Facebook Live Q&A session recap',          platform: 'facebook',  reach: '87.6K',  likes: '6.4K',  comments: '3.2K', rate: 7.9, sparkData: [4,5,6,8,7,9,8,10,11] },
  { title: 'LinkedIn article: Building remote teams',  platform: 'linkedin',  reach: '72.1K',  likes: '5.9K',  comments: '890',  rate: 7.4, sparkData: [3,4,5,7,6,8,9,11,10] },
  { title: 'Collab post with @partner_brand',          platform: 'instagram', reach: '134.5K', likes: '10.1K', comments: '1.4K', rate: 7.1, sparkData: [5,6,8,9,7,10,11,10,12] },
];

function buildPostsTable() {
  const tbody = document.getElementById('postsTableBody');
  tbody.innerHTML = TOP_POSTS.map(post => {
    const barWidth = (post.rate / 12 * 100).toFixed(1);
    const platformName = post.platform.charAt(0).toUpperCase() + post.platform.slice(1);
    return `
      <tr>
        <td class="post-title" title="${post.title}">${post.title}</td>
        <td>
          <span class="platform-badge badge-${post.platform}">
            <i class="fab fa-${post.platform === 'twitter' ? 'twitter' : post.platform === 'linkedin' ? 'linkedin-in' : post.platform === 'facebook' ? 'facebook-f' : 'instagram'}"></i>
            ${platformName}
          </span>
        </td>
        <td>${post.reach}</td>
        <td>${post.likes}</td>
        <td>${post.comments}</td>
        <td>
          <div class="eng-bar">
            <div class="eng-bar-fill" style="width:${barWidth}px"></div>
            <span>${post.rate}%</span>
          </div>
        </td>
        <td><canvas class="trend-sparkline" id="spark-${TOP_POSTS.indexOf(post)}"></canvas></td>
      </tr>
    `;
  }).join('');

  // Draw sparklines
  TOP_POSTS.forEach((post, i) => {
    const ctx = document.getElementById(`spark-${i}`).getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: post.sparkData.map(() => ''),
        datasets: [{
          data: post.sparkData,
          borderColor: COLORS.accent2,
          borderWidth: 1.5,
          pointRadius: 0,
          tension: 0.4,
          fill: false,
        }],
      },
      options: {
        responsive: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false },
          y: { display: false },
        },
        animation: false,
      },
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. Audience Demographics
// ─────────────────────────────────────────────────────────────────────────────
function buildDemographicsChart() {
  const ctx = document.getElementById('demographicsChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['13-17', '18-24', '25-34', '35-44', '45-54', '55+'],
      datasets: [{
        label: 'Audience %',
        data: [4, 28, 38, 18, 8, 4],
        backgroundColor: [
          'rgba(108,99,255,0.5)',
          'rgba(108,99,255,0.75)',
          'rgba(108,99,255,1)',
          'rgba(0,212,170,0.75)',
          'rgba(0,212,170,0.5)',
          'rgba(0,212,170,0.3)',
        ],
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      indexAxis: 'y',
      ...baseOptions(),
      plugins: {
        ...baseOptions().plugins,
        tooltip: {
          ...baseOptions().plugins.tooltip,
          callbacks: {
            label: ctx => ` ${ctx.parsed.x}% of audience`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: COLORS.gridLine },
          border: { display: false },
          ticks: { callback: v => v + '%' },
          max: 45,
        },
        y: { grid: { display: false }, border: { display: false } },
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. Best Posting Times Heatmap
// ─────────────────────────────────────────────────────────────────────────────
function buildHeatmap() {
  const days  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6am','8am','10am','12pm','2pm','4pm','6pm','8pm','10pm','12am'];

  // Simulated engagement scores 0–100
  const rawData = {
    Mon: [22,35,58,72,68,55,70,65,45,20],
    Tue: [18,40,62,80,75,60,74,72,52,18],
    Wed: [25,42,65,85,78,62,78,76,55,22],
    Thu: [20,38,60,82,76,65,80,78,58,25],
    Fri: [28,45,68,88,82,70,85,80,62,30],
    Sat: [35,50,72,70,65,72,80,78,68,40],
    Sun: [38,48,65,62,58,65,72,70,60,35],
  };

  const container = document.getElementById('heatmapContainer');

  // Hours header
  const hoursRow = document.createElement('div');
  hoursRow.className = 'heatmap-hours';
  hours.forEach(h => {
    const s = document.createElement('span');
    s.textContent = h;
    hoursRow.appendChild(s);
  });
  container.appendChild(hoursRow);

  // Grid
  const grid = document.createElement('div');
  grid.className = 'heatmap-grid';

  days.forEach(day => {
    const row = document.createElement('div');
    row.className = 'heatmap-row';

    const label = document.createElement('div');
    label.className = 'heatmap-day-label';
    label.textContent = day;
    row.appendChild(label);

    rawData[day].forEach((score, hi) => {
      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      cell.setAttribute('data-tooltip', `${day} ${hours[hi]}: ${score} score`);

      // Color interpolation from dark purple → bright green
      const alpha = score / 100;
      const r = Math.round(108 * (1 - alpha) + 0   * alpha);
      const g = Math.round( 99 * (1 - alpha) + 212 * alpha);
      const b = Math.round(255 * (1 - alpha) + 170 * alpha);
      cell.style.background = `rgba(${r},${g},${b},${0.25 + alpha * 0.75})`;
      row.appendChild(cell);
    });

    grid.appendChild(row);
  });

  container.appendChild(grid);

  // Legend
  const legend = document.createElement('div');
  legend.className = 'heatmap-legend';
  legend.innerHTML = `
    <span>Low</span>
    <div class="heatmap-legend-cells">
      ${[15,30,50,70,90].map(v => {
        const a = v / 100;
        const r = Math.round(108*(1-a));
        const g = Math.round(99*(1-a)+212*a);
        const b = Math.round(255*(1-a)+170*a);
        return `<span style="background:rgba(${r},${g},${b},${0.25+a*0.75})"></span>`;
      }).join('')}
    </div>
    <span>High</span>
  `;
  container.appendChild(legend);
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. Event Listeners
// ─────────────────────────────────────────────────────────────────────────────
function initEventListeners() {
  // Sidebar mobile toggle
  document.getElementById('menuToggle').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('open');
  });

  // Followers chart type toggle
  document.querySelectorAll('.chart-btn[data-chart="followers"]').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.chart-btn[data-chart="followers"]').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      buildFollowersChart(this.dataset.type);
    });
  });

  // Platform comparison tabs
  document.querySelectorAll('.platform-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.platform-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      buildPlatformChart(this.dataset.metric);
    });
  });

  // Sidebar nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function () {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Date range change — re-animate counters (simulated refresh)
  document.getElementById('dateRange').addEventListener('change', function () {
    animateCounters();
  });

  // Export button
  document.querySelector('.btn-export').addEventListener('click', () => {
    alert('Export functionality: connect to your analytics API to download CSV/PDF reports.');
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Init
// ─────────────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  buildFollowersChart('line');
  buildEngagementDonut();
  buildPostPerformanceChart();
  buildEngagementRateChart();
  buildPlatformChart('all');
  buildPostsTable();
  buildDemographicsChart();
  buildHeatmap();
  initEventListeners();
});
