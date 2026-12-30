export interface ServiceItem {
  slug: string;
  order: string;
  title: string;
  categoryTags: string;
  badge: string;
  tagline: string;
  guideExplanation: string;
  description: string;
  highlights: string[];
  solution: {
    headline: string;
    summary: string;
    items: { title: string; detail: string }[];
  };
  benefits: {
    headline: string;
    items: { title: string; metric: string; detail: string }[];
  };
  proof: {
    headline: string;
    stats: { label: string; value: string }[];
    caseStudy: {
      client: string;
      result: string;
      quote: string;
    };
  };
  cta: {
    headline: string;
    subtext: string;
    whatsappText: string;
  };
  theme: "light" | "dark";
}

export const CONTACT_INFO = {
  brandName: "Techgajana IT Support",
  phoneDisplay: "+91 63826 19604",
  phoneHref: "tel:+916382619604",
  secondaryPhoneDisplay: "+91 94863 61101",
  whatsappNumber: "916382619604",
  whatsappUrl: (customMessage?: string) =>
    `https://wa.me/916382619604?text=${encodeURIComponent(
      customMessage ||
        "Hi Techgajana IT Support, I want to get reliable IT support for my business and discuss our requirements."
    )}`,
  website: "https://techgajana.org",
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "manage-my-business",
    order: "01",
    title: "Manage My Business",
    categoryTags: "ERP • CRM • HRMS • Billing",
    badge: "Unified Business Suite",
    tagline: "Control your entire operations—ERP, CRM, HRMS, and Billing—from one connected platform.",
    guideExplanation:
      "We unify your ERP, CRM, HRMS, and GST billing into one real-time platform. Every department stays synced—giving you instant visibility into stock, staff attendance, and daily cashflow.",
    description:
      "Replace scattered spreadsheets and disconnected tools with a single management suite built for inventory, sales, staff, and finance.",
    highlights: [
      "Custom ERP & multi-branch inventory control",
      "CRM lead pipeline & customer follow-ups",
      "HRMS attendance, payroll & GST billing",
    ],
    solution: {
      headline: "One Integrated Command Center for Daily Operations",
      summary:
        "We design and deploy a unified ERP, CRM, HRMS, and Billing platform tailored to your company's workflows and approval structure.",
      items: [
        {
          title: "ERP & Inventory Management",
          detail: "Real-time stock tracking, purchase orders, vendor management, and low-stock alerts across branches.",
        },
        {
          title: "CRM & Sales Pipeline",
          detail: "Capture leads, track quotations, automate follow-ups, and convert inquiries into repeat customers.",
        },
        {
          title: "HRMS & Payroll Automation",
          detail: "Biometric/app attendance sync, leave approvals, shift scheduling, and one-click salary slips.",
        },
        {
          title: "GST Billing & Accounting",
          detail: "Fast invoicing, payment reconciliation, expense tracking, and audit-ready financial reports.",
        },
      ],
    },
    benefits: {
      headline: "Why Businesses Switch to Our Management Suite",
      items: [
        {
          title: "Zero Manual Re-Entry",
          metric: "10+ hrs/wk saved",
          detail: "Sales, stock, and billing sync automatically without copying data between sheets.",
        },
        {
          title: "Live Owner Visibility",
          metric: "Real-Time KPIs",
          detail: "Monitor daily cashflow, branch stock, and staff attendance from desktop or mobile.",
        },
        {
          title: "Role-Based Control",
          metric: "100% Audit Trail",
          detail: "Granular staff permissions protect sensitive pricing, margins, and financial data.",
        },
      ],
    },
    proof: {
      headline: "Proven Operational Impact",
      stats: [
        { label: "Billing Speed", value: "3x Faster" },
        { label: "Stock Accuracy", value: "99.4%" },
        { label: "Uptime SLA", value: "99.9%" },
      ],
      caseStudy: {
        client: "Vetri Logistics & Trading",
        result: "Consolidated 4 branches onto one ERP + Billing dashboard in 3 weeks.",
        quote:
          "Moving from scattered spreadsheets to Techgajana's unified suite saved our operations team hours every single day.",
      },
    },
    cta: {
      headline: "Ready to Simplify How You Manage Your Business?",
      subtext: "Book a quick walkthrough or share your workflow requirements on WhatsApp.",
      whatsappText:
        "Hi Techgajana IT Support, I want to explore Manage My Business (ERP, CRM, HRMS, Billing).",
    },
    theme: "light",
  },
  {
    slug: "build-my-digital-presence",
    order: "02",
    title: "Build My Digital Presence",
    categoryTags: "Website • Apps • Ecommerce",
    badge: "Web & Mobile Engineering",
    tagline: "High-converting websites, mobile apps, and ecommerce storefronts built for speed and trust.",
    guideExplanation:
      "We design and engineer fast, SEO-ready websites, mobile apps, and ecommerce storefronts. Built for mobile speed, clean branding, and direct customer conversions.",
    description:
      "Establish a commanding digital presence with custom-engineered web platforms, iOS/Android apps, and seamless online stores.",
    highlights: [
      "Custom corporate websites & landing pages",
      "iOS & Android mobile app development",
      "Full-featured ecommerce with payment gateway",
    ],
    solution: {
      headline: "Modern Digital Products Engineered for Conversion",
      summary:
        "From brand-first websites to full-scale ecommerce and mobile apps, we handle UI/UX, engineering, hosting, and SEO.",
      items: [
        {
          title: "High-Speed Business Websites",
          detail: "Next.js websites with crisp 3D motion, mobile-first responsiveness, and technical SEO built in.",
        },
        {
          title: "Custom Mobile Applications",
          detail: "Cross-platform iOS & Android apps for customer ordering, booking, or field-team operations.",
        },
        {
          title: "Ecommerce Storefronts",
          detail: "Product catalogs, cart & checkout, Razorpay/UPI payments, shipping sync, and order tracking.",
        },
        {
          title: "CMS & Admin Control",
          detail: "Easy-to-use admin panels so your team can update products, pages, and offers anytime.",
        },
      ],
    },
    benefits: {
      headline: "Built to Attract, Engage & Convert",
      items: [
        {
          title: "Search-Engine Ready",
          metric: "95+ Lighthouse",
          detail: "Clean semantic markup, schema structured data, and sub-second page loads.",
        },
        {
          title: "Mobile-First Experience",
          metric: "100% Responsive",
          detail: "Designed for smooth thumb navigation across phones, tablets, and desktops.",
        },
        {
          title: "Direct Lead Capture",
          metric: "WhatsApp + CRM",
          detail: "Instant inquiry routing straight to your WhatsApp or CRM pipeline.",
        },
      ],
    },
    proof: {
      headline: "Measured Digital Results",
      stats: [
        { label: "Page Load", value: "< 1.0 sec" },
        { label: "Lead Conversion", value: "+42%" },
        { label: "Mobile Score", value: "98 / 100" },
      ],
      caseStudy: {
        client: "Apex Design Studio",
        result: "Launched a custom Next.js showcase + client portal with 2.4x more inbound inquiries.",
        quote:
          "Our new website and client portal elevated our brand immediately and streamlined how clients reach us.",
      },
    },
    cta: {
      headline: "Let's Build Your Website, App, or Online Store",
      subtext: "Tell us what you want to launch and get a clear timeline and quote.",
      whatsappText:
        "Hi Techgajana IT Support, I want to Build My Digital Presence (Website, Apps, Ecommerce).",
    },
    theme: "dark",
  },
  {
    slug: "automate-my-workflow-operations",
    order: "03",
    title: "Automate My Workflow & Operations",
    categoryTags: "AI • Integrations • Automation",
    badge: "Intelligent Automation",
    tagline: "Eliminate repetitive manual tasks with AI assistants, API integrations, and smart workflows.",
    guideExplanation:
      "We connect your existing tools and deploy AI-powered workflows that run 24/7. From automated WhatsApp alerts to daily management reports, repetitive manual work disappears.",
    description:
      "Save hundreds of team hours by automating approvals, WhatsApp/email alerts, report generation, and cross-app data syncing.",
    highlights: [
      "AI chatbots & smart document processing",
      "WhatsApp, CRM, ERP & payment API integrations",
      "Automated daily reports & task triggers",
    ],
    solution: {
      headline: "Connect Every Tool and Automate Repetitive Work",
      summary:
        "We audit your bottlenecks and build reliable AI workflows and API bridges that eliminate manual copy-pasting.",
      items: [
        {
          title: "AI Business Assistants",
          detail: "Custom AI agents for instant customer support, lead qualification, and internal knowledge lookup.",
        },
        {
          title: "API & Webhook Integrations",
          detail: "Connect Tally, Zoho, Google Sheets, WhatsApp Business API, and payment gateways seamlessly.",
        },
        {
          title: "Automated Notifications & Alerts",
          detail: "Instant WhatsApp/email triggers for new orders, overdue invoices, or low stock.",
        },
        {
          title: "Scheduled Reporting Pipelines",
          detail: "Auto-compiled daily sales, attendance, and operational summaries delivered to management.",
        },
      ],
    },
    benefits: {
      headline: "Faster Operations With Fewer Errors",
      items: [
        {
          title: "Zero Human Copy-Paste Errors",
          metric: "99.9% Accuracy",
          detail: "Data flows cleanly between systems without missed entries or typos.",
        },
        {
          title: "24/7 Instant Response",
          metric: "< 2 sec Reply",
          detail: "AI & automated WhatsApp flows engage customers even outside office hours.",
        },
        {
          title: "Leaner Team Workload",
          metric: "40% Time Saved",
          detail: "Free your staff from routine admin work so they focus on high-value tasks.",
        },
      ],
    },
    proof: {
      headline: "Automation Benchmarks",
      stats: [
        { label: "Manual Work Cut", value: "-65%" },
        { label: "Sync Latency", value: "Instant" },
        { label: "Availability", value: "24 / 7" },
      ],
      caseStudy: {
        client: "Kovai Spice Kitchen",
        result: "Automated daily closing reports, WhatsApp order alerts, and inventory deduction.",
        quote:
          "Automated kitchen and daily sales summaries removed all end-of-day manual reconciliation.",
      },
    },
    cta: {
      headline: "Ready to Put Repetitive Workflows on Autopilot?",
      subtext: "Share the manual tasks slowing your team down—we will map out an automation plan.",
      whatsappText:
        "Hi Techgajana IT Support, I want to Automate My Workflow & Operations (AI, Integrations, Automation).",
    },
    theme: "light",
  },
  {
    slug: "strengthen-my-it",
    order: "04",
    title: "Strengthen My IT",
    categoryTags: "Cloud • Server • Networking",
    badge: "Core Infrastructure",
    tagline: "Rock-solid cloud architecture, local/NAS servers, and enterprise office networking.",
    guideExplanation:
      "We build your workplace backbone with scalable cloud servers, high-speed local NAS storage, and structured office networking—engineered for zero dead zones and maximum uptime.",
    description:
      "Upgrade your workplace backbone with structured cabling, managed Wi-Fi, high-speed servers, and scalable cloud infrastructure.",
    highlights: [
      "Cloud migration & server administration",
      "High-speed NAS & local storage servers",
      "Structured office cabling, switches & enterprise Wi-Fi",
    ],
    solution: {
      headline: "Enterprise-Grade Infrastructure Built for Zero Downtime",
      summary:
        "Whether on-premise or in the cloud, we design, install, and maintain fast, tidy, and resilient IT infrastructure.",
      items: [
        {
          title: "Cloud & Hybrid Server Setup",
          detail: "AWS, VPS, or hybrid cloud deployments with automated scaling, SSL, and uptime monitoring.",
        },
        {
          title: "Local & NAS Storage Servers",
          detail: "RAID-protected office file servers with gigabit LAN speed and zero monthly cloud storage fees.",
        },
        {
          title: "Structured Office Networking",
          detail: "Cat6/fiber cabling, labeled patch panels, managed PoE switches, and clean server racks.",
        },
        {
          title: "Seamless Enterprise Wi-Fi",
          detail: "High-density access points with guest VLAN isolation and zero dead zones across floors.",
        },
      ],
    },
    benefits: {
      headline: "Speed & Stability Your Team Can Feel",
      items: [
        {
          title: "Blazing Local Transfer Speeds",
          metric: "1–10 Gbps LAN",
          detail: "Large design files, CAD drawings, and company backups open instantaneously.",
        },
        {
          title: "Zero Dead Zones",
          metric: "100% Coverage",
          detail: "Seamless roaming Wi-Fi and wired reliability across every desk and meeting room.",
        },
        {
          title: "Proactive AMC Support",
          metric: "< 2 Hr Response",
          detail: "Remote and on-site engineering support before minor glitches become downtime.",
        },
      ],
    },
    proof: {
      headline: "Infrastructure Track Record",
      stats: [
        { label: "Network Uptime", value: "99.95%" },
        { label: "LAN Throughput", value: "Gigabit+" },
        { label: "Support SLA", value: "24/7 AMC" },
      ],
      caseStudy: {
        client: "Apex Design Studio",
        result: "Deployed 32-desk structured Cat6 network, enterprise Wi-Fi, and 16TB RAID NAS server.",
        quote:
          "Cleanest network rack and fastest local file server we have ever worked on.",
      },
    },
    cta: {
      headline: "Need a Faster, More Reliable IT Backbone?",
      subtext: "Schedule a site survey or discuss your server, cloud, and networking needs.",
      whatsappText:
        "Hi Techgajana IT Support, I want to Strengthen My IT (Cloud, Server, Networking).",
    },
    theme: "dark",
  },
  {
    slug: "protect-my-business",
    order: "05",
    title: "Protect My Business",
    categoryTags: "Cyber Security • Backups",
    badge: "Security & Continuity",
    tagline: "Safeguard company data, endpoints, and premises with cyber security and automated backups.",
    guideExplanation:
      "We safeguard your business against cyber threats and hardware failure with enterprise firewalls, endpoint security, and automated 3-2-1 immutable backups.",
    description:
      "Defend your business against ransomware, hardware failure, and unauthorized access with layered security and recovery.",
    highlights: [
      "Next-gen firewalls, VPNs & endpoint protection",
      "Automated 3-2-1 local & encrypted cloud backups",
      "Ransomware defense & rapid disaster recovery",
    ],
    solution: {
      headline: "Defense-in-Depth for Your Data & Devices",
      summary:
        "We protect every laptop, server, and network gateway while ensuring your critical business data is always recoverable.",
      items: [
        {
          title: "Firewall & Network Security",
          detail: "Hardware firewall rules, intrusion prevention, secure remote VPNs, and VLAN segmentation.",
        },
        {
          title: "Endpoint & Malware Defense",
          detail: "Centralized antivirus, OS patch management, and device encryption across all staff systems.",
        },
        {
          title: "Immutable 3-2-1 Backups",
          detail: "Automated daily snapshots on local NAS plus encrypted off-site backups that ransomware cannot alter.",
        },
        {
          title: "Disaster Recovery & Audits",
          detail: "Regular restore drills, vulnerability checks, and fast recovery if a drive or system fails.",
        },
      ],
    },
    benefits: {
      headline: "Peace of Mind for Business Owners",
      items: [
        {
          title: "Ransomware Resilience",
          metric: "Immutable Copies",
          detail: "Clean point-in-time snapshots let you roll back safely without paying ransoms.",
        },
        {
          title: "Zero Data Loss Risk",
          metric: "Automated Daily",
          detail: "Backups run silently every night with automated health verification alerts.",
        },
        {
          title: "Protected Remote Access",
          metric: "Encrypted VPN",
          detail: "Staff working remotely connect safely without exposing internal servers.",
        },
      ],
    },
    proof: {
      headline: "Security & Recovery Readiness",
      stats: [
        { label: "Backup Success", value: "100%" },
        { label: "Restore Speed", value: "< 30 min" },
        { label: "Monitoring", value: "24 / 7" },
      ],
      caseStudy: {
        client: "Vetri Logistics & Trading",
        result: "Implemented firewall protection + automated 3-2-1 backup across accounting and ERP data.",
        quote:
          "Knowing our billing and customer records are backed up automatically every day gives us total peace of mind.",
      },
    },
    cta: {
      headline: "Don't Wait for Data Loss to Secure Your Systems",
      subtext: "Get a quick security & backup health check for your office.",
      whatsappText:
        "Hi Techgajana IT Support, I want to Protect My Business (Cyber Security, Backups).",
    },
    theme: "light",
  },
  {
    slug: "grow-my-business",
    order: "06",
    title: "Grow My Business",
    categoryTags: "Digital Marketing • Analytics",
    badge: "Growth & Insights",
    tagline: "Attract qualified leads and scale revenue with data-driven digital marketing and analytics.",
    guideExplanation:
      "We turn your digital channels into a measurable growth engine through technical SEO, targeted ad campaigns, and live GA4 analytics tracking every lead.",
    description:
      "Turn your digital channels into a predictable growth engine with search visibility, targeted ads, and clear ROI tracking.",
    highlights: [
      "Local & technical SEO for Google rankings",
      "Meta & Google Ads lead generation campaigns",
      "Conversion tracking & live ROI analytics",
    ],
    solution: {
      headline: "Measurable Growth Powered by Marketing & Data",
      summary:
        "We combine search optimization, targeted ad campaigns, and analytics tracking so you always know what brings customers.",
      items: [
        {
          title: "Search Engine Optimization (SEO)",
          detail: "Rank higher on Google Search & Google Maps for high-intent local and industry keywords.",
        },
        {
          title: "Performance Ad Campaigns",
          detail: "Targeted Google Search, YouTube, and Meta campaigns optimized for calls and WhatsApp leads.",
        },
        {
          title: "Conversion & Funnel Analytics",
          detail: "GA4, pixel tracking, and call/WhatsApp attribution so every campaign's ROI is crystal clear.",
        },
        {
          title: "Monthly Growth Dashboards",
          detail: "Clean executive reports showing traffic, cost per lead, and revenue impact.",
        },
      ],
    },
    benefits: {
      headline: "Marketing Backed by Real Numbers",
      items: [
        {
          title: "Higher Qualified Leads",
          metric: "Intent-Driven",
          detail: "Reach buyers actively searching for your products and services.",
        },
        {
          title: "Transparent Ad Spend",
          metric: "100% Tracked",
          detail: "Know exact cost-per-lead and conversion rates across every channel.",
        },
        {
          title: "Compounding Organic Reach",
          metric: "Long-Term SEO",
          detail: "Build sustainable Google rankings that lower your paid acquisition cost over time.",
        },
      ],
    },
    proof: {
      headline: "Client Growth Outcomes",
      stats: [
        { label: "Organic Traffic", value: "+140%" },
        { label: "Cost Per Lead", value: "-35%" },
        { label: "Tracking", value: "Live GA4" },
      ],
      caseStudy: {
        client: "Kovai Spice Kitchen",
        result: "Boosted Google Maps & local search visibility, driving consistent daily table & catering inquiries.",
        quote:
          "Our local search presence and tracked campaigns brought steady new customers every week.",
      },
    },
    cta: {
      headline: "Ready to Scale Your Leads and Revenue?",
      subtext: "Let's review your current digital presence and build a clear growth roadmap.",
      whatsappText:
        "Hi Techgajana IT Support, I want to Grow My Business (Digital Marketing, Analytics).",
    },
    theme: "dark",
  },
];

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  service: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Aravind Krishnan",
    role: "Managing Director",
    company: "Kovai Spice Kitchen",
    service: "Automate & Grow My Business",
    quote:
      "Techgajana automated our daily reporting and boosted our local digital visibility. Inquiries and operations run smoothly every day.",
    rating: 5,
  },
  {
    name: "Priya Dharshini",
    role: "Operations Head",
    company: "Vetri Logistics & Trading",
    service: "Manage & Protect My Business",
    quote:
      "Moving from scattered spreadsheets to their ERP + Billing suite with automated 3-2-1 backups saved us hours every week.",
    rating: 5,
  },
  {
    name: "Karthik Subramanian",
    role: "Founder",
    company: "Apex Design Studio",
    service: "Build Digital Presence & Strengthen IT",
    quote:
      "From our Next.js website to our 32-desk office network and local NAS server, Techgajana delivered everything cleanly and fast.",
    rating: 5,
  },
];
