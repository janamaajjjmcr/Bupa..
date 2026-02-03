/**
 * IVI Portfolio Dashboard – بيانات ديناميكية حسب السنة والقسم والعميل
 */

let dashboardData = null;
let trendChart = null;
let selectedYear = '2024';
let selectedDept = '';
let selectedClientId = null;

const FEATURE_LABELS = {
  H4_chronicRate: 'H4 – Chronic Condition Rate (%)',
  H5_diagnosisDiversity: 'H5 – Diagnosis Diversity',
  H7_maternityRate: 'H7 – Maternity / High-Acuity Rate (%)',
  H2_inpatientRate: 'H2 – Inpatient Rate (%)',
  E2_preAuthRejection: 'E2 – PreAuth Rejection Rate (%)',
  E8_callResolutionHours: 'E8 – Call Resolution (hrs)',
  E1_reimbursementDays: 'E1 – Reimbursement Speed (days)',
  E7_unresolvedCallRate: 'E7 – Unresolved Call Rate (%)',
  U5_excessiveBillingFlag: 'U5 – Excessive Billing Flag (%)',
  U7_outpatientCostShare: 'U7 – Outpatient Cost Share (%)',
  U1_lossRatio: 'U1 – Loss Ratio (%)',
  U3_unitCostPerVisit: 'U3 – Unit Cost per Visit (SAR)'
};

async function loadData() {
  try {
    const res = await fetch('data.json');
    if (res.ok) {
      const data = await res.json();
      if (data.clients && data.clients.length) {
        dashboardData = data;
        return dashboardData;
      }
    }
  } catch (e) {
    console.warn('data.json not found or CORS, using built-in data');
  }
  dashboardData = getDefaultData();
  return dashboardData;
}

function getDefaultData() {
  return {
    overviewByYear: {
      '2024': {
        hero: { totalEarnedPremium: '1,245.2M SAR', totalMembers: '2,847,320', overallLossRatio: '5.3%', totalClaims: '1,892,450' },
        sectionA: { netBilled: '66.1M SAR', medicalSpendOutpatient: '58%', medicalSpendInpatient: '42%', chronicClaimsRate: '12.4%' },
        sectionB: { claimRejectionRate: '3.2%', preAuthRejectionRate: '1.8%', avgReimbursementDays: '4.2' },
        sectionC: { totalCalls: '284,520', complaintRate: '2.1%', unresolvedRate: '5.4%', avgResolutionTimeHours: '18.2' }
      },
      '2023': {
        hero: { totalEarnedPremium: '1,180.5M SAR', totalMembers: '2,721,100', overallLossRatio: '5.8%', totalClaims: '1,756,200' },
        sectionA: { netBilled: '68.5M SAR', medicalSpendOutpatient: '56%', medicalSpendInpatient: '44%', chronicClaimsRate: '13.1%' },
        sectionB: { claimRejectionRate: '3.5%', preAuthRejectionRate: '2.0%', avgReimbursementDays: '4.5' },
        sectionC: { totalCalls: '268,400', complaintRate: '2.3%', unresolvedRate: '6.1%', avgResolutionTimeHours: '19.5' }
      },
      '2022': {
        hero: { totalEarnedPremium: '1,095.0M SAR', totalMembers: '2,580,000', overallLossRatio: '6.2%', totalClaims: '1,620,800' },
        sectionA: { netBilled: '67.9M SAR', medicalSpendOutpatient: '54%', medicalSpendInpatient: '46%', chronicClaimsRate: '13.8%' },
        sectionB: { claimRejectionRate: '3.9%', preAuthRejectionRate: '2.3%', avgReimbursementDays: '4.8' },
        sectionC: { totalCalls: '252,100', complaintRate: '2.5%', unresolvedRate: '6.8%', avgResolutionTimeHours: '21.2' }
      }
    },
    clients: [
      { id: '136225600', name: 'SABIC Industrial', iviScore: 72.4, iviStatus: 'Good', features: { H4_chronicRate: 11.2, H5_diagnosisDiversity: 0.34, H7_maternityRate: 4.1, H2_inpatientRate: 38, E2_preAuthRejection: 1.2, E8_callResolutionHours: 16.5, E1_reimbursementDays: 3.8, E7_unresolvedCallRate: 4.2, U5_excessiveBillingFlag: 2.1, U7_outpatientCostShare: 62, U1_lossRatio: 4.8, U3_unitCostPerVisit: 245 } },
      { id: '136225601', name: 'Aramco', iviScore: 78.1, iviStatus: 'Excellent', features: { H4_chronicRate: 9.8, H5_diagnosisDiversity: 0.29, H7_maternityRate: 3.2, H2_inpatientRate: 35, E2_preAuthRejection: 0.9, E8_callResolutionHours: 12.1, E1_reimbursementDays: 3.2, E7_unresolvedCallRate: 3.1, U5_excessiveBillingFlag: 1.5, U7_outpatientCostShare: 65, U1_lossRatio: 4.2, U3_unitCostPerVisit: 228 } },
      { id: '136225602', name: 'STC', iviScore: 65.3, iviStatus: 'Fair', features: { H4_chronicRate: 14.1, H5_diagnosisDiversity: 0.41, H7_maternityRate: 5.2, H2_inpatientRate: 44, E2_preAuthRejection: 2.8, E8_callResolutionHours: 22.3, E1_reimbursementDays: 5.1, E7_unresolvedCallRate: 7.2, U5_excessiveBillingFlag: 3.4, U7_outpatientCostShare: 54, U1_lossRatio: 6.2, U3_unitCostPerVisit: 268 } },
      { id: '136225603', name: "Ma'aden", iviScore: 69.8, iviStatus: 'Good', features: { H4_chronicRate: 12.5, H5_diagnosisDiversity: 0.36, H7_maternityRate: 4.5, H2_inpatientRate: 40, E2_preAuthRejection: 1.9, E8_callResolutionHours: 19.2, E1_reimbursementDays: 4.5, E7_unresolvedCallRate: 5.8, U5_excessiveBillingFlag: 2.8, U7_outpatientCostShare: 58, U1_lossRatio: 5.5, U3_unitCostPerVisit: 252 } }
    ],
    trend: [{ year: 2022, ivi: 65.2 }, { year: 2023, ivi: 67.8 }, { year: 2024, ivi: 70.51 }],
    departmentViews: { finance: { label: 'Finance (U)' }, hr: { label: 'HR (H)' }, operations: { label: 'Operations (E)' } },
    recommendations: {
      finance: [ 'Loss ratio above 5% for 2 clients — review pricing and utilization.', 'Excessive billing flag elevated for STC — audit provider bills.', 'Increase outpatient share to reduce inpatient cost (target 65%).' ],
      hr: [ 'Chronic condition rate high for STC — recommend disease management program.', 'Maternity rate above portfolio average — enhance maternity benefits design.', 'Diagnosis diversity high — ensure network adequacy for complex cases.' ],
      operations: [ 'Pre-Auth rejection rate elevated — streamline approval workflow.', 'Unresolved call rate high for STC — increase support capacity.', 'Avg reimbursement speed above 5 days for 1 client — optimize processing.' ]
    },
    alert: { message: 'Loss Ratio Spike: SABIC Industrial (2.1% WoW)' }
  };
}

function getOverviewForYear() {
  if (!dashboardData || !dashboardData.overviewByYear) return null;
  return dashboardData.overviewByYear[selectedYear] || dashboardData.overviewByYear['2024'];
}

function renderHero() {
  const o = getOverviewForYear();
  if (!o || !o.hero) return;
  const h = o.hero;
  setText('hero-premium', h.totalEarnedPremium);
  setText('hero-members', h.totalMembers);
  setText('hero-loss', h.overallLossRatio);
  setText('hero-claims', h.totalClaims);
}

function renderSections() {
  const o = getOverviewForYear();
  if (!o) return;
  if (o.sectionA) {
    setText('perf-netBilled', o.sectionA.netBilled);
    setText('perf-op', o.sectionA.medicalSpendOutpatient);
    setText('perf-ip', o.sectionA.medicalSpendInpatient);
    setText('perf-chronic', o.sectionA.chronicClaimsRate);
  }
  if (o.sectionB) {
    setText('perf-rejection', o.sectionB.claimRejectionRate);
    setText('perf-preAuth', o.sectionB.preAuthRejectionRate);
    setText('perf-reimb', o.sectionB.avgReimbursementDays);
  }
  if (o.sectionC) {
    setText('perf-calls', o.sectionC.totalCalls);
    setText('perf-complaint', o.sectionC.complaintRate);
    setText('perf-unresolved', o.sectionC.unresolvedRate);
    setText('perf-resolution', o.sectionC.avgResolutionTimeHours);
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value != null ? value : '—';
}

function renderClientList() {
  const list = document.getElementById('clientList');
  if (!list || !dashboardData || !dashboardData.clients) return;
  const clients = dashboardData.clients;
  list.innerHTML = '';
  clients.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'client-item' + (selectedClientId === c.id ? ' active' : '');
    btn.dataset.clientId = c.id;
    btn.innerHTML = `<span class="client-name">${c.name}</span><span class="client-ivi">IVI ${c.iviScore}</span>`;
    btn.addEventListener('click', () => selectClient(c.id));
    list.appendChild(btn);
  });
}

function selectClient(id) {
  selectedClientId = id;
  renderClientList();
  renderClientDetail();
}

function renderClientDetail() {
  const placeholder = document.querySelector('.client-detail-placeholder');
  const scoreEl = document.getElementById('clientIviScore');
  const featuresEl = document.getElementById('clientFeatures');
  if (!scoreEl || !featuresEl) return;

  if (!selectedClientId || !dashboardData || !dashboardData.clients) {
    if (placeholder) placeholder.style.display = '';
    scoreEl.style.display = 'none';
    featuresEl.style.display = 'none';
    return;
  }

  const client = dashboardData.clients.find(c => c.id === selectedClientId);
  if (!client) return;

  if (placeholder) placeholder.style.display = 'none';
  scoreEl.style.display = 'block';
  featuresEl.style.display = 'block';
  scoreEl.innerHTML = `<strong>IVI Score:</strong> ${client.iviScore} <span class="badge badge-${(client.iviStatus || '').toLowerCase()}">${client.iviStatus || '—'}</span>`;

  const f = client.features || {};
  const entries = Object.keys(FEATURE_LABELS).map(key => ({
    key,
    label: FEATURE_LABELS[key],
    value: f[key] != null ? (key.includes('Diversity') ? Number(f[key]).toFixed(2) : f[key]) : '—'
  }));
  featuresEl.innerHTML = '<div class="features-grid">' + entries.map(e => `<div class="feature-row"><span class="feature-label">${e.label}</span><span class="feature-value">${e.value}</span></div>`).join('') + '</div>';
}

function renderRecommendations() {
  const ul = document.getElementById('recommendationsList');
  if (!ul || !dashboardData || !dashboardData.recommendations) return;
  const rec = dashboardData.recommendations;
  let items = [];
  if (selectedDept) {
    items = rec[selectedDept] || rec.finance || [];
  } else {
    ['finance', 'hr', 'operations'].forEach(d => {
      const label = (dashboardData.departmentViews && dashboardData.departmentViews[d] && dashboardData.departmentViews[d].label) || d;
      (rec[d] || []).forEach(text => items.push(`[${label}] ${text}`));
    });
  }
  ul.innerHTML = items.map(text => `<li>${text}</li>`).join('');
}

function renderTrendChart() {
  const canvas = document.getElementById('trendChart');
  if (!canvas || !dashboardData || !dashboardData.trend || !dashboardData.trend.length) return;
  const trend = dashboardData.trend;
  const labels = trend.map(d => String(d.year));
  const values = trend.map(d => d.ivi);
  if (trendChart) trendChart.destroy();
  trendChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'IVI Score',
        data: values,
        borderColor: '#0d2840',
        backgroundColor: 'rgba(13, 40, 64, 0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          min: Math.max(0, Math.min(...values) - 5),
          max: Math.min(100, Math.max(...values) + 5)
        }
      }
    }
  });
}

function renderAlert() {
  const msg = document.getElementById('alertMessage');
  if (!msg || !dashboardData || !dashboardData.alert) return;
  msg.textContent = dashboardData.alert.message || '';
}

function applyDeptFilter() {
  const sectionA = document.getElementById('overview-sectionA');
  const sectionB = document.getElementById('overview-sectionB');
  const sectionC = document.getElementById('overview-sectionC');
  if (!sectionA || !sectionB || !sectionC) return;
  if (!selectedDept) {
    sectionA.style.display = '';
    sectionB.style.display = '';
    sectionC.style.display = '';
    return;
  }
  if (selectedDept === 'finance' || selectedDept === 'hr') {
    sectionA.style.display = '';
    sectionB.style.display = 'none';
    sectionC.style.display = 'none';
  } else if (selectedDept === 'operations') {
    sectionA.style.display = 'none';
    sectionB.style.display = '';
    sectionC.style.display = '';
  } else {
    sectionA.style.display = '';
    sectionB.style.display = '';
    sectionC.style.display = '';
  }
}

function refreshOverview() {
  renderHero();
  renderSections();
  applyDeptFilter();
  renderRecommendations();
  renderTrendChart();
}

function initFilters() {
  const yearFilter = document.getElementById('yearFilter');
  const deptFilter = document.getElementById('deptFilter');
  if (yearFilter) {
    yearFilter.value = selectedYear;
    yearFilter.addEventListener('change', function () {
      selectedYear = this.value;
      refreshOverview();
    });
  }
  if (deptFilter) {
    deptFilter.value = selectedDept;
    deptFilter.addEventListener('change', function () {
      selectedDept = (this.value || '').trim();
      refreshOverview();
    });
  }
  applyDeptFilter();
}

function initRoles() {
  document.querySelectorAll('.role-item').forEach(el => {
    el.addEventListener('click', function () {
      document.querySelectorAll('.role-item').forEach(r => r.classList.remove('active'));
      this.classList.add('active');
      selectedDept = this.dataset.dept || '';
      const deptFilter = document.getElementById('deptFilter');
      if (deptFilter) deptFilter.value = selectedDept;
      refreshOverview();
    });
  });
}

function renderClient360() {
  const list = document.getElementById('client360List');
  if (!list || !dashboardData || !dashboardData.clients) return;
  list.innerHTML = '';
  dashboardData.clients.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'client-item' + (selectedClientId === c.id ? ' active' : '');
    btn.innerHTML = `<span class="client-name">${c.name}</span><span class="client-ivi">IVI ${c.iviScore}</span>`;
    btn.addEventListener('click', () => { selectClient(c.id); renderClient360(); renderClient360Detail(); });
    list.appendChild(btn);
  });
}

function renderClient360Detail() {
  const placeholder = document.querySelector('#panel-client360 .client-detail-placeholder');
  const scoreEl = document.getElementById('client360Score');
  const featuresEl = document.getElementById('client360Features');
  if (!scoreEl || !featuresEl) return;
  if (!selectedClientId || !dashboardData || !dashboardData.clients) {
    if (placeholder) placeholder.style.display = '';
    scoreEl.style.display = 'none';
    featuresEl.style.display = 'none';
    return;
  }
  const client = dashboardData.clients.find(c => c.id === selectedClientId);
  if (!client) return;
  if (placeholder) placeholder.style.display = 'none';
  scoreEl.style.display = 'block';
  featuresEl.style.display = 'block';
  scoreEl.innerHTML = `<strong>IVI Score:</strong> ${client.iviScore} <span class="badge badge-${(client.iviStatus || '').toLowerCase()}">${client.iviStatus || '—'}</span>`;
  const f = client.features || {};
  const entries = Object.keys(FEATURE_LABELS).map(key => ({
    label: FEATURE_LABELS[key],
    value: f[key] != null ? (key.includes('Diversity') ? Number(f[key]).toFixed(2) : f[key]) : '—'
  }));
  featuresEl.innerHTML = '<div class="features-grid">' + entries.map(e => `<div class="feature-row"><span class="feature-label">${e.label}</span><span class="feature-value">${e.value}</span></div>`).join('') + '</div>';
}

let predictiveChart = null;
function renderPredictive() {
  const canvas = document.getElementById('predictiveChart');
  const noteEl = document.getElementById('predictiveNote');
  if (!canvas || !dashboardData || !dashboardData.trend || !dashboardData.trend.length) return;
  const trend = dashboardData.trend;
  const labels = trend.map(d => String(d.year));
  const values = trend.map(d => d.ivi);
  const lastYear = trend[trend.length - 1].year;
  const predYear = lastYear + 1;
  const slope = values.length >= 2 ? (values[values.length - 1] - values[0]) / (values.length - 1) : 0;
  const predValue = Math.round((values[values.length - 1] + slope) * 10) / 10;
  const allLabels = [...labels, String(predYear)];
  const allValues = [...values, predValue];
  if (predictiveChart) predictiveChart.destroy();
  predictiveChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: allLabels,
      datasets: [
        { label: 'Actual', data: values, borderColor: '#0d2840', backgroundColor: 'rgba(13,40,64,0.1)', fill: true, tension: 0.3 },
        { label: 'Predicted', data: [...values.slice(0, -1).map(() => null), values[values.length - 1], predValue], borderColor: '#059669', borderDash: [5, 5], fill: false, tension: 0.3 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { min: 0, max: 100 } }
    }
  });
  if (noteEl) noteEl.textContent = `Predicted IVI for ${predYear}: ${predValue} (based on trend).`;
}

function renderRisk() {
  const tbody = document.getElementById('riskTableBody');
  if (!tbody || !dashboardData || !dashboardData.clients) return;
  const clients = dashboardData.clients;
  const rows = clients.map(c => {
    const f = c.features || {};
    const loss = f.U1_lossRatio != null ? f.U1_lossRatio : 0;
    const preAuth = f.E2_preAuthRejection != null ? f.E2_preAuthRejection : 0;
    const unresolved = f.E7_unresolvedCallRate != null ? f.E7_unresolvedCallRate : 0;
    const risk = loss > 5.5 || preAuth > 2 || unresolved > 6 ? 'High' : loss > 5 || unresolved > 5 ? 'Medium' : 'Low';
    return `<tr><td>${c.name}</td><td>${c.iviScore}</td><td>${loss}%</td><td>${preAuth}%</td><td>${unresolved}%</td><td><span class="risk-badge risk-${risk.toLowerCase()}">${risk}</span></td></tr>`;
  });
  tbody.innerHTML = rows.join('');
}

function renderBenchmark() {
  const tbody = document.getElementById('benchmarkTableBody');
  if (!tbody || !dashboardData || !dashboardData.clients) return;
  const clients = dashboardData.clients;
  const avgIvi = clients.reduce((s, c) => s + c.iviScore, 0) / clients.length;
  const avgU1 = clients.reduce((s, c) => s + (c.features && c.features.U1_lossRatio != null ? c.features.U1_lossRatio : 0), 0) / clients.length;
  const avgE2 = clients.reduce((s, c) => s + (c.features && c.features.E2_preAuthRejection != null ? c.features.E2_preAuthRejection : 0), 0) / clients.length;
  const avgH4 = clients.reduce((s, c) => s + (c.features && c.features.H4_chronicRate != null ? c.features.H4_chronicRate : 0), 0) / clients.length;
  const rows = clients.map(c => {
    const f = c.features || {};
    const u1 = f.U1_lossRatio != null ? f.U1_lossRatio : '—';
    const e2 = f.E2_preAuthRejection != null ? f.E2_preAuthRejection : '—';
    const h4 = f.H4_chronicRate != null ? f.H4_chronicRate : '—';
    const vs = c.iviScore >= avgIvi ? 'Above' : 'Below';
    return `<tr><td>${c.name}</td><td>${c.iviScore}</td><td>${u1}%</td><td>${e2}%</td><td>${h4}%</td><td><span class="benchmark-badge benchmark-${vs.toLowerCase()}">${vs} avg</span></td></tr>`;
  });
  tbody.innerHTML = rows.join('');
}

function initNav() {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      const page = this.dataset.page;
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      this.classList.add('active');
      document.querySelectorAll('.page-panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById('panel-' + page);
      if (panel) panel.classList.add('active');
      if (page === 'client360') { renderClient360(); renderClient360Detail(); }
      else if (page === 'predictive') renderPredictive();
      else if (page === 'risk') renderRisk();
      else if (page === 'benchmark') renderBenchmark();
    });
  });
  document.querySelectorAll('.role-item').forEach(el => {
    el.addEventListener('click', function () {
      if (this.dataset.dept) return;
      document.querySelectorAll('.role-item').forEach(r => r.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function initSearch() {
  const search = document.getElementById('searchContract');
  if (!search) return;
  search.addEventListener('input', function () {
    const q = (this.value || '').trim().toLowerCase();
    if (!dashboardData || !dashboardData.clients) return;
    const found = dashboardData.clients.find(c => String(c.id).includes(q) || (c.name || '').toLowerCase().includes(q));
    if (found && found.id !== selectedClientId) selectClient(found.id);
  });
}

function init() {
  loadData().then(() => {
    initFilters();
    initRoles();
    initNav();
    initSearch();
    refreshOverview();
    renderClientList();
    renderClientDetail();
    renderAlert();
  });
}

init();
