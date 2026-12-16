/**
 * 20-Question AZ-900 Practice Exam Bank (frozen at runtime).
 * Weighted across Act I (6 Qs), Act II (8 Qs), and Act III (6 Qs).
 */
const RAW_EXAM_QUESTIONS = [
  {
    part: 'Part 1',
    moduleRef: 'Act I • Module 1: What is Cloud Computing?',
    question: 'Which characteristic of cloud computing allows an organization to spin up servers and storage over the internet within seconds without waiting for Microsoft staff?',
    options: [
      'On-demand self-service',
      'Capital expenditure leasing',
      'Single-tenant physical isolation',
      'Perpetual software licensing'
    ],
    correctIndex: 0,
    explanation: 'On-demand self-service lets you provision compute, storage, and networking resources automatically in seconds via Portal, CLI, or APIs.'
  },
  {
    part: 'Part 1',
    moduleRef: 'Act I • Module 2: Benefits of the Cloud',
    question: 'Your online store sees huge traffic surges every Friday evening. You configure Azure App Service to automatically add 3 extra servers when busy and remove them when quiet. What is this called?',
    options: [
      'Vertical scaling (Scaling Up)',
      'Horizontal scaling (Scaling Out / Elasticity)',
      'Disaster recovery failover',
      'Geo-redundant replication'
    ],
    correctIndex: 1,
    explanation: 'Adding more identical servers side-by-side to handle load and automatically shrinking back down when quiet is Horizontal Scaling + Elasticity.'
  },
  {
    part: 'Part 1',
    moduleRef: 'Act I • Module 2: Benefits of the Cloud',
    question: 'Which statement accurately describes shifting from Capital Expenditure (CapEx) to Operational Expenditure (OpEx) when moving to Azure?',
    options: [
      'CapEx requires zero upfront investment, while OpEx requires buying servers for a 5-year lifecycle.',
      'OpEx lets you pay only for the cloud resources you consume monthly without buying physical hardware upfront.',
      'CapEx costs are free during weekends, whereas OpEx charges fixed amounts even when servers are turned off.',
      'OpEx eliminates all ongoing monthly charges once a Virtual Machine is created.'
    ],
    correctIndex: 1,
    explanation: 'Cloud replaces big upfront physical hardware purchases (CapEx) with flexible pay-as-you-go utility bills (OpEx).'
  },
  {
    part: 'Part 1',
    moduleRef: 'Act I • Module 3: IaaS, PaaS, SaaS',
    question: 'Your company deploys an Azure SQL Database (PaaS) for customer orders. Who patches the underlying operating system, and who sets database firewall access rules?',
    options: [
      'Microsoft patches the OS; Your company configures firewall rules and data access.',
      'Your company patches the OS; Microsoft configures firewall rules.',
      'Microsoft handles both OS patching and configuring your database firewall rules.',
      'Your company handles both OS patching and database firewall rules.'
    ],
    correctIndex: 0,
    explanation: 'Azure SQL Database is PaaS ("pizza delivery"): Microsoft handles the underlying hardware and OS updates, while you manage firewall access, accounts, and data.'
  },
  {
    part: 'Part 1',
    moduleRef: 'Act I • Module 3: IaaS, PaaS, SaaS',
    question: 'Which three responsibilities ALWAYS stay with the customer across On-Premises, IaaS, PaaS, and SaaS?',
    options: [
      'Operating system patches, physical hosts, and network cables',
      'Information & data, devices (endpoints), and accounts & identities',
      'Hypervisor security, runtime middleware, and building power',
      'Physical datacenter guards, cooling, and storage racks'
    ],
    correctIndex: 1,
    explanation: 'In the Shared Responsibility Model, you ALWAYS own your Information & Data, Devices (laptops/phones), and Accounts & Identities—even in SaaS like Microsoft 365.'
  },
  {
    part: 'Part 1',
    moduleRef: 'Act I • Module 4: Public, Private, and Hybrid Cloud',
    question: 'A hospital must keep sensitive patient X-ray files inside its own on-premises server room for strict laws, while bursting analytics workloads into Azure. Which model is this?',
    options: [
      'Public Cloud',
      'Private Cloud',
      'Hybrid Cloud',
      'Serverless Cloud'
    ],
    correctIndex: 2,
    explanation: 'Hybrid Cloud connects a Private Cloud (your own building) with a Public Cloud (Azure) so sensitive data stays local while apps scale in Azure.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 5: Regions & Availability Zones',
    question: 'At minimum, how many physically separate buildings (Availability Zones) exist in an Azure Region that supports Availability Zones?',
    options: [
      'At least 2 Availability Zones',
      'At least 3 Availability Zones',
      'Exactly 4 Availability Zones',
      '1 datacenter with two backup generators'
    ],
    correctIndex: 1,
    explanation: 'Every Availability Zone-enabled Azure Region always contains a minimum of 3 physically separate Availability Zones with independent power, cooling, and networking.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 6: Resources, RGs & Subscriptions',
    question: 'Which statement about Azure Resource Groups is TRUE?',
    options: [
      'Resource Groups can be nested inside parent Resource Groups like folders on Windows.',
      'A single Azure Virtual Machine can belong to two Resource Groups at the same time.',
      'Resources inside the same Resource Group can live in different Azure Regions.',
      'Deleting a Resource Group keeps all Virtual Machines inside it running.'
    ],
    correctIndex: 2,
    explanation: 'A Resource Group can hold resources deployed in different Azure Regions. However, Resource Groups cannot be nested, each resource belongs to just one RG, and deleting an RG deletes everything inside it.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 7: Compute Options',
    question: 'You want a tiny Python script to run for 400 milliseconds only when a user uploads a PDF invoice, paying $0 when nobody uploads files. Which compute service fits best?',
    options: [
      'Azure Virtual Machines',
      'Azure Functions',
      'Azure Dedicated Host',
      'Azure Virtual Desktop'
    ],
    correctIndex: 1,
    explanation: 'Azure Functions on a Consumption plan is event-driven serverless compute—like motion-sensor lights, it runs on triggers, bills per millisecond, and costs $0 idle.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 7: Compute Options',
    question: 'What is the main difference between Azure Container Instances (ACI) and Azure Kubernetes Service (AKS)?',
    options: [
      'ACI runs Windows containers only, while AKS runs Linux containers only.',
      'ACI quickly runs simple isolated containers with no setup, whereas AKS provides full Kubernetes orchestration and auto-healing for large microservices.',
      'AKS requires buying physical hardware, whereas ACI is cloud-hosted.',
      'ACI requires manual OS patching by the customer, whereas AKS is SaaS.'
    ],
    correctIndex: 1,
    explanation: 'Use ACI for fast, single/simple containers; choose AKS when managing complex multi-container microservices needing full Kubernetes orchestration.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 8: Networking (VNets, VPN, DNS)',
    question: 'A financial firm requires a private dedicated fiber connection between its Mumbai office and Azure Central India that NEVER touches the public internet. Which service should they deploy?',
    options: [
      'Site-to-Site VPN Gateway',
      'Point-to-Site VPN',
      'Azure ExpressRoute',
      'Azure DNS'
    ],
    correctIndex: 2,
    explanation: 'Azure ExpressRoute uses private dedicated fiber via a connectivity provider straight into Microsoft’s backbone—completely bypassing the public internet.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 8: Networking (VNets, VPN, DNS)',
    question: 'Which Azure networking feature acts as a firewall ("bouncer") that allows or denies traffic to a Subnet or Network Interface based on IP, port, and protocol?',
    options: [
      'Network Security Group (NSG)',
      'Azure Load Balancer',
      'VNet Peering',
      'Azure Traffic Manager'
    ],
    correctIndex: 0,
    explanation: 'Network Security Groups (NSGs) filter inbound and outbound network packets using prioritized 5-tuple rules (Source IP/Port, Destination IP/Port, Protocol).'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 9: Storage & Redundancy',
    question: 'Your compliance team must store 50 TB of old audit logs for 7 years as cheaply as possible and accepts waiting several hours to read a file. Which Blob tier should you pick?',
    options: [
      'Hot tier',
      'Cool tier',
      'Cold tier',
      'Archive tier'
    ],
    correctIndex: 3,
    explanation: 'The Archive tier offers the lowest storage cost per GB (180+ days minimum). Data is stored offline and requires rehydration (hours) before reading.'
  },
  {
    part: 'Part 2',
    moduleRef: 'Act II • Module 10: Databases & Microsoft Entra ID',
    question: 'A developer successfully logs into Azure with MFA, but sees "AuthorizationFailed" when trying to create a Storage Account. Which system blocked them?',
    options: [
      'Microsoft Entra ID Authentication',
      'Azure Role-Based Access Control (RBAC)',
      'Azure DDoS Protection',
      'Azure Service Health'
    ],
    correctIndex: 1,
    explanation: 'Entra ID handles Authentication (WHO are you?). Azure RBAC handles Authorization (WHAT actions are you allowed to take?).'
  },
  {
    part: 'Part 3',
    moduleRef: 'Act III • Module 11: Zero Trust & Defense in Depth',
    question: 'In the 7-layer Defense in Depth security model, which layer sits directly between Perimeter and Compute?',
    options: [
      'Physical layer',
      'Network layer',
      'Data layer',
      'Identity & Access layer'
    ],
    correctIndex: 1,
    explanation: 'From outside to center: Physical → Identity & Access → Perimeter → Network → Compute → Application → Data. Network sits right between Perimeter and Compute.'
  },
  {
    part: 'Part 3',
    moduleRef: 'Act III • Module 12: Cost Management & SLAs',
    question: 'An app relies on Azure App Service (99.95% SLA) connected in series to Azure SQL Database (99.99% SLA). What is the approximate Composite SLA?',
    options: [
      '99.99%',
      '99.97%',
      '99.94%',
      '100.00%'
    ],
    correctIndex: 2,
    explanation: 'For serial dependencies, multiply individual SLAs: 0.9995 × 0.9999 = 0.99940005 (~99.94%). Chaining dependencies in series always lowers total SLA.'
  },
  {
    part: 'Part 3',
    moduleRef: 'Act III • Module 12: Cost Management & SLAs',
    question: 'Your CFO wants a report comparing the 5-year cost of running your existing office servers (power, cooling, IT labor) vs. moving to Azure. Which tool should you use?',
    options: [
      'Azure Pricing Calculator',
      'Azure Total Cost of Ownership (TCO) Calculator',
      'Azure Advisor',
      'Azure Cost Management Budgets'
    ],
    correctIndex: 1,
    explanation: 'The TCO Calculator compares existing on-premises expenses (electricity, cooling, hardware, labor) against Azure; the Pricing Calculator estimates brand-new Azure builds.'
  },
  {
    part: 'Part 3',
    moduleRef: 'Act III • Module 13: Governance (Policy, Locks, Tags)',
    question: 'An administrator with the Subscription Owner role tries to delete a critical Virtual Network, but Azure blocks it. What is the most likely reason?',
    options: [
      'A CanNotDelete Resource Lock is applied to the Virtual Network or its Resource Group.',
      'The Virtual Network has a CostCenter tag attached.',
      'Azure Advisor automatically locks all Virtual Networks.',
      'The administrator used Azure Cloud Shell instead of the Portal.'
    ],
    correctIndex: 0,
    explanation: 'Resource Locks (CanNotDelete and ReadOnly) override every user’s RBAC permissions—even Subscription Owners—until the lock is removed.'
  },
  {
    part: 'Part 3',
    moduleRef: 'Act III • Module 13: Governance (Policy, Locks, Tags)',
    question: 'Which statement about Azure Resource Tags is TRUE?',
    options: [
      'Tags applied to a Resource Group automatically copy onto every resource inside that group.',
      'Tags are Name:Value pairs used to organize resources for billing and cost tracking.',
      'Tags prevent Owners from deleting a Virtual Machine.',
      'Tags can only be applied to Virtual Machines.'
    ],
    correctIndex: 1,
    explanation: 'Resource Tags are Key:Value stickers for billing attribution (e.g., CostCenter:IT). They do NOT inherit automatically unless enforced with Azure Policy.'
  },
  {
    part: 'Part 3',
    moduleRef: 'Act III • Module 14: Management Tools & Monitor',
    question: 'Your team wants a pre-authenticated command line right inside their web browser supporting both Bash (Azure CLI) and PowerShell with zero local setup. Which tool is this?',
    options: [
      'Azure Cloud Shell',
      'Azure Service Health',
      'Azure Bastion',
      'Microsoft Purview'
    ],
    correctIndex: 0,
    explanation: 'Azure Cloud Shell gives you an instant, pre-authenticated browser terminal with both Bash (az CLI) and PowerShell.'
  }
];

export const EXAM_QUESTIONS = Object.freeze(
  RAW_EXAM_QUESTIONS.map((q) => Object.freeze({ ...q, options: Object.freeze([...q.options]) }))
);
