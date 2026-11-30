// ============================================================
// main.js — orchestration des visualisations (Chart.js)
// ============================================================

import { initChartTheme, annotationsPlugin } from './shared.js';
import {
  categories, kpi, budgetVersants, coutMoyen,
  historyYears, historySeries,
  budgetHistoryYears, budgetHistorySeries, forecastFromYear,
  sources,
} from '../data/fonctionnaires.js';

initChartTheme();

const eur = new Intl.NumberFormat('fr-FR');
const fmtMd = (v) => `${v.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Md€`;
const fmtK = (v) => `${(v / 1_000_000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} M`;

// ---------- KPI ----------
function renderKpi() {
  document.getElementById('kpi-total').textContent = fmtK(kpi.totalEffectifs);
  document.getElementById('kpi-masse').textContent = fmtMd(kpi.masseSalarialeMd);
  document.getElementById('kpi-budget').textContent = fmtMd(kpi.budgetEtatMd);
  document.getElementById('kpi-elus').textContent = eur.format(kpi.elus);
}

// ---------- Liste des catégories ----------
function renderCategoryList() {
  const el = document.getElementById('category-list');
  el.innerHTML = categories.map((c) => `
    <div class="flex items-center gap-3">
      <span class="h-3 w-3 rounded-full shrink-0" style="background:${c.color}"></span>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-white truncate">${c.label}</p>
        <p class="text-xs text-slate-400 truncate">${c.detail}</p>
      </div>
      <div class="text-right shrink-0">
        <p class="text-sm font-semibold text-white">${eur.format(c.effectifs)}</p>
        <p class="text-xs text-slate-500">${fmtMd(c.budgetMd)}</p>
      </div>
    </div>
  `).join('');
}

// ---------- Graphique catégories (barres horizontales) ----------
function renderCategoriesChart() {
  new Chart(document.getElementById('chart-categories'), {
    type: 'bar',
    data: {
      labels: categories.map((c) => c.label),
      datasets: [{
        label: 'Effectifs',
        data: categories.map((c) => c.effectifs),
        backgroundColor: categories.map((c) => c.color + 'cc'),
        borderColor: categories.map((c) => c.color),
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 28,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${eur.format(ctx.parsed.x)} agents`,
          },
        },
      },
      scales: {
        x: {
          ticks: { callback: (v) => eur.format(v) },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        y: { grid: { display: false } },
      },
    },
  });
}

// ---------- Graphique budget (donut) ----------
function renderBudgetChart() {
  new Chart(document.getElementById('chart-budget'), {
    type: 'doughnut',
    data: {
      labels: budgetVersants.map((b) => b.label),
      datasets: [{
        data: budgetVersants.map((b) => b.valeur),
        backgroundColor: budgetVersants.map((b) => b.color + 'cc'),
        borderColor: budgetVersants.map((b) => b.color),
        borderWidth: 1,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } },
        tooltip: {
          callbacks: { label: (ctx) => ` ${fmtMd(ctx.parsed)}` },
        },
      },
    },
  });
}

// ---------- Coût moyen par agent ----------
function renderCoutChart() {
  new Chart(document.getElementById('chart-cout'), {
    type: 'bar',
    data: {
      labels: coutMoyen.map((c) => c.label),
      datasets: [{
        data: coutMoyen.map((c) => c.cout),
        backgroundColor: coutMoyen.map((c) => c.color + 'cc'),
        borderColor: coutMoyen.map((c) => c.color),
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 36,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: (ctx) => ` ${ctx.parsed.y.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} k€ / agent / an` },
        },
      },
      scales: {
        y: {
          title: { display: true, text: 'k€ / agent / an', color: '#64748b' },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        x: { grid: { display: false } },
      },
    },
  });
}

// ---------- Historique ----------
let historyChart = null;
const activeSeries = new Set(historySeries.map((s) => s.id));

function renderHistoryToggles() {
  const el = document.getElementById('history-toggles');
  el.innerHTML = historySeries.map((s) => `
    <button class="hist-toggle active" data-id="${s.id}" style="--c:${s.color}"><span class="box">✓</span>${s.label}</button>
  `).join('');
  el.querySelectorAll('.hist-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (activeSeries.has(id) && activeSeries.size > 1) activeSeries.delete(id);
      else activeSeries.add(id);
      btn.classList.toggle('active');
      updateHistoryChart();
    });
  });
}

function updateHistoryChart() {
  const fIdx = historyYears.indexOf(forecastFromYear); // début des prévisions (pointillés)
  const datasets = historySeries
    .filter((s) => activeSeries.has(s.id))
    .map((s) => ({
      label: s.label,
      data: s.values,
      borderColor: s.color,
      backgroundColor: s.color + '22',
      fill: false,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: s.color,
      borderWidth: 2.5,
      segment: {
        borderDash: (ctx) => (ctx.p1.dataIndex >= fIdx ? [6, 4] : []),
      },
    }));
  if (historyChart) historyChart.destroy();
  historyChart = new Chart(document.getElementById('chart-history'), {
    type: 'line',
    data: { labels: historyYears.map(String), datasets },
    plugins: [annotationsPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } },
        tooltip: {
          callbacks: { label: (ctx) => ` ${ctx.dataset.label} : ${ctx.parsed.y.toLocaleString('fr-FR')} k agents` },
        },
      },
      scales: {
        y: {
          title: { display: true, text: 'Milliers d\'agents', color: '#64748b' },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        x: { grid: { display: false } },
      },
    },
  });
}

// ---------- Historique des budgets ----------
let budgetHistoryChart = null;
const activeBudgetSeries = new Set(budgetHistorySeries.map((s) => s.id));

function renderBudgetHistoryToggles() {
  const el = document.getElementById('budget-history-toggles');
  el.innerHTML = budgetHistorySeries.map((s) => `
    <button class="hist-toggle active" data-id="${s.id}"><span class="box">✓</span>${s.label}</button>
  `).join('');
  el.querySelectorAll('.hist-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (activeBudgetSeries.has(id) && activeBudgetSeries.size > 1) activeBudgetSeries.delete(id);
      else activeBudgetSeries.add(id);
      btn.classList.toggle('active');
      updateBudgetHistoryChart();
    });
  });
}

function updateBudgetHistoryChart() {
  const fIdx = budgetHistoryYears.indexOf(forecastFromYear); // début des prévisions (pointillés)
  const datasets = budgetHistorySeries
    .filter((s) => activeBudgetSeries.has(s.id))
    .map((s) => ({
      label: s.label,
      data: s.values,
      borderColor: s.color,
      backgroundColor: s.color + '22',
      fill: false,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: s.color,
      borderWidth: 2.5,
      // La série "% du PIB" va sur l'axe de droite, en pointillés permanents
      yAxisID: s.pib ? 'yPib' : 'yMd',
      segment: {
        borderDash: (ctx) => {
          if (ctx.p1.dataIndex >= fIdx) return [6, 4];      // prévision 2025
          return s.pib ? [6, 4] : [];                        // % du PIB toujours en pointillés
        },
      },
    }));
  if (budgetHistoryChart) budgetHistoryChart.destroy();
  budgetHistoryChart = new Chart(document.getElementById('chart-budget-history'), {
    type: 'line',
    data: { labels: budgetHistoryYears.map(String), datasets },
    plugins: [annotationsPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const s = budgetHistorySeries.find((x) => x.label === ctx.dataset.label);
              const v = ctx.parsed.y;
              return s && s.pib
                ? ` ${ctx.dataset.label} : ${v.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} % du PIB`
                : ` ${ctx.dataset.label} : ${v.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Md€`;
            },
          },
        },
      },
      scales: {
        yMd: {
          type: 'linear',
          position: 'left',
          title: { display: true, text: 'Md€ courants', color: '#64748b' },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        yPib: {
          type: 'linear',
          position: 'right',
          title: { display: true, text: '% du PIB', color: '#fb7185' },
          grid: { drawOnChartArea: false },
          ticks: { callback: (v) => v + ' %' },
        },
        x: { grid: { display: false } },
      },
    },
  });
}

// ---------- Sources ----------
function renderSources() {
  document.getElementById('sources-list').innerHTML = sources.map((s) => `
    <a href="${s.lien}" target="_blank" rel="noopener" class="glass-card-interactive p-5 block group">
      <p class="font-semibold text-white mb-1 group-hover:text-cyan-300 transition">${s.nom} ↗</p>
      <p class="text-sm text-slate-400">${s.desc}</p>
    </a>
  `).join('');
}

// ---------- Init ----------
renderKpi();
renderCategoryList();
renderCategoriesChart();
renderBudgetChart();
renderCoutChart();
renderHistoryToggles();
updateHistoryChart();
renderBudgetHistoryToggles();
updateBudgetHistoryChart();
renderSources();
