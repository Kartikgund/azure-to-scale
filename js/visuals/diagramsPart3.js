import { svgWrap, tipAttr } from './svgCore.js';

/**
 * Module 11: Zero Trust & 7-Layer Defense in Depth (clean stepped layers, theme-safe!)
 */
export function buildSecuritySVG(step) {
  const layers = [
    { num: 1, name: '1. Physical Security (Guards & Biometrics)', w: 580, color: '#64748b', grp: 2 },
    { num: 2, name: '2. Identity & Access (Entra ID & MFA)', w: 510, color: '#6366f1', grp: 2 },
    { num: 3, name: '3. Perimeter (DDoS Shield & Edge Firewall)', w: 440, color: '#0284c7', grp: 2 },
    { num: 4, name: '4. Network (Private VNets & NSG Bouncers)', w: 370, color: '#0ea5e9', grp: 3 },
    { num: 5, name: '5. Compute (OS Updates & Antivirus)', w: 300, color: '#14b8a6', grp: 3 },
    { num: 6, name: '6. Application (Key Vault & App Firewall)', w: 230, color: '#10b981', grp: 3 },
    { num: 7, name: '7. YOUR DATA (Encrypted Crown Jewels)', w: 165, color: '#f59e0b', grp: 3 }
  ];

  let html = `<text x="320" y="24" text-anchor="middle" class="svg-muted text-[10.5px] font-mono">DEFENSE IN DEPTH: 7 LAYERED SECURITY WALLS AROUND YOUR DATA</text>`;

  layers.forEach((l, idx) => {
    const y = 38 + idx * 34;
    const x = 320 - l.w / 2;
    const highlight = (step === 2 && l.grp === 2) || (step === 3 && l.grp === 3) || step === 1 || step === 4;
    const isData = l.num === 7;
    html +=
      '<g ' + tipAttr(l.name, isData ? 'The crown jewels at the center—protected by encryption at rest and in transit.' : 'Stops attackers if an outer layer is ever breached.') + ' opacity="' + (highlight ? 1 : 0.36) + '">' +
        '<rect x="' + x + '" y="' + y + '" width="' + l.w + '" height="28" rx="8" class="' + (isData ? '' : 'svg-card-bg') + '" fill="' + (isData ? 'rgba(245,158,11,0.20)' : '') + '" stroke="' + l.color + '" stroke-width="' + (highlight ? 2.1 : 1.2) + '"/>' +
        '<text x="320" y="' + (y + 18) + '" text-anchor="middle" class="' + (isData ? 'fill-amber-500' : 'svg-title') + ' text-[10.5px] font-mono font-bold">' + l.name + '</text>' +
      '</g>';
  });

  if (step === 1) {
    html += '<rect x="110" y="286" width="420" height="34" rx="10" fill="#0284c7"/>' +
      '<text x="320" y="307" text-anchor="middle" fill="#fff" class="text-[10.5px] font-mono font-bold">Zero Trust: Verify Explicitly • Least Privilege • Assume Breach</text>';
  } else if (step === 4) {
    html += '<rect x="100" y="286" width="440" height="34" rx="10" fill="#059669"/>' +
      '<text x="320" y="307" text-anchor="middle" fill="#fff" class="text-[10.5px] font-mono font-bold">Defender for Cloud (Secure Score) + Microsoft Sentinel (AI Watchtower)</text>';
  }

  return svgWrap(html);
}

/**
 * Module 12: Cost Management, Calculators & SLAs (distinct visual per step!)
 */
export function buildCostSlaSVG(step) {
  // Step 1: Dedicated Pricing vs TCO Calculator comparison
  if (step === 1) {
    return svgWrap(`
      <text x="320" y="34" text-anchor="middle" class="svg-muted text-[11px] font-mono">WHICH FREE COST CALCULATOR DO YOU NEED?</text>

      <g ${tipAttr('Azure Pricing Calculator', 'Like building a shopping cart for a brand-new cloud project before spending $1.')}>
        <rect x="28" y="56" width="275" height="235" rx="16" class="svg-card-bg" stroke="#0ea5e9" stroke-width="2.2"/>
        <rect x="48" y="72" width="235" height="36" rx="9" fill="url(#azBlueGrad)"/>
        <text x="165" y="94" text-anchor="middle" fill="#fff" class="font-bold text-xs">1. Pricing Calculator</text>
        <text x="165" y="132" text-anchor="middle" class="fill-sky-500 font-bold text-[11px]">For Brand-New Cloud Builds</text>
        <rect x="48" y="150" width="235" height="36" rx="8" class="svg-subcard-bg"/>
        <text x="165" y="172" text-anchor="middle" class="svg-title text-[10px] font-mono">Pick Region + VM Size + Storage</text>
        <rect x="48" y="196" width="235" height="36" rx="8" class="svg-subcard-bg"/>
        <text x="165" y="218" text-anchor="middle" class="svg-title text-[10px] font-mono">Outputs: Est. Monthly Azure Bill</text>
        <text x="165" y="264" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Ingress (In) = Free • Egress (Out) = Metered</text>
      </g>

      <g ${tipAttr('Total Cost of Ownership (TCO) Calculator', 'Compares your existing office server costs (power, AC, rent, IT labor) against moving to Azure.')}>
        <rect x="337" y="56" width="275" height="235" rx="16" class="svg-card-bg" stroke="#10b981" stroke-width="2.2"/>
        <rect x="357" y="72" width="235" height="36" rx="9" fill="url(#emeraldGrad)"/>
        <text x="474" y="94" text-anchor="middle" fill="#fff" class="font-bold text-xs">2. TCO Calculator</text>
        <text x="474" y="132" text-anchor="middle" class="fill-emerald-500 font-bold text-[11px]">For Moving Existing Office Servers</text>
        <rect x="357" y="150" width="235" height="36" rx="8" class="svg-subcard-bg"/>
        <text x="474" y="172" text-anchor="middle" class="svg-title text-[10px] font-mono">Enter Local Power, AC &amp; Staff Costs</text>
        <rect x="357" y="196" width="235" height="36" rx="8" class="svg-subcard-bg"/>
        <text x="474" y="218" text-anchor="middle" class="svg-title text-[10px] font-mono">Outputs: 5-Year Migration Savings</text>
        <text x="474" y="264" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Best for CFO / Boss Migration Reports</text>
      </g>
    `);
  }

  // Step 2: Cost Optimization Waterfall
  if (step === 2) {
    return buildCostWaterfallSVG();
  }

  // Step 3: Dedicated SLA Uptime Meter (fixing the old Step 3/4 duplicate!)
  if (step === 3) {
    const tiers = [
      { sla: 'Free / Preview', down: 'No Guarantee (0%)', barW: 36, color: '#64748b', note: 'Never use for critical live apps' },
      { sla: '99.9% (Three Nines)', down: '43.8 min / month down', barW: 190, color: '#f59e0b', note: 'Single VM with Premium SSD' },
      { sla: '99.99% (Four Nines)', down: '4.38 min / month down', barW: 255, color: '#0ea5e9', note: 'VMs across 2+ Availability Zones' },
      { sla: '99.999% (Five Nines)', down: '26 sec / month down', barW: 300, color: '#10b981', note: 'Cosmos DB multi-region active writes' }
    ].map((t, i) => {
      const y = 62 + i * 62;
      return (
        '<g ' + tipAttr(t.sla, t.note) + '>' +
          '<rect x="30" y="' + y + '" width="580" height="50" rx="12" class="svg-card-bg" stroke="' + t.color + '" stroke-width="1.6"/>' +
          '<text x="46" y="' + (y + 22) + '" fill="' + t.color + '" class="font-mono font-bold text-xs">' + t.sla + '</text>' +
          '<text x="46" y="' + (y + 39) + '" class="svg-muted text-[9.5px]">' + t.note + '</text>' +
          '<rect x="290" y="' + (y + 12) + '" width="300" height="10" rx="5" class="svg-subcard-bg"/>' +
          '<rect x="290" y="' + (y + 12) + '" width="' + t.barW + '" height="10" rx="5" fill="' + t.color + '"/>' +
          '<text x="590" y="' + (y + 39) + '" text-anchor="end" class="svg-title text-[10px] font-mono font-semibold">' + t.down + '</text>' +
        '</g>'
      );
    }).join('');

    return svgWrap(`
      <text x="320" y="34" text-anchor="middle" class="svg-muted text-[11px] font-mono">WHAT SLA UPTIME PERCENTAGES MEAN IN REAL MINUTES</text>
      ${tiers}
    `);
  }

  // Step 4: Composite SLA Multiplication
  return svgWrap(`
    <text x="320" y="36" text-anchor="middle" class="svg-muted text-[11px] font-mono">COMPOSITE SLA: CHAINED PIECES MULTIPLY DOWNWARD</text>

    <rect x="35" y="105" width="160" height="105" rx="14" class="svg-card-bg" stroke="#0ea5e9" stroke-width="2.2"/>
    <text x="115" y="138" text-anchor="middle" class="svg-title font-bold text-xs">App Service Web</text>
    <text x="115" y="164" text-anchor="middle" class="fill-sky-500 font-mono font-bold text-base">99.95%</text>
    <text x="115" y="185" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">~21.9 min/mo</text>

    <text x="218" y="164" text-anchor="middle" class="fill-amber-500 font-bold text-xl">×</text>

    <rect x="240" y="105" width="160" height="105" rx="14" class="svg-card-bg" stroke="#6366f1" stroke-width="2.2"/>
    <text x="320" y="138" text-anchor="middle" class="svg-title font-bold text-xs">Azure SQL DB</text>
    <text x="320" y="164" text-anchor="middle" class="fill-indigo-500 font-mono font-bold text-base">99.99%</text>
    <text x="320" y="185" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">~4.38 min/mo</text>

    <text x="423" y="164" text-anchor="middle" class="fill-emerald-500 font-bold text-xl">=</text>

    <rect x="445" y="95" width="168" height="125" rx="16" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.5"/>
    <text x="529" y="128" text-anchor="middle" class="fill-emerald-500 font-bold text-xs">COMPOSITE SLA</text>
    <text x="529" y="160" text-anchor="middle" class="fill-emerald-500 font-mono font-bold text-xl">99.94%</text>
    <text x="529" y="184" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">0.9995 × 0.9999</text>
    <text x="529" y="201" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">~26.3 min/mo</text>

    <rect x="85" y="248" width="470" height="36" rx="10" class="svg-subcard-bg" stroke="rgba(148,163,184,0.4)"/>
    <text x="320" y="270" text-anchor="middle" class="svg-title text-[10.5px] font-mono">Serial chain lowers uptime; parallel backup paths raise uptime!</text>
  `);
}

function buildCostWaterfallSVG() {
  return svgWrap(`
    <text x="45" y="52" class="svg-muted text-[11px] font-mono">MONTHLY CLOUD BILL SAVINGS WATERFALL</text>
    <rect x="55" y="80" width="110" height="185" rx="10" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2"/>
    <text x="110" y="168" text-anchor="middle" class="fill-red-500 font-bold text-sm font-mono">$1,000/mo</text>
    <text x="110" y="186" text-anchor="middle" class="svg-muted text-[9.5px]">100% Retail</text>
    <text x="110" y="286" text-anchor="middle" class="svg-title text-[10.5px] font-semibold">Pay-As-You-Go</text>

    <rect x="195" y="115" width="110" height="150" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
    <text x="250" y="185" text-anchor="middle" class="fill-sky-500 font-bold text-sm font-mono">$810/mo</text>
    <text x="250" y="203" text-anchor="middle" class="svg-muted text-[9.5px]">Right-Sized VM</text>
    <text x="250" y="286" text-anchor="middle" class="svg-title text-[10.5px] font-semibold">Azure Advisor</text>

    <rect x="335" y="175" width="110" height="90" rx="10" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2"/>
    <text x="390" y="218" text-anchor="middle" class="fill-emerald-500 font-bold text-sm font-mono">$340/mo</text>
    <text x="390" y="236" text-anchor="middle" class="fill-emerald-500 text-[9.5px] font-bold">-66% Saved!</text>
    <text x="390" y="286" text-anchor="middle" class="svg-title text-[10.5px] font-semibold">1-3 Yr Reserve + AHB</text>

    <rect x="475" y="150" width="115" height="115" rx="10" class="svg-card-bg" stroke="#f59e0b" stroke-width="2"/>
    <text x="532" y="182" text-anchor="middle" class="fill-amber-500 font-bold text-[11px]">BUDGET GUARD</text>
    <text x="532" y="203" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Alert @ 80% ($272)</text>
    <text x="532" y="223" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Spot VMs (-90%)</text>
    <text x="532" y="286" text-anchor="middle" class="svg-title text-[10.5px] font-semibold">Cost Alerts</text>
  `);
}

/**
 * Module 13: Governance Guardrails (Policy, Locks, Tags)
 */
export function buildGuardrailsSVG(step, simState) {
  const mode = simState.m13Action || (step <= 2 ? (step === 2 ? 'policyDeny' : 'policyAllow') : step === 3 ? 'lockTest' : 'tagView');
  const isPolicyMode = mode === 'policyAllow' || mode === 'policyDeny';
  const isBlocked = mode === 'policyDeny' || mode === 'lockTest';

  return svgWrap(`
    <rect x="24" y="118" width="146" height="102" rx="14" class="svg-card-bg" stroke="#6366f1" stroke-width="2"/>
    <text x="97" y="150" text-anchor="middle" class="svg-title font-bold text-xs">${
      isPolicyMode ? 'Dev (Contributor)' : mode === 'lockTest' ? 'Admin (Owner!)' : 'FinOps Billing'
    }</text>
    <text x="97" y="170" text-anchor="middle" class="fill-indigo-500 text-[10px] font-mono">${
      mode === 'policyAllow' ? 'Create in Central India' : mode === 'policyDeny' ? 'Create in West EU' : mode === 'lockTest' ? 'DELETE Prod VNet' : 'Assign Cost Tags'
    }</text>
    <text x="97" y="192" text-anchor="middle" class="svg-muted text-[9px] font-mono">Has RBAC Permission</text>

    <line x1="172" y1="169" x2="254" y2="169" stroke="${isBlocked ? '#ef4444' : '#38bdf8'}" stroke-width="3" class="flow-line" marker-end="${isBlocked ? 'url(#arrowRed)' : 'url(#arrowBlue)'}"/>

    <rect x="258" y="75" width="164" height="190" rx="16" fill="${isPolicyMode ? 'rgba(14,165,233,0.10)' : 'rgba(245,158,11,0.10)'}" stroke="${isPolicyMode ? '#0ea5e9' : '#f59e0b'}" stroke-width="2.2"/>
    <text x="340" y="106" text-anchor="middle" class="${isPolicyMode ? 'fill-sky-500' : 'fill-amber-500'} font-bold text-xs">${
      isPolicyMode ? 'AZURE POLICY' : mode === 'lockTest' ? 'RESOURCE LOCK' : 'TAGS &amp; PURVIEW'
    }</text>
    <text x="340" y="126" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">${
      isPolicyMode ? 'Allowed Regions Rule' : mode === 'lockTest' ? 'CanNotDelete Cap' : 'CostCenter: Finance'
    }</text>

    <rect x="274" y="144" width="132" height="54" rx="10" class="svg-card-bg" stroke="${isBlocked ? '#ef4444' : '#10b981'}" stroke-width="1.6"/>
    <text x="340" y="168" text-anchor="middle" class="${isBlocked ? 'fill-red-500' : 'fill-emerald-500'} font-bold text-[11px]">${
      isBlocked ? '✕ BLOCKED!' : '✓ APPROVED'
    }</text>
    <text x="340" y="185" text-anchor="middle" class="svg-muted text-[9px] font-mono">${
      mode === 'policyDeny' ? 'Wrong Region!' : mode === 'lockTest' ? 'Overrides Owner!' : mode === 'policyAllow' ? 'Compliant Region' : 'No Auto-Inherit!'
    }</text>

    <text x="340" y="236" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">${
      isPolicyMode ? 'Controls WHAT is built' : mode === 'lockTest' ? 'Protects LIVE assets' : 'Tracks WHO pays bill'
    }</text>

    <rect x="462" y="112" width="152" height="116" rx="14" class="svg-card-bg" stroke="#64748b" stroke-width="1.5"/>
    <text x="538" y="148" text-anchor="middle" class="svg-title font-bold text-xs">Azure Resource</text>
    <text x="538" y="168" text-anchor="middle" class="svg-muted text-[10px] font-mono">${
      mode === 'tagView' ? 'Tag: Dept=Finance' : isBlocked ? '🔒 Safe &amp; Unchanged' : '✓ Deployed Safely'
    }</text>
    <text x="538" y="196" text-anchor="middle" class="fill-emerald-500 text-[9.5px] font-mono">Governed by ARM</text>
  `);
}

/**
 * Module 14: Management Tools & Monitoring
 */
export function buildManagementToolsSVG(step) {
  return svgWrap(`
    <g opacity="${step <= 2 ? 1 : 0.55}" class="node-transition">
      <rect x="24" y="45" width="165" height="54" rx="11" class="svg-card-bg" stroke="#0ea5e9" stroke-width="1.8"/>
      <text x="106" y="70" text-anchor="middle" class="svg-title font-bold text-xs">Azure Portal</text>
      <text x="106" y="86" text-anchor="middle" class="fill-sky-500 text-[9.5px] font-mono">Visual Web Website</text>

      <rect x="24" y="112" width="165" height="54" rx="11" class="svg-card-bg" stroke="#10b981" stroke-width="1.8"/>
      <text x="106" y="137" text-anchor="middle" class="svg-title font-bold text-xs">Azure Cloud Shell</text>
      <text x="106" y="153" text-anchor="middle" class="fill-emerald-500 text-[9.5px] font-mono">Browser CLI &amp; PowerShell</text>

      <rect x="24" y="179" width="165" height="54" rx="11" class="svg-card-bg" stroke="#6366f1" stroke-width="1.8"/>
      <text x="106" y="204" text-anchor="middle" class="svg-title font-bold text-xs">Bicep &amp; ARM IaC</text>
      <text x="106" y="220" text-anchor="middle" class="fill-indigo-500 text-[9.5px] font-mono">Reusable Code Blueprints</text>

      <rect x="24" y="246" width="165" height="54" rx="11" class="svg-card-bg" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="106" y="271" text-anchor="middle" class="svg-title font-bold text-xs">Azure Arc</text>
      <text x="106" y="287" text-anchor="middle" class="fill-amber-500 text-[9.5px] font-mono">Office &amp; Multi-Cloud</text>
    </g>

    <line x1="192" y1="172" x2="242" y2="172" stroke="#38bdf8" stroke-width="3" class="flow-line" marker-end="url(#arrowBlue)"/>
    <rect x="245" y="102" width="145" height="140" rx="16" fill="url(#azBlueGrad)"/>
    <text x="317" y="156" text-anchor="middle" fill="#fff" class="font-bold text-xs">AZURE RESOURCE</text>
    <text x="317" y="174" text-anchor="middle" fill="#fff" class="font-bold text-xs">MANAGER (ARM)</text>
    <text x="317" y="196" text-anchor="middle" fill="#e0f2fe" class="text-[9.5px] font-mono">Single Control Door</text>

    <line x1="393" y1="172" x2="438" y2="172" stroke="#10b981" stroke-width="3" class="flow-line" marker-end="url(#arrowEmerald)"/>
    <g opacity="${step >= 3 ? 1 : 0.55}" class="node-transition">
      <rect x="442" y="55" width="175" height="72" rx="12" class="svg-card-bg" stroke="#0ea5e9" stroke-width="2"/>
      <text x="529" y="85" text-anchor="middle" class="fill-sky-500 font-bold text-xs">Azure Monitor</text>
      <text x="529" y="103" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Dashboard, Logs &amp; Alerts</text>

      <rect x="442" y="140" width="175" height="72" rx="12" class="svg-card-bg" stroke="#6366f1" stroke-width="2"/>
      <text x="529" y="170" text-anchor="middle" class="fill-indigo-500 font-bold text-xs">Service Health</text>
      <text x="529" y="188" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Is Microsoft Having Outage?</text>

      <rect x="442" y="225" width="175" height="72" rx="12" class="svg-card-bg" stroke="#10b981" stroke-width="2"/>
      <text x="529" y="255" text-anchor="middle" class="fill-emerald-500 font-bold text-xs">Azure Advisor</text>
      <text x="529" y="273" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Free Savings &amp; Safety Tips</text>
    </g>
  `);
}

/**
 * Module 15: Final Review & Practice Exam Blueprint
 */
export function buildFinalReviewSVG(step) {
  const parts = [
    { p: 1, title: 'Act I: Cloud Concepts', weight: '25–30%', mods: 'Modules 1–4 • CapEx/OpEx, Pizza Model, Hybrid', x: 28, color: '#0ea5e9' },
    { p: 2, title: 'Act II: Architecture', weight: '35–40%', mods: 'Modules 5–10 • Regions, AZs, Compute, VNet, Entra', x: 226, color: '#6366f1' },
    { p: 3, title: 'Act III: Mgmt & Security', weight: '30–35%', mods: 'Modules 11–14 • Zero Trust, SLAs, Locks, Monitor', x: 424, color: '#10b981' }
  ];

  let html = `<text x="320" y="34" text-anchor="middle" class="svg-muted text-[11px] font-mono">AZ-900 CERTIFICATION EXAM WEIGHTS &amp; READINESS</text>`;

  parts.forEach((pt) => {
    const active = step === pt.p || step === 4;
    html += '<g class="node-transition" opacity="' + (active ? 1 : 0.42) + '">' +
      '<rect x="' + pt.x + '" y="52" width="186" height="175" rx="15" class="svg-card-bg" stroke="' + pt.color + '" stroke-width="' + (active ? 2.5 : 1.4) + '"/>' +
      '<text x="' + (pt.x + 93) + '" y="82" text-anchor="middle" fill="' + pt.color + '" class="font-bold text-xs">' + pt.title + '</text>' +
      '<text x="' + (pt.x + 93) + '" y="114" text-anchor="middle" class="svg-title font-mono font-bold text-xl">' + pt.weight + '</text>' +
      '<foreignObject x="' + (pt.x + 12) + '" y="132" width="162" height="80">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" class="text-[10.5px] text-center text-slate-600 dark:text-slate-300 leading-relaxed">' + pt.mods + '</div>' +
      '</foreignObject>' +
    '</g>';
  });

  html += `
    <g id="launchExamSvgBtn" class="cursor-pointer">
      <rect x="135" y="250" width="370" height="54" rx="14" fill="url(#azBlueGrad)"/>
      <text x="320" y="275" text-anchor="middle" fill="#fff" class="font-bold text-xs">LAUNCH FULL 20-QUESTION PRACTICE EXAM →</text>
      <text x="320" y="292" text-anchor="middle" fill="#e0f2fe" class="text-[10px] font-mono">Target Score: 700 / 1000 (70%) to Pass AZ-900</text>
    </g>
  `;

  return svgWrap(html);
}
