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
      stepLabel: string;
      nextButton: string;
      backButton: string;
      skipButton: string;
      optionalTag: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        serviceRequired: string;
        descriptionRequired: string;
        genericError: string;
      };
    };
  };
  kartagoDocPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    highlightsTitle: string;
    highlights: Array<{ label: string; detail: string }>;
    formatsLabel: string;
    formats: string[];
    form: {
      stepLabel: string;
      nameQuestion: string;
      namePlaceholder: string;
      emailQuestion: string;
      emailPlaceholder: string;
      useCaseQuestion: string;
      useCaseOptional: string;
      useCaseOptions: string[];
      useCaseCustomPlaceholder: string;
      nextButton: string;
      backButton: string;
      unlockButton: string;
      submittingButton: string;
      unlockedTitle: string;
      unlockedSubtitle: string;
      downloadButton: string;
      stepsTitle: string;
      setupSteps: string[];
      agencyTitle: string;
      agencyBody: string;
      agencyCta: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        genericError: string;
      };
    };
  };
  chapters: {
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
            "Fast websites, conversion landing pages, e-commerce, and responsive web apps.",
          href: "/services#web-development",
        },
        {
          index: "02",
          title: "Custom Software Development",
          description:
            "Tailored business platforms, SaaS systems, dashboards, and API integrations.",
          href: "/services#custom-software",
        },
        {
          index: "03",
          title: "AI & Automation",
          description:
            "Knowledge-grounded AI assistants and smart workflows that cut manual work.",
          href: "/services#ai-automation",
        },
        {
          index: "04",
          title: "Digital Transformation",
          description:
            "Unified tools and modernized operations built around how your team works.",
          href: "/services#digital-transformation",
        },
        {
          index: "05",
          title: "RPA & Business Process Automation",
          description:
            "Automated browser flows, data entry, document extraction, and reporting.",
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
      title: "Engineering-led. Built for clarity.",
      paragraph1:
        "KartagoTech pairs technical rigor with clean design to build software, AI, and automation around real operations.",
      paragraph2:
        "Working across France and worldwide in EN and FR.",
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
    eyebrow: "Services",
    title: "Complex challenges, engineered simply.",
    subtitle:
      "Custom software, applied AI, and automation built around your operations.",
    problemLabel: "The Challenge",
    solutionLabel: "Our Solution",
    businessValueLabel: "Value",
    deliverablesLabel: "Deliverables",
    demoLabel: "Interactive Preview",
    transformationBridge: {
      eyebrow: "From Manual to Connected",
      title: "One connected workflow instead of scattered tools.",
      subtitle:
        "We replace manual handoffs with a single orchestrated system.",
      beforeLabel: "Before // Fragmented",
      beforeTitle: "Manual work",
      beforeItems: [
        "Scattered spreadsheets & duplicate entry",
        "Manual copy-paste across tools",
        "Delayed, fragmented reporting",
        "Routine approval bottlenecks",
      ],
      afterLabel: "After // Connected",
      afterTitle: "One unified workflow",
      afterItems: [
        "Real-time synced data",
        "Automated API triggers",
        "AI search & document routing",
        "Live operational dashboard",
      ],
      convergenceLabel: "SYSTEM CONVERGENCE",
    },
    ctaTitle: "Need a clear technical plan?",
    ctaDescription:
      "Tell us what you need and we'll map the right architecture.",
    ctaButton: "Discuss your project",
    sections: [
      {
        id: "web-development",
        index: "01",
        title: "Web & Mobile Development",
        summary:
          "Fast web platforms and responsive apps built for clarity and conversion.",
        problem:
          "Slow, outdated interfaces hurt trust before a client ever reaches out.",
        businessValue:
          "Fast-loading multilingual platforms and mobile apps that are effortless for your team to run.",
        deliverables: [
          {
            name: "Corporate websites",
            detail: "Clean brand platforms with multilingual support and technical SEO.",
          },
          {
            name: "Landing pages",
            detail: "Focused campaign pages built for speed and clear conversion.",
          },
          {
            name: "E-commerce platforms",
            detail: "Streamlined storefronts with reliable checkout and inventory sync.",
          },
          {
            name: "Responsive web & mobile apps",
            detail: "Client portals and tools designed cleanly for every screen.",
          },
        ],
        ctaLabel: "Plan a web or mobile build",
      },
      {
        id: "custom-software",
        index: "02",
        title: "Custom Software Development",
        summary:
          "Software tailored to the workflows off-the-shelf tools miss.",
        problem:
          "Generic SaaS forces manual workarounds and rigid spreadsheets.",
        businessValue:
          "Centralized business logic connecting teams in real time—owned completely by you.",
        deliverables: [
          {
            name: "Business management systems",
            detail: "Internal platforms for scheduling, inventory, billing, and operations.",
          },
          {
            name: "SaaS platforms",
            detail: "Multi-tenant products with roles, billing, and scalable data models.",
          },
          {
            name: "Custom dashboards",
            detail: "Live operational views showing only the metrics that matter.",
          },
          {
            name: "API development & integrations",
            detail: "Reliable bridges connecting your ERP, CRM, and payment tools.",
          },
        ],
        ctaLabel: "Scope a custom platform",
      },
      {
        id: "ai-automation",
        index: "03",
        title: "AI Solutions & Integrations",
        summary:
          "Practical AI grounded in your verified business data.",
        problem:
          "Generic AI tools lack your context, sources, and privacy guarantees.",
        businessValue:
          "Focused assistants and RAG search embedded in your workflow with exact citations.",
        deliverables: [
          {
            name: "AI assistants & chatbots",
            detail: "Support and internal chat anchored to your verified documentation.",
          },
          {
            name: "RAG knowledge retrieval",
            detail: "Private document search returning exact source citations.",
          },
          {
            name: "Voice & conversational AI",
            detail: "Low-latency voice agents linked to telephony and backends.",
          },
          {
            name: "Intelligent integrations",
            detail: "Structured classification and routing inside your existing tools.",
          },
        ],
        ctaLabel: "Explore an AI integration",
      },
      {
        id: "rpa-automation",
        index: "04",
        title: "Business Process Automation",
        summary:
          "Reliable automation for repetitive browser, file, and back-office tasks.",
        problem:
          "Teams waste hours copying data between portals, PDFs, and spreadsheets.",
        businessValue:
          "Automated pipelines handle extraction, validated entry, and scheduled reports.",
        deliverables: [
          {
            name: "Browser & task automation",
            detail: "Multi-step portal workflows and scheduled routines.",
          },
          {
            name: "Data entry & synchronization",
            detail: "Validated sync across spreadsheets, CRMs, and legacy tools.",
          },
          {
            name: "Document processing",
            detail: "Automated extraction and routing from PDFs and invoices.",
          },
          {
            name: "Reporting & workflow triggers",
            detail: "Scheduled exports and event-driven cross-team alerts.",
          },
        ],
        ctaLabel: "Automate your workflows",
      },
      {
        id: "digital-transformation",
        index: "05",
        title: "Digital Transformation",
        summary:
          "Pragmatic modernization connecting disconnected legacy tools.",
        problem:
          "Growing teams end up with patchwork tools, silos, and double entry.",
        businessValue:
          "We replace fragile manual steps with unified software—without disrupting daily work.",
        deliverables: [
          {
            name: "Process optimization",
            detail: "Streamlined digital handoffs designed for speed and clarity.",
          },
          {
            name: "Digital tools integration",
            detail: "Consolidating scattered apps into one shared source of truth.",
          },
          {
            name: "Workflow modernization",
            detail: "Replacing paper and spreadsheets with clean web/mobile tools.",
          },
          {
            name: "Connected business modules",
            detail: "Targeted software bridging gaps between existing systems.",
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
    title: "Built for real operations.",
    subtitle:
      "Platforms, AI assistants, and automation systems in production.",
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
    title: "Clarity in design. Discipline in code.",
    subtitle:
      "We build digital products that solve real operational problems.",
    philosophyPillars: [
      {
        index: "01",
        keyword: "UNDERSTAND.",
        detail: "Map real workflows before writing code.",
      },
      {
        index: "02",
        keyword: "DESIGN.",
        detail: "Clean interfaces and resilient architecture.",
      },
      {
        index: "03",
        keyword: "ENGINEER.",
        detail: "Maintainable software, AI, and automation.",
      },
      {
        index: "04",
        keyword: "EVOLVE.",
        detail: "Expand your systems as you grow.",
      },
    ],
    whoWeAre: {
      label: "01 — Who We Are",
      title: "Engineering rigor. Editorial restraint.",
      body: [
        "KartagoTech builds web platforms, custom business software, and practical AI—prioritizing speed, clarity, and long-term reliability over noise.",
      ],
    },
    mindset: {
      label: "02 — Engineering Mindset",
      title: "Principles behind every build.",
      body: "Software should remove friction—never add to it.",
      principles: [
        {
          index: "01",
          title: "Problem-First Architecture",
          description: "We understand the operational reality before picking tools.",
        },
        {
          index: "02",
          title: "Visual Restraint",
          description: "Clear typography and balanced hierarchy with zero clutter.",
        },
        {
          index: "03",
          title: "Maintainable Craft",
          description: "Modular, type-safe code built to evolve cleanly.",
        },
        {
          index: "04",
          title: "Direct Collaboration",
          description: "Honest scoping and transparent progress from day one.",
        },
      ],
    },
    howWeWork: {
      label: "03 — How We Work",
      title: "Structured and transparent.",
      body: "Clear milestones from discovery to production, reviewed together at every step.",
    },
    international: {
      label: "04 — Presence",
      title: "France · Worldwide",
      body: "Bilingual EN/FR engineering across France and international markets.",
      regions: [
        {
          name: "France",
          role: "European Market",
          detail: "Built for European privacy, accessibility, and quality standards.",
        },
        {
          name: "Worldwide",
          role: "Remote Delivery",
          detail: "Structured collaboration across Europe, MENA, and North America.",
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
      "Share your challenge and receive a clear, direct response.",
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
      stepLabel: "Question",
      nextButton: "Continue",
      backButton: "Back",
      skipButton: "Skip",
      optionalTag: "(optional)",
      errors: {
        nameRequired: "Please enter your name.",
        emailInvalid: "Please enter a valid business email address.",
        serviceRequired: "Please select the service you are looking for.",
        descriptionRequired: "Please provide a brief description of your project.",
        genericError: "Unable to send your inquiry right now. Please try again or email us directly.",
      },
    },
  },
  kartagoDocPage: {
    metaTitle: "KartagoDoc AI — Free Local Document Search | KartagoTech Agency",
    metaDescription:
      "Search and ask questions inside your PDFs, Word docs, Excel files, and notes 100% offline and privately with Ollama.",
    eyebrow: "Free Local AI Tool",
    title: "Ask your files anything. 100% offline.",
    subtitle:
      "Private desktop AI search for PDFs, Word, Excel, and notes powered by local Ollama.",
    highlightsTitle: "Included in the free package",
    highlights: [
      { label: "100% Private", detail: "Runs locally on your machine—zero cloud uploads." },
      { label: "Cited Answers", detail: "Page-level PDF and document references." },
      { label: "One-Click Launch", detail: "Start scripts included for Windows & macOS." },
    ],
    formatsLabel: "Supported formats",
    formats: [".pdf", ".docx", ".xlsx", ".csv", ".txt", ".md"],
    form: {
      stepLabel: "Step",
      nameQuestion: "First, what’s your name?",
      namePlaceholder: "Your name",
      emailQuestion: "Where should we send updates?",
      emailPlaceholder: "name@company.com",
      useCaseQuestion: "What kind of files will you search?",
      useCaseOptional: "(optional)",
      useCaseOptions: [
        "Legal & Contracts (PDF)",
        "Business Operations & Excel",
        "Research & Study Notes",
        "Personal Knowledge Base",
      ],
      useCaseCustomPlaceholder: "Or describe your use case...",
      nextButton: "Continue",
      backButton: "Back",
      unlockButton: "Unlock free download",
      submittingButton: "Preparing download...",
      unlockedTitle: "Your download is ready.",
      unlockedSubtitle: "KartagoDoc AI (Windows & Mac) is unlocked below.",
      downloadButton: "Download KartagoDoc-AI.zip",
      stepsTitle: "Launch in 3 quick steps",
      setupSteps: [
        "Install Ollama (free) from ollama.com/download.",
        "Unzip the folder and double-click start.bat (Windows) or start.command (Mac).",
        "Click Install Models in the app, add a folder, and start asking questions.",
      ],
      agencyTitle: "Need a team or company-wide version?",
      agencyBody: "We build custom private RAG systems connected to your ERP, CRM, or drive.",
      agencyCta: "Talk with KartagoTech",
      errors: {
        nameRequired: "Please enter your name.",
        emailInvalid: "Please enter a valid email address.",
        genericError: "Unable to unlock right now. Please try again.",
      },
    },
  },
  chapters: {
    toWork: {
      label: "Selected Work",
      title: "See our systems in action.",
      description: "Explore the platforms, AI tools, and automation pipelines we built.",
      cta: "Explore projects",
    },
    toAbout: {
      label: "The Agency",
      title: "Meet our engineering mindset.",
      description: "How we design, build, and scale reliable software.",
      cta: "Meet the agency",
    },
    toContact: {
      label: "Start a Project",
      title: "Bring your next challenge.",
      description: "Tell us what you want to build, automate, or modernize.",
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
            "Sites rapides, landing pages, e-commerce et applications web responsives.",
          href: "/services#web-development",
        },
        {
          index: "02",
          title: "Logiciels sur Mesure",
          description:
            "Plateformes métier, systèmes SaaS, tableaux de bord et intégrations API.",
          href: "/services#custom-software",
        },
        {
          index: "03",
          title: "IA & Automatisation",
          description:
            "Assistants IA sur vos données et workflows réduisant la charge manuelle.",
          href: "/services#ai-automation",
        },
        {
          index: "04",
          title: "Transformation Digitale",
          description:
            "Outils unifiés et flux modernisés adaptés à vos opérations.",
          href: "/services#digital-transformation",
        },
        {
          index: "05",
          title: "RPA & Automatisation des Processus Métier",
          description:
            "Automatisation navigateur, saisie de données, PDF et reporting.",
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
      title: "Guidés par l'ingénierie et la clarté.",
      paragraph1:
        "KartagoTech allie rigueur technique et design épuré pour concevoir logiciels, IA et automatisations autour du réel.",
      paragraph2:
        "Entre la France et l'international, en français et en anglais.",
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
    eyebrow: "Services",
    title: "Des défis complexes, résolus simplement.",
    subtitle:
      "Logiciels sur mesure, IA appliquée et automatisation autour de vos opérations.",
    problemLabel: "Le Défi",
    solutionLabel: "Notre Solution",
    businessValueLabel: "Valeur",
    deliverablesLabel: "Livrables",
    demoLabel: "Aperçu Interactif",
    transformationBridge: {
      eyebrow: "Du Manuel au Connecté",
      title: "Un flux unifié au lieu d'outils dispersés.",
      subtitle:
        "Nous remplaçons les saisies manuelles par un système orchestré.",
      beforeLabel: "Avant // Fragmenté",
      beforeTitle: "Travail manuel",
      beforeItems: [
        "Tableurs dispersés & double saisie",
        "Copier-coller entre ERP, CRM et e-mails",
        "Reporting tardif et fragmenté",
        "Blocages sur les validations",
      ],
      afterLabel: "Après // Connecté",
      afterTitle: "Un workflow unifié",
      afterItems: [
        "Données synchronisées en temps réel",
        "Déclencheurs API automatisés",
        "Recherche & routage IA",
        "Tableau de bord en direct",
      ],
      convergenceLabel: "CONVERGENCE SYSTÈME",
    },
    ctaTitle: "Besoin d'un plan technique clair ?",
    ctaDescription:
      "Expliquez votre besoin, nous traçons l'architecture adaptée.",
    ctaButton: "Parler de votre projet",
    sections: [
      {
        id: "web-development",
        index: "01",
        title: "Développement Web & Mobile",
        summary:
          "Plateformes web rapides et applications responsives pensées pour la clarté.",
        problem:
          "Des interfaces lentes ou datées nuisent à la confiance dès la première visite.",
        businessValue:
          "Des plateformes multilingues rapides et simples à gérer au quotidien.",
        deliverables: [
          {
            name: "Sites institutionnels",
            detail: "Plateformes de marque épurées, multilingues et optimisées SEO.",
          },
          {
            name: "Landing pages",
            detail: "Pages ciblées conçues pour la vitesse et la conversion.",
          },
          {
            name: "Plateformes e-commerce",
            detail: "Boutiques fluides avec paiement fiable et stocks synchronisés.",
          },
          {
            name: "Applications web & mobiles",
            detail: "Portails clients et outils adaptés à chaque écran.",
          },
        ],
        ctaLabel: "Planifier un projet web ou mobile",
      },
      {
        id: "custom-software",
        index: "02",
        title: "Logiciels sur Mesure",
        summary:
          "Des logiciels adaptés aux flux métier que les outils standards manquent.",
        problem:
          "Les SaaS génériques imposent contournements manuels et tableurs rigides.",
        businessValue:
          "Une logique métier centralisée en temps réel — qui vous appartient.",
        deliverables: [
          {
            name: "Systèmes de gestion métier",
            detail: "Outils internes pour planning, stocks, facturation et suivi.",
          },
          {
            name: "Plateformes SaaS",
            detail: "Produits multi-locataires avec rôles, abonnements et évolutivité.",
          },
          {
            name: "Tableaux de bord personnalisés",
            detail: "Vues temps réel centrées sur les indicateurs clés.",
          },
          {
            name: "Développement d'API & intégrations",
            detail: "Passerelles fiables reliant ERP, paiements et CRM.",
          },
        ],
        ctaLabel: "Cadrer un logiciel sur mesure",
      },
      {
        id: "ai-automation",
        index: "03",
        title: "Solutions & Intégrations IA",
        summary:
          "Une IA concrète ancrée dans vos données métier vérifiées.",
        problem:
          "Les outils IA génériques manquent de contexte, de sources et de confidentialité.",
        businessValue:
          "Assistants ciblés et recherche RAG intégrés avec citations exactes.",
        deliverables: [
          {
            name: "Assistants IA et chatbots",
            detail: "Chat support et interne basé sur votre documentation vérifiée.",
          },
          {
            name: "Recherche documentaire RAG",
            detail: "Indexation privée avec citations exactes des sources.",
          },
          {
            name: "IA vocale & conversationnelle",
            detail: "Agents vocaux temps réel reliés à votre téléphonie.",
          },
          {
            name: "Intégrations intelligentes",
            detail: "Classification et routage automatisés dans vos outils.",
          },
        ],
        ctaLabel: "Explorer une intégration IA",
      },
      {
        id: "rpa-automation",
        index: "04",
        title: "Automatisation des Processus Métier",
        summary:
          "Automatisation fiable des tâches répétitives navigateur, PDF et back-office.",
        problem:
          "Vos équipes perdent des heures en saisies entre portails, PDF et tableurs.",
        businessValue:
          "Des pipelines automatisés gèrent extraction, saisie validée et exports.",
        deliverables: [
          {
            name: "Automatisation navigateur & tâches",
            detail: "Parcours portails multi-étapes et routines planifiées.",
          },
          {
            name: "Saisie & synchronisation de données",
            detail: "Transferts validés entre tableurs, CRM et outils sans API.",
          },
          {
            name: "Traitement documentaire",
            detail: "Extraction et routage automatisés de PDF et factures.",
          },
          {
            name: "Reporting & déclencheurs métier",
            detail: "Exports planifiés et alertes automatiques entre équipes.",
          },
        ],
        ctaLabel: "Automatiser vos processus",
      },
      {
        id: "digital-transformation",
        index: "05",
        title: "Transformation Digitale",
        summary:
          "Modernisation pragmatique reliant vos outils cloisonnés.",
        problem:
          "L'accumulation d'outils crée des silos de données et des doubles saisies.",
        businessValue:
          "Nous remplaçons les étapes manuelles par des outils unifiés, sans rupture.",
        deliverables: [
          {
            name: "Optimisation des processus",
            detail: "Passages de relais numériques simplifiés pour plus de fluidité.",
          },
          {
            name: "Intégration d'outils digitaux",
            detail: "Consolidation d'outils vers une source de vérité unique.",
          },
          {
            name: "Modernisation des flux de travail",
            detail: "Remplacement du papier et des tableurs par des outils web/mobile.",
          },
          {
            name: "Modules métier connectés",
            detail: "Modules ciblés reliant vos systèmes d'entreprise existants.",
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
    eyebrow: "Projets",
    title: "Conçus pour le terrain.",
    subtitle:
      "Plateformes, assistants IA et automatisations en production.",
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
    title: "Clarté du design. Discipline du code.",
    subtitle:
      "Nous concevons des produits digitaux qui résolvent de vrais blocages.",
    philosophyPillars: [
      {
        index: "01",
        keyword: "COMPRENDRE.",
        detail: "Cartographier le réel avant de coder.",
      },
      {
        index: "02",
        keyword: "CONCEVOIR.",
        detail: "Interfaces épurées et architectures fiables.",
      },
      {
        index: "03",
        keyword: "INGÉNIERIER.",
        detail: "Logiciels maintenables, IA et automatisation.",
      },
      {
        index: "04",
        keyword: "ÉVOLUER.",
        detail: "Étendre vos systèmes avec votre croissance.",
      },
    ],
    whoWeAre: {
      label: "01 — Qui nous sommes",
      title: "Rigueur technique. Sobriété éditoriale.",
      body: [
        "KartagoTech conçoit des plateformes web, logiciels métier et IA appliquée — en privilégiant la vitesse, la clarté et la pérennité.",
      ],
    },
    mindset: {
      label: "02 — Esprit d'ingénierie",
      title: "Nos principes techniques.",
      body: "Un logiciel doit réduire la friction — jamais l'inverse.",
      principles: [
        {
          index: "01",
          title: "Architecture par le besoin",
          description: "Comprendre le terrain avant de choisir les outils.",
        },
        {
          index: "02",
          title: "Sobriété visuelle",
          description: "Typographie nette et hiérarchie claire sans surcharge.",
        },
        {
          index: "03",
          title: "Code maintenable",
          description: "Composants modulaires et typés prêts à évoluer.",
        },
        {
          index: "04",
          title: "Collaboration directe",
          description: "Cadrage réaliste et avancement transparent dès le jour 1.",
        },
      ],
    },
    howWeWork: {
      label: "03 — Notre méthode",
      title: "Structurée et transparente.",
      body: "Jalons clairs de la découverte à la production, validés ensemble à chaque étape.",
    },
    international: {
      label: "04 — Présence",
      title: "France · International",
      body: "Ingénierie bilingue FR/EN en France et à l'international.",
      regions: [
        {
          name: "France",
          role: "Marché Européen",
          detail: "Conformité aux standards européens de confidentialité et qualité.",
        },
        {
          name: "International",
          role: "Livraison à distance",
          detail: "Collaboration fluide en Europe, région MENA et Amérique du Nord.",
        },
      ],
    },
  },
  contactPage: {
    metaTitle: "Contact — KartagoTech Agency",
    metaDescription:
      "Contactez KartagoTech Agency pour discuter de votre projet web, logiciel sur mesure, IA ou transformation digitale.",
    eyebrow: "Démarrer un Projet",
    title: "Parlez-nous de votre projet.",
    subtitle:
      "Partagez votre besoin et recevez une réponse directe et claire.",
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
      stepLabel: "Question",
      nextButton: "Continuer",
      backButton: "Retour",
      skipButton: "Passer",
      optionalTag: "(optionnel)",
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
  kartagoDocPage: {
    metaTitle: "KartagoDoc AI — Recherche Documentaire IA Gratuite | KartagoTech",
    metaDescription:
      "Interrogez vos PDF, Word, Excel et notes 100 % hors ligne et en toute confidentialité grâce à Ollama.",
    eyebrow: "Outil IA Local Gratuit",
    title: "Interrogez vos fichiers. 100 % hors ligne.",
    subtitle:
      "Recherche IA privée sur ordinateur pour PDF, Word, Excel et notes via Ollama local.",
    highlightsTitle: "Inclus gratuitement",
    highlights: [
      { label: "100 % Privé", detail: "Fonctionne en local — aucun envoi vers le cloud." },
      { label: "Sources Citées", detail: "Références exactes des pages PDF et documents." },
      { label: "Lancement Simple", detail: "Scripts prêts à l'emploi pour Windows et Mac." },
    ],
    formatsLabel: "Formats pris en charge",
    formats: [".pdf", ".docx", ".xlsx", ".csv", ".txt", ".md"],
    form: {
      stepLabel: "Étape",
      nameQuestion: "Pour commencer, quel est votre prénom ?",
      namePlaceholder: "Votre nom complet",
      emailQuestion: "À quelle adresse vous écrire ?",
      emailPlaceholder: "nom@entreprise.com",
      useCaseQuestion: "Quels documents souhaitez-vous analyser ?",
      useCaseOptional: "(optionnel)",
      useCaseOptions: [
        "Contrats & Juridique (PDF)",
        "Opérations & Fichiers Excel",
        "Recherche & Notes d'étude",
        "Base de connaissances interne",
      ],
      useCaseCustomPlaceholder: "Ou précisez votre besoin...",
      nextButton: "Continuer",
      backButton: "Retour",
      unlockButton: "Débloquer le téléchargement gratuit",
      submittingButton: "Préparation...",
      unlockedTitle: "Votre téléchargement est prêt.",
      unlockedSubtitle: "KartagoDoc AI (Windows & Mac) est débloqué ci-dessous.",
      downloadButton: "Télécharger KartagoDoc-AI.zip",
      stepsTitle: "Démarrer en 3 étapes",
      setupSteps: [
        "Installez Ollama (gratuit) depuis ollama.com/download.",
        "Décompressez le dossier et double-cliquez sur start.bat (Windows) ou start.command (Mac).",
        "Cliquez sur Install Models dans l'app, ajoutez un dossier et posez vos questions.",
      ],
      agencyTitle: "Besoin d'une version équipe ou entreprise ?",
      agencyBody: "Nous concevons des assistants RAG privés connectés à votre ERP, CRM ou Drive.",
      agencyCta: "Contacter KartagoTech",
      errors: {
        nameRequired: "Veuillez saisir votre nom.",
        emailInvalid: "Veuillez saisir une adresse e-mail valide.",
        genericError: "Impossible de débloquer pour le moment. Veuillez réessayer.",
      },
    },
  },
  chapters: {
    toWork: {
      label: "Réalisations",
      title: "Nos systèmes en action.",
      description: "Explorez les plateformes, outils IA et automatisations déployés.",
      cta: "Voir les projets",
    },
    toAbout: {
      label: "L'Agence",
      title: "Notre approche d'ingénierie.",
      description: "Comment nous concevons et faisons évoluer des logiciels fiables.",
      cta: "Découvrir l'agence",
    },
    toContact: {
      label: "Contact",
      title: "Apportez votre prochain défi.",
      description: "Dites-nous ce que vous souhaitez concevoir ou automatiser.",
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
