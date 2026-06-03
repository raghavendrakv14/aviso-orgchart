import { Contact360Data } from '@/types/contact360';

export const openaiContact360Data: Record<string, Contact360Data> = {
  'oai-001': {
    contactId: 'oai-001',
    disc: {
      primary: 'D',
      scores: { D: 88, I: 62, S: 18, C: 42 },
      description:
        'Sam is a high-dominance executive who drives decisions with speed and conviction. He sets ambitious visions and expects direct, outcomes-focused communication.',
      communicationStyle:
        'Direct and brief. Lead with impact and ROI. Avoid preamble—get to the point in the first sentence. He values bold ideas over cautious hedging.',
      traits: [
        'Decisive and results-oriented',
        'Comfortable with ambiguity and risk',
        'Big-picture strategic thinker',
        'Competitive and mission-driven',
      ],
      engagementTips: [
        'Open with the business outcome, not the process',
        'Frame Aviso as a strategic advantage, not a vendor',
        'Keep meetings tight—15 minutes max with a clear ask',
        'Bring data on revenue impact and pipeline accuracy',
      ],
    },
    interactions: [
      {
        id: 'oai-001-int-1',
        type: 'meeting',
        date: '2026-01-15',
        subject: 'QBR: AI-Assisted Revenue Forecasting',
        summary:
          'Executive briefing on Aviso WinScore accuracy improvements and enterprise forecasting ROI. Sam was engaged and asked pointed questions about model explainability.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['Sam Altman', 'Diana Wu', 'RKV'],
        snippet:
          '"If the model can cut forecasting noise by 20%, that\'s meaningful. What\'s the path to production?"',
      },
      {
        id: 'oai-001-int-2',
        type: 'email',
        date: '2026-01-28',
        subject: 'Follow-up: Forecast Accuracy Benchmarks',
        summary:
          'Sent benchmark comparison deck post-QBR. Sam acknowledged receipt and forwarded to Brad Lightcap.',
        sentiment: 'positive',
        sentimentScore: 74,
        snippet:
          '"Forwarding to Brad—he should loop in the ops team on this."',
      },
      {
        id: 'oai-001-int-3',
        type: 'call',
        date: '2026-02-10',
        subject: 'Strategic Partnership Discussion',
        summary:
          'Brief 10-minute call at Sam\'s request following internal review. Discussed potential for deeper AI-to-AI integration between Aviso forecasting and OpenAI enterprise tools.',
        sentiment: 'positive',
        sentimentScore: 88,
        snippet:
          '"We\'re thinking about this differently than a typical software deal. What does co-development look like?"',
      },
      {
        id: 'oai-001-int-4',
        type: 'email',
        date: '2026-03-04',
        subject: 'Co-Development Framework — Draft Terms',
        summary:
          'Shared a preliminary framework for a joint go-to-market and integration roadmap. No response yet from Sam directly; Brad Lightcap responded on his behalf.',
        sentiment: 'neutral',
        sentimentScore: 60,
        snippet: 'No direct reply. Brad responded: "Sam reviewed, we\'ll discuss internally."',
      },
      {
        id: 'oai-001-int-5',
        type: 'meeting',
        date: '2026-03-25',
        subject: 'Leadership Summit: AI in Revenue Operations',
        summary:
          'Sam participated in a panel where Aviso was referenced as a best-in-class forecasting partner. Positive public signal to the enterprise sales team.',
        sentiment: 'positive',
        sentimentScore: 90,
        participants: ['Sam Altman', 'Greg Brockman', 'RKV'],
        snippet:
          '"The companies getting forecasting right are the ones building on AI-native platforms."',
      },
      {
        id: 'oai-001-int-6',
        type: 'email',
        date: '2026-04-02',
        subject: 'Q2 Expansion Proposal',
        summary:
          'Sent Q2 expansion proposal covering additional seats and professional services. Awaiting executive sign-off.',
        sentiment: 'positive',
        sentimentScore: 72,
        snippet: 'Proposal delivered; awaiting response from procurement and Brad Lightcap.',
      },
    ],
    linkedin: {
      headline: 'CEO at OpenAI | AGI for the benefit of humanity',
      connections: 28500,
      experience: [
        { title: 'CEO', company: 'OpenAI', duration: '2019 – Present' },
        { title: 'President', company: 'Y Combinator', duration: '2014 – 2019' },
        { title: 'Co-founder & CEO', company: 'Loopt', duration: '2005 – 2012' },
      ],
      recentPosts: [
        {
          date: '2026-03-28',
          text: 'The next 12 months in enterprise AI will separate the operators from the experimenters. Revenue teams that get forecasting right will compound advantage.',
          likes: 14200,
          comments: 1100,
        },
        {
          date: '2026-02-14',
          text: 'We are building AGI. That mission requires operational excellence at every layer—including how we run and scale our own business.',
          likes: 22500,
          comments: 1850,
        },
        {
          date: '2026-01-05',
          text: 'Happy new year. 2026 will be remembered as the year enterprises stopped piloting AI and started depending on it.',
          likes: 31000,
          comments: 2400,
        },
      ],
      skills: [
        'Artificial Intelligence',
        'Venture Capital',
        'Product Strategy',
        'Executive Leadership',
        'Go-to-Market',
      ],
      mutualConnections: 12,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You mentioned co-development at our February call—where does that fit in OpenAI\'s H1 roadmap?',
        'Your panel comment on AI-native forecasting resonated internally. Would love to share how Aviso is operationalizing that.',
        'Given the expansion proposal, what outcome would make this a "no-brainer" for you personally?',
      ],
      followUpActions: [
        {
          action: 'Schedule 15-minute check-in with Sam to confirm expansion proposal status',
          urgency: 'high',
        },
        {
          action: 'Coordinate with Brad Lightcap to accelerate internal review timeline',
          urgency: 'high',
        },
        {
          action: 'Prepare co-development one-pager tailored to Sam\'s AGI mission framing',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Sam was 19 when he co-founded Loopt, one of the first location-based social apps.',
        'He became President of Y Combinator at 28—the youngest in YC\'s history.',
        'Sam is known for his "thinking in decades, not quarters" decision-making philosophy.',
      ],
      talkingPoints: [
        'Aviso\'s forecasting models have driven 18–22% improvement in pipeline accuracy for AI-native companies',
        'Co-development opportunity: integrating Aviso\'s deal intelligence with OpenAI enterprise tooling',
        'Revenue operations excellence is a force multiplier for OpenAI\'s enterprise growth mission',
        'Q2 expansion covers 120 additional seats with a dedicated customer success pod',
      ],
    },
  },

  'oai-002': {
    contactId: 'oai-002',
    disc: {
      primary: 'I',
      scores: { D: 70, I: 84, S: 38, C: 30 },
      description:
        'Greg is an enthusiastic champion who builds coalitions and advocates strongly for tools he believes in. He communicates with energy and is most effective when he\'s enrolled in a vision.',
      communicationStyle:
        'Collaborative and visionary. Use storytelling, concrete use cases, and peer validation. He responds well to shared excitement and partnership framing.',
      traits: [
        'Highly collaborative and team-oriented',
        'Visionary with strong interpersonal influence',
        'Energetic advocate once committed',
        'Prefers dialogue over one-way presentations',
      ],
      engagementTips: [
        'Involve Greg early in design decisions—he wants to co-create, not just approve',
        'Reference other engineering leaders who champion Aviso',
        'Follow up quickly—he moves fast and appreciates responsiveness',
        'Share product roadmap previews to keep him invested',
      ],
    },
    interactions: [
      {
        id: 'oai-002-int-1',
        type: 'meeting',
        date: '2026-01-08',
        subject: 'Product Roadmap Preview: AI Forecasting 2026',
        summary:
          'Greg joined an early-access briefing on Aviso\'s 2026 product roadmap. He was visibly enthusiastic about the deal velocity scoring feature and asked to be on the beta list.',
        sentiment: 'positive',
        sentimentScore: 85,
        participants: ['Greg Brockman', 'Kevin Weil', 'RKV'],
        snippet: '"This is exactly the kind of signal layer we\'ve been missing. Put me on the beta."',
      },
      {
        id: 'oai-002-int-2',
        type: 'email',
        date: '2026-01-20',
        subject: 'Beta Access Confirmation + Onboarding Plan',
        summary:
          'Confirmed Greg on the deal velocity scoring beta. He replied within the hour with specific use cases he wanted to test.',
        sentiment: 'positive',
        sentimentScore: 88,
        snippet:
          '"Already thinking about how this maps to our enterprise pipeline reviews. Let\'s set up a working session."',
      },
      {
        id: 'oai-002-int-3',
        type: 'call',
        date: '2026-02-03',
        subject: 'Beta Feedback: Deal Velocity Scoring',
        summary:
          'Greg shared detailed feedback from a two-week beta run. Positive overall; flagged a UX friction point in the pipeline view that the product team addressed.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet:
          '"The signal quality is strong. The interface needs work but the underlying model is solid."',
      },
      {
        id: 'oai-002-int-4',
        type: 'meeting',
        date: '2026-02-18',
        subject: 'Internal Champion Briefing: Expansion Case',
        summary:
          'Greg presented an internal ROI summary to Sam and Brad, using Aviso data from the beta. He positioned Aviso as a strategic infrastructure layer.',
        sentiment: 'positive',
        sentimentScore: 92,
        participants: ['Greg Brockman', 'Sam Altman', 'Brad Lightcap', 'RKV'],
        snippet:
          '"I\'ve been using this for six weeks. The pipeline accuracy improvement is real and it compounds."',
      },
      {
        id: 'oai-002-int-5',
        type: 'email',
        date: '2026-03-06',
        subject: 'Intro Request: Aviso × OpenAI Engineering Forum',
        summary:
          'Greg proactively asked to feature Aviso at OpenAI\'s internal engineering forum as a best-practice AI tool adoption case study.',
        sentiment: 'positive',
        sentimentScore: 95,
        snippet:
          '"Would Aviso be open to presenting at our engineering forum? I think the adoption story would resonate."',
      },
      {
        id: 'oai-002-int-6',
        type: 'meeting',
        date: '2026-03-19',
        subject: 'Engineering Forum Presentation',
        summary:
          'Aviso presented to 40+ OpenAI engineers. Greg facilitated Q&A and endorsed the tool publicly. Multiple engineers signed up for individual access post-session.',
        sentiment: 'positive',
        sentimentScore: 94,
        participants: ['Greg Brockman', 'Liam Fedus', 'Anna Chen', 'RKV'],
        snippet: '"This is the kind of AI-native tooling we should be building our ops around."',
      },
      {
        id: 'oai-002-int-7',
        type: 'call',
        date: '2026-04-01',
        subject: 'Q2 Expansion: Greg\'s Advocacy Plan',
        summary:
          'Brief call where Greg outlined his plan to advocate for the Q2 expansion internally. Confirmed he would speak with procurement and legal directly.',
        sentiment: 'positive',
        sentimentScore: 90,
        snippet: '"Leave procurement to me. I\'ll get Marcus aligned before the end of the week."',
      },
    ],
    linkedin: {
      headline: 'President at OpenAI | Co-founder | Building AGI',
      connections: 21000,
      experience: [
        { title: 'President & Co-founder', company: 'OpenAI', duration: '2015 – Present' },
        { title: 'Engineer', company: 'Stripe', duration: '2010 – 2015' },
        { title: 'Research Assistant', company: 'MIT', duration: '2008 – 2010' },
      ],
      recentPosts: [
        {
          date: '2026-04-03',
          text: 'The best AI tools are the ones that make your team smarter—not just faster. We\'ve been leaning into AI-native revenue tooling this quarter and the results are compelling.',
          likes: 8900,
          comments: 620,
        },
        {
          date: '2026-02-22',
          text: 'Ran our beta review for deal velocity scoring this week. If you\'re not thinking about pipeline signal quality, you\'re leaving predictability on the table.',
          likes: 5400,
          comments: 380,
        },
        {
          date: '2026-01-12',
          text: 'Excited about the wave of AI-native B2B infrastructure tools coming this year. The quality bar is finally high enough to trust in production.',
          likes: 6700,
          comments: 450,
        },
      ],
      skills: [
        'Machine Learning',
        'Distributed Systems',
        'Product Leadership',
        'Engineering Management',
        'AI Infrastructure',
      ],
      mutualConnections: 18,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'How did the engineering forum attendance translate into hands-on usage—are the engineers sticking with Aviso post-session?',
        'You mentioned aligning Marcus before end of week. What\'s the best way I can support that conversation?',
        'We\'re building a customer advisory board—you\'d be a natural fit given your beta involvement.',
      ],
      followUpActions: [
        {
          action: 'Send Greg a draft customer advisory board invitation',
          urgency: 'medium',
        },
        {
          action: 'Provide Greg with a procurement-ready one-pager to share with Marcus Reid',
          urgency: 'high',
        },
        {
          action: 'Share updated product roadmap for H2 2026 to maintain his champion momentum',
          urgency: 'medium',
        },
        {
          action: 'Confirm post-forum individual access signups and send activation links',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Greg is one of the few people who built infrastructure at Stripe before it became a $100B company.',
        'He has publicly described himself as more of a "builder" than a "manager"—he stays hands-on in technical decisions.',
        'Greg co-founded OpenAI at 27, alongside Sam Altman and others, without a formal AI research background.',
      ],
      talkingPoints: [
        'Beta usage translated into a 91% positive signal on deal velocity accuracy—the strongest result in our cohort',
        'Greg\'s engineering forum endorsement created organic pull from 12+ individual contributors',
        'Customer advisory board seat would give Greg early access to roadmap features before GA',
        'Aviso\'s open API enables integration with OpenAI\'s internal tooling stack',
      ],
    },
  },

  'oai-003': {
    contactId: 'oai-003',
    disc: {
      primary: 'C',
      scores: { D: 48, I: 28, S: 44, C: 85 },
      description:
        'Mira is a high-conscientiousness technical leader who evaluates tools rigorously. She has become less responsive recently, suggesting unmet expectations or competing priorities.',
      communicationStyle:
        'Analytical and precise. Lead with technical depth, model architecture details, and accuracy metrics. Avoid hype or vague claims—she will probe assumptions.',
      traits: [
        'Deep technical evaluator',
        'High standards and skeptical of vendor claims',
        'Systematic thinker who values documentation',
        'Reserved in group settings; candid in 1:1s',
      ],
      engagementTips: [
        'Send technical whitepapers and model cards before meetings',
        'Acknowledge any known limitations proactively—she will find them',
        'Request a 1:1 technical deep-dive rather than a group presentation',
        'Follow up with written summaries; she values thoroughness',
      ],
    },
    interactions: [
      {
        id: 'oai-003-int-1',
        type: 'meeting',
        date: '2026-01-12',
        subject: 'Technical Due Diligence: Aviso Model Architecture',
        summary:
          'Mira led a two-hour technical review of Aviso\'s forecasting model. She asked detailed questions about training data, feature engineering, and model drift detection. Session was constructive.',
        sentiment: 'positive',
        sentimentScore: 75,
        participants: ['Mira Murati', 'Anna Chen', 'RKV'],
        snippet:
          '"Walk me through how the model handles distribution shift when the enterprise sales cycle changes."',
      },
      {
        id: 'oai-003-int-2',
        type: 'email',
        date: '2026-01-26',
        subject: 'Technical Documentation Request',
        summary:
          'Mira requested the model card, training data lineage, and API rate limit documentation. All materials were delivered within 24 hours.',
        sentiment: 'neutral',
        sentimentScore: 62,
        snippet:
          '"Before we go further, I need the model card and data lineage docs. Can you send those this week?"',
      },
      {
        id: 'oai-003-int-3',
        type: 'email',
        date: '2026-02-14',
        subject: 'Technical Feedback: Model Card Review',
        summary:
          'Mira returned detailed written feedback on the model card. She flagged concerns about the recency bias in training data and asked for mitigation documentation.',
        sentiment: 'neutral',
        sentimentScore: 55,
        snippet:
          '"The recency bias section is insufficient. How does the model handle deals that close outside the training distribution?"',
      },
      {
        id: 'oai-003-int-4',
        type: 'call',
        date: '2026-03-01',
        subject: 'Follow-up: Bias Mitigation Response',
        summary:
          'Presented the updated model card and bias mitigation approach. Mira was noticeably less engaged than in January. She acknowledged the response but did not commit to next steps.',
        sentiment: 'neutral',
        sentimentScore: 48,
        snippet: '"Thanks for the update. I\'ll review internally and get back to you."',
      },
      {
        id: 'oai-003-int-5',
        type: 'email',
        date: '2026-03-20',
        subject: 'Q2 Technical Integration Planning',
        summary:
          'Sent a Q2 integration planning agenda requesting Mira\'s input. No response received as of April 10.',
        sentiment: 'negative',
        sentimentScore: 35,
        snippet: 'No reply received. Last read receipt: 2026-03-22.',
      },
    ],
    linkedin: {
      headline: 'CTO at OpenAI | Multimodal AI | Former Tesla AI',
      connections: 16800,
      experience: [
        { title: 'CTO', company: 'OpenAI', duration: '2022 – Present' },
        { title: 'VP of AI & Autopilot Engineering', company: 'Tesla', duration: '2018 – 2022' },
        { title: 'Research Scientist', company: 'OpenAI', duration: '2018 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-03-30',
          text: 'Responsible deployment of AI systems requires rigorous evaluation pipelines. We\'re raising the bar on model transparency across all OpenAI products.',
          likes: 9800,
          comments: 740,
        },
        {
          date: '2026-02-08',
          text: 'Thinking carefully about what "production-ready" means for AI tools in enterprise settings. The bar is higher than most vendors acknowledge.',
          likes: 7200,
          comments: 580,
        },
        {
          date: '2026-01-18',
          text: 'Technical due diligence on AI vendors is non-negotiable. If you can\'t explain your training data lineage, I\'m not deploying your model.',
          likes: 11400,
          comments: 920,
        },
      ],
      skills: [
        'Machine Learning Systems',
        'Model Evaluation',
        'AI Safety',
        'Technical Leadership',
        'Multimodal AI',
      ],
      mutualConnections: 7,
    },
    riskSignals: [
      {
        severity: 'high',
        signal:
          'No response to Q2 integration planning email sent 2026-03-20. Last engagement dropped from weekly to once per month.',
        date: '2026-04-02',
        source: 'email',
      },
      {
        severity: 'medium',
        signal:
          'Tone shift observed from March 1 call—Mira declined to commit to next steps despite positive model card revision.',
        date: '2026-03-01',
        source: 'call',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Your recent post on production-readiness standards resonated with our model review process—wanted to share how we addressed the points you raised.',
        'We shipped an update to the model card based on your February feedback—would a 30-minute walkthrough be useful?',
        'Is there a technical concern we haven\'t fully addressed? I want to make sure we\'re not missing something.',
      ],
      followUpActions: [
        {
          action: 'Send a direct re-engagement note to Mira referencing the updated model documentation',
          urgency: 'high',
        },
        {
          action: 'Request a 1:1 technical session to address any outstanding concerns before Q2 planning stalls',
          urgency: 'high',
        },
        {
          action: 'Ask Greg Brockman to check in with Mira informally on her current priorities',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Mira was a core contributor to GPT-3 and GPT-4—two of the most impactful language models ever deployed.',
        'She left and rejoined OpenAI, bringing deep Tesla autonomy experience back into the AI safety conversation.',
        'Mira has spoken publicly about the importance of "boring reliability" over flashy benchmarks in production AI.',
      ],
      talkingPoints: [
        'Updated model card now includes a dedicated section on distribution shift with quantitative benchmarks',
        'Aviso\'s bias mitigation pipeline runs weekly recalibration against live deal data',
        'We share model evaluation reports with technical stakeholders on a quarterly basis',
        'API documentation has been expanded with rate limits, error codes, and versioning policy',
      ],
    },
  },

  'oai-004': {
    contactId: 'oai-004',
    disc: {
      primary: 'S',
      scores: { D: 58, I: 65, S: 80, C: 55 },
      description:
        'Brad is a steady, process-oriented COO who champions tools that create organizational efficiency. He values reliability, clear ownership, and measurable outcomes.',
      communicationStyle:
        'Warm but structured. He appreciates when you come prepared with clear timelines, roles, and success metrics. Avoid ambiguity in commitments.',
      traits: [
        'Execution-focused and dependable',
        'Strong cross-functional collaborator',
        'Values process documentation and clear ownership',
        'Builds trust through consistent follow-through',
      ],
      engagementTips: [
        'Always bring a clear implementation timeline and named owners',
        'Reference operational efficiency metrics, not just revenue impact',
        'Keep him updated proactively—he dislikes surprises',
        'Acknowledge the impact on his team\'s workload when proposing changes',
      ],
    },
    interactions: [
      {
        id: 'oai-004-int-1',
        type: 'email',
        date: '2026-01-10',
        subject: 'Expansion Proposal Review Request',
        summary:
          'Brad was looped in by Sam Altman to review the expansion proposal. He responded promptly and requested a dedicated ops review session.',
        sentiment: 'positive',
        sentimentScore: 78,
        snippet:
          '"Sam forwarded this. Let\'s set up a proper ops review—I want to understand the implementation lift before we commit."',
      },
      {
        id: 'oai-004-int-2',
        type: 'meeting',
        date: '2026-01-22',
        subject: 'Operations Review: Aviso Expansion',
        summary:
          'Detailed review of onboarding requirements, data integration specs, and change management plan. Brad was thorough and engaged; he approved the ops plan pending procurement review.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Brad Lightcap', 'RKV', 'Marcus Reid'],
        snippet:
          '"The onboarding plan looks solid. My concern is the data migration timeline—can we compress it?"',
      },
      {
        id: 'oai-004-int-3',
        type: 'call',
        date: '2026-02-05',
        subject: 'Data Migration Timeline Acceleration',
        summary:
          'Confirmed a compressed 6-week migration timeline vs. the original 10 weeks. Brad appreciated the flexibility and flagged it as a key decision factor.',
        sentiment: 'positive',
        sentimentScore: 85,
        snippet:
          '"Six weeks works. That\'s the kind of responsiveness that makes a vendor a partner."',
      },
      {
        id: 'oai-004-int-4',
        type: 'email',
        date: '2026-02-20',
        subject: 'Implementation Owner Assignment',
        summary:
          'Brad formally assigned an internal implementation owner and shared the contact. This indicates active internal mobilization toward signing.',
        sentiment: 'positive',
        sentimentScore: 88,
        snippet:
          '"I\'ve assigned Jordan Park as our internal point of contact. Please loop them in on all implementation communications."',
      },
      {
        id: 'oai-004-int-5',
        type: 'meeting',
        date: '2026-03-10',
        subject: 'Procurement Alignment: Marcus Reid',
        summary:
          'Brad facilitated a three-way meeting with Marcus Reid to address procurement concerns. He helped bridge the gap on data security requirements.',
        sentiment: 'positive',
        sentimentScore: 80,
        participants: ['Brad Lightcap', 'Marcus Reid', 'RKV'],
        snippet:
          '"Marcus, I\'ve reviewed the security docs. This is comparable to what we have with our other tier-1 vendors."',
      },
      {
        id: 'oai-004-int-6',
        type: 'email',
        date: '2026-03-28',
        subject: 'Contract Red-Lines: Round 1',
        summary:
          'Brad shared the first round of contract red-lines. Most changes are standard legal boilerplate; two items require legal review on the Aviso side.',
        sentiment: 'positive',
        sentimentScore: 76,
        snippet:
          '"These are mostly standard—the two items flagged in yellow will need your legal team to weigh in."',
      },
      {
        id: 'oai-004-int-7',
        type: 'call',
        date: '2026-04-07',
        subject: 'Contract Status: Legal Review Update',
        summary:
          'Brad confirmed legal review is proceeding and expects a clean response by April 18. Expansion is on track to close by end of April.',
        sentiment: 'positive',
        sentimentScore: 87,
        snippet:
          '"We\'re on track. Legal should have responses back by the 18th. Plan for April close."',
      },
    ],
    linkedin: {
      headline: 'COO at OpenAI | Scaling AI to benefit humanity',
      connections: 14200,
      experience: [
        { title: 'COO', company: 'OpenAI', duration: '2020 – Present' },
        { title: 'General Partner', company: 'Y Combinator', duration: '2016 – 2020' },
        { title: 'VP Finance & Operations', company: 'Stripe', duration: '2012 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-04-05',
          text: 'Operational excellence in AI companies isn\'t about moving fast and breaking things. It\'s about building systems that can scale without accumulating technical and organizational debt.',
          likes: 6100,
          comments: 410,
        },
        {
          date: '2026-03-12',
          text: 'Vendor selection at scale requires more than a feature checklist. Integration complexity and implementation support are where deals succeed or fail.',
          likes: 4800,
          comments: 320,
        },
        {
          date: '2026-01-28',
          text: 'The COO\'s job in 2026: making sure AI tools work together, not just independently. Interoperability is the new moat.',
          likes: 5500,
          comments: 390,
        },
      ],
      skills: [
        'Operations Management',
        'Finance',
        'Scaling Organizations',
        'Vendor Management',
        'Strategic Planning',
      ],
      mutualConnections: 15,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Legal review is on track for the 18th—anything I can do to help your team move faster on their end?',
        'Your post on interoperability is spot-on. Want to see how we\'re approaching the integration with your existing RevOps stack?',
        'Is Jordan Park everything they need from us to prepare for the implementation kickoff?',
      ],
      followUpActions: [
        {
          action: 'Deliver legal red-line responses by April 15 to stay ahead of Brad\'s April 18 timeline',
          urgency: 'high',
        },
        {
          action: 'Send implementation kickoff checklist to Jordan Park (Brad\'s assigned owner)',
          urgency: 'high',
        },
        {
          action: 'Schedule post-close executive review with Brad to confirm success metrics',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Brad joined OpenAI from Y Combinator, where he\'d backed some of the most successful AI startups of the decade.',
        'He was integral to scaling Stripe\'s operations from $1B to $35B valuation.',
        'Brad is known for his methodical approach to vendor evaluation—he has a personal checklist of 12 criteria.',
      ],
      talkingPoints: [
        'Compressed 6-week migration timeline confirmed—removes the biggest operational risk he flagged',
        'Jordan Park onboarding: we have a dedicated CSM and technical onboarding lead ready',
        'Contract clean-up is minimal—two legal items are standard SaaS data processing addenda',
        'Post-close 90-day success plan includes weekly ops check-ins with Brad\'s team',
      ],
    },
  },

  'oai-005': {
    contactId: 'oai-005',
    disc: {
      primary: 'C',
      scores: { D: 42, I: 32, S: 62, C: 82 },
      description:
        'Sarah is a disciplined CFO with high analytical standards. She evaluates tools through a financial risk and ROI lens and is cautious about committing to vendors without quantified business cases.',
      communicationStyle:
        'Measured and data-driven. Speak in financial terms—NPV, payback period, cost per seat, avoided cost. Avoid vague business value claims.',
      traits: [
        'Financially rigorous and detail-oriented',
        'Risk-averse and thorough in vendor evaluation',
        'Prefers written proposals over verbal commitments',
        'Long-term thinker with a focus on unit economics',
      ],
      engagementTips: [
        'Lead with a formal ROI model, not anecdotes',
        'Include TCO (total cost of ownership) breakdown',
        'Provide references from CFOs at comparable companies',
        'Be specific about pricing terms and renewal conditions',
      ],
    },
    interactions: [
      {
        id: 'oai-005-int-1',
        type: 'email',
        date: '2026-01-18',
        subject: 'Aviso ROI Model Request',
        summary:
          'Sarah was cc\'d on the expansion proposal and responded to request a formal ROI model with peer benchmarks.',
        sentiment: 'neutral',
        sentimentScore: 55,
        snippet:
          '"I\'d need a proper ROI model with named customer benchmarks before I can weigh in on the financial case."',
      },
      {
        id: 'oai-005-int-2',
        type: 'email',
        date: '2026-02-01',
        subject: 'ROI Model Delivery',
        summary:
          'Sent a tailored ROI model with three scenarios (conservative, base, optimistic) and three CFO references. Sarah acknowledged receipt but has not followed up.',
        sentiment: 'neutral',
        sentimentScore: 58,
        snippet: 'Delivered. Read receipt confirmed 2026-02-03. No follow-up from Sarah.',
      },
      {
        id: 'oai-005-int-3',
        type: 'meeting',
        date: '2026-02-25',
        subject: 'Finance Review: Aviso Expansion Budget',
        summary:
          'Sarah participated in the budget review meeting led by Brad. She asked specific questions about the implementation cost and data migration fees. Left without objections.',
        sentiment: 'neutral',
        sentimentScore: 62,
        participants: ['Sarah Friar', 'Brad Lightcap', 'RKV'],
        snippet:
          '"What\'s the all-in number including implementation and onboarding? I want the total commitment."',
      },
      {
        id: 'oai-005-int-4',
        type: 'call',
        date: '2026-03-14',
        subject: 'Pricing Structure Clarification',
        summary:
          'Brief call to clarify per-seat pricing, volume discount tiers, and multi-year terms. Sarah was direct and efficient; no new objections raised.',
        sentiment: 'neutral',
        sentimentScore: 65,
        snippet:
          '"Understood on the volume tiers. Send me the multi-year term sheet and I\'ll have finance review it."',
      },
      {
        id: 'oai-005-int-5',
        type: 'email',
        date: '2026-04-04',
        subject: 'Multi-Year Term Sheet',
        summary:
          'Sent the multi-year term sheet. Sarah acknowledged receipt and routed to procurement. No concerns flagged.',
        sentiment: 'neutral',
        sentimentScore: 60,
        snippet: '"Routing to procurement. I\'ll flag if finance has further questions."',
      },
    ],
    linkedin: {
      headline: 'CFO at OpenAI | Former CEO Nextdoor | Operator & Investor',
      connections: 18600,
      experience: [
        { title: 'CFO', company: 'OpenAI', duration: '2023 – Present' },
        { title: 'CEO', company: 'Nextdoor', duration: '2018 – 2023' },
        { title: 'CFO', company: 'Square', duration: '2012 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-03-22',
          text: 'The best enterprise software investments share a common trait: they reduce variance in outcomes. Predictability is the CFO\'s most undervalued KPI.',
          likes: 4200,
          comments: 280,
        },
        {
          date: '2026-02-10',
          text: 'TCO modeling for AI tools has to include implementation drag, re-training costs, and the hidden cost of adoption failure. Most vendors only show you the license line.',
          likes: 5800,
          comments: 440,
        },
        {
          date: '2026-01-07',
          text: 'Starting 2026 with a clear mandate: every dollar we spend on operational tooling should have a measurable return within 18 months.',
          likes: 3900,
          comments: 260,
        },
      ],
      skills: [
        'Financial Planning & Analysis',
        'Corporate Finance',
        'Investor Relations',
        'SaaS Metrics',
        'M&A',
      ],
      mutualConnections: 9,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your post on variance reduction as a CFO KPI aligns exactly with how Aviso\'s customers frame our ROI—happy to share the data.',
        'Have you had a chance to review the multi-year term sheet? Finance usually has questions on the auto-renewal clause.',
        'We have a CFO reference at a comparable AI-first company who\'d be happy to share their 12-month experience—should I connect you?',
      ],
      followUpActions: [
        {
          action: 'Check with Brad if Sarah has reviewed the multi-year term sheet and has any questions',
          urgency: 'medium',
        },
        {
          action: 'Arrange a CFO-to-CFO reference call with a peer company to strengthen the financial case',
          urgency: 'medium',
        },
        {
          action: 'Send a one-page ROI summary formatted for executive finance review (not a slide deck)',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Sarah took Nextdoor to IPO in 2021 after scaling it as CEO from a neighborhood app to a global community platform.',
        'She was previously CFO of Square and helped architect their financial infrastructure during hyper-growth.',
        'Sarah is known for asking "what\'s the failure mode?" before approving any major vendor commitment.',
      ],
      talkingPoints: [
        'Base-case ROI model shows 14-month payback period based on reduced forecasting variance and avoided lost deals',
        'All-in cost including implementation is fully disclosed in the term sheet—no surprise fees',
        'Multi-year commitment includes price protection against list price increases',
        'CFO benchmark data available from three comparable AI-native enterprises',
      ],
    },
  },

  'oai-006': {
    contactId: 'oai-006',
    disc: {
      primary: 'C',
      scores: { D: 38, I: 30, S: 50, C: 88 },
      description:
        'Jakub is a deeply analytical research leader who approaches every decision with scientific rigor. He is curious and open to new ideas but demands technical credibility before forming opinions.',
      communicationStyle:
        'Precise and intellectually driven. Engage with research questions, not sales pitches. Reference published papers, benchmark datasets, and ablation results.',
      traits: [
        'Intellectually curious and research-oriented',
        'High bar for technical evidence and reproducibility',
        'Thoughtful and deliberate in communication',
        'Collaborative within trusted technical networks',
      ],
      engagementTips: [
        'Frame conversations around research questions, not business outcomes',
        'Share technical documentation, not marketing materials',
        'Reference relevant ML papers when discussing model architecture',
        'Be patient—he thinks carefully before responding',
      ],
    },
    interactions: [
      {
        id: 'oai-006-int-1',
        type: 'meeting',
        date: '2026-01-30',
        subject: 'Technical Exchange: Forecasting Model Foundations',
        summary:
          'Introductory technical meeting arranged by Greg Brockman. Jakub was curious about the underlying model architecture and asked nuanced questions about temporal modeling approaches.',
        sentiment: 'positive',
        sentimentScore: 76,
        participants: ['Jakub Pachocki', 'RKV'],
        snippet:
          '"Interesting. Are you using attention-based temporal models or more classical autoregressive approaches?"',
      },
      {
        id: 'oai-006-int-2',
        type: 'email',
        date: '2026-02-12',
        subject: 'Technical Paper Sharing: Deal Velocity Scoring Architecture',
        summary:
          'Sent Jakub the internal technical paper on the deal velocity scoring model. He replied with a thoughtful response and two follow-up questions about the training regime.',
        sentiment: 'positive',
        sentimentScore: 78,
        snippet:
          '"Thank you for the paper. I have questions about the curriculum learning approach in section 3.2."',
      },
      {
        id: 'oai-006-int-3',
        type: 'call',
        date: '2026-03-05',
        subject: 'Deep Dive: Model Training Methodology',
        summary:
          'An hour-long technical call where Jakub and Aviso\'s research team discussed the training methodology in depth. Jakub was engaged and offered two suggestions for improving temporal generalization.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Jakub Pachocki', 'RKV'],
        snippet:
          '"The contrastive loss approach is clever. Have you tried combining it with a calendar-aware positional encoding?"',
      },
      {
        id: 'oai-006-int-4',
        type: 'email',
        date: '2026-03-22',
        subject: 'Sharing Research Update: Temporal Generalization Improvements',
        summary:
          'Shared an updated technical note incorporating Jakub\'s suggestions from the March call. He acknowledged it positively and mentioned it to Greg Brockman.',
        sentiment: 'positive',
        sentimentScore: 82,
        snippet: '"These updates look promising. I mentioned this exchange to Greg—he was interested."',
      },
      {
        id: 'oai-006-int-5',
        type: 'email',
        date: '2026-04-06',
        subject: 'Invitation: Aviso Research Symposium (Virtual)',
        summary:
          'Invited Jakub to a virtual research symposium on AI in revenue operations. He accepted and submitted a discussion question in advance.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet: '"I\'ll attend. Sending a discussion question ahead of the session."',
      },
    ],
    linkedin: {
      headline: 'Chief Research Officer at OpenAI | Deep Learning | RL | Optimization',
      connections: 12400,
      experience: [
        { title: 'Chief Research Officer', company: 'OpenAI', duration: '2023 – Present' },
        { title: 'Research Scientist', company: 'OpenAI', duration: '2016 – 2023' },
        { title: 'PhD, Computer Science', company: 'University of Warsaw', duration: '2011 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-04-01',
          text: 'Good research is 80% finding the right question. The best practitioners I know spend more time on problem formulation than on experiments.',
          likes: 7100,
          comments: 520,
        },
        {
          date: '2026-02-28',
          text: 'Temporal generalization in sequential decision-making remains one of the most underappreciated challenges in applied ML. Happy to discuss approaches.',
          likes: 4900,
          comments: 380,
        },
        {
          date: '2026-01-20',
          text: 'Excited to see more applied ML teams sharing technical papers. The gap between academic research and production systems is narrowing.',
          likes: 6300,
          comments: 470,
        },
      ],
      skills: [
        'Deep Learning',
        'Reinforcement Learning',
        'Mathematical Optimization',
        'Research Leadership',
        'ML Systems',
      ],
      mutualConnections: 6,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your post on temporal generalization is directly relevant to our latest model update—happy to share the experiments.',
        'What\'s the most interesting research question you\'re working on at OpenAI this quarter?',
        'We incorporated your calendar-aware positional encoding suggestion—the results improved by 3.4% on holdout. Worth discussing at the symposium.',
      ],
      followUpActions: [
        {
          action: 'Send Jakub the agenda and speaker list for the research symposium',
          urgency: 'medium',
        },
        {
          action: 'Explore co-authoring a technical blog post or whitepaper with Jakub post-symposium',
          urgency: 'low',
        },
        {
          action: 'Share experimental results from his positional encoding suggestion before the symposium',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Jakub was a national-level math olympiad competitor in Poland before pursuing machine learning research.',
        'He has co-authored papers on GPT-4, reinforcement learning at scale, and large-scale optimization.',
        'Jakub is one of the few research leaders who reads every technical paper submitted to his team personally.',
      ],
      talkingPoints: [
        'Aviso\'s research team publishes internal technical notes quarterly—available to strategic partners',
        'His positional encoding suggestion improved temporal generalization by 3.4% on the holdout set',
        'Research symposium on April 24 covers applied ML in revenue operations with 8 speakers',
        'Open invitation to contribute a research perspective on ML in enterprise decision systems',
      ],
    },
  },

  'oai-007': {
    contactId: 'oai-007',
    disc: {
      primary: 'I',
      scores: { D: 65, I: 82, S: 40, C: 38 },
      description:
        'Kevin is an energetic product leader with strong opinions about user experience and product adoption. He advocates for tools that his team will actually use and champions elegant UX over raw capability.',
      communicationStyle:
        'Enthusiastic and opinionated. Lead with user experience, adoption metrics, and competitive differentiation. He appreciates product demos over slide decks.',
      traits: [
        'User-obsessed product thinker',
        'Strong communicator with high charisma',
        'Moves fast and prefers action over analysis',
        'Competitive and aware of market alternatives',
      ],
      engagementTips: [
        'Open with a live product demo—he engages most when he can interact directly',
        'Reference NPS and adoption metrics from comparable product teams',
        'Ask about his product priorities and connect Aviso to them explicitly',
        'Keep communications visual and concise—no long email threads',
      ],
    },
    interactions: [
      {
        id: 'oai-007-int-1',
        type: 'meeting',
        date: '2026-01-14',
        subject: 'Product Demo: Aviso Pipeline Intelligence',
        summary:
          'Live product demo with Kevin and two of his product managers. Kevin was visibly engaged by the conversational intelligence features and asked about the mobile experience.',
        sentiment: 'positive',
        sentimentScore: 83,
        participants: ['Kevin Weil', 'RKV'],
        snippet:
          '"The call summary AI is impressive. Does this work on mobile? My team lives on their phones."',
      },
      {
        id: 'oai-007-int-2',
        type: 'email',
        date: '2026-01-28',
        subject: 'Mobile App Feature Overview',
        summary:
          'Sent the mobile app feature overview with screenshots and adoption stats from enterprise customers. Kevin forwarded it to his team with a positive note.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet:
          '"Sharing with the team—the mobile UX looks solid. This addresses my main concern."',
      },
      {
        id: 'oai-007-int-3',
        type: 'call',
        date: '2026-02-11',
        subject: 'Product Feedback: Pipeline View UX',
        summary:
          'Kevin shared unsolicited feedback on the pipeline view UX after a trial. He flagged three specific friction points and suggested a simplified view for executive users.',
        sentiment: 'positive',
        sentimentScore: 77,
        snippet:
          '"The pipeline view is too dense for exec reviews. Can you add a \'director mode\' with fewer fields?"',
      },
      {
        id: 'oai-007-int-4',
        type: 'meeting',
        date: '2026-02-26',
        subject: 'Product Roadmap Discussion: Director Mode Feature',
        summary:
          'Kevin joined a product roadmap discussion and confirmed his team would beta test the simplified director mode view. He offered to provide structured feedback over 30 days.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Kevin Weil', 'RKV'],
        snippet:
          '"Put me down for the beta. I\'ll run it with my team for 30 days and give you structured feedback."',
      },
      {
        id: 'oai-007-int-5',
        type: 'email',
        date: '2026-03-18',
        subject: 'Director Mode Beta: Feedback Summary',
        summary:
          'Kevin delivered a detailed 2-page feedback document on the director mode beta. Mostly positive; two minor UX items flagged. He rated it 8.5/10.',
        sentiment: 'positive',
        sentimentScore: 85,
        snippet: '"Overall 8.5/10. Fix the filter persistence bug and I\'d call it production-ready."',
      },
      {
        id: 'oai-007-int-6',
        type: 'call',
        date: '2026-04-03',
        subject: 'Expansion Discussion: Product Team Seats',
        summary:
          'Kevin confirmed he wants Aviso extended to his entire 30-person product team. He is aligned with Brad on the expansion and will co-sign the business case.',
        sentiment: 'positive',
        sentimentScore: 90,
        snippet:
          '"I want this for my whole team. Brad knows—we\'re aligned. Let\'s just get it done."',
      },
    ],
    linkedin: {
      headline: 'Chief Product Officer at OpenAI | Twitter/X | Instagram | Product = Mission',
      connections: 22800,
      experience: [
        { title: 'Chief Product Officer', company: 'OpenAI', duration: '2023 – Present' },
        { title: 'VP Product', company: 'Twitter/X', duration: '2019 – 2023' },
        { title: 'Co-founder', company: 'PeerIndex', duration: '2009 – 2012' },
      ],
      recentPosts: [
        {
          date: '2026-04-07',
          text: 'The fastest path to product adoption is removing friction, not adding features. We removed 3 steps from our internal pipeline review this week. Usage went up 40%.',
          likes: 8200,
          comments: 640,
        },
        {
          date: '2026-03-14',
          text: 'Finished a 30-day beta on a new pipeline intelligence tool. Initial signal is strong—will share a product takeaways post soon.',
          likes: 5600,
          comments: 380,
        },
        {
          date: '2026-01-19',
          text: 'AI tools that surface signal without requiring the user to ask are the ones that get embedded. Proactive intelligence > reactive search.',
          likes: 9800,
          comments: 720,
        },
      ],
      skills: [
        'Product Management',
        'User Experience',
        'Growth Strategy',
        'Consumer & Enterprise Products',
        'AI Product Design',
      ],
      mutualConnections: 14,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'The filter persistence bug Kevin flagged in the beta is fixed in our latest release—should we set up a quick verification session?',
        'Your post on removing friction resonated—we designed the director mode specifically around that principle.',
        'Kevin mentioned you\'re both aligned on the expansion—what\'s the fastest path to getting the product team activated?',
      ],
      followUpActions: [
        {
          action: 'Confirm filter persistence bug fix is deployed and notify Kevin directly',
          urgency: 'high',
        },
        {
          action: 'Send 30-person product team onboarding plan with a suggested kickoff date',
          urgency: 'high',
        },
        {
          action: 'Request a co-authored case study or testimonial quote from Kevin post-expansion',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Kevin worked at Instagram, Twitter, and now OpenAI—arguably the three most influential social and AI platforms of the decade.',
        'He is a vocal proponent of "opinionated products"—tools that make decisions for users rather than presenting infinite options.',
        'Kevin has a background in social network analysis, which informs how he thinks about relationship intelligence tools.',
      ],
      talkingPoints: [
        'Director mode beta scored 8.5/10—filter persistence fix is now in production',
        'Full 30-person product team expansion would bring OpenAI to 150+ total Aviso seats',
        'Mobile-first design ensures Kevin\'s team can use Aviso in field reviews and exec meetings',
        'Aviso\'s proactive deal alerts align with Kevin\'s philosophy of surfacing signal without requiring queries',
      ],
    },
  },

  'oai-008': {
    contactId: 'oai-008',
    disc: {
      primary: 'C',
      scores: { D: 44, I: 30, S: 56, C: 83 },
      description:
        'Liam is a methodical VP of Engineering who prioritizes system reliability and technical correctness. He is neutral on the Aviso expansion but could become an obstacle if integration concerns are not addressed.',
      communicationStyle:
        'Precise and systematic. Focus on API documentation, SLAs, and integration architecture. Avoid high-level benefits language—he wants specs.',
      traits: [
        'Detail-oriented with a focus on reliability',
        'Skeptical of vendor claims without documentation',
        'Collaborative but requires clear technical ownership',
        'Slow to commit; thorough in evaluation',
      ],
      engagementTips: [
        'Lead with integration architecture diagrams and API specs',
        'Reference uptime SLAs and incident response protocols',
        'Offer a dedicated technical integration engineer as a named contact',
        'Avoid rushed timelines—he values doing things correctly over moving fast',
      ],
    },
    interactions: [
      {
        id: 'oai-008-int-1',
        type: 'email',
        date: '2026-02-03',
        subject: 'Integration Architecture Review Request',
        summary:
          'Liam was looped in by Anna Chen for an integration review. He requested the API reference documentation and uptime SLA before scheduling a review call.',
        sentiment: 'neutral',
        sentimentScore: 58,
        snippet:
          '"Before we schedule anything, please send the API reference and SLA documentation. I review those first."',
      },
      {
        id: 'oai-008-int-2',
        type: 'email',
        date: '2026-02-08',
        subject: 'API Reference and SLA Documentation',
        summary:
          'Sent full API reference, uptime SLA (99.9%), and incident response runbook. Liam acknowledged receipt within 48 hours with no immediate questions.',
        sentiment: 'neutral',
        sentimentScore: 62,
        snippet: '"Received. I\'ll review and come back with questions."',
      },
      {
        id: 'oai-008-int-3',
        type: 'meeting',
        date: '2026-02-22',
        subject: 'Technical Integration Review',
        summary:
          'One-hour technical review covering API authentication, data flow, and webhook architecture. Liam asked detailed questions about rate limiting and idempotency guarantees.',
        sentiment: 'neutral',
        sentimentScore: 65,
        participants: ['Liam Fedus', 'Anna Chen', 'RKV'],
        snippet:
          '"What happens to the webhook payload if our consumer goes down? Is there a replay mechanism?"',
      },
      {
        id: 'oai-008-int-4',
        type: 'email',
        date: '2026-03-08',
        subject: 'Webhook Replay Architecture Documentation',
        summary:
          'Sent detailed documentation on the webhook replay mechanism, including retry logic, dead-letter queue, and manual replay API. Liam acknowledged and said it addressed his concern.',
        sentiment: 'neutral',
        sentimentScore: 68,
        snippet:
          '"The retry logic looks reasonable. Dead-letter queue is a requirement for us. Good that it\'s there."',
      },
      {
        id: 'oai-008-int-5',
        type: 'call',
        date: '2026-04-01',
        subject: 'Pre-Integration Sign-Off',
        summary:
          'Liam provided conditional sign-off on the integration architecture, pending confirmation of the dedicated technical integration engineer. No blockers raised.',
        sentiment: 'neutral',
        sentimentScore: 70,
        snippet:
          '"If you assign a named integration engineer, I\'m satisfied with the architecture. That\'s my one condition."',
      },
    ],
    linkedin: {
      headline: 'VP Engineering at OpenAI | Large-Scale ML Systems | Mixture of Experts',
      connections: 9800,
      experience: [
        { title: 'VP Engineering', company: 'OpenAI', duration: '2022 – Present' },
        { title: 'Research Scientist', company: 'Google Brain', duration: '2018 – 2022' },
        { title: 'PhD, Machine Learning', company: 'University of Montreal', duration: '2013 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-03-25',
          text: 'Reliability is a feature. Too many engineering teams treat uptime as a constraint rather than a first-class product requirement.',
          likes: 3200,
          comments: 210,
        },
        {
          date: '2026-02-15',
          text: 'Idempotency is not optional in distributed systems. If your API can\'t guarantee it, you\'re building on sand.',
          likes: 4100,
          comments: 310,
        },
      ],
      skills: [
        'Distributed Systems',
        'ML Infrastructure',
        'API Design',
        'Engineering Management',
        'Reliability Engineering',
      ],
      mutualConnections: 5,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'We\'ve confirmed a named integration engineer—can I introduce you to them directly before the integration kickoff?',
        'Your post on reliability as a feature aligns with how we think about our SLA commitments. Happy to share our incident retrospective process.',
        'Any remaining technical questions before we move to the integration kickoff phase?',
      ],
      followUpActions: [
        {
          action: 'Assign and introduce a named technical integration engineer to Liam before kickoff',
          urgency: 'high',
        },
        {
          action: 'Send a formal integration kickoff checklist to Liam and Anna Chen',
          urgency: 'medium',
        },
        {
          action: 'Schedule a technical handoff call between Liam\'s team and Aviso\'s integration engineer',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Liam is one of the original authors of the Switch Transformer paper, a foundational work on mixture-of-experts architectures.',
        'He spent four years at Google Brain working on large-scale distributed ML systems before joining OpenAI.',
        'Liam is known for maintaining detailed engineering decision logs on every system he owns.',
      ],
      talkingPoints: [
        'Named integration engineer assigned: ensures Liam has a single technical point of contact',
        '99.9% uptime SLA with a 4-hour P1 incident response commitment',
        'Webhook replay mechanism with dead-letter queue and manual replay API is fully documented',
        'API authentication uses OAuth 2.0 with service account support—compatible with OpenAI\'s IAM policies',
      ],
    },
  },

  'oai-009': {
    contactId: 'oai-009',
    disc: {
      primary: 'I',
      scores: { D: 72, I: 88, S: 42, C: 30 },
      description:
        'Diana is a high-energy sales champion who uses Aviso daily and advocates for it actively within her team. She is the most engaged contact in the OpenAI account and a key driver of the expansion.',
      communicationStyle:
        'Enthusiastic and direct. She communicates fast, appreciates speed, and values being in the loop. Keep her informed and treat her as a true partner.',
      traits: [
        'Highly motivated and competitive',
        'Relationship-oriented with strong internal influence',
        'Fast mover who values responsive partners',
        'Vocal advocate for tools she believes in',
      ],
      engagementTips: [
        'Respond to Diana within the same business day—she notices response time',
        'Share early access to new features before broader release',
        'Recognize her publicly when appropriate (customer story, case study)',
        'Keep her in the loop on account-level decisions—she is a key stakeholder',
      ],
    },
    interactions: [
      {
        id: 'oai-009-int-1',
        type: 'meeting',
        date: '2026-01-07',
        subject: 'Aviso Onboarding: Enterprise Sales Team',
        summary:
          'Diana led the onboarding kickoff for the OpenAI enterprise sales team. She was fully prepared, had pre-read the documentation, and drove the session agenda.',
        sentiment: 'positive',
        sentimentScore: 91,
        participants: ['Diana Wu', 'RKV'],
        snippet:
          '"I\'ve already read the docs. Let\'s skip the basics and go straight to the pipeline sync setup."',
      },
      {
        id: 'oai-009-int-2',
        type: 'call',
        date: '2026-01-16',
        subject: 'Week-1 Check-In: Adoption Status',
        summary:
          'Diana reported 85% team adoption in week 1—significantly above the benchmark of 55%. She flagged one rep who needed additional training.',
        sentiment: 'positive',
        sentimentScore: 93,
        snippet:
          '"85% adoption in week 1. Jordan is struggling—can you schedule a 1:1 session with him?"',
      },
      {
        id: 'oai-009-int-3',
        type: 'email',
        date: '2026-01-29',
        subject: 'Month-1 Usage Report + ROI Signal',
        summary:
          'Diana shared her own month-1 usage report showing a 22% improvement in pipeline call accuracy. She asked if Aviso could share this as a case study.',
        sentiment: 'positive',
        sentimentScore: 94,
        snippet:
          '"22% improvement in my first month. Can we turn this into a case study? I\'d be happy to participate."',
      },
      {
        id: 'oai-009-int-4',
        type: 'meeting',
        date: '2026-02-13',
        subject: 'Case Study Interview',
        summary:
          'Case study interview session with Diana. She was candid, articulate, and provided specific metrics. Draft sent back for review.',
        sentiment: 'positive',
        sentimentScore: 92,
        participants: ['Diana Wu', 'RKV'],
        snippet:
          '"Use the 22% number and the adoption stat. I want my team recognized—they did the work."',
      },
      {
        id: 'oai-009-int-5',
        type: 'call',
        date: '2026-02-27',
        subject: 'Expansion Conversation: Sales Team Growth',
        summary:
          'Diana raised the expansion conversation proactively. She is planning to hire 15 new AEs in Q2 and wants Aviso included in their onboarding from day one.',
        sentiment: 'positive',
        sentimentScore: 95,
        snippet:
          '"We\'re adding 15 reps in Q2. I want Aviso in their onboarding package on day one—not a week later."',
      },
      {
        id: 'oai-009-int-6',
        type: 'email',
        date: '2026-03-12',
        subject: 'Q2 Onboarding Plan for New Hires',
        summary:
          'Sent a customized Q2 onboarding plan for the 15 new hires. Diana approved it and forwarded to Brad Lightcap with a strong recommendation.',
        sentiment: 'positive',
        sentimentScore: 92,
        snippet:
          '"Forwarding to Brad. This is the standard I want for all new hire onboarding going forward."',
      },
      {
        id: 'oai-009-int-7',
        type: 'meeting',
        date: '2026-03-28',
        subject: 'Quarterly Business Review: Sales Performance',
        summary:
          'Diana presented her Q1 QBR to OpenAI leadership, citing Aviso as a key contributor to the 18% improvement in win rate. RKV was referenced in her slides.',
        sentiment: 'positive',
        sentimentScore: 96,
        participants: ['Diana Wu', 'Brad Lightcap', 'Kevin Weil', 'RKV'],
        snippet:
          '"Aviso is the reason our pipeline calls improved from 68% to 86% accuracy. It\'s not a tool anymore—it\'s infrastructure."',
      },
    ],
    linkedin: {
      headline: 'VP Enterprise Sales at OpenAI | Revenue Leader | AI-Driven Selling',
      connections: 17400,
      experience: [
        { title: 'VP Enterprise Sales', company: 'OpenAI', duration: '2022 – Present' },
        { title: 'Regional VP Sales', company: 'Salesforce', duration: '2017 – 2022' },
        { title: 'Enterprise Account Executive', company: 'Workday', duration: '2013 – 2017' },
      ],
      recentPosts: [
        {
          date: '2026-04-05',
          text: 'Q1 is closed. Our team went from 68% to 86% pipeline call accuracy. The biggest variable? We stopped guessing and started trusting our data. More details in our QBR.',
          likes: 7800,
          comments: 580,
        },
        {
          date: '2026-03-01',
          text: 'Hiring 15 enterprise AEs in Q2. Looking for people who embrace AI-assisted selling, not people who fear it. DMs open.',
          likes: 5200,
          comments: 420,
        },
        {
          date: '2026-01-20',
          text: 'Week 2 of Aviso rollout. 85% adoption. This is what a well-designed tool looks like—it fits into the workflow, not the other way around.',
          likes: 4400,
          comments: 310,
        },
      ],
      skills: [
        'Enterprise Sales',
        'Revenue Operations',
        'Sales Enablement',
        'Team Leadership',
        'AI-Assisted Selling',
      ],
      mutualConnections: 20,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your QBR slide was outstanding—can we feature the 68% to 86% stat in our upcoming customer report?',
        'The 15 new hire onboarding plan is locked in—want to do a brief sync before their start date to align on success metrics?',
        'Are there any features you wish Aviso had that would make your team even more effective in Q2?',
      ],
      followUpActions: [
        {
          action: 'Finalize case study with Diana\'s approved quotes and publish before Q2 begins',
          urgency: 'high',
        },
        {
          action: 'Confirm Q2 new hire onboarding schedule and assign dedicated CSM',
          urgency: 'high',
        },
        {
          action: 'Nominate Diana for Aviso\'s Customer Excellence Award for Q1',
          urgency: 'medium',
        },
        {
          action: 'Invite Diana to the customer advisory board as a founding member',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Diana spent 5 years at Salesforce managing enterprise accounts in the Fortune 500 segment before joining OpenAI.',
        'She is one of the most active Aviso power users in the entire customer base—logging 20+ sessions in Q1.',
        'Diana is known for running structured weekly pipeline reviews with her reps, which is what makes the forecasting accuracy gains so measurable.',
      ],
      talkingPoints: [
        '68% to 86% pipeline call accuracy improvement in Q1—strongest result in the OpenAI account',
        '85% week-1 adoption—exceeds the enterprise onboarding benchmark of 55%',
        'Q2 expansion: 15 new AE seats with onboarding-integrated activation plan',
        'Diana\'s QBR cited Aviso as core infrastructure—strongest internal endorsement in the account',
      ],
    },
  },

  'oai-010': {
    contactId: 'oai-010',
    disc: {
      primary: 'D',
      scores: { D: 82, I: 22, S: 30, C: 68 },
      description:
        'Marcus is a high-control procurement professional who exercises authority through process compliance and risk aversion. His blocking behavior stems from unresolved security and contractual concerns.',
      communicationStyle:
        'Formal and adversarial until trust is established. Respond to process arguments, not relationship appeals. Acknowledge his authority explicitly.',
      traits: [
        'Process-driven and control-oriented',
        'Skeptical of vendor claims and timelines',
        'Formal communicator who documents everything',
        'Responds to authority and precedent, not charm',
      ],
      engagementTips: [
        'Address every concern in writing—verbal assurances carry no weight with Marcus',
        'Reference how comparable tier-1 vendors have met his requirements',
        'Involve Brad Lightcap as an executive sponsor to reduce escalation friction',
        'Never rush him—perceived pressure will increase resistance',
      ],
    },
    interactions: [
      {
        id: 'oai-010-int-1',
        type: 'email',
        date: '2026-01-22',
        subject: 'Procurement Kick-Off: Vendor Questionnaire',
        summary:
          'Marcus sent a 47-item vendor security questionnaire. Tone was formal and demanding. Requested completion within 5 business days.',
        sentiment: 'neutral',
        sentimentScore: 45,
        snippet:
          '"Please complete the attached security questionnaire within 5 business days. Incomplete responses will delay evaluation."',
      },
      {
        id: 'oai-010-int-2',
        type: 'email',
        date: '2026-01-29',
        subject: 'Vendor Questionnaire Submission',
        summary:
          'Submitted all 47 items with full documentation attachments. Marcus acknowledged receipt but flagged 6 items requiring additional evidence.',
        sentiment: 'negative',
        sentimentScore: 38,
        snippet:
          '"Items 12, 18, 23, 31, 38, and 44 require additional supporting documentation. Resubmit within 5 days."',
      },
      {
        id: 'oai-010-int-3',
        type: 'email',
        date: '2026-02-05',
        subject: 'Supplemental Documentation: 6 Items',
        summary:
          'Submitted supplemental documentation for all 6 flagged items. Marcus did not acknowledge for 10 days, then requested a procurement review call.',
        sentiment: 'negative',
        sentimentScore: 35,
        snippet: 'No acknowledgment for 10 days. Call request received 2026-02-15.',
      },
      {
        id: 'oai-010-int-4',
        type: 'meeting',
        date: '2026-02-20',
        subject: 'Procurement Review Call',
        summary:
          'Tense 90-minute review where Marcus raised concerns about data residency, subprocessor disclosure, and indemnification scope. Brad Lightcap joined and helped de-escalate.',
        sentiment: 'negative',
        sentimentScore: 30,
        participants: ['Marcus Reid', 'Brad Lightcap', 'RKV'],
        snippet:
          '"Your data residency documentation does not meet our tier-1 vendor requirements. This is a blocker."',
      },
      {
        id: 'oai-010-int-5',
        type: 'email',
        date: '2026-03-10',
        subject: 'Updated Data Residency Addendum',
        summary:
          'Sent a revised data residency addendum with EU and US region options, updated subprocessor list, and indemnification clause per Marcus\'s markup.',
        sentiment: 'negative',
        sentimentScore: 42,
        snippet:
          '"Received. Under review. Do not schedule follow-up calls until I initiate contact."',
      },
      {
        id: 'oai-010-int-6',
        type: 'email',
        date: '2026-04-08',
        subject: 'Procurement Status: Data Residency Review',
        summary:
          'Marcus confirmed the data residency addendum is under legal review. He expects to have a response by April 22. He acknowledged Brad\'s advocacy but did not soften his position.',
        sentiment: 'negative',
        sentimentScore: 48,
        snippet:
          '"Legal is reviewing the addendum. I will have a response by April 22. Brad has communicated his position to me."',
      },
    ],
    linkedin: {
      headline: 'Director of Procurement at OpenAI | Vendor Risk | Strategic Sourcing',
      connections: 6200,
      experience: [
        { title: 'Director of Procurement', company: 'OpenAI', duration: '2021 – Present' },
        { title: 'Senior Procurement Manager', company: 'Microsoft', duration: '2016 – 2021' },
        { title: 'Procurement Analyst', company: 'Deloitte', duration: '2012 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-03-18',
          text: 'Vendor risk management is not a checkbox exercise. It is a continuous discipline. Organizations that treat it as a formality will pay the cost eventually.',
          likes: 1400,
          comments: 90,
        },
        {
          date: '2026-02-02',
          text: 'Data residency is not a nice-to-have for enterprise AI vendors. It is a contractual obligation. If your vendor can\'t specify where your data lives, that is a risk.',
          likes: 2100,
          comments: 160,
        },
      ],
      skills: [
        'Procurement',
        'Vendor Risk Management',
        'Contract Negotiation',
        'Strategic Sourcing',
        'Compliance',
      ],
      mutualConnections: 3,
    },
    riskSignals: [
      {
        severity: 'high',
        signal:
          'Marcus has explicitly stated data residency documentation does not meet tier-1 vendor requirements. He is a formal blocker on the expansion.',
        date: '2026-02-20',
        source: 'meeting',
      },
      {
        severity: 'high',
        signal:
          'Pattern of slow response times (10+ day gaps), adversarial tone, and escalating documentation demands suggest active resistance.',
        date: '2026-03-10',
        source: 'email',
      },
      {
        severity: 'medium',
        signal:
          'Instructed vendor not to initiate follow-up contact—unusual for a cooperative evaluation process.',
        date: '2026-03-10',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'We are ready for your April 22 response. Is there anything in the legal review we can clarify in writing before then?',
        'Your post on data residency as a contractual obligation shaped how we structured the addendum—wanted to make sure it directly addressed your framework.',
        'Would a formal data processing agreement from our legal team help expedite the review on your end?',
      ],
      followUpActions: [
        {
          action: 'Prepare a complete written response to any remaining legal questions before April 22',
          urgency: 'high',
        },
        {
          action: 'Ask Brad Lightcap to set a firm internal deadline for procurement sign-off to prevent further delay',
          urgency: 'high',
        },
        {
          action: 'Send Marcus a formal vendor compliance summary document referencing comparable tier-1 vendor approvals',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Marcus spent 5 years at Microsoft managing high-value vendor contracts, including cloud infrastructure providers.',
        'He built OpenAI\'s current procurement framework from scratch when he joined in 2021.',
        'Marcus is known internally for his detailed vendor scorecard system, which he applies uniformly regardless of executive preference.',
      ],
      talkingPoints: [
        'Data residency addendum now covers US and EU regions with explicit data localization guarantees',
        'Subprocessor list updated and published at a public URL with 30-day change notification commitment',
        'Indemnification clause revised per his markup—legal team has signed off on the revised scope',
        'Brad Lightcap has formally communicated his position—executive sponsorship is on record',
      ],
    },
  },

  'oai-011': {
    contactId: 'oai-011',
    disc: {
      primary: 'C',
      scores: { D: 50, I: 34, S: 52, C: 84 },
      description:
        'Anna is a technically rigorous ML platform leader who was initially an enthusiastic evaluator but has become less responsive. She likely has competing priorities or unresolved technical integration concerns.',
      communicationStyle:
        'Technical and precise. She engages best with architecture diagrams, integration guides, and system-level documentation. Avoid high-level business framing.',
      traits: [
        'Systems thinker with strong ML platform expertise',
        'Detail-oriented and thorough in technical evaluation',
        'Reserved in communication; responds to technical substance',
        'Collaborative within her team but guards her time carefully',
      ],
      engagementTips: [
        'Reopen the conversation with a specific technical update, not a relationship check-in',
        'Offer a solution to a known integration challenge she raised previously',
        'Ask Liam Fedus or Greg Brockman to informally re-engage her',
        'Send concise, well-structured technical notes—never long emails',
      ],
    },
    interactions: [
      {
        id: 'oai-011-int-1',
        type: 'meeting',
        date: '2026-01-12',
        subject: 'ML Platform Integration Scoping',
        summary:
          'Anna led the technical scoping session for Aviso\'s integration with OpenAI\'s ML platform. She was thorough and enthusiastic, outlining a clear integration architecture.',
        sentiment: 'positive',
        sentimentScore: 80,
        participants: ['Anna Chen', 'Mira Murati', 'RKV'],
        snippet:
          '"I\'ve mapped out how Aviso\'s API fits into our feature store pipeline. Let me walk you through the architecture."',
      },
      {
        id: 'oai-011-int-2',
        type: 'email',
        date: '2026-01-27',
        subject: 'Integration Architecture Diagram',
        summary:
          'Anna sent a detailed integration architecture diagram showing how Aviso\'s deal data would flow into OpenAI\'s ML feature store. Requested confirmation of two API endpoint behaviors.',
        sentiment: 'positive',
        sentimentScore: 78,
        snippet:
          '"See attached diagram. Please confirm: does the /deals endpoint support cursor-based pagination for incremental sync?"',
      },
      {
        id: 'oai-011-int-3',
        type: 'email',
        date: '2026-02-03',
        subject: 'API Confirmation: Cursor Pagination + Incremental Sync',
        summary:
          'Confirmed cursor-based pagination support and provided sample code. Anna acknowledged and said she would start the proof-of-concept implementation.',
        sentiment: 'positive',
        sentimentScore: 76,
        snippet: '"Perfect. Starting POC implementation this sprint."',
      },
      {
        id: 'oai-011-int-4',
        type: 'call',
        date: '2026-02-24',
        subject: 'POC Review: Feature Store Integration',
        summary:
          'Anna presented the POC results. Integration worked for the primary use case but she raised a concern about schema evolution—specifically how Aviso handles deal field additions without breaking downstream consumers.',
        sentiment: 'neutral',
        sentimentScore: 60,
        participants: ['Anna Chen', 'Liam Fedus', 'RKV'],
        snippet:
          '"The core integration works. My concern is schema evolution. How do you handle new fields without breaking our feature store consumers?"',
      },
      {
        id: 'oai-011-int-5',
        type: 'email',
        date: '2026-03-11',
        subject: 'Schema Evolution Documentation',
        summary:
          'Sent detailed schema evolution documentation covering additive-only field policy, versioned API endpoints, and a migration guide. No response received.',
        sentiment: 'neutral',
        sentimentScore: 50,
        snippet: 'Documentation delivered. No response as of April 10.',
      },
      {
        id: 'oai-011-int-6',
        type: 'email',
        date: '2026-04-03',
        subject: 'Schema Evolution Follow-Up',
        summary:
          'Sent a brief follow-up on the schema evolution documentation. Anna opened the email (read receipt confirmed) but did not reply.',
        sentiment: 'neutral',
        sentimentScore: 42,
        snippet: 'Opened 2026-04-04. No reply.',
      },
    ],
    linkedin: {
      headline: 'Senior Director ML Platform at OpenAI | Feature Engineering | MLOps | Data Infrastructure',
      connections: 8900,
      experience: [
        { title: 'Senior Director ML Platform', company: 'OpenAI', duration: '2021 – Present' },
        { title: 'ML Platform Lead', company: 'Uber ATG', duration: '2018 – 2021' },
        { title: 'Senior ML Engineer', company: 'LinkedIn', duration: '2015 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-04-02',
          text: 'Schema stability in ML pipelines is non-negotiable. Every upstream change that breaks a downstream consumer costs 2x to fix. Design for additive changes from day one.',
          likes: 3600,
          comments: 240,
        },
        {
          date: '2026-03-05',
          text: 'Feature store architecture is the unsexy foundation that determines whether your ML platform scales or collapses. Invest in it early.',
          likes: 4800,
          comments: 360,
        },
        {
          date: '2026-02-10',
          text: 'POC success ≠ production readiness. The gap between a working prototype and a reliable system is where most integrations fail.',
          likes: 5200,
          comments: 410,
        },
      ],
      skills: [
        'Machine Learning Platform',
        'Feature Engineering',
        'MLOps',
        'Data Infrastructure',
        'API Design',
      ],
      mutualConnections: 8,
    },
    riskSignals: [
      {
        severity: 'medium',
        signal:
          'No response to schema evolution documentation sent 2026-03-11 or follow-up on 2026-04-03, despite confirmed read receipts.',
        date: '2026-04-04',
        source: 'email',
      },
      {
        severity: 'low',
        signal:
          'Anna\'s recent LinkedIn post on schema stability may indicate the concern she raised in February is still unresolved in her mind.',
        date: '2026-04-02',
        source: 'linkedin',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Your post on schema stability is exactly what our additive-only field policy is designed to address—can I show you the versioning system in a 20-minute call?',
        'I saw your post on POC vs. production readiness—we have a production readiness checklist for ML platform integrations specifically.',
        'Would a direct call with our API lead engineer to walk through the schema evolution docs be more useful than email?',
      ],
      followUpActions: [
        {
          action: 'Request a brief 20-minute call with Anna to walk through the schema evolution docs live',
          urgency: 'high',
        },
        {
          action: 'Ask Liam Fedus to informally check in with Anna on her remaining integration concerns',
          urgency: 'medium',
        },
        {
          action: 'Prepare a "production readiness checklist" for ML platform integrations tailored to Anna\'s architecture',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Anna built the feature store infrastructure at Uber ATG that powered autonomous vehicle model training at scale.',
        'She is the author of an internal OpenAI paper on incremental feature computation that is referenced across the ML platform team.',
        'Anna presented at NeurIPS 2023 on ML platform design patterns for large-scale AI systems.',
      ],
      talkingPoints: [
        'Aviso\'s API uses an additive-only field change policy—new fields never remove or rename existing fields',
        'Versioned API endpoints (v1, v2) allow Anna\'s consumers to stay on a stable contract while we evolve',
        'Schema change notifications sent 30 days in advance via changelog API and email',
        'Migration guide available for every major API version transition with code examples',
      ],
    },
  },
};
