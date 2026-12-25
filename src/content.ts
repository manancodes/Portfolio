export const site = "https://manancodes.vercel.app";
export const title = "Senior Software Engineer — Frontend & Mobile";
export const email = "manancodes.dev@gmail.com";
export const profiles = {
  LinkedIn: "https://www.linkedin.com/in/manancodes",
  GitHub: "https://github.com/manancodes",
};

export const career = [
  [
    "2024 – Present",
    "Independent Software Consultant",
    "Project-based engagements",
    [
      "Owned the frontend for workouts, training programs and coach check-ins across both Areela apps for ME24 Limited.",
      "Led the React Native and Expo upgrade for both apps.",
      "Restored iOS and Android publishing for a legacy app.",
    ],
  ],
  [
    "2022 – 2025",
    "Akivna Technologies",
    "Software Developer · Full-time, then contract",
    [
      "Built CNH Industrial’s offline telemetry pipeline to decode baler readings and preserve job totals across disconnections.",
      "Joined Makro PRO’s Assisted Sales team as its first developer alongside the tech lead.",
      "Implemented delegated purchasing and order tracking across customer accounts.",
    ],
  ],
  [
    "2019 – 2022",
    "goHarness",
    "Full-Stack Developer / Associate Experience Technology L2",
    [
      "Led teams of 3–6 engineers across 5+ projects.",
      "Ran two full-stack bootcamps for Xceedance employees.",
      "Built React storefronts for Colgate India and KitchenAid Singapore through Publicis Sapient.",
    ],
  ],
] as const;
export const additional = [
  [
    "Travel platform migration",
    "Independent consulting",
    "I migrated a React site to Next.js in two weeks, enabling server rendering and improving Lighthouse scores by 40%.",
  ],
  [
    "Guardrail AI",
    "Independent consulting",
    "I managed development of a tool that fact-checks and validates responses from ChatGPT and Gemini.",
  ],
  [
    "Colgate India",
    "goHarness via Publicis Sapient",
    "Developed a B2B wholesale ordering portal in React for Colgate India.",
  ],
  [
    "KitchenAid Singapore",
    "goHarness via Publicis Sapient",
    "Developed the React storefront for KitchenAid’s Singapore e-commerce business.",
  ],
] as const;
export const skills = [
  [
    "Frontend & mobile",
    "React, React Native, Next.js, Expo, TypeScript, JavaScript, Redux, Tailwind CSS",
  ],
  ["Backend & data", "REST APIs, GraphQL, NestJS, Firebase, WatermelonDB"],
  [
    "Architecture & integrations",
    "Monorepos, microfrontends, offline-first architecture, Bluetooth Low Energy (BLE), CAN Bus, native mobile integrations",
  ],
] as const;

type Project = {
  slug: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  stack: string;
  flow: string[];
  sections: [string, string][];
};
export const projects = [
  {
    slug: "cnh-industrial",
    name: "CNH Industrial",
    category: "Agricultural IoT",
    role: "Software Developer at Akivna Technologies",
    stack: "React Native · BLE · CAN Bus · WatermelonDB",
    summary:
      "For Case IH and New Holland, I developed an offline-first React Native app that decodes live machine telemetry. My BLE simulator enabled hardware-independent testing and avoided an estimated $10,000 in equipment and shipping costs.",
    flow: [
      "Baler CAN Bus",
      "BLE stream",
      "Rebuild & decode",
      "Local job totals",
      "Live display",
    ],
    sections: [
      [
        "Preserving production totals across interruptions",
        "Case IH and New Holland needed accurate per-bale measurements for job management and invoicing. A live reading alone could not account for work completed before a pause or disconnection. I developed the React Native application and its multi-brand builds around a persistent job history.",
      ],
      [
        "Reconstructing fragmented CAN frames",
        "I implemented continuous background collection over Bluetooth Low Energy on iOS and Android, including automatic reconnection. A single CAN Bus frame could span multiple Bluetooth messages. I reassembled the fragments before decoding the binary payload into machine readings.",
      ],
      [
        "Separating ingestion from rendering",
        "Processing every reading was essential for accurate totals. Rendering every reading would couple screen updates to the machine’s transmission rate. I separated telemetry processing from UI refreshes and persisted job state, readings and aggregates in WatermelonDB. Operators could resume interrupted jobs offline with earlier production totals intact.",
      ],
      [
        "Repeatable tests without physical machinery",
        "I built a BLE peripheral simulator that replayed recorded CAN Bus logs through the app’s Bluetooth integration. Engineers could reproduce a sequence of readings without access to a baler. The team estimated that this approach avoided $10,000 in equipment and international shipping costs.",
      ],
    ],
  },
  {
    slug: "areela",
    name: "Areela",
    category: "AI fitness & coaching",
    role: "Independent Software Consultant for ME24 Limited",
    stack: "React Native · Expo · TypeScript · npm Workspaces",
    summary:
      "I owned the frontend for workouts, training programs and coach check-ins across two production React Native apps. I integrated AI-generated plans and wearable data, then led a coordinated upgrade of the shared native stack.",
    flow: [
      "Client API",
      "Client metrics",
      "Shared dashboard",
      "Coach metrics",
      "Coach API",
    ],
    sections: [
      [
        "Frontend ownership across two production apps",
        "Areela delivers training programs to athletes. Areela for Coach gives coaches a way to review progress and respond asynchronously. I owned the frontend implementation of workouts, programs and check-ins in both apps, including integration with wearable devices and AI-generated training plans.",
      ],
      [
        "A shared dashboard across distinct API contracts",
        "The two APIs represented the same training metrics differently. Duplicating the dashboard would have required parallel changes to every visualization. I extracted reusable components into our npm Workspaces monorepo and kept the API-specific handling within each app.",
      ],
      [
        "Asynchronous coaching and media capture",
        "Coaches needed to reference a script while recording feedback. I implemented a custom audio and video teleprompter with adjustable type size and scroll speed, then integrated recording, upload and playback with the existing media APIs.",
      ],
      [
        "Adaptive native navigation",
        "Changes in device configuration exposed navigation stack issues and memory leaks. I replaced the affected custom navigation logic, adapted native headers, toolbars and bottom sheets across orientations, and resolved leaks in both apps.",
      ],
      [
        "Coordinating a monorepo migration",
        "I led the upgrade from Expo SDK 54 to 58 and React Native 0.81 to 0.88. Both apps shared framework dependencies, but each had its own native integration surface. I resolved build and integration regressions across both targets.",
      ],
    ],
  },
  {
    slug: "makro-pro",
    name: "Makro PRO",
    category: "Enterprise commerce",
    role: "Contract Software Developer at Akivna Technologies",
    stack: "Next.js · TypeScript · GraphQL · NextAuth · NestJS",
    summary:
      "I joined Assisted Sales as the first developer alongside the tech lead. I implemented authentication, customer onboarding, delegated purchasing and unified order tracking for representatives managing multiple accounts.",
    flow: ["Sign in", "Select customer", "Place order", "Track all orders"],
    sections: [
      [
        "Extending an enterprise commerce platform",
        "I contributed features and fixes to Makro PRO’s Next.js and GraphQL microfrontends and supported NestJS API development. Alongside that work, I joined the new Assisted Sales platform at its inception. Its central constraint was that one authenticated sales representative could act for several assigned customers.",
      ],
      [
        "Delegated access without shared credentials",
        "I implemented representative authentication and delegated purchasing. Representatives signed in with their own credentials and selected an assigned customer before placing an order. The workflow kept the representative’s identity separate from the customer account used for the purchase.",
      ],
      [
        "Reusing storefront components selectively",
        "Existing commerce components covered interactions common to both products. For workflows specific to Assisted Sales, I developed dedicated modules for onboarding customers and ordering on their behalf.",
      ],
      [
        "Reconciling two account scopes",
        "A purchase belongs to one customer, while a sales representative needs visibility across all assigned customers. I implemented a unified order view that let representatives follow up across accounts without switching customer context for each lookup.",
      ],
    ],
  },
] satisfies Project[];
export type Study = (typeof projects)[number];
