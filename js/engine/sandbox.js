const sandboxState = {
  preset: 'ecommerce',
  mau: 50000,
  storageGb: 250,
  redundancy: 'ZRS',
  reserved: false
};

const PRESET_CONFIGS = {
  ecommerce: {
    name: 'Online Store (PaaS)',
    model: 'PaaS (Managed)',
    overhead: 'Zero OS patching; scales automatically on visitor spikes',
    baseCompute: 75,
    computePer10kMau: 28,
    storageRatePerGb: 0.14,
    networkBase: 22,
    baseSla: 99.95,
    services: [
      { name: 'Azure App Service (Web & Checkout)', role: 'Runs website code without touching OS updates', sla: '99.95%' },
      { name: 'Azure SQL Database (Orders)', role: 'Neat relational tables for customer purchases', sla: '99.99%' },
      { name: 'Azure Front Door + Firewall', role: 'Speeds up global loading & blocks attacks', sla: '99.99%' }
    ]
  },
  serverless: {
    name: 'Event API (Serverless)',
    model: 'Serverless Consumption',
    overhead: 'Scales to zero ($0 idle compute when quiet)',
    baseCompute: 12,
    computePer10kMau: 14,
    storageRatePerGb: 0.18,
    networkBase: 15,
    baseSla: 99.95,
    services: [
      { name: 'Azure Functions (Motion-Sensor Code)', role: 'Wakes up on events and bills per millisecond', sla: '99.95%' },
      { name: 'Azure Cosmos DB (Global NoSQL)', role: '<10ms reads/writes worldwide', sla: '99.99%' },
      { name: 'Azure API Management', role: 'Protects APIs & checks user tokens', sla: '99.95%' }
    ]
  },
  hybrid: {
    name: 'Hybrid Office (IaaS)',
    model: 'IaaS + Hybrid',
    overhead: 'You patch Windows/Linux; full control over servers',
    baseCompute: 160,
    computePer10kMau: 42,
    storageRatePerGb: 0.11,
    networkBase: 65,
    baseSla: 99.9,
    services: [
      { name: 'Virtual Machine Scale Set', role: 'Auto-scaled VMs across separate buildings', sla: '99.99%' },
      { name: 'VPN Gateway / ExpressRoute', role: 'Encrypted tunnel linking office to Azure', sla: '99.95%' },
      { name: 'Azure Backup Vault', role: 'Automated snapshots & disaster safety net', sla: '99.90%' }
    ]
  }
};

export function updateSandboxMath() {
  const cfg = PRESET_CONFIGS[sandboxState.preset];
  const redMult = sandboxState.redundancy === 'LRS' ? 1.0 : sandboxState.redundancy === 'ZRS' ? 1.25 : 1.75;
  const discount = sandboxState.reserved ? 0.68 : 1.0;

  const computeCost = Math.round((cfg.baseCompute + (sandboxState.mau / 10000) * cfg.computePer10kMau) * discount);
  const storageCost = Math.round(sandboxState.storageGb * cfg.storageRatePerGb * redMult);
  const networkCost = Math.round(cfg.networkBase + (sandboxState.mau / 25000) * 8);
  const total = computeCost + storageCost + networkCost;

  let sla = cfg.baseSla;
  if (sandboxState.redundancy === 'ZRS') sla = Math.min(99.99, +(sla + 0.03).toFixed(2));
  if (sandboxState.redundancy === 'GRS') sla = Math.min(99.99, +(sla + 0.04).toFixed(2));
  const downtimeMins = (((100 - sla) / 100) * 43800).toFixed(1);

  document.getElementById('mauValueLabel').textContent = sandboxState.mau.toLocaleString() + ' users';
  document.getElementById('storageValueLabel').textContent = sandboxState.storageGb.toLocaleString() + ' GB';
  document.getElementById('estMonthlyCost').textContent = '$' + total.toLocaleString() + '/mo';
  document.getElementById('estCostPerUser').textContent = '$' + (total / sandboxState.mau).toFixed(4) + ' per visitor';
  document.getElementById('estCompositeSla').textContent = sla + '%';
  document.getElementById('estDowntime').textContent = '~' + downtimeMins + ' min max downtime/mo';
  document.getElementById('estServiceModel').textContent = cfg.model;
  document.getElementById('estMgmtOverhead').textContent = cfg.overhead;
  document.getElementById('sandboxPresetBadge').textContent = cfg.name;

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    const active = btn.dataset.preset === sandboxState.preset;
    btn.className =
      'preset-btn px-3 py-2.5 rounded-xl border text-left transition-all ' +
      (active
        ? 'border-sky-500 bg-sky-500/12 text-sky-600 dark:text-sky-400'
        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/70');
  });

  document.querySelectorAll('.red-btn').forEach((btn) => {
    const active = btn.dataset.red === sandboxState.redundancy;
    btn.className =
      'red-btn px-3 py-2 rounded-xl border text-center text-xs font-mono font-semibold transition-all ' +
      (active
        ? 'border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-400'
        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800');
  });

  const costs = [computeCost, storageCost, networkCost];
  document.getElementById('sandboxServicesList').innerHTML = cfg.services
    .map(
      (svc, idx) =>
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">' +
          '<div>' +
            '<div class="text-xs font-bold text-slate-900 dark:text-white">' + svc.name + '</div>' +
            '<div class="text-[11px] text-slate-500 mt-0.5">' + svc.role + '</div>' +
          '</div>' +
          '<div class="flex items-center gap-3 shrink-0">' +
            '<span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">SLA ' + svc.sla + '</span>' +
            '<span class="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 w-16 text-right">$' + costs[idx] + '/mo</span>' +
          '</div>' +
        '</div>'
    )
    .join('');

  const redExplain =
    sandboxState.redundancy === 'LRS'
      ? 'LRS keeps 3 copies in 1 building (cheapest, 11 nines).'
      : sandboxState.redundancy === 'ZRS'
      ? 'ZRS spreads 3 copies across 3 separate buildings so a single building blackout causes zero downtime.'
      : 'GRS copies your data 300+ miles away to a paired city for maximum disaster safety.';

  document.getElementById('sandboxPlainTakeaway').innerHTML =
    '<strong>Why this bill looks like this:</strong> ' +
    redExplain +
    (sandboxState.reserved
      ? ' Your 1-Year Reservation cut compute charges by ~32%!'
      : ' Toggle 1-Year Reservations above if this app runs steadily all year to save ~32% on compute.');
}

export function initSandboxListeners() {
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sandboxState.preset = btn.dataset.preset;
      updateSandboxMath();
    });
  });

  document.querySelectorAll('.red-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sandboxState.redundancy = btn.dataset.red;
      updateSandboxMath();
    });
  });

  document.getElementById('mauSlider').addEventListener('input', (e) => {
    sandboxState.mau = +e.target.value;
    updateSandboxMath();
  });

  document.getElementById('storageSlider').addEventListener('input', (e) => {
    sandboxState.storageGb = +e.target.value;
    updateSandboxMath();
  });

  document.getElementById('reservedToggle').addEventListener('change', (e) => {
    sandboxState.reserved = e.target.checked;
    updateSandboxMath();
  });
}
