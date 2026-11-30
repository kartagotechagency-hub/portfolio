import type { Locale } from "./i18n";

export interface Dictionary {
  meta: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  nav: {
    home: string;
    services: string;
    work: string;
    about: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    startProject: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headlineLine1: string;
      headlineLine2: string;
      supporting: string;
      primaryCta: string;
      secondaryCta: string;
      exploreCta: string;
      location: string;
      scrollLabel: string;
    };
    story: {
      sectionLabel: string;
      chapters: Array<{
        index: string;
        tag: string;
        title: string;
        headline: string;
        body: string;
        highlights: string[];
      }>;
    };
    vision: {
      label: string;
      headline: string;
      body: string;
      stages: string[];
    };
    selectedWork: {
      label: string;
      title: string;
      viewAll: string;
      exploreCase: string;
    };
    services: {
      label: string;
      title: string;
      subtitle: string;
      exploreServices: string;
      items: Array<{
        index: string;
        title: string;
        description: string;
        href: string;
      }>;
    };
    approach: {
      label: string;
      title: string;
      subtitle: string;
      steps: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    about: {
      label: string;
      title: string;
      paragraph1: string;
      paragraph2: string;
      cta: string;
      pillars: Array<{
        title: string;
        description: string;
      }>;
    };
    contactCta: {
      label: string;
      headline: string;
      button: string;
    };
  };
  servicesPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    problemLabel: string;
    solutionLabel: string;
    businessValueLabel: string;
    deliverablesLabel: string;
    demoLabel: string;
    transformationBridge: {
      eyebrow: string;
      title: string;
      subtitle: string;
      beforeLabel: string;
      beforeTitle: string;
      beforeItems: string[];
      afterLabel: string;
      afterTitle: string;
      afterItems: string[];
      convergenceLabel: string;
    };
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
    sections: Array<{
      id: string;
      index: string;
      title: string;
      summary: string;
      problem: string;
      businessValue: string;
      deliverables: Array<{
        name: string;
        detail: string;
      }>;
      ctaLabel: string;
    }>;
  };
  workPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      software: string;
      ai: string;
      automation: string;
      web: string;
    };
    emptyFilter: string;
    viewCaseStudy: string;
    featuresLabel: string;
    statusLabel: string;
    mockupLabel: string;
    backToWork: string;
    introLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    walkthroughLabel: string;
    walkthroughInteractiveHint: string;
    architectureLabel: string;
    capabilitiesLabel: string;
    stackLabel: string;
    relatedProjectsLabel: string;
    nextProjectLabel: string;
    inquireSimilar: string;
  };
  aboutPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    philosophyPillars: Array<{
      index: string;
      keyword: string;
      detail: string;
    }>;
    whoWeAre: {
      label: string;
      title: string;
      body: string[];
    };
    mindset: {
      label: string;
      title: string;
      body: string;
      principles: Array<{
        index: string;
        title: string;
        description: string;
      }>;
    };
    howWeWork: {
      label: string;
      title: string;
      body: string;
    };
    international: {
      label: string;
      title: string;
      body: string;
      regions: Array<{
        name: string;
        role: string;
        detail: string;
      }>;
    };
  };
  contactPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    projectIntroLabel: string;
    projectIntroText: string;
    projectTypes: { icon: string; label: string; description: string }[];
    directContactLabel: string;
    emailLabel: string;
    emailValue: string;
    presenceLabel: string;
    presenceValue: string;
    responseLabel: string;
    responseValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      serviceOptions: string[];
      budgetLabel: string;
      budgetOptional: string;
      budgetPlaceholder: string;
      budgetOptions: string[];
      descriptionLabel: string;
      descriptionPlaceholder: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successMessage: string;
      devNote: string;
      resetButton: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        serviceRequired: string;
        descriptionRequired: string;
        genericError: string;
      };
    };
  };
  chapters: {
    servicesHeroChapter: string;
    workHeroChapter: string;
    aboutHeroChapter: string;
    contactHeroChapter: string;
    toServices: {
      label: string;
      cta: string;
    };
    toWork: {
      label: string;
      title: string;
      description: string;
      cta: string;
    };
    toAbout: {
      label: string;
      title: string;
      description: string;
      cta: string;
    };
    toContact: {
      label: string;
      title: string;
      description: string;
      cta: string;
    };
  };
  footer: {
    statement: string;
    navigationTitle: string;
    servicesTitle: string;
    contactTitle: string;
    location: string;
    rights: string;
  };
}

const en: Dictionary = {
  meta: {
    siteName: "KartagoTech Agency",
    defaultTitle: "KartagoTech Agency — Digital Solutions for Ambitious Businesses",
    defaultDescription:
      "We turn ideas into digital solutions that move businesses forward. Web development, custom software, AI & automation, and digital transformation across France and worldwide.",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Work",
    about: "About",
    contact: "Contact",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    startProject: "Start a project",
  },
  home: {
    hero: {
      eyebrow: "KARTAGOTECH AGENCY",
      headlineLine1: "Your business can do",
      headlineLine2: "more with technology.",
      supporting:
        "From manual bottlenecks to connected digital operations—see how intelligent software, AI, and automation transform the way modern organizations work.",
      primaryCta: "Start a project",
      secondaryCta: "Explore our work",
      exploreCta: "Experience the story",
      location: "France · Worldwide",
      scrollLabel: "Scroll to transform",
    },
    story: {
      sectionLabel: "01 — Business Transformation Story",
      chapters: [
        {
          index: "01",
          tag: "THE CHALLENGE",
          title: "Manual work shouldn't run your business.",
          headline: "Operational difficulties, repetitive tasks, and disconnected tools.",
          body: "Too many business owners spend their days buried in paperwork, manual data entry, and fragmented processes—leaving less time for customers and strategic decisions.",
          highlights: [
            "Manual operations & paperwork",
            "Repetitive administrative tasks",
            "Disconnected systems",
          ],
        },
        {
          index: "02",
          tag: "THE OPPORTUNITY",
          title: "Technology and AI should not intimidate businesses.",
          headline: "They should help them work smarter, serve customers better, and unlock new opportunities.",
          body: "When intelligent software and practical AI are designed around your real workflow, complexity turns into clarity—revealing simpler ways to connect operations and respond faster.",
          highlights: [
            "Accessible, practical AI",
            "Connected operational workflows",
            "Built around real needs",
          ],
        },
        {
          index: "03",
          tag: "THE TRANSFORMATION",
          title: "Technology becomes part of everyday operations.",
          headline: "Intelligent automation, custom software, and connected digital tools in action.",
          body: "Teams work smoothly with intuitive digital tools, automated workflows handle repetitive tasks in the background, and daily operations run with calm precision.",
          highlights: [
            "Intuitive daily tools",
            "Intelligent automation & RPA",
            "Synchronized team execution",
          ],
        },
        {
          index: "04",
          tag: "THE GROWTH",
          title: "An organized business ready for new opportunities.",
          headline: "Better organization, stronger customer relationships, and room to grow.",
          body: "With clearer operations and faster, more attentive service, your team delivers better customer experiences while creating real capacity for sustainable growth.",
          highlights: [
            "Organized, efficient operations",
            "Better customer experiences",
            "Capacity for new opportunities",
          ],
        },
        {
          index: "05",
          tag: "THE FUTURE",
          title: "Confidently looking ahead with the right partner.",
          headline: "KartagoTech helps businesses turn ambition into lasting digital capability.",
          body: "We partner with ambitious organizations across France and worldwide to design and build the websites, custom software, AI solutions, and automation systems that move them forward.",
          highlights: [
            "Websites & Platforms",
            "Custom Software",
            "AI & RPA Automation",
          ],
        },
      ],
    },
    vision: {
      label: "01 — The Vision",
      headline: "Every great solution starts with an idea.",
      body: "From raw intuition to structured digital architecture, we shape abstract ambitions into resilient software, intelligent automation, and refined user experiences.",
      stages: ["Concept", "Architecture", "Execution"],
    },
    selectedWork: {
      label: "01 — Selected Work",
      title: "Engineered products built for operational clarity.",
      viewAll: "View all work",
      exploreCase: "View case study",
    },
    services: {
      label: "02 — What We Do",
      title: "Focused capabilities for modern organizations.",
      subtitle:
        "From high-craft web platforms to tailored business software and intelligent automation.",
      exploreServices: "Explore all services",
      items: [
        {
          index: "01",
          title: "Web Development",
          description:
            "Fast, accessible corporate websites, conversion-focused landing pages, e-commerce platforms, and responsive web applications.",
          href: "/services#web-development",
        },
        {
          index: "02",
          title: "Custom Software Development",
          description:
            "Tailored management systems, multi-tenant SaaS platforms, operational dashboards, and resilient API integrations.",
          href: "/services#custom-software",
        },
        {
          index: "03",
          title: "AI & Automation",
          description:
            "Knowledge-grounded AI assistants, automated business workflows, and intelligent system integrations that reduce manual overhead.",
          href: "/services#ai-automation",
        },
        {
          index: "04",
          title: "Digital Transformation",
          description:
            "End-to-end process optimization, legacy tool unification, and structured workflow modernization built around your operations.",
          href: "/services#digital-transformation",
        },
        {
          index: "05",
          title: "RPA & Business Process Automation",
          description:
            "Robotic process automation for browser workflows, repetitive tasks, data entry, document processing, and automated operational reporting.",
          href: "/services#rpa-automation",
        },
      ],
    },
    approach: {
      label: "03 — Our Approach",
      title: "A disciplined engineering process from first brief to production.",
      subtitle:
        "Every engagement follows five transparent stages designed to eliminate ambiguity and deliver durable software.",
      steps: [
        {
          number: "01",
          title: "Discover",
          description:
            "We map your business objectives, operational constraints, user needs, and existing technical landscape.",
        },
        {
          number: "02",
          title: "Strategize",
          description:
            "We define architecture, system boundaries, and a pragmatic delivery roadmap before writing code.",
        },
        {
          number: "03",
          title: "Design",
          description:
            "Editorial interfaces, clear information hierarchy, and intentional user flows crafted for clarity.",
        },
        {
          number: "04",
          title: "Build",
          description:
            "Iterative, type-safe engineering with automated checks, performance tuning, and continuous visibility.",
        },
        {
          number: "05",
          title: "Launch",
          description:
            "Controlled production deployment with SEO readiness, security hardening, and ongoing support.",
        },
      ],
    },
    about: {
      label: "04 — About KartagoTech",
      title: "Engineering-led. Built for useful outcomes.",
      paragraph1:
        "KartagoTech is an international digital agency connecting technical rigor with clean, purposeful design. Rather than shipping generic templates, we architect digital products that solve real operational bottlenecks.",
      paragraph2:
        "Operating across France and international markets, we partner with founders, operators, and growing enterprises who value clarity, maintainability, and direct engineering collaboration.",
      cta: "More about us",
      pillars: [
        {
          title: "Clarity over complexity",
          description:
            "Every interface and architecture decision serves a concrete user or business requirement.",
        },
        {
          title: "Built to last",
          description:
            "Modern, well-documented codebases that your team can scale without technical debt.",
        },
        {
          title: "Cross-border execution",
          description:
            "Bilingual EN/FR collaboration built for European and international digital ecosystems.",
        },
      ],
    },
    contactCta: {
      label: "05 — Next Step",
      headline: "Have a business challenge?",
      button: "Start a project",
    },
  },
  servicesPage: {
    metaTitle: "Services — KartagoTech Agency",
    metaDescription:
      "Web & mobile development, custom software, AI solutions, business process automation, and digital transformation.",
    eyebrow: "From Business Challenge to Digital Solution",
    title: "We turn complex challenges into intelligent solutions.",
    subtitle:
      "From custom software to AI-powered automation, we engineer technology that helps businesses operate smarter and move forward.",
    problemLabel: "The Business Challenge",
    solutionLabel: "How KartagoTech Solves It",
    businessValueLabel: "Business Value",
    deliverablesLabel: "Capabilities & Deliverables",
    demoLabel: "Interactive Technology Preview",
    transformationBridge: {
      eyebrow: "From Manual to Intelligent",
      title: "Turning disconnected operations into one cohesive system.",
      subtitle:
        "Most businesses don't lack tools — they lack connection between them. As we engineer your solution, manual friction converges into one orchestrated workflow.",
      beforeLabel: "Before // Fragmented Operations",
      beforeTitle: "Repetitive manual work",
      beforeItems: [
        "Scattered spreadsheets & duplicate data entry",
        "Manual copy-paste between ERP, CRM & email",
        "Delayed reporting with no single source of truth",
        "Human bottlenecks on routine approvals",
      ],
      afterLabel: "After // Connected Architecture",
      afterTitle: "One intelligent digital workflow",
      afterItems: [
        "Unified data model synced in real time",
        "API-driven workflows & automated triggers",
        "AI-assisted triage, search & document routing",
        "Clear operational visibility from one dashboard",
      ],
      convergenceLabel: "SYSTEM CONVERGENCE",
    },
    ctaTitle: "Need a tailored technical scope?",
    ctaDescription:
      "Share your operational goals and we will outline a clear architecture and delivery plan.",
    ctaButton: "Discuss your project",
    sections: [
      {
        id: "web-development",
        index: "01",
        title: "Web & Mobile Development",
        summary:
          "High-performance digital presence and responsive applications engineered for speed, accessibility, and conversion.",
        problem:
          "Slow, fragmented, or outdated web and mobile touchpoints erode brand trust and create friction before a prospect ever speaks to your team.",
        businessValue:
          "We build fast-loading, editorial-grade web platforms and responsive mobile applications that establish immediate credibility, support multilingual audiences, and remain effortless for your team to maintain.",
        deliverables: [
          {
            name: "Corporate websites",
            detail:
              "Editorial-grade brand platforms with structured content, multilingual support, and technical SEO foundations.",
          },
          {
            name: "Landing pages",
            detail:
              "Focused, high-clarity campaign and product pages engineered for fast load times and clear conversion paths.",
          },
          {
            name: "E-commerce platforms",
            detail:
              "Streamlined storefronts with reliable checkout flows, inventory sync, and responsive mobile purchasing.",
          },
          {
            name: "Responsive web & mobile apps",
            detail:
              "Interactive client portals and cross-device applications designed for desktop, tablet, and mobile workflows.",
          },
        ],
        ctaLabel: "Plan a web or mobile build",
      },
      {
        id: "custom-software",
        index: "02",
        title: "Custom Software Development",
        summary:
          "Purpose-built platforms tailored to the exact workflows that off-the-shelf tools fail to cover.",
        problem:
          "Generic SaaS tools force teams into manual workarounds, disconnected spreadsheets, and rigid processes that slow down daily operations.",
        businessValue:
          "Custom systems centralize your business logic, connect departments in real time, reduce operational errors, and create a durable software asset owned by your company.",
        deliverables: [
          {
            name: "Business management systems",
            detail:
              "Dedicated internal platforms for operations, scheduling, inventory, billing, and multi-site coordination.",
          },
          {
            name: "SaaS platforms",
            detail:
              "Multi-tenant software products with role-based permissions, subscription readiness, and scalable data models.",
          },
          {
            name: "Custom dashboards",
            detail:
              "Real-time operational views that surface the exact metrics decision-makers need without noise.",
          },
          {
            name: "API development & integrations",
            detail:
              "Clean, documented interfaces connecting ERPs, payment providers, CRMs, and third-party services.",
          },
        ],
        ctaLabel: "Scope a custom platform",
      },
      {
        id: "ai-automation",
        index: "03",
        title: "AI Solutions & Integrations",
        summary:
          "Practical artificial intelligence grounded in your verified business data, with strict reliability guardrails.",
        problem:
          "Teams spend hours searching internal documents or answering repetitive inquiries, while generic AI tools lack context, citations, and data privacy.",
        businessValue:
          "We implement focused AI assistants, RAG document search, and intelligent classification pipelines embedded directly into your workflows—with verifiable sources and controlled data access.",
        deliverables: [
          {
            name: "AI assistants & chatbots",
            detail:
              "Conversational interfaces anchored to your verified documentation to answer inquiries accurately.",
          },
          {
            name: "RAG knowledge retrieval",
            detail:
              "Private document indexing and semantic search returning exact source citations for teams and clients.",
          },
          {
            name: "Voice & conversational AI",
            detail:
              "Low-latency real-time voice and chat interfaces connected to telephony and operational backends.",
          },
          {
            name: "Intelligent integrations",
            detail:
              "Structured LLM and classification pipelines embedded directly into existing software systems.",
          },
        ],
        ctaLabel: "Explore an AI integration",
      },
      {
        id: "rpa-automation",
        index: "04",
        title: "Business Process Automation",
        summary:
          "Deterministic automation for repetitive operational tasks across browsers, documents, and back-office systems.",
        problem:
          "Operational teams lose hours every week copying data between web portals, spreadsheets, PDFs, and legacy back-office tools that lack APIs.",
        businessValue:
          "We design reliable automation pipelines that handle browser interactions, document extraction, validated data entry, and scheduled reporting—freeing your team for higher-value work.",
        deliverables: [
          {
            name: "Browser & task automation",
            detail:
              "Automated multi-step web portal interactions, form submissions, and scheduled operational routines.",
          },
          {
            name: "Data entry & synchronization",
            detail:
              "Validated, error-checked data transfers between spreadsheets, CRMs, ERPs, and legacy tools.",
          },
          {
            name: "Document processing",
            detail:
              "Automated extraction, structuring, and routing of data from PDFs, invoices, and operational files.",
          },
          {
            name: "Reporting & workflow triggers",
            detail:
              "Event-driven triggers and scheduled report generation across departments and dashboards.",
          },
        ],
        ctaLabel: "Automate your workflows",
      },
      {
        id: "digital-transformation",
        index: "05",
        title: "Digital Transformation",
        summary:
          "Pragmatic modernization turning disconnected legacy tools into one connected digital ecosystem.",
        problem:
          "Growing businesses outgrow patchwork tools—creating data silos, duplicated manual work, and zero shared visibility across teams.",
        businessValue:
          "Modernization does not require disrupting daily business. We audit existing workflows, replace fragile manual steps with unified digital tools, and connect your ecosystem step by step.",
        deliverables: [
          {
            name: "Process optimization",
            detail:
              "Mapping operational bottlenecks and redesigning digital handoffs for speed and accountability.",
          },
          {
            name: "Digital tools integration",
            detail:
              "Consolidating disparate tools into a coherent ecosystem with a single source of truth.",
          },
          {
            name: "Workflow modernization",
            detail:
              "Replacing paper-based, spreadsheet-heavy, or legacy routines with structured web and mobile tools.",
          },
          {
            name: "Connected business modules",
            detail:
              "Targeted software modules built to bridge gaps between existing enterprise systems.",
          },
        ],
        ctaLabel: "Modernize your ecosystem",
      },
    ],
  },
  workPage: {
    metaTitle: "Projects & Case Studies — KartagoTech Agency",
    metaDescription:
      "Explore the platforms, applications and intelligent systems engineered by KartagoTech Agency.",
    eyebrow: "Selected Work",
    title: "Engineered to solve real-world challenges.",
    subtitle:
      "Explore the platforms, applications and intelligent systems we've designed and developed.",
    filters: {
      all: "All Projects",
      software: "Software & Platforms",
      ai: "Artificial Intelligence",
      automation: "Automation",
      web: "Web & Digital Experiences",
    },
    emptyFilter: "No projects match this filter.",
    viewCaseStudy: "Explore project",
    featuresLabel: "Main Features",
    statusLabel: "Project Focus",
    mockupLabel: "System Interface",
    backToWork: "Back to all projects",
    introLabel: "01 — Project Introduction",
    challengeLabel: "02 — Business Challenge",
    solutionLabel: "03 — Our Approach & Solution",
    walkthroughLabel: "04 — Product Interface & Visual Walkthrough",
    walkthroughInteractiveHint: "INTERACTIVE // EXPLORE THE INTERFACE",
    architectureLabel: "System Architecture",
    capabilitiesLabel: "05 — Main Features",
    stackLabel: "06 — Technology Stack",
    relatedProjectsLabel: "07 — Related Projects",
    nextProjectLabel: "Next Project",
    inquireSimilar: "Discuss a similar project",
  },
  aboutPage: {
    metaTitle: "About — KartagoTech Agency",
    metaDescription:
      "Learn about KartagoTech Agency's engineering-driven mindset, philosophy, and international presence across France and worldwide.",
    eyebrow: "About KartagoTech",
    title: "An engineering-led digital studio built on clarity and execution.",
    subtitle:
      "We partner with ambitious businesses to design, architect, and ship digital products that solve concrete operational problems.",
    philosophyPillars: [
      {
        index: "01",
        keyword: "UNDERSTAND.",
        detail:
          "Map real operational workflows, constraints, and business goals before writing a single line of code.",
      },
      {
        index: "02",
        keyword: "DESIGN.",
        detail:
          "Structure clean, editorial interfaces and resilient system architectures built for clarity.",
      },
      {
        index: "03",
        keyword: "ENGINEER.",
        detail:
          "Build maintainable software, AI integrations, and deterministic automation with strict engineering discipline.",
      },
      {
        index: "04",
        keyword: "EVOLVE.",
        detail:
          "Iterate, measure, and expand connected systems as your operations and ambitions grow.",
      },
    ],
    whoWeAre: {
      label: "01 — Who We Are",
      title: "Technical rigor meets editorial restraint.",
      body: [
        "KartagoTech Agency is a digital product and software engineering studio focused on building useful, maintainable systems. We work at the intersection of modern web architecture, custom business software, and practical AI integration.",
        "We believe great digital products feel effortless to use because the underlying engineering is disciplined. Instead of overcomplicating interfaces with decorative noise, we prioritize structure, speed, and long-term reliability.",
      ],
    },
    mindset: {
      label: "02 — Engineering Mindset & Philosophy",
      title: "Principles that guide every line of code.",
      body: "Software should reduce friction for your team and your customers—never add to it.",
      principles: [
        {
          index: "01",
          title: "Problem-First Architecture",
          description:
            "We start by understanding the operational reality behind a request before choosing frameworks or patterns.",
        },
        {
          index: "02",
          title: "Swiss-Grade Visual Discipline",
          description:
            "Clean typography, balanced whitespace, and intentional hierarchy ensure interfaces communicate clearly.",
        },
        {
          index: "03",
          title: "Maintainable Craft",
          description:
            "Strong typing, modular components, and clear documentation keep your platform adaptable over time.",
        },
        {
          index: "04",
          title: "Honest Collaboration",
          description:
            "Direct communication, realistic scoping, and transparent progress—without inflated claims or unnecessary jargon.",
        },
      ],
    },
    howWeWork: {
      label: "03 — How We Work",
      title: "Structured, transparent, and collaborative.",
      body: "From initial discovery workshops to production deployment and post-launch support, we work as an integrated technical partner. Every milestone is defined clearly, reviewed collaboratively, and tested thoroughly across devices.",
    },
    international: {
      label: "04 — International Positioning",
      title: "France · Worldwide",
      body: "Operating seamlessly in English and French, KartagoTech combines European business standards with agile software engineering—serving clients locally in France and remotely across international time zones.",
      regions: [
        {
          name: "France",
          role: "European Market & Strategy",
          detail:
            "Aligned with French and European standards for data privacy, accessibility, and enterprise quality.",
        },
        {
          name: "Worldwide",
          role: "Remote-First Delivery",
          detail:
            "Structured asynchronous and live collaboration for ambitious teams across Europe, MENA, and North America.",
        },
      ],
    },
  },
  contactPage: {
    metaTitle: "Contact — KartagoTech Agency",
    metaDescription:
      "Start a conversation with KartagoTech Agency about your web, custom software, AI, or digital transformation project.",
    eyebrow: "Start a Project",
    title: "Tell us what you're building.",
    subtitle:
      "Share your challenge and we'll outline a clear approach. Every inquiry gets a direct, thoughtful response.",
    projectIntroLabel: "What are you working on?",
    projectIntroText:
      "Select the type of project that best describes your challenge — it helps us respond with the right expertise from day one.",
    projectTypes: [
      { icon: "🌐", label: "Web & Mobile App", description: "Consumer-facing product, internal tool or mobile experience" },
      { icon: "⚙️", label: "Custom Software", description: "Business platform, ERP integration or bespoke operations system" },
      { icon: "🤖", label: "AI & Automation", description: "Intelligent assistant, data pipeline or process automation" },
      { icon: "🔄", label: "Digital Transformation", description: "Modernising legacy systems or connecting disconnected tools" },
      { icon: "💡", label: "Advisory / Multiple", description: "Strategic guidance across domains or a multi-track engagement" },
    ],
    directContactLabel: "Direct Contact",
    emailLabel: "Email",
    emailValue: "kartagotechagency@gmail.com",
    presenceLabel: "Presence",
    presenceValue: "France · Worldwide",
    responseLabel: "Languages",
    responseValue: "English & Français",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Business email",
      emailPlaceholder: "name@company.com",
      companyLabel: "Company",
      companyPlaceholder: "Company or organization name",
      serviceLabel: "Service required",
      servicePlaceholder: "Select a service",
      serviceOptions: [
        "Web Development",
        "Custom Software Development",
        "AI & Automation",
        "RPA & Business Process Automation",
        "Digital Transformation",
        "Multiple / Advisory",
      ],
      budgetLabel: "Estimated budget",
      budgetOptional: "(optional)",
      budgetPlaceholder: "Select a range",
      budgetOptions: [
        "Under €5,000",
        "€5,000 – €15,000",
        "€15,000 – €35,000",
        "€35,000+",
        "To be defined together",
      ],
      descriptionLabel: "Project description",
      descriptionPlaceholder:
        "Briefly describe your objectives, key features, or operational challenges...",
      submitButton: "Send inquiry",
      submittingButton: "Sending...",
      successTitle: "Inquiry received",
      successMessage:
        "Thank you for reaching out. Your project brief has been recorded and our team will get back to you shortly.",
      devNote:
        "Development mode notice: No external email provider is configured, so this submission was logged cleanly on the server.",
      resetButton: "Send another message",
      errors: {
        nameRequired: "Please enter your name.",
        emailInvalid: "Please enter a valid business email address.",
        serviceRequired: "Please select the service you are looking for.",
        descriptionRequired: "Please provide a brief description of your project.",
        genericError: "Unable to send your inquiry right now. Please try again or email us directly.",
      },
    },
  },
  chapters: {
    servicesHeroChapter: "Chapter 02 / 05 — From Story to Solutions",
    workHeroChapter: "Chapter 03 / 05 — Real-World Proof",
    aboutHeroChapter: "Chapter 04 / 05 — The Engineering Mindset",
    contactHeroChapter: "Chapter 05 / 05 — The Next Chapter",
    toServices: {
      label: "Chapter 02 — Solutions",
      cta: "Step inside our solutions",
    },
    toWork: {
      label: "Chapter 03 / 05 — Real-World Proof",
      title: "See these capabilities running in real products.",
      description:
        "Move from architecture to deployed software — explore the platforms, AI assistants, and automation pipelines we have built.",
      cta: "Explore real projects",
    },
    toAbout: {
      label: "Chapter 04 / 05 — Behind the Systems",
      title: "Step back from the screen and meet the engineering mindset.",
      description:
        "Discover how KartagoTech approaches complex business problems — from first discovery to long-term evolution.",
      cta: "Meet the agency",
    },
    toContact: {
      label: "Chapter 05 / 05 — Your Turn",
      title: "Bring your business challenge to the table.",
      description:
        "Start a direct, focused conversation about what you want to build, automate, or modernize next.",
      cta: "Start a project",
    },
  },
  footer: {
    statement: "Digital solutions for ambitious businesses.",
    navigationTitle: "Navigation",
    servicesTitle: "Services",
    contactTitle: "Connect",
    location: "France · Worldwide",
    rights: "KartagoTech Agency. All rights reserved.",
  },
};

const fr: Dictionary = {
  meta: {
    siteName: "KartagoTech Agency",
    defaultTitle: "KartagoTech Agency — Solutions digitales pour entreprises ambitieuses",
    defaultDescription:
      "Nous transformons vos idées en solutions digitales qui font avancer votre entreprise. Développement web, logiciels sur mesure, IA & automatisation et transformation digitale.",
  },
  nav: {
    home: "Accueil",
    services: "Services",
    work: "Projets",
    about: "À propos",
    contact: "Contact",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    startProject: "Démarrer un projet",
  },
  home: {
    hero: {
      eyebrow: "KARTAGOTECH AGENCY",
      headlineLine1: "Votre entreprise peut accomplir",
      headlineLine2: "davantage grâce à la technologie.",
      supporting:
        "Des tâches manuelles aux opérations digitales connectées : découvrez comment les logiciels intelligents, l'IA et l'automatisation transforment le quotidien des organisations modernes.",
      primaryCta: "Démarrer un projet",
      secondaryCta: "Découvrir nos projets",
      exploreCta: "Découvrir l'histoire",
      location: "France · International",
      scrollLabel: "Défiler pour transformer",
    },
    story: {
      sectionLabel: "01 — Histoire de Transformation",
      chapters: [
        {
          index: "01",
          tag: "LE DÉFI",
          title: "Le travail manuel ne devrait pas diriger votre entreprise.",
          headline: "Difficultés opérationnelles, tâches manuelles et outils dispersés.",
          body: "Trop de dirigeants passent leurs journées dans la paperasse, les saisies manuelles et des processus fragmentés—laissant moins de temps aux clients et aux décisions clés.",
          highlights: [
            "Opérations manuelles",
            "Tâches administratives répétitives",
            "Systèmes déconnectés",
          ],
        },
        {
          index: "02",
          tag: "L'OPPORTUNITÉ",
          title: "La technologie et l'IA ne doivent pas intimider les entreprises.",
          headline: "Elles doivent les aider à travailler plus efficacement, mieux servir leurs clients et ouvrir de nouvelles opportunités.",
          body: "Lorsque des logiciels intelligents et une IA concrète sont pensés autour de votre activité réelle, la complexité laisse place à la clarté.",
          highlights: [
            "IA accessible et concrète",
            "Flux opérationnels connectés",
            "Conçu autour du réel",
          ],
        },
        {
          index: "03",
          tag: "LA TRANSFORMATION",
          title: "La technologie s'intègre au quotidien de votre entreprise.",
          headline: "Automatisation intelligente, logiciels sur mesure et outils connectés en action.",
          body: "Vos équipes s'appuient sur des outils digitaux intuitifs, les automatisations gèrent les tâches répétitives en arrière-plan et l'exécution gagne en sérénité.",
          highlights: [
            "Outils quotidiens intuitifs",
            "Automatisation & RPA",
            "Travail d'équipe synchronisé",
          ],
        },
        {
          index: "04",
          tag: "LA CROISSANCE",
          title: "Une entreprise organisée, prête pour de nouvelles opportunités.",
          headline: "Meilleure organisation, relations clients renforcées et potentiel d'évolution.",
          body: "Avec des opérations plus fluides et un service plus attentif, vos équipes offrent une meilleure expérience client tout en libérant de la capacité pour évoluer.",
          highlights: [
            "Opérations structurées",
            "Meilleure expérience client",
            "Nouvelles opportunités",
          ],
        },
        {
          index: "05",
          tag: "L'AVENIR",
          title: "Regarder vers l'avenir avec le bon partenaire technologique.",
          headline: "KartagoTech aide les entreprises à transformer leur ambition en capacité durable.",
          body: "Nous accompagnons les organisations ambitieuses en France et à l'international pour concevoir les sites web, logiciels sur mesure, solutions IA et systèmes d'automatisation qui les font avancer.",
          highlights: [
            "Sites & Plateformes Web",
            "Logiciels sur Mesure",
            "IA & Automatisation RPA",
          ],
        },
      ],
    },
    vision: {
      label: "01 — La Vision",
      headline: "Chaque grande solution commence par une idée.",
      body: "De l'intuition brute à l'architecture numérique structurée, nous transformons des ambitions abstraites en logiciels fiables, automatisations intelligentes et expériences maîtrisées.",
      stages: ["Concept", "Architecture", "Exécution"],
    },
    selectedWork: {
      label: "01 — Projets sélectionnés",
      title: "Des produits conçus pour la clarté opérationnelle.",
      viewAll: "Voir tous les projets",
      exploreCase: "Voir l'étude de cas",
    },
    services: {
      label: "02 — Ce que nous faisons",
      title: "Des expertises ciblées pour les organisations modernes.",
      subtitle:
        "Des plateformes web exigeantes aux logiciels métier sur mesure et à l'automatisation intelligente.",
      exploreServices: "Explorer nos services",
      items: [
        {
          index: "01",
          title: "Développement Web",
          description:
            "Sites institutionnels rapides et accessibles, landing pages orientées conversion, plateformes e-commerce et applications web responsives.",
          href: "/services#web-development",
        },
        {
          index: "02",
          title: "Logiciels sur Mesure",
          description:
            "Systèmes de gestion métier, plateformes SaaS multi-locataires, tableaux de bord opérationnels et intégrations API robustes.",
          href: "/services#custom-software",
        },
        {
          index: "03",
          title: "IA & Automatisation",
          description:
            "Assistants IA adossés à vos connaissances, automatisation des processus métier et intégrations intelligentes réduisant la charge manuelle.",
          href: "/services#ai-automation",
        },
        {
          index: "04",
          title: "Transformation Digitale",
          description:
            "Optimisation des processus, unification d'outils existants et modernisation structurée des flux de travail autour de vos opérations.",
          href: "/services#digital-transformation",
        },
        {
          index: "05",
          title: "RPA & Automatisation des Processus Métier",
          description:
            "Automatisation robotisée pour les flux navigateur, tâches répétitives, saisie de données, traitement documentaire et reporting opérationnel.",
          href: "/services#rpa-automation",
        },
      ],
    },
    approach: {
      label: "03 — Notre approche",
      title: "Une méthode d'ingénierie rigoureuse, du premier échange à la mise en production.",
      subtitle:
        "Chaque collaboration suit cinq étapes transparentes pour lever toute ambiguïté et livrer des logiciels durables.",
      steps: [
        {
          number: "01",
          title: "Découvrir",
          description:
            "Nous analysons vos objectifs métier, vos contraintes opérationnelles, les besoins utilisateurs et votre écosystème technique.",
        },
        {
          number: "02",
          title: "Stratégie",
          description:
            "Nous définissons l'architecture, le périmètre système et une feuille de route pragmatique avant de coder.",
        },
        {
          number: "03",
          title: "Design",
          description:
            "Interfaces éditoriales, hiérarchie claire de l'information et parcours utilisateurs pensés pour la lisibilité.",
        },
        {
          number: "04",
          title: "Construire",
          description:
            "Développement itératif et typé avec contrôles automatisés, optimisation des performances et visibilité continue.",
        },
        {
          number: "05",
          title: "Déployer",
          description:
            "Mise en production maîtrisée avec conformité SEO, sécurisation et accompagnement durable.",
        },
      ],
    },
    about: {
      label: "04 — À propos de KartagoTech",
      title: "Guidés par l'ingénierie. Orientés résultats concrets.",
      paragraph1:
        "KartagoTech est une agence digitale internationale qui allie rigueur technique et design épuré. Plutôt que de livrer des modèles génériques, nous concevons des produits numériques qui résolvent de véritables blocages opérationnels.",
      paragraph2:
        "Actifs entre la France et l'international, nous accompagnons dirigeants, fondateurs et entreprises exigeantes qui privilégient la clarté, la maintenabilité et la collaboration directe.",
      cta: "En savoir plus",
      pillars: [
        {
          title: "La clarté avant la complexité",
          description:
            "Chaque choix d'interface ou d'architecture répond à un besoin utilisateur ou métier concret.",
        },
        {
          title: "Conçu pour durer",
          description:
            "Des bases de code modernes et documentées que vos équipes peuvent faire évoluer sans dette technique.",
        },
        {
          title: "Exécution internationale",
          description:
            "Une collaboration bilingue FR/EN adaptée aux écosystèmes digitaux européens et internationaux.",
        },
      ],
    },
    contactCta: {
      label: "05 — Prochaine étape",
      headline: "Construisons la suite.",
      button: "Démarrer un projet",
    },
  },
  servicesPage: {
    metaTitle: "Services — KartagoTech Agency",
    metaDescription:
      "Développement web et mobile, logiciels sur mesure, solutions IA, automatisation des processus métier et transformation digitale.",
    eyebrow: "Du Défi Métier à la Solution Digitale",
    title: "Nous transformons les défis complexes en solutions intelligentes.",
    subtitle:
      "Du logiciel sur mesure à l'automatisation propulsée par l'IA, nous concevons des technologies qui permettent aux entreprises d'opérer plus intelligemment et d'avancer.",
    problemLabel: "Le Défi Métier",
    solutionLabel: "Comment KartagoTech le Résout",
    businessValueLabel: "Valeur Métier",
    deliverablesLabel: "Capacités & Livrables",
    demoLabel: "Aperçu Technologique Interactif",
    transformationBridge: {
      eyebrow: "Du Manuel à l'Intelligent",
      title: "Transformer des opérations cloisonnées en un système unifié.",
      subtitle:
        "La plupart des entreprises ne manquent pas d'outils — elles manquent de connexion entre eux. Nous transformons la friction manuelle en un flux orchestré.",
      beforeLabel: "Avant // Opérations Fragmentées",
      beforeTitle: "Tâches manuelles répétitives",
      beforeItems: [
        "Tableurs dispersés & double saisie des données",
        "Copier-coller manuel entre ERP, CRM et e-mails",
        "Reporting tardif sans source de vérité unique",
        "Goulots d'étranglement sur les validations courantes",
      ],
      afterLabel: "Après // Architecture Connectée",
      afterTitle: "Un flux digital intelligent et unifié",
      afterItems: [
        "Modèle de données unifié et synchronisé en temps réel",
        "Workflows pilotés par API & déclencheurs automatisés",
        "Tri, recherche et routage documentaire assistés par IA",
        "Visibilité opérationnelle claire depuis un seul tableau de bord",
      ],
      convergenceLabel: "CONVERGENCE SYSTÈME",
    },
    ctaTitle: "Besoin d'un cadrage technique sur mesure ?",
    ctaDescription:
      "Partagez vos enjeux opérationnels et nous vous proposerons une architecture claire ainsi qu'un plan de livraison.",
    ctaButton: "Parler de votre projet",
    sections: [
      {
        id: "web-development",
        index: "01",
        title: "Développement Web & Mobile",
        summary:
          "Une présence digitale haute performance et des applications responsives conçues pour la rapidité, l'accessibilité et la conversion.",
        problem:
          "Des interfaces web ou mobiles lentes, datées ou fragmentées fragilisent la crédibilité de votre marque et créent de la friction avant même le premier échange.",
        businessValue:
          "Nous concevons des plateformes web éditoriales rapides et des applications mobiles responsives qui inspirent immédiatement confiance, s'adaptent au multilingue et restent simples à administrer.",
        deliverables: [
          {
            name: "Sites institutionnels",
            detail:
              "Plateformes de marque au design éditorial, structurées pour le multilingue et le SEO technique.",
          },
          {
            name: "Landing pages",
            detail:
              "Pages dédiées à vos campagnes ou lancements produits, optimisées pour la vitesse et la clarté du message.",
          },
          {
            name: "Plateformes e-commerce",
            detail:
              "Boutiques en ligne fluides avec parcours d'achat fiables, synchronisation des stocks et ergonomie mobile soignée.",
          },
          {
            name: "Applications web & mobiles",
            detail:
              "Portails clients interactifs et outils métier accessibles sur ordinateur, tablette et smartphone.",
          },
        ],
        ctaLabel: "Planifier un projet web ou mobile",
      },
      {
        id: "custom-software",
        index: "02",
        title: "Logiciels sur Mesure",
        summary:
          "Des plateformes pensées spécifiquement pour les flux métier que les logiciels standards ne couvrent pas.",
        problem:
          "Les outils génériques imposent des contournements manuels, des tableurs dispersés et des processus rigides qui freinent vos opérations quotidiennes.",
        businessValue:
          "Un logiciel sur mesure centralise votre logique métier, connecte vos équipes en temps réel, réduit les erreurs et devient un actif durable appartenant à votre entreprise.",
        deliverables: [
          {
            name: "Systèmes de gestion métier",
            detail:
              "Outils internes dédiés à la gestion opérationnelle, la planification, les stocks, la facturation et le suivi multi-sites.",
          },
          {
            name: "Plateformes SaaS",
            detail:
              "Produits logiciels multi-locataires avec gestion fine des rôles, abonnements et modèles de données évolutifs.",
          },
          {
            name: "Tableaux de bord personnalisés",
            detail:
              "Vues opérationnelles en temps réel mettant en avant les indicateurs essentiels pour décider vite.",
          },
          {
            name: "Développement d'API & intégrations",
            detail:
              "Interfaces propres et documentées reliant ERP, prestataires de paiement, CRM et services tiers.",
          },
        ],
        ctaLabel: "Cadrer un logiciel sur mesure",
      },
      {
        id: "ai-automation",
        index: "03",
        title: "Solutions & Intégrations IA",
        summary:
          "Intelligence artificielle appliquée ancrée dans vos données métier vérifiées, avec des garde-fous stricts.",
        problem:
          "Les équipes perdent du temps à chercher dans des documents internes ou à traiter des demandes répétitives, tandis que les outils IA génériques manquent de contexte et de confidentialité.",
        businessValue:
          "Nous déployons des assistants IA ciblés, de la recherche documentaire RAG et des pipelines intelligents intégrés directement à vos outils—avec sources vérifiables et maîtrise des données.",
        deliverables: [
          {
            name: "Assistants IA et chatbots",
            detail:
              "Interfaces conversationnelles basées sur votre base documentaire vérifiée pour répondre avec précision.",
          },
          {
            name: "Recherche documentaire RAG",
            detail:
              "Indexation privée de vos dossiers avec citations exactes des sources pour vos équipes et clients.",
          },
          {
            name: "IA vocale & conversationnelle",
            detail:
              "Assistants vocaux temps réel à faible latence connectés à votre téléphonie et vos systèmes métier.",
          },
          {
            name: "Intégrations intelligentes",
            detail:
              "Pipelines LLM structurés et classification intégrés directement au cœur de vos outils existants.",
          },
        ],
        ctaLabel: "Explorer une intégration IA",
      },
      {
        id: "rpa-automation",
        index: "04",
        title: "Automatisation des Processus Métier",
        summary:
          "Automatisation déterministe des tâches répétitives sur navigateurs, documents et outils back-office.",
        problem:
          "La saisie manuelle, les copier-coller entre portails web, tableurs, PDF et outils internes dépourvus d'API mobilisent inutilement vos équipes.",
        businessValue:
          "Nous concevons des pipelines fiables qui automatisent les interactions navigateur, l'extraction documentaire, la saisie validée et le reporting planifié.",
        deliverables: [
          {
            name: "Automatisation navigateur & tâches",
            detail:
              "Exécution automatisée de parcours multi-étapes sur portails web, formulaires et routines planifiées.",
          },
          {
            name: "Saisie & synchronisation de données",
            detail:
              "Transferts contrôlés et validés entre tableurs, CRM, ERP et outils métier sans API.",
          },
          {
            name: "Traitement documentaire",
            detail:
              "Extraction, structuration et routage automatisés de données issues de PDF, factures et dossiers.",
          },
          {
            name: "Reporting & déclencheurs métier",
            detail:
              "Génération planifiée de rapports et orchestration complète de processus inter-équipes.",
          },
        ],
        ctaLabel: "Automatiser vos processus",
      },
      {
        id: "digital-transformation",
        index: "05",
        title: "Transformation Digitale",
        summary:
          "Modernisation pragmatique transformant des outils cloisonnés en un écosystème digital connecté.",
        problem:
          "En grandissant, les entreprises accumulent des outils disparates — créant des silos de données, des doubles saisies et un manque de visibilité globale.",
        businessValue:
          "Moderniser ne signifie pas perturber votre activité quotidienne. Nous auditons vos flux, remplaçons les étapes manuelles fragiles et connectons votre écosystème étape par étape.",
        deliverables: [
          {
            name: "Optimisation des processus",
            detail:
              "Cartographie des points de friction et refonte des passages de relais numériques pour plus de fluidité.",
          },
          {
            name: "Intégration d'outils digitaux",
            detail:
              "Consolidation d'outils disparates vers un écosystème cohérent doté d'une source de vérité unique.",
          },
          {
            name: "Modernisation des flux de travail",
            detail:
              "Remplacement des routines papier ou tableurs lourds par des applications web et mobiles structurées.",
          },
          {
            name: "Modules métier connectés",
            detail:
              "Modules logiciels ciblés conçus pour combler les écarts entre vos systèmes d'entreprise existants.",
          },
        ],
        ctaLabel: "Moderniser votre écosystème",
      },
    ],
  },
  workPage: {
    metaTitle: "Projets & Études de cas — KartagoTech Agency",
    metaDescription:
      "Découvrez les plateformes, applications et systèmes intelligents conçus et développés par KartagoTech Agency.",
    eyebrow: "Projets Sélectionnés",
    title: "Conçus pour résoudre des défis concrets.",
    subtitle:
      "Découvrez les plateformes, applications et systèmes intelligents que nous avons conçus et développés.",
    filters: {
      all: "Tous les Projets",
      software: "Logiciels & Plateformes",
      ai: "Intelligence Artificielle",
      automation: "Automatisation",
      web: "Web & Expériences Digitales",
    },
    emptyFilter: "Aucun projet ne correspond à ce filtre.",
    viewCaseStudy: "Explorer le projet",
    featuresLabel: "Fonctionnalités Clés",
    statusLabel: "Domaine",
    mockupLabel: "Interface Système",
    backToWork: "Retour aux projets",
    introLabel: "01 — Introduction du Projet",
    challengeLabel: "02 — Défi Métier",
    solutionLabel: "03 — Notre Approche & Solution",
    walkthroughLabel: "04 — Interface Produit & Aperçu Visuel",
    walkthroughInteractiveHint: "INTERACTIF // EXPLOREZ L'INTERFACE",
    architectureLabel: "Architecture Système",
    capabilitiesLabel: "05 — Fonctionnalités Principales",
    stackLabel: "06 — Stack Technologique",
    relatedProjectsLabel: "07 — Projets Similaires",
    nextProjectLabel: "Projet Suivant",
    inquireSimilar: "Discuter d'un projet similaire",
  },
  aboutPage: {
    metaTitle: "À propos — KartagoTech Agency",
    metaDescription:
      "Découvrez l'approche d'ingénierie, la philosophie et le positionnement international de KartagoTech Agency.",
    eyebrow: "À propos de KartagoTech",
    title: "Un studio digital guidé par l'ingénierie, fondé sur la clarté et l'exécution.",
    subtitle:
      "Nous accompagnons les entreprises ambitieuses dans la conception, l'architecture et le déploiement de produits digitaux utiles.",
    philosophyPillars: [
      {
        index: "01",
        keyword: "COMPRENDRE.",
        detail:
          "Cartographier vos flux opérationnels réels, contraintes et objectifs métier avant d'écrire la première ligne de code.",
      },
      {
        index: "02",
        keyword: "CONCEVOIR.",
        detail:
          "Structurer des interfaces éditoriales épurées et des architectures système résilientes pensées pour la clarté.",
      },
      {
        index: "03",
        keyword: "INGÉNIERIER.",
        detail:
          "Développer des logiciels maintenables, intégrations IA et automatisations déterministes avec rigueur.",
      },
      {
        index: "04",
        keyword: "ÉVOLUER.",
        detail:
          "Itérer, mesurer et étendre vos systèmes connectés au rythme de votre croissance.",
      },
    ],
    whoWeAre: {
      label: "01 — Qui nous sommes",
      title: "La rigueur technique alliée à la sobriété éditoriale.",
      body: [
        "KartagoTech Agency est un studio d'ingénierie logicielle et de produits digitaux dédié à la création de systèmes fiables et maintenables. Nous intervenons à la croisée du web moderne, du logiciel métier sur mesure et de l'IA appliquée.",
        "Nous sommes convaincus qu'un bon produit numérique paraît simple à utiliser parce que son ingénierie est disciplinée. Plutôt que de surcharger les interfaces, nous privilégions la structure, la rapidité et la pérennité.",
      ],
    },
    mindset: {
      label: "02 — Esprit d'ingénierie & Philosophie",
      title: "Des principes qui guident chaque ligne de code.",
      body: "Un logiciel doit réduire la friction pour vos équipes et vos clients — jamais l'inverse.",
      principles: [
        {
          index: "01",
          title: "L'architecture par le besoin",
          description:
            "Nous commençons par comprendre la réalité opérationnelle d'un besoin avant de choisir les technologies.",
        },
        {
          index: "02",
          title: "Discipline visuelle suisse",
          description:
            "Typographie nette, respiration maîtrisée et hiérarchie claire garantissent des interfaces lisibles.",
        },
        {
          index: "03",
          title: "Qualité maintenable",
          description:
            "Typage strict, composants modulaires et documentation claire gardent votre plateforme évolutive.",
        },
        {
          index: "04",
          title: "Collaboration honnête",
          description:
            "Échanges directs, cadrage réaliste et avancement transparent — sans promesses exagérées ni jargon inutile.",
        },
      ],
    },
    howWeWork: {
      label: "03 — Notre façon de travailler",
      title: "Structurée, transparente et collaborative.",
      body: "Des ateliers de découverte initiaux jusqu'au déploiement et au suivi post-lancement, nous intervenons comme un véritable partenaire technique. Chaque jalon est défini clairement, validé ensemble et testé sur chaque support.",
    },
    international: {
      label: "04 — Positionnement International",
      title: "France · International",
      body: "Opérant naturellement en français et en anglais, KartagoTech allie les standards business européens à une ingénierie logicielle agile, pour servir nos clients en France et à distance à l'international.",
      regions: [
        {
          name: "France",
          role: "Marché Européen & Stratégie",
          detail:
            "Alignement avec les exigences françaises et européennes en matière de confidentialité, d'accessibilité et de qualité.",
        },
        {
          name: "International",
          role: "Livraison à distance",
          detail:
            "Collaboration structurée synchrone et asynchrone pour les équipes ambitieuses en Europe, région MENA et Amérique du Nord.",
        },
      ],
    },
  },
  contactPage: {
    metaTitle: "Contact — KartagoTech Agency",
    metaDescription:
      "Contactez KartagoTech Agency pour discuter de votre projet web, logiciel sur mesure, IA ou transformation digitale.",
    eyebrow: "Démarrer un Projet",
    title: "Parlez-nous de ce que vous construisez.",
    subtitle:
      "Partagez votre défi et nous définirons une approche claire. Chaque demande reçoit une réponse directe et personnalisée.",
    projectIntroLabel: "Sur quoi travaillez-vous ?",
    projectIntroText:
      "Sélectionnez le type de projet qui décrit le mieux votre besoin — cela nous permet de vous répondre avec la bonne expertise dès le départ.",
    projectTypes: [
      { icon: "🌐", label: "Application Web & Mobile", description: "Produit grand public, outil interne ou expérience mobile" },
      { icon: "⚙️", label: "Logiciel sur Mesure", description: "Plateforme métier, intégration ERP ou système opérationnel" },
      { icon: "🤖", label: "IA & Automatisation", description: "Assistant intelligent, pipeline de données ou automatisation de processus" },
      { icon: "🔄", label: "Transformation Digitale", description: "Modernisation de systèmes existants ou connexion d'outils cloisonnés" },
      { icon: "💡", label: "Conseil / Multiple", description: "Accompagnement stratégique multi-domaines ou engagement multi-axes" },
    ],
    directContactLabel: "Contact Direct",
    emailLabel: "E-mail",
    emailValue: "kartagotechagency@gmail.com",
    presenceLabel: "Présence",
    presenceValue: "France · International",
    responseLabel: "Langues",
    responseValue: "Français & English",
    form: {
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom et prénom",
      emailLabel: "E-mail professionnel",
      emailPlaceholder: "nom@entreprise.com",
      companyLabel: "Entreprise",
      companyPlaceholder: "Nom de votre entreprise ou organisation",
      serviceLabel: "Service souhaité",
      servicePlaceholder: "Sélectionner un service",
      serviceOptions: [
        "Développement Web",
        "Logiciel sur Mesure",
        "IA & Automatisation",
        "RPA & Automatisation des Processus Métier",
        "Transformation Digitale",
        "Multiple / Conseil",
      ],
      budgetLabel: "Budget estimé",
      budgetOptional: "(optionnel)",
      budgetPlaceholder: "Sélectionner une fourchette",
      budgetOptions: [
        "Moins de 5 000 €",
        "5 000 € – 15 000 €",
        "15 000 € – 35 000 €",
        "35 000 € +",
        "À définir ensemble",
      ],
      descriptionLabel: "Description du projet",
      descriptionPlaceholder:
        "Décrivez brièvement vos objectifs, fonctionnalités clés ou enjeux opérationnels...",
      submitButton: "Envoyer la demande",
      submittingButton: "Envoi en cours...",
      successTitle: "Demande enregistrée",
      successMessage:
        "Merci pour votre message. Votre brief a bien été transmis et notre équipe reviendra vers vous rapidement.",
      devNote:
        "Note environnement de développement : Aucun fournisseur d'e-mail externe n'est configuré ; l'envoi a été journalisé côté serveur.",
      resetButton: "Envoyer un autre message",
      errors: {
        nameRequired: "Veuillez saisir votre nom.",
        emailInvalid: "Veuillez saisir une adresse e-mail professionnelle valide.",
        serviceRequired: "Veuillez sélectionner le service souhaité.",
        descriptionRequired: "Veuillez décrire brièvement votre projet.",
        genericError:
          "Impossible d'envoyer votre demande pour le moment. Veuillez réessayer ou nous écrire directement.",
      },
    },
  },
  chapters: {
    servicesHeroChapter: "Chapitre 02 / 05 — De l'Histoire aux Solutions",
    workHeroChapter: "Chapitre 03 / 05 — Preuves Concrètes",
    aboutHeroChapter: "Chapitre 04 / 05 — L'Esprit d'Ingénierie",
    contactHeroChapter: "Chapitre 05 / 05 — Le Prochain Chapitre",
    toServices: {
      label: "Chapitre 02 — Solutions",
      cta: "Découvrir nos solutions",
    },
    toWork: {
      label: "Chapitre 03 / 05 — Preuves Concrètes",
      title: "Découvrez ces capacités en action dans de vrais produits.",
      description:
        "Passez de l'architecture au logiciel déployé — explorez les plateformes, assistants IA et pipelines d'automatisation que nous avons conçus.",
      cta: "Explorer les projets",
    },
    toAbout: {
      label: "Chapitre 04 / 05 — Derrière les Systèmes",
      title: "Prenez du recul et découvrez notre approche d'ingénierie.",
      description:
        "Découvrez comment KartagoTech aborde les défis métier complexes — de la compréhension initiale à l'évolution continue.",
      cta: "Découvrir l'agence",
    },
    toContact: {
      label: "Chapitre 05 / 05 — À Vous de Jouer",
      title: "Apportez votre prochain défi métier.",
      description:
        "Engagez une conversation directe et structurée sur ce que vous souhaitez concevoir, automatiser ou moderniser.",
      cta: "Démarrer un projet",
    },
  },
  footer: {
    statement: "Des solutions digitales pour les entreprises ambitieuses.",
    navigationTitle: "Navigation",
    servicesTitle: "Services",
    contactTitle: "Contact",
    location: "France · International",
    rights: "KartagoTech Agency. Tous droits réservés.",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "fr" ? fr : en;
}
