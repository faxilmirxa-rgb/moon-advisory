export const BLOG_POSTS = [
  {
    slug: "the-cost-of-a-fragmented-stack",
    title: "The Cost of a Fragmented Stack",
    tag: "Operations",
    date: "2026-06-02",
    readTime: "6 min",
    excerpt:
      "Every disconnected tool is a small tax on decision speed. Here's how we quantify the drag before we ever propose a fix.",
    content: [
      "Most organizations don't lack data — they lack a single place to trust it. Each additional tool a team adopts solves a narrow problem while quietly adding a reconciliation cost somewhere else: a spreadsheet that re-derives a number the CRM already has, a dashboard that disagrees with finance by a few percentage points nobody has time to explain.",
      "Before we recommend any change, we measure this drag directly. We sit with the people doing the reconciling and time it. We trace a single metric — revenue, churn, utilization — across every system that claims to report it, and we write down where the numbers diverge and why.",
      "The output isn't a diagram of your architecture. It's a number: hours per week spent reconciling, and a ranked list of where consolidation would return the most time. That number is what makes the case for change, not our opinion of your tools.",
    ],
  },
  {
    slug: "why-unified-intelligence-beats-more-dashboards",
    title: "Why Unified Intelligence Beats More Dashboards",
    tag: "Strategy",
    date: "2026-05-14",
    readTime: "5 min",
    excerpt:
      "Adding another dashboard rarely fixes a visibility problem — it just gives the confusion a new home. What actually closes the gap.",
    content: [
      "When leadership says they lack visibility, the instinct is to build a dashboard. But a dashboard is a view, not a source of truth — and if the underlying data is fragmented, the dashboard just renders the fragmentation more attractively.",
      "Unified intelligence means the metric is computed once, in one place, and every view — board deck, ops dashboard, weekly digest — reads from that single computation. It sounds obvious. It's rarely how systems actually get built, because each tool arrives to solve its own problem in isolation.",
      "Our engagements start by identifying the handful of numbers that actually drive decisions, and building the plumbing so those numbers have exactly one definition across the business. Everything else is downstream of that.",
    ],
  },
  {
    slug: "the-moon-method-in-six-weeks",
    title: "The Moon Method, in Six Weeks",
    tag: "Method",
    date: "2026-04-22",
    readTime: "7 min",
    excerpt:
      "A practical walkthrough of how a typical engagement moves from diagnostic to a working system, and what changes at each stage.",
    content: [
      "Week one is entirely diagnostic. We don't propose anything — we sit with the teams closest to the problem and trace how work actually moves, as opposed to how the org chart says it moves.",
      "Weeks two and three are where the design takes shape: a small number of decisions get made about what the single source of truth is for each key metric, and what has to be retired or connected to get there.",
      "The remaining weeks are build and handoff. We work in the client's own stack wherever possible, so the system doesn't depend on us to keep running. By week six, the team owns it — our job is to make ourselves unnecessary as quickly as we can.",
    ],
  },
  {
    slug: "reading-a-p-and-l-for-hidden-leverage",
    title: "Reading a P&L for Hidden Leverage",
    tag: "Strategy",
    date: "2026-03-09",
    readTime: "4 min",
    excerpt:
      "The line items that don't move quarter to quarter are usually where the largest untapped leverage is sitting.",
    content: [
      "Everyone scrutinizes the line items that swing. Fewer people scrutinize the ones that stay flat — a support cost, a churn rate, a fulfillment margin — because flat reads as stable, not as stuck.",
      "Flat is often a sign that nobody owns the number closely enough to move it. Those are usually the highest-leverage places to start, because the fix tends to be organizational — clarifying ownership and instrumentation — rather than a hard operational overhaul.",
      "We look for these quiet line items first. They're less exciting than a growth initiative, but they're frequently cheaper to fix and faster to show a return.",
    ],
  },
];
