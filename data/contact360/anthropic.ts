import { Contact360Data } from '@/types/contact360';

export const anthropicContact360Data: Record<string, Contact360Data> = {
  'ant-001': {
    contactId: 'ant-001',
    disc: {
      primary: 'D',
      scores: { D: 88, I: 62, S: 35, C: 55 },
      description:
        'Dario is a high-D driver who moves fast, challenges assumptions relentlessly, and holds people to extremely high standards. He is visionary but demands evidence and results-oriented framing.',
      communicationStyle:
        'Direct and results-focused. Prefers crisp executive summaries over detailed walkthroughs. Responds best to ROI framing, bold claims backed by data, and concise bullet points.',
      traits: [
        'Decisive and goal-oriented',
        'Highly competitive and ambitious',
        'Impatient with slow progress',
        'Big-picture strategic thinker',
      ],
      engagementTips: [
        'Lead with business impact and measurable outcomes before going into detail.',
        'Respect his time — keep meetings tight and have a clear ask.',
        'Avoid hedging; take a stance and be prepared to defend it.',
        'Frame Aviso as an accelerant to Anthropic mission velocity, not just a sales tool.',
      ],
    },
    interactions: [
      {
        id: 'ant-001-int-001',
        type: 'email',
        date: '2026-01-14',
        subject: 'Q1 Partnership Kickoff — Aviso x Anthropic',
        summary:
          'Introductory email proposing a joint review of Aviso deployment scope for FY2026 with a focus on revenue forecasting accuracy.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['dario.amodei@anthropic.com', 'rkv@aviso.ai'],
        snippet:
          '"The forecasting angle resonates. Let\'s put 30 minutes on the calendar in late January." — Dario Amodei',
      },
      {
        id: 'ant-001-int-002',
        type: 'meeting',
        date: '2026-01-28',
        subject: 'Executive Alignment — Aviso Deployment Priorities',
        summary:
          'Introductory executive alignment call. Dario validated the Q1 use cases and asked pointed questions about AI model governance within the platform.',
        sentiment: 'positive',
        sentimentScore: 85,
        participants: ['dario.amodei@anthropic.com', 'rkv@aviso.ai', 'daniela@anthropic.com'],
        snippet:
          '"If your AI can predict deal risk with >85% accuracy, that changes how we resource the enterprise sales motion."',
      },
      {
        id: 'ant-001-int-003',
        type: 'email',
        date: '2026-02-18',
        subject: 'Follow-up: Model Governance Documentation',
        summary:
          'Dario requested technical documentation on Aviso\'s AI model audit trail and data residency controls before proceeding to procurement.',
        sentiment: 'neutral',
        sentimentScore: 68,
        participants: ['dario.amodei@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"We need the compliance docs before this can move forward internally."',
      },
      {
        id: 'ant-001-int-004',
        type: 'call',
        date: '2026-03-10',
        subject: 'Q1 Business Review Preview',
        summary:
          'Quick 15-minute check-in to preview the QBR. Dario confirmed attendance and asked for a one-page business case summary to share with the board.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['dario.amodei@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Keep it tight — one page, three outcomes, and what you need from us."',
      },
      {
        id: 'ant-001-int-005',
        type: 'meeting',
        date: '2026-03-28',
        subject: 'Q1 Business Review — Aviso x Anthropic',
        summary:
          'QBR meeting. Presented deal velocity improvements and forecast accuracy gains. Dario approved expansion into the enterprise sales team and asked the CFO to evaluate budget allocation.',
        sentiment: 'positive',
        sentimentScore: 89,
        participants: [
          'dario.amodei@anthropic.com',
          'daniela@anthropic.com',
          'kfischer@anthropic.com',
          'rkv@aviso.ai',
        ],
        snippet:
          '"This is the kind of ROI clarity I expect. Kevin, let\'s get this into the Q2 budget cycle."',
      },
      {
        id: 'ant-001-int-006',
        type: 'email',
        date: '2026-04-07',
        subject: 'Expansion Approval Confirmation',
        summary:
          'Dario confirmed executive sign-off on expanding the Aviso deployment to the full enterprise sales org, pending final procurement sign-off.',
        sentiment: 'positive',
        sentimentScore: 91,
        participants: ['dario.amodei@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"We\'re in. Move forward with the expanded scope per the QBR proposal."',
      },
    ],
    linkedin: {
      headline: 'CEO & Co-Founder at Anthropic | Building safe and beneficial AI',
      connections: 14800,
      experience: [
        { title: 'CEO & Co-Founder', company: 'Anthropic', duration: '2021 – Present' },
        { title: 'VP Research', company: 'OpenAI', duration: '2016 – 2021' },
        { title: 'Research Scientist', company: 'Baidu', duration: '2014 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-03-20',
          text: 'Responsible scaling is not a constraint on innovation — it is the path to sustainable progress. Proud of what the team has achieved in Q1.',
          likes: 4200,
          comments: 312,
        },
        {
          date: '2026-02-14',
          text: 'Constitutional AI just crossed a key interpretability milestone. The next generation of Claude understands its own reasoning chains.',
          likes: 6100,
          comments: 519,
        },
        {
          date: '2026-01-08',
          text: 'Starting 2026 with a clear mandate: ship the most capable and safest AI systems the world has seen. Excited for what\'s ahead.',
          likes: 5800,
          comments: 428,
        },
      ],
      skills: [
        'Artificial Intelligence',
        'Machine Learning',
        'AI Safety',
        'Organizational Leadership',
        'Strategic Partnerships',
      ],
      mutualConnections: 14,
    },
    riskSignals: [
      {
        severity: 'low',
        signal: 'Requested compliance documentation before procurement — potential process friction.',
        date: '2026-02-18',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Your recent post on responsible scaling as an innovation accelerant resonated — how does that principle shape how you evaluate vendor partnerships?',
        'The Constitutional AI interpretability milestone is compelling. How does increased model transparency change the internal accountability model at Anthropic?',
        'At the QBR you mentioned board visibility into forecast accuracy — how has the data landed with them since?',
      ],
      followUpActions: [
        {
          action: 'Deliver one-page expansion ROI summary tailored for board distribution.',
          urgency: 'high',
        },
        {
          action: 'Coordinate with Kevin Fischer to close the Q2 budget line item for expanded deployment.',
          urgency: 'high',
        },
        {
          action: 'Schedule a 60-day check-in to review enterprise rollout metrics with Dario.',
          urgency: 'medium',
        },
        {
          action: 'Send AI governance whitepaper proactively to reinforce compliance posture.',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Dario holds a PhD in computational neuroscience from UCSF and originally focused on how the brain processes language.',
        'He co-authored the GPT-3 paper while at OpenAI before founding Anthropic.',
        'Dario is a known advocate for AI safety policy and has testified before the US Senate multiple times.',
      ],
      talkingPoints: [
        'Aviso\'s deal risk AI delivers >86% forecast accuracy — directly tied to Dario\'s stated threshold from the January alignment call.',
        'The AI model audit trail addresses the governance documentation concern he raised in February.',
        'Expanded deployment to the full enterprise org aligns with the Q2 board mandate he confirmed at the QBR.',
        'Aviso can surface early-warning signals on deal health that mirror the safety monitoring rigor Anthropic applies to its own AI systems.',
      ],
    },
  },

  'ant-002': {
    contactId: 'ant-002',
    disc: {
      primary: 'I',
      scores: { D: 72, I: 84, S: 58, C: 46 },
      description:
        'Daniela is a high-I influencer who thrives on energy, vision, and people-centered narratives. She champions causes she believes in with genuine enthusiasm and builds broad internal coalitions.',
      communicationStyle:
        'Warm, story-driven, and collaborative. Appreciates when conversations connect to human impact, team wins, and long-term vision. Responds well to enthusiasm and shared purpose.',
      traits: [
        'Optimistic and energizing communicator',
        'Coalition builder across departments',
        'Mission-driven with strong personal conviction',
        'Comfortable with ambiguity in high-growth environments',
      ],
      engagementTips: [
        'Connect product outcomes to team and mission impact, not just revenue metrics.',
        'Share success stories from other high-growth AI companies using Aviso.',
        'Involve her early as a co-creator of the rollout strategy — she will champion what she helped design.',
        'Acknowledge her advocacy explicitly; recognition fuels her continued sponsorship.',
      ],
    },
    interactions: [
      {
        id: 'ant-002-int-001',
        type: 'meeting',
        date: '2026-01-28',
        subject: 'Executive Alignment — Aviso Deployment Priorities',
        summary:
          'Attended the executive alignment call alongside Dario. Daniela focused on the seller experience and asked how Aviso reduces rep administrative burden.',
        sentiment: 'positive',
        sentimentScore: 83,
        participants: ['daniela@anthropic.com', 'dario.amodei@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Our reps are spending 40% of their time on non-selling activities. If Aviso fixes that, I\'m in."',
      },
      {
        id: 'ant-002-int-002',
        type: 'email',
        date: '2026-02-05',
        subject: 'Sharing the Aviso Seller Productivity Deck',
        summary:
          'Sent Daniela a customized deck focused on rep productivity gains. She replied within two hours expressing strong interest and forwarding to Clara Ott.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Forwarding this to Clara — she needs to see these numbers. Let\'s get this in front of the sales team."',
      },
      {
        id: 'ant-002-int-003',
        type: 'call',
        date: '2026-02-24',
        subject: 'Champion Strategy Call — Building Internal Support',
        summary:
          'Daniela proactively called to discuss how to build internal momentum. She identified three additional stakeholders and agreed to personally introduce Aviso at the next sales leadership offsite.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I can get this on the offsite agenda. Give me a 10-minute slot and I\'ll do the setup."',
      },
      {
        id: 'ant-002-int-004',
        type: 'meeting',
        date: '2026-03-12',
        subject: 'Sales Leadership Offsite — Aviso Demo Slot',
        summary:
          'Daniela introduced Aviso to the sales leadership team at the offsite. The demo received strong positive feedback and generated three new internal sponsor contacts.',
        sentiment: 'positive',
        sentimentScore: 91,
        participants: ['daniela@anthropic.com', 'cott@anthropic.com', 'smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"This is exactly the kind of tool our team has been asking for. Let\'s make this happen in Q2."',
      },
      {
        id: 'ant-002-int-005',
        type: 'email',
        date: '2026-03-25',
        subject: 'Offsite Follow-up — Next Steps',
        summary:
          'Daniela summarized offsite outcomes and confirmed that she would coordinate with Sam McCandlish on the technical integration track.',
        sentiment: 'positive',
        sentimentScore: 87,
        participants: ['daniela@anthropic.com', 'smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Sam is on board for the engineering side. Let\'s set up a three-way call to align on the integration timeline."',
      },
      {
        id: 'ant-002-int-006',
        type: 'call',
        date: '2026-04-06',
        subject: 'Champion Check-in — Q2 Expansion',
        summary:
          'Daniela strongly advocated for expanding the Aviso engagement in Q2 and indicated she would brief Dario before the board presentation.',
        sentiment: 'positive',
        sentimentScore: 90,
        participants: ['daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll make sure Dario has everything he needs before the board call. I want this expansion to happen."',
      },
      {
        id: 'ant-002-int-007',
        type: 'meeting',
        date: '2026-04-08',
        subject: 'Q2 Expansion Planning Session',
        summary:
          'Daniela led the Q2 expansion planning session with Clara and the Aviso team. She outlined internal adoption targets and volunteered to sponsor the change management workstream.',
        sentiment: 'positive',
        sentimentScore: 92,
        participants: ['daniela@anthropic.com', 'cott@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll own the change management side. The team trusts me on this — we\'ll get adoption up fast."',
      },
    ],
    linkedin: {
      headline: 'President & Co-Founder at Anthropic | Scaling AI for human benefit',
      connections: 12300,
      experience: [
        { title: 'President & Co-Founder', company: 'Anthropic', duration: '2021 – Present' },
        { title: 'VP Revenue', company: 'Stripe', duration: '2017 – 2021' },
        { title: 'Head of Business Development', company: 'OpenAI', duration: '2015 – 2017' },
      ],
      recentPosts: [
        {
          date: '2026-04-02',
          text: 'The best enterprise AI tools don\'t replace your team — they amplify what makes your team great. Excited about what we\'re building with partners who share that view.',
          likes: 3800,
          comments: 271,
        },
        {
          date: '2026-03-01',
          text: 'Proud to share that Anthropic\'s enterprise revenue grew 3x in 2025. None of it happens without an extraordinary sales and partnerships team.',
          likes: 5100,
          comments: 389,
        },
        {
          date: '2026-01-20',
          text: 'New year, new scale. Our goal for 2026: make Claude the most trusted AI for enterprise workflows globally.',
          likes: 4400,
          comments: 302,
        },
      ],
      skills: [
        'Enterprise Sales',
        'Revenue Operations',
        'Partnership Development',
        'Change Management',
        'Team Leadership',
      ],
      mutualConnections: 19,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your post about AI tools amplifying teams rather than replacing them is perfectly aligned with how we position Aviso — would love to co-author a thought leadership piece together.',
        'Since you owned the offsite introduction, how has the team\'s energy around the Aviso rollout evolved since then?',
        'You mentioned owning the change management workstream — what does successful adoption look like to you in 60 days?',
      ],
      followUpActions: [
        {
          action: 'Send Daniela a co-branded change management playbook template she can use for the Q2 rollout.',
          urgency: 'high',
        },
        {
          action: 'Set up a three-way call with Daniela, Sam McCandlish, and Aviso engineering to align on integration timeline.',
          urgency: 'high',
        },
        {
          action: 'Recognize Daniela\'s championship publicly in any joint communications or case study materials.',
          urgency: 'medium',
        },
        {
          action: 'Share quarterly adoption benchmark data to fuel her internal advocacy narrative.',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Daniela was a competitive Irish step dancer growing up and has spoken about how the discipline shaped her approach to team building.',
        'She is a guest lecturer at Stanford GSB on scaling revenue organizations in high-growth tech companies.',
        'Daniela was named on Forbes\' 40 Under 40 list in 2023 for her work at Anthropic.',
      ],
      talkingPoints: [
        'Daniela\'s personal advocacy has already generated three new internal sponsor contacts and shaped the Q2 expansion roadmap.',
        'Her focus on seller experience directly maps to Aviso\'s rep productivity suite — keep linking outcomes to seller joy, not just exec metrics.',
        'She has committed to owning change management — provide toolkits and content she can deploy independently.',
        'Her board-level briefing of Dario is a critical path item; ensure she has a clear, concise narrative.',
      ],
    },
  },

  'ant-003': {
    contactId: 'ant-003',
    disc: {
      primary: 'C',
      scores: { D: 42, I: 28, S: 55, C: 85 },
      description:
        'Tom is a high-C analyst who values precision, evidence, and methodical evaluation. He approaches vendor relationships with academic rigor and is skeptical of hype-driven claims.',
      communicationStyle:
        'Data-driven, methodical, and reserved. Prefers written communication with detailed supporting evidence. Asks probing questions and expects thorough technical answers.',
      traits: [
        'Highly analytical and detail-oriented',
        'Skeptical of unverified claims',
        'Thorough evaluator with high standards',
        'Independent thinker who forms views from first principles',
      ],
      engagementTips: [
        'Lead with methodology and evidence quality, not headline numbers.',
        'Provide access to raw data or detailed technical documentation rather than summarized slides.',
        'Allow time for independent evaluation — do not rush Tom to a decision.',
        'Treat him as a peer researcher; avoid sales framing entirely.',
      ],
    },
    interactions: [
      {
        id: 'ant-003-int-001',
        type: 'email',
        date: '2026-01-22',
        subject: 'Introduction to Aviso Research Analytics',
        summary:
          'Initial outreach introducing Tom to Aviso\'s research-focused analytics capabilities for tracking partnership ROI and publication velocity.',
        sentiment: 'neutral',
        sentimentScore: 58,
        participants: ['tbrown@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll take a look at the documentation. No guarantees on timeline."',
      },
      {
        id: 'ant-003-int-002',
        type: 'email',
        date: '2026-02-10',
        subject: 'Follow-up: Technical Documentation Delivery',
        summary:
          'Sent Tom the full API documentation and data lineage methodology. He acknowledged receipt and asked two specific clarifying questions about data sampling methodology.',
        sentiment: 'neutral',
        sentimentScore: 62,
        participants: ['tbrown@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Two questions: (1) What is your sampling interval for activity data? (2) How do you handle sparse datasets?"',
      },
      {
        id: 'ant-003-int-003',
        type: 'meeting',
        date: '2026-03-05',
        subject: 'Technical Deep-Dive — Aviso Data Infrastructure',
        summary:
          'Tom requested a technical deep-dive session. He spent most of the meeting reviewing the data architecture diagram and asking detailed questions about model validation procedures.',
        sentiment: 'neutral',
        sentimentScore: 65,
        participants: ['tbrown@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"The architecture is reasonable. I\'d want to see the validation study before forming a view."',
      },
      {
        id: 'ant-003-int-004',
        type: 'email',
        date: '2026-03-25',
        subject: 'Sharing Aviso Model Validation Study',
        summary:
          'Sent Tom the full model validation study as requested. He replied with a brief acknowledgment and noted he would review it.',
        sentiment: 'neutral',
        sentimentScore: 64,
        participants: ['tbrown@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Got it. Will review this week."',
      },
      {
        id: 'ant-003-int-005',
        type: 'meeting',
        date: '2026-04-08',
        subject: 'Validation Study Review — Tom Brown Debrief',
        summary:
          'Tom shared his assessment of the validation study. He identified two methodological concerns but rated the overall approach as sound. Expressed cautious openness to a pilot evaluation.',
        sentiment: 'neutral',
        sentimentScore: 67,
        participants: ['tbrown@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"The methodology is defensible. My main concern is the sparse data regime performance. I\'d want a controlled pilot."',
      },
    ],
    linkedin: {
      headline: 'VP Research at Anthropic | Language Models, AI Safety, Interpretability',
      connections: 6200,
      experience: [
        { title: 'VP Research', company: 'Anthropic', duration: '2021 – Present' },
        { title: 'Research Scientist', company: 'OpenAI', duration: '2018 – 2021' },
        { title: 'Postdoctoral Researcher', company: 'Stanford AI Lab', duration: '2016 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-03-18',
          text: 'New paper on sparse feature recovery in large language models. The key finding: model behavior in the sparse regime differs significantly from dense predictions. Details in the thread.',
          likes: 2100,
          comments: 187,
        },
        {
          date: '2026-02-01',
          text: 'Evaluation methodology matters more than benchmark scores. We need to be honest about what our models can and cannot do in distribution-shifted settings.',
          likes: 3400,
          comments: 258,
        },
        {
          date: '2026-01-12',
          text: 'Happy to share that our research team published 14 papers in Q4 2025. Proud of the team\'s rigor and output.',
          likes: 1800,
          comments: 143,
        },
      ],
      skills: [
        'Machine Learning Research',
        'Natural Language Processing',
        'AI Safety',
        'Model Evaluation',
        'Interpretability',
      ],
      mutualConnections: 7,
    },
    riskSignals: [
      {
        severity: 'low',
        signal: 'Cautious engagement pattern — only responds to technically detailed communications; surface-level outreach is ignored.',
        date: '2026-02-10',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Your recent post on evaluation methodology resonates — how does Anthropic approach model validation in sparse data regimes, and how does that translate to vendor evaluations?',
        'You mentioned wanting a controlled pilot — what would a rigorous pilot design look like from your perspective?',
        'Given your focus on interpretability, would it be useful to have Aviso\'s head of data science walk through the model explainability layer directly?',
      ],
      followUpActions: [
        {
          action: 'Address the two methodological concerns Tom raised in the validation study debrief with a written technical response.',
          urgency: 'high',
        },
        {
          action: 'Propose a structured 30-day controlled pilot with Tom as the technical evaluator.',
          urgency: 'medium',
        },
        {
          action: 'Share the sparse data regime performance benchmarks to directly address his stated concern.',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Tom has co-authored over 40 peer-reviewed papers on language models and AI safety, several of which have over 1,000 citations.',
        'He holds a PhD in Computer Science from MIT with a focus on probabilistic graphical models.',
        'Tom is known for his rigorous internal code and methodology review process — often referred to internally as "the filter."',
      ],
      talkingPoints: [
        'Aviso\'s validation study used a holdout dataset from five enterprise deployments — the methodology mirrors standard ML evaluation practice.',
        'Sparse data regime performance is a documented edge case with a defined fallback heuristic — Tom\'s concern is valid and addressed in the v2 methodology doc.',
        'Framing the pilot as a research collaboration rather than a sales evaluation will resonate with Tom\'s academic orientation.',
        'The controlled pilot structure gives Tom the evidence he needs to form an independent, defensible view.',
      ],
    },
  },

  'ant-004': {
    contactId: 'ant-004',
    disc: {
      primary: 'C',
      scores: { D: 38, I: 55, S: 62, C: 82 },
      description:
        'Chris is a thoughtful high-C analyst with an unusually warm interpersonal style. He values intellectual honesty, collaborative exploration of ideas, and systems-level thinking.',
      communicationStyle:
        'Curious and collaborative. Enjoys exploring ideas from first principles and connecting technical details to broader system implications. Appreciates when partners demonstrate genuine curiosity about his work.',
      traits: [
        'Deep systems thinker with a gift for visualization',
        'Highly collaborative and open to intellectual exchange',
        'Deeply motivated by understanding over performance',
        'Highly cited and respected in the AI interpretability community',
      ],
      engagementTips: [
        'Engage him on the intellectual dimensions of AI explainability in sales analytics.',
        'Reference his published work authentically — he will notice if it is superficial.',
        'Frame Aviso\'s influence mapping as a form of organizational graph analysis he would find compelling.',
        'Let conversations be exploratory; do not push for a decision in the first few interactions.',
      ],
    },
    interactions: [
      {
        id: 'ant-004-int-001',
        type: 'email',
        date: '2026-02-03',
        subject: 'Aviso and Interpretability in Sales AI',
        summary:
          'Reached out to Chris connecting Aviso\'s deal risk models to the interpretability work his team does on LLMs. He responded with genuine curiosity.',
        sentiment: 'positive',
        sentimentScore: 74,
        participants: ['colah@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Interesting framing. How does your model handle feature attribution across temporal sequences?"',
      },
      {
        id: 'ant-004-int-002',
        type: 'call',
        date: '2026-02-20',
        subject: 'Exploratory Call — Interpretability in Revenue AI',
        summary:
          'Chris asked detailed questions about Aviso\'s SHAP-based feature attribution layer. The call went over time because he wanted to explore the implications of attention-based influence detection.',
        sentiment: 'positive',
        sentimentScore: 79,
        participants: ['colah@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"If your attention graphs are tracking influence flow across an org, you\'re essentially building a neural circuit map for human organizations."',
      },
      {
        id: 'ant-004-int-003',
        type: 'email',
        date: '2026-03-08',
        subject: 'Sharing Aviso\'s Influence Graph Whitepaper',
        summary:
          'Sent Chris the technical whitepaper on Aviso\'s org influence graph. He replied with detailed annotations and a suggestion for improving the feature interaction visualization.',
        sentiment: 'positive',
        sentimentScore: 81,
        participants: ['colah@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Page 12 — the force-directed layout is losing information. Consider a hierarchical layout with edge-weighted bundling."',
      },
      {
        id: 'ant-004-int-004',
        type: 'meeting',
        date: '2026-03-22',
        subject: 'Technical Collaboration Meeting — Influence Visualization',
        summary:
          'Joint working session where Chris shared prototype visualization concepts and suggested a potential collaboration with Anthropic\'s interpretability team to improve Aviso\'s graph rendering.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['colah@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'d genuinely like to help you make this better. Let\'s do a follow-up with my visualization researcher."',
      },
      {
        id: 'ant-004-int-005',
        type: 'email',
        date: '2026-04-01',
        subject: 'Follow-up: Visualization Collaboration Proposal',
        summary:
          'Chris forwarded the meeting notes to Dario and Tom as a potential cross-team collaboration opportunity, effectively amplifying Aviso\'s visibility internally.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['colah@anthropic.com', 'dario.amodei@anthropic.com', 'tbrown@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Sharing with the team — this is the kind of applied interpretability work that connects to our mission."',
      },
    ],
    linkedin: {
      headline: 'Research Scientist & Founding Member at Anthropic | Mechanistic Interpretability',
      connections: 9800,
      experience: [
        { title: 'Research Scientist & Founding Member', company: 'Anthropic', duration: '2021 – Present' },
        { title: 'Research Scientist', company: 'OpenAI', duration: '2015 – 2021' },
        { title: 'Research Intern', company: 'Google Brain', duration: '2014 – 2015' },
      ],
      recentPosts: [
        {
          date: '2026-03-28',
          text: 'New visualizations of superposition in transformer circuits. The geometry is strikingly beautiful — and revealing. Thread with images below.',
          likes: 7200,
          comments: 512,
        },
        {
          date: '2026-02-12',
          text: 'The most important question in AI right now: can we understand what our models are actually doing? Everything else depends on getting this right.',
          likes: 8900,
          comments: 631,
        },
        {
          date: '2026-01-05',
          text: 'distill.pub turned five years old. Still the gold standard for making complex ML ideas understandable. Proud of what the community has built.',
          likes: 4300,
          comments: 287,
        },
      ],
      skills: [
        'Mechanistic Interpretability',
        'Neural Network Visualization',
        'Deep Learning Theory',
        'Science Communication',
        'Feature Attribution',
      ],
      mutualConnections: 11,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your new transformer circuit visualizations are stunning — how does the superposition geometry change as you scale model size?',
        'The collaboration idea you raised in March — has the interpretability team had a chance to look at the Aviso graph rendering prototype?',
        'You described Aviso\'s influence graphs as "neural circuit maps for human organizations" — have you explored that framing further?',
      ],
      followUpActions: [
        {
          action: 'Formalize the technical collaboration proposal between Aviso\'s data science team and Chris\'s visualization researcher.',
          urgency: 'medium',
        },
        {
          action: 'Send Chris an updated influence graph prototype incorporating his hierarchical layout suggestion from March.',
          urgency: 'medium',
        },
        {
          action: 'Leverage Chris\'s internal forwarding to Dario and Tom as a signal to tighten engagement with those contacts.',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Chris is the creator of distill.pub, the interactive machine learning research journal widely considered the gold standard for ML science communication.',
        'His blog "colah\'s blog" has been read by millions of machine learning practitioners worldwide and introduced attention mechanisms to many practitioners.',
        'Chris was identified as one of the founding members of Anthropic before the company was publicly announced.',
      ],
      talkingPoints: [
        'Chris\'s influence graph insight — framing Aviso as building "neural circuit maps for human organizations" — is a powerful reframe that resonates with Anthropic\'s interpretability mission.',
        'His technical collaboration creates an unusual pathway: a research scientist becoming an internal advocate through intellectual engagement rather than sales pressure.',
        'His internal forwarding to Dario and Tom is an organic influence signal that can be amplified by Aviso\'s org chart tool itself.',
        'The visualization improvement he suggested (hierarchical layout with edge-weighted bundling) should be implemented — it demonstrates genuine responsiveness to his input.',
      ],
    },
  },

  'ant-005': {
    contactId: 'ant-005',
    disc: {
      primary: 'S',
      scores: { D: 48, I: 42, S: 78, C: 72 },
      description:
        'Jack is a high-S/high-C operator who values process, consensus, and long-term systemic outcomes. He is thoughtful and deliberate but is showing signs of disengagement due to team bandwidth constraints.',
      communicationStyle:
        'Measured, process-oriented, and collegial. Prefers structured agendas and documented outcomes. Avoids making commitments without consulting his team first.',
      traits: [
        'Consensus builder who protects team bandwidth',
        'Deeply committed to policy and ethical frameworks',
        'Cautious with vendor commitments during resource-constrained periods',
        'Long-term systems thinker with a regulatory focus',
      ],
      engagementTips: [
        'Acknowledge the bandwidth constraint directly — do not ignore the signal.',
        'Propose a lightweight engagement model that does not burden his team.',
        'Connect Aviso\'s value to policy-relevant outcomes (e.g., partner compliance tracking).',
        'Bring concrete proposals with minimal ask — reduce friction to re-engagement.',
      ],
    },
    interactions: [
      {
        id: 'ant-005-int-001',
        type: 'email',
        date: '2026-01-18',
        subject: 'Aviso Partnership — Policy Team Use Case',
        summary:
          'Introductory email exploring how Aviso could support policy team partner relationship tracking. Jack responded politely but with limited enthusiasm.',
        sentiment: 'neutral',
        sentimentScore: 64,
        participants: ['jclark@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Worth a look. My team is stretched at the moment but I\'ll put it on the list."',
      },
      {
        id: 'ant-005-int-002',
        type: 'call',
        date: '2026-02-06',
        subject: 'Policy Team Use Case Discovery',
        summary:
          'Jack participated in a discovery call but was visibly distracted and noted that his team was heads-down on a regulatory response. Agreed to reconnect in Q2.',
        sentiment: 'neutral',
        sentimentScore: 60,
        participants: ['jclark@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Regulatory response takes priority right now. Let\'s revisit after March."',
      },
      {
        id: 'ant-005-int-003',
        type: 'email',
        date: '2026-02-28',
        subject: 'Q2 Re-engagement — Lightweight Proposal',
        summary:
          'Sent a streamlined one-page proposal for a minimal policy team integration. Jack acknowledged but did not commit.',
        sentiment: 'neutral',
        sentimentScore: 57,
        participants: ['jclark@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll review this. No commitment yet — our bandwidth situation hasn\'t changed."',
      },
      {
        id: 'ant-005-int-004',
        type: 'call',
        date: '2026-04-04',
        subject: 'Check-in Call — Jack Clark',
        summary:
          'Jack mentioned his team has ongoing bandwidth constraints for the integration project and suggested deferring any policy team deployment to Q3. His tone was noticeably cooler than earlier interactions.',
        sentiment: 'negative',
        sentimentScore: 48,
        participants: ['jclark@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Honestly, this isn\'t the right time. Q3 is probably more realistic. We\'re just not set up for a new integration right now."',
      },
    ],
    linkedin: {
      headline: 'Co-Founder & Policy Lead at Anthropic | AI Governance, Safety Policy, Regulation',
      connections: 8400,
      experience: [
        { title: 'Co-Founder & Policy Lead', company: 'Anthropic', duration: '2021 – Present' },
        { title: 'Head of Policy', company: 'OpenAI', duration: '2017 – 2021' },
        { title: 'Policy Researcher', company: 'Future of Humanity Institute', duration: '2014 – 2017' },
      ],
      recentPosts: [
        {
          date: '2026-03-30',
          text: 'Submitted Anthropic\'s formal response to the EU AI Act implementation guidance. Advocating for tiered compliance requirements that reflect actual risk levels, not just capability benchmarks.',
          likes: 2800,
          comments: 219,
        },
        {
          date: '2026-02-22',
          text: 'The regulatory burden on frontier AI labs is real and growing. Teams are stretched. We need smarter, more targeted oversight frameworks.',
          likes: 3100,
          comments: 267,
        },
        {
          date: '2026-01-10',
          text: 'Starting 2026 with a policy sprint. The next 12 months will define the regulatory baseline for advanced AI. Anthropic is at the table.',
          likes: 2400,
          comments: 198,
        },
      ],
      skills: [
        'AI Policy',
        'Government Relations',
        'Regulatory Affairs',
        'AI Governance',
        'Strategic Communication',
      ],
      mutualConnections: 8,
    },
    riskSignals: [
      {
        severity: 'medium',
        signal: 'Declining sentiment trend — dropped from 64 to 48 over three months; Jack explicitly deferred deployment to Q3.',
        date: '2026-04-04',
        source: 'call',
      },
      {
        severity: 'low',
        signal: 'Cited persistent bandwidth constraints across multiple touchpoints — may indicate low prioritization rather than temporary delay.',
        date: '2026-02-28',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Your post on regulatory burden resonated — are the bandwidth pressures your team is facing primarily driven by the EU AI Act response cycle?',
        'Given the Q3 timeline you mentioned, would a zero-integration "read-only" dashboard be useful for the policy team in the meantime?',
        'You\'ve been at the forefront of AI governance policy — how do you think about compliance tracking tools for partner relationships at Anthropic\'s scale?',
      ],
      followUpActions: [
        {
          action: 'Send a lightweight Q3 re-engagement plan with a minimal onboarding timeline (under 2 hours of policy team time).',
          urgency: 'medium',
        },
        {
          action: 'Propose a read-only dashboard view that requires zero integration work — lowers friction to re-engagement.',
          urgency: 'medium',
        },
        {
          action: 'Do not push for a commitment before Q3 — over-cadencing will deepen disengagement.',
          urgency: 'high',
        },
      ],
      funFacts: [
        'Jack co-authored the original OpenAI Charter in 2018, one of the first formal AI safety policy documents from a frontier lab.',
        'He is a regular contributor to government AI advisory bodies in both the US and EU and has testified before Congress twice.',
        'Jack holds a master\'s degree in Philosophy from Oxford with a focus on existential risk and long-term future studies.',
      ],
      talkingPoints: [
        'Jack\'s cooling sentiment is directly tied to bandwidth strain — the solution is reducing the ask, not increasing the pitch frequency.',
        'Connecting Aviso to policy-specific outcomes (partner compliance tracking, regulatory stakeholder mapping) may reframe the value proposition for his team.',
        'His LinkedIn post explicitly named bandwidth as a systemic issue — acknowledge this empathetically rather than ignoring it.',
        'A Q3 re-engagement with a pre-built, minimal-friction integration will give Jack an easy path back to engagement without his team bearing a load.',
      ],
    },
  },

  'ant-006': {
    contactId: 'ant-006',
    disc: {
      primary: 'C',
      scores: { D: 64, I: 48, S: 58, C: 84 },
      description:
        'Sam is a high-C engineering leader who drives quality and scalability with precision. He champions tools that improve engineering velocity and has become a strong internal advocate for Aviso\'s technical integration.',
      communicationStyle:
        'Structured and technical. Prefers detailed written specs and clear integration requirements. Engages warmly when the technical quality of a tool is evident.',
      traits: [
        'Quality-driven engineering leader',
        'Strong systems thinker with a focus on scalability',
        'Methodical champion who validates before advocating',
        'Collaborative but raises the technical bar for any vendor tool',
      ],
      engagementTips: [
        'Lead with technical architecture quality — he has a low tolerance for brittle integrations.',
        'Share engineering-focused case studies from comparable high-growth AI companies.',
        'Treat him as a co-designer of the integration rather than a sign-off authority.',
        'Provide clear API documentation, SLA commitments, and infrastructure diagrams proactively.',
      ],
    },
    interactions: [
      {
        id: 'ant-006-int-001',
        type: 'email',
        date: '2026-01-20',
        subject: 'Aviso API Integration — Engineering Overview',
        summary:
          'Introduced Sam to Aviso\'s API integration model and sent preliminary technical documentation.',
        sentiment: 'neutral',
        sentimentScore: 65,
        participants: ['smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll need to see the API spec and data flow diagram before I can evaluate fit."',
      },
      {
        id: 'ant-006-int-002',
        type: 'meeting',
        date: '2026-02-04',
        subject: 'Technical Architecture Review — Aviso Integration',
        summary:
          'Sam led a rigorous technical architecture review. He identified two potential latency concerns in the data sync pipeline and proposed a change to the refresh cadence.',
        sentiment: 'positive',
        sentimentScore: 76,
        participants: ['smccandlish@anthropic.com', 'zhatfield@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"The architecture is solid. Fix the refresh cadence issue and this will work well for us."',
      },
      {
        id: 'ant-006-int-003',
        type: 'email',
        date: '2026-02-18',
        subject: 'Updated API Spec — Refresh Cadence Addressed',
        summary:
          'Sent updated API spec with the refresh cadence fix Sam requested. He acknowledged quickly and flagged one remaining issue.',
        sentiment: 'positive',
        sentimentScore: 78,
        participants: ['smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Good turnaround. One more: I need the SLA commitment for the activity ingestion pipeline in writing."',
      },
      {
        id: 'ant-006-int-004',
        type: 'call',
        date: '2026-03-03',
        subject: 'SLA and Integration Milestone Review',
        summary:
          'Sam reviewed the SLA document and integration milestone plan. He approved the technical design and committed to assigning two engineers to the integration project.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"SLA terms are acceptable. I\'ll assign two engineers to the integration. Let\'s target a March 31 prototype."',
      },
      {
        id: 'ant-006-int-005',
        type: 'meeting',
        date: '2026-03-28',
        subject: 'Integration Prototype Review',
        summary:
          'Reviewed the integration prototype with Sam and his engineering team. He was visibly pleased with the implementation quality and suggested one optimization.',
        sentiment: 'positive',
        sentimentScore: 85,
        participants: ['smccandlish@anthropic.com', 'zhatfield@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"This is quality work. Ship it. One optimization: cache the org graph at the edge to cut latency by 40%."',
      },
      {
        id: 'ant-006-int-006',
        type: 'email',
        date: '2026-04-05',
        subject: 'Integration Go-Live Confirmation',
        summary:
          'Sam confirmed integration go-live for the pilot cohort and shared positive feedback from his engineering team.',
        sentiment: 'positive',
        sentimentScore: 87,
        participants: ['smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Integration is live. Team is happy with the performance. Let\'s expand to the full org in Q2."',
      },
      {
        id: 'ant-006-int-007',
        type: 'meeting',
        date: '2026-04-07',
        subject: 'Q2 Expansion Planning — Engineering Track',
        summary:
          'Sam presented the Q2 expansion plan for the engineering track, including full org rollout timeline and performance benchmarks.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['smccandlish@anthropic.com', 'daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Engineering is ready to support the full rollout. We\'ve validated the integration at scale."',
      },
    ],
    linkedin: {
      headline: 'VP Engineering at Anthropic | Scaling AI Infrastructure for Safety-First Products',
      connections: 7600,
      experience: [
        { title: 'VP Engineering', company: 'Anthropic', duration: '2022 – Present' },
        { title: 'Senior Staff Engineer', company: 'Google DeepMind', duration: '2018 – 2022' },
        { title: 'Staff Software Engineer', company: 'Google Brain', duration: '2014 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-04-03',
          text: 'Scaling inference infrastructure for Claude 3.5 required rethinking our edge caching architecture from first principles. Thread on what we learned.',
          likes: 3100,
          comments: 241,
        },
        {
          date: '2026-02-28',
          text: 'The best engineering velocity comes from reducing integration friction, not adding more automation. Simplicity at the boundary is an underrated engineering virtue.',
          likes: 2700,
          comments: 198,
        },
        {
          date: '2026-01-15',
          text: 'Hiring 30 engineers in Q1 to support Anthropic\'s infrastructure scale-up. DM if interested — we build the tools that underpin responsible AI at scale.',
          likes: 4100,
          comments: 312,
        },
      ],
      skills: [
        'Distributed Systems',
        'AI Infrastructure',
        'Engineering Leadership',
        'API Design',
        'Performance Optimization',
      ],
      mutualConnections: 13,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your post on edge caching for Claude 3.5 — the org graph edge caching optimization you suggested delivered exactly that 40% latency reduction you predicted. How do you approach caching strategy for dynamic relationship graphs versus static model weights?',
        'You mentioned wanting to expand to the full org in Q2 — what does the engineering readiness checklist look like for a 10x seat expansion?',
        'Your observation about integration friction reduction as an engineering virtue is core to how we designed the Aviso API — would you be open to co-authoring a technical post on the integration architecture?',
      ],
      followUpActions: [
        {
          action: 'Provide Sam with the Q2 full-org rollout technical runbook and scaling benchmarks.',
          urgency: 'high',
        },
        {
          action: 'Implement and demo the edge caching optimization Sam suggested — show the 40% latency improvement in next meeting.',
          urgency: 'high',
        },
        {
          action: 'Explore co-authoring a technical integration post with Sam to build external credibility.',
          urgency: 'low',
        },
      ],
      funFacts: [
        'Sam completed his PhD in physics at MIT, focusing on quantum many-body systems before transitioning to machine learning infrastructure.',
        'He was the lead architect of the distributed inference system that powers Claude\'s production API at Anthropic.',
        'Sam is a contributor to several open-source ML infrastructure projects and maintains a popular GitHub repo on distributed training optimization.',
      ],
      talkingPoints: [
        'Sam\'s engineering team is already live and satisfied with the integration — he is a validated champion with proof points, not just intent.',
        'The edge caching optimization he suggested should be shipped and credited to him — it demonstrates Aviso\'s responsiveness and raises his sense of ownership.',
        'His technical credibility makes his internal advocacy with Dario and Daniela highly influential — keep him well-informed on the product roadmap.',
        'Framing the Q2 expansion as "engineering-led rollout" rather than a sales-driven expansion will resonate with Sam\'s identity and secure his continued co-ownership.',
      ],
    },
  },

  'ant-007': {
    contactId: 'ant-007',
    disc: {
      primary: 'S',
      scores: { D: 38, I: 32, S: 82, C: 74 },
      description:
        'Kevin is a high-S/high-C finance leader who values process integrity, risk management, and predictable outcomes. He engages cautiously with new vendor investments and requires thorough financial justification.',
      communicationStyle:
        'Reserved and process-oriented. Prefers structured financial models and documented ROI cases. Needs to see total cost of ownership, not just headline ROI numbers.',
      traits: [
        'Methodical financial evaluator',
        'Risk-averse and focused on downside protection',
        'Process-driven with a preference for precedent',
        'Collaborative but operates through formal approval channels',
      ],
      engagementTips: [
        'Provide a complete TCO model, not just ROI — Kevin evaluates total cost, not just upside.',
        'Reference the Dario-approved expansion as executive air cover to reduce his perceived risk.',
        'Use formal communication: structured emails with numbered points, not casual narratives.',
        'Allow his process to run — do not shortcut the approval workflow.',
      ],
    },
    interactions: [
      {
        id: 'ant-007-int-001',
        type: 'meeting',
        date: '2026-03-28',
        subject: 'Q1 Business Review — Finance Stakeholder Attendance',
        summary:
          'Kevin attended the QBR at Dario\'s request. He was quiet during the meeting but took detailed notes on the financial projections section.',
        sentiment: 'neutral',
        sentimentScore: 60,
        participants: ['kfischer@anthropic.com', 'dario.amodei@anthropic.com', 'daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll need the full cost model and a 3-year NPV projection before we can include this in the Q2 budget."',
      },
      {
        id: 'ant-007-int-002',
        type: 'email',
        date: '2026-04-02',
        subject: 'Aviso TCO and 3-Year ROI Model',
        summary:
          'Delivered the full TCO model and 3-year NPV projection as requested. Kevin acknowledged receipt and asked two clarifying questions about license scalability pricing.',
        sentiment: 'neutral',
        sentimentScore: 62,
        participants: ['kfischer@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Received. Two questions: (1) How does per-seat pricing scale at 200 seats? (2) What are the data egress costs?"',
      },
      {
        id: 'ant-007-int-003',
        type: 'email',
        date: '2026-04-08',
        subject: 'Pricing Scale and Data Egress Clarification',
        summary:
          'Provided detailed responses to Kevin\'s pricing questions. He acknowledged and indicated he would complete the budget evaluation this week.',
        sentiment: 'neutral',
        sentimentScore: 63,
        participants: ['kfischer@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Clear. I\'ll complete the budget evaluation by end of week and follow up with procurement."',
      },
    ],
    linkedin: {
      headline: 'CFO at Anthropic | Financial Strategy, Enterprise Scaling, Risk Management',
      connections: 4200,
      experience: [
        { title: 'CFO', company: 'Anthropic', duration: '2022 – Present' },
        { title: 'VP Finance', company: 'Palantir', duration: '2017 – 2022' },
        { title: 'Senior Finance Manager', company: 'Goldman Sachs', duration: '2012 – 2017' },
      ],
      recentPosts: [
        {
          date: '2026-03-15',
          text: 'Disciplined financial planning is what enables bold technical bets. Excited about Anthropic\'s 2026 capital allocation strategy.',
          likes: 1200,
          comments: 87,
        },
        {
          date: '2026-01-28',
          text: 'Closed Anthropic\'s Series E. The confidence from our investors reflects the rigor and accountability of the team we\'ve built.',
          likes: 2800,
          comments: 203,
        },
      ],
      skills: [
        'Financial Planning',
        'Risk Management',
        'Venture Finance',
        'Budget Allocation',
        'Enterprise Contracts',
      ],
      mutualConnections: 5,
    },
    riskSignals: [
      {
        severity: 'low',
        signal: 'Limited engagement — only 3 touches, all initiated by Aviso; Kevin has not proactively reached out.',
        date: '2026-04-08',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'You asked about per-seat pricing at 200 seats — we also built a 500-seat scenario into the model in case Q3 expansion accelerates. Would that be useful to review?',
        'Post-Dario\'s expansion approval, is there a specific budget category or cost center this should be booked against that would simplify your approval process?',
        'Your post on disciplined financial planning enabling bold bets resonated — how do you think about ROI thresholds for GTM tooling in a high-growth phase?',
      ],
      followUpActions: [
        {
          action: 'Deliver the 500-seat pricing scenario proactively to address potential Q3 scale-up needs.',
          urgency: 'medium',
        },
        {
          action: 'Request a procurement coordination call to ensure the budget line item is properly categorized for his approval workflow.',
          urgency: 'medium',
        },
        {
          action: 'Do not escalate over Kevin — let Dario\'s air cover work through the proper finance process.',
          urgency: 'high',
        },
      ],
      funFacts: [
        'Kevin joined Anthropic after leading Palantir\'s commercial finance function through a period of rapid enterprise customer growth.',
        'He holds an MBA from Harvard Business School and a BS in Mathematics from Caltech.',
        'Kevin is known for running quarterly financial review sessions that are more rigorous than most public company audits.',
      ],
      talkingPoints: [
        'Dario\'s explicit QBR directive to "get this into the Q2 budget cycle" provides Kevin with executive air cover for the approval.',
        'The TCO model has been delivered with the level of detail Kevin expects — his evaluation process is on track.',
        'Pricing transparency on the scale scenarios (200 and 500 seats) demonstrates Aviso\'s alignment with Anthropic\'s growth trajectory.',
        'Kevin\'s cautious engagement is normal for a finance stakeholder — the risk is impatience, not disinterest.',
      ],
    },
  },

  'ant-008': {
    contactId: 'ant-008',
    disc: {
      primary: 'C',
      scores: { D: 52, I: 44, S: 64, C: 83 },
      description:
        'Zac is a high-C engineering director with a deep safety orientation. He evaluates tools through a security-first lens and is a careful, methodical advocate once he has validated quality.',
      communicationStyle:
        'Technical and precise. Prefers structured written communication with clear scope boundaries. Responds well to security-first framing and well-documented change management procedures.',
      traits: [
        'Safety-first systems thinker',
        'Methodical validator who builds confidence incrementally',
        'Collaborative and open once trust is established',
        'High standards for data handling and access controls',
      ],
      engagementTips: [
        'Address data access controls and security posture before discussing features.',
        'Reference the integration work Sam McCandlish\'s team did as a trusted internal reference.',
        'Provide detailed security documentation proactively — do not wait for him to ask.',
        'Frame Aviso as a tool that extends safety engineering rigor to the GTM org.',
      ],
    },
    interactions: [
      {
        id: 'ant-008-int-001',
        type: 'call',
        date: '2026-02-04',
        subject: 'Technical Architecture Review — Safety Engineering Perspective',
        summary:
          'Zac participated in the technical architecture review alongside Sam McCandlish. He focused primarily on access control models and data residency.',
        sentiment: 'positive',
        sentimentScore: 72,
        participants: ['zhatfield@anthropic.com', 'smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"The role-based access control model is well-designed. I\'d want to see the data residency documentation before final sign-off."',
      },
      {
        id: 'ant-008-int-002',
        type: 'email',
        date: '2026-02-22',
        subject: 'Data Residency and Security Documentation Delivery',
        summary:
          'Sent Zac the full security and data residency documentation package. He reviewed thoroughly and returned a detailed list of five follow-up questions.',
        sentiment: 'positive',
        sentimentScore: 75,
        participants: ['zhatfield@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Good documentation. Five follow-up questions in the attached. Please address each numbered point."',
      },
      {
        id: 'ant-008-int-003',
        type: 'email',
        date: '2026-03-10',
        subject: 'Security Documentation — Five-Point Response',
        summary:
          'Delivered numbered responses to all five of Zac\'s security questions. He acknowledged approval and gave informal security sign-off.',
        sentiment: 'positive',
        sentimentScore: 79,
        participants: ['zhatfield@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"All five addressed adequately. I\'m comfortable with the security posture. Sam can proceed with integration."',
      },
      {
        id: 'ant-008-int-004',
        type: 'call',
        date: '2026-04-02',
        subject: 'Post-Integration Security Validation Call',
        summary:
          'Zac ran a post-integration security validation review. He confirmed the integration met Anthropic\'s security standards and shared positive feedback on the audit logging capability.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['zhatfield@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Audit logging is excellent — this is exactly the kind of observability we require. Approved for expanded rollout."',
      },
    ],
    linkedin: {
      headline: 'Director Safety Engineering at Anthropic | Secure AI Infrastructure, Responsible Deployment',
      connections: 5100,
      experience: [
        { title: 'Director Safety Engineering', company: 'Anthropic', duration: '2022 – Present' },
        { title: 'Senior Security Engineer', company: 'Mozilla', duration: '2018 – 2022' },
        { title: 'Security Researcher', company: 'Trail of Bits', duration: '2015 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-03-25',
          text: 'Security is not a feature you add at the end — it\'s an architectural property you design in from the start. Every AI system deployment should embody this principle.',
          likes: 1800,
          comments: 142,
        },
        {
          date: '2026-02-08',
          text: 'Audit logging for AI systems: why comprehensive observability is the foundation of trustworthy AI deployment. Blog post in the link.',
          likes: 2200,
          comments: 179,
        },
        {
          date: '2026-01-14',
          text: 'Hypothesis testing and Hypothesis framework for Python now supports full audit trail generation. Critical for any safety-critical deployment.',
          likes: 1400,
          comments: 108,
        },
      ],
      skills: [
        'Security Engineering',
        'Audit Logging',
        'Access Control Systems',
        'Threat Modeling',
        'Safety-Critical Systems',
      ],
      mutualConnections: 9,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You highlighted audit logging as excellent during the security validation — Aviso has a new expanded audit trail feature shipping in Q2 that includes behavioral anomaly detection. Would that be useful for your compliance reporting?',
        'Your post on security as an architectural property rather than a feature resonated — how does that principle shape how Anthropic evaluates third-party vendor tools?',
        'Now that integration is live, would you be open to contributing a brief quote for a security-focused case study on the deployment?',
      ],
      followUpActions: [
        {
          action: 'Share the Q2 roadmap for expanded audit trail capabilities with Zac before general release.',
          urgency: 'medium',
        },
        {
          action: 'Request a security reference quote from Zac for the Aviso enterprise security case study.',
          urgency: 'low',
        },
        {
          action: 'Ensure Zac is included in any security-relevant change notifications for the Q2 expanded rollout.',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Zac is the creator of the Hypothesis property-based testing framework, one of the most widely used testing libraries in the Python ecosystem with millions of downloads.',
        'He is a core contributor to multiple open-source security tools and maintains a highly regarded blog on secure software engineering.',
        'Zac was named a Python Software Foundation Fellow in recognition of his contributions to the testing and security community.',
      ],
      talkingPoints: [
        'Zac\'s formal security approval is a critical unlock that cleared the path for Sam\'s integration and the Q2 expansion.',
        'His specific praise of the audit logging capability is a quotable validation signal for security-conscious prospects.',
        'Keeping Zac well-informed on security-relevant changes maintains the trust relationship that drove his approval.',
        'Referencing Zac\'s sign-off in conversations with other security-oriented contacts at Anthropic provides internal social proof.',
      ],
    },
  },

  'ant-009': {
    contactId: 'ant-009',
    disc: {
      primary: 'S',
      scores: { D: 44, I: 28, S: 78, C: 68 },
      description:
        'Liana is a high-S operations director who is focused on process stability, organizational order, and managing risk in complex procurement workflows. She is currently acting as a blocker, citing process and procurement concerns.',
      communicationStyle:
        'Formal and process-oriented. Communicates through structured channels and documented procedures. Does not respond well to being bypassed or pressure tactics.',
      traits: [
        'Process guardian with high compliance orientation',
        'Protective of organizational stability',
        'Resistant to disruption of established procurement workflows',
        'Risk-averse and methodical in vendor evaluations',
      ],
      engagementTips: [
        'Respect her process authority completely — do not attempt to route around her.',
        'Ask explicitly what the procurement blockers are and provide documented solutions.',
        'Acknowledge her concerns as legitimate and valid before proposing solutions.',
        'Engage her as a co-designer of the compliant procurement pathway.',
      ],
    },
    interactions: [
      {
        id: 'ant-009-int-001',
        type: 'email',
        date: '2026-02-14',
        subject: 'Procurement Process Introduction — Aviso Vendor Onboarding',
        summary:
          'Liana reached out proactively after the sales offsite to flag that any new vendor deployment must go through her procurement review process.',
        sentiment: 'neutral',
        sentimentScore: 52,
        participants: ['lbhatt@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Any vendor deployment above $50K ARR requires a full procurement review. Please submit the standard vendor questionnaire."',
      },
      {
        id: 'ant-009-int-002',
        type: 'email',
        date: '2026-03-01',
        subject: 'Vendor Questionnaire Submission — Aviso',
        summary:
          'Submitted the completed vendor questionnaire. Liana acknowledged receipt and flagged two compliance gaps requiring additional documentation.',
        sentiment: 'neutral',
        sentimentScore: 48,
        participants: ['lbhatt@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Two compliance gaps identified: (1) SOC 2 Type II report not current-year. (2) Data processing addendum not countersigned."',
      },
      {
        id: 'ant-009-int-003',
        type: 'email',
        date: '2026-03-20',
        subject: 'Compliance Documentation — SOC 2 and DPA',
        summary:
          'Delivered current-year SOC 2 Type II report and countersigned DPA. Liana acknowledged receipt but flagged a third concern regarding sub-processor disclosure.',
        sentiment: 'negative',
        sentimentScore: 42,
        participants: ['lbhatt@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Thank you. Additional concern: sub-processor list is not complete. We require full disclosure of all data sub-processors."',
      },
      {
        id: 'ant-009-int-004',
        type: 'email',
        date: '2026-04-02',
        subject: 'Sub-Processor Disclosure and Procurement Update',
        summary:
          'Liana flagged several blockers in the procurement process, including the incomplete sub-processor list. Her tone was notably negative, indicating frustration with the pace of compliance resolution.',
        sentiment: 'negative',
        sentimentScore: 32,
        participants: ['lbhatt@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"This is the third documentation gap. We cannot proceed with procurement approval until all compliance items are fully resolved. I recommend pausing deployment planning until this is complete."',
      },
    ],
    linkedin: {
      headline: 'Director of Operations at Anthropic | Procurement, Vendor Management, Operational Excellence',
      connections: 3800,
      experience: [
        { title: 'Director of Operations', company: 'Anthropic', duration: '2022 – Present' },
        { title: 'Senior Operations Manager', company: 'Stripe', duration: '2018 – 2022' },
        { title: 'Operations Analyst', company: 'McKinsey & Company', duration: '2015 – 2018' },
      ],
      recentPosts: [
        {
          date: '2026-03-10',
          text: 'Vendor management at scale requires discipline. The most common failure mode is deploying before procurement is complete. It creates downstream risk that is always harder to fix than the upfront process.',
          likes: 890,
          comments: 67,
        },
        {
          date: '2026-01-22',
          text: 'SOC 2 Type II compliance is table stakes for any vendor touching our data. Proud of the rigor our operations team brings to every vendor evaluation.',
          likes: 1100,
          comments: 88,
        },
      ],
      skills: [
        'Vendor Management',
        'Procurement Operations',
        'Compliance Management',
        'Process Design',
        'Risk Management',
      ],
      mutualConnections: 4,
    },
    riskSignals: [
      {
        severity: 'high',
        signal: 'Active procurement blocker — recommended pausing deployment planning pending compliance resolution. Sentiment at 32/100.',
        date: '2026-04-02',
        source: 'email',
      },
      {
        severity: 'medium',
        signal: 'Three sequential compliance gaps raised — incomplete sub-processor disclosure is the current open item blocking procurement approval.',
        date: '2026-03-20',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'I want to acknowledge directly that the documentation gaps have been frustrating — that is on us, not your process. Can we schedule a call this week to close every open item together?',
        'Your post on deploying before procurement being the most common failure mode is exactly right — how can we make the remaining compliance steps as frictionless as possible for your team?',
        'Beyond the sub-processor list, are there any other compliance items you anticipate before issuing procurement approval?',
      ],
      followUpActions: [
        {
          action: 'Deliver complete sub-processor disclosure list immediately — this is the single most critical unblocking action.',
          urgency: 'high',
        },
        {
          action: 'Schedule a dedicated compliance resolution call with Liana to close all open items in a single session.',
          urgency: 'high',
        },
        {
          action: 'Apologize explicitly for the sequential documentation gaps and present a complete compliance package in one consolidated submission.',
          urgency: 'high',
        },
        {
          action: 'Do not escalate over Liana to Dario or Kevin — this will deepen her resistance and create long-term relationship damage.',
          urgency: 'high',
        },
      ],
      funFacts: [
        'Liana holds dual degrees in Operations Research and Philosophy from Cornell University.',
        'She designed Anthropic\'s entire vendor management framework from scratch after joining in 2022, which is now cited internally as a model for AI company operational rigor.',
        'Liana is a published contributor to the Operations Management journal on procurement risk in high-growth technology companies.',
      ],
      talkingPoints: [
        'Liana is not obstructing out of ill will — she is doing her job correctly. Every compliance gap Aviso left open justified her escalating caution.',
        'The sub-processor disclosure list must be delivered completely and accurately — a fourth gap will make recovery very difficult.',
        'Acknowledging her process authority and framing Aviso as committed to compliance (not just to closing the deal) is the only credible path to unfreezing this relationship.',
        'Once compliance is resolved, Liana can become a process champion rather than a blocker — she values vendors who navigate her process correctly.',
      ],
    },
  },

  'ant-010': {
    contactId: 'ant-010',
    disc: {
      primary: 'I',
      scores: { D: 68, I: 87, S: 52, C: 42 },
      description:
        'Clara is a high-I enterprise sales leader who is energetic, relationship-driven, and highly motivated to win. She has become one of Aviso\'s most active internal champions and is driving adoption across the sales team.',
      communicationStyle:
        'Enthusiastic, collaborative, and fast-moving. Loves sharing wins and building momentum. Communicates in short, energetic bursts and prefers real-time interaction over async email.',
      traits: [
        'High-energy champion who builds contagious enthusiasm',
        'Results-obsessed with a competitive edge',
        'Strong relationship builder across buyer and seller networks',
        'Fast mover who acts on conviction without waiting for perfect information',
      ],
      engagementTips: [
        'Match her energy — respond quickly and enthusiastically to her communications.',
        'Share win stories and competitive comparison data she can use in internal advocacy.',
        'Give her early access to new features so she can be the internal hero who introduces them.',
        'Recognize her wins publicly — she thrives on acknowledgment and social proof.',
      ],
    },
    interactions: [
      {
        id: 'ant-010-int-001',
        type: 'email',
        date: '2026-02-05',
        subject: 'Introduction — Daniela Amodei Referral',
        summary:
          'Daniela forwarded the Aviso productivity deck to Clara with a strong personal endorsement. Clara responded within one hour expressing excitement and requesting a demo.',
        sentiment: 'positive',
        sentimentScore: 80,
        participants: ['cott@anthropic.com', 'daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Daniela told me about this. I want a demo this week — my team needs this yesterday."',
      },
      {
        id: 'ant-010-int-002',
        type: 'meeting',
        date: '2026-02-12',
        subject: 'Aviso Enterprise Sales Demo — Clara Ott',
        summary:
          'Ran a live demo for Clara and three members of her enterprise sales team. Clara was enthusiastically engaged throughout and asked detailed questions about pipeline forecasting and rep coaching features.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['cott@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"This is exactly what I\'ve been asking for. How fast can we get this live for my team?"',
      },
      {
        id: 'ant-010-int-003',
        type: 'call',
        date: '2026-02-26',
        subject: 'Pilot Scope and Team Onboarding Planning',
        summary:
          'Clara led a rapid pilot scoping call. She identified 12 reps for the initial pilot cohort and committed to a 30-day pilot start date.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['cott@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ll handle the team communications myself. Give me the onboarding materials and we\'re good to go."',
      },
      {
        id: 'ant-010-int-004',
        type: 'meeting',
        date: '2026-03-12',
        subject: 'Sales Leadership Offsite — Clara Hosts Aviso Demo',
        summary:
          'Clara co-presented with Daniela at the sales leadership offsite. She walked the leadership team through the pilot results and championed full deployment.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['cott@anthropic.com', 'daniela@anthropic.com', 'smccandlish@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"In 30 days, my team\'s forecast accuracy went up 12 points. That\'s not a pilot result — that\'s a mandate."',
      },
      {
        id: 'ant-010-int-005',
        type: 'email',
        date: '2026-03-22',
        subject: 'Pilot Results Summary — Sharing Internally',
        summary:
          'Clara sent an internally-facing summary of the pilot results to the broader sales leadership team, effectively generating organic internal momentum for full deployment.',
        sentiment: 'positive',
        sentimentScore: 89,
        participants: ['cott@anthropic.com', 'daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"Sharing the pilot deck with the full leadership team. This needs to be everywhere in Q2."',
      },
      {
        id: 'ant-010-int-006',
        type: 'call',
        date: '2026-04-03',
        subject: 'Q2 Expansion Scope — Clara\'s Deployment Plan',
        summary:
          'Clara presented her own internal Q2 deployment plan to expand Aviso across all 47 enterprise reps. She had already mapped the rollout timeline, training schedule, and adoption KPIs.',
        sentiment: 'positive',
        sentimentScore: 91,
        participants: ['cott@anthropic.com', 'daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"I\'ve already built the rollout plan. All 47 reps by May 15th. Training starts April 21st. I just need the expanded licenses."',
      },
      {
        id: 'ant-010-int-007',
        type: 'meeting',
        date: '2026-04-08',
        subject: 'Q2 Expansion Planning Session',
        summary:
          'Clara co-led the Q2 expansion planning session with Daniela. She presented adoption targets, training cadence, and rep-level success metrics.',
        sentiment: 'positive',
        sentimentScore: 92,
        participants: ['cott@anthropic.com', 'daniela@anthropic.com', 'rkv@aviso.ai'],
        snippet: '"My target is 90% active usage by end of May. I\'ve already got 8 reps asking when they get access."',
      },
    ],
    linkedin: {
      headline: 'Head of Enterprise Sales at Anthropic | Building the future of AI-powered enterprise revenue',
      connections: 10200,
      experience: [
        { title: 'Head of Enterprise Sales', company: 'Anthropic', duration: '2023 – Present' },
        { title: 'Regional VP Enterprise Sales', company: 'Salesforce', duration: '2019 – 2023' },
        { title: 'Senior Enterprise Account Executive', company: 'HubSpot', duration: '2016 – 2019' },
      ],
      recentPosts: [
        {
          date: '2026-04-05',
          text: 'Our enterprise sales team just closed the biggest Q1 in Anthropic history. The secret? Better pipeline visibility, faster coaching cycles, and reps who love the tools they use.',
          likes: 4800,
          comments: 341,
        },
        {
          date: '2026-03-15',
          text: 'Forecast accuracy went up 12 points in 30 days. Here\'s what changed — and why I\'m not keeping it a secret.',
          likes: 3600,
          comments: 278,
        },
        {
          date: '2026-02-20',
          text: 'Best enterprise reps don\'t just have a great product to sell — they have systems that make them unstoppable. Building those systems at Anthropic is the most fun I\'ve had in my career.',
          likes: 3200,
          comments: 241,
        },
      ],
      skills: [
        'Enterprise Sales Leadership',
        'Revenue Operations',
        'Pipeline Management',
        'Sales Coaching',
        'GTM Strategy',
      ],
      mutualConnections: 22,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'You publicly posted about the 12-point forecast accuracy jump — have you had other enterprise sales leaders reach out to ask how you did it? Could be worth a joint webinar.',
        'You\'ve already built the full rollout plan to 47 reps by May 15th — what does Aviso need to do to make sure training day on April 21st exceeds your expectations?',
        'Your Q1 "biggest ever" post — was Aviso a named contributor in your internal all-hands? I\'d love to amplify that story.',
      ],
      followUpActions: [
        {
          action: 'Confirm expanded license availability before April 21st training kickoff — this is Clara\'s hard dependency.',
          urgency: 'high',
        },
        {
          action: 'Provide a customized onboarding package for the 47-rep rollout including rep-level quick-start guides.',
          urgency: 'high',
        },
        {
          action: 'Propose a joint webinar or case study with Clara on the 12-point forecast accuracy improvement.',
          urgency: 'medium',
        },
        {
          action: 'Send Clara early access to the Q2 new feature releases so she can be the internal hero who introduces them to her team.',
          urgency: 'medium',
        },
      ],
      funFacts: [
        'Clara was a Division I volleyball player at UCLA before transitioning to enterprise sales, and she applies the same team-first competitive mindset to her sales organization.',
        'She was Salesforce\'s youngest Regional VP in the company\'s history when she was promoted at 29.',
        'Clara runs a LinkedIn newsletter on enterprise sales methodology with over 35,000 subscribers.',
      ],
      talkingPoints: [
        'Clara has already done the internal selling work that usually falls to Aviso — she built the rollout plan, set adoption KPIs, and scheduled training independently.',
        'Her 12-point forecast accuracy result is a quotable, shareable proof point that belongs in Aviso\'s enterprise case study library.',
        'Delivering the expanded licenses on time for April 21st is the single highest-priority commitment — missing it would directly undermine her credibility with her team.',
        'Clara\'s LinkedIn following (35K subscribers) is a potential organic distribution channel for a co-authored success story.',
      ],
    },
  },
};
