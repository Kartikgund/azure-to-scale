import { assembleModuleRecord } from '../protection.js';

const RAW_LESSONS = [
  // ==================== ACT I: CLOUD CONCEPTS (1–4) ====================
  {
    id: 'what-is-cloud-computing',
    num: 1,
    part: 'Act I: Cloud Concepts',
    partKey: 'Part 1',
    title: '1. What is cloud computing?',
    difficulty: 'Start Here',
    readTime: '3 min',
    blueprintLabel: 'ON-DEMAND CLOUD DELIVERY MODEL',
    examQuestionIdx: 0,
    examTip: 'Official definition to remember: Cloud computing is the on-demand delivery of compute power, storage, apps, and IT resources over the internet with pay-as-you-go pricing.',
    miniCheck: {
      question: 'Why does a beginner restaurant or startup prefer the cloud over buying physical servers?',
      options: [
        'Because you can rent computers over the internet in under a minute and pay only for what you use.',
        'Because cloud servers run without any electricity or internet connection.',
        'Because Microsoft mails physical servers to your bedroom.'
      ],
      correctIndex: 0,
      explanation: 'Spot on! The cloud lets you rent computing power over the internet on demand—just like plugging into city electricity.'
    },
    steps: [
      {
        tag: 'Before the Cloud',
        metric: 'Local Closet • Weeks to Buy',
        heading: 'Before Cloud: Buying Your Own Computers',
        analogy: 'Imagine wanting a cup of coffee and being forced to buy a coffee farm, a roasting factory, and an espresso machine before taking your first sip.',
        plainEnglish: 'Before cloud existed, anyone building a website or app had to buy expensive computer towers (servers), put them in an air-conditioned room, wire the internet cables, and wait weeks for shipping.',
        jargon: ['Server', 'Datacenter'],
        description: 'Traditional on-premises setups require upfront hardware purchasing, physical space, cooling, and manual maintenance before launching an app.',
        bullets: [
          'Big upfront cash spent before serving a single customer.',
          'You fix broken hard drives, power outages, and cooling yourself.',
          'You are stuck with whatever speed and memory you bought.'
        ],
        diagramKey: 'whatIsCloud',
        diagramStep: 1
      },
      {
        tag: 'Microsoft Datacenters',
        metric: '60+ Global Regions • Giant Shared Fleet',
        heading: 'The Secret Behind "The Cloud": Real Buildings Full of Servers',
        analogy: 'The "cloud" is not floating in the sky! It is like a giant apartment complex owned by Microsoft, where thousands of businesses safely rent separate locked rooms.',
        plainEnglish: 'Microsoft built hundreds of ultra-secure buildings around the world packed with millions of servers. Special software slices those giant computers into virtual pieces you can rent.',
        jargon: ['Cloud Computing', 'Virtual Machine (VM)', 'Hypervisor'],
        description: 'Microsoft pools physical hardware across 60+ regions behind a virtualization layer, keeping every customer isolated and secure.',
        bullets: [
          'Software (Azure Resource Manager) turns physical servers into instant virtual resources.',
          'Multi-tenant isolation keeps your files completely invisible to other customers.',
          'Backup generators, fire suppression, and global fiber cables are built in.'
        ],
        diagramKey: 'whatIsCloud',
        diagramStep: 2
      },
      {
        tag: 'On-Demand Self-Service',
        metric: 'Ready in <60 Seconds via Browser',
        heading: 'Renting Power in Seconds Over the Internet',
        analogy: 'Instead of ordering hardware and waiting 3 weeks for a delivery truck, it is like ordering a ride on an app—tap a button and it arrives in seconds.',
        plainEnglish: 'With Azure, you open a web browser, click "Create Virtual Machine", and 60 seconds later you have a live computer running anywhere in the world—without calling anyone at Microsoft.',
        jargon: ['Azure Region', 'Latency'],
        description: 'On-demand self-service lets engineers provision VMs, databases, and AI endpoints via Portal, CLI, or APIs with zero human delay.',
        bullets: [
          'No phone calls, paperwork, or waiting on Microsoft staff.',
          'Spin up test computers for an afternoon and delete them when done.',
          'Deploy close to your users in Europe, Asia, or the Americas in clicks.'
        ],
        diagramKey: 'whatIsCloud',
        diagramStep: 3
      },
      {
        tag: 'Pay-As-You-Go',
        metric: 'Billed Per Second • Shared Duty',
        heading: 'Pay Like Electricity + Share Security',
        analogy: 'When you turn off a bedroom light, the electric meter stops spinning. Cloud billing works the same way—stop using a server, stop paying.',
        plainEnglish: 'Azure tracks exact usage—seconds of CPU time, gigabytes stored—and bills you only for what you used. Microsoft guards the buildings; you guard your passwords and data.',
        jargon: ['OpEx (Operational Expenditure)', 'SLA (Service Level Agreement)'],
        description: 'Metered pay-as-you-go pricing aligns spending with real consumption while splitting security duties under the Shared Responsibility Model.',
        bullets: [
          'Zero wasted money on idle computers sitting overnight.',
          'Microsoft secures physical buildings; you secure accounts and data.',
          'Unlocks instant growth without gambling money upfront.'
        ],
        diagramKey: 'whatIsCloud',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'benefits-of-cloud',
    num: 2,
    part: 'Act I: Cloud Concepts',
    partKey: 'Part 1',
    title: '2. Benefits of the cloud: cost, scaling, reliability',
    difficulty: 'Core Exam Topic',
    readTime: '4 min',
    blueprintLabel: 'CLOUD ECONOMICS, SCALING & RELIABILITY',
    examQuestionIdx: 1,
    examTip: 'Exam favorite: Vertical Scaling (Scale Up) = making ONE server bigger (more CPU/RAM). Horizontal Scaling (Scale Out) = adding MORE servers side-by-side.',
    miniCheck: {
      question: 'Your online store gets 10x more shoppers on Black Friday, so Azure automatically adds 8 extra web servers and removes them on Monday. What two cloud concepts does this show?',
      options: [
        'Horizontal Scaling (Scale Out/In) and Elasticity',
        'Vertical Scaling (Scale Up) and CapEx',
        'Private Cloud and Manual Procurement'
      ],
      correctIndex: 0,
      explanation: 'Correct! Adding more servers side-by-side is Horizontal Scaling, and automatically shrinking back down when quiet is Elasticity.'
    },
    steps: [
      {
        tag: 'CapEx vs OpEx',
        metric: 'Zero Upfront Cash • Pay Monthly',
        heading: 'Saving Money: Buying Upfront (CapEx) vs Renting (OpEx)',
        analogy: 'Buying a delivery truck with cash is CapEx—even if it sits empty all Tuesday, you already paid. Taking an Uber only when you have packages to ship is OpEx.',
        plainEnglish: 'Traditional IT forces you to buy big servers upfront (CapEx) that sit mostly empty waiting for busy days. Cloud turns that into a flexible monthly utility bill (OpEx).',
        jargon: ['CapEx (Capital Expenditure)', 'OpEx (Operational Expenditure)'],
        description: 'Cloud shifts IT spending from depreciating upfront Capital Expenditure (CapEx) to consumption-based Operational Expenditure (OpEx).',
        bullets: [
          'Economies of scale: Microsoft buys electricity and chips way cheaper than small firms.',
          'Deallocate test servers at 6 PM and stop paying compute charges overnight.',
          'Cost scales smoothly with real customer growth.'
        ],
        diagramKey: 'benefits',
        diagramStep: 1
      },
      {
        tag: 'Vertical vs Horizontal Scaling',
        metric: 'Bigger Truck (Up) vs More Vans (Out)',
        heading: 'Handling Crowds: Scaling Up vs. Scaling Out',
        analogy: 'If a restaurant kitchen gets busy: Vertical Scaling is hiring one superhero chef with 8 arms. Horizontal Scaling is hiring 5 normal chefs working side-by-side.',
        plainEnglish: 'When your app gets popular, Azure gives you two ways to grow: make your existing server stronger (Vertical), or add more identical copies behind a traffic director (Horizontal).',
        jargon: ['Vertical Scaling (Scale Up)', 'Horizontal Scaling (Scale Out)', 'Elasticity'],
        description: 'Vertical scaling resizes a single VM (CPU/RAM), whereas horizontal scaling adds/removes instances behind an Azure Load Balancer.',
        bullets: [
          'Vertical (Scale Up/Down): Fast upgrade, but hits a single-machine ceiling.',
          'Horizontal (Scale Out/In): Adds extra machines with zero downtime.',
          'Elasticity automatically adds servers during rushes and removes them afterward.'
        ],
        diagramKey: 'benefits',
        diagramStep: 2
      },
      {
        tag: 'High Availability & Reliability',
        metric: '99.99% Uptime • Automatic Backup Paths',
        heading: 'Staying Online Even When Hardware Breaks',
        analogy: 'An airplane has two engines. If one fails mid-flight, the plane does not drop—the second engine keeps everyone flying safely.',
        plainEnglish: 'Hard drives and cables fail every day in big buildings. Cloud stays reliable by automatically keeping backup copies of your app running so visitors never notice a hiccup.',
        jargon: ['SLA (Service Level Agreement)', 'Availability Zone (AZ)'],
        description: 'Reliability combines High Availability (minimal downtime), Fault Tolerance (zero interruption on failure), and Disaster Recovery (regional backup).',
        bullets: [
          'High Availability: Redundant servers keep uptime at 99.9%+.',
          'Fault Tolerance: Traffic switches away from broken hardware in milliseconds.',
          'Disaster Recovery: Backups in faraway cities protect against storms or floods.'
        ],
        diagramKey: 'benefits',
        diagramStep: 3
      },
      {
        tag: 'Predictability & Global Reach',
        metric: '60+ Regions • Cost & Speed Guarantees',
        heading: 'Fast Everywhere, With Clear Bills',
        analogy: 'Instead of shipping pizza from New York to Tokyo, you open a kitchen right inside Tokyo so it arrives hot in 10 minutes.',
        plainEnglish: 'Azure lets a one-person startup launch an app in 20 countries in five minutes, while built-in calculators and budget alerts stop surprise bills.',
        jargon: ['Azure Region', 'Latency'],
        description: 'Azure provides performance predictability (autoscaling + global fiber), cost predictability (Pricing Calculator + Budgets), and centralized governance.',
        bullets: [
          'Put apps physically near users anywhere on Earth to slash latency.',
          'Forecast monthly bills before deploying with Azure Pricing Calculator.',
          'Apply company-wide rules and security updates from one dashboard.'
        ],
        diagramKey: 'benefits',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'cloud-service-types',
    num: 3,
    part: 'Act I: Cloud Concepts',
    partKey: 'Part 1',
    title: '3. Cloud service types: IaaS, PaaS, SaaS',
    difficulty: 'Core Exam Topic',
    readTime: '4 min',
    blueprintLabel: 'PIZZA MODEL & SHARED RESPONSIBILITY',
    examQuestionIdx: 3,
    examTip: 'Golden exam rule: YOU always own Data, Devices, and Accounts—even in SaaS! Who updates Windows/Linux? YOU in IaaS, Microsoft in PaaS & SaaS.',
    miniCheck: {
      question: 'You want to launch a company blog website quickly and NEVER want to install Windows/Linux security updates yourself. Which model fits best?',
      options: [
        'PaaS (like Azure App Service) — you upload code, Microsoft patches the OS',
        'IaaS (like Azure Virtual Machines) — you install and patch the OS yourself',
        'On-Premises — you buy physical servers for your office'
      ],
      correctIndex: 0,
      explanation: 'Yes! In PaaS, Microsoft handles the underlying servers and operating system updates so you can focus strictly on your app.'
    },
    steps: [
      {
        tag: 'On-Premises (Make Pizza at Home)',
        metric: 'You: 100% • Microsoft: 0%',
        heading: 'On-Premises: You Do Every Single Chore',
        analogy: 'Making pizza at home from scratch: you buy the oven, pay the electricity, knead the dough, bake it, set the table, and wash every dish.',
        plainEnglish: 'Running computers in your own office means total control—but 100% of the headaches, repairs, security updates, and electricity bills are on you.',
        jargon: ['Server', 'Datacenter'],
        description: 'On-premises environments place complete responsibility—from physical building guards to application data—on the customer IT team.',
        bullets: [
          'Maximum control over hardware and custom software.',
          'Highest upfront cost and slowest setup time.',
          'Baseline for comparing cloud models.'
        ],
        diagramKey: 'responsibility',
        diagramStep: 'onprem'
      },
      {
        tag: 'IaaS (Rent a Kitchen)',
        metric: 'You: ~55% • Microsoft: ~45%',
        heading: 'IaaS: Renting Raw Virtual Servers (Azure VMs)',
        analogy: 'Like renting an empty commercial kitchen: the landlord supplies the building, electricity, and oven—but you still cook, clean, and lock the fridge.',
        plainEnglish: 'Infrastructure as a Service gives you a virtual computer in Azure. Microsoft maintains the physical building and hardware, while you choose, install, and update Windows or Linux.',
        jargon: ['IaaS (Infrastructure as a Service)', 'Virtual Machine (VM)'],
        description: 'With IaaS (Azure VMs, VNets, Managed Disks), Microsoft runs physical infrastructure and the hypervisor; you manage the guest OS, middleware, and apps.',
        bullets: [
          'Closest to traditional servers—great for moving old apps to cloud quickly.',
          'Full freedom to install legacy drivers or custom OS settings.',
          'Watch out: YOU are still responsible for patching the OS!'
        ],
        diagramKey: 'responsibility',
        diagramStep: 'iaas'
      },
      {
        tag: 'PaaS (Order Pizza Delivery)',
        metric: 'You: ~30% • Microsoft: ~70%',
        heading: 'PaaS: Just Bring Your App Code (App Service / SQL)',
        analogy: 'Ordering hot pizza delivery: someone else owns the oven and washes the pans. You just open the door, set the plates, and serve your guests.',
        plainEnglish: 'Platform as a Service lets developers upload website code or store data without ever touching an operating system. Microsoft quietly handles all server updates and scaling behind the scenes.',
        jargon: ['PaaS (Platform as a Service)'],
        description: 'With PaaS (Azure App Service, Azure SQL Database, Azure Functions), Microsoft manages hardware, OS, and runtime—you manage code and data.',
        bullets: [
          'Zero operating system patching or server babysitting.',
          'Built-in scaling and deployment slots out of the box.',
          'You still control your app settings, passwords, and customer data.'
        ],
        diagramKey: 'responsibility',
        diagramStep: 'paas'
      },
      {
        tag: 'SaaS (Dine at a Restaurant)',
        metric: 'You: ~15% • Microsoft: ~85%',
        heading: 'SaaS: Ready-to-Use Apps in Your Browser (Microsoft 365)',
        analogy: 'Eating at a restaurant: you walk in, sit down, and eat. You do not own the kitchen, the chef, or the recipe—just pay the bill and protect your own wallet!',
        plainEnglish: 'Software as a Service means finished apps like Outlook, Teams, or Google Docs. You just log in and use them. Even here, YOU still protect your user passwords and files.',
        jargon: ['SaaS (Software as a Service)', 'Authentication (AuthN)'],
        description: 'With SaaS (Microsoft 365, Dynamics 365), Microsoft runs the entire app stack. Customers pay per-user subscriptions and govern their own data, devices, and accounts.',
        bullets: [
          'Instant access from any web browser or phone.',
          'Zero infrastructure or app code to maintain.',
          'Critical rule: Data, Devices, and Accounts ALWAYS stay your duty!'
        ],
        diagramKey: 'responsibility',
        diagramStep: 'saas'
      }
    ]
  },
  {
    id: 'public-private-hybrid-cloud',
    num: 4,
    part: 'Act I: Cloud Concepts',
    partKey: 'Part 1',
    title: '4. Public, private, and hybrid cloud',
    difficulty: 'Foundational',
    readTime: '4 min',
    blueprintLabel: 'CLOUD DEPLOYMENT MODELS',
    examQuestionIdx: 5,
    examTip: 'Hybrid Cloud = Private (your building) + Public (Azure) connected together. Multi-cloud = using 2+ public clouds (Azure + AWS). Azure Arc manages servers across BOTH!',
    miniCheck: {
      question: 'A hospital must legally store patient X-rays on servers inside its own building, but wants to use Azure Public Cloud for its public website. Which model is this?',
      options: [
        'Hybrid Cloud',
        'Public Cloud only',
        'Private Cloud only'
      ],
      correctIndex: 0,
      explanation: 'Nailed it! Combining a local Private Cloud with Azure Public Cloud is the classic Hybrid Cloud pattern.'
    },
    steps: [
      {
        tag: 'Public Cloud',
        metric: 'Shared Building • Zero Hardware to Buy',
        heading: 'Public Cloud: Open to Everyone Over the Internet',
        analogy: 'Like riding a public city subway or staying at a large hotel—anyone can book a room, you get your own private key, and you never pay to fix the roof.',
        plainEnglish: 'Microsoft Azure is a Public Cloud. Millions of companies share the underlying buildings safely while staying completely isolated from each other.',
        jargon: ['Cloud Computing', 'OpEx (Operational Expenditure)'],
        description: 'Public cloud resources are owned by a cloud provider (Microsoft) and offered over the internet to multiple organizations with strict logical isolation.',
        bullets: [
          'No upfront server purchases needed.',
          'Virtually unlimited capacity to grow worldwide.',
          'Each customer’s data stays strictly walled off.'
        ],
        diagramKey: 'cloudModels',
        diagramStep: 1
      },
      {
        tag: 'Private Cloud',
        metric: 'Your Own Building • Single Organization',
        heading: 'Private Cloud: Exclusively Yours',
        analogy: 'Owning a private mansion with your own security fence—nobody else lives there, but you pay every penny for construction, repairs, and electricity.',
        plainEnglish: 'Some banks or defense agencies build a cloud-like setup inside their own private datacenter so zero outside companies share the hardware.',
        jargon: ['Datacenter', 'CapEx (Capital Expenditure)'],
        description: 'A private cloud serves a single organization exclusively, usually hosted on-premises or in a dedicated facility for strict compliance.',
        bullets: [
          '100% physical control over every wire and hard drive.',
          'Expensive to buy, upgrade, and maintain.',
          'Harder to burst quickly during sudden traffic spikes.'
        ],
        diagramKey: 'cloudModels',
        diagramStep: 2
      },
      {
        tag: 'Hybrid Cloud',
        metric: 'Best of Both Worlds • Private Tunnel',
        heading: 'Hybrid Cloud: Linking Your Office to Azure',
        analogy: 'Keeping your family heirlooms in your home safe while renting extra storage space across town for seasonal holiday decorations.',
        plainEnglish: 'Hybrid Cloud connects your local Private servers to Azure Public Cloud using a secure encrypted tunnel—letting sensitive records stay local while heavy apps run in Azure.',
        jargon: ['Latency', 'VNet (Virtual Network)'],
        description: 'Hybrid cloud bridges private on-premises infrastructure with Azure public cloud via VPN Gateway or private ExpressRoute circuits.',
        bullets: [
          'Migrate to the cloud step-by-step instead of all at once.',
          'Meet strict country laws while enjoying Azure elasticity.',
          'Azure Arc lets you manage local servers from the Azure screen.'
        ],
        diagramKey: 'cloudModels',
        diagramStep: 3
      },
      {
        tag: 'Multi-Cloud & Azure Arc',
        metric: 'Azure + AWS + Local • One Control Screen',
        heading: 'Multi-Cloud: Mixing Multiple Cloud Providers',
        analogy: 'Shopping at both Amazon and Target instead of one store—using whichever has the best deal, while tracking both receipts in one budgeting app.',
        plainEnglish: 'Big companies often use Azure alongside AWS or Google Cloud so they never rely on one vendor. Azure Arc acts as one master remote control for all of them.',
        jargon: ['Authentication (AuthN)'],
        description: 'Multi-cloud combines two or more public cloud providers; Azure Arc projects external VMs and Kubernetes clusters into Azure Resource Manager.',
        bullets: [
          'Avoid relying on a single cloud company.',
          'Use Azure Arc to enforce uniform rules on AWS, GCP, and local servers.',
          'One Microsoft login (Entra ID) can sign users into every cloud.'
        ],
        diagramKey: 'cloudModels',
        diagramStep: 4
      }
    ]
  },

  // ============ ACT II: AZURE ARCHITECTURE AND SERVICES (5–10) ============
  {
    id: 'regions-az-datacenters',
    num: 5,
    part: 'Act II: Architecture & Services',
    partKey: 'Part 2',
    title: '5. Regions, availability zones, and datacenters',
    difficulty: 'Core Exam Topic',
    readTime: '5 min',
    blueprintLabel: 'GLOBAL INFRASTRUCTURE & ZONE FAILOVER',
    examQuestionIdx: 6,
    examTip: 'Memorize the numbers: At least 3 Availability Zones per AZ-enabled Region. Region Pairs are 300+ miles apart in the same geography.',
    miniCheck: {
      question: 'Why does Azure put 3 Availability Zones in separate buildings with separate power lines inside the same city/region?',
      options: [
        'So if a fire or power outage knocks out Building 1, Buildings 2 and 3 keep your app online.',
        'To make the website slower for users in that city.',
        'Because Microsoft puts each customer in a different country.'
      ],
      correctIndex: 0,
      explanation: 'Exactly! Independent power, cooling, and networking mean a single building failure will not take down your app.'
    },
    steps: [
      {
        tag: 'Datacenters & Regions',
        metric: '60+ Regions • Closer = Faster',
        heading: 'Datacenters & Regions: Picking Your City',
        analogy: 'Think of a Datacenter as a single warehouse and an Azure Region as a city. Pick "Central India" for shoppers in Mumbai, or "East US" for shoppers in New York.',
        plainEnglish: 'When you create anything in Azure, it asks "Which Region?" Picking a region near your users makes your app feel snappy and keeps data inside required country borders.',
        jargon: ['Datacenter', 'Azure Region', 'Latency'],
        description: 'Azure datacenters are physical facilities; Regions group nearby datacenters via low-latency fiber to optimize performance and data residency.',
        bullets: [
          'Shorter physical distance = lower latency (faster page loads).',
          'Helps obey privacy laws requiring data to stay in Europe, India, etc.',
          'Global services (like Entra ID and Azure DNS) are not tied to one region.'
        ],
        diagramKey: 'regionsAz',
        diagramStep: 1
      },
      {
        tag: 'Availability Zones (AZs)',
        metric: 'Min. 3 Separate Zones • 99.99% SLA',
        heading: 'Availability Zones: Never Put All Eggs in One Building',
        analogy: 'Imagine three bank branches in the same city, each connected to a different power plant and water supply. If one loses power, the other two stay wide open.',
        plainEnglish: 'An Availability Zone is a physically separate building (or cluster) inside one Region. AZ-enabled regions always have at least 3 Zones linked by super-fast private fiber.',
        jargon: ['Availability Zone (AZ)', 'SLA (Service Level Agreement)'],
        description: 'Availability Zones isolate workloads across separate physical datacenters with independent power, cooling, and networking (<2ms fiber apart).',
        bullets: [
          'Always a minimum of 3 Availability Zones in supported regions.',
          'Spreading VMs across 2+ AZs boosts uptime SLA from 99.9% to 99.99%.',
          'Protects against local building fires, floods, or transformer failures.'
        ],
        diagramKey: 'regionsAz',
        diagramStep: 2
      },
      {
        tag: 'Live Outage Failover',
        metric: 'AZ 1 Offline → AZ 2 & 3 Serve 100%',
        heading: 'Watch Live Failover When Building 1 Loses Power',
        analogy: 'Like a traffic cop instantly waving cars into Lanes 2 and 3 when Lane 1 closes for roadwork—traffic keeps flowing without stopping.',
        plainEnglish: 'If AZ 1 goes completely dark, Azure’s Load Balancer notices within seconds and sends 100% of your visitors to healthy copies waiting in AZ 2 and AZ 3.',
        jargon: ['Availability Zone (AZ)'],
        description: 'Zone-redundant architectures automatically route around a failed Availability Zone with zero manual intervention.',
        bullets: [
          'Zonal = pinned to one specific building; Zone-Redundant = copied across all 3.',
          'Visitors experience zero downtime during a single-datacenter outage.',
          'Try clicking "Break AZ 1" on the canvas above to see it happen!'
        ],
        diagramKey: 'regionsAz',
        diagramStep: 3
      },
      {
        tag: 'Region Pairs',
        metric: '300+ Miles Apart • Same Geography',
        heading: 'Region Pairs: Preparing for Major Natural Disasters',
        analogy: 'Even 3 branches in one city could be hit by a massive hurricane—so you keep a backup vault 300+ miles away in another city inside the same country.',
        plainEnglish: 'Microsoft pairs most regions with a partner city at least 300 miles away (like East US ↔ West US). Updates roll out to one city at a time so both never reboot together.',
        jargon: ['Azure Region'],
        description: 'Region Pairs link two regions 300+ miles apart within the same geopolitical boundary for staggered maintenance and Geo-Redundant Storage.',
        bullets: [
          'Stays inside the same legal boundary (e.g., US with US, EU with EU).',
          'Microsoft updates one region in the pair first, then the partner.',
          'Powers Geo-Redundant Storage (GRS) disaster recovery.'
        ],
        diagramKey: 'regionsAz',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'resources-rg-subscriptions',
    num: 6,
    part: 'Act II: Architecture & Services',
    partKey: 'Part 2',
    title: '6. Resources, resource groups, and subscriptions',
    difficulty: 'Core Exam Topic',
    readTime: '4 min',
    blueprintLabel: 'AZURE ORGANIZATION HIERARCHY',
    examQuestionIdx: 7,
    examTip: '4 levels top-to-bottom: Management Groups → Subscriptions → Resource Groups → Resources. Resource Groups CANNOT be nested inside another Resource Group!',
    miniCheck: {
      question: 'If you delete a Resource Group named "Old-Test-Project", what happens to the Virtual Machine and Database inside it?',
      options: [
        'Everything inside that Resource Group is permanently deleted together.',
        'They automatically move to another Resource Group.',
        'Only the folder disappears; the VM keeps running forever.'
      ],
      correctIndex: 0,
      explanation: 'Correct! A Resource Group is a lifecycle container—deleting the group deletes every single resource inside it in one clean sweep.'
    },
    steps: [
      {
        tag: 'Level 1: Management Groups',
        metric: 'Top Umbrella • Up to 6 Levels',
        heading: 'Level 1: Management Groups (Company-Wide Rules)',
        analogy: 'Think of a corporate headquarters setting safety rules that automatically apply to every branch office underneath it.',
        plainEnglish: 'Big companies have dozens of Azure accounts (Subscriptions). Management Groups let IT leaders group them together (like "Production" vs "Testing") to apply rules once.',
        jargon: ['Resource Group'],
        description: 'Management Groups sit above Subscriptions (up to 6 nested levels deep), applying governance policies and access roles across all child subscriptions.',
        bullets: [
          'Every Azure account starts under a Root Management Group.',
          'Rules set here cascade downward to every subscription inside.',
          'Ideal for large enterprises separating departments.'
        ],
        diagramKey: 'hierarchy',
        diagramStep: 1
      },
      {
        tag: 'Level 2: Subscriptions',
        metric: 'Credit Card & Invoice Boundary',
        heading: 'Level 2: Subscriptions (Where the Bill Goes)',
        analogy: 'Like separate company credit cards—one card for the Marketing team and one card for Engineering so expenses never mix.',
        plainEnglish: 'An Azure Subscription is your billing account with Microsoft. Most teams create at least two: one for live customer apps and one for safe experimenting.',
        jargon: ['OpEx (Operational Expenditure)'],
        description: 'Subscriptions act as the billing, quota, and trust boundary for Azure services, generating itemized monthly invoices.',
        bullets: [
          'Separates Production bills from Dev/Test bills.',
          'Controls usage limits (quotas) per subscription.',
          'Links to a Microsoft Entra ID directory for sign-ins.'
        ],
        diagramKey: 'hierarchy',
        diagramStep: 2
      },
      {
        tag: 'Level 3: Resource Groups',
        metric: 'Project Binder • Cannot Nest',
        heading: 'Level 3: Resource Groups (Project Folders)',
        analogy: 'A project binder holding the website, database, and storage for your Mobile App. Finished testing? Toss the whole binder in one click!',
        plainEnglish: 'Every single thing you build in Azure must live inside a Resource Group. Neat trick: items inside one folder can still live in different cities/regions, but folders cannot sit inside folders.',
        jargon: ['Resource Group', 'Azure Region'],
        description: 'A Resource Group is a non-nestable logical container managing the lifecycle of related resources—even across multiple Azure Regions.',
        bullets: [
          'Every resource belongs to ONE and ONLY ONE Resource Group.',
          'Resource Groups CANNOT be nested inside each other.',
          'Resources in the same RG can reside in different regions.'
        ],
        diagramKey: 'hierarchy',
        diagramStep: 3
      },
      {
        tag: 'Level 4: Resources & Inheritance',
        metric: 'Actual Services • Rules Flow Down',
        heading: 'Level 4: Individual Azure Resources',
        analogy: 'These are the actual furniture and appliances inside the room—your Virtual Machines, Databases, and File Storage.',
        plainEnglish: 'Resources are the real cloud tools you create. Any permission or rule placed at the top (Management Group, Subscription, or RG) flows downward automatically—like a waterfall.',
        jargon: ['Virtual Machine (VM)', 'Authorization (AuthZ / RBAC)'],
        description: 'Resources are individual service instances governed by Azure Resource Manager (ARM), inheriting RBAC and Policies downward.',
        bullets: [
          'Deleting a Resource Group wipes out all resources inside it.',
          'Most resources can be moved to a different RG later.',
          'Permissions granted higher up apply automatically to items below.'
        ],
        diagramKey: 'hierarchy',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'compute-vms-containers-serverless',
    num: 7,
    part: 'Act II: Architecture & Services',
    partKey: 'Part 2',
    title: '7. Compute: virtual machines, containers, and serverless',
    difficulty: 'Core Exam Topic',
    readTime: '5 min',
    blueprintLabel: 'AZURE COMPUTE SPECTRUM (BRAINPOWER)',
    examQuestionIdx: 8,
    examTip: 'Choose VMs for full OS control, Container Instances (ACI) for single fast containers, AKS for full Kubernetes clusters, App Service for web apps, and Functions for event-triggered code.',
    miniCheck: {
      question: 'You want a tiny piece of code to resize a photo ONLY when a user uploads one—and pay $0.00 during the night when nobody uploads anything. What should you pick?',
      options: [
        'Azure Functions (Serverless)',
        'Azure Virtual Machine running 24/7',
        'Azure Virtual Desktop'
      ],
      correctIndex: 0,
      explanation: 'Spot on! Azure Functions wakes up on events (like a file upload), runs for milliseconds, and costs $0 when idle.'
    },
    steps: [
      {
        tag: 'Virtual Machines (VMs)',
        metric: 'Full Virtual PC • VM Scale Sets',
        heading: 'Virtual Machines: Renting a Complete Computer',
        analogy: 'Renting a whole furnished house—you get the keys to every room, choose the paint color (Windows or Linux), and install any software you want.',
        plainEnglish: 'A Virtual Machine behaves just like a real computer on your desk, except it runs inside a Microsoft datacenter. Need 50 identical VMs automatically? Use VM Scale Sets (VMSS).',
        jargon: ['Virtual Machine (VM)', 'IaaS (Infrastructure as a Service)'],
        description: 'Azure VMs offer full OS control for lift-and-shift workloads, while VM Scale Sets (VMSS) automate identical multi-VM scaling and AVD hosts remote desktops.',
        bullets: [
          'Pick Windows or Linux, CPU count, and RAM size.',
          'Best when migrating older software that needs OS tweaks.',
          'Azure Virtual Desktop (AVD) streams Windows desktops to remote staff.'
        ],
        diagramKey: 'compute',
        diagramStep: 1
      },
      {
        tag: 'Containers (ACI & AKS)',
        metric: 'Lightweight Pods • Boots in Seconds',
        heading: 'Containers: Shipping Apps in Standardized Boxes',
        analogy: 'Instead of shipping an entire truck for one small package, put your app in a sleek shipping container that snaps onto any ship in seconds.',
        plainEnglish: 'A full VM carries a heavy operating system that takes minutes to boot. Containers share the host OS and pack just your app, so they start in seconds. Run one container with ACI, or hundreds with AKS.',
        jargon: ['Container'],
        description: 'Containers package code and dependencies cleanly. ACI runs serverless single containers; AKS provides managed Kubernetes orchestration.',
        bullets: [
          'Azure Container Instances (ACI): Simplest way to run a single container fast.',
          'Azure Kubernetes Service (AKS): Manages fleets of microservices automatically.',
          'Runs identically on your laptop and in Azure.'
        ],
        diagramKey: 'compute',
        diagramStep: 2
      },
      {
        tag: 'Azure App Service',
        metric: 'Upload Website Code • Auto-Scales',
        heading: 'Azure App Service: Easiest Home for Websites & APIs',
        analogy: 'Renting a ready-to-cook food stall at a food hall—power, plumbing, and security are included; you just bring your recipes.',
        plainEnglish: 'If you are building a website or mobile backend, you do not want to manage VMs or Kubernetes. Just push your code to App Service and Azure hosts, updates, and scales it.',
        jargon: ['PaaS (Platform as a Service)'],
        description: 'Azure App Service is managed PaaS hosting for .NET, Node.js, Python, Java, and container web apps with CI/CD slots and autoscaling.',
        bullets: [
          'Zero operating system updates to worry about.',
          'Swap new website versions live with zero downtime (Deployment Slots).',
          'Handles HTTPS security certificates automatically.'
        ],
        diagramKey: 'compute',
        diagramStep: 3
      },
      {
        tag: 'Serverless (Azure Functions)',
        metric: 'Motion-Sensor Code • $0 When Idle',
        heading: 'Serverless: Motion-Sensor Code That Sleeps Until Needed',
        analogy: 'Motion-sensor porch lights: they cost zero electricity all day, snap on the instant someone walks up, and shut off right after.',
        plainEnglish: '"Serverless" still runs on servers—you just never see or pay for idle ones! Azure Functions wakes up when triggered (like a new order email), runs in milliseconds, and scales to zero.',
        jargon: ['Serverless'],
        description: 'Azure Functions executes event-driven code per millisecond on a Consumption plan, while Azure Logic Apps builds visual no-code workflows.',
        bullets: [
          'Pay strictly for the exact milliseconds your code runs.',
          'Triggers on file uploads, timers, web clicks, or queue messages.',
          'Azure Logic Apps connects 400+ apps visually without writing code.'
        ],
        diagramKey: 'compute',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'networking-vnets-vpn-dns',
    num: 8,
    part: 'Act II: Architecture & Services',
    partKey: 'Part 2',
    title: '8. Networking: virtual networks, VPN, DNS',
    difficulty: 'Core Exam Topic',
    readTime: '5 min',
    blueprintLabel: 'PRIVATE ROADS, FIREWALLS & HYBRID TUNNELS',
    examQuestionIdx: 10,
    examTip: 'Huge exam trap: VPN Gateway travels over the PUBLIC internet (encrypted). ExpressRoute uses a PRIVATE dedicated fiber line that NEVER touches the public internet!',
    miniCheck: {
      question: 'A bank wants a private fiber link from its office to Azure that NEVER travels across the public internet. Which service do they need?',
      options: [
        'Azure ExpressRoute',
        'Site-to-Site VPN Gateway',
        'Azure DNS'
      ],
      correctIndex: 0,
      explanation: 'Right! Site-to-Site VPN uses the public internet with encryption, whereas ExpressRoute uses a private dedicated fiber line.'
    },
    steps: [
      {
        tag: 'Virtual Network (VNet)',
        metric: 'Private Neighborhood • Subnets',
        heading: 'Azure VNet: Your Private Neighborhood in the Cloud',
        analogy: 'Like a gated community with private streets: your web servers live on Front Street (Web Subnet) and your secret database sits behind a gate on Back Lane (DB Subnet).',
        plainEnglish: 'A Virtual Network (VNet) lets your Azure servers talk privately to each other without exposing your database to strangers on the open internet.',
        jargon: ['VNet (Virtual Network)'],
        description: 'An Azure VNet is an isolated private IP network scoped to a region, divided into Subnets and linkable via VNet Peering.',
        bullets: [
          'Subnets group similar resources (e.g., Public Web vs Private Database).',
          'VNet Peering links two VNets privately over Microsoft’s fiber backbone.',
          'Each VNet lives inside one Azure Region and Subscription.'
        ],
        diagramKey: 'networking',
        diagramStep: 1
      },
      {
        tag: 'Load Balancer & NSGs',
        metric: 'Traffic Cop + Security Bouncer',
        heading: 'Load Balancer & NSG: Splitting Traffic & Checking IDs',
        analogy: 'Load Balancer is a friendly host seating diners evenly across 5 open tables. An NSG is the bouncer at the door blocking anyone not on the guest list.',
        plainEnglish: 'The Load Balancer prevents any single VM from getting overwhelmed, while a Network Security Group (NSG) acts as a firewall blocking dangerous network ports.',
        jargon: ['NSG (Network Security Group)', 'Horizontal Scaling (Scale Out)'],
        description: 'Azure Load Balancer distributes Layer 4 traffic across healthy VMs; NSGs filter inbound/outbound packets using prioritized 5-tuple rules.',
        bullets: [
          'NSGs check Source/Destination IP, Port, and Protocol in priority order.',
          'Lowest priority number wins (e.g., rule 100 beats rule 200).',
          'Application Gateway adds smart web-URL routing + Web Firewall (WAF).'
        ],
        diagramKey: 'networking',
        diagramStep: 2
      },
      {
        tag: 'VPN Gateway vs ExpressRoute',
        metric: 'Encrypted Public Road vs Private Tunnel',
        heading: 'Connecting Your Office: VPN vs. ExpressRoute',
        analogy: 'VPN is driving an armored truck on a public highway—safe and encrypted, but shares the road. ExpressRoute is building your own private underground subway directly to Azure.',
        plainEnglish: 'Both link your office network to Azure. VPN Gateway is cheaper and quick to set up over normal internet; ExpressRoute rents private telecom fiber for top speed and privacy.',
        jargon: ['VNet (Virtual Network)', 'Latency'],
        description: 'Site-to-Site VPN sends encrypted IPsec traffic over the public internet; ExpressRoute establishes private dedicated circuits through a telco partner.',
        bullets: [
          'Point-to-Site VPN: Connects one remote employee laptop to Azure.',
          'Site-to-Site VPN: Connects an entire office building over encrypted internet.',
          'ExpressRoute: Never touches public internet; fastest and most reliable.'
        ],
        diagramKey: 'networking',
        diagramStep: 3
      },
      {
        tag: 'Azure DNS & Private Link',
        metric: 'Internet Phonebook • Private Door',
        heading: 'Azure DNS: Turning Names Into Numbers',
        analogy: 'Instead of typing 172.217.14.206, you type "google.com"—just like tapping "Mom" in your phone contacts instead of dialing 10 digits.',
        plainEnglish: 'Azure DNS hosts your website’s address book records across Microsoft’s global network so browsers find your app fast. Note: you still buy the domain name (like .com) from a registrar first!',
        jargon: ['DNS (Domain Name System)'],
        description: 'Azure DNS hosts DNS zones with a 100% availability SLA on global Anycast servers, while Private Endpoints give PaaS services private VNet IPs.',
        bullets: [
          'Resolves domain names fast from anywhere on Earth.',
          'Exam trap: Azure DNS hosts records, it does NOT let you buy domain names.',
          'Private Endpoint hides Azure SQL inside your private VNet IP range.'
        ],
        diagramKey: 'networking',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'storage-blobs-files-disks-redundancy',
    num: 9,
    part: 'Act II: Architecture & Services',
    partKey: 'Part 2',
    title: '9. Storage: blobs, files, disks, and redundancy',
    difficulty: 'Core Exam Topic',
    readTime: '5 min',
    blueprintLabel: 'CLOUD STORAGE, TIERS & BACKUP COPIES',
    examQuestionIdx: 12,
    examTip: 'Blob Archive tier is the cheapest to store, but data sits OFFLINE—you must wait hours ("rehydrate") before reading a file! Durability: LRS (11 nines) < ZRS (12 nines) < GRS (16 nines).',
    miniCheck: {
      question: 'You must keep 10 years of legal tax PDFs as cheaply as possible and do not mind waiting 5 hours if someone ever needs to open one. Which tier should you pick?',
      options: [
        'Blob Archive tier',
        'Blob Hot tier',
        'Ultra Managed Disk'
      ],
      correctIndex: 0,
      explanation: 'Correct! Archive tier costs pennies per GB because files are stored offline and take hours to rehydrate when requested.'
    },
    steps: [
      {
        tag: 'Blobs, Files, Disks & Queues',
        metric: '4 Ways to Store Data in Azure',
        heading: 'Choosing the Right Storage Box for Your Data',
        analogy: 'Blobs = a giant photo/video warehouse; Files = a shared office network drive (like Z: drive); Managed Disks = the internal hard drive plugged inside a laptop.',
        plainEnglish: 'Azure offers different storage types depending on what you are saving: website images and videos go in Blob Storage, shared team folders in Azure Files, and VM operating systems on Managed Disks.',
        jargon: ['Blob Storage', 'Virtual Machine (VM)'],
        description: 'Azure Storage Accounts provide Blobs (objects), Files (SMB/NFS shares), Queues (messages), and Tables (NoSQL), alongside VM Managed Disks.',
        bullets: [
          'Blob Storage: Unlimited unstructured files (images, video, backups).',
          'Azure Files: Shared folder mounted by multiple computers at once.',
          'Managed Disks: Fast SSD/HDD hard drives attached directly to a VM.'
        ],
        diagramKey: 'storageServices',
        diagramStep: 1
      },
      {
        tag: 'Blob Access Tiers',
        metric: 'Hot • Cool • Cold • Archive',
        heading: 'Paying Less for Files You Rarely Open',
        analogy: 'Items you wear daily stay in your bedroom closet (Hot). Winter coats go in the basement (Cool). Baby photos you open once a decade go in a sealed attic box (Archive).',
        plainEnglish: 'Why pay premium prices for old backups nobody opens? Azure Blob Storage lets you move older files into cheaper tiers automatically—just remember Archive files take hours to unpack!',
        jargon: ['Blob Storage'],
        description: 'Blob Access Tiers trade off lower per-GB storage cost against higher read cost and minimum retention periods (Cool 30d, Cold 90d, Archive 180d).',
        bullets: [
          'Hot: Highest storage fee, cheapest/instant reading for active app files.',
          'Cool (30+ days) & Cold (90+ days): Cheaper storage, slightly higher read fee.',
          'Archive (180+ days): Pennies per GB, offline—requires hours to rehydrate!'
        ],
        diagramKey: 'storageServices',
        diagramStep: 2
      },
      {
        tag: 'LRS vs ZRS Redundancy',
        metric: '1 Building (3x) vs 3 Buildings (3x)',
        heading: 'How Azure Protects Files From Hard Drive Failure: LRS & ZRS',
        analogy: 'LRS is saving 3 photocopies of your passport in 3 drawers of one house. ZRS is putting 1 copy in each of 3 different houses across town.',
        plainEnglish: 'Azure NEVER saves just one copy of your file. Even the cheapest tier (LRS) silently saves 3 copies in one building. Upgrading to ZRS spreads those 3 copies across 3 separate buildings.',
        jargon: ['Availability Zone (AZ)', 'Datacenter'],
        description: 'LRS maintains 3 synchronous copies in one datacenter (11 nines durability); ZRS spreads 3 synchronous copies across 3 Availability Zones (12 nines).',
        bullets: [
          'LRS (Locally Redundant): Lowest cost; survives broken disks/racks.',
          'ZRS (Zone-Redundant): Survives an entire building losing power or flooding.',
          'All 3 copies finish saving before Azure tells your app "Saved!"'
        ],
        diagramKey: 'storageRedundancy',
        diagramStep: 'ZRS'
      },
      {
        tag: 'GRS & RA-GRS',
        metric: '6 Copies Across 2 Cities (16 Nines!)',
        heading: 'Geo-Redundancy: Copying Files 300+ Miles Away',
        analogy: 'Keeping 3 copies in New York AND automatically mailing 3 backup copies to Chicago—with RA-GRS letting Chicago read the copies anytime.',
        plainEnglish: 'For critical business files, GRS saves 3 copies in your primary city and quietly sends 3 more copies to a paired city 300+ miles away—making data loss practically impossible.',
        jargon: ['Azure Region'],
        description: 'GRS maintains 6 total copies across a Region Pair (16 nines durability). RA-GRS adds an active read-only endpoint in the secondary region.',
        bullets: [
          'GRS keeps 6 copies total (3 local + 3 in paired region).',
          '99.99999999999999% (16 nines) durability against huge regional disasters.',
          'RA-GRS lets apps read from the backup region even before a failover.'
        ],
        diagramKey: 'storageRedundancy',
        diagramStep: 'RAGRS'
      }
    ]
  },
  {
    id: 'databases-and-identity',
    num: 10,
    part: 'Act II: Architecture & Services',
    partKey: 'Part 2',
    title: '10. Databases and identity (Microsoft Entra ID)',
    difficulty: 'Core Exam Topic',
    readTime: '5 min',
    blueprintLabel: 'SMART DATABASES & DIGITAL ID CHECKS',
    examQuestionIdx: 13,
    examTip: 'Remember the split: Microsoft Entra ID = Authentication (WHO are you?). Azure RBAC = Authorization (WHAT are you allowed to do?).',
    miniCheck: {
      question: 'An employee logs in successfully with their password and phone code, but gets "Access Denied" when trying to delete a database. Which system stopped them?',
      options: [
        'Azure RBAC (Authorization)',
        'Microsoft Entra ID Login (Authentication)',
        'Azure Cosmos DB'
      ],
      correctIndex: 0,
      explanation: 'Spot on! Logging in proved WHO they are (Authentication). RBAC checked their permissions and stopped them from deleting (Authorization).'
    },
    steps: [
      {
        tag: 'Managed Relational Databases',
        metric: 'Neat Spreadsheets • Azure SQL',
        heading: 'Relational Databases: Neat Tables With Strict Rules',
        analogy: 'Like an ultra-reliable accounting ledger or Excel spreadsheet where every customer order must link cleanly to an inventory item—never losing a penny.',
        plainEnglish: 'When your app tracks bank balances, orders, or user profiles in tidy rows and columns, use Azure SQL, PostgreSQL, or MySQL. Azure handles backups and patching automatically.',
        jargon: ['PaaS (Platform as a Service)'],
        description: 'Azure provides managed PaaS relational engines—Azure SQL Database, SQL Managed Instance, PostgreSQL, and MySQL—with automatic backups and encryption.',
        bullets: [
          'Azure SQL Database: Cloud-native relational engine with auto-backups.',
          'SQL Managed Instance: Easy move for existing company SQL servers.',
          'Includes automatic encryption and point-in-time undo.'
        ],
        diagramKey: 'dbIdentity',
        diagramStep: 1
      },
      {
        tag: 'Azure Cosmos DB (NoSQL)',
        metric: '<10ms Speed • Global Multi-Region',
        heading: 'Cosmos DB: Instant Global Database for Modern Apps',
        analogy: 'Imagine a global chain of convenience stores that syncs inventory worldwide in under 10 milliseconds—whether a player logs in from Tokyo or London.',
        plainEnglish: 'Apps with millions of users worldwide (like gaming leaderboards, IoT sensors, or shopping carts) need speed without strict rigid spreadsheets. Cosmos DB stores flexible JSON data everywhere at once.',
        jargon: ['Latency', 'Serverless'],
        description: 'Azure Cosmos DB is a globally distributed NoSQL database delivering single-digit millisecond latency, 99.999% multi-region SLA, and flexible schemas.',
        bullets: [
          'Guaranteed under-10-millisecond response times worldwide.',
          'Supports JSON NoSQL, MongoDB, Cassandra, and Graph APIs.',
          'Serverless mode bills strictly per Request Unit used.'
        ],
        diagramKey: 'dbIdentity',
        diagramStep: 2
      },
      {
        tag: 'Microsoft Entra ID (AuthN)',
        metric: 'Digital Passport • SSO & MFA',
        heading: 'Microsoft Entra ID: The Cloud Security Desk (Who Are You?)',
        analogy: 'When you arrive at an airport, the agent checks your passport and texts a verification code to your phone. That proves WHO you are—that is Authentication.',
        plainEnglish: 'Microsoft Entra ID (formerly Azure AD) is Microsoft’s login system. One login gets staff into thousands of apps (Single Sign-On), guarded by Multi-Factor Authentication (MFA).',
        jargon: ['Authentication (AuthN)'],
        description: 'Microsoft Entra ID handles cloud Authentication (AuthN) using Single Sign-On, MFA (blocking 99.9%+ of attacks), and Conditional Access.',
        bullets: [
          'SSO: One company password signs into Azure, M365, and partner apps.',
          'MFA: Requires a second proof (like a phone approval) to stop hackers.',
          'Conditional Access blocks risky logins from unknown devices or countries.'
        ],
        diagramKey: 'dbIdentity',
        diagramStep: 3
      },
      {
        tag: 'External ID & RBAC (AuthZ)',
        metric: 'Hotel Keycard • Least Privilege',
        heading: 'Azure RBAC & Managed Identities: What Can You Touch?',
        analogy: 'Once the front desk verifies your passport, they hand you a hotel keycard. It opens Room 402—NOT the manager’s safe! That is Authorization (RBAC).',
        plainEnglish: 'Even after logging in, interns should only read dashboards while admins can edit servers. Azure RBAC assigns roles like Reader, Contributor, or Owner—and Managed Identities let apps connect without storing passwords.',
        jargon: ['Authorization (AuthZ / RBAC)'],
        description: 'Azure RBAC enforces least-privilege Authorization (AuthZ), Entra External ID supports B2B/customer logins, and Managed Identities eliminate hardcoded DB passwords.',
        bullets: [
          'Reader = look only; Contributor = build/edit; Owner = edit + grant access.',
          'Managed Identities let apps talk to Azure SQL with zero passwords in code.',
          'Entra External ID lets outside partners or shoppers sign in safely.'
        ],
        diagramKey: 'dbIdentity',
        diagramStep: 4
      }
    ]
  },

  // ========= ACT III: MANAGEMENT, SECURITY, AND GOVERNANCE (11–15) =========
  {
    id: 'security-zero-trust-defense-in-depth',
    num: 11,
    part: 'Act III: Mgmt, Security & Gov',
    partKey: 'Part 3',
    title: '11. Security basics: Zero Trust, defense in depth',
    difficulty: 'Core Exam Topic',
    readTime: '4 min',
    blueprintLabel: 'ZERO TRUST & 7 LAYERED SECURITY WALLS',
    examQuestionIdx: 14,
    examTip: 'Memorize the 7 Defense in Depth layers from outside to inside: Physical → Identity & Access → Perimeter → Network → Compute → Application → Data.',
    miniCheck: {
      question: 'Which phrase best captures the "Zero Trust" security philosophy?',
      options: [
        'Never trust automatically, always verify every request, and give minimum access needed.',
        'Trust every computer once it connects to the office Wi-Fi.',
        'Rely solely on a strong physical fence around the building.'
      ],
      correctIndex: 0,
      explanation: 'Yes! Zero Trust has 3 rules: Verify explicitly, Use least-privilege access, and Assume breach.'
    },
    steps: [
      {
        tag: 'Zero Trust Mindset',
        metric: 'Verify Explicitly • Least Privilege • Assume Breach',
        heading: 'Zero Trust: Never Trust, Always Verify',
        analogy: 'Old security was a medieval castle: hard outside wall, zero locks inside. Zero Trust is a modern bank—every single vault door checks your badge, even if you already work inside.',
        plainEnglish: 'With remote laptops and cloud apps, there is no single "safe inside office." Zero Trust checks who you are, whether your laptop is healthy, and limits access to only what you need right now.',
        jargon: ['Zero Trust', 'Authentication (AuthN)'],
        description: 'Zero Trust replaces implicit network trust with explicit verification per request, least-privilege Just-In-Time access, and breach containment.',
        bullets: [
          '1. Verify Explicitly: Check user, device health, and location every time.',
          '2. Least Privilege: Give minimum rights needed (and only temporarily).',
          '3. Assume Breach: Split networks so an attacker is trapped in one tiny room.'
        ],
        diagramKey: 'security',
        diagramStep: 1
      },
      {
        tag: 'Outer Walls (Layers 1–3)',
        metric: 'Physical • Identity • Perimeter',
        heading: 'Defense in Depth: Outer Security Rings (1–3)',
        analogy: 'Protecting crown jewels with 7 locked gates in a row—if a burglar picks Gate 1, six more alarms and steel doors still stand in the way.',
        plainEnglish: 'The first three rings guard the building itself (cameras & biometric locks), check who is knocking (Entra ID passwords & MFA), and block internet floods at the front gate (DDoS Protection).',
        jargon: ['Datacenter', 'Authentication (AuthN)'],
        description: 'Outer Defense in Depth layers guard physical datacenters (Layer 1), cloud identities via Entra ID (Layer 2), and network edge via DDoS & Azure Firewall (Layer 3).',
        bullets: [
          'Layer 1 Physical: Fences, guards, and biometric scans at Microsoft buildings.',
          'Layer 2 Identity & Access: Entra ID sign-in, MFA, and Conditional Access.',
          'Layer 3 Perimeter: Azure DDoS Protection & Firewall absorb massive traffic floods.'
        ],
        diagramKey: 'security',
        diagramStep: 2
      },
      {
        tag: 'Inner Walls (Layers 4–7)',
        metric: 'Network • Compute • App • Data',
        heading: 'Defense in Depth: Inner Security Rings (4–7)',
        analogy: 'Inside the bank, hallways have locked doors (Network), safes have steel walls (Compute), secret codes live in Key Vault (App), and cash is locked inside encrypted boxes (Data).',
        plainEnglish: 'Even past the front gate, VNets isolate traffic, VMs stay patched, Key Vault hides secret keys, and your customer data at the very center stays scrambled (encrypted) so thieves cannot read it.',
        jargon: ['VNet (Virtual Network)', 'NSG (Network Security Group)'],
        description: 'Inner layers enforce VNet/NSG segmentation (Layer 4), OS patching & JIT access (Layer 5), Key Vault & WAF (Layer 6), and encryption at rest/in transit (Layer 7).',
        bullets: [
          'Layer 4 Network: Private VNets and NSG firewall rules.',
          'Layer 5 Compute: Automatic OS security updates and endpoint antivirus.',
          'Layer 6 & 7 App & Data: Azure Key Vault secrets + full data encryption.'
        ],
        diagramKey: 'security',
        diagramStep: 3
      },
      {
        tag: 'Defender & Sentinel',
        metric: 'Health Score + AI Security Watchtower',
        heading: 'Your Security Watchtowers: Defender for Cloud & Sentinel',
        analogy: 'Defender for Cloud is a home inspector giving you a safety checklist score ("Lock that back window!"). Sentinel is the 24/7 alarm center watching all cameras at once.',
        plainEnglish: 'Microsoft gives you two smart assistants: Defender for Cloud grades your setup with a "Secure Score" and tells you how to fix weak spots, while Sentinel hunts down hackers using AI.',
        jargon: ['Zero Trust'],
        description: 'Microsoft Defender for Cloud delivers Cloud Security Posture Management (Secure Score), while Microsoft Sentinel provides cloud-native SIEM/SOAR threat detection.',
        bullets: [
          'Defender for Cloud: Finds misconfigurations across Azure, AWS, and on-prem.',
          'Microsoft Sentinel: Collects millions of logs and spots attacks with AI.',
          'Azure Key Vault: Safely stores passwords, keys, and SSL certificates.'
        ],
        diagramKey: 'security',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'cost-management-pricing-slas',
    num: 12,
    part: 'Act III: Mgmt, Security & Gov',
    partKey: 'Part 3',
    title: '12. Cost management, pricing calculator, and SLAs',
    difficulty: 'Core Exam Topic',
    readTime: '5 min',
    blueprintLabel: 'CALCULATORS, SAVINGS & COMPOSITE SLA',
    examQuestionIdx: 15,
    examTip: 'Pricing Calculator = estimate NEW Azure builds. TCO Calculator = compare EXISTING office servers vs Azure. Composite SLA = MULTIPLY chained SLAs (99.95% × 99.99% = 99.94%).',
    miniCheck: {
      question: 'Your website (99.95% SLA) depends on a database (99.99% SLA) to work. If either goes down, the site goes down. What happens to your combined Composite SLA?',
      options: [
        'It becomes LOWER than either part (~99.94%) because you multiply 0.9995 × 0.9999.',
        'It jumps to 100.00% automatically.',
        'It adds together to 199.94%.'
      ],
      correctIndex: 0,
      explanation: 'Spot on! Chaining components in series means more things can break, so you multiply their probabilities (0.9995 × 0.9999 ≈ 99.94%).'
    },
    steps: [
      {
        tag: 'Pricing vs TCO Calculator',
        metric: 'New Build Quote vs Office Comparison',
        heading: 'Two Free Cost Tools: Pricing Calculator vs. TCO Calculator',
        analogy: 'Pricing Calculator is building a custom shopping cart for a new apartment. TCO Calculator is comparing your current house bills (rent + electricity + repairs) against moving.',
        plainEnglish: 'Before spending a dime, use the Pricing Calculator to estimate a brand-new Azure app. Already have servers in an office? Use the TCO Calculator to show your boss how much moving saves.',
        jargon: ['CapEx (Capital Expenditure)', 'OpEx (Operational Expenditure)'],
        description: 'Azure Pricing Calculator estimates monthly OpEx for new Azure deployments; TCO Calculator compares existing on-premises hardware, power, and labor vs. Azure.',
        bullets: [
          'Pricing Calculator: Pick region, VM size, and storage to get a monthly quote.',
          'TCO Calculator: Factors in hidden office power, cooling, and IT labor costs.',
          'Bonus rule: Data coming INTO Azure is free; data leaving (egress) costs per GB.'
        ],
        diagramKey: 'costSla',
        diagramStep: 1
      },
      {
        tag: 'Slashing Your Cloud Bill',
        metric: 'Reservations • Spot VMs • Budgets',
        heading: '4 Smart Ways to Cut Azure Bills by Up to 72–90%',
        analogy: 'Paying per-night hotel rates for a whole year is pricey—booking a 1-year lease (Reservations) or grabbing last-minute empty airline seats (Spot VMs) saves a fortune.',
        plainEnglish: 'Never pay full retail price for steady workloads! Commit for 1–3 years for big discounts, reuse existing Windows licenses, and set Budget Alerts so you get an email before overspending.',
        jargon: ['OpEx (Operational Expenditure)', 'Virtual Machine (VM)'],
        description: 'Combine Azure Reservations (up to 72% off), Azure Hybrid Benefit (reusing Windows/SQL licenses), Spot VMs (up to 90% off interruptible capacity), and Cost Budgets.',
        bullets: [
          'Reservations / Savings Plans: Up to 72% discount for 1- or 3-year commits.',
          'Azure Hybrid Benefit: Bring your existing Windows/SQL licenses to save.',
          'Cost Management Budgets: Auto-alert via email at 80% / 100% spend.'
        ],
        diagramKey: 'costSla',
        diagramStep: 2
      },
      {
        tag: 'Understanding SLAs',
        metric: '99.9% (43m) vs 99.99% (4m) Downtime',
        heading: 'What "Four Nines" (99.99% SLA) Really Means',
        analogy: 'A pizza shop promising "30 minutes or you get a coupon." Microsoft’s SLA promises uptime (like 99.99% = under 4.4 minutes downtime per month) or gives bill credits.',
        plainEnglish: 'Not every 99% is equal! Dropping from 99.99% to 99.9% increases allowed downtime tenfold—from 4 minutes a month to 43 minutes. And Free/Preview tiers carry NO SLA.',
        jargon: ['SLA (Service Level Agreement)', 'Availability Zone (AZ)'],
        description: 'Service Level Agreements define Microsoft’s formal uptime guarantees and service-credit remedies; Free and Preview features carry no SLA.',
        bullets: [
          '99.9% SLA = up to 43.8 minutes down/month (1 VM with Premium SSD).',
          '99.99% SLA = up to 4.38 minutes down/month (VMs across 2+ AZs).',
          'Free-tier & Preview services come with 0% SLA guarantee.'
        ],
        diagramKey: 'costSla',
        diagramStep: 3
      },
      {
        tag: 'Composite SLA Math',
        metric: '99.95% × 99.99% = 99.94%',
        heading: 'Composite SLA: How Chained Pieces Affect Uptime',
        analogy: 'If a car needs BOTH the engine AND the transmission working to drive, having two parts in a row means slightly more chance one breaks—unless you carry a backup!',
        plainEnglish: 'Real apps combine multiple services (e.g., Web App + Database). Because either one failing breaks the chain, you multiply their SLAs together—and add backup paths to push uptime back up.',
        jargon: ['SLA (Service Level Agreement)'],
        description: 'Serial Composite SLA equals the product of each dependency SLA (0.9995 × 0.9999 = 99.94%), whereas parallel redundancy raises total availability.',
        bullets: [
          'Serial chain: Multiply SLAs (result is always lower than the weakest link).',
          'Parallel redundancy (multi-AZ or multi-region) boosts reliability back up.',
          'Try our Cloud Cost & SLA Lab in the sidebar to experiment live!'
        ],
        diagramKey: 'costSla',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'governance-policy-locks-tags',
    num: 13,
    part: 'Act III: Mgmt, Security & Gov',
    partKey: 'Part 3',
    title: '13. Governance tools: Azure Policy, locks, tags',
    difficulty: 'Core Exam Topic',
    readTime: '4 min',
    blueprintLabel: 'AUTOMATED GUARDRAILS, LOCKS & BILL TAGS',
    examQuestionIdx: 17,
    examTip: 'Two favorite exam traps: (1) Resource Locks override EVERYONE—even the Subscription Owner! (2) Resource Tags do NOT inherit automatically from a Resource Group.',
    miniCheck: {
      question: 'An administrator with the highest "Owner" permission tries to delete a critical database, but Azure blocks them. Why?',
      options: [
        'A CanNotDelete or ReadOnly Resource Lock is attached to the database or its Resource Group.',
        'The database has a "Department: Finance" tag on it.',
        'Resource Tags always block Owners from deleting items.'
      ],
      correctIndex: 0,
      explanation: 'Bullseye! Resource Locks protect critical infrastructure against accidental deletion—even by an Owner—until the lock is explicitly removed.'
    },
    steps: [
      {
        tag: 'Azure Policy (What Can Be Built)',
        metric: 'Deny • Audit • Auto-Fix',
        heading: 'Azure Policy: Automated Safety Guardrails',
        analogy: 'RBAC is handing someone car keys (WHO can drive). Azure Policy is speed-limit signs and guardrails on the highway (WHAT speeds and lanes are allowed).',
        plainEnglish: 'Want to stop developers from accidentally launching $5,000/month mega-servers or putting European data in America? Azure Policy checks every new resource against your company rulebook.',
        jargon: ['Authorization (AuthZ / RBAC)', 'Azure Region'],
        description: 'Azure Policy evaluates resource configurations against compliance rules—blocking invalid deployments, auditing drift, or auto-remediating missing settings.',
        bullets: [
          'Controls WHAT configurations are valid (not WHO has access).',
          'Policy Initiatives bundle dozens of rules (like ISO 27001 or HIPAA) together.',
          'Continuously scans existing resources to flag non-compliance.'
        ],
        diagramKey: 'guardrails',
        diagramStep: 1
      },
      {
        tag: 'Policy Blocking Bad Deploys',
        metric: 'Unapproved Region → DENIED',
        heading: 'Watch Azure Policy Block a Rule-Breaking Deployment',
        analogy: 'Even if the company CEO has full permission to buy supplies, the corporate credit card system auto-declines unapproved purchases.',
        plainEnglish: 'When an "Allowed Locations" policy says "Central India only", Azure instantly stops anyone—even a Contributor or Owner—from creating servers in another region.',
        jargon: ['Azure Region'],
        description: 'Deny policies intercept Azure Resource Manager requests before creation, enforcing data residency and SKU limits even on privileged roles.',
        bullets: [
          'Enforced right at the Azure Resource Manager front door.',
          'Protects budgets and legal compliance automatically.',
          'Try the interactive Policy & Lock simulator above!'
        ],
        diagramKey: 'guardrails',
        diagramStep: 2
      },
      {
        tag: 'Resource Locks',
        metric: 'CanNotDelete & ReadOnly • Beats Owner!',
        heading: 'Resource Locks: Child-Proof Caps for Critical Systems',
        analogy: 'Like a plastic safety flip-cover over the factory emergency shutoff switch—even the plant manager has to intentionally flip the cover off before pressing the button.',
        plainEnglish: 'One accidental click can delete a live company network. Putting a CanNotDelete lock (allows edits, blocks delete) or ReadOnly lock stops ANYONE—even the Subscription Owner—until unlocked.',
        jargon: ['Resource Group', 'Authorization (AuthZ / RBAC)'],
        description: 'CanNotDelete and ReadOnly locks apply to Subscriptions, Resource Groups, or resources, overriding RBAC Owner permissions and inheriting downward.',
        bullets: [
          'CanNotDelete: People can read and update, nobody can delete.',
          'ReadOnly: People can only read—blocks edits AND deletes.',
          'Caution: ReadOnly on Storage blocks uploading files or reading keys!'
        ],
        diagramKey: 'guardrails',
        diagramStep: 3
      },
      {
        tag: 'Resource Tags & Purview',
        metric: 'Name:Value Stickers • No Auto-Inherit',
        heading: 'Resource Tags (Billing Stickers) & Microsoft Purview',
        analogy: 'Tags are sticky notes slapped onto equipment ("Dept: Marketing", "Env: Test") so finance knows who pays which bill. Note: putting a sticker on a folder does NOT stick it onto items inside!',
        plainEnglish: 'Tags organize messy cloud bills by team or project, while Microsoft Purview maps where sensitive data (like credit card numbers) lives across your company.',
        jargon: ['Resource Group'],
        description: 'Tags are Key:Value metadata labels for cost allocation that do NOT inherit automatically from Resource Groups unless enforced via Azure Policy; Microsoft Purview handles data governance.',
        bullets: [
          'Tags consist of Name:Value pairs (e.g., CostCenter:Finance).',
          'Exam trap: Tags on a Resource Group do NOT auto-copy to resources inside!',
          'Microsoft Purview discovers, classifies, and governs data across clouds.'
        ],
        diagramKey: 'guardrails',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'management-portal-cli-powershell-monitor',
    num: 14,
    part: 'Act III: Mgmt, Security & Gov',
    partKey: 'Part 3',
    title: '14. Management tools: Portal, CLI, PowerShell, Monitor',
    difficulty: 'Core Exam Topic',
    readTime: '4 min',
    blueprintLabel: 'CONTROLLING & WATCHING YOUR CLOUD',
    examQuestionIdx: 19,
    examTip: 'Cloud Shell runs right in your browser (both Bash CLI & PowerShell). Bicep/ARM Templates = Infrastructure as Code blueprints. Status ≠ Service Health ≠ Resource Health!',
    miniCheck: {
      question: 'You want to run quick Bash (Azure CLI) or PowerShell commands from any web browser without installing software on your laptop. What should you open?',
      options: [
        'Azure Cloud Shell',
        'Azure Advisor',
        'Azure Pricing Calculator'
      ],
      correctIndex: 0,
      explanation: 'Correct! Azure Cloud Shell opens right inside the browser, pre-logged-in, with both Bash (CLI) and PowerShell ready.'
    },
    steps: [
      {
        tag: 'Portal, CLI & Cloud Shell',
        metric: 'Point-and-Click vs Typed Commands',
        heading: '4 Ways to Talk to Azure: Portal, CLI, PowerShell & Cloud Shell',
        analogy: 'Ordering food at a restaurant by pointing at pictures (Portal), texting a short code (Azure CLI), or using a browser walkie-talkie with zero setup (Cloud Shell).',
        plainEnglish: 'Beginners love the visual Azure Portal website. Pros automate tasks faster by typing commands in Azure CLI or PowerShell—or opening Cloud Shell straight in the browser.',
        jargon: ['Cloud Computing'],
        description: 'Every management tool sends requests to the same Azure Resource Manager (ARM) API: Portal (GUI), Azure CLI (Bash), PowerShell (cmdlets), and browser-based Cloud Shell.',
        bullets: [
          'Azure Portal: Friendly visual website—best for learning and dashboards.',
          'Azure CLI (az): Simple cross-platform terminal commands (az vm create).',
          'Azure PowerShell: Object-based scripts (New-AzVM) popular on Windows.',
          'Cloud Shell: Browser terminal supporting both Bash & PowerShell pre-authenticated.'
        ],
        diagramKey: 'mgmtTools',
        diagramStep: 1
      },
      {
        tag: 'IaC (Bicep / ARM) & Azure Arc',
        metric: 'Blueprint Recipe • Hybrid Control',
        heading: 'Infrastructure as Code (Bicep) & Azure Arc',
        analogy: 'Instead of hand-building 50 identical houses brick by brick, save one architectural blueprint (Bicep/ARM) and press "Print House" 50 times with zero mistakes.',
        plainEnglish: 'Infrastructure as Code (IaC) writes your entire cloud setup into a clean text file (Bicep or ARM JSON) so teams can rebuild identical environments in minutes. Azure Arc pulls non-Azure servers into that same dashboard.',
        jargon: ['Resource Group'],
        description: 'ARM JSON Templates and concise Bicep files define declarative Infrastructure as Code; Azure Arc extends ARM management to on-premises and multi-cloud servers.',
        bullets: [
          'Declarative IaC says WHAT the final system looks like—ARM builds it.',
          'Bicep is a cleaner, easier language that compiles into ARM JSON.',
          'Azure Arc manages Windows/Linux/Kubernetes outside Azure from one pane.'
        ],
        diagramKey: 'mgmtTools',
        diagramStep: 2
      },
      {
        tag: 'Azure Monitor',
        metric: 'Metrics • Logs • App Insights',
        heading: 'Azure Monitor: Your Cloud Car Dashboard & Check-Engine Light',
        analogy: 'Like your car dashboard showing live speed (Metrics), a mechanic’s trip recorder (Logs), and an automatic text alert when engine temperature spikes.',
        plainEnglish: 'Once your app is live, Azure Monitor watches CPU usage, error logs, and slow web pages—automatically texting your team or adding extra servers before users complain.',
        jargon: ['Latency'],
        description: 'Azure Monitor collects numeric Metrics and structured Log Analytics data, firing automated Action Group alerts and Application Insights APM traces.',
        bullets: [
          'Metrics: Live numbers (CPU %, memory, disk) that trigger autoscale & alerts.',
          'Logs: Detailed activity & diagnostic history searched with KQL queries.',
          'Application Insights: Spots slow pages or crashes inside live web code.'
        ],
        diagramKey: 'mgmtTools',
        diagramStep: 3
      },
      {
        tag: 'Service Health & Azure Advisor',
        metric: 'Is Azure Down? + Free Expert Tips',
        heading: 'Service Health & Azure Advisor: Outages vs Free Advice',
        analogy: 'Service Health checks if the city power grid has an outage on your street. Azure Advisor is a free personal trainer suggesting ways to save money and boost speed.',
        plainEnglish: 'Website down? Check Azure Service Health to see if Microsoft is having an outage in your region. Want free money-saving and security tips? Open Azure Advisor.',
        jargon: ['Azure Region', 'SLA (Service Level Agreement)'],
        description: 'Azure Status shows global health, Service Health shows outages/maintenance for YOUR regions, Resource Health checks ONE VM, and Advisor gives 5-pillar recommendations.',
        bullets: [
          'Azure Status = public worldwide map; Service Health = YOUR subscriptions/regions.',
          'Resource Health = health status of one specific VM or database.',
          'Azure Advisor: Free recommendations for Cost, Security, Reliability & Speed.'
        ],
        diagramKey: 'mgmtTools',
        diagramStep: 4
      }
    ]
  },
  {
    id: 'final-review-full-practice-exam',
    num: 15,
    part: 'Act III: Mgmt, Security & Gov',
    partKey: 'Part 3',
    title: '15. Final review and a full practice exam',
    difficulty: 'Capstone Exam',
    readTime: '25 min',
    blueprintLabel: 'AZ-900 CERTIFICATION BLUEPRINT',
    examQuestionIdx: 0,
    examTip: 'You need 700 / 1000 to pass the official Microsoft AZ-900 exam. Read every scenario carefully to spot classic pairs: Pricing vs TCO, Policy vs RBAC, VPN vs ExpressRoute.',
    miniCheck: {
      question: 'What score out of 1000 is required to pass the official Microsoft AZ-900 Azure Fundamentals exam?',
      options: [
        '700 / 1000',
        '500 / 1000',
        '950 / 1000'
      ],
      correctIndex: 0,
      explanation: 'You’ve got it! Microsoft’s passing scaled score for AZ-900 is 700 out of 1000.'
    },
    steps: [
      {
        tag: 'Act I Recap (25–30%)',
        metric: 'Modules 1–4 • Cloud Concepts',
        heading: 'Act I Recap: Why Cloud Exists & Service Models',
        analogy: 'Electricity utility billing (OpEx), Pizza Night models (On-Prem/IaaS/PaaS/SaaS), and connecting Home Safe + Cloud Warehouse (Hybrid).',
        plainEnglish: 'Double-check these three fundamentals before the test: Cloud shifts CapEx to OpEx, Scaling Out adds more machines, and Data/Devices/Accounts ALWAYS stay your responsibility.',
        jargon: ['OpEx (Operational Expenditure)', 'PaaS (Platform as a Service)', 'Elasticity'],
        description: 'Act I covers cloud characteristics, CapEx vs OpEx, Vertical vs Horizontal scaling, Shared Responsibility across IaaS/PaaS/SaaS, and Public/Private/Hybrid models.',
        bullets: [
          'Customer ALWAYS owns Data, Devices, and Accounts—even in SaaS.',
          'IaaS = You patch OS; PaaS = Microsoft patches OS; SaaS = Ready-to-use app.',
          'Hybrid connects Private + Public; Azure Arc manages servers anywhere.'
        ],
        diagramKey: 'finalReview',
        diagramStep: 1
      },
      {
        tag: 'Act II Recap (35–40%)',
        metric: 'Modules 5–10 • Biggest Exam Section',
        heading: 'Act II Recap: Azure’s Global City & Core Services',
        analogy: 'Cities (Regions), 3 backup buildings (AZs), project binders (Resource Groups), gated streets (VNets), and passport vs hotel keycard (Entra ID vs RBAC).',
        plainEnglish: 'This is the largest chunk of the AZ-900 exam! Know the 4-level hierarchy, minimum 3 AZs, VPN vs ExpressRoute, Storage tiers & copies, and AuthN vs AuthZ.',
        jargon: ['Availability Zone (AZ)', 'Resource Group', 'Authentication (AuthN)'],
        description: 'Act II covers Regions, AZs (min 3), Region Pairs (300+ mi), ARM Hierarchy, Compute, VNet/NSG/VPN/ExpressRoute/DNS, Storage tiers & LRS/ZRS/GRS, Databases, and Entra ID.',
        bullets: [
          'Resource Groups cannot be nested; deleting one deletes everything inside.',
          'Archive Blob tier is cheapest, offline, and takes hours to rehydrate.',
          'Entra ID = Authentication (Who); Azure RBAC = Authorization (What).'
        ],
        diagramKey: 'finalReview',
        diagramStep: 2
      },
      {
        tag: 'Act III Recap (30–35%)',
        metric: 'Modules 11–14 • Security, Cost & Control',
        heading: 'Act III Recap: Staying Safe, Cheap, and Organized',
        analogy: '7 castle walls (Defense in Depth), budget alerts, child-proof Resource Locks, and your car dashboard (Azure Monitor).',
        plainEnglish: 'Remember the high-value rules: Resource Locks beat even Owners, Tags do not auto-inherit, TCO compares office vs cloud, and serial SLAs multiply downward.',
        jargon: ['Zero Trust', 'SLA (Service Level Agreement)'],
        description: 'Act III covers Zero Trust, 7 Defense in Depth layers, Defender/Sentinel, Pricing vs TCO, Composite SLA math, Azure Policy, Locks, Tags, Bicep, Cloud Shell, and Monitor.',
        bullets: [
          'CanNotDelete & ReadOnly Locks override even the Subscription Owner.',
          'TCO Calculator = existing on-prem vs Azure; Pricing Calculator = new build.',
          'Composite SLA in series = multiply individual SLAs (e.g., 99.95% × 99.99% = 99.94%).'
        ],
        diagramKey: 'finalReview',
        diagramStep: 3
      },
      {
        tag: 'Launch Full 20-Question Exam',
        metric: '700/1000 Passing Score • Instant Feedback',
        heading: 'Ready to Test Yourself on the Full 20-Question Exam?',
        analogy: 'Think of this as your dress rehearsal before game day—no pressure, with instant plain-English explanations on every single question.',
        plainEnglish: 'Click the blue button inside the diagram (or "Module 15: Full Exam" in the sidebar) to launch all 20 AZ-900 scenarios with optional countdown timer and score breakdown.',
        jargon: ['SLA (Service Level Agreement)'],
        description: 'Complete 20-question AZ-900 simulator weighted across Act I (6 Qs), Act II (8 Qs), and Act III (6 Qs) with domain filtering and explanations.',
        bullets: [
          '20 realistic exam scenarios weighted like the official Microsoft test.',
          'Optional 25-minute timer mode + Act I–III score meter.',
          'Plain-English breakdown and exam trap alert after every answer.'
        ],
        diagramKey: 'finalReview',
        diagramStep: 4
      }
    ]
  }
];

export const LESSONS = RAW_LESSONS.map(assembleModuleRecord);
