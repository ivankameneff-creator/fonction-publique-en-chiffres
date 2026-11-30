// ============================================================
// enseignants.js — page dédiée enseignants
// ============================================================

import { initChartTheme, annotationsPlugin } from './shared.js';
import {
  kpi, cycles, disciplines, groupesDisciplines, salaires, sources,
  historyYears, forecastFromYear,
} from '../data/enseignants.js';

initChartTheme();

const eur = new Intl.NumberFormat('fr-FR');
const fmtEur = (v) => `${v.toLocaleString('fr-FR')} €`;

// ---------- KPI ----------
document.getElementById('kpi-total').textContent = eur.format(kpi.total);
document.getElementById('kpi-titulaires').textContent = kpi.titulairesPct + ' %';
document.getElementById('kpi-debutant').textContent = fmtEur(kpi.salaireDebutantNet);
document.getElementById('kpi-cout').textContent = `${kpi.coutMoyenK.toLocaleString('fr-FR')} k€`;

// ---------- Répartition : agrégé vs détaillé ----------
let currentView = 'aggrege';
let filterText = '';
let repartChart = null;

function renderRepartList() {
  const el = document.getElementById('repartition-list');
  if (currentView === 'aggrege') {
    el.innerHTML = cycles.map((c) => `
      <div class="flex items-center gap-3">
        <span class="h-3 w-3 rounded-full shrink-0" style="background:${c.color}"></span>
        <p class="flex-1 text-sm text-white truncate">${c.label}</p>
        <p class="text-sm font-semibold text-white shrink-0">${eur.format(c.effectifs)}</p>
      </div>`).join('');
  } else {
    const items = disciplines.filter((d) =>
      d.label.toLowerCase().includes(filterText.toLowerCase()));
    el.innerHTML = items.length ? items.map((d) => `
      <div class="flex items-center gap-3">
        <span class="h-3 w-3 rounded-full shrink-0" style="background:${groupesDisciplines[d.groupe]}"></span>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-white truncate">${d.label}</p>
          <p class="text-xs text-slate-500">${d.groupe}</p>
        </div>
        <p class="text-sm font-semibold text-white shrink-0">${eur.format(d.effectifs)}</p>
      </div>`).join('')
      : '<p class="text-sm text-slate-500">Aucune discipline ne correspond au filtre.</p>';
  }
}

function renderRepartChart() {
  const data = currentView === 'aggrege'
    ? cycles.map((c) => ({ label: c.label.split(' — ')[0], value: c.effectifs, color: c.color }))
    : disciplines
        .filter((d) => d.label.toLowerCase().includes(filterText.toLowerCase()))
        .map((d) => ({ label: d.label, value: d.effectifs, color: groupesDisciplines[d.groupe] }));

  document.getElementById('chart-title').textContent =
    currentView === 'aggrege' ? 'Par cycle (2024)' : `Par discipline — 2nd degré (2024)${filterText ? ` · filtre « ${filterText} »` : ''}`;
  document.getElementById('list-title').textContent =
    currentView === 'aggrege' ? 'Cycles' : `Disciplines (${data.length})`;

  if (repartChart) repartChart.destroy();
  repartChart = new Chart(document.getElementById('chart-repartition'), {
    type: 'bar',
    data: {
      labels: data.map((d) => d.label),
      datasets: [{
        data: data.map((d) => d.value),
        backgroundColor: data.map((d) => d.color + 'cc'),
        borderColor: data.map((d) => d.color),
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 26,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx) => ` ${eur.format(ctx.parsed.x)} enseignants` } },
      },
      scales: {
        x: { ticks: { callback: (v) => eur.format(v) }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { grid: { display: false } },
      },
    },
  });
}

// Toggle agrégé / détaillé
document.getElementById('view-toggle').querySelectorAll('.hist-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentView = btn.dataset.view;
    document.querySelectorAll('#view-toggle .hist-toggle').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('filter-disciplines').classList.toggle('hidden', currentView !== 'detaille');
    renderRepartChart();
    renderRepartList();
  });
});

// Filtre disciplines
document.getElementById('filter-disciplines').addEventListener('input', (e) => {
  filterText = e.target.value;
  renderRepartChart();
  renderRepartList();
});

// ---------- Salaires ----------
function renderSalaires() {
  new Chart(document.getElementById('chart-salaires'), {
    type: 'bar',
    data: {
      labels: salaires.map((s) => s.corps),
      datasets: [
        { label: 'Débutant (éch. 1)', data: salaires.map((s) => s.debutant), backgroundColor: '#818cf8cc', borderColor: '#818cf8', borderWidth: 1, borderRadius: 6 },
        { label: '10 ans d\'ancienneté', data: salaires.map((s) => s.an10), backgroundColor: '#22d3eecc', borderColor: '#22d3ee', borderWidth: 1, borderRadius: 6 },
        { label: '20 ans d\'ancienneté', data: salaires.map((s) => s.an20), backgroundColor: '#f472b6cc', borderColor: '#f472b6', borderWidth: 1, borderRadius: 6 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } },
        tooltip: { callbacks: { label: (ctx) => ` ${fmtEur(ctx.parsed.y)} / mois` } },
      },
      scales: {
        y: {
          title: { display: true, text: '€ net / mois', color: '#64748b' },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        x: { grid: { display: false }, ticks: { autoSkip: false } },
      },
    },
  });

  document.getElementById('salaires-table').innerHTML = salaires.map((s) => `
    <div class="flex items-center gap-3">
      <span class="h-3 w-3 rounded-full shrink-0" style="background:${s.color}"></span>
      <p class="flex-1 text-slate-200 truncate">${s.corps}</p>
      <div class="text-right text-xs shrink-0">
        <span class="text-slate-400">${fmtEur(s.debutant)}</span> →
        <span class="text-cyan-300">${fmtEur(s.an10)}</span> →
        <span class="text-fuchsia-300">${fmtEur(s.an20)}</span>
      </div>
    </div>`).join('');
}

// ---------- Historique ----------
let historyChart = null;
const activeSeries = new Set(cycles.map((c) => c.id));

function renderHistoryToggles() {
  const el = document.getElementById('history-toggles');
  el.innerHTML = cycles.map((c) => `
    <button class="hist-toggle active" data-id="${c.id}"><span class="box">✓</span>${c.label.split(' — ')[0]}</button>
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
  const fIdx = historyYears.indexOf(forecastFromYear);
  const datasets = cycles
    .filter((c) => activeSeries.has(c.id))
    .map((c) => ({
      label: c.label,
      data: c.values,
      borderColor: c.color,
      backgroundColor: c.color + '22',
      fill: false,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: c.color,
      borderWidth: 2.5,
      segment: { borderDash: (ctx) => (ctx.p1.dataIndex >= fIdx ? [6, 4] : []) },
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
        tooltip: { callbacks: { label: (ctx) => ` ${ctx.dataset.label.split(' — ')[0]} : ${ctx.parsed.y.toLocaleString('fr-FR')} k` } },
      },
      scales: {
        y: { title: { display: true, text: 'Milliers d\'enseignants', color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        x: { grid: { display: false } },
      },
    },
  });
}

// ---------- Sources ----------
document.getElementById('sources-list').innerHTML = sources.map((s) => `
  <a href="${s.lien}" target="_blank" rel="noopener" class="glass-card-interactive p-5 block group">
    <p class="font-semibold text-white mb-1 group-hover:text-cyan-300 transition">${s.nom} ↗</p>
    <p class="text-sm text-slate-400">${s.desc}</p>
  </a>`).join('');

// ---------- Init ----------
renderRepartChart();
renderRepartList();
renderSalaires();
renderHistoryToggles();
updateHistoryChart();
