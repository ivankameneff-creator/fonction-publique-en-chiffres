// ============================================================
// shared.js — thème Chart.js sombre + plugin d'annotations
// (lignes verticales présidentielles / Covid / prévisions)
// ============================================================

import { historyEvents } from '../data/fonctionnaires.js';

export function initChartTheme() {
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.borderColor = 'rgba(255,255,255,0.08)';
  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
}

export const annotationsPlugin = {
  id: 'annotations',
  afterDraw(chart) {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea || !scales.x) return;
    const labels = chart.data.labels.map(Number);
    const x = scales.x;
    // Position x d'une année, avec interpolation entre deux étiquettes
    const px = (year) => {
      if (labels.includes(year)) return x.getPixelForValue(String(year));
      let i = 0;
      while (i < labels.length - 1 && labels[i + 1] < year) i++;
      const x0 = x.getPixelForValue(String(labels[i]));
      const x1 = x.getPixelForValue(String(labels[i + 1]));
      return x0 + ((year - labels[i]) / (labels[i + 1] - labels[i])) * (x1 - x0);
    };
    // Couleurs surchargeables via chart.options.plugins.annotations
    const cfg = (chart.options.plugins && chart.options.plugins.annotations) || {};
    const cElection = cfg.election ?? '#a5b4fc';
    const cCovid = cfg.covid ?? '#f87171';
    const cPrev = cfg.prevision ?? '#fbbf24';
    const labelBg = cfg.labelBg ?? 'rgba(2,6,23,0.8)';
    const labelStroke = cfg.labelStroke ?? null;
    ctx.save();
    historyEvents.forEach((ev, i) => {
      const xPix = px(ev.year);
      const color = ev.type === 'covid' ? cCovid
        : ev.type === 'prevision' ? cPrev
        : cElection;
      // Ligne verticale pointillée
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = color;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(xPix, chartArea.top);
      ctx.lineTo(xPix, chartArea.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      // Étiquette en haut, sur deux rangs alternés pour éviter les chevauchements
      const row = i % 2;
      const y = chartArea.top + 13 + row * 17;
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      const tag = ev.label;
      const w = ctx.measureText(tag).width + 12;
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = labelBg;
      ctx.beginPath();
      ctx.roundRect(xPix - w / 2, y - 10, w, 15, 7);
      ctx.fill();
      if (labelStroke) {
        ctx.strokeStyle = labelStroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      ctx.fillText(tag, xPix, y + 1.5);
    });
    ctx.restore();
  },
};
