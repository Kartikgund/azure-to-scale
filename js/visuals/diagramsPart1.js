import { svgWrap, tipAttr } from './svgCore.js';

/**
 * Module 1: What is Cloud Computing?
 */
export function buildWhatIsCloudSVG(step, simState) {
  const provisioned = step >= 3 || simState.m1Requested;
  const apiArrow = provisioned
    ? '<g>' +
        '<line x1="204" y1="162" x2="314" y2="162" stroke="#38bdf8" stroke-width="3" class="flow-line" marker-end="url(#arrowBlue)"/>' +
        '<rect x="214" y="130" width="90" height="24" rx="7" fill="#0284c7"/>' +
        '<text x="259" y="146" text-anchor="middle" fill="#fff" class="text-[9.5px] font-mono font-bold">Browser Click</text>' +
        '<text x="259" y="183" text-anchor="middle" class="fill-sky-500 text-[9.5px] font-mono font-semibold">Live in &lt;60 sec!</text>' +
      '</g>'
    : '<text x="259" y="164" text-anchor="middle" class="svg-muted text-[10px] font-mono">vs</text>';

  return svgWrap(`
    <g opacity="${step === 1 && !simState.m1Requested ? 1 : 0.55}" ${tipAttr('Old Way: Buying Local Hardware', 'You buy physical servers upfront, wait weeks for shipping, and manage cables, cooling, and repairs yourself.')}>
      <rect x="24" y="62" width="178" height="205" rx="16" class="svg-card-bg" stroke="${step === 1 ? '#f59e0b' : '#64748b'}" stroke-width="${step === 1 ? 2.5 : 1.5}"/>
      <text x="113" y="88" text-anchor="middle" class="fill-amber-500 font-bold text-xs">OLD WAY: BUYING</text>
      <text x="113" y="104" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Own Server Closet</text>

      <!-- Server rack illustration -->
      <rect x="46" y="118" width="134" height="30" rx="7" class="svg-subcard-bg" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="62" cy="133" r="4" fill="#f59e0b"/>
      <text x="118" y="137" text-anchor="middle" class="svg-title text-[10px] font-mono">Wait 3–6 Weeks</text>

      <rect x="46" y="156" width="134" height="30" rx="7" class="svg-subcard-bg" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="62" cy="171" r="4" fill="#ef4444"/>
      <text x="118" y="175" text-anchor="middle" class="svg-title text-[10px] font-mono">Big Upfront Cash</text>

      <rect x="46" y="194" width="134" height="30" rx="7" class="svg-subcard-bg" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="62" cy="209" r="4" fill="#64748b"/>
      <text x="118" y="213" text-anchor="middle" class="svg-title text-[10px] font-mono">Fix Broken Disks</text>

      <text x="113" y="250" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Locked Capacity</text>
    </g>

    ${apiArrow}

    <g opacity="${step >= 2 || simState.m1Requested ? 1 : 0.35}" ${tipAttr('Microsoft Azure Cloud', 'Giant buildings full of computers rented over the internet—like plugging into city electricity.')}>
      <rect x="318" y="42" width="298" height="255" rx="18" fill="rgba(14,165,233,0.08)" stroke="#0284c7" stroke-width="2.2"/>
      <text x="467" y="70" text-anchor="middle" class="fill-sky-500 font-bold text-xs">THE CLOUD (MICROSOFT AZURE)</text>
      <text x="467" y="86" text-anchor="middle" class="svg-muted text-[10px] font-mono">60+ Global Regions • Plug &amp; Play Over Internet</text>

      <g>
        <rect x="338" y="102" width="122" height="58" rx="10" class="svg-card-bg" stroke="rgba(14,165,233,0.45)" stroke-width="1.5"/>
        <text x="399" y="127" text-anchor="middle" class="svg-title font-bold text-[10.5px]">Brainpower (Compute)</text>
        <text x="399" y="144" text-anchor="middle" class="fill-sky-500 text-[9px] font-mono">Virtual Machines • Apps</text>

        <rect x="474" y="102" width="122" height="58" rx="10" class="svg-card-bg" stroke="rgba(14,165,233,0.45)" stroke-width="1.5"/>
        <text x="535" y="127" text-anchor="middle" class="svg-title font-bold text-[10.5px]">Memory (Storage/DB)</text>
        <text x="535" y="144" text-anchor="middle" class="fill-sky-500 text-[9px] font-mono">Photos • SQL • Cosmos</text>

        <rect x="338" y="170" width="122" height="58" rx="10" class="svg-card-bg" stroke="rgba(14,165,233,0.45)" stroke-width="1.5"/>
        <text x="399" y="195" text-anchor="middle" class="svg-title font-bold text-[10.5px]">Roads (Networking)</text>
        <text x="399" y="212" text-anchor="middle" class="fill-sky-500 text-[9px] font-mono">VNets • DNS • Firewalls</text>

        <rect x="474" y="170" width="122" height="58" rx="10" class="svg-card-bg" stroke="rgba(14,165,233,0.45)" stroke-width="1.5"/>
        <text x="535" y="195" text-anchor="middle" class="svg-title font-bold text-[10.5px]">Smart Tools (AI)</text>
        <text x="535" y="212" text-anchor="middle" class="fill-sky-500 text-[9px] font-mono">OpenAI • Analytics</text>
      </g>

      <rect x="338" y="242" width="258" height="38" rx="10" fill="${step === 4 ? '#059669' : provisioned ? '#0284c7' : '#334155'}"/>
      <text x="467" y="265" text-anchor="middle" fill="#fff" class="text-[10.5px] font-mono font-bold">${
        step === 4
          ? '✓ Electricity Meter Billing (Pay-As-You-Go)'
          : provisioned
          ? '✓ VM #1 Running! Ready for Users'
          : 'Waiting for On-Demand Request'
      }</text>
    </g>
  `);
}

/**
 * Module 2: Benefits of the Cloud
 */
export function buildBenefitsCloudSVG(step, simState) {
  if (step === 1) {
    return buildCapexOpexSVG();
  }
  if (step === 2) {
    const nodeCount = simState.m2Surge ? 4 : 2;
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const w = nodeCount === 4 ? 56 : 95;
      const gap = nodeCount === 4 ? 8 : 22;
      const startX = nodeCount === 4 ? 348 : 366;
      const vx = startX + i * (w + gap);
      return (
        '<line x1="472" y1="124" x2="' + (vx + w / 2) + '" y2="162" stroke="#10b981" stroke-width="2" class="flow-line" marker-end="url(#arrowEmerald)"/>' +
        '<rect x="' + vx + '" y="164" width="' + w + '" height="66" rx="9" class="svg-card-bg" stroke="#10b981" stroke-width="1.8"/>' +
        '<text x="' + (vx + w / 2) + '" y="193" text-anchor="middle" class="svg-title text-[10px] font-bold">VM #' + (i + 1) + '</text>' +
        '<text x="' + (vx + w / 2) + '" y="210" text-anchor="middle" class="fill-emerald-500 text-[8.5px] font-mono">' + (simState.m2Surge ? 'Scaled!' : 'Active') + '</text>'
      );
    }).join('');

    return svgWrap(`
      <g ${tipAttr('Vertical Scaling (Scale Up)', 'Like upgrading one small delivery van into a giant freight truck—hits a physical limit eventually.')}>
        <rect x="26" y="42" width="270" height="255" rx="16" class="svg-card-bg" stroke="#6366f1" stroke-width="2"/>
        <text x="161" y="70" text-anchor="middle" class="fill-indigo-500 font-bold text-xs">VERTICAL: BIGGER MACHINE</text>
        <rect x="106" y="186" width="110" height="48" rx="9" fill="rgba(99,102,241,0.16)" stroke="#818cf8"/>
        <text x="161" y="214" text-anchor="middle" class="svg-title text-[10.5px] font-mono font-bold">2 CPU / 8 GB</text>
        <line x1="161" y1="182" x2="161" y2="152" stroke="#818cf8" stroke-width="2.5" class="flow-line" marker-end="url(#arrowBlue)"/>
        <rect x="76" y="88" width="170" height="58" rx="11" fill="url(#custGrad)"/>
        <text x="161" y="114" text-anchor="middle" fill="#fff" class="text-xs font-bold">${simState.m2Surge ? 'MAXED OUT! (64 CPU)' : '16 CPU / 64 GB'}</text>
        <text x="161" y="131" text-anchor="middle" fill="#e0e7ff" class="text-[9.5px] font-mono">1 Superhero Machine</text>
        <text x="161" y="268" text-anchor="middle" class="svg-muted text-[10px] font-mono">Hits hardware ceiling limit</text>
      </g>

      <g ${tipAttr('Horizontal Scaling (Scale Out)', 'Like opening extra supermarket checkout lanes during a rush and closing them afterward (Elasticity).')}>
        <rect x="330" y="42" width="284" height="255" rx="16" fill="rgba(14,165,233,0.08)" stroke="#0ea5e9" stroke-width="2.2"/>
        <text x="472" y="70" text-anchor="middle" class="fill-sky-500 font-bold text-xs">HORIZONTAL: MORE MACHINES</text>
        <rect x="392" y="88" width="160" height="36" rx="9" fill="url(#azBlueGrad)"/>
        <text x="472" y="110" text-anchor="middle" fill="#fff" class="text-[10.5px] font-bold">Azure Load Balancer</text>
        ${nodes}
        <text x="472" y="268" text-anchor="middle" class="fill-emerald-500 text-[10px] font-mono font-semibold">${
          simState.m2Surge ? 'Black Friday Surge: +2 VMs Added!' : 'Normal Traffic: 2 VMs Running'
        }</text>
      </g>
    `);
  }

  if (step === 3) {
    const cards = [
      { title: 'High Availability', badge: '99.99% SLA', analogy: '2 Airplane Engines', desc: 'Backup servers stay ready so a broken hard drive never stops your website.', x: 24, color: '#0ea5e9' },
      { title: 'Fault Tolerance', badge: 'Zero Pause', analogy: 'Instant Autopilot', desc: 'If one machine fails mid-request, traffic shifts to a healthy copy in milliseconds.', x: 226, color: '#10b981' },
      { title: 'Disaster Recovery', badge: '300+ mi Safe', analogy: 'Vault in Next City', desc: 'Geo-backups restore your whole business even after storms or regional blackouts.', x: 428, color: '#6366f1' }
    ].map((c) =>
      '<g ' + tipAttr(c.title, c.desc) + '>' +
        '<rect x="' + c.x + '" y="48" width="188" height="238" rx="16" class="svg-card-bg" stroke="' + c.color + '" stroke-width="2"/>' +
        '<rect x="' + (c.x + 14) + '" y="64" width="160" height="36" rx="9" fill="' + c.color + '"/>' +
        '<text x="' + (c.x + 94) + '" y="86" text-anchor="middle" fill="#fff" class="text-[11px] font-bold">' + c.title + '</text>' +
        '<text x="' + (c.x + 94) + '" y="126" text-anchor="middle" fill="' + c.color + '" class="text-sm font-mono font-bold">' + c.badge + '</text>' +
        '<rect x="' + (c.x + 22) + '" y="138" width="144" height="24" rx="6" class="svg-subcard-bg"/>' +
        '<text x="' + (c.x + 94) + '" y="154" text-anchor="middle" class="svg-title text-[10px] font-semibold">' + c.analogy + '</text>' +
        '<foreignObject x="' + (c.x + 14) + '" y="174" width="160" height="96">' +
          '<div xmlns="http://www.w3.org/1999/xhtml" class="text-[11px] text-center text-slate-600 dark:text-slate-300 leading-relaxed">' + c.desc + '</div>' +
        '</foreignObject>' +
      '</g>'
    ).join('');
    return svgWrap(cards);
  }

  // Step 4: Global Reach & Predictability
  return svgWrap(`
    <text x="320" y="34" text-anchor="middle" class="svg-muted text-[11px] font-mono">GLOBAL REACH &amp; COST/SPEED PREDICTABILITY</text>
    <g ${tipAttr('Deploy Near Users', 'Put apps in 60+ regions so users in Tokyo, London, and New York all get instant loading.')}>
      <rect x="30" y="58" width="275" height="230" rx="16" class="svg-card-bg" stroke="#0ea5e9" stroke-width="2"/>
      <text x="167" y="86" text-anchor="middle" class="fill-sky-500 font-bold text-xs">LOCAL SPEED WORLDWIDE</text>
      <circle cx="167" cy="145" r="34" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"/>
      <text x="167" y="149" text-anchor="middle" class="fill-sky-500 font-bold text-xs font-mono">60+ Regions</text>
      <line x1="80" y1="220" x2="138" y2="168" stroke="#10b981" stroke-width="2" class="flow-line" marker-end="url(#arrowEmerald)"/>
      <line x1="254" y1="220" x2="196" y2="168" stroke="#10b981" stroke-width="2" class="flow-line" marker-end="url(#arrowEmerald)"/>
      <rect x="46" y="222" width="104" height="38" rx="8" class="svg-subcard-bg"/>
      <text x="98" y="245" text-anchor="middle" class="svg-title text-[10px] font-mono">Tokyo &lt;15ms</text>
      <rect x="184" y="222" width="104" height="38" rx="8" class="svg-subcard-bg"/>
      <text x="236" y="245" text-anchor="middle" class="svg-title text-[10px] font-mono">London &lt;15ms</text>
    </g>

    <g ${tipAttr('Predictable Costs & Rules', 'Forecast bills upfront and get email alerts before crossing your monthly budget.')}>
      <rect x="335" y="58" width="275" height="230" rx="16" class="svg-card-bg" stroke="#10b981" stroke-width="2"/>
      <text x="472" y="86" text-anchor="middle" class="fill-emerald-500 font-bold text-xs">PREDICTABLE BILLS &amp; GOVERNANCE</text>
      <rect x="360" y="106" width="225" height="46" rx="10" class="svg-subcard-bg"/>
      <text x="472" y="128" text-anchor="middle" class="svg-title text-[11px] font-bold">Pricing &amp; TCO Calculators</text>
      <text x="472" y="143" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Know the monthly quote before deploying</text>
      <rect x="360" y="164" width="225" height="46" rx="10" class="svg-subcard-bg"/>
      <text x="472" y="186" text-anchor="middle" class="svg-title text-[11px] font-bold">Budget Alerts @ 80%</text>
      <text x="472" y="201" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Zero surprise end-of-month bills</text>
      <rect x="360" y="222" width="225" height="46" rx="10" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
      <text x="472" y="249" text-anchor="middle" class="fill-emerald-500 text-[10.5px] font-mono font-bold">Published Uptime SLAs</text>
    </g>
  `);
}

function buildCapexOpexSVG() {
  return svgWrap(`
    <line x1="65" y1="272" x2="592" y2="272" stroke="#64748b" stroke-width="1.5"/>
    <line x1="65" y1="45" x2="65" y2="272" stroke="#64748b" stroke-width="1.5"/>
    <text x="330" y="302" text-anchor="middle" class="svg-muted text-[11px] font-mono">MONTHS OF THE YEAR (QUIET DAYS VS HOLIDAY RUSH)</text>
    <text x="25" y="158" text-anchor="middle" transform="rotate(-90, 25, 158)" class="svg-muted text-[11px] font-mono">MONEY SPENT ($)</text>

    <path d="M 65 232 Q 150 226, 210 186 T 340 152 T 445 76 T 520 242 L 585 264" fill="none" stroke="#38bdf8" stroke-width="3"/>
    <text x="455" y="63" class="fill-sky-500 text-[10.5px] font-mono font-bold">Actual Visitors</text>

    <line x1="65" y1="112" x2="585" y2="112" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="6 4"/>
    <text x="195" y="102" text-anchor="middle" class="fill-amber-500 text-[10px] font-mono font-bold">CapEx: Paid Fixed Hardware Upfront (Wasted Idle!)</text>

    <path d="M 65 222 L 150 222 L 150 182 L 260 182 L 260 144 L 390 144 L 390 68 L 485 68 L 485 232 L 540 232 L 540 268 L 585 268" fill="none" stroke="#10b981" stroke-width="3" class="flow-line-slow"/>
    <rect x="85" y="42" width="252" height="24" rx="6" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981"/>
    <text x="211" y="58" text-anchor="middle" class="fill-emerald-500 text-[10.5px] font-mono font-bold">OpEx: Pay-As-You-Go Follows Demand</text>
  `);
}

/**
 * Module 3: IaaS, PaaS, SaaS (Shared Responsibility Matrix)
 */
export function buildResponsibilitySVG(activeModel) {
  const layers = [
    { name: 'Information & Data', onprem: 'C', iaas: 'C', paas: 'C', saas: 'C', tip: 'YOU ALWAYS own your customer files & data across every model!' },
    { name: 'Devices (Phones & PCs)', onprem: 'C', iaas: 'C', paas: 'C', saas: 'C', tip: 'Laptops & phones used by staff always stay Customer responsibility.' },
    { name: 'Accounts & Passwords', onprem: 'C', iaas: 'C', paas: 'C', saas: 'C', tip: 'Who has login access (Entra ID accounts & MFA) is ALWAYS yours.' },
    { name: 'Identity Infrastructure', onprem: 'C', iaas: 'C', paas: 'S', saas: 'M', tip: 'Login servers are shared in PaaS and run by Microsoft in SaaS.' },
    { name: 'App Code & Settings', onprem: 'C', iaas: 'C', paas: 'S', saas: 'M', tip: 'In PaaS you manage your code; in SaaS Microsoft runs the whole app.' },
    { name: 'Network Firewalls', onprem: 'C', iaas: 'C', paas: 'S', saas: 'M', tip: 'Virtual network rules are yours in IaaS and shared in PaaS.' },
    { name: 'Operating System (OS)', onprem: 'C', iaas: 'C', paas: 'M', saas: 'M', tip: 'BIG EXAM RULE: YOU patch Windows/Linux in IaaS; Microsoft patches it in PaaS & SaaS!' },
    { name: 'Physical Building & Hardware', onprem: 'C', iaas: 'M', paas: 'M', saas: 'M', tip: 'Servers, racks, power, cooling, and physical security guards.' }
  ];

  const models = [
    { key: 'onprem', label: 'On-Prem (Home)', x: 235 },
    { key: 'iaas', label: 'IaaS (Kitchen)', x: 335 },
    { key: 'paas', label: 'PaaS (Delivery)', x: 435 },
    { key: 'saas', label: 'SaaS (Dine Out)', x: 535 }
  ];

  let html = `
    <g transform="translate(20, 8)">
      <rect x="0" y="0" width="12" height="12" rx="3" fill="#6366f1"/>
      <text x="18" y="10" class="svg-muted text-[11px] font-medium">You Manage</text>
      <rect x="105" y="0" width="12" height="12" rx="3" fill="#0ea5e9"/>
      <text x="123" y="10" class="svg-muted text-[11px] font-medium">Microsoft Manages</text>
      <rect x="242" y="0" width="12" height="12" rx="3" fill="#14b8a6"/>
      <text x="260" y="10" class="svg-muted text-[11px] font-medium">Shared</text>
    </g>
  `;

  const activeObj = models.find((m) => m.key === activeModel);
  if (activeObj) {
    html += `<rect x="${activeObj.x - 6}" y="28" width="96" height="302" rx="12" fill="rgba(56, 189, 248, 0.12)" stroke="#38bdf8" stroke-width="1.8"/>`;
  }

  models.forEach((m) => {
    const isAct = m.key === activeModel;
    html += `<text x="${m.x + 42}" y="46" text-anchor="middle" class="${isAct ? 'fill-sky-500 font-bold' : 'svg-muted font-medium'} text-[10.5px]">${m.label}</text>`;
  });

  layers.forEach((layer, idx) => {
    const y = 58 + idx * 33;
    html += `
      <g ${tipAttr(layer.name, layer.tip)}>
        <rect x="16" y="${y}" width="208" height="27" rx="6" class="svg-subcard-bg" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
        <text x="26" y="${y + 17}" class="svg-title text-[10.5px] font-medium">${layer.name}</text>
      </g>
    `;

    models.forEach((m) => {
      const val = layer[m.key];
      const isAct = m.key === activeModel;
      const fill = val === 'C' ? '#6366f1' : val === 'M' ? '#0ea5e9' : '#14b8a6';
      const text = val === 'C' ? 'You' : val === 'M' ? 'Microsoft' : 'Shared';
      html += `
        <g class="node-transition" opacity="${isAct ? '1' : '0.42'}">
          <rect x="${m.x}" y="${y}" width="84" height="27" rx="6" fill="${fill}" />
          <text x="${m.x + 42}" y="${y + 17}" text-anchor="middle" fill="#ffffff" class="text-[10px] font-semibold">${text}</text>
        </g>
      `;
    });
  });

  return svgWrap(html);
}

/**
 * Module 4: Public, Private, Hybrid & Multi-Cloud
 */
export function buildCloudModelsSVG(step) {
  const pubActive = step === 1 || step === 3 || step === 4;
  const privActive = step === 2 || step === 3;
  const hybridBridge = step === 3;
  const multiCloud = step === 4;

  const bridgeSvg = hybridBridge
    ? '<g>' +
        '<line x1="245" y1="150" x2="395" y2="150" stroke="#38bdf8" stroke-width="3" class="flow-line" marker-end="url(#arrowBlue)"/>' +
        '<line x1="395" y1="185" x2="245" y2="185" stroke="#10b981" stroke-width="3" class="flow-line" marker-end="url(#arrowEmerald)"/>' +
        '<rect x="264" y="114" width="112" height="24" rx="6" fill="#0284c7"/>' +
        '<text x="320" y="130" text-anchor="middle" fill="#fff" class="text-[10px] font-mono font-bold">VPN / ExpressRoute</text>' +
        '<rect x="276" y="198" width="88" height="22" rx="6" fill="#059669"/>' +
        '<text x="320" y="213" text-anchor="middle" fill="#fff" class="text-[10px] font-mono font-bold">Azure Arc</text>' +
      '</g>'
    : '';

  const multiSvg = multiCloud
    ? '<g>' +
        '<rect x="115" y="280" width="410" height="44" rx="12" fill="rgba(16, 185, 129, 0.14)" stroke="#10b981" stroke-width="1.6"/>' +
        '<text x="320" y="300" text-anchor="middle" class="fill-emerald-500 font-bold text-[11px]">MULTI-CLOUD + AZURE ARC MASTER REMOTE</text>' +
        '<text x="320" y="315" text-anchor="middle" class="svg-title text-[10px] font-mono">Manage Azure + AWS + GCP + Local Servers Together</text>' +
        '<line x1="220" y1="280" x2="220" y2="268" stroke="#10b981" stroke-width="2" class="flow-line"/>' +
        '<line x1="450" y1="280" x2="450" y2="268" stroke="#10b981" stroke-width="2" class="flow-line"/>' +
      '</g>'
    : '';

  return svgWrap(`
    <g opacity="${privActive ? 1 : 0.38}" ${tipAttr('Private Cloud (Your Building)', 'Exclusive hardware owned and operated inside your corporate building.')}>
      <rect x="28" y="62" width="215" height="205" rx="16" class="svg-subcard-bg" stroke="${privActive ? '#818cf8' : '#64748b'}" stroke-width="${privActive ? 2.5 : 1.5}"/>
      <text x="135" y="90" text-anchor="middle" class="fill-indigo-500 font-bold text-xs">PRIVATE (YOUR BUILDING)</text>
      <rect x="52" y="108" width="168" height="44" rx="10" class="svg-card-bg" stroke="rgba(148,163,184,0.4)"/>
      <text x="136" y="128" text-anchor="middle" class="svg-title text-[11px] font-semibold">Sensitive Patient Files</text>
      <text x="136" y="143" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Stays Inside Your Safe</text>

      <rect x="52" y="166" width="168" height="44" rx="10" class="svg-card-bg" stroke="rgba(148,163,184,0.4)"/>
      <text x="136" y="186" text-anchor="middle" class="svg-title text-[11px] font-semibold">Dedicated Hardware</text>
      <text x="136" y="201" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Single Company • CapEx</text>

      <text x="135" y="244" text-anchor="middle" class="svg-muted text-[10px] font-mono">Azure Stack / Local Racks</text>
    </g>

    ${bridgeSvg}

    <g opacity="${pubActive ? 1 : 0.38}" ${tipAttr('Public Cloud (Microsoft Azure)', 'Shared hyperscale cloud buildings with instant growth and pay-as-you-go billing.')}>
      <rect x="398" y="62" width="215" height="205" rx="16" fill="rgba(14,165,233,0.08)" stroke="${pubActive ? '#38bdf8' : '#64748b'}" stroke-width="${pubActive ? 2.5 : 1.5}"/>
      <text x="505" y="90" text-anchor="middle" class="fill-sky-500 font-bold text-xs">PUBLIC (AZURE CLOUD)</text>

      <rect x="422" y="108" width="168" height="44" rx="10" class="svg-card-bg" stroke="rgba(56,189,248,0.45)"/>
      <text x="506" y="128" text-anchor="middle" class="svg-title text-[11px] font-semibold">Elastic Websites &amp; AI</text>
      <text x="506" y="143" text-anchor="middle" class="fill-sky-500 text-[9.5px] font-mono">Auto-scales 1 → 100 VMs</text>

      <rect x="422" y="166" width="168" height="44" rx="10" class="svg-card-bg" stroke="rgba(56,189,248,0.45)"/>
      <text x="506" y="186" text-anchor="middle" class="svg-title text-[11px] font-semibold">60+ Global Regions</text>
      <text x="506" y="201" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Multi-Tenant • OpEx</text>

      <text x="505" y="244" text-anchor="middle" class="fill-sky-500 text-[10px] font-mono">Pay-As-You-Go Metering</text>
    </g>

    ${multiSvg}
  `);
}
