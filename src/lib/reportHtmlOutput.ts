// The report stylesheet is identical for every report, so the server inserts it
// after generation. Having the model re-type it used up roughly a third of the
// output budget and pushed large reports over the limit mid-table.
export const REPORT_CSS_PLACEHOLDER = '/*__SHTUDIO_REPORT_CSS__*/';

export const REPORT_CSS = `  :root {
    --primary: #2B6CB8;
    --primary-light: #4A90D9;
    --primary-dark: #1A4A8A;
    --accent: #F26522;
    --dark: #1A1A2E;
    --charcoal: #2D2D2D;
    --mid: #6B7280;
    --light-bg: #F7F9FC;
    --white: #ffffff;
    --green: #16A34A;
    --red: #DC2626;
    --border: #E2E8F0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--light-bg);
    color: var(--charcoal);
    line-height: 1.6;
  }

  h1, h2 { font-family: 'Dela Gothic One', sans-serif !important; }
  h3, h4, .section-label, .subsection-title { font-family: 'Space Grotesk', sans-serif !important; font-weight: 700; }

  /* -- HEADER -- */
  .header {
    background: var(--light-bg);
    color: var(--charcoal);
    padding: 0;
    position: relative;
  }
  .header-inner {
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 40px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
  }
  .header-logo-area {
    flex-shrink: 0;
  }
  .header-logo-area img {
    max-height: 60px;
    max-width: 200px;
    object-fit: contain;
    display: block;
  }
  .header-logo-text {
    font-family: 'Dela Gothic One', sans-serif;
    font-size: 32px;
    font-weight: 400;
    color: var(--charcoal);
    line-height: 1.1;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }
  .header-right {
    text-align: right;
  }
  .header-right .report-title {
    font-family: 'DM Serif Display', serif;
    font-size: 28px;
    font-weight: 400;
    color: var(--charcoal);
    letter-spacing: -0.3px;
    line-height: 1.2;
    margin-bottom: 4px;
  }
  .header-right .report-type {
    font-size: 13px;
    font-weight: 600;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 4px;
  }
  .header-right .period {
    font-size: 13px;
    color: var(--mid);
    letter-spacing: 0.04em;
    font-weight: 500;
  }
  .header-border {
    border-bottom: 1px solid var(--border);
  }
  .header-accent {
    height: 4px;
    background: linear-gradient(90deg, var(--accent) 0%, var(--charcoal) 100%);
  }

  /* -- MAIN -- */
  .main {
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 40px 60px;
  }

  /* -- SECTION TITLES -- */
  .section-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 6px;
  }
  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 28px;
    font-weight: 400;
    color: var(--charcoal);
    margin-bottom: 24px;
  }

  /* -- HERO SUMMARY -- */
  .hero-summary {
    background: var(--primary);
    border-radius: 16px;
    padding: 36px 40px;
    color: white;
    margin-bottom: 40px;
    position: relative;
    overflow: hidden;
  }
  .hero-summary p {
    font-size: 16px;
    opacity: 0.9;
    max-width: 680px;
    line-height: 1.7;
    margin-bottom: 28px;
  }
  .hero-summary p strong { opacity: 1; font-weight: 600; }
  .hero-kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .hero-kpi {
    background: rgba(255,255,255,0.12);
    border-radius: 10px;
    padding: 18px 20px;
    backdrop-filter: blur(4px);
  }
  .hero-kpi .kpi-label {
    font-size: 11px;
    opacity: 0.7;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    margin-bottom: 4px;
  }
  .hero-kpi .kpi-value {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.5px;
    line-height: 1;
  }
  .hero-kpi .kpi-sub {
    font-size: 12px;
    opacity: 0.65;
    margin-top: 4px;
  }

  /* -- METRICS GRID -- */
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 40px;
  }
  .metric-card {
    background: white;
    border-radius: 12px;
    padding: 20px 18px;
    border: 1px solid var(--border);
    transition: box-shadow 0.2s;
  }
  .metric-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
  .metric-card .m-label {
    font-size: 11px;
    color: var(--mid);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .metric-card .m-value {
    font-size: 22px;
    font-weight: 600;
    color: var(--charcoal);
    letter-spacing: -0.3px;
    line-height: 1;
    margin-bottom: 8px;
  }
  .metric-card .m-change {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 20px;
  }
  .m-change.up { background: #DCFCE7; color: var(--green); }
  .m-change.down { background: #FEE2E2; color: var(--red); }
  .m-change.good-down { background: #DCFCE7; color: var(--green); }
  .m-change.bad-up { background: #FEE2E2; color: var(--red); }
  .m-change.neutral { background: #F1F5F9; color: var(--mid); }

  .comparison-note {
    font-size: 13px;
    color: var(--mid);
    margin: -8px 0 16px 0;
    font-style: italic;
  }

  .internal-note-block {
    background: #FFF8E1;
    border-left: 4px solid #F26522;
    padding: 16px 20px;
    border-radius: 4px;
    margin: 16px 0;
  }
  .internal-note-block h3 {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #B8860B;
    margin: 0 0 8px 0;
  }

  /* -- CHART FALLBACKS -- */
  .chart-container:empty { display: none; }
  .chart-section:has(.chart-container:empty) { display: none; }

  /* -- BAR CHART -- */
  .chart-section {
    background: white;
    border-radius: 12px;
    padding: 28px 28px;
    border: 1px solid var(--border);
    margin-bottom: 40px;
  }
  .chart-section h3 {
    font-size: 14px;
    font-weight: 600;
    color: var(--charcoal);
    margin-bottom: 4px;
  }
  .chart-section .chart-sub {
    font-size: 12px;
    color: var(--mid);
    margin-bottom: 20px;
  }
  .bar-chart { display: flex; flex-direction: column; gap: 12px; }
  .bar-row { display: flex; align-items: center; gap: 12px; }
  .bar-row .bar-label {
    font-size: 12px;
    color: var(--mid);
    width: 60px;
    text-align: right;
    flex-shrink: 0;
  }
  .bar-track {
    flex: 1;
    background: var(--border);
    border-radius: 4px;
    height: 10px;
    overflow: hidden;
  }
  .bar-fill {
    height: 100%;
    border-radius: 4px;
    transition: width 1s ease;
  }
  .bar-row .bar-value {
    font-size: 12px;
    font-weight: 600;
    color: var(--charcoal);
    width: 60px;
    flex-shrink: 0;
  }

  /* -- FUNNEL -- */
  .funnel-section {
    background: white;
    border-radius: 12px;
    padding: 28px;
    border: 1px solid var(--border);
    margin-bottom: 40px;
  }
  .funnel-section h3 {
    font-size: 14px;
    font-weight: 600;
    color: var(--charcoal);
    margin-bottom: 4px;
  }
  .funnel-section .chart-sub {
    font-size: 12px;
    color: var(--mid);
    margin-bottom: 24px;
  }
  .funnel { display: flex; flex-direction: column; gap: 6px; align-items: center; }
  .funnel-step {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 24px;
    border-radius: 8px;
    color: white;
    font-weight: 600;
    transition: transform 0.15s;
    position: relative;
  }
  .funnel-step:hover { transform: translateX(4px); }
  .funnel-step .f-icon { font-size: 18px; }
  .funnel-step .f-text { flex: 1; }
  .funnel-step .f-name { font-size: 13px; opacity: 0.85; font-weight: 500; }
  .funnel-step .f-count { font-size: 22px; font-weight: 600; letter-spacing: -0.3px; }
  .funnel-step .f-rate {
    font-size: 12px;
    opacity: 0.75;
    background: rgba(0,0,0,0.15);
    padding: 3px 10px;
    border-radius: 20px;
  }
  .funnel-arrow {
    color: var(--mid);
    font-size: 18px;
    text-align: center;
  }

  /* -- CAMPAIGNS TABLE -- */
  .campaigns-section {
    background: white;
    border-radius: 12px;
    border: 1px solid var(--border);
    overflow: hidden;
    margin-bottom: 40px;
  }
  .campaigns-section .table-header {
    padding: 20px 24px 12px;
    border-bottom: 1px solid var(--border);
  }
  .campaigns-section .table-header h3 {
    font-size: 14px;
    font-weight: 600;
    color: var(--charcoal);
    margin-bottom: 2px;
  }
  .campaigns-section .table-header p {
    font-size: 12px;
    color: var(--mid);
  }
  table { width: 100%; border-collapse: collapse; }
  thead th {
    background: var(--light-bg);
    font-size: 11px;
    font-weight: 600;
    color: var(--mid);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 10px 16px;
    text-align: left;
  }
  thead th:not(:first-child) { text-align: right; }
  tbody td {
    padding: 14px 16px;
    font-size: 13px;
    border-top: 1px solid var(--border);
    vertical-align: middle;
  }
  tbody td:not(:first-child) { text-align: right; }
  tbody tr:hover td { background: #FAFBFC; }
  .campaign-name { font-weight: 600; color: var(--charcoal); max-width: 240px; }
  .campaign-badge {
    display: inline-block;
    font-size: 10px;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-left: 6px;
    vertical-align: middle;
  }
  .badge-top { background: #FEF3C7; color: #92400E; }
  .roas-pill {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-weight: 600;
    font-size: 12px;
  }
  .roas-high { background: #DCFCE7; color: var(--green); }
  .roas-low { background: #FEF9C3; color: #92400E; }

  /* -- TASKS -- */
  .tasks-section {
    margin-bottom: 40px;
  }
  .tasks-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .task-card {
    background: white;
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 16px 18px;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    transition: box-shadow 0.15s;
  }
  .task-card:hover { box-shadow: 0 2px 10px rgba(0,0,0,0.07); }
  .task-num {
    width: 28px;
    height: 28px;
    background: var(--primary);
    color: white;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .task-text {
    font-size: 13px;
    color: var(--charcoal);
    line-height: 1.5;
    font-weight: 500;
  }

  /* -- FOOTER -- */
  footer {
    background: var(--charcoal);
    color: rgba(255,255,255,0.6);
    text-align: center;
    padding: 28px 20px;
    font-size: 12px;
  }
  footer a { color: var(--accent); text-decoration: none; }
  footer .footer-logo {
    margin-bottom: 8px;
  }
  footer .footer-logo img {
    height: 28px;
    width: auto;
    display: inline-block;
  }

  /* -- DIVIDER -- */
  .section-divider {
    height: 1px;
    background: var(--border);
    margin: 40px 0;
  }

  /* -- ROAS HIGHLIGHT -- */
  .roas-highlight {
    background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%);
    border-radius: 16px;
    padding: 32px 36px;
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 40px;
  }
  .roas-highlight .rh-label {
    font-size: 13px;
    opacity: 0.7;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    margin-bottom: 4px;
  }
  .roas-highlight .rh-value {
    font-size: 52px;
    font-weight: 800;
    letter-spacing: -2px;
    line-height: 1;
    color: #7DD3FC;
  }
  .roas-highlight .rh-desc {
    font-size: 14px;
    opacity: 0.75;
    max-width: 380px;
    line-height: 1.6;
  }
  .roas-highlight .rh-desc strong { opacity: 1; color: white; }

  @media (max-width: 680px) {
    .header-inner { flex-direction: column; align-items: flex-start; }
    .metrics-grid { grid-template-columns: repeat(2, 1fr); }
    .hero-kpis { grid-template-columns: repeat(1, 1fr); }
    .tasks-grid { grid-template-columns: 1fr; }
    .roas-highlight { flex-direction: column; }
    .main { padding: 24px 20px 40px; }
  }

  /* -- PDF / PRINT -- keep backgrounds and avoid slicing cards across pages.
     Server-side PDF generation paginates the report to A4; browsers ignore
     break-inside:avoid on boxes taller than a page, so this only prevents
     awkward splits and never clips oversized sections. */
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .metric-card, .hero-summary, .hero-kpi, .chart-container, .chart-section,
  .roas-highlight, .task-card, table, tr {
    break-inside: avoid;
  }`;

// Put the stylesheet into generated HTML. Tolerates the model dropping the
// placeholder (inserts before </head>) or writing the full stylesheet anyway.
export function insertReportCss(html: string): string {
  if (html.includes(REPORT_CSS_PLACEHOLDER)) {
    let inserted = false;
    return html.split(REPORT_CSS_PLACEHOLDER).reduce((out, part) => {
      if (inserted) return out + part;
      inserted = true;
      return `${out}\n${REPORT_CSS}\n${part}`;
    });
  }
  if (/:root\s*\{[^}]*--primary\s*:/.test(html)) return html;

  const styleTag = `<style>\n${REPORT_CSS}\n</style>\n`;
  const headEnd = html.search(/<\/head>/i);
  return headEnd === -1
    ? styleTag + html
    : html.slice(0, headEnd) + styleTag + html.slice(headEnd);
}

// Previous reports are sent as data context only; their CSS is noise.
export function stripStyles(html: string): string {
  return html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

// A response that was cut off is still usable if the report itself finished
// (only the trailing SOURCE_NUMBERS block was lost).
export function hasCompleteHtml(response: string): boolean {
  return /<\/html>/i.test(response);
}
