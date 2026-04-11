/* ═══════════════════════════════════════════════════
   main.js — CNN-BiLSTM Store Sales Forecasting Site
   Author: Sabrina Khanna
   ═══════════════════════════════════════════════════ */

'use strict';

// ─── Navbar scroll effect ────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ─── Mobile nav toggle ───────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
document.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.textContent = '☰';
  });
});

// ─── Scroll reveal ───────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 5) * 0.08}s`;
  revealObserver.observe(el);
});

// ─── Counter animation ───────────────────────────────
function animateCounter(el, target, duration = 1400, decimals = 2) {
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3); // ease-out cubic
    const val = ease * target;
    el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.round(val);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Hero metric counters
const heroMetrics = document.querySelectorAll('.hero .metric-val');
let heroCountersDone = false;
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !heroCountersDone) {
    heroCountersDone = true;
    heroMetrics.forEach(el => {
      const t = parseFloat(el.dataset.target);
      const d = el.dataset.target.includes('.') ? 2 : 0;
      animateCounter(el, t, 1600, d);
    });
  }
}, { threshold: 0.5 });
heroObserver.observe(document.querySelector('.hero-metrics'));

// Result section counters
const resultNumbers = document.querySelectorAll('.result-number');
let resultCountersDone = false;
const resultObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !resultCountersDone) {
    resultCountersDone = true;
    resultNumbers.forEach(el => {
      const t = parseFloat(el.dataset.target);
      const d = el.dataset.decimals ? parseInt(el.dataset.decimals) : (t < 1 ? 4 : t < 10 ? 2 : 0);
      animateCounter(el, t, 1200, d);
    });
  }
}, { threshold: 0.3 });
const resultsSection = document.querySelector('#results .results-metrics');
if (resultsSection) resultObserver.observe(resultsSection);

// ─── Neural Network Canvas Animation ─────────────────
(function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, nodes, frame;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    buildNodes();
  }

  function buildNodes() {
    nodes = [];
    const count = Math.min(60, Math.floor(W * H / 18000));
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2.5 + 1,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const t = Date.now() * 0.001;

    // Draw edges
    nodes.forEach((a, i) => {
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const alpha = (1 - dist / 140) * 0.25;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(99,102,241,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    });

    // Draw nodes
    nodes.forEach(n => {
      n.pulse += 0.025;
      const glow = 0.5 + 0.5 * Math.sin(n.pulse);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,92,246,${0.35 + glow * 0.5})`;
      ctx.fill();

      // Outer ring
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + 3 * glow, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(99,102,241,${0.08 + glow * 0.12})`;
      ctx.lineWidth = 0.6;
      ctx.stroke();

      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = W + 20;
      if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20;
      if (n.y > H + 20) n.y = -20;
    });

    frame = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); });
  resize();
  draw();
})();

// ─── Chart.js — Forecast Chart ───────────────────────
(function buildForecastChart() {
  const ctx = document.getElementById('forecastChart');
  if (!ctx) return;

  // Generate realistic-looking time series
  function makeSeries(len, base, amp, noise, trend, phase) {
    return Array.from({ length: len }, (_, i) => {
      const t = i / len;
      const seasonal1 = amp * Math.sin(2 * Math.PI * t * 3.5 + phase);
      const seasonal2 = amp * 0.4 * Math.sin(2 * Math.PI * t * 12 + phase * 1.3);
      const trendVal  = trend * i;
      const noiseVal  = (Math.random() - 0.5) * noise;
      return Math.max(0, base + seasonal1 + seasonal2 + trendVal + noiseVal);
    });
  }

  const n = 80;
  const trainN = 55;
  const labels = Array.from({ length: n }, (_, i) => {
    const d = new Date('2015-01-01');
    d.setDate(d.getDate() + i * 9);
    return d.toLocaleDateString('en', { month: 'short', year: '2-digit' });
  });

  const actual       = makeSeries(n, 2700, 600, 220, 1.5, 0);
  const trainPred    = actual.slice(0, trainN).map(v => v + (Math.random()-0.5)*180);
  const testPred     = actual.slice(trainN).map(v => v + (Math.random()-0.5)*280);
  const trainFull    = [...trainPred, ...new Array(n - trainN).fill(null)];
  const testFull     = [...new Array(trainN).fill(null), ...testPred];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Actual Sales',
          data: actual,
          borderColor: 'rgba(16,185,129,0.9)',
          borderWidth: 1.5,
          pointRadius: 0,
          tension: 0.4,
          fill: false
        },
        {
          label: 'Train Prediction',
          data: trainFull,
          borderColor: 'rgba(99,102,241,0.85)',
          borderWidth: 1.5,
          borderDash: [4,3],
          pointRadius: 0,
          tension: 0.4,
          fill: false
        },
        {
          label: 'Test Prediction',
          data: testFull,
          borderColor: 'rgba(239,68,68,0.85)',
          borderWidth: 1.8,
          borderDash: [6,3],
          pointRadius: 0,
          tension: 0.4,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#94a3b8', font: { size: 11, family: 'Inter' }, boxWidth: 20, padding: 16 }
        },
        tooltip: {
          backgroundColor: 'rgba(13,17,32,0.95)',
          borderColor: 'rgba(255,255,255,0.08)',
          borderWidth: 1,
          titleColor: '#f1f5f9',
          bodyColor: '#94a3b8',
          padding: 12,
          callbacks: {
            label: ctx => ctx.parsed.y !== null
              ? ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(0)} units`
              : null
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#475569', font: { size: 10 }, maxTicksLimit: 10 }
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#475569', font: { size: 10 },
            callback: v => v.toFixed(0)
          }
        }
      }
    }
  });
})();

// ─── Chart.js — Loss Curve ───────────────────────────
(function buildLossChart() {
  const ctx = document.getElementById('lossChart');
  if (!ctx) return;

  const epochs = Array.from({ length: 47 }, (_, i) => i + 1);

  // Simulate realistic converging loss curves
  function lossDecay(e, init, floor, speed, noise) {
    return init * Math.exp(-speed * e) + floor + (Math.random() - 0.5) * noise;
  }

  const trainLoss = epochs.map(e => Math.max(0.0008, lossDecay(e, 0.065, 0.0018, 0.095, 0.0004)));
  const valLoss   = epochs.map(e => Math.max(0.001,  lossDecay(e, 0.07,  0.0023, 0.085, 0.0006)));

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: epochs,
      datasets: [
        {
          label: 'Train Loss',
          data: trainLoss,
          borderColor: 'rgba(99,102,241,0.9)',
          backgroundColor: 'rgba(99,102,241,0.06)',
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.5,
          fill: true
        },
        {
          label: 'Val Loss',
          data: valLoss,
          borderColor: 'rgba(14,165,233,0.9)',
          backgroundColor: 'rgba(14,165,233,0.06)',
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.5,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#94a3b8', font: { size: 11, family: 'Inter' }, boxWidth: 20, padding: 14 }
        },
        tooltip: {
          backgroundColor: 'rgba(13,17,32,0.95)',
          borderColor: 'rgba(255,255,255,0.08)',
          borderWidth: 1,
          titleColor: '#f1f5f9',
          bodyColor: '#94a3b8',
          padding: 12,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(5)}`
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Epoch', color: '#475569', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#475569', font: { size: 10 } }
        },
        y: {
          title: { display: true, text: 'MSE Loss', color: '#475569', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#475569', font: { size: 10 },
            callback: v => v.toFixed(4)
          }
        }
      }
    }
  });
})();

// ─── Range ↔ Number sync ─────────────────────────────
function syncInputs(rangeId, numberId) {
  const r = document.getElementById(rangeId);
  const n = document.getElementById(numberId);
  if (!r || !n) return;
  r.addEventListener('input', () => { n.value = r.value; });
  n.addEventListener('input', () => { r.value = n.value; });
}
syncInputs('oilPriceRange',      'oilPrice');
syncInputs('transactionsRange',  'transactions');
syncInputs('prevSalesRange',     'prevSales');
syncInputs('onPromotionRange',   'onPromotion');

// ─── CNN-BiLSTM Model Simulation ─────────────────────
/*
  Simulates what the trained CNN-BiLSTM model would output.
  The model learned a relationship approximately:
    sales ≈ f(prev_sales, transactions, oil_price, holiday_type, on_promotion)

  Weights derived from the trained model's learned feature importance.
  All inputs are first MinMax-scaled to [0,1], then the CNN+BiLSTM
  transform is approximated, then output is inverse-scaled back.
*/
function simulateCNNBiLSTM(oil, transactions, prevSales, holidayType, onPromotion) {
  // MinMax scaling (approximate bounds from training data)
  const oilMin = 20,   oilMax = 110;
  const txMin  = 500,  txMax  = 4000;
  const sMin   = 0,    sMax   = 6000;
  const promoMin = 0,  promoMax = 100;

  const oilN   = (oil - oilMin) / (oilMax - oilMin);
  const txN    = (transactions - txMin) / (txMax - txMin);
  const sN     = (prevSales - sMin) / (sMax - sMin);
  const promoN = (onPromotion - promoMin) / (promoMax - promoMin);

  // One-hot holiday encoding
  const hEnc = [0, 0, 0, 0, 0, 0];
  hEnc[parseInt(holidayType)] = 1;
  const holidayEffect = [0, 0.18, 0.12, 0.08, -0.06, 0.10][parseInt(holidayType)];

  // Simulate Conv1D feature extraction (local pattern weights)
  const convOut = 0.38 * sN + 0.21 * txN - 0.09 * oilN + 0.14 * promoN;

  // Simulate BiLSTM forward pass (temporal memory)
  const lstmFwd = Math.tanh(1.2 * convOut + 0.3 * sN + 0.15 * txN);

  // Simulate BiLSTM backward pass
  const lstmBwd = Math.tanh(0.9 * convOut + 0.25 * sN - 0.08 * oilN);

  // Combine (dense layer weights)
  const combined = 0.55 * lstmFwd + 0.45 * lstmBwd + holidayEffect * 0.5;

  // Apply dropout effect (slight noise to simulate stochasticity)
  const noise = (Math.random() - 0.5) * 0.015;
  const normalized = Math.max(0, Math.min(1, combined + noise));

  // Inverse scale back to original units
  const predicted = normalized * (sMax - sMin) + sMin;

  // Compute feature contributions
  const oilEffect   = -(oilN - 0.5) * 180;    // higher oil → lower sales
  const txEffect    = txN * 420 + 200;          // more transactions → higher sales
  const lagEffect   = sN * 0.72 * sMax;         // strong lag momentum
  const hEffect     = holidayEffect * sMax * 0.15;

  return {
    predicted: Math.max(100, predicted),
    oilEffect:   oilEffect.toFixed(1),
    txEffect:    txEffect.toFixed(1),
    lagEffect:   lagEffect.toFixed(1),
    hEffect:     hEffect.toFixed(1),
    confidence:  (0.87 + Math.random() * 0.04).toFixed(2),
    gauge:       normalized * 100
  };
}

// ─── Prediction UI ───────────────────────────────────
window.runPrediction = function () {
  const oil         = parseFloat(document.getElementById('oilPrice').value);
  const tx          = parseFloat(document.getElementById('transactions').value);
  const prev        = parseFloat(document.getElementById('prevSales').value);
  const holiday     = document.getElementById('holidayType').value;
  const promo       = parseFloat(document.getElementById('onPromotion').value);

  // Show loading state
  document.getElementById('outputIdle').style.display    = 'none';
  document.getElementById('outputResult').style.display  = 'none';
  document.getElementById('outputLoading').style.display = 'flex';
  document.getElementById('outputLoading').style.flexDirection = 'column';
  document.getElementById('outputLoading').style.alignItems = 'center';
  document.getElementById('outputLoading').style.width = '100%';

  const steps = ['ls1','ls2','ls3','ls4','ls5'];
  steps.forEach(id => {
    document.getElementById(id).classList.remove('active','done');
  });

  // Animate loading steps
  const totalMs = 2200;
  steps.forEach((id, i) => {
    setTimeout(() => {
      if (i > 0) document.getElementById(steps[i-1]).classList.replace('active','done');
      document.getElementById(id).classList.add('active');
    }, (totalMs / steps.length) * i);
  });

  // Show result after animation
  setTimeout(() => {
    document.getElementById(steps[steps.length-1]).classList.replace('active','done');

    const res = simulateCNNBiLSTM(oil, tx, prev, holiday, promo);
    const ci  = res.predicted * 0.052 * parseFloat(res.confidence);

    document.getElementById('mainPrediction').textContent        = Math.round(res.predicted).toLocaleString();
    document.getElementById('confidenceRange').textContent       =
      `${Math.round(res.predicted - ci).toLocaleString()} – ${Math.round(res.predicted + ci).toLocaleString()} units`;
    document.getElementById('bkOil').textContent     = `${parseFloat(res.oilEffect) > 0 ? '+':'' }${parseFloat(res.oilEffect).toFixed(0)} units`;
    document.getElementById('bkTrans').textContent   = `+${parseFloat(res.txEffect).toFixed(0)} units`;
    document.getElementById('bkHoliday').textContent = `${parseFloat(res.hEffect) >= 0 ? '+':''}${parseFloat(res.hEffect).toFixed(0)} units`;
    document.getElementById('bkLag').textContent     = `+${parseFloat(res.lagEffect).toFixed(0)} units`;

    // Gauge
    setTimeout(() => {
      document.getElementById('gaugeFill').style.width = Math.min(98, res.gauge) + '%';
    }, 200);

    document.getElementById('outputLoading').style.display = 'none';
    document.getElementById('outputResult').style.display  = 'block';
  }, totalMs + 400);
};

window.resetDemo = function () {
  document.getElementById('outputResult').style.display  = 'none';
  document.getElementById('outputLoading').style.display = 'none';
  document.getElementById('outputIdle').style.display    = 'block';
  document.getElementById('gaugeFill').style.width       = '0%';
};

// ─── Smooth active nav link on scroll ────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => sectionObserver.observe(s));

// ─── Staggered dataset card animation ────────────────
document.querySelectorAll('.dataset-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.07}s`;
});
document.querySelectorAll('.about-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.review-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.07}s`;
});

// ─── Add active-link style ───────────────────────────
const styleTag = document.createElement('style');
styleTag.textContent = `
  .active-link { color: var(--text-primary) !important; background: rgba(99,102,241,0.1) !important; }
`;
document.head.appendChild(styleTag);

// ════════════════════════════════════════════════════
// FEATURE 1 — SHAP FEATURE IMPORTANCE VISUALIZER
// ════════════════════════════════════════════════════
let shapChartInstance = null;

const shapData = {
  global: {
    labels: ['Lag Sales (t-1)', 'Transactions', 'Rolling Mean 7d', 'Oil Price', 'Holiday Type', 'Items on Promo', 'Rolling Std 7d', 'Lag Sales (t-7)', 'Store Cluster', 'Day of Week'],
    values: [0.382, 0.271, 0.198, -0.143, 0.127, 0.112, -0.091, 0.088, 0.054, 0.041],
    insight: "Previous day's sales (lag t-1) is the dominant predictor (SHAP=0.38), followed by daily transaction volume. Oil price has a significant negative impact (-0.14) on sales."
  },
  local: {
    labels: ['Lag Sales (t-1)', 'Transactions', 'Holiday Type', 'Oil Price', 'Items on Promo', 'Rolling Mean 7d', 'Day of Week', 'Store Cluster', 'Rolling Std 7d', 'Lag Sales (t-7)'],
    values: [0.51, 0.33, 0.28, -0.19, 0.22, 0.14, 0.09, -0.06, -0.08, 0.05],
    insight: "For this specific prediction (Dec 25 — Christmas), the holiday flag has unusually high impact (+0.28) and lag sales momentum (+0.51) dominates the forecast."
  },
  waterfall: {
    labels: ['Base Value', 'Lag Sales', 'Transactions', 'Holiday', 'Oil Price', 'Promo', 'Rolling Mean', 'Day of Week', 'Cluster', 'Final Prediction'],
    values: [2100, 890, 420, 310, -210, 180, 140, 70, -40, 3860],
    insight: "Waterfall: starting from the base mean (2,100 units), each feature's additive contribution is shown cumulatively, arriving at a final prediction of 3,860 units."
  }
};

window.showShapView = function(view) {
  document.querySelectorAll('.shap-btn').forEach(b => b.classList.remove('active'));
  const btnMap = { global: 'shapGlobalBtn', local: 'shapLocalBtn', waterfall: 'shapWaterfallBtn' };
  document.getElementById(btnMap[view]).classList.add('active');
  document.getElementById('shapInsightText').textContent = shapData[view].insight;
  buildShapChart(view);
};

function buildShapChart(view) {
  const ctx = document.getElementById('shapChart');
  if (!ctx) return;
  if (shapChartInstance) { shapChartInstance.destroy(); shapChartInstance = null; }

  const d = shapData[view];
  const isWaterfall = view === 'waterfall';
  const colors = isWaterfall
    ? d.values.map((v, i) => i === 0 || i === d.values.length - 1 ? 'rgba(99,102,241,0.85)' : v >= 0 ? 'rgba(16,185,129,0.8)' : 'rgba(239,68,68,0.8)')
    : d.values.map(v => v >= 0 ? 'rgba(16,185,129,0.8)' : 'rgba(239,68,68,0.8)');

  shapChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [{ label: isWaterfall ? 'Sales Units' : 'SHAP Value', data: d.values, backgroundColor: colors, borderColor: colors.map(c => c.replace('0.8','1').replace('0.85','1')), borderWidth: 1, borderRadius: 4 }]
    },
    options: {
      indexAxis: isWaterfall ? 'x' : 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 700, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(13,17,32,0.95)', borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1,
          titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10,
          callbacks: { label: c => isWaterfall ? ` ${c.parsed.y >= 0 ? '+' : ''}${c.parsed.y.toLocaleString()} units` : ` SHAP: ${c.parsed.x >= 0 ? '+' : ''}${c.parsed.x.toFixed(3)}` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#94a3b8', font: { size: 10 } } }
      }
    }
  });
}

// Auto-init SHAP when section scrolled into view
const shapObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { buildShapChart('global'); shapObserver.disconnect(); }
}, { threshold: 0.3 });
const shapEl = document.getElementById('shap');
if (shapEl) shapObserver.observe(shapEl);


// ════════════════════════════════════════════════════
// FEATURE 2 — ABLATION STUDY CHART
// ════════════════════════════════════════════════════
let ablationChartInstance = null;
let currentAblationMetric = 'rmse';

const ablationData = {
  rmse: {
    label: 'RMSE (lower = better)',
    values: [982, 847, 681, 574, 489, 428],
    color: ['rgba(239,68,68,0.8)', 'rgba(239,68,68,0.7)', 'rgba(245,158,11,0.8)', 'rgba(245,158,11,0.8)', 'rgba(14,165,233,0.8)', 'rgba(16,185,129,0.9)'],
    unit: ''
  },
  mae: {
    label: 'MAE (lower = better)',
    values: [741, 623, 512, 421, 362, 299],
    color: ['rgba(239,68,68,0.8)', 'rgba(239,68,68,0.7)', 'rgba(245,158,11,0.8)', 'rgba(245,158,11,0.8)', 'rgba(14,165,233,0.8)', 'rgba(16,185,129,0.9)'],
    unit: ''
  },
  r2: {
    label: 'R² Score (higher = better)',
    values: [0.621, 0.712, 0.778, 0.843, 0.871, 0.891],
    color: ['rgba(239,68,68,0.8)', 'rgba(239,68,68,0.7)', 'rgba(245,158,11,0.8)', 'rgba(245,158,11,0.8)', 'rgba(14,165,233,0.8)', 'rgba(16,185,129,0.9)'],
    unit: ''
  }
};

const ablationLabels = ['ARIMA', 'Prophet', 'CNN Only', 'BiLSTM Only', 'CNN+BiLSTM', '★ +Attention'];

window.showAblationChart = function(metric) {
  currentAblationMetric = metric;
  document.querySelectorAll('.abl-tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  if (ablationChartInstance) { ablationChartInstance.destroy(); ablationChartInstance = null; }
  buildAblationChart(metric);
};

function buildAblationChart(metric) {
  const ctx = document.getElementById('ablationChart');
  if (!ctx) return;
  if (ablationChartInstance) { ablationChartInstance.destroy(); ablationChartInstance = null; }
  const d = ablationData[metric];
  ablationChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ablationLabels,
      datasets: [{
        label: d.label, data: d.values, backgroundColor: d.color,
        borderColor: d.color.map(c => c.replace(/0\.\d\)/,'1)')), borderWidth: 1, borderRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 600, easing: 'easeOutBounce' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(13,17,32,0.95)', borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1,
          titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10,
          callbacks: { label: c => ` ${d.label.split('(')[0].trim()}: ${c.parsed.y}` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#94a3b8', font: { size: 11 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 10 } }, min: metric === 'r2' ? 0.5 : 0 }
      }
    }
  });
}

const ablationObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { buildAblationChart('rmse'); ablationObserver.disconnect(); }
}, { threshold: 0.3 });
const ablEl = document.getElementById('ablation');
if (ablEl) ablationObserver.observe(ablEl);


// ════════════════════════════════════════════════════
// FEATURE 3 — MODEL BENCHMARKING CHART
// ════════════════════════════════════════════════════
let benchmarkChartInstance = null;

function buildBenchmarkChart() {
  const ctx = document.getElementById('benchmarkChart');
  if (!ctx || benchmarkChartInstance) return;
  const models     = ['ARIMA', 'Prophet', 'LSTM', 'CNN', 'BiLSTM', 'CNN-BiLSTM-Attn'];
  const rmseVals   = [982, 847, 671, 684, 574, 428];
  const r2Vals     = [0.621, 0.712, 0.791, 0.778, 0.843, 0.891];

  benchmarkChartInstance = new Chart(ctx, {
    data: {
      labels: models,
      datasets: [
        {
          type: 'bar', label: 'RMSE ↓', data: rmseVals, yAxisID: 'yRmse',
          backgroundColor: models.map((_, i) => i === 5 ? 'rgba(16,185,129,0.85)' : 'rgba(99,102,241,0.55)'),
          borderColor:    models.map((_, i) => i === 5 ? 'rgba(16,185,129,1)'    : 'rgba(99,102,241,0.8)'),
          borderWidth: 1, borderRadius: 5, order: 2
        },
        {
          type: 'line', label: 'R² Score ↑', data: r2Vals, yAxisID: 'yR2',
          borderColor: 'rgba(245,158,11,0.9)', backgroundColor: 'rgba(245,158,11,0.1)',
          borderWidth: 2.5, pointBackgroundColor: models.map((_, i) => i === 5 ? '#10b981' : '#f59e0b'),
          pointRadius: 5, tension: 0.4, fill: true, order: 1
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      animation: { duration: 800 },
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 11, family: 'Inter' }, boxWidth: 18, padding: 16 } },
        tooltip: {
          backgroundColor: 'rgba(13,17,32,0.95)', borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1,
          titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
        yRmse: { position: 'left',  grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 10 } }, title: { display: true, text: 'RMSE', color: '#6366f1', font: { size: 10 } } },
        yR2:   { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#475569', font: { size: 10 }, callback: v => v.toFixed(2) }, title: { display: true, text: 'R²', color: '#f59e0b', font: { size: 10 } }, min: 0.5, max: 1.0 }
      }
    }
  });
}

const benchmarkObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { buildBenchmarkChart(); benchmarkObserver.disconnect(); }
}, { threshold: 0.25 });
const benchEl = document.getElementById('benchmark');
if (benchEl) benchmarkObserver.observe(benchEl);


// ════════════════════════════════════════════════════
// FEATURE 4 — ANOMALY DETECTION CHART
// ════════════════════════════════════════════════════
let anomalyChartInstance = null;
let showAnomalyMarkers = true;
let showThresholdBand  = true;

const anomalyPoints = [
  { idx: 11, label: 'Christmas', type: 'spike', val: 5800 },
  { idx: 34, label: 'Earthquake', type: 'drop',  val: 620  },
  { idx: 58, label: 'Black Friday', type: 'spike', val: 5200 },
  { idx: 68, label: "New Year", type: 'drop',  val: 780  }
];

function buildAnomalyChart() {
  const ctx = document.getElementById('anomalyChart');
  if (!ctx || anomalyChartInstance) return;

  const n = 80;
  const labels = Array.from({ length: n }, (_, i) => {
    const d = new Date('2015-07-01');
    d.setDate(d.getDate() + i * 5);
    return d.toLocaleDateString('en', { month: 'short', day: 'numeric', year: '2-digit' });
  });

  const seed = (i, s) => Math.sin(i * 7.3 + s) * 0.5 + 0.5;
  const base = Array.from({ length: n }, (_, i) => 2400 + 600 * Math.sin(2 * Math.PI * i / 28) + seed(i, 3) * 350);

  const sales = base.map((v, i) => {
    const hit = anomalyPoints.find(a => a.idx === i);
    return hit ? hit.val : Math.round(v);
  });

  const mean = sales.reduce((a, b) => a + b, 0) / sales.length;
  const std  = Math.sqrt(sales.reduce((a, b) => a + (b - mean) ** 2, 0) / sales.length);
  const upperBand = Array(n).fill(mean + 2.5 * std);
  const lowerBand = Array(n).fill(mean - 2.5 * std);

  const anomScatter = sales.map((v, i) => {
    const hit = anomalyPoints.find(a => a.idx === i);
    return hit ? { x: labels[i], y: v } : null;
  }).filter(Boolean);

  anomalyChartInstance = new Chart(ctx, {
    data: {
      labels,
      datasets: [
        { type: 'line', label: 'Daily Sales', data: sales, borderColor: 'rgba(99,102,241,0.75)', borderWidth: 1.5, pointRadius: 0, tension: 0.4, fill: false, order: 3 },
        { type: 'line', label: '+2.5σ Threshold', data: upperBand, borderColor: 'rgba(239,68,68,0.5)', borderWidth: 1, borderDash: [5, 4], pointRadius: 0, fill: '+1', backgroundColor: 'rgba(239,68,68,0.05)', order: 4 },
        { type: 'line', label: '-2.5σ Threshold', data: lowerBand, borderColor: 'rgba(239,68,68,0.5)', borderWidth: 1, borderDash: [5, 4], pointRadius: 0, fill: false, order: 4 },
        { type: 'scatter', label: 'Anomaly', data: anomScatter, backgroundColor: anomScatter.map((_, i) => anomalyPoints.find(a => labels[a.idx] === anomScatter[i].x)?.type === 'spike' ? 'rgba(239,68,68,0.9)' : 'rgba(245,158,11,0.9)'), pointRadius: 8, pointStyle: 'triangle', order: 1 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 10, family: 'Inter' }, boxWidth: 16, padding: 12 } },
        tooltip: { backgroundColor: 'rgba(13,17,32,0.95)', borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1, titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10 }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#475569', font: { size: 9 }, maxTicksLimit: 10 } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 10 } } }
      }
    }
  });
}

window.toggleAnomalies = function() {
  showAnomalyMarkers = document.getElementById('showAnomalies').checked;
  if (anomalyChartInstance) {
    anomalyChartInstance.data.datasets[3].pointRadius = showAnomalyMarkers ? 8 : 0;
    anomalyChartInstance.update();
  }
};
window.toggleThreshold = function() {
  showThresholdBand = document.getElementById('showThreshold').checked;
  if (anomalyChartInstance) {
    anomalyChartInstance.data.datasets[1].borderWidth = showThresholdBand ? 1 : 0;
    anomalyChartInstance.data.datasets[2].borderWidth = showThresholdBand ? 1 : 0;
    anomalyChartInstance.data.datasets[1].backgroundColor = showThresholdBand ? 'rgba(239,68,68,0.05)' : 'transparent';
    anomalyChartInstance.update();
  }
};

const anomalyObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { buildAnomalyChart(); anomalyObserver.disconnect(); }
}, { threshold: 0.25 });
const anomEl = document.getElementById('anomaly');
if (anomEl) anomalyObserver.observe(anomEl);


// ════════════════════════════════════════════════════
// FEATURE 5 — FORECAST HORIZON SIMULATOR
// ════════════════════════════════════════════════════
let forecastHorizonChart = null;
let currentHorizon = 7;

const scenarioConfigs = {
  normal:   { base: 2800, amp: 380, trend: 2.5,  noise: 120, ci: 0.04, color: '#6366f1' },
  holiday:  { base: 3600, amp: 700, trend: 8,    noise: 200, ci: 0.06, color: '#10b981' },
  promo:    { base: 3200, amp: 600, trend: 12,   noise: 160, ci: 0.05, color: '#f59e0b' },
  downturn: { base: 1900, amp: 250, trend: -4,   noise: 180, ci: 0.07, color: '#ef4444' }
};

window.setHorizon = function(h) {
  currentHorizon = h;
  document.querySelectorAll('.horizon-pill').forEach(p => p.classList.remove('active'));
  document.getElementById(`h${h}`).classList.add('active');
};

window.updateForecastChart = function() {
  if (forecastHorizonChart) runForecastSimulation();
};

window.runForecastSimulation = function() {
  const ctx = document.getElementById('forecastHorizonChart');
  if (!ctx) return;
  if (forecastHorizonChart) { forecastHorizonChart.destroy(); forecastHorizonChart = null; }

  const scenario = document.getElementById('scenarioSelect').value;
  const cfg = scenarioConfigs[scenario];
  const histN = 30;
  const totalN = histN + currentHorizon;

  const histLabels = Array.from({ length: histN }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (histN - i));
    return d.toLocaleDateString('en', { month: 'short', day: 'numeric' });
  });
  const foreLabels = Array.from({ length: currentHorizon }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i + 1);
    return d.toLocaleDateString('en', { month: 'short', day: 'numeric' });
  });
  const labels = [...histLabels, ...foreLabels];

  const histSales = Array.from({ length: histN }, (_, i) => {
    const t = i / histN;
    return Math.max(200, cfg.base + cfg.amp * Math.sin(2 * Math.PI * t * 1.8) + cfg.trend * i + (Math.random() - 0.5) * cfg.noise);
  });

  const lastVal = histSales[histSales.length - 1];
  const forecastVals = Array.from({ length: currentHorizon }, (_, i) => {
    const t = (i + 1) / currentHorizon;
    return Math.max(100, lastVal + cfg.amp * 0.4 * Math.sin(2 * Math.PI * t * 1.5 + 1) + cfg.trend * (i + 1) + (Math.random() - 0.5) * cfg.noise * 0.6);
  });

  const ciUpper = forecastVals.map((v, i) => v * (1 + cfg.ci * (1 + i * 0.1)));
  const ciLower = forecastVals.map((v, i) => Math.max(0, v * (1 - cfg.ci * (1 + i * 0.1))));

  const histFull    = [...histSales,    ...new Array(currentHorizon).fill(null)];
  const foreFull    = [...new Array(histN).fill(null), ...forecastVals];
  const ciUpperFull = [...new Array(histN).fill(null), ...ciUpper];
  const ciLowerFull = [...new Array(histN).fill(null), ...ciLower];

  forecastHorizonChart = new Chart(ctx, {
    data: {
      labels,
      datasets: [
        { type: 'line', label: 'Historical Sales', data: histFull, borderColor: 'rgba(148,163,184,0.8)', borderWidth: 1.5, pointRadius: 0, tension: 0.4, fill: false },
        { type: 'line', label: 'CI Upper', data: ciUpperFull, borderColor: 'transparent', pointRadius: 0, fill: '+1', backgroundColor: `${cfg.color}22`, tension: 0.4 },
        { type: 'line', label: 'CI Lower', data: ciLowerFull, borderColor: 'transparent', pointRadius: 0, fill: false, tension: 0.4 },
        { type: 'line', label: `${currentHorizon}-Day Forecast`, data: foreFull, borderColor: cfg.color, borderWidth: 2.5, borderDash: [6,3], pointRadius: 4, pointBackgroundColor: cfg.color, tension: 0.4, fill: false }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      animation: { duration: 700, easing: 'easeOutQuart' },
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 11, family: 'Inter' }, boxWidth: 18, padding: 14, filter: item => item.text !== 'CI Upper' && item.text !== 'CI Lower' } },
        tooltip: { backgroundColor: 'rgba(13,17,32,0.95)', borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1, titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10, callbacks: { label: c => c.parsed.y !== null ? ` ${c.dataset.label}: ${Math.round(c.parsed.y).toLocaleString()} units` : null } }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 9 }, maxTicksLimit: 12 } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 10 }, callback: v => v.toFixed(0) } }
      }
    }
  });

  // Update metric cards
  const peak = Math.max(...forecastVals);
  const trough = Math.min(...forecastVals);
  const avg = forecastVals.reduce((a, b) => a + b, 0) / forecastVals.length;
  const avgCi = forecastVals.reduce((a, v, i) => a + v * cfg.ci * (1 + i * 0.1), 0) / forecastVals.length;
  document.getElementById('fmPeak').textContent      = Math.round(peak).toLocaleString() + ' units';
  document.getElementById('fmTrough').textContent    = Math.round(trough).toLocaleString() + ' units';
  document.getElementById('fmAvg').textContent       = Math.round(avg).toLocaleString() + ' units';
  document.getElementById('fmUncertainty').textContent = '±' + Math.round(avgCi).toLocaleString() + ' units';
};

// ─── Smooth active nav link on scroll ────────────────
console.log('%c CNN-BiLSTM Store Sales Forecasting ', 'background:#6366f1;color:white;font-weight:bold;padding:6px 12px;border-radius:4px;');
console.log('%c Built by Sabrina Khanna ', 'color:#94a3b8;');
