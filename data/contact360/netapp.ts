import { Contact360Data } from '@/types/contact360';

export const netappContact360Data: Record<string, Contact360Data> = {
  'na-001': {
    contactId: 'na-001',
    disc: {
      primary: 'D',
      scores: { D: 88, I: 62, S: 35, C: 48 },
      description:
        'George is a high-D executive who drives results through decisive action and clear accountability. He has little patience for ambiguity and expects direct, outcome-oriented communication from all vendors.',
      communicationStyle:
        'Bottom-line first. Lead with impact metrics and ROI. Keep meetings short and decision-focused. Avoid lengthy preambles or process detail unless explicitly asked.',
      traits: [
        'Results-oriented and impatient with slow progress',
        'Challenges assumptions and expects data-backed positions',
        'Sets high standards and holds teams accountable',
        'Comfortable with risk when the upside is clear',
      ],
      engagementTips: [
        'Open every interaction with a concise value statement—what has changed, what is at stake, and what you need from him',
        'Anticipate his objections and answer them preemptively rather than waiting to be challenged',
        'Offer two or three concrete options rather than open-ended questions; he decides faster when choices are framed',
        'Follow every meeting with a one-paragraph written summary of decisions and next steps within the same business day',
      ],
    },
    interactions: [
      {
        id: 'na-001-int-001',
        type: 'meeting',
        date: '2026-01-14T10:00:00Z',
        subject: 'Aviso QBR — NetApp Strategic Alignment',
        summary:
          'George attended the Q1 QBR kick-off. He endorsed the revenue-intelligence expansion and asked the team to quantify forecast accuracy improvements by next quarter.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['George Kurian', 'Raghavendra KV', 'Cesar Cernuda'],
        snippet:
          '"If the forecast accuracy numbers hold at 94%, I want this rolled out to the full field by H2. Make it happen."',
      },
      {
        id: 'na-001-int-002',
        type: 'email',
        date: '2026-01-28T08:15:00Z',
        subject: 'RE: Board prep — revenue forecast package',
        summary:
          'George forwarded the Aviso forecast summary to his CFO ahead of the board meeting, indicating strong internal sponsorship.',
        sentiment: 'positive',
        sentimentScore: 78,
        snippet:
          '"Sharing this with Mikey — the forecast confidence intervals are exactly what the board has been asking for."',
      },
      {
        id: 'na-001-int-003',
        type: 'call',
        date: '2026-02-19T17:00:00Z',
        subject: 'Cloud business forecast review',
        summary:
          'Brief 15-minute call where George requested a dedicated cloud-segment forecast view. He expressed satisfaction with accuracy but wants deeper segment granularity.',
        sentiment: 'positive',
        sentimentScore: 75,
        participants: ['George Kurian', 'Raghavendra KV'],
        snippet:
          '"Cloud is our growth engine. I need the forecast broken out—total NetApp numbers aren\'t enough at this point."',
      },
      {
        id: 'na-001-int-004',
        type: 'meeting',
        date: '2026-03-10T14:00:00Z',
        subject: 'EBC — AI-Driven Sales Transformation',
        summary:
          'George participated in an executive briefing on AI-driven sales transformation. He was engaged throughout and committed to a pilot of the deal-risk scoring module.',
        sentiment: 'positive',
        sentimentScore: 85,
        participants: ['George Kurian', 'Mike Berry', 'Raghavendra KV'],
        snippet:
          '"Deal-risk scoring is the piece I care about most. Show me it works at scale and we will expand the contract."',
      },
      {
        id: 'na-001-int-005',
        type: 'email',
        date: '2026-04-02T09:30:00Z',
        subject: 'H2 planning — vendor consolidation list',
        summary:
          'George\'s EA forwarded a note requesting Aviso provide its H2 roadmap before the April 15 vendor review. Positive signal—Aviso is on the strategic list.',
        sentiment: 'positive',
        sentimentScore: 72,
        snippet:
          '"Please have your H2 roadmap and pricing options ready for April 15. George wants Aviso included in the strategic review."',
      },
    ],
    linkedin: {
      headline: 'CEO at NetApp | Cloud, AI & Data Infrastructure',
      connections: 8700,
      experience: [
        { title: 'Chief Executive Officer', company: 'NetApp', duration: '2015 – Present' },
        {
          title: 'EVP & General Manager, Data Center Solutions',
          company: 'NetApp',
          duration: '2011 – 2015',
        },
        {
          title: 'VP Product Management',
          company: 'Cisco Systems',
          duration: '2002 – 2011',
        },
      ],
      recentPosts: [
        {
          date: '2026-03-28T00:00:00Z',
          text: 'Intelligent data infrastructure is the foundation every AI workload requires. Proud of what the NetApp team has built—and where we are headed in 2026.',
          likes: 1840,
          comments: 214,
        },
        {
          date: '2026-02-12T00:00:00Z',
          text: 'Cloud adoption is accelerating, but complexity is too. Our job is to make that complexity invisible to our customers.',
          likes: 1350,
          comments: 178,
        },
        {
          date: '2026-01-05T00:00:00Z',
          text: 'Excited to kick off 2026 with a sharper focus on AI-ready infrastructure and helping our customers modernize faster.',
          likes: 2100,
          comments: 310,
        },
      ],
      skills: ['Cloud Strategy', 'Enterprise Technology', 'P&L Leadership', 'Board Governance', 'AI Infrastructure'],
      mutualConnections: 12,
    },
    riskSignals: [
      {
        severity: 'low',
        signal: 'Requested cloud-segment forecast granularity not yet delivered; follow-up overdue by 10 days',
        date: '2026-03-01T00:00:00Z',
        source: 'call',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Your Q3 board prep is coming up—would a one-page forecast confidence summary be useful to share with the board ahead of that?',
        'You mentioned the cloud business is the growth engine. How is the field feeling about the new cloud GTM motion heading into H2?',
        'We have been seeing peers use deal-risk scoring to shorten close cycles by ~15%—happy to share a benchmark benchmark comparison before the April vendor review.',
      ],
      followUpActions: [
        {
          action: 'Deliver the cloud-segment forecast breakdown George requested on the February 19 call',
          urgency: 'high',
        },
        {
          action: 'Prepare H2 roadmap and pricing options document for the April 15 vendor strategic review',
          urgency: 'high',
        },
        {
          action: 'Schedule deal-risk scoring pilot scoping call with George and Mike Berry',
          urgency: 'medium',
        },
        {
          action: 'Send one-page board-prep forecast summary ahead of Q3 board date',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'George holds an MBA from Harvard Business School and a BS in Electrical Engineering from IIT Delhi.',
        'He was recognized in Fortune\'s "World\'s 50 Greatest Leaders" list.',
        'George is an avid golfer and has spoken publicly about the parallels between golf course strategy and enterprise decision-making.',
      ],
      talkingPoints: [
        'AI-ready data infrastructure as a competitive moat for NetApp customers',
        'Revenue forecast accuracy as a board-level governance metric, not just a sales tool',
        'H2 expansion of Aviso\'s deal-risk module across the full field organization',
        'Cloud segment revenue trajectory and how Aviso can surface early warning signals',
      ],
    },
  },

  'na-002': {
    contactId: 'na-002',
    disc: {
      primary: 'S',
      scores: { D: 52, I: 68, S: 80, C: 55 },
      description:
        'Mike is a steady, collaborative champion who builds consensus before moving. He values relationships, operational reliability, and predictable outcomes. He actively promotes Aviso internally and shields the initiative from organizational friction.',
      communicationStyle:
        'Warm and consultative. Mike responds well to check-ins that show you care about his team\'s success, not just the deal. Use stories and concrete examples over abstract frameworks.',
      traits: [
        'Loyal to relationships and proven partners',
        'Methodical—prefers to socialize decisions broadly before committing',
        'Strong internal influencer who rallies teams behind initiatives he believes in',
        'Dislikes surprises; appreciates consistent, proactive communication',
      ],
      engagementTips: [
        'Brief him before any executive-level meeting so he can prepare and position Aviso favorably to peers',
        'Celebrate quick wins with him—he will amplify them internally',
        'Offer operational metrics (adoption rates, time-to-value) alongside revenue outcomes; he needs both to keep stakeholders aligned',
        'Ask about his team\'s challenges first; he sees vendors as partners, not vendors',
      ],
    },
    interactions: [
      {
        id: 'na-002-int-001',
        type: 'meeting',
        date: '2026-01-08T11:00:00Z',
        subject: 'Aviso onboarding review — ops readiness',
        summary:
          'Mike led a detailed ops readiness review. He identified three integration gaps with Salesforce and committed to assigning a dedicated IT resource to resolve them within two weeks.',
        sentiment: 'positive',
        sentimentScore: 80,
        participants: ['Mike Berry', 'Raghavendra KV', 'Aimee Cardwell'],
        snippet:
          '"We have to get the Salesforce sync right before we roll this out more broadly. I will pull in IT—this is a priority for me."',
      },
      {
        id: 'na-002-int-002',
        type: 'call',
        date: '2026-01-22T15:30:00Z',
        subject: 'Weekly sync — adoption progress update',
        summary:
          'Mike shared that field adoption in the Americas West region had reached 71%. He flagged concerns about manager dashboard usability and requested a UX walkthrough for frontline managers.',
        sentiment: 'positive',
        sentimentScore: 76,
        participants: ['Mike Berry', 'Raghavendra KV'],
        snippet:
          '"The reps love it but the managers are struggling with the dashboard. Can we get a quick walk-through session scheduled this week?"',
      },
      {
        id: 'na-002-int-003',
        type: 'email',
        date: '2026-02-10T09:00:00Z',
        subject: 'Intro — connecting you with the APAC ops lead',
        summary:
          'Mike proactively made an introduction to the APAC operations lead, expanding Aviso\'s footprint opportunity. Clear champion behavior.',
        sentiment: 'positive',
        sentimentScore: 88,
        snippet:
          '"Looping in Priya—she is running the APAC ops build-out and I think Aviso could add a lot of value there. Happy to join the intro call."',
      },
      {
        id: 'na-002-int-004',
        type: 'meeting',
        date: '2026-02-27T13:00:00Z',
        subject: 'Forecast accuracy deep-dive — ops & finance alignment',
        summary:
          'Mike co-facilitated a session with finance to align on forecast accuracy definitions. He advocated for Aviso\'s methodology over the legacy manual process.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Mike Berry', 'Karan Dhillon', 'Raghavendra KV'],
        snippet:
          '"The Aviso methodology is more rigorous than what we have been doing manually. I want us to adopt this as the standard."',
      },
      {
        id: 'na-002-int-005',
        type: 'call',
        date: '2026-03-18T16:00:00Z',
        subject: 'Renewal preparation — multi-year discussion',
        summary:
          'Mike opened the multi-year renewal conversation, expressing intent to expand scope. He wants a 3-year agreement with APAC coverage included.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['Mike Berry', 'Raghavendra KV'],
        snippet:
          '"Let\'s talk about a three-year deal. I want APAC in scope from day one—not added on later."',
      },
      {
        id: 'na-002-int-006',
        type: 'email',
        date: '2026-04-01T10:45:00Z',
        subject: 'Manager training sessions — scheduling request',
        summary:
          'Mike followed up on the manager dashboard training, requesting three 90-minute sessions across time zones. He is personally joining the EMEA session.',
        sentiment: 'positive',
        sentimentScore: 79,
        snippet:
          '"I will join the EMEA session myself. Showing up for this is important—I want the team to see leadership is behind it."',
      },
      {
        id: 'na-002-int-007',
        type: 'meeting',
        date: '2026-04-08T09:00:00Z',
        subject: 'Q2 business review — revenue operations',
        summary:
          'Mike presented Q2 revenue operations results, attributing a 6-point improvement in forecast accuracy to Aviso. He requested a case study for internal comms.',
        sentiment: 'positive',
        sentimentScore: 90,
        participants: ['Mike Berry', 'Raghavendra KV', 'Karan Dhillon'],
        snippet:
          '"Six points of forecast accuracy improvement in one quarter—that is real. Can we turn this into an internal case study for the leadership team?"',
      },
    ],
    linkedin: {
      headline: 'President & COO at NetApp | Driving Operational Excellence at Scale',
      connections: 6200,
      experience: [
        { title: 'President & Chief Operating Officer', company: 'NetApp', duration: '2019 – Present' },
        { title: 'EVP Worldwide Field Operations', company: 'NetApp', duration: '2014 – 2019' },
        { title: 'VP Americas Sales', company: 'EMC Corporation', duration: '2008 – 2014' },
      ],
      recentPosts: [
        {
          date: '2026-04-05T00:00:00Z',
          text: 'Operational discipline isn\'t just about efficiency—it\'s about creating the conditions for your team to do their best work. Proud of the NetApp ops team for another strong quarter.',
          likes: 920,
          comments: 88,
        },
        {
          date: '2026-02-20T00:00:00Z',
          text: 'Forecast accuracy has always been a lagging indicator in most sales orgs. What if it became a leading one? That is the transformation we are building at NetApp.',
          likes: 1140,
          comments: 132,
        },
        {
          date: '2026-01-10T00:00:00Z',
          text: 'The best partnerships are built on shared accountability. Looking forward to the year ahead with the vendors who are truly invested in our success.',
          likes: 780,
          comments: 74,
        },
      ],
      skills: [
        'Revenue Operations',
        'Sales Enablement',
        'Operational Transformation',
        'Cross-functional Alignment',
        'P&L Management',
      ],
      mutualConnections: 18,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You mentioned wanting an internal case study from the Q2 results—happy to draft a version for you to edit and share with leadership.',
        'As we think about the APAC expansion in the 3-year deal, what does a successful year-one look like operationally for your team?',
        'The EMEA manager training sessions are scheduled—is there specific messaging you want reinforced that would help with internal buy-in?',
      ],
      followUpActions: [
        {
          action: 'Draft internal case study documenting the 6-point forecast accuracy improvement for Mike to share with leadership',
          urgency: 'high',
        },
        {
          action: 'Schedule three manager training sessions across Americas, EMEA, and APAC time zones',
          urgency: 'high',
        },
        {
          action: 'Prepare 3-year renewal proposal with APAC coverage included from day one',
          urgency: 'medium',
        },
        {
          action: 'Coordinate intro call with APAC ops lead Priya that Mike facilitated',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Mike has run two marathons in the past three years, regularly citing endurance sports as an analogy for sustained operational execution.',
        'He holds a degree in Industrial Engineering and an MBA from Kellogg School of Management.',
        'Mike is a board member of a nonprofit focused on STEM education access in underserved communities.',
      ],
      talkingPoints: [
        'Forecast accuracy as a board-level metric that validates the ROI of Aviso at the executive level',
        'APAC expansion scope and operational prerequisites for a successful rollout',
        'Manager adoption and dashboard usability improvements planned in the Q3 product roadmap',
        '3-year partnership structure and joint success milestones',
      ],
    },
  },

  'na-003': {
    contactId: 'na-003',
    disc: {
      primary: 'I',
      scores: { D: 71, I: 85, S: 42, C: 38 },
      description:
        'Cesar is an energetic, relationship-driven sales leader who builds coalitions and generates excitement around strategic initiatives. He leads through inspiration and personal credibility, and has become increasingly vocal about Aviso\'s value within the field organization.',
      communicationStyle:
        'Conversational and story-driven. Cesar responds to enthusiasm and vision. Bring data to support the story, but lead with narrative. He appreciates being recognized and involved in co-creation.',
      traits: [
        'High energy and optimistic; energizes those around him',
        'Builds personal relationships across the field organization at scale',
        'Persuasive storyteller who translates strategy into field motivation',
        'Competitive—responds well to benchmarks and peer comparisons',
      ],
      engagementTips: [
        'Share customer success stories and competitive win data that he can re-tell to his team',
        'Involve him as a visible champion in Aviso communications—he enjoys the recognition',
        'Use visually engaging materials; he is influenced by presentation quality',
        'Connect on LinkedIn content—he is active and notices engagement on his posts',
      ],
    },
    interactions: [
      {
        id: 'na-003-int-001',
        type: 'meeting',
        date: '2026-01-06T09:30:00Z',
        subject: 'Sales kick-off alignment — Aviso integration strategy',
        summary:
          'Cesar hosted an alignment meeting ahead of the field sales kick-off. He outlined how Aviso would be positioned as a core productivity platform for FY26 and asked for field-ready demo materials.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Cesar Cernuda', 'Raghavendra KV', 'Mike Berry'],
        snippet:
          '"I want the field to see Aviso as their co-pilot, not another tool. Help me make that message land at SKO."',
      },
      {
        id: 'na-003-int-002',
        type: 'call',
        date: '2026-01-15T14:00:00Z',
        subject: 'SKO preparation — messaging review',
        summary:
          'Reviewed SKO presentation messaging. Cesar personally rewrote two slides to make them more field-friendly. Strong ownership signal.',
        sentiment: 'positive',
        sentimentScore: 87,
        participants: ['Cesar Cernuda', 'Raghavendra KV'],
        snippet:
          '"Let me take a crack at this slide—I know exactly how my AEs think and this framing won\'t land. I\'ll send you a revision."',
      },
      {
        id: 'na-003-int-003',
        type: 'meeting',
        date: '2026-01-28T11:00:00Z',
        subject: 'APAC field leadership forum',
        summary:
          'Cesar introduced Aviso to APAC field leaders and publicly endorsed the platform in front of 40+ regional VPs. High-visibility champion moment.',
        sentiment: 'positive',
        sentimentScore: 92,
        participants: ['Cesar Cernuda', 'Raghavendra KV', 'APAC field leads'],
        snippet:
          '"I have used a lot of tools in 25 years of sales. Aviso is the first one that actually changes how I run my forecast calls."',
      },
      {
        id: 'na-003-int-004',
        type: 'email',
        date: '2026-02-14T08:30:00Z',
        subject: 'Partner org Aviso rollout — your thoughts?',
        summary:
          'Cesar proactively inquired about expanding Aviso to partner-facing teams, suggesting the channel sales organization as a logical next expansion.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet:
          '"Have you thought about channel? Our partner org is the same size as direct. If this works for direct, it should work there too."',
      },
      {
        id: 'na-003-int-005',
        type: 'call',
        date: '2026-03-03T16:30:00Z',
        subject: 'QBR — Americas field performance',
        summary:
          'Cesar shared that deal velocity in Americas improved by 12% in Q1. He attributed part of the improvement to Aviso\'s deal-risk alerts and asked for a benchmark report.',
        sentiment: 'positive',
        sentimentScore: 85,
        participants: ['Cesar Cernuda', 'Raghavendra KV'],
        snippet:
          '"Twelve percent improvement in deal velocity. My team is talking about it. I need a benchmark to show it\'s not just our patch."',
      },
      {
        id: 'na-003-int-006',
        type: 'meeting',
        date: '2026-03-19T10:00:00Z',
        subject: 'Partner org expansion scoping',
        summary:
          'Scoping session for expanding Aviso to the channel partner organization. Cesar committed executive sponsorship and proposed a 90-day pilot.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Cesar Cernuda', 'Raghavendra KV', 'Channel Ops lead'],
        snippet:
          '"Ninety days, three regions, full access. If the numbers hold, I will personally present the case to George."',
      },
      {
        id: 'na-003-int-007',
        type: 'email',
        date: '2026-04-05T07:45:00Z',
        subject: 'LinkedIn post — tagging Aviso',
        summary:
          'Cesar published a LinkedIn post praising AI-driven sales productivity and tagged Aviso. The post generated significant engagement across the NetApp field community.',
        sentiment: 'positive',
        sentimentScore: 90,
        snippet:
          '"Sharing this publicly because I believe it—the teams using AI-assisted forecasting are simply closing faster. Full stop."',
      },
    ],
    linkedin: {
      headline: 'President, Global Field & Partners at NetApp | Passionate about People, Revenue & Transformation',
      connections: 12400,
      experience: [
        {
          title: 'President, Global Field & Partners',
          company: 'NetApp',
          duration: '2020 – Present',
        },
        {
          title: 'President, Global Partner Solutions',
          company: 'Microsoft',
          duration: '2014 – 2020',
        },
        { title: 'VP Worldwide Partners', company: 'HP', duration: '2009 – 2014' },
      ],
      recentPosts: [
        {
          date: '2026-04-05T00:00:00Z',
          text: 'Teams using AI-assisted forecasting are closing faster. Not because of the tool—because of the clarity it gives managers to coach in real time. The field leaders who embrace this will pull ahead.',
          likes: 2340,
          comments: 287,
        },
        {
          date: '2026-02-28T00:00:00Z',
          text: '12% improvement in deal velocity in Americas this quarter. The data does not lie. Excited to share more at our next field all-hands.',
          likes: 1880,
          comments: 215,
        },
        {
          date: '2026-01-27T00:00:00Z',
          text: 'APAC field leaders are hungry. Best energy I have felt from this group in years. Big things coming from the region in 2026.',
          likes: 1550,
          comments: 172,
        },
      ],
      skills: [
        'Field Sales Leadership',
        'Partner Ecosystems',
        'Revenue Growth',
        'Sales Transformation',
        'Executive Presence',
      ],
      mutualConnections: 31,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your LinkedIn post on AI-assisted forecasting went viral in the field community—would you be open to co-authoring a thought leadership piece on this for the next field all-hands?',
        'You mentioned presenting the channel pilot case to George if the numbers hold—what specific metrics would make that case bulletproof for you?',
        'The APAC field introduction you hosted in January has opened doors—have you seen any informal conversations happening regionally since then?',
      ],
      followUpActions: [
        {
          action: 'Deliver peer benchmark report on deal velocity improvements for Cesar to use in internal communications',
          urgency: 'high',
        },
        {
          action: 'Finalize 90-day channel partner pilot plan with success metrics and regional scope',
          urgency: 'high',
        },
        {
          action: 'Co-author a field thought leadership piece with Cesar for use in the next all-hands',
          urgency: 'medium',
        },
        {
          action: 'Prepare an executive summary of channel pilot results format for Cesar to present to George',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Cesar was born in Mexico and is fluent in Spanish, English, and Portuguese—making him exceptionally effective in Latin American market development.',
        'He is a frequent speaker at Dreamforce and Microsoft Inspire, and has over 12,000 LinkedIn followers.',
        'Cesar played semi-professional football (soccer) in his youth and continues to coach youth leagues on weekends.',
      ],
      talkingPoints: [
        'Channel partner org expansion pilot—90-day plan, success metrics, and regional rollout sequencing',
        'Deal velocity benchmark data that quantifies Aviso\'s impact relative to industry peers',
        'Recognition of Cesar\'s public advocacy and how Aviso can support his thought leadership profile',
        'APAC and EMEA field adoption momentum and what is needed to sustain the trajectory',
      ],
    },
  },

  'na-004': {
    contactId: 'na-004',
    disc: {
      primary: 'C',
      scores: { D: 58, I: 32, S: 45, C: 82 },
      description:
        'Jeff is a detail-oriented, analytically rigorous engineering leader whose enthusiasm for Aviso has cooled noticeably since Q4. He is skeptical of systems that lack technical transparency and has raised concerns about data pipeline reliability in recent interactions.',
      communicationStyle:
        'Technical and precise. Jeff expects thorough documentation, reproducible data, and honest communication about system limitations. He distrusts oversimplification and will probe aggressively for gaps.',
      traits: [
        'Highly analytical; evaluates vendor claims with engineering rigor',
        'Skeptical of black-box systems without transparent logic',
        'Thorough in diligence—reviews documentation before conversations',
        'Expects vendors to proactively surface issues rather than waiting to be asked',
      ],
      engagementTips: [
        'Bring detailed technical documentation to every interaction—never high-level slides',
        'Acknowledge known limitations before he surfaces them; he respects honesty more than polish',
        'Involve his engineering team early in integration discussions; he feels respected when his team is included',
        'Follow up with written summaries that include technical specifications, not just business outcomes',
      ],
    },
    interactions: [
      {
        id: 'na-004-int-001',
        type: 'meeting',
        date: '2026-01-20T14:00:00Z',
        subject: 'Data pipeline architecture review',
        summary:
          'Jeff led a detailed architecture review. He expressed concern about the latency in the Salesforce data sync and requested SLA documentation for the ingestion pipeline.',
        sentiment: 'neutral',
        sentimentScore: 50,
        participants: ['Jeff Baxter', 'Raghavendra KV', 'Aimee Cardwell'],
        snippet:
          '"I need to understand the SLA before I can endorse this to my team. What is the guaranteed ingestion latency under peak load?"',
      },
      {
        id: 'na-004-int-002',
        type: 'email',
        date: '2026-02-05T11:20:00Z',
        subject: 'RE: Data sync latency issue — ticket #4412',
        summary:
          'Jeff escalated a data sync latency issue that had persisted for 72 hours without resolution. Tone was noticeably more curt than prior communications.',
        sentiment: 'negative',
        sentimentScore: 28,
        snippet:
          '"This has been open for 72 hours. If this is the SLA we are operating under, I need to escalate this to Mike."',
      },
      {
        id: 'na-004-int-003',
        type: 'call',
        date: '2026-02-18T10:00:00Z',
        subject: 'Escalation resolution call',
        summary:
          'Resolved the latency issue; Jeff acknowledged the fix but remained guarded. He requested a post-mortem document and a revised SLA commitment.',
        sentiment: 'neutral',
        sentimentScore: 48,
        participants: ['Jeff Baxter', 'Raghavendra KV', 'Aviso engineering'],
        snippet:
          '"Fine, the fix works. But I want a post-mortem in writing by end of week and an SLA that means something going forward."',
      },
      {
        id: 'na-004-int-004',
        type: 'email',
        date: '2026-03-12T09:45:00Z',
        subject: 'Technical documentation request — ML model transparency',
        summary:
          'Jeff formally requested documentation on Aviso\'s forecasting model inputs, feature weights, and drift detection methodology. A signal that he is conducting a deeper technical evaluation.',
        sentiment: 'neutral',
        sentimentScore: 42,
        snippet:
          '"Before the H2 expansion review, I want to understand what is inside the model. A black box at this scale is not acceptable to me."',
      },
      {
        id: 'na-004-int-005',
        type: 'meeting',
        date: '2026-04-03T15:00:00Z',
        subject: 'Model transparency deep-dive',
        summary:
          'Delivered the ML model documentation. Jeff asked detailed questions about feature engineering and was partially satisfied, but flagged that drift detection methodology still needs clarification.',
        sentiment: 'neutral',
        sentimentScore: 52,
        participants: ['Jeff Baxter', 'Raghavendra KV', 'Aviso data science lead'],
        snippet:
          '"The feature documentation is better than I expected. But I still do not understand how you detect and respond to model drift in production."',
      },
    ],
    linkedin: {
      headline: 'SVP Engineering at NetApp | Cloud-Native Systems, Data Infrastructure & AI/ML',
      connections: 3800,
      experience: [
        { title: 'SVP Engineering', company: 'NetApp', duration: '2018 – Present' },
        { title: 'VP Platform Engineering', company: 'Pure Storage', duration: '2013 – 2018' },
        { title: 'Principal Engineer', company: 'Sun Microsystems', duration: '2004 – 2013' },
      ],
      recentPosts: [
        {
          date: '2026-03-22T00:00:00Z',
          text: 'Model interpretability is not a nice-to-have—it is a requirement for any AI system operating at enterprise scale. The vendors who understand this will win.',
          likes: 640,
          comments: 91,
        },
        {
          date: '2026-02-08T00:00:00Z',
          text: 'Data quality is the most underrated problem in enterprise AI. You can have the best model in the world; if your data is stale or inconsistent, your predictions are garbage.',
          likes: 890,
          comments: 112,
        },
      ],
      skills: [
        'Distributed Systems',
        'Machine Learning Infrastructure',
        'Cloud-Native Architecture',
        'Data Engineering',
        'Technical Program Management',
      ],
      mutualConnections: 7,
    },
    riskSignals: [
      {
        severity: 'high',
        signal: 'Jeff escalated a 72-hour data sync latency issue to Mike Berry and flagged concerns about SLA reliability',
        date: '2026-02-05T00:00:00Z',
        source: 'email',
      },
      {
        severity: 'medium',
        signal: 'Requested formal ML model transparency documentation ahead of H2 expansion review—signal of deeper technical scrutiny',
        date: '2026-03-12T00:00:00Z',
        source: 'email',
      },
      {
        severity: 'medium',
        signal: 'Model drift detection methodology remains unresolved after the April 3 deep-dive; Jeff is still partially unsatisfied',
        date: '2026-04-03T00:00:00Z',
        source: 'meeting',
      },
    ],
    recommendations: {
      conversationStarters: [
        'We put together a detailed technical brief on our drift detection methodology and production monitoring—would a focused session with our ML lead and your team be useful before the H2 review?',
        'Your post on model interpretability resonated with our team—it is a design principle we built the explainability layer around. Happy to walk through it.',
        'The post-mortem from February\'s latency issue surfaced a config gap we have since resolved at the infrastructure level—can I walk you through what changed?',
      ],
      followUpActions: [
        {
          action: 'Deliver comprehensive model drift detection documentation to Jeff before the H2 expansion review',
          urgency: 'high',
        },
        {
          action: 'Schedule dedicated ML model transparency session with Aviso data science lead and Jeff\'s engineering team',
          urgency: 'high',
        },
        {
          action: 'Provide updated and formally signed SLA document addressing the commitments discussed post-escalation',
          urgency: 'medium',
        },
        {
          action: 'Proactively share monthly data pipeline health reports to rebuild technical trust',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Jeff holds a PhD in Computer Science from Stanford, with a dissertation focused on distributed consensus algorithms.',
        'He contributes to several open-source data infrastructure projects under a pseudonym on GitHub.',
        'Jeff is a private pilot and applies systems-thinking from aviation safety protocols to software reliability engineering.',
      ],
      talkingPoints: [
        'ML model explainability architecture and how Aviso surfaces feature weights to end users',
        'Drift detection methodology: statistical thresholds, retraining triggers, and production monitoring approach',
        'Revised data pipeline SLA framework and the infrastructure changes made after the February incident',
        'How Aviso\'s engineering team handles customer-reported technical issues and the escalation SLA',
      ],
    },
  },

  'na-005': {
    contactId: 'na-005',
    disc: {
      primary: 'I',
      scores: { D: 60, I: 76, S: 54, C: 44 },
      description:
        'Rob is a product-focused executive who brings creative energy to strategy conversations. He is supportive of Aviso\'s direction but not yet deeply engaged. Building a stronger personal relationship could convert him into an active enabler for the cloud business expansion.',
      communicationStyle:
        'Collaborative and vision-oriented. Rob engages well in forward-looking conversations about market positioning and product roadmap. Avoid getting too deep in operational details with him.',
      traits: [
        'Entrepreneurial mindset within a large enterprise context',
        'Enthusiastic about cloud-native innovation and disruption',
        'Collaborative and open to co-creation with strategic partners',
        'Builds loyalty through shared vision rather than transactional value',
      ],
      engagementTips: [
        'Connect Aviso\'s roadmap to his cloud business growth narrative',
        'Invite him to provide input on product direction—he appreciates being in co-creation conversations',
        'Reference how peer cloud businesses are using revenue intelligence to accelerate ARR growth',
        'Keep interactions light and forward-looking; he is not a detail reviewer',
      ],
    },
    interactions: [
      {
        id: 'na-005-int-001',
        type: 'meeting',
        date: '2026-01-17T10:00:00Z',
        subject: 'Cloud Volumes GTM — revenue intelligence alignment',
        summary:
          'Rob participated in a GTM alignment discussion. He was generally supportive and acknowledged that better pipeline visibility would help his team move faster.',
        sentiment: 'positive',
        sentimentScore: 72,
        participants: ['Rob Salmon', 'Cesar Cernuda', 'Raghavendra KV'],
        snippet:
          '"Pipeline clarity is something my team genuinely needs. We are flying a bit blind on the long-tail deals right now."',
      },
      {
        id: 'na-005-int-002',
        type: 'email',
        date: '2026-02-24T14:30:00Z',
        subject: 'Cloud ARR expansion — data request',
        summary:
          'Rob requested a data pull on Aviso\'s cloud-specific pipeline metrics. He wants to understand correlation between deal-risk scoring and cloud ARR retention.',
        sentiment: 'positive',
        sentimentScore: 68,
        snippet:
          '"Can you pull the cloud ARR data and show me if deal-risk scoring actually helps with retention renewals? That is the use case I care about most."',
      },
      {
        id: 'na-005-int-003',
        type: 'call',
        date: '2026-03-25T11:00:00Z',
        subject: 'Cloud business pipeline review',
        summary:
          'Reviewed cloud pipeline health. Rob was engaged and asked follow-up questions about early warning signals for at-risk cloud renewals.',
        sentiment: 'positive',
        sentimentScore: 74,
        participants: ['Rob Salmon', 'Raghavendra KV'],
        snippet:
          '"If you can predict which cloud customers are going to churn 90 days out, that changes everything for my renewals team."',
      },
      {
        id: 'na-005-int-004',
        type: 'email',
        date: '2026-04-07T08:00:00Z',
        subject: 'Intro request — cloud renewals team',
        summary:
          'Rob made an introduction to his VP of Cloud Renewals, suggesting Aviso explore a renewals-specific use case. Low-effort but positive relationship signal.',
        sentiment: 'positive',
        sentimentScore: 70,
        snippet:
          '"Connecting you with Sarah—she is running cloud renewals and I think what you showed me could be very relevant for her team."',
      },
    ],
    linkedin: {
      headline: 'EVP Cloud Volumes at NetApp | Building the Cloud Storage Business',
      connections: 5100,
      experience: [
        { title: 'EVP Cloud Volumes', company: 'NetApp', duration: '2019 – Present' },
        { title: 'VP Cloud Product Management', company: 'Nutanix', duration: '2014 – 2019' },
        { title: 'Director of Product', company: 'VMware', duration: '2009 – 2014' },
      ],
      recentPosts: [
        {
          date: '2026-03-30T00:00:00Z',
          text: 'Cloud storage is not a commodity. The teams building intelligent, data-aware infrastructure will separate themselves from the ones just selling capacity.',
          likes: 840,
          comments: 96,
        },
        {
          date: '2026-02-15T00:00:00Z',
          text: 'ARR retention starts with understanding your customers better than they understand themselves. That is the product challenge I think about every day.',
          likes: 1020,
          comments: 118,
        },
      ],
      skills: [
        'Cloud Product Strategy',
        'ARR Growth',
        'SaaS Business Models',
        'Cloud Infrastructure',
        'Partner Ecosystems',
      ],
      mutualConnections: 9,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You mentioned predicting cloud churn 90 days out would change everything for your renewals team—we have been building exactly that use case. Can I show you the early data?',
        'Your post on ARR retention and customer understanding resonated with a use case we are building—happy to share what we are seeing with peer cloud businesses.',
        'The intro to Sarah on cloud renewals was great—what specific signals does her team currently struggle to see in time?',
      ],
      followUpActions: [
        {
          action: 'Deliver analysis showing correlation between deal-risk scoring and cloud ARR retention for Rob to review',
          urgency: 'high',
        },
        {
          action: 'Schedule discovery call with Sarah (VP Cloud Renewals) using Rob\'s introduction',
          urgency: 'medium',
        },
        {
          action: 'Develop a cloud-specific use case brief on early churn warning signals for Rob\'s team',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Rob was an early employee at a cloud storage startup that was acquired by NetApp, which is how he joined the company.',
        'He is an avid kiteboarder and has completed a crossing of the English Channel on a board.',
        'Rob holds a BS in Computer Engineering from UC San Diego.',
      ],
      talkingPoints: [
        'Cloud ARR retention and how predictive churn signals can be surfaced 90+ days before renewal date',
        'Deal-risk scoring applied specifically to cloud renewal pipeline, not just new business',
        'How peer cloud businesses are using Aviso to accelerate ARR growth and reduce renewal friction',
        'Roadmap collaboration on cloud-native use cases for Aviso\'s product team',
      ],
    },
  },

  'na-006': {
    contactId: 'na-006',
    disc: {
      primary: 'D',
      scores: { D: 74, I: 58, S: 40, C: 52 },
      description:
        'Doug is a pragmatic, results-focused GTM leader who evaluates everything through the lens of commercial impact. He is professionally engaged with Aviso but has not yet become a champion. His neutrality reflects a wait-and-see posture based on whether the platform proves value for his specific cloud GTM motion.',
      communicationStyle:
        'Direct and commercial. Doug wants clear answers to "what is in it for my number?" Skip theoretical value and lead with specific metrics tied to his cloud GTM goals.',
      traits: [
        'Commercial and metric-driven in all vendor evaluations',
        'Comfortable challenging vendors on specifics',
        'Efficient with time—prefers 30-minute focused meetings over extended reviews',
        'Neutral until proven; loyalty follows demonstrated results',
      ],
      engagementTips: [
        'Lead every interaction with a specific commercial metric tied to his cloud GTM motion',
        'Avoid showing up without new data—he will see it as wasted time',
        'Reference peer companies that have solved the same cloud GTM challenge with Aviso',
        'Keep communications brief; a well-crafted two-sentence email will land better than a paragraph',
      ],
    },
    interactions: [
      {
        id: 'na-006-int-001',
        type: 'meeting',
        date: '2026-02-03T13:00:00Z',
        subject: 'Cloud GTM pipeline review',
        summary:
          'Initial pipeline review with Doug. He asked pointed questions about pipeline conversion rates for cloud-native deals and was satisfied with the specificity of the answers.',
        sentiment: 'neutral',
        sentimentScore: 58,
        participants: ['Doug Gourlay', 'Raghavendra KV'],
        snippet:
          '"Show me conversion rates for cloud-native deals specifically, not blended numbers. I manage a different motion than the on-prem team."',
      },
      {
        id: 'na-006-int-002',
        type: 'email',
        date: '2026-02-25T10:15:00Z',
        subject: 'Cloud GTM metrics — follow-up data request',
        summary:
          'Doug requested a custom data cut on cloud-first opportunity conversion by segment. Neutral tone but shows continued interest in the data.',
        sentiment: 'neutral',
        sentimentScore: 55,
        snippet:
          '"Can you send me the cloud-first conversion data by segment? I want to see mid-market separately from enterprise."',
      },
      {
        id: 'na-006-int-003',
        type: 'call',
        date: '2026-03-15T14:30:00Z',
        subject: 'Cloud GTM productivity check-in',
        summary:
          'Brief check-in call. Doug noted that his team is still evaluating whether Aviso\'s cloud GTM view meets their needs. No negative signals, but no strong endorsement.',
        sentiment: 'neutral',
        sentimentScore: 60,
        participants: ['Doug Gourlay', 'Raghavendra KV'],
        snippet:
          '"We are still evaluating. The data is useful but I am not sure it is changing behavior yet. Check back with me in 30 days."',
      },
      {
        id: 'na-006-int-004',
        type: 'email',
        date: '2026-04-06T09:00:00Z',
        subject: 'Cloud GTM check-in — 30 days later',
        summary:
          'Followed up per Doug\'s request. He replied with a list of three specific use cases he wants evaluated before committing to broader adoption.',
        sentiment: 'neutral',
        sentimentScore: 62,
        snippet:
          '"Here are the three things I need to see before I expand this to my team: [partner co-sell pipeline, cloud service attach rate, multi-cloud deal patterns]."',
      },
    ],
    linkedin: {
      headline: 'SVP Cloud GTM at NetApp | Scaling Cloud Revenue Through Partners & Direct Motion',
      connections: 4400,
      experience: [
        { title: 'SVP Cloud GTM', company: 'NetApp', duration: '2021 – Present' },
        { title: 'VP Global Cloud Sales', company: 'Cisco', duration: '2016 – 2021' },
        { title: 'Director Cloud Partnerships', company: 'Juniper Networks', duration: '2011 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-03-18T00:00:00Z',
          text: 'Cloud GTM is not a smaller version of on-prem sales. Different motion, different metrics, different incentives. The companies figuring this out are pulling away.',
          likes: 720,
          comments: 84,
        },
        {
          date: '2026-02-10T00:00:00Z',
          text: 'Partner co-sell is the fastest path to cloud revenue at scale. The question is whether your data supports the motion or fights it.',
          likes: 850,
          comments: 97,
        },
      ],
      skills: [
        'Cloud Go-to-Market',
        'Partner Co-sell',
        'Revenue Strategy',
        'Cloud Sales Leadership',
        'Hyperscaler Partnerships',
      ],
      mutualConnections: 6,
    },
    riskSignals: [
      {
        severity: 'medium',
        signal: 'Doug explicitly stated the platform is "not changing behavior yet" and requested a 30-day evaluation period before expanding',
        date: '2026-03-15T00:00:00Z',
        source: 'call',
      },
    ],
    recommendations: {
      conversationStarters: [
        'You gave us three specific use cases to evaluate—partner co-sell pipeline, cloud service attach rate, and multi-cloud deal patterns. We have built views for all three. Can I walk you through them?',
        'Your post on partner co-sell resonated with a data pattern we are seeing in your pipeline—happy to share the specifics.',
        'What would "changing behavior" look like for your team? Knowing that helps us orient the dashboard to the right trigger.',
      ],
      followUpActions: [
        {
          action: 'Deliver custom cloud GTM dashboard addressing Doug\'s three specific use cases: partner co-sell, service attach rate, and multi-cloud patterns',
          urgency: 'high',
        },
        {
          action: 'Prepare cloud-first conversion data cut by segment (mid-market vs enterprise) that Doug requested',
          urgency: 'high',
        },
        {
          action: 'Identify a peer cloud GTM leader who has seen behavioral change from Aviso and offer an intro to Doug',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Doug was an early Cisco cloud evangelist and was instrumental in building their hyperscaler partnership program before it became a standard industry motion.',
        'He holds a degree in Business Administration from the University of Michigan and is a regular speaker at AWS re:Invent.',
        'Doug is a competitive cyclist and participates in century rides as part of a local cycling club.',
      ],
      talkingPoints: [
        'Partner co-sell pipeline visibility and how Aviso surfaces co-sell deal momentum for cloud-native deals',
        'Cloud service attach rate analytics and early signals for upsell opportunities',
        'Multi-cloud deal pattern analysis across AWS, Azure, and GCP opportunities',
        'How Aviso differentiates between on-prem and cloud-native motions in the forecast model',
      ],
    },
  },

  'na-007': {
    contactId: 'na-007',
    disc: {
      primary: 'C',
      scores: { D: 68, I: 28, S: 44, C: 84 },
      description:
        'Matt is a risk-averse legal leader who has become a formal blocker in the contract renewal process. His concerns center on data governance, contractual liability, and privacy compliance. His negative sentiment is rooted in feeling that these concerns have not been adequately addressed, not in personal hostility.',
      communicationStyle:
        'Formal and precise. Matt operates in writing. Every verbal commitment must be followed by a written document. He is not influenced by relationship warmth—only by documented, defensible answers to specific legal questions.',
      traits: [
        'Exceptionally risk-averse; errs on the side of caution in all vendor evaluations',
        'Communicates in precise legal language and expects the same in return',
        'Does not respond to urgency or relationship pressure—timelines do not move him',
        'Highly credible internally; his objections carry significant weight with the board',
      ],
      engagementTips: [
        'Engage Matt\'s team with a legal-grade written response to every concern—never just a verbal explanation',
        'Do not escalate over him; it will harden his position and damage trust with the legal org',
        'Involve your own legal counsel directly—peer-to-peer legal conversations move faster',
        'Provide complete data processing agreements, DPA amendments, and GDPR/CCPA compliance documentation proactively',
      ],
    },
    interactions: [
      {
        id: 'na-007-int-001',
        type: 'email',
        date: '2026-01-30T14:00:00Z',
        subject: 'Data processing agreement — formal review notice',
        summary:
          'Matt\'s team initiated a formal review of the existing DPA, flagging seven specific clauses for renegotiation including subprocessor disclosure and data residency.',
        sentiment: 'negative',
        sentimentScore: 30,
        snippet:
          '"Legal has identified seven clauses in the current DPA that require renegotiation before renewal can proceed. Please have your legal team respond to each item in the attached redline."',
      },
      {
        id: 'na-007-int-002',
        type: 'meeting',
        date: '2026-02-12T10:00:00Z',
        subject: 'DPA redline review session',
        summary:
          'Two-hour working session on DPA redlines. Matt\'s team resolved four of seven items. Three remain open: subprocessor audit rights, AI model data retention, and breach notification timelines.',
        sentiment: 'negative',
        sentimentScore: 38,
        participants: ['Matt Fawcett', 'Aviso legal counsel', 'Raghavendra KV'],
        snippet:
          '"We have made progress on four items. The remaining three are non-negotiable from our side. We need your legal team to respond with authority, not just sales leadership."',
      },
      {
        id: 'na-007-int-003',
        type: 'email',
        date: '2026-02-26T09:30:00Z',
        subject: 'Subprocessor audit rights — escalation',
        summary:
          'Matt formally escalated the unresolved subprocessor audit rights issue to his GC and copied Mike Berry. This represents a meaningful escalation in the severity of the legal block.',
        sentiment: 'negative',
        sentimentScore: 22,
        snippet:
          '"Given the lack of resolution on subprocessor audit rights, I am bringing this to the attention of our General Counsel and COO. We cannot proceed to renewal without this addressed."',
      },
      {
        id: 'na-007-int-004',
        type: 'call',
        date: '2026-03-08T15:00:00Z',
        subject: 'Legal escalation resolution attempt',
        summary:
          'Call with Matt and Aviso\'s VP of Legal to address the escalation. Matt acknowledged progress on the breach notification timeline but subprocessor audit rights remains open.',
        sentiment: 'negative',
        sentimentScore: 35,
        participants: ['Matt Fawcett', 'Aviso VP Legal', 'Raghavendra KV'],
        snippet:
          '"The breach timeline language is acceptable. Subprocessor audit rights are still not. I need a binding commitment in the contract, not an assurance in a call."',
      },
      {
        id: 'na-007-int-005',
        type: 'email',
        date: '2026-04-04T11:00:00Z',
        subject: 'Revised DPA — subprocessor audit clause',
        summary:
          'Aviso delivered a revised DPA with updated subprocessor audit rights language. Matt acknowledged receipt and indicated a 10-business-day review period.',
        sentiment: 'neutral',
        sentimentScore: 45,
        snippet:
          '"We have received the revised DPA. Legal review will take 10 business days. Please do not contact us prior to that date requesting status."',
      },
    ],
    linkedin: {
      headline: 'SVP & Chief Legal Officer at NetApp | Data Privacy, IP, and Corporate Governance',
      connections: 2900,
      experience: [
        { title: 'SVP & Chief Legal Officer', company: 'NetApp', duration: '2016 – Present' },
        { title: 'VP Legal & Associate General Counsel', company: 'Symantec', duration: '2010 – 2016' },
        { title: 'Senior Corporate Attorney', company: 'Wilson Sonsini Goodrich & Rosati', duration: '2002 – 2010' },
      ],
      recentPosts: [
        {
          date: '2026-03-25T00:00:00Z',
          text: 'AI model data retention in enterprise contracts is the new battleground. Legal teams that do not understand what they are signing are creating significant liability for their organizations.',
          likes: 480,
          comments: 62,
        },
        {
          date: '2026-02-03T00:00:00Z',
          text: 'Subprocessor transparency is a baseline expectation in 2026. Vendors who cannot provide a clear, auditable subprocessor list are not ready for enterprise contracts.',
          likes: 590,
          comments: 78,
        },
      ],
      skills: [
        'Data Privacy Law',
        'GDPR / CCPA Compliance',
        'IP Strategy',
        'M&A Due Diligence',
        'Corporate Governance',
      ],
      mutualConnections: 4,
    },
    riskSignals: [
      {
        severity: 'high',
        signal: 'Matt escalated unresolved subprocessor audit rights to the GC and COO, formally blocking contract renewal',
        date: '2026-02-26T00:00:00Z',
        source: 'email',
      },
      {
        severity: 'high',
        signal: 'Three DPA clauses remain open after 10+ weeks; renewal cannot proceed until legal sign-off is obtained',
        date: '2026-03-08T00:00:00Z',
        source: 'call',
      },
      {
        severity: 'medium',
        signal: 'Matt requested no contact during 10-business-day review period—any premature outreach risks further hardening his position',
        date: '2026-04-04T00:00:00Z',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'We have submitted the revised DPA—is there any additional documentation from our legal team that would be helpful while your team completes the review?',
        'Your LinkedIn post on AI model data retention flags exactly the question we addressed in the revised DPA—happy to point you to the specific clause if helpful.',
        'Once the DPA review is complete, would a legal-to-legal call between your team and ours be useful to walk through any remaining questions before final sign-off?',
      ],
      followUpActions: [
        {
          action: 'Wait for the 10-business-day DPA review period to complete (deadline: approximately April 18) before making any contact',
          urgency: 'high',
        },
        {
          action: 'Prepare a comprehensive legal FAQ document covering AI model data retention, subprocessor audit rights, and GDPR/CCPA compliance for Matt\'s team',
          urgency: 'high',
        },
        {
          action: 'Arrange a direct peer-to-peer call between Aviso\'s VP of Legal and Matt to resolve any remaining DPA items after the review period',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Matt clerked for a federal judge on the Ninth Circuit Court of Appeals early in his career—his precision in legal language reflects this background.',
        'He co-authored a law review article on data sovereignty in cloud computing that is frequently cited in enterprise data privacy litigation.',
        'Matt is a board member of the Future of Privacy Forum, a nonprofit focused on advancing principled data privacy solutions.',
      ],
      talkingPoints: [
        'Revised subprocessor audit rights language in the updated DPA and how it meets standard enterprise audit requirements',
        'AI model data retention policy: what data is retained, for how long, and the deletion protocol',
        'GDPR and CCPA compliance documentation available for legal review',
        'Breach notification SLA and the incident response process that governs Aviso\'s obligations under the contract',
      ],
    },
  },

  'na-008': {
    contactId: 'na-008',
    disc: {
      primary: 'C',
      scores: { D: 55, I: 48, S: 62, C: 78 },
      description:
        'Aimee is a technically rigorous infrastructure leader who has shifted from cautiously skeptical to actively supportive over the past quarter. Her improving sentiment reflects Aviso\'s responsiveness to her team\'s technical requirements and the visible progress on the Salesforce integration.',
      communicationStyle:
        'Structured and detail-oriented. Aimee appreciates clear written agendas, follow-up documentation, and technical specificity. She rewards vendors who treat her team\'s engineering concerns as first-class priorities.',
      traits: [
        'Methodical problem-solver who validates claims through hands-on testing',
        'Strong advocate for her team\'s concerns with executive leadership',
        'Builds trust incrementally—requires consistent delivery before full endorsement',
        'Collaborative and willing to work through technical complexity with vendors',
      ],
      engagementTips: [
        'Share technical release notes and product updates proactively—she reads everything',
        'Acknowledge her team\'s contributions to the integration; they have invested significant time',
        'Invite her engineering leads to product beta programs where applicable',
        'Document all technical commitments made in meetings and follow through without reminders',
      ],
    },
    interactions: [
      {
        id: 'na-008-int-001',
        type: 'meeting',
        date: '2026-01-08T11:00:00Z',
        subject: 'Cloud infrastructure integration kickoff',
        summary:
          'Aimee co-led the integration kickoff with Mike Berry. She came prepared with a detailed list of infrastructure requirements and a proposed testing protocol.',
        sentiment: 'neutral',
        sentimentScore: 58,
        participants: ['Aimee Cardwell', 'Mike Berry', 'Raghavendra KV'],
        snippet:
          '"I have put together our technical requirements in writing. I expect Aviso to respond to each item with equal specificity."',
      },
      {
        id: 'na-008-int-002',
        type: 'email',
        date: '2026-02-02T13:00:00Z',
        subject: 'Salesforce sync — technical requirements sign-off',
        summary:
          'Aimee signed off on the revised Salesforce sync architecture after Aviso addressed her team\'s three outstanding requirements. First positive signal from her.',
        sentiment: 'positive',
        sentimentScore: 68,
        snippet:
          '"The revised architecture addresses all three items. We can proceed to the testing phase. I appreciate the responsiveness."',
      },
      {
        id: 'na-008-int-003',
        type: 'call',
        date: '2026-02-20T10:30:00Z',
        subject: 'Integration testing — Phase 1 results',
        summary:
          'Phase 1 testing results reviewed. Aimee\'s team found two minor issues which were resolved in 48 hours. She was visibly more engaged and asked about Phase 2 timeline.',
        sentiment: 'positive',
        sentimentScore: 74,
        participants: ['Aimee Cardwell', 'Aviso engineering', 'Raghavendra KV'],
        snippet:
          '"Two bugs, both fixed in 48 hours. That is the response time I expect from a strategic partner. Let\'s talk Phase 2."',
      },
      {
        id: 'na-008-int-004',
        type: 'meeting',
        date: '2026-03-12T14:00:00Z',
        subject: 'Model transparency review — engineering perspective',
        summary:
          'Aimee joined the model transparency review with Jeff Baxter. Her questions were constructive, and she advocated for moving forward with the H2 expansion despite Jeff\'s remaining concerns.',
        sentiment: 'positive',
        sentimentScore: 76,
        participants: ['Aimee Cardwell', 'Jeff Baxter', 'Raghavendra KV'],
        snippet:
          '"Jeff\'s concerns are valid but I think we have enough to move forward. The integration is solid and the model documentation is improving."',
      },
      {
        id: 'na-008-int-005',
        type: 'email',
        date: '2026-04-02T09:15:00Z',
        subject: 'Beta program invitation — new cloud monitoring features',
        summary:
          'Aimee accepted Aviso\'s invitation to the beta program for new cloud infrastructure monitoring features. Strong signal of deepening engagement.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet:
          '"We are in. My infrastructure team will participate in the beta. This is exactly the kind of collaboration that works for us."',
      },
    ],
    linkedin: {
      headline: 'SVP Cloud Infrastructure at NetApp | Engineering the Intelligent Cloud Platform',
      connections: 3600,
      experience: [
        { title: 'SVP Cloud Infrastructure', company: 'NetApp', duration: '2020 – Present' },
        { title: 'VP Site Reliability Engineering', company: 'Palo Alto Networks', duration: '2015 – 2020' },
        { title: 'Principal Infrastructure Engineer', company: 'Google', duration: '2009 – 2015' },
      ],
      recentPosts: [
        {
          date: '2026-03-28T00:00:00Z',
          text: 'The best vendor integrations are the ones where both engineering teams are in the same virtual room, solving the same problem. That kind of collaboration is rare—and worth protecting when you find it.',
          likes: 560,
          comments: 72,
        },
        {
          date: '2026-02-14T00:00:00Z',
          text: 'Phase 1 of our cloud infrastructure testing protocol completed on schedule. The team delivered. Grateful for engineers who sweat the details.',
          likes: 480,
          comments: 58,
        },
      ],
      skills: [
        'Cloud Infrastructure',
        'Site Reliability Engineering',
        'Platform Engineering',
        'Technical Program Management',
        'Engineering Leadership',
      ],
      mutualConnections: 8,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your team is joining the beta—what specific cloud monitoring scenarios do you want to prioritize in the first sprint?',
        'You advocated for moving forward with the H2 expansion in the March review. Is there additional documentation that would help you make that case more strongly to Jeff?',
        'Your post on collaborative vendor engineering resonated with our team. We would love to formalize the joint engineering model—a regular bi-weekly sync with both teams?',
      ],
      followUpActions: [
        {
          action: 'Onboard Aimee\'s infrastructure team into the cloud monitoring beta program with dedicated technical support',
          urgency: 'high',
        },
        {
          action: 'Prepare technical documentation package for Aimee to share with Jeff to address the remaining model drift concerns',
          urgency: 'medium',
        },
        {
          action: 'Establish a regular bi-weekly joint engineering sync between Aviso and Aimee\'s team',
          urgency: 'medium',
        },
        {
          action: 'Share Phase 2 integration timeline and testing plan with Aimee\'s team for joint planning',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Aimee was a Google Site Reliability Engineer for six years and contributed to the original SRE handbook that became a foundational reference for the industry.',
        'She holds a BS and MS in Computer Engineering from MIT.',
        'Aimee is a mentor in the Women in Cloud program and speaks annually at the Grace Hopper Celebration.',
      ],
      talkingPoints: [
        'Cloud infrastructure beta program scope, testing priorities, and the cadence for incorporating beta feedback into the product roadmap',
        'Phase 2 integration timeline and what engineering resources are needed from both sides',
        'Technical documentation strategy for ML model transparency to support the H2 expansion review with Jeff',
        'SRE-style joint reliability standards for the Aviso-NetApp integration—uptime, latency, and incident response SLAs',
      ],
    },
  },

  'na-009': {
    contactId: 'na-009',
    disc: {
      primary: 'C',
      scores: { D: 38, I: 32, S: 68, C: 80 },
      description:
        'Karan is a cautious, process-oriented finance professional with low engagement touchpoints. He is aware of Aviso but has not been actively involved. His neutrality likely reflects a lack of direct exposure rather than skepticism. Bringing him into the forecast accuracy narrative could unlock a finance-side champion.',
      communicationStyle:
        'Formal and process-oriented. Karan responds to documentation, structured data, and finance-grade precision. Avoid sales framing; speak his language of controls, reconciliation, and audit trails.',
      traits: [
        'Detail-oriented with strong preference for documented processes',
        'Risk-averse and values auditability in all systems',
        'Methodical and slow to engage with new vendors without a clear finance-specific use case',
        'Trusted internally for financial integrity and controls governance',
      ],
      engagementTips: [
        'Position Aviso\'s forecast as a finance-grade revenue recognition tool, not just a sales productivity platform',
        'Provide documentation on how Aviso\'s forecast feeds into the financial close process',
        'Reference Mike Berry\'s endorsement of the forecast accuracy methodology in conversations with Karan',
        'Keep interactions formal, structured, and documentation-heavy',
      ],
    },
    interactions: [
      {
        id: 'na-009-int-001',
        type: 'meeting',
        date: '2026-02-27T13:00:00Z',
        subject: 'Forecast accuracy methodology — finance alignment session',
        summary:
          'Karan attended the finance alignment session led by Mike Berry. He asked two clarifying questions about how Aviso\'s forecast methodology connects to revenue recognition and was satisfied with the answers.',
        sentiment: 'neutral',
        sentimentScore: 58,
        participants: ['Karan Dhillon', 'Mike Berry', 'Raghavendra KV'],
        snippet:
          '"My question is simple: does this feed into the financial close or is it a separate system of record? The answer matters for our controls framework."',
      },
      {
        id: 'na-009-int-002',
        type: 'email',
        date: '2026-04-08T11:00:00Z',
        subject: 'Q2 business review — finance data validation request',
        summary:
          'Karan requested a reconciliation report comparing Aviso\'s Q1 forecast to actual Q1 revenue close. Low urgency tone but a constructive request.',
        sentiment: 'neutral',
        sentimentScore: 60,
        snippet:
          '"For the Q2 review, I need to see a reconciliation of the Aviso Q1 forecast against our actual Q1 close. Please provide this in the standard variance format."',
      },
    ],
    linkedin: {
      headline: 'Director, Financial Systems at NetApp | Revenue Operations, ERP & Financial Controls',
      connections: 1800,
      experience: [
        { title: 'Director, Financial Systems', company: 'NetApp', duration: '2017 – Present' },
        { title: 'Senior Manager, Finance Systems', company: 'Brocade Communications', duration: '2012 – 2017' },
        { title: 'Finance Systems Analyst', company: 'Deloitte', duration: '2008 – 2012' },
      ],
      recentPosts: [
        {
          date: '2026-03-15T00:00:00Z',
          text: 'Revenue recognition accuracy is not just a finance problem—it is a cross-functional responsibility. The systems that support it need to be as rigorous as the close process itself.',
          likes: 210,
          comments: 28,
        },
        {
          date: '2026-01-20T00:00:00Z',
          text: 'Another clean quarter close. The team\'s commitment to process discipline makes all the difference.',
          likes: 185,
          comments: 22,
        },
      ],
      skills: [
        'Financial Systems',
        'Revenue Recognition',
        'ERP Implementation',
        'Financial Controls',
        'Sarbanes-Oxley Compliance',
      ],
      mutualConnections: 3,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You asked whether Aviso feeds into the financial close or operates as a separate system—we have built a reconciliation layer specifically for finance governance. Can I walk you through it?',
        'The Q1 forecast vs actual reconciliation you requested for the Q2 review is ready. Would you like to review it together or should we send it ahead of the meeting?',
        'Your post on cross-functional revenue recognition responsibility resonates with how we position forecast accuracy—happy to share a finance-grade methodology document.',
      ],
      followUpActions: [
        {
          action: 'Deliver Q1 forecast vs actual close reconciliation report in Karan\'s standard variance format before the Q2 review',
          urgency: 'high',
        },
        {
          action: 'Prepare a finance-specific one-pager explaining how Aviso\'s forecast interfaces with the revenue close process and controls framework',
          urgency: 'medium',
        },
        {
          action: 'Schedule a dedicated 30-minute session with Karan on forecast-to-close reconciliation methodology',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Karan holds a CPA designation and a degree in Accounting from the University of British Columbia.',
        'He led the SAP S/4HANA implementation at NetApp—a multi-year project that is considered one of the most successful ERP migrations in the company\'s history.',
        'Karan volunteers as a financial literacy coach for first-generation college students through a local nonprofit.',
      ],
      talkingPoints: [
        'Aviso forecast-to-close reconciliation methodology and how it integrates with the NetApp financial close process',
        'Audit trail and controls documentation available for finance governance review',
        'How forecast accuracy feeds into revenue recognition reporting and board-level financial disclosures',
        'SOX compliance considerations and how Aviso\'s data architecture supports financial controls requirements',
      ],
    },
  },

  'na-010': {
    contactId: 'na-010',
    disc: {
      primary: 'I',
      scores: { D: 48, I: 78, S: 58, C: 42 },
      description:
        'Michelle is a creative, brand-conscious marketing leader who is peripherally aware of Aviso\'s work within NetApp but has not been directly engaged. Her neutrality is an opportunity: connecting Aviso\'s revenue intelligence to marketing attribution and pipeline influence could open a new internal stakeholder.',
      communicationStyle:
        'Energetic and visually oriented. Michelle responds to compelling narratives, design-forward materials, and storytelling grounded in customer evidence. She is influenced by peer recognition and industry trends.',
      traits: [
        'Enthusiastic communicator who responds to stories over statistics',
        'Brand-aware—cares about how partnerships and tools reflect on marketing\'s credibility',
        'Collaborative and relationship-oriented',
        'Quick to adopt tools that give her team a competitive advantage',
      ],
      engagementTips: [
        'Lead with the marketing attribution and pipeline-influence story—not the sales productivity angle',
        'Bring examples of how marketing teams at peer companies are using revenue intelligence to demonstrate ROI',
        'Offer to co-create a case study or content piece with Michelle\'s team—she values brand-forward collaboration',
        'Keep materials visual, concise, and narrative-driven',
      ],
    },
    interactions: [
      {
        id: 'na-010-int-001',
        type: 'meeting',
        date: '2026-01-14T10:00:00Z',
        subject: 'Aviso QBR — cross-functional introduction',
        summary:
          'Michelle attended the Q1 QBR as a cross-functional stakeholder. She asked one question about how Aviso measures marketing-influenced pipeline. First point of contact.',
        sentiment: 'neutral',
        sentimentScore: 60,
        participants: ['Michelle Baiocchi', 'George Kurian', 'Raghavendra KV'],
        snippet:
          '"Can your platform attribute pipeline influence to marketing programs, or is this strictly a sales tool? That distinction matters for my team."',
      },
      {
        id: 'na-010-int-002',
        type: 'email',
        date: '2026-03-05T14:00:00Z',
        subject: 'Marketing pipeline attribution — exploration request',
        summary:
          'Michelle sent a brief email asking whether Aviso can support marketing attribution analytics. Low urgency but a constructive first outreach from her side.',
        sentiment: 'neutral',
        sentimentScore: 63,
        snippet:
          '"I heard from Mike that you can surface marketing pipeline influence data. If that is accurate, I would like to understand it better."',
      },
      {
        id: 'na-010-int-003',
        type: 'call',
        date: '2026-04-03T15:30:00Z',
        subject: 'Marketing attribution capabilities overview',
        summary:
          'Delivered a focused 30-minute overview of marketing attribution capabilities. Michelle was engaged and asked about the timeline for connecting campaign data to deal velocity.',
        sentiment: 'neutral',
        sentimentScore: 66,
        participants: ['Michelle Baiocchi', 'Raghavendra KV'],
        snippet:
          '"If you can show my CMO that our campaigns are moving deals forward, not just generating leads, that changes the budget conversation entirely."',
      },
    ],
    linkedin: {
      headline: 'VP Marketing at NetApp | Brand, Demand Generation & Customer Experience',
      connections: 7200,
      experience: [
        { title: 'VP Marketing', company: 'NetApp', duration: '2018 – Present' },
        { title: 'VP Demand Generation', company: 'Commvault', duration: '2013 – 2018' },
        { title: 'Director, Integrated Marketing', company: 'EMC Corporation', duration: '2008 – 2013' },
      ],
      recentPosts: [
        {
          date: '2026-04-01T00:00:00Z',
          text: 'The CMO who can prove marketing\'s impact on revenue—not just lead volume—will always have budget in any economic environment. That is the metric I care about.',
          likes: 1340,
          comments: 152,
        },
        {
          date: '2026-02-18T00:00:00Z',
          text: 'Brand is the slowest and most durable investment a company can make. The teams who understand this build pipelines that outlast any individual campaign.',
          likes: 980,
          comments: 110,
        },
        {
          date: '2026-01-08T00:00:00Z',
          text: 'Excited for 2026. Big plans for the brand. Big plans for the field. Big plans for the content engine.',
          likes: 760,
          comments: 88,
        },
      ],
      skills: [
        'Brand Marketing',
        'Demand Generation',
        'Marketing Attribution',
        'Customer Experience',
        'Integrated Campaigns',
      ],
      mutualConnections: 11,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You mentioned that proving campaigns move deals forward would change the budget conversation—we have built a campaign-to-deal-velocity view. Can I show you a demo with your own data?',
        'Your post on CMOs who prove revenue impact resonated with exactly the use case we discussed. Happy to help you build that story for your CMO review.',
        'Mike Berry\'s team has been using forecast accuracy data in the Q2 review—would it be useful to add a marketing-influence layer to that same reporting package?',
      ],
      followUpActions: [
        {
          action: 'Prepare a marketing attribution demo using NetApp\'s own pipeline data to show campaign-to-deal-velocity connections',
          urgency: 'medium',
        },
        {
          action: 'Develop a marketing-specific one-pager on how Aviso surfaces marketing-influenced pipeline for CMO-level reporting',
          urgency: 'medium',
        },
        {
          action: 'Explore adding a marketing attribution layer to the Q2 business review package that Mike Berry is using',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Michelle was named one of B2B Marketing\'s "Top 25 Marketing Innovators" in 2024.',
        'She holds an MBA from NYU Stern with a focus on brand strategy and consumer behavior.',
        'Michelle is an adjunct lecturer at NYU, teaching a graduate course on integrated marketing in the digital era.',
      ],
      talkingPoints: [
        'Marketing attribution analytics: how Aviso connects campaign touches to deal velocity and closed revenue',
        'CMO reporting narrative: moving from lead volume to revenue influence as the primary marketing KPI',
        'How marketing and sales intelligence can be unified in a single view for cross-functional leadership reporting',
        'Co-creation opportunity: marketing and Aviso developing a joint case study on revenue intelligence for the field',
      ],
    },
  },

  'na-011': {
    contactId: 'na-011',
    disc: {
      primary: 'I',
      scores: { D: 62, I: 80, S: 50, C: 46 },
      description:
        'Andy is an enthusiastic, forward-thinking cloud strategist who is naturally aligned with Aviso\'s vision. He bridges product and commercial thinking and has been a quiet advocate for the platform within the cloud strategy team. His positive sentiment reflects intellectual excitement about the roadmap intersection.',
      communicationStyle:
        'Visionary and ideas-first. Andy loves exploring "what if" scenarios and is energized by conversations that connect technology trends to commercial strategy. He is a natural early adopter.',
      traits: [
        'Strategic and trend-aware; thinks in multi-year arcs',
        'Enthusiastic early adopter of technology that fits his worldview',
        'Strong networker who connects dots across teams and external communities',
        'Intellectual curiosity drives his vendor relationships',
      ],
      engagementTips: [
        'Share roadmap thinking and invite his input—he enjoys co-creating strategy with partners',
        'Connect Aviso\'s AI direction to his cloud-native vision; he sees them as naturally aligned',
        'Reference emerging trends in AI and revenue intelligence that validate his own thinking',
        'Engage him on LinkedIn—he is active and values intellectual discourse in public channels',
      ],
    },
    interactions: [
      {
        id: 'na-011-int-001',
        type: 'meeting',
        date: '2026-01-22T11:00:00Z',
        subject: 'Cloud strategy roadmap alignment',
        summary:
          'Andy led a discussion on the intersection of cloud strategy and revenue intelligence. He proposed three use cases where Aviso could support the 3-year cloud roadmap and asked to be included in product advisory conversations.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['Andy Banta', 'Raghavendra KV'],
        snippet:
          '"I see three places where this intersects with our cloud roadmap. I want to be in the room when you are designing for those use cases."',
      },
      {
        id: 'na-011-int-002',
        type: 'email',
        date: '2026-02-18T08:30:00Z',
        subject: 'Research paper — AI in enterprise revenue operations',
        summary:
          'Andy forwarded a Gartner research paper on AI in enterprise revenue operations and asked for Aviso\'s perspective on two specific predictions.',
        sentiment: 'positive',
        sentimentScore: 78,
        snippet:
          '"Curious what your take is on Gartner\'s prediction #3. I think they are underestimating the cloud-native use case by at least 2 years."',
      },
      {
        id: 'na-011-int-003',
        type: 'call',
        date: '2026-03-10T16:00:00Z',
        subject: 'AI roadmap discussion — 2027 planning',
        summary:
          'Andy participated in an informal roadmap discussion. He shared NetApp\'s 2027 cloud strategy priorities and asked how Aviso\'s AI direction maps to them.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Andy Banta', 'Raghavendra KV'],
        snippet:
          '"By 2027 we are going to be running 70% of new workloads in cloud-native environments. I need to know Aviso is building for that world."',
      },
      {
        id: 'na-011-int-004',
        type: 'email',
        date: '2026-03-28T09:45:00Z',
        subject: 'LinkedIn post — tagging for reaction',
        summary:
          'Andy shared an article on agentic AI in enterprise sales and tagged Aviso for comment, indicating he sees Aviso as a thought leader in this space.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet:
          '"This is where the market is heading. Curious if Aviso is already thinking about agentic deal management. Feel like you should be."',
      },
      {
        id: 'na-011-int-005',
        type: 'meeting',
        date: '2026-04-07T10:00:00Z',
        subject: 'Product advisory conversation — cloud-native use cases',
        summary:
          'Andy joined Aviso\'s product advisory council call for cloud-native use cases. He contributed three detailed use case scenarios and was engaged throughout the 90-minute session.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Andy Banta', 'Raghavendra KV', 'Aviso product team'],
        snippet:
          '"I came with three use cases and left with six. This is the kind of collaboration that makes me want to champion this platform internally."',
      },
    ],
    linkedin: {
      headline: 'VP Cloud Strategy at NetApp | AI-Native Cloud, Multi-Cloud Architecture & Future of Work',
      connections: 8100,
      experience: [
        { title: 'VP Cloud Strategy', company: 'NetApp', duration: '2021 – Present' },
        { title: 'Director, Cloud Architecture', company: 'Amazon Web Services', duration: '2016 – 2021' },
        { title: 'Senior Solutions Architect', company: 'Rackspace', duration: '2011 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-04-06T00:00:00Z',
          text: 'Agentic AI is going to change enterprise sales workflows faster than most organizations are planning for. The companies building for it now will have a 2-year head start. Who is already doing this?',
          likes: 1620,
          comments: 198,
        },
        {
          date: '2026-03-12T00:00:00Z',
          text: 'The best product conversations I have are with vendors who treat me as a co-creator, not a prospect. Rare, but worth seeking out.',
          likes: 1340,
          comments: 164,
        },
        {
          date: '2026-01-30T00:00:00Z',
          text: 'By 2027, cloud-native workloads will represent the majority of enterprise compute. The vendors who are still thinking about this as a migration project are already behind.',
          likes: 1870,
          comments: 224,
        },
      ],
      skills: [
        'Cloud Architecture',
        'AI Strategy',
        'Multi-Cloud Design',
        'Enterprise Technology Vision',
        'Product Advisory',
      ],
      mutualConnections: 14,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You asked if Aviso is thinking about agentic deal management—we are. Can I share what we are building for 2027 and get your reaction to the architecture?',
        'You left our product advisory call with six use cases—have any of them gotten informal traction with the cloud strategy team since then?',
        'Your post on 2-year head starts for agentic AI adoption is something I want to share with our product leadership. Would you be open to a more formal thought leadership collaboration?',
      ],
      followUpActions: [
        {
          action: 'Share Aviso\'s agentic AI roadmap direction with Andy for advisory input ahead of the next product council session',
          urgency: 'high',
        },
        {
          action: 'Formalize Andy\'s role in the Aviso product advisory council with a written scope and meeting cadence',
          urgency: 'medium',
        },
        {
          action: 'Co-create a cloud-native use case brief with Andy for internal distribution across the NetApp cloud strategy team',
          urgency: 'medium',
        },
        {
          action: 'Engage Andy on a joint LinkedIn thought leadership piece on agentic AI in enterprise revenue operations',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Andy was an early AWS solutions architect before the role became ubiquitous—he helped design the cloud architecture for several of AWS\'s earliest enterprise customers.',
        'He holds a BS in Computer Science from the University of Texas at Austin and has completed the AWS and Google Cloud architect certifications.',
        'Andy hosts a private quarterly dinner for cloud strategists from different industries to share what is working and what is not—a highly curated event that is invitation-only.',
      ],
      talkingPoints: [
        'Agentic AI direction for Aviso\'s 2027 roadmap and how it maps to Andy\'s cloud-native workload projections',
        'Cloud-native revenue intelligence use cases identified in the advisory session and how they translate to product features',
        'Multi-cloud deal pattern intelligence and how Aviso will differentiate across AWS, Azure, and GCP-originated pipelines',
        'Thought leadership collaboration on the intersection of AI and enterprise revenue operations for 2027',
      ],
    },
  },
};
