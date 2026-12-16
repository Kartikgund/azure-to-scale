/**
 * Beginner-friendly "Cloud-to-English" glossary.
 * Every term avoids circular technical definitions and uses an everyday mental model.
 */
export const GLOSSARY = [
  {
    term: 'Cloud Computing',
    plain: 'Renting powerful computers over the internet instead of buying and maintaining them in your own room.',
    analogy: 'Like using city electricity from a wall outlet instead of running a noisy gas generator in your backyard.'
  },
  {
    term: 'Server',
    plain: 'A strong computer with no monitor or keyboard, built to stay on 24/7 and serve websites or files to users.',
    analogy: 'Like a restaurant kitchen behind the scenes—you never see it, you just receive the meal.'
  },
  {
    term: 'Virtual Machine (VM)',
    plain: 'A pretend software computer running inside a giant real physical computer, sharing the hardware safely.',
    analogy: 'Like separate apartments inside one big building—each family has its own locked door and kitchen.'
  },
  {
    term: 'Datacenter',
    plain: 'A huge, heavily guarded warehouse packed with thousands of servers, backup batteries, and giant air conditioners.',
    analogy: 'Like a high-security bank vault, except instead of gold bars it holds racks of computers.'
  },
  {
    term: 'Azure Region',
    plain: 'A geographical area (like East US or Central India) containing one or more Microsoft datacenters.',
    analogy: 'Like picking which city to open a pizza shop in—closer to your customers means faster delivery.'
  },
  {
    term: 'Availability Zone (AZ)',
    plain: 'Three physically separate buildings inside one Azure Region, each with its own power and cooling.',
    analogy: 'Like keeping three copies of your house keys in three different neighborhoods in the same city.'
  },
  {
    term: 'Latency',
    plain: 'The travel delay (measured in milliseconds) for data to go from a user to a server and back.',
    analogy: 'Like ordering a package from a store in your town vs shipping it from another continent.'
  },
  {
    term: 'CapEx (Capital Expenditure)',
    plain: 'Spending a big pile of money upfront to buy physical equipment you own for years.',
    analogy: 'Buying a car with cash upfront—even on days you leave it parked in the garage.'
  },
  {
    term: 'OpEx (Operational Expenditure)',
    plain: 'Paying smaller ongoing bills strictly for what you actually use each month or minute.',
    analogy: 'Taking an Uber only when you need a ride—zero cost when you stay home.'
  },
  {
    term: 'Vertical Scaling (Scale Up)',
    plain: 'Upgrading one single computer to have a faster processor and more memory.',
    analogy: 'Swapping a small delivery van for a giant freight truck.'
  },
  {
    term: 'Horizontal Scaling (Scale Out)',
    plain: 'Adding more identical computers side-by-side to share a crowd of visitors.',
    analogy: 'Opening 5 more checkout lanes at a supermarket when a holiday rush arrives.'
  },
  {
    term: 'Elasticity',
    plain: 'Automatically growing when busy and shrinking back down when quiet so you stop paying for idle gear.',
    analogy: 'A stretchy waistband—or calling extra cashiers only during lunch rush and sending them home at 3 PM.'
  },
  {
    term: 'IaaS (Infrastructure as a Service)',
    plain: 'Renting raw virtual servers and disks. Microsoft runs the building; you install and update the operating system.',
    analogy: 'Renting an empty kitchen—you bring your own ingredients and still have to wash the dishes.'
  },
  {
    term: 'PaaS (Platform as a Service)',
    plain: 'Renting a ready-to-run app platform. You bring your website code; Microsoft handles servers and OS updates.',
    analogy: 'Ordering hot pizza delivery—you just set the table and eat, no oven cleaning needed.'
  },
  {
    term: 'SaaS (Software as a Service)',
    plain: 'Using finished software right in your browser (like Microsoft 365 or Gmail) with zero setup.',
    analogy: 'Dining at a restaurant—just sit down, order, and enjoy.'
  },
  {
    term: 'Hypervisor',
    plain: 'Special software that slices one huge physical server into isolated Virtual Machines.',
    analogy: 'A smart building landlord who splits one giant floor into separate locked offices.'
  },
  {
    term: 'Container',
    plain: 'A tiny, lightweight package holding just an app and its tools—much faster to start than a full Virtual Machine.',
    analogy: 'A standardized shipping container that fits neatly on any ship, train, or truck without repacking.'
  },
  {
    term: 'Serverless',
    plain: 'Running tiny snippets of code only when an event happens (like a photo upload), paying $0 when nothing happens.',
    analogy: 'Motion-sensor hallway lights—they turn on only when someone walks by and cost nothing in the dark.'
  },
  {
    term: 'VNet (Virtual Network)',
    plain: 'Your own private, fenced-off neighborhood inside Azure where your cloud resources can talk safely.',
    analogy: 'A gated private community with its own internal streets that outsiders cannot drive onto.'
  },
  {
    term: 'NSG (Network Security Group)',
    plain: 'A traffic guard checking every incoming and outgoing packet against allow/block rules.',
    analogy: 'A nightclub bouncer with a clipboard checking who is allowed through which door.'
  },
  {
    term: 'DNS (Domain Name System)',
    plain: 'The internet phonebook that turns human names like example.com into computer IP numbers.',
    analogy: 'Looking up "Mom" in your phone contacts instead of memorizing an 11-digit phone number.'
  },
  {
    term: 'Blob Storage',
    plain: 'A bottomless cloud warehouse for unstructured files like photos, videos, PDFs, and backups.',
    analogy: 'A giant labeled storage unit where you can drop any file of any size.'
  },
  {
    term: 'SLA (Service Level Agreement)',
    plain: 'Microsoft’s written uptime promise (like 99.9% or 99.99%). If they miss it, you get a bill credit.',
    analogy: 'A "30-minutes-or-your-pizza-is-free" guarantee written into a contract.'
  },
  {
    term: 'Authentication (AuthN)',
    plain: 'Proving WHO you are (password, fingerprint, or phone code). Handled by Microsoft Entra ID.',
    analogy: 'Showing your passport at the airport check-in counter.'
  },
  {
    term: 'Authorization (AuthZ / RBAC)',
    plain: 'Checking WHAT you are allowed to touch once inside. Handled by Azure RBAC.',
    analogy: 'Your hotel keycard opening only your room—not the manager’s safe.'
  },
  {
    term: 'Zero Trust',
    plain: 'A security mindset that trusts nobody by default—even inside the office—and verifies every single request.',
    analogy: 'Checking ID at every vault door inside a bank, not just at the front entrance.'
  },
  {
    term: 'Resource Group',
    plain: 'A logical folder in Azure that bundles all pieces of one project (web app + database + network) together.',
    analogy: 'A project binder holding every document for one client—throw out the binder, everything inside goes too.'
  }
];
