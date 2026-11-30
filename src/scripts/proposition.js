// ============================================================
// proposition.js — thème Chart.js éditorial (papier/encre)
// ============================================================

import { annotationsPlugin } from './shared.js';
import {
  categories, kpi, budgetVersants, coutMoyen,
  historyYears, historySeries, forecastFromYear, sources,
} from '../data/fonctionnaires.js';

const PAPER = '#F9F8F6';
const INK = '#111111';
const ACCENT = '#E34234';
const HAIR = 'rgba(17,17,17,0.15)';

// Monochrome encre + un seul accent vermillon (règles strictes)
const inkAt = (a) => `rgba(17,17,17,${a})`;

Chart.defaults.color = INK;
Chart.defaults.borderColor = HAIR;
Chart.defaults.font.family = "'IBM Plex Mono', monospace";
Chart.defaults.font.size = 11;

const eur = new Intl.NumberFormat('fr-FR');
const fmtMd = (v) => `${v.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Md€`;

// ---------- KPI ----------
document.getElementById('kpi-total').innerHTML = `${(kpi.totalEffectifs / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 2 })}<sup>M</sup>`;
document.getElementById('kpi-masse').innerHTML = `${kpi.masseSalarialeMd}<sup>Md€</sup>`;
document.getElementById('kpi-budget').innerHTML = `${kpi.budgetEtatMd.toLocaleString('fr-FR', { maximumFractionDigits: 1 })}<sup>Md€</sup>`;
document.getElementById('kpi-elus').textContent = eur.format(kpi.elus);

// ---------- Liste catégories (filets) : point accent sur la 1re ----------
document.getElementById('category-list').innerHTML = categories.map((c, i) => `
  <div class="row">
    <span class="dot${i === 0 ? ' accent' : ''}"></span>
    <div class="name"><span class="t">${c.label}</span><span class="d">${c.detail}</span></div>
    <div class="val">${eur.format(c.effectifs)}<small>${fmtMd(c.budgetMd)}</small></div>
  </div>`).join('');

// ---------- Graphique catégories : barres plates, angles droits ----------
new Chart(document.getElementById('chart-categories'), {
  type: 'bar',
  data: {
    labels: categories.map((c) => c.label),
    datasets: [{
      data: categories.map((c) => c.effectifs),
      backgroundColor: categories.map((_, i) => (i === 0 ? ACCENT : INK)),
      borderColor: INK,
      borderWidth: 1,
      borderRadius: 0,
      maxBarThickness: 30,
    }],
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: INK, titleColor: PAPER, bodyColor: PAPER,
        callbacks: { label: (ctx) => ` ${eur.format(ctx.parsed.x)} agents` },
      },
    },
    scales: {
      x: { ticks: { callback: (v) => eur.format(v) }, grid: { color: HAIR }, border: { color: INK } },
      y: { grid: { display: false }, border: { color: INK } },
    },
  },
});

// ---------- Donut budget ----------
new Chart(document.getElementById('chart-budget'), {
  type: 'doughnut',
  data: {
    labels: budgetVersants.map((b) => b.label),
    datasets: [{
      data: budgetVersants.map((b) => b.valeur),
      backgroundColor: budgetVersants.map((_, i) => (i === 0 ? ACCENT : inkAt([0.8, 0.6, 0.45, 0.3, 0.18][i % 5]))),
      borderColor: PAPER,
      borderWidth: 2,
      hoverOffset: 4,
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '55%',
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 14, color: INK } },
      tooltip: {
        backgroundColor: INK, titleColor: PAPER, bodyColor: PAPER,
        callbacks: { label: (ctx) => ` ${fmtMd(ctx.parsed)}` },
      },
    },
  },
});

// ---------- Coût moyen ----------
new Chart(document.getElementById('chart-cout'), {
  type: 'bar',
  data: {
    labels: coutMoyen.map((c) => c.label),
    datasets: [{
      data: coutMoyen.map((c) => c.cout),
      backgroundColor: INK,
      borderColor: INK,
      borderWidth: 1,
      borderRadius: 0,
      maxBarThickness: 34,
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: INK, titleColor: PAPER, bodyColor: PAPER,
        callbacks: { label: (ctx) => ` ${ctx.parsed.y.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} k€ / agent / an` },
      },
    },
    scales: {
      y: { title: { display: true, text: 'k€ / agent / an', color: INK }, grid: { color: HAIR }, border: { color: INK } },
      x: { grid: { display: false }, border: { color: INK } },
    },
  },
});

// ---------- Historique avec chips + annotations ----------
let historyChart = null;
const activeSeries = new Set(historySeries.map((s) => s.id));
const fIdx = historyYears.indexOf(forecastFromYear);

function renderToggles() {
  const el = document.getElementById('history-toggles');
  el.innerHTML = historySeries.map((s) => `
    <button class="chip active" data-id="${s.id}"><span class="box"></span>${s.label}</button>
  `).join('');
  el.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (activeSeries.has(id) && activeSeries.size > 1) activeSeries.delete(id);
      else activeSeries.add(id);
      btn.classList.toggle('active');
      updateChart();
    });
  });
}

function updateChart() {
  // Séries en encre à opacités décroissantes ; la baisse militaire en accent vermillon
  const lineStyle = {
    etat: { color: INK, point: 'circle', width: 2.5 },
    territoriale: { color: inkAt(0.72), point: 'rect', width: 2 },
    hospitaliere: { color: inkAt(0.5), point: 'triangle', width: 2 },
    militaire: { color: ACCENT, point: 'rect', width: 2.5 },
  };
  const datasets = historySeries
    .filter((s) => activeSeries.has(s.id))
    .map((s) => ({
      label: s.label,
      data: s.values,
      borderColor: lineStyle[s.id].color,
      backgroundColor: lineStyle[s.id].color,
      fill: false,
      tension: 0.25,
      pointRadius: 3.5,
      pointStyle: lineStyle[s.id].point,
      borderWidth: lineStyle[s.id].width,
      segment: { borderDash: (ctx) => (ctx.p1.dataIndex >= fIdx ? [5, 4] : []) },
    }));
  if (historyChart) historyChart.destroy();
  historyChart = new Chart(document.getElementById('chart-history'), {
    type: 'line',
    data: { labels: historyYears.map(String), datasets },
    plugins: [annotationsPlugin],
    options: {
      plugins: {
        annotations: {
          election: INK, covid: ACCENT, prevision: '#8A8A85',
          labelBg: PAPER, labelStroke: INK,
        },
      },
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: INK, titleColor: PAPER, bodyColor: PAPER,
          callbacks: { label: (ctx) => ` ${ctx.dataset.label} : ${ctx.parsed.y.toLocaleString('fr-FR')} k` },
        },
      },
      scales: {
        y: { title: { display: true, text: 'Milliers d\'agents', color: INK }, grid: { color: HAIR }, border: { color: INK } },
        x: { grid: { display: false }, border: { color: INK } },
      },
    },
  });
}

// ---------- Sources ----------
document.getElementById('sources-list').innerHTML = sources.map((s, i) => `
  <div class="source-row">
    <span class="n">0${i + 1}</span>
    <div><span class="t">${s.nom}</span><br /><span class="d">${s.desc}</span></div>
    <a href="${s.lien}" target="_blank" rel="noopener">ouvrir →</a>
  </div>`).join('');

renderToggles();
updateChart();
