import { svgWrap, tipAttr } from './svgCore.js';

/**
 * Module 5: Regions, Availability Zones & Datacenters
 */
export function buildRegionsAzSVG(step, simState) {
  const az1Failed = step === 3 || simState.m5Az1Down;
  const showPair = step === 4;

  const zonesSvg = [1, 2, 3].map((az, i) => {
    const width = showPair ? 102 : 172;
    const gap = showPair ? 14 : 20;
    const x = 42 + i * (width + gap);
    const isFailed = az === 1 && az1Failed;
    const stroke = isFailed ? '#ef4444' : step >= 2 || simState.m5Az1Down ? '#10b981' : '#38bdf8';
    const lbX = showPair ? 210 : 315;
    const lineSvg = step >= 2 || simState.m5Az1Down
      ? '<line x1="' + lbX + '" y1="108" x2="' + (x + width / 2) + '" y2="142" stroke="' + (isFailed ? '#ef4444' : '#10b981') + '" stroke-width="2.2" class="' + (isFailed ? '' : 'flow-line') + '" ' + (isFailed ? 'stroke-dasharray="4 4"' : 'marker-end="url(#arrowEmerald)"') + '/>'
      : '';

    return (
      '<g ' + tipAttr('Availability Zone ' + az, 'Physically separate building with its own independent power grid, cooling, and internet fiber.') + '>' +
        lineSvg +
        '<rect x="' + x + '" y="144" width="' + width + '" height="145" rx="12" class="svg-card-bg" stroke="' + stroke + '" stroke-width="2"/>' +
        '<text x="' + (x + width / 2) + '" y="166" text-anchor="middle" class="' + (isFailed ? 'fill-red-500' : 'svg-title') + ' font-bold text-[11px]">Building / AZ ' + az + '</text>' +
        '<text x="' + (x + width / 2) + '" y="182" text-anchor="middle" class="svg-muted text-[9px] font-mono">Own Power &amp; Cooling</text>' +
        '<rect x="' + (x + 10) + '" y="196" width="' + (width - 20) + '" height="34" rx="8" fill="' + (isFailed ? 'rgba(239,68,68,0.16)' : 'rgba(56,189,248,0.14)') + '" stroke="' + (isFailed ? '#ef4444' : '#38bdf8') + '"/>' +
        '<text x="' + (x + width / 2) + '" y="217" text-anchor="middle" class="' + (isFailed ? 'fill-red-500' : 'fill-sky-500') + ' text-[10px] font-mono font-bold">' + (isFailed ? 'POWER OUT!' : 'App Copy #' + az) + '</text>' +
        '<text x="' + (x + width / 2) + '" y="262" text-anchor="middle" class="svg-muted text-[9px] font-mono">' + (isFailed ? 'Traffic Blocked' : step >= 2 ? '<2ms Fiber Link' : 'Datacenter #' + az) + '</text>' +
      '</g>'
    );
  }).join('');

  const pairSvg = showPair
    ? '<g ' + tipAttr('Paired Region (300+ Miles Away)', 'Secondary region inside the same country/geography for disaster recovery and staggered updates.') + '>' +
        '<line x1="396" y1="175" x2="452" y2="175" stroke="#38bdf8" stroke-width="2.5" class="flow-line" marker-end="url(#arrowBlue)"/>' +
        '<text x="424" y="162" text-anchor="middle" class="fill-sky-500 text-[9px] font-mono font-bold">300+ mi</text>' +
        '<rect x="455" y="34" width="165" height="275" rx="18" fill="rgba(99,102,241,0.10)" stroke="#6366f1" stroke-width="2"/>' +
        '<text x="537" y="58" text-anchor="middle" class="fill-indigo-500 font-bold text-[11px] font-mono">PAIRED CITY</text>' +
        '<text x="537" y="75" text-anchor="middle" class="svg-muted text-[10px] font-mono">WEST US</text>' +
        '<rect x="472" y="110" width="130" height="75" rx="12" class="svg-card-bg" stroke="#6366f1" stroke-width="1.6"/>' +
        '<text x="537" y="142" text-anchor="middle" class="fill-indigo-500 text-[10.5px] font-bold">Geo-Backup</text>' +
        '<text x="537" y="159" text-anchor="middle" class="svg-muted text-[9px] font-mono">Updates One at a Time</text>' +
        '<text x="537" y="230" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Same Country Laws</text>' +
        '<text x="537" y="245" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Disaster Safety Net</text>' +
      '</g>'
    : '';

  return svgWrap(`
    <rect x="24" y="34" width="${showPair ? 370 : 592}" height="275" rx="18" fill="rgba(14,165,233,0.06)" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="42" y="58" class="fill-sky-500 font-bold text-xs font-mono">PRIMARY CITY (REGION): EAST US</text>

    <rect x="${showPair ? 130 : 235}" y="72" width="160" height="36" rx="10" fill="url(#azBlueGrad)"/>
    <text x="${showPair ? 210 : 315}" y="94" text-anchor="middle" fill="#fff" class="text-[11px] font-bold">Traffic Director (LB)</text>

    ${zonesSvg}
    ${pairSvg}
  `);
}

/**
 * Module 6: ARM Hierarchy
 */
export function buildHierarchySVG(step) {
  const levels = [
    { lvl: 1, title: '1. Management Groups (Headquarters Umbrella)', desc: 'Groups Subscriptions • Company-wide rules cascade down', y: 24, w: 540, x: 50, color: '#6366f1' },
    { lvl: 2, title: '2. Azure Subscriptions (Billing Accounts)', desc: 'Credit Card & Quota Boundary • Prod vs Dev/Test', y: 98, w: 460, x: 90, color: '#0284c7' },
    { lvl: 3, title: '3. Resource Groups (Project Binders — Cannot Nest!)', desc: 'Holds one app’s pieces • Delete RG = deletes everything inside', y: 172, w: 380, x: 130, color: '#0ea5e9' },
    { lvl: 4, title: '4. Azure Resources (Actual Tools)', desc: 'VMs, SQL DB, Storage, VNets • Inherit permissions downward', y: 246, w: 300, x: 170, color: '#10b981' }
  ];

  let html = `
    <line x1="26" y1="45" x2="26" y2="285" stroke="#38bdf8" stroke-width="2.5" class="flow-line" marker-end="url(#arrowBlue)"/>
    <text x="15" y="165" text-anchor="middle" transform="rotate(-90, 15, 165)" class="fill-sky-500 text-[9.5px] font-mono font-bold">RULES FLOW DOWNWARD</text>
  `;

  levels.forEach((item, idx) => {
    const isActive = item.lvl === step;
    const isReached = item.lvl <= step;
    html += `
      <g ${tipAttr(item.title, item.desc)} opacity="${isReached ? 1 : 0.35}">
        ${idx > 0 ? '<line x1="320" y1="' + (item.y - 16) + '" x2="320" y2="' + item.y + '" stroke="' + item.color + '" stroke-width="2"/>' : ''}
        <rect x="${item.x}" y="${item.y}" width="${item.w}" height="58" rx="12" class="svg-card-bg" stroke="${item.color}" stroke-width="${isActive ? 2.8 : 1.5}"/>
        <text x="320" y="${item.y + 24}" text-anchor="middle" class="svg-title font-bold text-xs">${item.title}</text>
        <text x="320" y="${item.y + 43}" text-anchor="middle" class="svg-muted text-[10px] font-mono">${item.desc}</text>
      </g>
    `;
  });

  return svgWrap(html);
}

/**
 * Module 7: Compute Spectrum
 */
export function buildComputeSVG(step) {
  const items = [
    { id: 1, title: 'Virtual Machines', sub: 'Full PC • IaaS', layers: ['Your App', 'Runtime Tools', 'OS (You Patch!)', 'Azure Hardware'], color: '#6366f1' },
    { id: 2, title: 'Containers (ACI/AKS)', sub: 'Shipping Box', layers: ['Your App', 'Container Box', 'Shared Host OS', 'Azure Hardware'], color: '#8b5cf6' },
    { id: 3, title: 'App Service', sub: 'Web Apps • PaaS', layers: ['Your Web Code', 'Azure Runtime', 'Azure Patches OS', 'Azure Hardware'], color: '#0ea5e9' },
    { id: 4, title: 'Azure Functions', sub: 'Motion-Sensor', layers: ['Event + Tiny Code', 'Scale to $0 Idle', 'Azure Runtime', 'Azure Hardware'], color: '#10b981' }
  ];

  let html = `<text x="320" y="28" text-anchor="middle" class="svg-muted text-[11px] font-mono">LESS SERVER CHORES FOR YOU  ────────────────────────────────────▶</text>`;

  items.forEach((item, idx) => {
    const x = 22 + idx * 152;
    const isActive = item.id === step;
    const layerRects = item.layers.map((lyr, lIdx) => {
      const ly = 114 + lIdx * 48;
      const isCustomer = lIdx === 0 || (item.id === 1 && lIdx <= 2) || (item.id === 2 && lIdx <= 1);
      return '<rect x="' + (x + 12) + '" y="' + ly + '" width="116" height="38" rx="8" fill="' + (isCustomer ? 'rgba(99,102,241,0.16)' : 'rgba(14,165,233,0.14)') + '" stroke="' + (isCustomer ? '#818cf8' : '#38bdf8') + '" stroke-width="1"/>' +
        '<text x="' + (x + 70) + '" y="' + (ly + 22) + '" text-anchor="middle" class="svg-title text-[9.5px] font-medium">' + lyr + '</text>';
    }).join('');

    html += `
      <g ${tipAttr(item.title, item.sub + ': Purple = You manage; Blue = Microsoft manages.')} opacity="${isActive ? 1 : 0.45}">
        <rect x="${x}" y="46" width="140" height="270" rx="14" class="svg-card-bg" stroke="${isActive ? item.color : '#64748b'}" stroke-width="${isActive ? 2.5 : 1.2}"/>
        <rect x="${x + 10}" y="58" width="120" height="42" rx="9" fill="${item.color}"/>
        <text x="${x + 70}" y="77" text-anchor="middle" fill="#fff" class="text-[11px] font-bold">${item.title}</text>
        <text x="${x + 70}" y="92" text-anchor="middle" fill="rgba(255,255,255,0.9)" class="text-[9.5px] font-mono">${item.sub}</text>
        ${layerRects}
      </g>
    `;
  });

  return svgWrap(html);
}

/**
 * Module 8: Networking (VNets, NSGs, VPN vs ExpressRoute, DNS)
 */
export function buildNetworkingSVG(step) {
  return svgWrap(`
    <g ${tipAttr('Azure DNS (Internet Phonebook)', 'Turns readable names like shop.com into computer IP numbers worldwide.')}>
      <rect x="20" y="65" width="104" height="72" rx="12" class="svg-card-bg" stroke="${step === 4 ? '#0ea5e9' : '#64748b'}" stroke-width="${step === 4 ? 2.4 : 1.5}"/>
      <text x="72" y="96" text-anchor="middle" class="svg-title font-bold text-[11px]">Azure DNS</text>
      <text x="72" y="114" text-anchor="middle" class="fill-sky-500 text-[9.5px] font-mono">Name → IP Lookup</text>
    </g>

    <g ${tipAttr('Your Office Building', 'Connects to Azure via encrypted VPN (public internet) or private ExpressRoute fiber.')}>
      <rect x="20" y="190" width="104" height="82" rx="12" class="svg-card-bg" stroke="${step === 3 ? '#6366f1' : '#64748b'}" stroke-width="${step === 3 ? 2.4 : 1.5}"/>
      <text x="72" y="222" text-anchor="middle" class="svg-title font-bold text-[11px]">Your Office</text>
      <text x="72" y="240" text-anchor="middle" class="fill-indigo-500 text-[9px] font-mono">192.168.0.0/16</text>
    </g>

    <rect x="165" y="28" width="455" height="284" rx="18" fill="rgba(14,165,233,0.06)" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="185" y="52" class="fill-sky-500 font-bold text-xs font-mono">PRIVATE GATED COMMUNITY: VNET (10.0.0.0/16)</text>

    <g ${tipAttr('Load Balancer & NSG Bouncer', 'Splits traffic evenly across web servers while NSG blocks unwanted ports.')} opacity="${step >= 2 ? 1 : 0.45}">
      <rect x="182" y="72" width="110" height="66" rx="11" fill="url(#azBlueGrad)"/>
      <text x="237" y="101" text-anchor="middle" fill="#fff" class="font-bold text-[10.5px]">Load Balancer</text>
      <text x="237" y="117" text-anchor="middle" fill="#e0f2fe" class="text-[9px] font-mono">+ NSG Bouncer</text>
    </g>

    ${step >= 2 ? '<line x1="124" y1="101" x2="180" y2="101" stroke="#38bdf8" stroke-width="2.5" class="flow-line" marker-end="url(#arrowBlue)"/>' : ''}

    <g ${tipAttr('VPN Gateway vs ExpressRoute', 'VPN = encrypted tunnel over public internet. ExpressRoute = private dedicated fiber line.')} opacity="${step >= 3 ? 1 : 0.45}">
      <rect x="182" y="190" width="110" height="82" rx="11" fill="${step >= 3 ? '#4f46e5' : '#475569'}"/>
      <text x="237" y="220" text-anchor="middle" fill="#fff" class="font-bold text-[10px]">VPN / ExpressRoute</text>
      <text x="237" y="238" text-anchor="middle" fill="#e0e7ff" class="text-[9px] font-mono">Private Entry Gate</text>
    </g>

    ${step >= 3 ? '<line x1="124" y1="231" x2="180" y2="231" stroke="#818cf8" stroke-width="3" class="flow-line" marker-end="url(#arrowBlue)"/>' : ''}

    <rect x="330" y="68" width="270" height="98" rx="12" class="svg-card-bg" stroke="rgba(14,165,233,0.6)" stroke-width="1.5"/>
    <text x="465" y="88" text-anchor="middle" class="fill-sky-500 text-[10px] font-mono font-bold">Front Street: Web Subnet (10.0.1.0/24)</text>
    <rect x="355" y="98" width="95" height="52" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
    <text x="402" y="128" text-anchor="middle" class="svg-title text-[10.5px] font-bold">Web VM 1</text>
    <rect x="480" y="98" width="95" height="52" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
    <text x="527" y="128" text-anchor="middle" class="svg-title text-[10.5px] font-bold">Web VM 2</text>

    <rect x="330" y="186" width="270" height="98" rx="12" class="svg-card-bg" stroke="rgba(16,185,129,0.6)" stroke-width="1.5"/>
    <text x="465" y="206" text-anchor="middle" class="fill-emerald-500 text-[10px] font-mono font-bold">Private Back Lane: DB Subnet (10.0.2.0/24)</text>
    <rect x="372" y="218" width="186" height="50" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
    <text x="465" y="247" text-anchor="middle" class="svg-title text-[10.5px] font-bold">Private SQL DB (No Public IP!)</text>

    <line x1="292" y1="105" x2="328" y2="115" stroke="#10b981" stroke-width="2.2" class="flow-line"/>
    <line x1="292" y1="231" x2="328" y2="235" stroke="#818cf8" stroke-width="2.2" class="flow-line"/>
  `);
}

/**
 * Module 9: Storage Services & Tiers
 */
export function buildStorageServicesSVG(step) {
  if (step === 1) {
    const services = [
      { name: 'Blob Storage', sub: 'Photo/Video Warehouse', desc: 'Saves unlimited files, backups, images & videos.', x: 30, color: '#0ea5e9' },
      { name: 'Azure Files', sub: 'Shared Office Drive', desc: 'Shared SMB/NFS folder multiple computers open together.', x: 178, color: '#10b981' },
      { name: 'Managed Disks', sub: 'VM Hard Drive', desc: 'Fast SSD/HDD volumes attached straight to a VM.', x: 326, color: '#6366f1' },
      { name: 'Queues & Tables', sub: 'To-Do List & Lookup', desc: 'Buffers tasks between apps & stores simple key-values.', x: 474, color: '#f59e0b' }
    ].map((s) =>
      '<g ' + tipAttr(s.name, s.desc) + '>' +
        '<rect x="' + s.x + '" y="98" width="136" height="205" rx="14" class="svg-card-bg" stroke="' + s.color + '" stroke-width="2"/>' +
        '<text x="' + (s.x + 68) + '" y="126" text-anchor="middle" fill="' + s.color + '" class="font-bold text-xs">' + s.name + '</text>' +
        '<text x="' + (s.x + 68) + '" y="144" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">' + s.sub + '</text>' +
        '<foreignObject x="' + (s.x + 10) + '" y="164" width="116" height="120">' +
          '<div xmlns="http://www.w3.org/1999/xhtml" class="text-[10.5px] text-center text-slate-600 dark:text-slate-300 leading-relaxed">' + s.desc + '</div>' +
        '</foreignObject>' +
      '</g>'
    ).join('');

    return svgWrap(`
      <rect x="30" y="34" width="580" height="44" rx="12" fill="url(#azBlueGrad)"/>
      <text x="320" y="61" text-anchor="middle" fill="#fff" class="font-bold text-xs">AZURE STORAGE ACCOUNT &amp; VM DISKS</text>
      ${services}
    `);
  }

  const tiers = [
    { name: 'Hot Tier', min: 'Daily Closet', cost: '$$$ Store | $ Read', note: 'Active website images & videos', x: 28, h: 220, y: 75, color: '#ef4444' },
    { name: 'Cool Tier', min: 'Min. 30 Days', cost: '$$ Store | $$ Read', note: 'Last month’s backups', x: 176, h: 185, y: 110, color: '#f59e0b' },
    { name: 'Cold Tier', min: 'Min. 90 Days', cost: '$ Store | $$$ Read', note: 'Yearly compliance reports', x: 324, h: 150, y: 145, color: '#0ea5e9' },
    { name: 'Archive Tier', min: 'Sealed Attic (180d)', cost: '¢ Store | Offline', note: 'Hours to rehydrate before read!', x: 472, h: 115, y: 180, color: '#6366f1' }
  ].map((t) =>
    '<g ' + tipAttr(t.name, t.note) + '>' +
      '<rect x="' + t.x + '" y="' + t.y + '" width="138" height="' + t.h + '" rx="12" class="svg-card-bg" stroke="' + t.color + '" stroke-width="2.2"/>' +
      '<text x="' + (t.x + 69) + '" y="' + (t.y + 26) + '" text-anchor="middle" fill="' + t.color + '" class="font-bold text-xs">' + t.name + '</text>' +
      '<text x="' + (t.x + 69) + '" y="' + (t.y + 44) + '" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">' + t.min + '</text>' +
      '<text x="' + (t.x + 69) + '" y="' + (t.y + 66) + '" text-anchor="middle" class="svg-title text-[9.5px] font-mono font-bold">' + t.cost + '</text>' +
      '<foreignObject x="' + (t.x + 8) + '" y="' + (t.y + 78) + '" width="122" height="50">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" class="text-[9.5px] text-center text-slate-500 dark:text-slate-400 leading-tight">' + t.note + '</div>' +
      '</foreignObject>' +
    '</g>'
  ).join('');

  return svgWrap(`
    <text x="320" y="34" text-anchor="middle" class="svg-muted text-[11px] font-mono">CHEAPER MONTHLY STORAGE FEE  ────────────────────────────────────▶</text>
    ${tiers}
  `);
}

export function buildStorageSVG(defaultMode, simState) {
  const mode = simState.m9Mode || defaultMode;
  const isZRS = mode === 'ZRS';
  const isGeo = mode === 'GRS' || mode === 'RAGRS';
  const isRA = mode === 'RAGRS';

  const primaryCopies = [1, 2, 3].map((copy, idx) => {
    const cx = 42 + idx * 102;
    return '<g>' +
      '<line x1="189" y1="108" x2="' + (cx + 45) + '" y2="142" stroke="#10b981" stroke-width="2" class="flow-line" marker-end="url(#arrowEmerald)"/>' +
      '<rect x="' + cx + '" y="144" width="90" height="115" rx="11" class="svg-card-bg" stroke="#10b981" stroke-width="1.8"/>' +
      '<text x="' + (cx + 45) + '" y="166" text-anchor="middle" class="fill-emerald-500 font-bold text-[10.5px]">' + (isZRS ? 'AZ ' + copy : 'Rack ' + copy) + '</text>' +
      '<rect x="' + (cx + 14) + '" y="178" width="62" height="44" rx="7" fill="rgba(16,185,129,0.16)"/>' +
      '<text x="' + (cx + 45) + '" y="204" text-anchor="middle" class="svg-title text-[10px] font-mono font-bold">Copy #' + copy + '</text>' +
      '<text x="' + (cx + 45) + '" y="244" text-anchor="middle" class="svg-muted text-[9px] font-mono">' + (isZRS ? '3 Buildings' : '1 Building') + '</text>' +
    '</g>';
  }).join('');

  const geoCopies = [4, 5, 6].map((c, idx) => {
    const cy = 78 + idx * 54;
    return '<rect x="442" y="' + cy + '" width="152" height="42" rx="9" class="svg-card-bg" stroke="#6366f1" stroke-width="1.4"/>' +
      '<text x="518" y="' + (cy + 19) + '" text-anchor="middle" class="svg-title text-[10.5px] font-bold">City #2 Copy #' + c + '</text>' +
      '<text x="518" y="' + (cy + 33) + '" text-anchor="middle" class="fill-indigo-500 text-[9px] font-mono">300+ Miles Away</text>';
  }).join('');

  const asyncArrow = isGeo
    ? '<line x1="356" y1="185" x2="418" y2="185" stroke="#38bdf8" stroke-width="2.5" class="flow-line-slow" marker-end="url(#arrowBlue)"/>' +
      '<text x="387" y="172" text-anchor="middle" class="fill-sky-500 text-[9px] font-mono font-bold">Async</text>'
    : '';

  return svgWrap(`
    <rect x="24" y="32" width="330" height="275" rx="16" fill="rgba(14,165,233,0.06)" stroke="#0284c7" stroke-width="2"/>
    <text x="42" y="56" class="fill-sky-500 font-bold text-xs font-mono">PRIMARY CITY (${mode}: 3 INSTANT COPIES)</text>

    <rect x="42" y="72" width="294" height="36" rx="9" fill="url(#azBlueGrad)"/>
    <text x="189" y="94" text-anchor="middle" fill="#fff" class="text-[11px] font-bold">Save File → Writes 3 Copies First</text>

    ${primaryCopies}

    <text x="189" y="290" text-anchor="middle" class="svg-muted text-[10px] font-mono">${
      mode === 'LRS' ? 'LRS: 11 Nines Durability (1 Building)' : isZRS ? 'ZRS: 12 Nines Durability (3 Buildings)' : 'Primary 3 Copies + Geo 3 Copies'
    }</text>

    <g opacity="${isGeo ? 1 : 0.22}" class="node-transition">
      ${asyncArrow}
      <rect x="420" y="32" width="196" height="275" rx="16" fill="rgba(99,102,241,0.10)" stroke="#6366f1" stroke-width="2"/>
      <text x="518" y="56" text-anchor="middle" class="fill-indigo-500 font-bold text-[11px] font-mono">PAIRED CITY (300+ MI)</text>
      ${geoCopies}
      <rect x="436" y="250" width="164" height="42" rx="9" fill="${isRA ? '#059669' : '#334155'}"/>
      <text x="518" y="268" text-anchor="middle" fill="#fff" class="text-[10px] font-bold">${isRA ? '✓ Read Backup Anytime' : '🔒 Locked Until Disaster'}</text>
      <text x="518" y="282" text-anchor="middle" fill="#e2e8f0" class="text-[9px] font-mono">16 Nines Durability</text>
    </g>
  `);
}

/**
 * Module 10: Databases & Microsoft Entra ID (all 4 steps clearly differentiated!)
 */
export function buildDbIdentitySVG(step) {
  return svgWrap(`
    <g opacity="${step >= 3 ? 1 : 0.45}" class="node-transition">
      <rect x="24" y="42" width="275" height="255" rx="16" fill="rgba(14,165,233,0.08)" stroke="#0284c7" stroke-width="2.2"/>
      <text x="161" y="68" text-anchor="middle" class="fill-sky-500 font-bold text-xs">MICROSOFT ENTRA ID &amp; RBAC</text>

      <g ${tipAttr('Authentication (WHO are you?)', 'Checking your passport + phone MFA code at the door.')}>
        <rect x="44" y="86" width="235" height="54" rx="10" fill="${step === 3 ? 'url(#azBlueGrad)' : 'rgba(14,165,233,0.16)'}" stroke="#0284c7" stroke-width="${step === 3 ? 2.5 : 1}"/>
        <text x="161" y="110" text-anchor="middle" class="${step === 3 ? 'fill-white' : 'svg-title'} text-[11px] font-bold">1. Passport Check (AuthN)</text>
        <text x="161" y="126" text-anchor="middle" class="${step === 3 ? 'fill-sky-100' : 'svg-muted'} text-[9.5px] font-mono">SSO • MFA • Conditional Access</text>
      </g>

      <g ${tipAttr('Authorization via RBAC (WHAT can you touch?)', 'Hotel keycard: Reader can view, Contributor can build, Owner can manage access.')}>
        <rect x="44" y="154" width="235" height="54" rx="10" fill="${step === 4 ? 'url(#emeraldGrad)' : ''}" class="${step === 4 ? '' : 'svg-card-bg'}" stroke="#10b981" stroke-width="${step === 4 ? 2.5 : 1.4}"/>
        <text x="161" y="178" text-anchor="middle" class="${step === 4 ? 'fill-white' : 'fill-emerald-500'} text-[11px] font-bold">2. Hotel Keycard (RBAC AuthZ)</text>
        <text x="161" y="194" text-anchor="middle" class="${step === 4 ? 'fill-emerald-100' : 'svg-muted'} text-[9.5px] font-mono">Owner • Contributor • Reader</text>
      </g>

      <g ${tipAttr('Managed Identities', 'Lets apps talk to databases securely without saving any password in code.')}>
        <rect x="44" y="222" width="235" height="54" rx="10" class="svg-card-bg" stroke="${step === 4 ? '#6366f1' : '#94a3b8'}" stroke-width="${step === 4 ? 2 : 1.2}"/>
        <text x="161" y="246" text-anchor="middle" class="fill-indigo-500 text-[11px] font-bold">3. Managed Identities</text>
        <text x="161" y="262" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Passwordless App Login</text>
      </g>
    </g>

    <line x1="302" y1="170" x2="342" y2="170" stroke="#10b981" stroke-width="3" class="flow-line" marker-end="url(#arrowEmerald)"/>

    <g opacity="${step <= 2 ? 1 : 0.55}" class="node-transition">
      <rect x="345" y="42" width="272" height="255" rx="16" fill="rgba(99,102,241,0.08)" stroke="#6366f1" stroke-width="2.2"/>
      <text x="481" y="68" text-anchor="middle" class="fill-indigo-500 font-bold text-xs">MANAGED AZURE DATABASES</text>

      <g ${tipAttr('Relational SQL Databases', 'Neat rows & columns like a super-powered Excel ledger for orders and banking.')}>
        <rect x="365" y="88" width="232" height="84" rx="11" class="svg-card-bg" stroke="${step === 1 ? '#0ea5e9' : '#64748b'}" stroke-width="${step === 1 ? 2.6 : 1.2}"/>
        <text x="481" y="114" text-anchor="middle" class="fill-sky-500 font-bold text-[11px]">Tidy Tables (Relational)</text>
        <text x="481" y="133" text-anchor="middle" class="svg-title text-[10px] font-mono">Azure SQL • PostgreSQL • MySQL</text>
        <text x="481" y="151" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">Auto-Backups &amp; Encryption</text>
      </g>

      <g ${tipAttr('Azure Cosmos DB (NoSQL)', 'Ultra-fast global database syncing JSON records around Earth in under 10ms.')}>
        <rect x="365" y="188" width="232" height="88" rx="11" class="svg-card-bg" stroke="${step === 2 ? '#10b981' : '#64748b'}" stroke-width="${step === 2 ? 2.6 : 1.2}"/>
        <text x="481" y="214" text-anchor="middle" class="fill-emerald-500 font-bold text-[11px]">Global NoSQL (Cosmos DB)</text>
        <text x="481" y="233" text-anchor="middle" class="svg-title text-[10px] font-mono">&lt;10ms Worldwide Response</text>
        <text x="481" y="251" text-anchor="middle" class="svg-muted text-[9.5px] font-mono">99.999% Multi-Region SLA</text>
      </g>
    </g>
  `);
}
