import { Contact360Data } from '@/types/contact360';

export const microsoftContact360Data: Record<string, Contact360Data> = {
  'ms-001': {
    contactId: 'ms-001',
    disc: {
      primary: 'D',
      scores: { D: 88, I: 62, S: 18, C: 45 },
      description:
        'Satya is a high-Dominance executive who drives results through bold vision and decisive action. He is direct, outcome-focused, and comfortable challenging the status quo. While he can be collaborative, his primary orientation is toward impact at scale.',
      communicationStyle:
        'Lead with business impact and measurable outcomes. Be concise, data-backed, and strategic. Avoid lengthy preambles — get to the point quickly and tie every conversation to growth or transformation.',
      traits: [
        'Visionary and transformational thinker',
        'Decisive and action-oriented',
        'High tolerance for ambiguity at scale',
        'Empathy-led but results-driven',
      ],
      engagementTips: [
        'Open with the strategic "so what" before diving into product details',
        'Reference Aviso\'s AI-first vision to align with his "AI everywhere" narrative',
        'Quantify ROI and competitive differentiation upfront',
        'Avoid operational minutiae — keep the conversation at the C-suite altitude',
      ],
    },
    interactions: [
      {
        id: 'ms-001-i1',
        type: 'meeting',
        date: '2026-01-14T09:00:00Z',
        subject: 'Executive Business Review — AI Partnership Strategy',
        summary:
          'Quarterly EBR with Satya and key stakeholders. Discussed Aviso\'s role in accelerating Microsoft\'s enterprise sales AI roadmap. Satya expressed strong interest in deeper product integration.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Satya Nadella', 'Scott Guthrie', 'Aviso CEO', 'Aviso VP Sales'],
        snippet:
          '"The AI-driven forecasting angle is compelling — this is exactly the kind of intelligence layer we want our commercial teams operating with."',
      },
      {
        id: 'ms-001-i2',
        type: 'email',
        date: '2026-01-28T11:15:00Z',
        subject: 'Follow-up: AI for Revenue Operations — Pilot Proposal',
        summary:
          'Sent executive summary of proposed pilot covering 500 seats in the Commercial Cloud segment. Satya acknowledged receipt and forwarded to Scott Guthrie and Judson Althoff for evaluation.',
        sentiment: 'positive',
        sentimentScore: 75,
        snippet:
          '"Thanks — passing this to Scott and Judson to assess fit for our commercial motion."',
      },
      {
        id: 'ms-001-i3',
        type: 'call',
        date: '2026-02-10T14:00:00Z',
        subject: 'AI Strategy Alignment Call',
        summary:
          'Brief check-in call to align on shared AI narrative ahead of Microsoft Inspire. Satya reinforced commitment to outcomes-based AI partnerships and urged faster deal progression.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['Satya Nadella', 'Aviso CEO'],
        snippet:
          '"We need to move from pilot conversations to signed agreements — let\'s make sure the teams are aligned on timeline."',
      },
      {
        id: 'ms-001-i4',
        type: 'meeting',
        date: '2026-03-05T10:00:00Z',
        subject: 'Microsoft Inspire Side Session — Revenue AI Showcase',
        summary:
          'In-person meeting at Microsoft Inspire. Aviso showcased AI forecasting and deal intelligence demos. Satya spent 20 minutes with the demo team and asked detailed questions about integration with Dynamics 365.',
        sentiment: 'positive',
        sentimentScore: 91,
        participants: ['Satya Nadella', 'Judson Althoff', 'Aviso CEO', 'Aviso CTO'],
        snippet:
          '"If this integrates cleanly with Dynamics, this could be a reference architecture for our entire commercial segment."',
      },
      {
        id: 'ms-001-i5',
        type: 'email',
        date: '2026-03-22T09:30:00Z',
        subject: 'Board Briefing Deck — Aviso AI Integration Summary',
        summary:
          'Shared a one-pager summarizing the Aviso-Microsoft integration value proposition for Satya\'s reference ahead of the Microsoft board meeting. No reply received yet.',
        sentiment: 'neutral',
        sentimentScore: 65,
        snippet:
          'One-pager sent covering forecasting accuracy lift, rep productivity gains, and Dynamics 365 integration blueprint.',
      },
    ],
    linkedin: {
      headline: 'CEO & Chairman at Microsoft | Empowering every person and organization on the planet to achieve more',
      connections: 5000,
      experience: [
        { title: 'CEO & Chairman', company: 'Microsoft', duration: '2014 – Present' },
        { title: 'EVP, Cloud and Enterprise', company: 'Microsoft', duration: '2011 – 2014' },
        { title: 'VP, Server and Tools Business', company: 'Microsoft', duration: '2008 – 2011' },
      ],
      recentPosts: [
        {
          date: '2026-03-18T00:00:00Z',
          text: 'AI isn\'t just a feature — it\'s the operating system of the modern enterprise. Proud of the teams across Microsoft who are making this a reality every day.',
          likes: 42800,
          comments: 2140,
        },
        {
          date: '2026-02-25T00:00:00Z',
          text: 'Our Copilot momentum continues to accelerate. When intelligence is embedded in every workflow, the productivity gains are not incremental — they\'re transformational.',
          likes: 38500,
          comments: 1820,
        },
        {
          date: '2026-01-30T00:00:00Z',
          text: 'Spent the morning with leaders reimagining how AI changes the commercial motion. The future of enterprise selling is AI-native — and we\'re building it.',
          likes: 31200,
          comments: 1450,
        },
      ],
      skills: ['Cloud Computing', 'Enterprise Software', 'AI Strategy', 'Corporate Leadership', 'Digital Transformation'],
      mutualConnections: 12,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'How is Microsoft measuring the productivity impact of Copilot across commercial sales teams — and what gaps remain?',
        'We\'ve seen a 23% improvement in forecast accuracy for enterprise accounts using Aviso — how does that compare with your internal benchmarks?',
        'With Dynamics 365 as the commercial system of record, what would a native AI forecasting layer unlock for your field teams?',
      ],
      followUpActions: [
        { action: 'Share Dynamics 365 integration architecture brief before April board cycle', urgency: 'high' },
        { action: 'Schedule joint press release discussion for official partnership announcement', urgency: 'medium' },
        { action: 'Invite Satya to Aviso\'s AI Innovation Summit as keynote or fireside participant', urgency: 'low' },
      ],
      funFacts: [
        'Satya holds a BS in Electrical Engineering from Manipal Institute, an MS in Computer Science from UW-Milwaukee, and an MBA from the University of Chicago Booth School.',
        'He is an avid cricket fan and has cited the sport\'s lessons in team dynamics as influential in his leadership philosophy.',
        'His book "Hit Refresh" became a bestseller and is widely used in leadership development programs.',
      ],
      talkingPoints: [
        'Aviso\'s AI forecasting is purpose-built for enterprise revenue teams — not a generic LLM wrapper on CRM data',
        'Integration with Dynamics 365 creates a closed-loop intelligence layer from pipeline signal to forecast to coaching',
        'Reference customers in tech and SaaS verticals have reduced forecast error by 30%+ in 90 days',
        'Aviso\'s AI model learns from both structured CRM data and unstructured conversation signals — a differentiator vs. rule-based tools',
      ],
    },
  },

  'ms-002': {
    contactId: 'ms-002',
    disc: {
      primary: 'S',
      scores: { D: 35, I: 40, S: 82, C: 68 },
      description:
        'Amy is a high-Steadiness, high-Conscientiousness executive who prizes data integrity, financial discipline, and methodical decision-making. She builds trust through consistency and thorough analysis rather than charisma or speed.',
      communicationStyle:
        'Present precise financial models, validated ROI frameworks, and risk-adjusted projections. Avoid hyperbole — she responds to verifiable numbers and well-documented assumptions. Allow adequate time for review before expecting decisions.',
      traits: [
        'Analytically rigorous and detail-oriented',
        'Steady and process-driven',
        'Risk-conscious with strong governance instincts',
        'Collaborative but deliberate in pace',
      ],
      engagementTips: [
        'Provide full TCO models with clearly cited assumptions',
        'Offer phased investment options with associated risk profiles',
        'Reference financial benchmarks from comparable enterprise deployments',
        'Be patient — she builds conviction through repeated verification, not a single pitch',
      ],
    },
    interactions: [
      {
        id: 'ms-002-i1',
        type: 'email',
        date: '2026-01-20T10:00:00Z',
        subject: 'Aviso ROI Framework — CFO Review Package',
        summary:
          'Sent comprehensive financial model detailing Aviso\'s cost-per-seat, expected productivity gains, and payback period. Amy acknowledged receipt and forwarded to her FP&A team for validation.',
        sentiment: 'neutral',
        sentimentScore: 60,
        snippet: '"Forwarding to FP&A for a detailed review. Will follow up in two weeks."',
      },
      {
        id: 'ms-002-i2',
        type: 'call',
        date: '2026-02-05T15:00:00Z',
        subject: 'FP&A Clarification Call — Aviso Cost Model',
        summary:
          'Call with Amy\'s FP&A delegate to clarify license structure, multi-year discount tiers, and integration implementation costs. Questions were detailed and technically specific.',
        sentiment: 'neutral',
        sentimentScore: 58,
        participants: ['Amy Hood (FP&A delegate)', 'Aviso CFO', 'Aviso Finance Director'],
        snippet: 'Questions focused on true-up provisions, audit trail for seat utilization, and SLA penalty structure.',
      },
      {
        id: 'ms-002-i3',
        type: 'meeting',
        date: '2026-02-25T11:00:00Z',
        subject: 'Budget Approval Pre-Read — Q2 Software Investments',
        summary:
          'Participated in a broader Q2 software review where Aviso was included in the procurement slate. Amy asked about multi-year pricing flexibility and referenced comparable vendor pricing.',
        sentiment: 'neutral',
        sentimentScore: 62,
        participants: ['Amy Hood', 'Michael Garza', 'Aviso VP Finance'],
        snippet: '"We need apples-to-apples comparison with what we\'re already paying Salesforce for equivalent features."',
      },
      {
        id: 'ms-002-i4',
        type: 'email',
        date: '2026-03-12T09:00:00Z',
        subject: 'Revised Commercial Proposal — 3-Year Commitment Option',
        summary:
          'Responded to Amy\'s request with a restructured 3-year deal proposal showing 18% discount versus annual pricing and fixed true-up terms. Awaiting response.',
        sentiment: 'neutral',
        sentimentScore: 65,
        snippet: 'Revised proposal includes fixed-fee integration support and quarterly business review SLAs.',
      },
      {
        id: 'ms-002-i5',
        type: 'call',
        date: '2026-04-01T14:00:00Z',
        subject: 'Commercial Terms Review — Final Questions',
        summary:
          'Amy\'s office requested a call to discuss final commercial terms. Tone was procedural and constructive. She asked about indemnification scope and data residency guarantees.',
        sentiment: 'neutral',
        sentimentScore: 67,
        participants: ['Amy Hood', 'Aviso CFO', 'Aviso Legal'],
        snippet: '"We need data residency explicitly scoped to US and EU only. Is that a standard clause you can accommodate?"',
      },
    ],
    linkedin: {
      headline: 'EVP & CFO at Microsoft | Driving financial discipline and long-term value creation',
      connections: 4200,
      experience: [
        { title: 'EVP & CFO', company: 'Microsoft', duration: '2013 – Present' },
        { title: 'CFO, Online Services Division', company: 'Microsoft', duration: '2010 – 2013' },
        { title: 'Principal Financial Analyst', company: 'Microsoft', duration: '2002 – 2010' },
      ],
      recentPosts: [
        {
          date: '2026-03-10T00:00:00Z',
          text: 'Strong Q3 results driven by disciplined capital allocation and continued cloud growth. Our commercial cloud annualized revenue run rate now exceeds $175B.',
          likes: 18400,
          comments: 890,
        },
        {
          date: '2026-02-14T00:00:00Z',
          text: 'In a world of rapid AI investment cycles, financial rigor matters more than ever. ROI validation must keep pace with innovation speed.',
          likes: 12300,
          comments: 620,
        },
      ],
      skills: ['Financial Planning & Analysis', 'Capital Allocation', 'Enterprise SaaS Pricing', 'M&A', 'Corporate Finance'],
      mutualConnections: 5,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'How is Microsoft benchmarking the financial return on AI productivity tools across the commercial org?',
        'We\'ve structured our enterprise pricing to support a full ROI payback in under 12 months — would a validated model from a comparable deployment be helpful?',
        'Are there specific data residency or compliance requirements that need to be built into the commercial framework from the start?',
      ],
      followUpActions: [
        { action: 'Provide data residency commitment in writing (US and EU) ahead of contract redline', urgency: 'high' },
        { action: 'Share validated ROI case study from a comparable enterprise technology deployment', urgency: 'medium' },
        { action: 'Schedule dedicated session with FP&A team to walk through true-up model in detail', urgency: 'medium' },
      ],
      funFacts: [
        'Amy has been CFO of Microsoft since 2013, making her one of the longest-tenured CFOs among Fortune 10 companies.',
        'She holds a BA in Economics from Duke University and an MBA from Harvard Business School.',
        'She is known internally for her mastery of financial narrative — translating complex models into clear board-level stories.',
      ],
      talkingPoints: [
        'Aviso\'s pricing model is consumption-transparent — no hidden true-up exposure tied to ambiguous usage definitions',
        'Multi-year commitment delivers 18% savings versus annual pricing with fixed per-seat rates and no overage risk',
        'Data residency is configurable to US and EU regions; full SOC 2 Type II and ISO 27001 certifications available',
        'Comparable enterprise customers achieve full ROI payback in 8–14 months driven by pipeline accuracy and rep productivity gains',
      ],
    },
  },

  'ms-003': {
    contactId: 'ms-003',
    disc: {
      primary: 'S',
      scores: { D: 42, I: 35, S: 78, C: 72 },
      description:
        'Brad is a high-Steadiness, analytical leader who approaches decisions through a lens of legal compliance, corporate governance, and institutional trust. He values process integrity and long-term relationships over transactional speed.',
      communicationStyle:
        'Be measured, precise, and principled. Bring well-structured arguments that acknowledge complexity and demonstrate awareness of regulatory and ethical dimensions. Avoid overselling — credibility matters more than enthusiasm.',
      traits: [
        'Principled and governance-focused',
        'Methodical and risk-aware',
        'Long-term relationship builder',
        'Diplomatically assertive when needed',
      ],
      engagementTips: [
        'Lead with trust, compliance, and data stewardship — not features',
        'Reference Aviso\'s security certifications, data governance policies, and audit capabilities early',
        'Acknowledge the complexity of enterprise AI governance proactively',
        'Respect his time — be organized, agenda-driven, and follow through on every commitment',
      ],
    },
    interactions: [
      {
        id: 'ms-003-i1',
        type: 'meeting',
        date: '2026-01-22T14:00:00Z',
        subject: 'AI Ethics & Data Governance Review — Vendor Assessment',
        summary:
          'Brad participated in a cross-functional vendor review for AI tools. He focused questioning on Aviso\'s data handling policies, model explainability, and compliance with EU AI Act and US executive orders on AI.',
        sentiment: 'neutral',
        sentimentScore: 60,
        participants: ['Brad Smith', 'Legal & Compliance Team', 'Aviso General Counsel', 'Aviso CTO'],
        snippet: '"We need clarity on how model recommendations are explained and audited — black-box AI is a non-starter for enterprise deployment."',
      },
      {
        id: 'ms-003-i2',
        type: 'email',
        date: '2026-02-08T10:30:00Z',
        subject: 'Data Processing Agreement — Draft Review Request',
        summary:
          'Brad\'s legal team submitted a comprehensive DPA redline with 14 items flagged. Major items include sub-processor disclosure requirements, right to audit provisions, and AI-generated output disclaimers.',
        sentiment: 'neutral',
        sentimentScore: 55,
        snippet: 'Legal team flagged 14 items; key concerns around sub-processor transparency and audit rights.',
      },
      {
        id: 'ms-003-i3',
        type: 'call',
        date: '2026-02-28T11:00:00Z',
        subject: 'DPA Redline Resolution — Legal Alignment Call',
        summary:
          'Productive call resolving 10 of 14 DPA items. Four items remain open: sub-processor list cadence, AI output disclaimer language, cross-border transfer mechanism, and SLA penalty structure.',
        sentiment: 'neutral',
        sentimentScore: 65,
        participants: ['Brad Smith (Legal delegate)', 'Aviso General Counsel', 'Aviso Privacy Officer'],
        snippet: '"Good progress. Let\'s target a clean DPA by end of March so it doesn\'t hold up the commercial process."',
      },
      {
        id: 'ms-003-i4',
        type: 'email',
        date: '2026-03-18T09:00:00Z',
        subject: 'Revised DPA — Remaining Open Items Addressed',
        summary:
          'Sent revised DPA addressing the four remaining open items. Sub-processor list updated quarterly, AI output disclaimer language agreed, SCCs used for cross-border transfers.',
        sentiment: 'neutral',
        sentimentScore: 70,
        snippet: 'Revised DPA includes quarterly sub-processor updates and agreed AI disclaimer language aligned with EU AI Act.',
      },
      {
        id: 'ms-003-i5',
        type: 'email',
        date: '2026-04-03T14:00:00Z',
        subject: 'DPA Final Execution — Legal Sign-off Confirmation',
        summary:
          'Brad\'s legal team confirmed DPA is ready for execution pending final CFO review of indemnification caps. Positive signal that legal is no longer a blocker.',
        sentiment: 'positive',
        sentimentScore: 72,
        snippet: '"Legal is aligned. Final step is CFO sign-off on the indemnification cap language."',
      },
    ],
    linkedin: {
      headline: 'President & Vice Chair at Microsoft | Technology policy, digital safety, and responsible AI',
      connections: 4800,
      experience: [
        { title: 'President & Vice Chair', company: 'Microsoft', duration: '2021 – Present' },
        { title: 'President & CLO', company: 'Microsoft', duration: '2015 – 2021' },
        { title: 'General Counsel & EVP', company: 'Microsoft', duration: '2002 – 2015' },
      ],
      recentPosts: [
        {
          date: '2026-03-20T00:00:00Z',
          text: 'Responsible AI requires more than principles — it requires enforceable standards, explainable systems, and genuine accountability. That\'s the bar we\'re holding ourselves to.',
          likes: 21500,
          comments: 1080,
        },
        {
          date: '2026-02-18T00:00:00Z',
          text: 'The EU AI Act and US AI executive orders are moving in the same direction: enterprises must be able to explain, audit, and account for AI-generated decisions. We\'re prepared.',
          likes: 16800,
          comments: 940,
        },
      ],
      skills: ['Technology Law', 'AI Policy', 'Data Privacy (GDPR/CCPA)', 'Corporate Governance', 'International Law'],
      mutualConnections: 4,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'How is Microsoft approaching AI explainability requirements under the EU AI Act for commercial decision-support tools?',
        'Aviso\'s recommendation engine generates a confidence score and attribution chain for every forecast — how important is that level of transparency to your governance framework?',
        'Are there specific sub-processor disclosure cadences or audit rights that need to be standard across all AI vendor agreements going forward?',
      ],
      followUpActions: [
        { action: 'Confirm indemnification cap alignment with CFO office to unblock DPA execution', urgency: 'high' },
        { action: 'Share Aviso\'s AI Transparency Report and explainability documentation for Brad\'s review', urgency: 'medium' },
        { action: 'Invite Brad\'s policy team to participate in Aviso\'s Responsible AI Advisory Council', urgency: 'low' },
      ],
      funFacts: [
        'Brad has written two books on technology and society, including "Tools and Weapons," which examines the ethical responsibilities of technology companies.',
        'He holds a JD from Columbia Law School and is widely regarded as one of the most influential technology lawyers globally.',
        'Brad is a frequent speaker at international AI policy forums including the World Economic Forum and the UN AI for Good summit.',
      ],
      talkingPoints: [
        'Aviso\'s AI models are fully explainable — every recommendation includes a confidence score, signal attribution, and override audit trail',
        'Full EU AI Act compliance readiness documentation available, including human-in-the-loop override controls',
        'Data processing is conducted exclusively within customer-specified regions; no cross-border transfer without explicit SCCs',
        'Aviso publishes an annual AI Transparency Report covering model governance, bias testing, and accuracy audits',
      ],
    },
  },

  'ms-004': {
    contactId: 'ms-004',
    disc: {
      primary: 'C',
      scores: { D: 58, I: 42, S: 38, C: 85 },
      description:
        'Scott is a high-Conscientiousness engineering executive who evaluates technology deeply before committing. He values technical precision, architectural coherence, and proven outcomes over sales narratives. His improving sentiment reflects growing conviction as he sees technical validation.',
      communicationStyle:
        'Engage at the architecture and system level. Bring technical depth — he will probe assumptions and request documentation. Lead with engineering quality, API design, and integration patterns before business value.',
      traits: [
        'Technically exacting and architecture-minded',
        'Data-driven and evidence-based',
        'Skeptical but fair in technology evaluation',
        'Collaborative once trust is established through technical credibility',
      ],
      engagementTips: [
        'Open with system architecture diagrams and integration schematics, not marketing slides',
        'Prepare for deep technical questions on model training, data pipelines, and API design',
        'Reference Azure-native integration points (Azure OpenAI, Dynamics 365, Teams) to show alignment',
        'Follow up all meetings with detailed technical documentation — he reads everything',
      ],
    },
    interactions: [
      {
        id: 'ms-004-i1',
        type: 'meeting',
        date: '2026-01-08T10:00:00Z',
        subject: 'Technical Architecture Review — Aviso AI Platform',
        summary:
          'First deep technical review of Aviso\'s platform with Scott\'s engineering team. Scott asked detailed questions about model training data sources, Azure integration depth, and multi-tenant security architecture.',
        sentiment: 'neutral',
        sentimentScore: 58,
        participants: ['Scott Guthrie', 'Azure Engineering Leads', 'Aviso CTO', 'Aviso Head of Engineering'],
        snippet: '"The architecture is interesting but I want to see the API documentation and the Azure integration blueprint before we go further."',
      },
      {
        id: 'ms-004-i2',
        type: 'email',
        date: '2026-01-20T09:00:00Z',
        subject: 'Technical Documentation Package — API Reference & Azure Integration Blueprint',
        summary:
          'Sent comprehensive technical package including API reference, Azure OpenAI integration guide, Dynamics 365 connector spec, and security architecture overview. Scott acknowledged and assigned to his team for review.',
        sentiment: 'neutral',
        sentimentScore: 62,
        snippet: '"Good level of detail. I\'ll have the team do a proper technical assessment — expect feedback in 10 days."',
      },
      {
        id: 'ms-004-i3',
        type: 'call',
        date: '2026-02-03T14:00:00Z',
        subject: 'Technical Assessment Debrief — Azure Integration Findings',
        summary:
          'Scott\'s team completed their technical review. Positive findings on API design and data pipeline architecture. Concerns raised about latency at scale and Teams integration depth. Scott personally joined the call — a positive signal.',
        sentiment: 'positive',
        sentimentScore: 72,
        participants: ['Scott Guthrie', 'Azure Engineering', 'Aviso CTO'],
        snippet: '"Your API design is clean and the Azure OpenAI integration is well-thought-out. I want to see latency benchmarks at 10K concurrent users."',
      },
      {
        id: 'ms-004-i4',
        type: 'email',
        date: '2026-02-18T11:00:00Z',
        subject: 'Performance Benchmarks — Latency & Scale Testing Results',
        summary:
          'Shared comprehensive performance benchmark report showing p99 latency of 280ms at 10K concurrent users on Azure. Scott replied positively and requested a proof-of-concept on Azure Government Cloud.',
        sentiment: 'positive',
        sentimentScore: 80,
        snippet: '"Latency numbers are acceptable. Let\'s scope a POC on Azure Government Cloud to validate in our environment."',
      },
      {
        id: 'ms-004-i5',
        type: 'meeting',
        date: '2026-03-10T09:00:00Z',
        subject: 'Azure Government Cloud POC Kick-off',
        summary:
          'Kick-off meeting for Azure Government Cloud proof-of-concept. Scott chaired the meeting and laid out specific success criteria: sub-300ms latency, zero cross-tenant data bleed, and native Teams alert integration.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Scott Guthrie', 'Azure Engineering Team', 'Aviso CTO', 'Aviso Engineering Leads'],
        snippet: '"I want this POC to be definitive. If it passes our criteria, I\'ll personally sponsor the broader rollout."',
      },
      {
        id: 'ms-004-i6',
        type: 'call',
        date: '2026-03-28T15:00:00Z',
        subject: 'POC Progress Review — Week 3 Check-in',
        summary:
          'Mid-POC check-in showing strong performance against all three success criteria. Scott expressed increased enthusiasm and began discussing potential co-development of an Azure Marketplace listing.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Scott Guthrie', 'Aviso CTO'],
        snippet: '"This is tracking better than expected. Let\'s start discussing an Azure Marketplace listing in parallel."',
      },
      {
        id: 'ms-004-i7',
        type: 'email',
        date: '2026-04-07T10:00:00Z',
        subject: 'Azure Marketplace Listing — Co-Development Proposal',
        summary:
          'Sent preliminary Azure Marketplace co-development proposal outlining joint go-to-market, co-sell eligibility, and technical certification requirements. Awaiting Scott\'s review.',
        sentiment: 'positive',
        sentimentScore: 85,
        snippet: 'Proposal covers Marketplace listing requirements, co-sell motion, and joint reference architecture documentation.',
      },
    ],
    linkedin: {
      headline: 'EVP, Cloud & AI at Microsoft | Building the intelligent cloud platform that powers the AI era',
      connections: 4600,
      experience: [
        { title: 'EVP, Cloud & AI', company: 'Microsoft', duration: '2016 – Present' },
        { title: 'EVP, Cloud & Enterprise', company: 'Microsoft', duration: '2013 – 2016' },
        { title: 'VP, Azure Platform', company: 'Microsoft', duration: '2010 – 2013' },
      ],
      recentPosts: [
        {
          date: '2026-04-01T00:00:00Z',
          text: 'The Azure Marketplace ecosystem now hosts over 10,000 AI-powered solutions. The quality bar is rising — and that\'s a good thing. Performance, security, and deep Azure integration are the new minimum.',
          likes: 22100,
          comments: 1050,
        },
        {
          date: '2026-03-05T00:00:00Z',
          text: 'Latency at scale is the hidden tax on enterprise AI adoption. Every millisecond compounds across millions of inference calls. Engineering for performance from day one is non-negotiable.',
          likes: 18600,
          comments: 890,
        },
        {
          date: '2026-02-10T00:00:00Z',
          text: 'Azure Government Cloud is now the foundation for AI in regulated industries. The architecture decisions we make here shape trust in AI for a generation.',
          likes: 14200,
          comments: 720,
        },
      ],
      skills: ['Cloud Architecture', 'Distributed Systems', 'Azure Platform', 'AI/ML Infrastructure', 'Enterprise Security'],
      mutualConnections: 9,
    },
    riskSignals: [
      {
        severity: 'low',
        signal: 'Azure Marketplace listing requirements may require 4–6 weeks of additional technical certification work, potentially delaying commercial close.',
        date: '2026-04-07T00:00:00Z',
        source: 'email',
      },
    ],
    recommendations: {
      conversationStarters: [
        'The POC is exceeding your success criteria on all three dimensions — what does the path from POC to production rollout look like from your team\'s perspective?',
        'We\'re seeing strong interest from other Azure ISV partners in the co-sell motion — is there a fast track for Marketplace listing given the POC results?',
        'How does the Azure Government Cloud deployment model impact your enterprise co-sell strategy for regulated-industry customers?',
      ],
      followUpActions: [
        { action: 'Submit Azure Marketplace technical certification package to accelerate listing timeline', urgency: 'high' },
        { action: 'Prepare joint reference architecture document for co-sell materials', urgency: 'high' },
        { action: 'Request POC formal sign-off memo from Scott as sponsor for commercial team visibility', urgency: 'medium' },
        { action: 'Schedule Azure co-sell team introduction meeting for ISV partnership formalization', urgency: 'medium' },
      ],
      funFacts: [
        'Scott joined Microsoft in 1992 and has been one of the key architects of the Azure platform from its early days.',
        'He holds a BS in Computer Science from the University of British Columbia and is a Fellow of the Royal Academy of Engineering.',
        'Scott is known for his rigorous engineering culture — his team\'s code review standards are cited as a model within Microsoft.',
      ],
      talkingPoints: [
        'POC results show p99 latency of 248ms on Azure Government Cloud — 21% better than the 300ms target Scott set',
        'Zero cross-tenant data isolation issues detected across 6 weeks of adversarial testing',
        'Azure Marketplace co-sell status opens Aviso to Microsoft\'s 10,000+ field sellers as a recommended ISV solution',
        'Joint reference architecture on Azure positions both companies for regulated-industry deals in financial services and government',
      ],
    },
  },

  'ms-005': {
    contactId: 'ms-005',
    disc: {
      primary: 'I',
      scores: { D: 48, I: 76, S: 45, C: 52 },
      description:
        'Rajesh is a high-Influence product executive who moves quickly, champions emerging technology, and builds energy around ideas. However, his cooling sentiment suggests he may feel under-engaged or that Aviso\'s product story isn\'t resonating as strongly with his current priorities.',
      communicationStyle:
        'Lead with product vision and user experience impact rather than technical architecture. He responds to compelling narratives, customer stories, and demos. Re-engage with fresh perspective on how Aviso solves problems his product teams face today.',
      traits: [
        'Visionary product thinker with strong intuition',
        'High-energy and idea-generative',
        'Relationship-driven but easily distracted by newer priorities',
        'Persuadable with the right narrative at the right moment',
      ],
      engagementTips: [
        'Re-engage with a specific, surprising insight tied to his current product priorities',
        'Avoid re-pitching what he already knows — bring something genuinely new',
        'Personalize the conversation around Microsoft 365 Copilot and the experiences-and-devices roadmap',
        'Create a reason to meet: a relevant industry event, new customer story, or product milestone',
      ],
    },
    interactions: [
      {
        id: 'ms-005-i1',
        type: 'meeting',
        date: '2026-01-12T11:00:00Z',
        subject: 'Product Integration Workshop — AI in M365 Experiences',
        summary:
          'Workshop session exploring how Aviso\'s AI signals could surface within Microsoft 365 productivity experiences. Rajesh was engaged and generative, proposing several integration scenarios. Strong start to the relationship.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['Rajesh Jha', 'M365 Product Team', 'Aviso CPO', 'Aviso Head of Product'],
        snippet: '"Imagine if Aviso\'s deal intelligence surfaced directly in Teams during a customer call — that\'s the kind of ambient intelligence we\'re building toward."',
      },
      {
        id: 'ms-005-i2',
        type: 'email',
        date: '2026-01-30T10:00:00Z',
        subject: 'Teams Integration Concept — Follow-up Proposal',
        summary:
          'Sent a concept brief for a Teams-native Aviso intelligence overlay. Rajesh replied enthusiastically but noted his team was deep in M365 Copilot launch prep and asked to revisit in March.',
        sentiment: 'positive',
        sentimentScore: 71,
        snippet: '"Love the concept. We\'re heads-down on Copilot right now. Ping me in early March."',
      },
      {
        id: 'ms-005-i3',
        type: 'email',
        date: '2026-03-04T09:00:00Z',
        subject: 'Reconnect — Teams Intelligence Integration',
        summary:
          'Followed up per Rajesh\'s request. No reply received within two weeks. Sent a gentle nudge on March 18th. Brief acknowledgment received but no meeting booked.',
        sentiment: 'neutral',
        sentimentScore: 50,
        snippet: '"Thanks — things are still hectic on our end. I\'ll have my EA find some time."',
      },
      {
        id: 'ms-005-i4',
        type: 'call',
        date: '2026-03-25T14:00:00Z',
        subject: 'Brief Check-in — Product Roadmap Alignment',
        summary:
          'Short 20-minute call. Rajesh was distracted and mentioned shifting priorities around device AI integration. The Teams intelligence concept didn\'t come up. Relationship showing signs of cooling.',
        sentiment: 'neutral',
        sentimentScore: 45,
        participants: ['Rajesh Jha', 'Aviso CPO'],
        snippet: '"We\'ve pivoted somewhat — the device-native AI experience is taking more bandwidth than expected."',
      },
      {
        id: 'ms-005-i5',
        type: 'email',
        date: '2026-04-05T10:00:00Z',
        subject: 'New Angle — AI Coaching Signals in Copilot for Sales',
        summary:
          'Attempted re-engagement with a reframed product narrative around Copilot for Sales integration. Specifically focused on rep coaching signals that could enrich M365 Copilot\'s sales experience layer. No reply yet.',
        sentiment: 'neutral',
        sentimentScore: 48,
        snippet: 'Proposal reframes Aviso as an intelligence provider to Copilot for Sales rather than a standalone tool.',
      },
    ],
    linkedin: {
      headline: 'EVP, Experiences & Devices at Microsoft | Reimagining productivity for the AI era',
      connections: 3900,
      experience: [
        { title: 'EVP, Experiences & Devices', company: 'Microsoft', duration: '2019 – Present' },
        { title: 'CVP, Microsoft 365', company: 'Microsoft', duration: '2015 – 2019' },
        { title: 'VP, Office Product Group', company: 'Microsoft', duration: '2010 – 2015' },
      ],
      recentPosts: [
        {
          date: '2026-04-02T00:00:00Z',
          text: 'The future of productivity is not about doing more — it\'s about the AI knowing what matters and helping you focus. That\'s what we\'re building into every M365 experience.',
          likes: 19800,
          comments: 950,
        },
        {
          date: '2026-02-20T00:00:00Z',
          text: 'Device-native AI is the next frontier. When intelligence lives at the edge — on your laptop, your phone, your earbuds — the experience becomes truly personal.',
          likes: 15600,
          comments: 780,
        },
      ],
      skills: ['Product Strategy', 'Microsoft 365', 'AI Product Design', 'User Experience', 'Platform Ecosystems'],
      mutualConnections: 7,
    },
    riskSignals: [
      {
        severity: 'medium',
        signal: 'Rajesh has not responded to two consecutive outreach attempts. His stated priorities have shifted to device-native AI, reducing overlap with Aviso\'s current product narrative.',
        date: '2026-04-05T00:00:00Z',
        source: 'email',
      },
      {
        severity: 'low',
        signal: 'Internal resource allocation toward Copilot for Sales (owned by a different team) may reduce Rajesh\'s influence over Aviso\'s integration use case.',
        date: '2026-03-25T00:00:00Z',
        source: 'call',
      },
    ],
    recommendations: {
      conversationStarters: [
        'Microsoft\'s Copilot for Sales is gaining traction — have you mapped out how third-party AI signal providers like Aviso could enrich the intelligence layer without duplicating the core Copilot experience?',
        'We noticed your recent post on device-native AI experiences — are there revenue-relevant signals (deal risk, buyer sentiment) you\'d want surfaced at the device level for field reps?',
        'What would it take for an AI signal provider to become a certified intelligence partner in the M365 Copilot for Sales ecosystem?',
      ],
      followUpActions: [
        { action: 'Reframe Aviso\'s product narrative around Copilot for Sales enrichment — schedule a 30-min product briefing with a fresh angle', urgency: 'high' },
        { action: 'Identify alternative product champion within M365 product team if Rajesh\'s engagement doesn\'t recover in 2 weeks', urgency: 'high' },
        { action: 'Send personalized LinkedIn message referencing his device-native AI post to re-open dialogue', urgency: 'medium' },
      ],
      funFacts: [
        'Rajesh holds a BTech in Computer Science from IIT Bombay and joined Microsoft via the acquisition of his startup in the early 2000s.',
        'He is credited as one of the original architects of the Microsoft 365 subscription transition from boxed Office software.',
        'Rajesh is an avid hiker and has documented several Cascade Range trails on his personal blog.',
      ],
      talkingPoints: [
        'Aviso can act as an intelligence API to Copilot for Sales — enriching deal summaries, rep coaching nudges, and opportunity health scores without replacing native Microsoft features',
        'The device-native AI vision could include rep performance signals surfaced proactively — Aviso\'s model already runs inference on conversation, email, and CRM data simultaneously',
        'Copilot for Sales + Aviso = complete revenue intelligence: Microsoft handles workflow, Aviso handles predictive accuracy and coaching depth',
        'Aviso\'s Teams integration is already built and certified — reducing time-to-value for any M365 co-integration project',
      ],
    },
  },

  'ms-006': {
    contactId: 'ms-006',
    disc: {
      primary: 'I',
      scores: { D: 62, I: 83, S: 42, C: 38 },
      description:
        'Judson is a high-Influence commercial leader who thrives on building momentum, inspiring teams, and closing large-scale partnerships. He is optimistic, relationship-first, and moves fast when he sees value. His champion status reflects genuine belief in Aviso\'s commercial impact.',
      communicationStyle:
        'Match his energy — be enthusiastic, storytelling-focused, and outcomes-oriented. He responds best to customer success stories, pipeline metrics, and joint go-to-market narratives. Avoid lengthy technical detail; lead with the commercial story.',
      traits: [
        'Charismatic and momentum-building',
        'Commercial instinct and deal-oriented',
        'Relationship-driven with high trust in partners who deliver',
        'Fast-moving and decisive once aligned',
      ],
      engagementTips: [
        'Open with a strong customer success story directly relevant to Microsoft\'s commercial segment',
        'Anchor conversations in pipeline revenue impact and win rate improvement data',
        'Propose joint go-to-market plays proactively — he loves co-selling narratives',
        'Keep the deal moving — he gets frustrated with slow-moving processes and appreciates urgency',
      ],
    },
    interactions: [
      {
        id: 'ms-006-i1',
        type: 'meeting',
        date: '2026-01-09T09:30:00Z',
        subject: 'Commercial Partnership Kickoff — Aviso x Microsoft Field Sales',
        summary:
          'Kickoff meeting to align on joint commercial motion for Microsoft\'s enterprise field sales. Judson was immediately engaged and proposed a fast-track pilot targeting the top 50 commercial accounts. High energy and very positive tone.',
        sentiment: 'positive',
        sentimentScore: 90,
        participants: ['Judson Althoff', 'Microsoft Commercial Sales Leaders', 'Aviso CEO', 'Aviso VP Sales'],
        snippet: '"I want to move fast on this. Let\'s pick our top 50 commercial accounts and run a 60-day sprint — I\'ll personally track the results."',
      },
      {
        id: 'ms-006-i2',
        type: 'call',
        date: '2026-01-24T15:00:00Z',
        subject: 'Pilot Account Selection — Top 50 List Finalization',
        summary:
          'Working call to finalize the 50 pilot accounts. Judson\'s team proposed an aggressive onboarding timeline. Agreed on 8-week pilot with bi-weekly check-ins. Judson emphasized win rate improvement as the primary success metric.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['Judson Althoff', 'Commercial Sales Ops', 'Aviso VP Sales'],
        snippet: '"Win rate is the number I care about. If Aviso can move that needle by 10 points in these accounts, the deal writes itself."',
      },
      {
        id: 'ms-006-i3',
        type: 'meeting',
        date: '2026-02-12T10:00:00Z',
        subject: 'Pilot Week 4 Review — Early Win Rate Data',
        summary:
          'Mid-pilot review showing early positive signals. Pilot accounts showing 8% win rate improvement and 15% faster deal progression. Judson was visibly excited and asked about expanding scope to 200 accounts.',
        sentiment: 'positive',
        sentimentScore: 92,
        participants: ['Judson Althoff', 'Commercial Sales Leaders', 'Aviso CEO', 'Aviso VP Sales'],
        snippet: '"8 points in four weeks — that\'s ahead of where I thought we\'d be. What would it take to get this to 200 accounts by Q2?"',
      },
      {
        id: 'ms-006-i4',
        type: 'email',
        date: '2026-02-26T11:00:00Z',
        subject: 'Expansion Proposal — 200-Account Rollout Plan',
        summary:
          'Sent formal expansion proposal for 200-account phase 2 rollout with onboarding timeline, per-seat pricing, and expected outcomes. Judson replied within 2 hours and looped in procurement.',
        sentiment: 'positive',
        sentimentScore: 88,
        snippet: '"Looping in Michael Garza from procurement. Let\'s close this before end of March."',
      },
      {
        id: 'ms-006-i5',
        type: 'call',
        date: '2026-03-08T14:00:00Z',
        subject: 'Pilot Final Results — 8-Week Summary',
        summary:
          'Final pilot results call. Average win rate improvement: 11.2% across 50 accounts. Deal velocity up 18%. Judson declared the pilot a clear success and committed verbally to the 200-account expansion.',
        sentiment: 'positive',
        sentimentScore: 94,
        participants: ['Judson Althoff', 'Commercial Sales Leaders', 'Aviso CEO'],
        snippet: '"11 points — that\'s a number I\'m taking to the board. Consider me a committed champion. Now let\'s get procurement unblocked."',
      },
      {
        id: 'ms-006-i6',
        type: 'meeting',
        date: '2026-03-22T11:00:00Z',
        subject: 'Stakeholder Alignment — Unblocking Procurement',
        summary:
          'Judson convened a meeting with Michael Garza and Amy Hood\'s delegate to unblock the procurement process. He set a clear expectation for commercial close by April 15th and offered to personally escalate if needed.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Judson Althoff', 'Michael Garza', 'Amy Hood FP&A Delegate', 'Aviso VP Sales', 'Aviso CFO'],
        snippet: '"Michael, I need you to get comfortable with the commercial terms. The pilot numbers are definitive — this is a go."',
      },
    ],
    linkedin: {
      headline: 'EVP & Chief Commercial Officer at Microsoft | Driving Microsoft\'s commercial growth at global scale',
      connections: 4900,
      experience: [
        { title: 'EVP & Chief Commercial Officer', company: 'Microsoft', duration: '2017 – Present' },
        { title: 'President, Worldwide Commercial Business', company: 'Microsoft', duration: '2013 – 2017' },
        { title: 'VP, Enterprise & Partner Group', company: 'Microsoft', duration: '2009 – 2013' },
      ],
      recentPosts: [
        {
          date: '2026-04-03T00:00:00Z',
          text: 'Our commercial teams are winning more with AI — not just talking about it. The reps who embrace AI-assisted selling are outperforming their peers by double digits. That\'s the data. That\'s the future.',
          likes: 25600,
          comments: 1320,
        },
        {
          date: '2026-03-08T00:00:00Z',
          text: 'Just wrapped an 8-week AI-assisted selling pilot with incredible results. Win rate up double digits. Deal velocity up 18%. This is what happens when the right tools get in front of the right teams.',
          likes: 31200,
          comments: 1580,
        },
        {
          date: '2026-02-12T00:00:00Z',
          text: 'Four weeks in and already seeing the numbers move. AI-powered forecasting and deal intelligence is not a "nice to have" for enterprise sales — it\'s a competitive necessity.',
          likes: 18900,
          comments: 920,
        },
      ],
      skills: ['Enterprise Sales', 'Go-to-Market Strategy', 'Commercial Partnerships', 'Revenue Operations', 'Sales Transformation'],
      mutualConnections: 14,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'The pilot delivered 11.2% win rate improvement — what\'s the fastest path to taking that outcome to the broader commercial org beyond the 200-account expansion?',
        'You mentioned taking the results to the board — would a joint press release about the commercial pilot results accelerate the expansion narrative internally?',
        'With procurement as the remaining gating item, how can Aviso best support you in getting Michael Garza to close the loop?',
      ],
      followUpActions: [
        { action: 'Prepare executive deal summary for Judson to share with board showing pilot ROI and expansion plan', urgency: 'high' },
        { action: 'Coordinate with Judson to set April 15th commercial close as a hard deadline with shared accountability', urgency: 'high' },
        { action: 'Draft joint press release with Microsoft commercial team on pilot success and partnership announcement', urgency: 'medium' },
        { action: 'Invite Judson as keynote speaker for Aviso\'s annual Revenue Intelligence Summit', urgency: 'low' },
      ],
      funFacts: [
        'Judson joined Microsoft in 1997 and has held commercial leadership roles across Europe, Middle East, and the Americas.',
        'He was recognized on the Salesforce Top 25 Most Influential Sales Executives list in both 2024 and 2025.',
        'Judson is a passionate advocate for sales rep development and personally mentors early-career sales professionals through a Microsoft internal program.',
      ],
      talkingPoints: [
        'Pilot delivered 11.2% win rate improvement and 18% deal velocity gain across 50 commercial accounts in 8 weeks',
        'Phase 2 expansion to 200 accounts has Judson\'s personal sponsorship — removing internal resistance through his credibility',
        'Joint co-sell with Aviso on Azure Marketplace creates an incremental revenue stream for Microsoft\'s ISV partner ecosystem',
        '200-account expansion pricing model delivers 31% higher deal value than initial pilot terms due to volume scale',
      ],
    },
  },

  'ms-007': {
    contactId: 'ms-007',
    disc: {
      primary: 'C',
      scores: { D: 52, I: 38, S: 44, C: 82 },
      description:
        'Kevin is a high-Conscientiousness technology visionary who evaluates AI systems through the dual lens of technical correctness and societal impact. He is deeply curious, thoughtful, and holds high standards for intellectual rigor. His positive sentiment reflects genuine technical respect for Aviso\'s approach.',
      communicationStyle:
        'Engage at the frontier of AI and systems thinking. He appreciates nuanced discussion about model design, responsible AI, and the long-term implications of AI in enterprise contexts. Avoid over-simplification — he will probe depth.',
      traits: [
        'Intellectually curious and technically deep',
        'Principled about responsible AI development',
        'Long-range strategic thinker',
        'Collaborative and open to external innovation',
      ],
      engagementTips: [
        'Lead with technical depth and intellectual honesty — he values rigor over polish',
        'Engage on AI safety, model interpretability, and the broader implications of AI in enterprise decision-making',
        'Reference relevant research or publications that demonstrate Aviso\'s technical foundations',
        'Give him room to think out loud — he generates the most value in exploratory, non-structured conversations',
      ],
    },
    interactions: [
      {
        id: 'ms-007-i1',
        type: 'meeting',
        date: '2026-01-16T10:00:00Z',
        subject: 'AI Research Roundtable — Enterprise Forecasting Models',
        summary:
          'Kevin participated in an informal AI research roundtable discussing enterprise forecasting model design. He was highly engaged on topics of model uncertainty quantification and multi-modal signal integration. Very positive first impression.',
        sentiment: 'positive',
        sentimentScore: 84,
        participants: ['Kevin Scott', 'Microsoft Research', 'Aviso CTO', 'Aviso Chief Scientist'],
        snippet: '"Your approach to uncertainty quantification in sales forecasting is more sophisticated than I expected — I\'d like to see the methodology paper."',
      },
      {
        id: 'ms-007-i2',
        type: 'email',
        date: '2026-02-02T09:00:00Z',
        subject: 'Aviso Forecasting Methodology — Technical Paper',
        summary:
          'Shared Aviso\'s internal technical paper on multi-signal forecasting model architecture, uncertainty bounds methodology, and model calibration approach. Kevin replied with detailed technical questions and positive framing.',
        sentiment: 'positive',
        sentimentScore: 82,
        snippet: '"This is well-grounded work. A few questions on your calibration methodology — I\'d enjoy a deeper conversation with your research team."',
      },
      {
        id: 'ms-007-i3',
        type: 'call',
        date: '2026-02-20T15:00:00Z',
        subject: 'Research Deep Dive — Forecasting Model Calibration',
        summary:
          'Technical deep dive with Kevin and Microsoft Research team on Aviso\'s model calibration approach. Kevin proposed exploring a joint research collaboration on AI-assisted decision-making in enterprise settings.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['Kevin Scott', 'Microsoft Research Scientists', 'Aviso Chief Scientist', 'Aviso CTO'],
        snippet: '"There\'s a research paper in here about enterprise AI decision support under uncertainty. Have you considered submitting to NeurIPS or ICML?"',
      },
      {
        id: 'ms-007-i4',
        type: 'email',
        date: '2026-03-14T10:00:00Z',
        subject: 'Joint Research Proposal — AI Decision Support Systems',
        summary:
          'Kevin\'s team sent a preliminary joint research proposal for a co-authored paper on AI-assisted enterprise decision-making. Strong positive signal of technical credibility and relationship depth.',
        sentiment: 'positive',
        sentimentScore: 88,
        snippet: 'Joint proposal covers shared datasets (anonymized), co-authorship model, and target conference submission (NeurIPS 2026).',
      },
      {
        id: 'ms-007-i5',
        type: 'meeting',
        date: '2026-04-02T11:00:00Z',
        subject: 'Joint Research Kickoff — AI Decision Support Paper',
        summary:
          'Kickoff for joint NeurIPS submission. Kevin chaired a highly productive session with Aviso and Microsoft Research scientists. Strong mutual respect evident. Research collaboration is now formally underway.',
        sentiment: 'positive',
        sentimentScore: 90,
        participants: ['Kevin Scott', 'Microsoft Research Team', 'Aviso Chief Scientist', 'Aviso CTO'],
        snippet: '"This is exactly the kind of industry-research collaboration that produces work worth publishing. I\'m excited about where this goes."',
      },
    ],
    linkedin: {
      headline: 'EVP & CTO at Microsoft | Exploring the frontier of AI, infrastructure, and human-machine collaboration',
      connections: 4400,
      experience: [
        { title: 'EVP & CTO', company: 'Microsoft', duration: '2017 – Present' },
        { title: 'VP, Infrastructure', company: 'LinkedIn', duration: '2011 – 2016' },
        { title: 'Engineering Director', company: 'Google', duration: '2006 – 2011' },
      ],
      recentPosts: [
        {
          date: '2026-03-28T00:00:00Z',
          text: 'The most underrated problem in enterprise AI is uncertainty quantification — knowing not just what the model predicts, but how confident it should be. That\'s where the research is getting interesting.',
          likes: 16800,
          comments: 840,
        },
        {
          date: '2026-02-22T00:00:00Z',
          text: 'Industry-academic collaboration on AI is at an inflection point. The best research is now happening at the boundary between deployment at scale and foundational inquiry. That\'s where we want to be.',
          likes: 14200,
          comments: 680,
        },
      ],
      skills: ['AI Research', 'Systems Architecture', 'Machine Learning', 'Cloud Infrastructure', 'Responsible AI'],
      mutualConnections: 8,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'The joint research kickoff was excellent — are there specific aspects of the NeurIPS submission you\'d like Aviso\'s team to lead versus co-develop?',
        'Your post on uncertainty quantification resonated strongly — are you seeing gaps in how enterprise AI vendors handle model confidence communication to end users?',
        'Beyond the research paper, are there ways to make the collaboration outcomes visible to Microsoft\'s broader AI strategy communications?',
      ],
      followUpActions: [
        { action: 'Establish bi-weekly research sync cadence for NeurIPS paper development', urgency: 'high' },
        { action: 'Share Aviso\'s anonymized dataset specification for joint research use per agreed privacy framework', urgency: 'high' },
        { action: 'Explore whether research collaboration can be cited in Azure Marketplace listing as technical validation', urgency: 'medium' },
      ],
      funFacts: [
        'Kevin authored "Reprogramming the American Dream," a book on AI, rural America, and the future of work — a topic he speaks about at major conferences.',
        'He holds degrees from Texas A&M and holds a PhD from MIT CSAIL, with a focus on distributed systems.',
        'Kevin plays bass guitar in an informal band with other Microsoft engineers and has performed at internal Microsoft hackathon events.',
      ],
      talkingPoints: [
        'Joint NeurIPS paper positions both Aviso and Microsoft Research as thought leaders in enterprise AI decision support',
        'Aviso\'s uncertainty quantification methodology has been validated against 5 years of actual enterprise forecast outcomes — rare real-world grounding for academic work',
        'Research collaboration creates a credibility halo for Aviso\'s commercial enterprise discussions at the technical level',
        'Microsoft Research co-authorship accelerates Aviso\'s talent brand for recruiting AI/ML scientists',
      ],
    },
  },

  'ms-008': {
    contactId: 'ms-008',
    disc: {
      primary: 'C',
      scores: { D: 48, I: 44, S: 50, C: 80 },
      description:
        'Sarah is a high-Conscientiousness AI platform leader with a strong technical foundation and a pragmatic orientation toward deployment at scale. Her improving sentiment reflects growing confidence in Aviso\'s technical depth and platform relevance to her AI platform work.',
      communicationStyle:
        'Be technically precise and platform-oriented. She is interested in API quality, data pipeline design, and scalable deployment patterns. Lead with platform integration value and infrastructure compatibility.',
      traits: [
        'Technically rigorous with strong platform instincts',
        'Pragmatic and deployment-focused',
        'Collaborative and open to external partnerships',
        'Growing enthusiasm as technical evidence accumulates',
      ],
      engagementTips: [
        'Focus on Azure AI Platform integration depth — she owns the platform her team uses daily',
        'Share technical benchmarks and deployment case studies from comparable enterprise AI deployments',
        'Engage on responsible AI practices — she has been a public advocate for AI safety in platform design',
        'Offer her team early access to Aviso\'s API beta programs to deepen technical engagement',
      ],
    },
    interactions: [
      {
        id: 'ms-008-i1',
        type: 'meeting',
        date: '2026-01-19T14:00:00Z',
        subject: 'AI Platform Integration Review — Aviso on Azure AI',
        summary:
          'Initial technical review of how Aviso\'s platform integrates with Azure AI services. Sarah asked detailed questions about Azure OpenAI usage, model serving architecture, and responsible AI controls.',
        sentiment: 'neutral',
        sentimentScore: 62,
        participants: ['Sarah Bird', 'Azure AI Platform Team', 'Aviso CTO', 'Aviso Platform Engineering Lead'],
        snippet: '"I want to understand your responsible AI controls before we go any further on the technical integration."',
      },
      {
        id: 'ms-008-i2',
        type: 'email',
        date: '2026-02-04T10:00:00Z',
        subject: 'Responsible AI Documentation — Platform Integration Package',
        summary:
          'Sent comprehensive responsible AI documentation including bias testing methodology, human-in-the-loop override design, and content filtering implementation. Sarah replied positively and requested a follow-up deep dive.',
        sentiment: 'positive',
        sentimentScore: 74,
        snippet: '"This is thorough — more comprehensive than most vendors we evaluate. Can we schedule a deep dive on your content filtering approach?"',
      },
      {
        id: 'ms-008-i3',
        type: 'call',
        date: '2026-02-22T15:00:00Z',
        subject: 'Responsible AI Deep Dive — Content Filtering & Bias Testing',
        summary:
          'Technical deep dive with Sarah and her platform team on Aviso\'s responsible AI practices. Very positive session — Sarah asked about contributing to Aviso\'s responsible AI advisory group.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['Sarah Bird', 'Azure AI Safety Team', 'Aviso CTO', 'Aviso AI Safety Lead'],
        snippet: '"Your bias testing methodology is ahead of most enterprise AI vendors. I\'d like to explore a formal collaboration on AI safety benchmarking."',
      },
      {
        id: 'ms-008-i4',
        type: 'meeting',
        date: '2026-03-16T10:00:00Z',
        subject: 'Azure AI Platform Co-Integration Workshop',
        summary:
          'Hands-on technical workshop integrating Aviso\'s APIs with Azure AI Studio. Productive session with positive technical outcomes. Sarah\'s team identified three high-value integration patterns for the Azure AI Platform.',
        sentiment: 'positive',
        sentimentScore: 86,
        participants: ['Sarah Bird', 'Azure AI Platform Engineers', 'Aviso Platform Engineering Team'],
        snippet: '"Three solid integration patterns emerged today. Let\'s document these and propose them for the Azure AI Platform integration catalog."',
      },
      {
        id: 'ms-008-i5',
        type: 'email',
        date: '2026-04-04T09:00:00Z',
        subject: 'Azure AI Integration Catalog Submission — 3 Aviso Patterns',
        summary:
          'Submitted the three integration patterns from the workshop to the Azure AI Platform integration catalog. Sarah confirmed receipt and indicated patterns are under review for inclusion in the official catalog.',
        sentiment: 'positive',
        sentimentScore: 84,
        snippet: '"Submitted to the catalog review board. If approved, these will be part of the official Azure AI Platform documentation."',
      },
    ],
    linkedin: {
      headline: 'VP, AI Platform at Microsoft | Responsible AI infrastructure at global scale',
      connections: 2800,
      experience: [
        { title: 'VP, AI Platform', company: 'Microsoft', duration: '2022 – Present' },
        { title: 'CVP, Responsible AI', company: 'Microsoft', duration: '2019 – 2022' },
        { title: 'GM, Azure Cognitive Services', company: 'Microsoft', duration: '2015 – 2019' },
      ],
      recentPosts: [
        {
          date: '2026-03-25T00:00:00Z',
          text: 'Responsible AI isn\'t a feature you add at the end — it\'s an architectural discipline you enforce from the first API design decision. The platforms that get this right will define the enterprise AI standard.',
          likes: 11200,
          comments: 560,
        },
        {
          date: '2026-02-18T00:00:00Z',
          text: 'Excited about the integration patterns emerging between Azure AI Studio and enterprise decision-support applications. This is where platform design meets real business value.',
          likes: 9400,
          comments: 420,
        },
      ],
      skills: ['AI Platform Engineering', 'Responsible AI', 'Azure AI Services', 'Machine Learning Infrastructure', 'API Design'],
      mutualConnections: 6,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'The three integration patterns are with the catalog review board — what\'s the typical review timeline and what would make them more likely to be included?',
        'Your post on responsible AI as architectural discipline resonates with our design philosophy — how do you see the Azure AI Platform evolving its responsible AI certification for ISVs?',
        'Beyond the catalog submission, are there ways for Aviso to formally participate in Azure AI Platform\'s responsible AI benchmark program?',
      ],
      followUpActions: [
        { action: 'Follow up with Sarah on Azure AI integration catalog review board timeline', urgency: 'medium' },
        { action: 'Formalize Aviso\'s participation in Azure AI Platform responsible AI benchmark program', urgency: 'medium' },
        { action: 'Share Aviso\'s latest bias testing results and invite Sarah\'s team to contribute test scenarios', urgency: 'low' },
      ],
      funFacts: [
        'Sarah is a recognized leader in responsible AI and has spoken at NeurIPS, ACM FAccT, and the White House AI Safety Summit.',
        'She holds a PhD in Computer Science from the University of Washington, with a focus on human-computer interaction and AI transparency.',
        'Sarah is a co-author of Microsoft\'s Responsible AI Standard, which has been adopted as a reference framework by several Fortune 500 companies.',
      ],
      talkingPoints: [
        'Aviso\'s responsible AI documentation meets or exceeds Microsoft\'s own Responsible AI Standard requirements — validated by Sarah\'s team',
        'Three Aviso-Azure AI integration patterns are under official catalog review — accelerating the path to Azure Marketplace listing',
        'Aviso\'s content filtering approach uses Azure AI Content Safety as the foundation — deep native alignment with Sarah\'s platform',
        'Bias testing cadence is quarterly with results published in Aviso\'s annual AI Transparency Report — available for Sarah\'s benchmarking program',
      ],
    },
  },

  'ms-009': {
    contactId: 'ms-009',
    disc: {
      primary: 'S',
      scores: { D: 40, I: 52, S: 78, C: 55 },
      description:
        'Loren is a steady, relationship-oriented enterprise sales director who values consistency, clear processes, and reliable vendor partners. He is a practical implementer who needs to see clear enablement support and a smooth commercial process before fully committing.',
      communicationStyle:
        'Be practical, organized, and responsive. He values clear communication about timelines, deliverables, and support models. Avoid abstract strategy — focus on concrete steps, who does what, and by when.',
      traits: [
        'Process-oriented and detail-focused',
        'Relationship-driven with long-memory for commitments kept',
        'Pragmatic and implementation-focused',
        'Steady influencer within his sales organization',
      ],
      engagementTips: [
        'Provide a clear onboarding plan with defined milestones and owner names',
        'Be responsive and follow through on every commitment — he tracks reliability closely',
        'Share practical enablement resources: playbooks, training materials, ROI calculators',
        'Engage his team at the rep level — he values seeing his reps succeed with the tool',
      ],
    },
    interactions: [
      {
        id: 'ms-009-i1',
        type: 'meeting',
        date: '2026-01-27T10:00:00Z',
        subject: 'Pilot Onboarding Planning — Enterprise Sales Team Enablement',
        summary:
          'Onboarding planning session for Loren\'s enterprise sales team participating in the pilot. He asked detailed questions about rep onboarding time, system requirements, and Salesforce integration compatibility.',
        sentiment: 'neutral',
        sentimentScore: 65,
        participants: ['Loren Jarvis', 'Enterprise Sales Team Leads', 'Aviso Customer Success Manager'],
        snippet: '"How long does it take for a rep to be productive with Aviso? I can\'t have my team distracted during Q1 close."',
      },
      {
        id: 'ms-009-i2',
        type: 'email',
        date: '2026-02-09T09:00:00Z',
        subject: 'Rep Onboarding Guide & Q1 Pilot Schedule',
        summary:
          'Sent detailed rep onboarding guide showing a 4-hour time-to-productivity model, Q1 pilot schedule, and dedicated Aviso CSM assignment for Loren\'s team. Loren acknowledged and confirmed readiness.',
        sentiment: 'neutral',
        sentimentScore: 68,
        snippet: '"4 hours is acceptable. Confirmed — we\'ll start onboarding the first cohort on February 17th."',
      },
      {
        id: 'ms-009-i3',
        type: 'call',
        date: '2026-02-28T14:00:00Z',
        subject: 'Pilot Week 2 Check-in — Rep Adoption Update',
        summary:
          'Week 2 check-in with Loren showing 78% rep adoption rate and early positive rep feedback on deal intelligence alerts. Loren noted one integration issue with Dynamics 365 that was resolved within 24 hours.',
        sentiment: 'neutral',
        sentimentScore: 70,
        participants: ['Loren Jarvis', 'Aviso CSM', 'Aviso Support Lead'],
        snippet: '"78% adoption in two weeks is better than most tools we\'ve rolled out. The Dynamics fix was fast — appreciate the responsiveness."',
      },
      {
        id: 'ms-009-i4',
        type: 'meeting',
        date: '2026-03-20T11:00:00Z',
        subject: 'Pilot Results Review — Loren\'s Team Performance',
        summary:
          'Pilot results review for Loren\'s specific team. His team showed 9.4% win rate improvement, the third highest among all pilot teams. Loren was quietly pleased and asked about full rollout timing.',
        sentiment: 'positive',
        sentimentScore: 75,
        participants: ['Loren Jarvis', 'Aviso CSM', 'Aviso VP Customer Success'],
        snippet: '"9.4 points — that\'s real. When does the full rollout happen? I want to make sure my team doesn\'t lose momentum."',
      },
      {
        id: 'ms-009-i5',
        type: 'email',
        date: '2026-04-06T10:00:00Z',
        subject: 'Full Rollout Timeline — Loren\'s Team Priority Onboarding',
        summary:
          'Shared full rollout timeline with Loren\'s team designated as a priority cohort in the 200-account expansion phase 1. Loren confirmed and asked for rep-level training calendar.',
        sentiment: 'neutral',
        sentimentScore: 72,
        snippet: '"Confirmed. Can you send the rep-level training calendar so I can block team calendars now?"',
      },
    ],
    linkedin: {
      headline: 'Director of Enterprise Sales at Microsoft | Delivering enterprise outcomes through strategic partnerships',
      connections: 320,
      experience: [
        { title: 'Director, Enterprise Sales', company: 'Microsoft', duration: '2019 – Present' },
        { title: 'Senior Account Executive', company: 'Microsoft', duration: '2014 – 2019' },
        { title: 'Enterprise Account Manager', company: 'Salesforce', duration: '2010 – 2014' },
      ],
      recentPosts: [
        {
          date: '2026-03-15T00:00:00Z',
          text: 'Q1 close week reminder: consistent pipeline hygiene throughout the quarter makes close week a formality, not a scramble. The reps who win consistently are the ones who are disciplined every week, not just in week 13.',
          likes: 420,
          comments: 38,
        },
      ],
      skills: ['Enterprise Sales', 'Pipeline Management', 'Sales Enablement', 'Dynamics 365', 'Account Planning'],
      mutualConnections: 3,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'Your team had the third-highest win rate improvement in the pilot — what do you attribute that to, and how can we replicate it across the full rollout cohorts?',
        'The rep-level training calendar is ready — would it be more useful to have flexible on-demand modules or structured weekly sessions for your team\'s schedule?',
        'Beyond win rate, are there specific pipeline hygiene metrics your team tracks that Aviso\'s deal intelligence should be surfacing more prominently?',
      ],
      followUpActions: [
        { action: 'Send rep-level training calendar for Loren\'s team to block calendars before rollout', urgency: 'high' },
        { action: 'Assign a dedicated CSM for Loren\'s team through the full rollout period for continuity', urgency: 'medium' },
        { action: 'Create a customized pipeline hygiene dashboard view aligned to Loren\'s team\'s specific metrics', urgency: 'low' },
      ],
      funFacts: [
        'Loren previously worked at Salesforce for four years before joining Microsoft, giving him a unique perspective on CRM and sales tool evaluation.',
        'He is a regular contributor to Microsoft\'s internal sales best practices wiki and is cited by reps as a practical, no-nonsense resource.',
        'Loren coaches youth soccer on weekends and has noted that team coordination disciplines in sports translate directly to enterprise sales execution.',
      ],
      talkingPoints: [
        '78% rep adoption in 2 weeks is above the average for enterprise sales tool rollouts (typically 55-65% at the same milestone)',
        '9.4% win rate improvement puts Loren\'s team in the top quartile of pilot performance across all 50 accounts',
        '24-hour Dynamics 365 integration fix response demonstrates Aviso\'s enterprise support model — not typical SaaS vendor behavior',
        'Priority cohort status in the 200-account expansion means Loren\'s team gets dedicated onboarding resources and a preferred rollout slot',
      ],
    },
  },

  'ms-010': {
    contactId: 'ms-010',
    disc: {
      primary: 'D',
      scores: { D: 78, I: 22, S: 30, C: 72 },
      description:
        'Michael is a high-Dominance, high-Conscientiousness procurement director who approaches vendor relationships as adversarial negotiations by default. His negative and declining sentiment reflects active resistance to the commercial terms and a pattern of using process to slow deal momentum.',
      communicationStyle:
        'Be direct, data-driven, and prepared for pushback. Do not oversell — he sees through it and it damages credibility. Anticipate every commercial objection in advance and come to every conversation with quantified counter-positions.',
      traits: [
        'Transactional and adversarial in negotiations',
        'Process-wielding and detail-focused',
        'Risk-averse with strong institutional protection instincts',
        'Responsive to executive escalation pressure from internal champions',
      ],
      engagementTips: [
        'Arm Judson Althoff with talking points to continue applying internal pressure',
        'Address every commercial objection proactively in writing before the next meeting',
        'Avoid emotional language — stay clinical, data-backed, and professionally firm',
        'Escalate only if necessary — but have the escalation path ready with Amy Hood as the backstop',
      ],
    },
    interactions: [
      {
        id: 'ms-010-i1',
        type: 'meeting',
        date: '2026-02-20T14:00:00Z',
        subject: 'Initial Procurement Review — Aviso Commercial Proposal',
        summary:
          'First procurement meeting. Michael arrived with a list of 12 commercial concerns including pricing benchmarks, SLA penalty structure, data egress terms, and vendor financial stability documentation. Tone was adversarial.',
        sentiment: 'negative',
        sentimentScore: 32,
        participants: ['Michael Garza', 'Procurement Team', 'Aviso VP Sales', 'Aviso Finance Director'],
        snippet: '"Your pricing is not competitive with what Salesforce charges for equivalent features. I\'ll need audited financials, SOC 2, and a bank guarantee before this moves forward."',
      },
      {
        id: 'ms-010-i2',
        type: 'email',
        date: '2026-03-02T10:00:00Z',
        subject: 'Commercial Objection Response — 12-Point Procurement Package',
        summary:
          'Sent comprehensive 12-point response to Michael\'s procurement concerns including pricing benchmark analysis, revised SLA terms, SOC 2 Type II report, audited financials, and data egress zero-cost commitment.',
        sentiment: 'neutral',
        sentimentScore: 45,
        snippet: 'Package addressed all 12 items. Requested a follow-up meeting within 5 business days.',
      },
      {
        id: 'ms-010-i3',
        type: 'call',
        date: '2026-03-14T15:00:00Z',
        subject: 'Procurement Review — Response Package Debrief',
        summary:
          'Michael reviewed the package but raised four new objections: unlimited liability clause, data portability on contract termination, most-favored-nation pricing guarantee, and audit rights scope. Continues to expand the objection set.',
        sentiment: 'negative',
        sentimentScore: 30,
        participants: ['Michael Garza', 'Aviso VP Sales', 'Aviso General Counsel'],
        snippet: '"I appreciate the package but these four items are new dealbreakers. Until these are resolved, this deal is on hold from my end."',
      },
      {
        id: 'ms-010-i4',
        type: 'meeting',
        date: '2026-03-22T11:00:00Z',
        subject: 'Stakeholder Alignment — Judson Escalation Meeting',
        summary:
          'Judson Althoff convened a meeting and directly addressed Michael\'s blocking pattern. Judson made clear that the pilot results justify commercial close and set an April 15th deadline. Michael became more reserved but did not formally concede.',
        sentiment: 'neutral',
        sentimentScore: 42,
        participants: ['Michael Garza', 'Judson Althoff', 'Amy Hood FP&A Delegate', 'Aviso VP Sales', 'Aviso CFO'],
        snippet: '"Noted, Judson. I\'ll work through the remaining items but I need assurance on the liability cap before I can sign off."',
      },
      {
        id: 'ms-010-i5',
        type: 'email',
        date: '2026-04-02T09:00:00Z',
        subject: 'Revised Commercial Terms — Final Four Items Addressed',
        summary:
          'Sent revised contract addressing all four new objections: liability cap set at 12 months of fees, data portability guarantee on termination, MFN clause with 12-month look-back, and audit rights scoped to 2 audits per year.',
        sentiment: 'neutral',
        sentimentScore: 48,
        snippet: 'All four items addressed. Requested written confirmation that no new objections will be raised prior to April 15th deadline.',
      },
    ],
    linkedin: {
      headline: 'Director, Cloud Procurement at Microsoft | Driving strategic value through rigorous vendor management',
      connections: 180,
      experience: [
        { title: 'Director, Cloud Procurement', company: 'Microsoft', duration: '2020 – Present' },
        { title: 'Senior Procurement Manager', company: 'Microsoft', duration: '2016 – 2020' },
        { title: 'Category Manager', company: 'Amazon Web Services', duration: '2012 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-02-28T00:00:00Z',
          text: 'Procurement is not a gatekeeper — it\'s a value protector. Every dollar of waste I prevent is a dollar that goes back into engineering, sales, and innovation.',
          likes: 145,
          comments: 18,
        },
      ],
      skills: ['Procurement Negotiation', 'Contract Management', 'Vendor Risk Assessment', 'Cloud Licensing', 'SLA Design'],
      mutualConnections: 2,
    },
    riskSignals: [
      {
        severity: 'high',
        signal: 'Michael has raised two successive waves of objections (12 initial + 4 new) in a pattern consistent with deliberate deal delay. Risk of continued expansion of objection set after the latest round is resolved.',
        date: '2026-04-02T00:00:00Z',
        source: 'email',
      },
      {
        severity: 'high',
        signal: 'Michael has not confirmed in writing that no new objections will be raised prior to the April 15th deadline set by Judson Althoff. Absence of confirmation is a continued risk signal.',
        date: '2026-04-02T00:00:00Z',
        source: 'email',
      },
      {
        severity: 'medium',
        signal: 'Sentiment on calls has declined from neutral (45) in early March to negative (30) — indicating active resistance rather than procedural caution.',
        date: '2026-03-14T00:00:00Z',
        source: 'call',
      },
    ],
    recommendations: {
      conversationStarters: [
        'We\'ve addressed all 16 commercial items across two rounds of review — what would a written confirmation of no further objections before April 15th look like from your process perspective?',
        'The liability cap is set at 12 months of fees with a mutual cap structure — is there a comparable benchmark from your existing cloud vendor contracts we should be referencing?',
        'Judson has set April 15th as a hard close date — what support can Aviso provide to help you get internal sign-off before that date?',
      ],
      followUpActions: [
        { action: 'Request written confirmation from Michael that revised terms resolve all outstanding objections — set April 10th response deadline', urgency: 'high' },
        { action: 'Brief Judson Althoff on lack of written confirmation; prepare escalation talking points for executive enforcement of April 15th deadline', urgency: 'high' },
        { action: 'Prepare Amy Hood deal summary showing all commercial terms are now within standard enterprise SaaS norms — provide as CFO context for final sign-off', urgency: 'high' },
        { action: 'Document Michael\'s objection pattern for post-deal debrief to improve future procurement engagement process', urgency: 'low' },
      ],
      funFacts: [
        'Michael previously worked at Amazon Web Services in a category management role, giving him deep familiarity with cloud vendor pricing structures and negotiation leverage points.',
        'He is known within Microsoft for his procurement training workshops for junior buyers — rigorous and well-attended.',
        'Michael is a Certified Professional in Supply Management (CPSM) and a member of the Institute for Supply Management.',
      ],
      talkingPoints: [
        'All 16 commercial objections across two review rounds have been fully addressed in writing — no substantive items remain outstanding',
        'Liability cap of 12 months of fees is standard across 94% of enterprise SaaS contracts in the $1M+ ACV segment',
        'Data portability on termination is a contractual guarantee with specific format, timeline (30 days), and Aviso-funded extraction support',
        'Judson Althoff has personally set April 15th as the close deadline — procurement delay beyond this point has executive-level visibility',
      ],
    },
  },

  'ms-011': {
    contactId: 'ms-011',
    disc: {
      primary: 'C',
      scores: { D: 54, I: 40, S: 48, C: 83 },
      description:
        'Erin is a high-Conscientiousness infrastructure leader who thinks in systems, evaluates technology with precision, and builds lasting architectural relationships. Her positive sentiment reflects genuine respect for Aviso\'s technical standards and infrastructure compatibility with Azure.',
      communicationStyle:
        'Lead with infrastructure architecture and operational characteristics. She values reliability, scalability proofs, and clear operational runbooks. Avoid sales language — engage as a peer technical architect.',
      traits: [
        'Systems-oriented and architecturally precise',
        'Detail-driven with long evaluation cycles',
        'Reliable and consistent in her commitments',
        'Technically generous when she trusts a partner\'s engineering quality',
      ],
      engagementTips: [
        'Lead with infrastructure reliability data: uptime SLAs, failover architecture, and incident response metrics',
        'Provide detailed operational runbooks and Azure infrastructure diagrams',
        'Reference Azure-native redundancy patterns and how Aviso leverages Azure Availability Zones',
        'Engage her team in architecture review sessions — she values collaborative technical validation',
      ],
    },
    interactions: [
      {
        id: 'ms-011-i1',
        type: 'meeting',
        date: '2026-01-23T14:00:00Z',
        subject: 'Infrastructure Architecture Review — Aviso on Azure',
        summary:
          'First infrastructure review session. Erin reviewed Aviso\'s Azure deployment architecture with her team. She focused on multi-region redundancy, data replication strategies, and incident response runbooks.',
        sentiment: 'neutral',
        sentimentScore: 62,
        participants: ['Erin Chapple', 'Azure Infrastructure Team', 'Aviso CTO', 'Aviso Head of Infrastructure'],
        snippet: '"I want to see your incident response runbook and your RTO/RPO guarantees before we go further."',
      },
      {
        id: 'ms-011-i2',
        type: 'email',
        date: '2026-02-06T10:00:00Z',
        subject: 'Infrastructure Documentation Package — RTO/RPO, Runbooks & Azure Architecture',
        summary:
          'Sent complete infrastructure documentation package: incident response runbook, RTO of 4 hours / RPO of 1 hour, Azure Availability Zone deployment diagram, and DR test results from Q4 2025.',
        sentiment: 'positive',
        sentimentScore: 76,
        snippet: '"4-hour RTO with 1-hour RPO is solid for a SaaS application. The AZ architecture diagram is clean. DR test results are exactly what I needed — well done."',
      },
      {
        id: 'ms-011-i3',
        type: 'call',
        date: '2026-02-24T15:00:00Z',
        subject: 'Azure Infrastructure Deep Dive — Availability Zone Design',
        summary:
          'Technical deep dive on Aviso\'s Azure Availability Zone deployment design. Erin asked detailed questions about cross-AZ data replication latency and failover automation. Session was highly productive and collaborative.',
        sentiment: 'positive',
        sentimentScore: 82,
        participants: ['Erin Chapple', 'Azure Infrastructure Architects', 'Aviso CTO', 'Aviso Infrastructure Lead'],
        snippet: '"Your cross-AZ replication latency of under 10ms is impressive — that\'s better than many internal Azure workloads I\'ve reviewed."',
      },
      {
        id: 'ms-011-i4',
        type: 'meeting',
        date: '2026-03-18T10:00:00Z',
        subject: 'Joint Infrastructure Review — Azure Reliability Partnership',
        summary:
          'Erin proposed a joint infrastructure reliability review to formally validate Aviso\'s deployment against Azure Well-Architected Framework. Strong signal of technical partnership intent. Aviso\'s team passed all five pillars.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Erin Chapple', 'Azure Well-Architected Review Team', 'Aviso CTO', 'Aviso Infrastructure Team'],
        snippet: '"Passed all five WAF pillars — reliability, security, cost optimization, operational excellence, and performance. This is production-ready infrastructure."',
      },
      {
        id: 'ms-011-i5',
        type: 'email',
        date: '2026-04-05T09:00:00Z',
        subject: 'Azure Well-Architected Review Certificate — Official Certification',
        summary:
          'Erin\'s team issued the official Azure Well-Architected Review certificate for Aviso\'s infrastructure. This is a key technical validation milestone and unlocks Azure Marketplace listing eligibility.',
        sentiment: 'positive',
        sentimentScore: 90,
        snippet: '"Official WAF certification attached. This unlocks your Azure Marketplace listing eligibility — coordinate with Scott\'s team to move forward."',
      },
      {
        id: 'ms-011-i6',
        type: 'call',
        date: '2026-04-08T14:00:00Z',
        subject: 'Azure Marketplace Listing — Infrastructure Certification Handoff',
        summary:
          'Call to coordinate handoff of the WAF certificate to Scott Guthrie\'s team for Marketplace listing. Erin offered to co-author the infrastructure section of the Azure Marketplace technical review.',
        sentiment: 'positive',
        sentimentScore: 88,
        participants: ['Erin Chapple', 'Aviso CTO', 'Azure Marketplace Team'],
        snippet: '"I\'ll co-author the infrastructure section of the Marketplace technical review — it\'s cleaner if it comes from Azure engineering directly."',
      },
    ],
    linkedin: {
      headline: 'VP, Azure Infrastructure at Microsoft | Building the reliable foundation of the intelligent cloud',
      connections: 2200,
      experience: [
        { title: 'VP, Azure Infrastructure', company: 'Microsoft', duration: '2020 – Present' },
        { title: 'GM, Azure Compute', company: 'Microsoft', duration: '2016 – 2020' },
        { title: 'Principal Engineering Manager', company: 'Microsoft', duration: '2011 – 2016' },
      ],
      recentPosts: [
        {
          date: '2026-04-05T00:00:00Z',
          text: 'Congratulations to the teams that passed Azure Well-Architected Review this quarter. The bar is high for a reason — production-readiness is not a checkbox, it\'s a culture.',
          likes: 8900,
          comments: 390,
        },
        {
          date: '2026-03-12T00:00:00Z',
          text: 'Azure Availability Zones are the backbone of enterprise reliability on Azure. When ISVs design for AZ redundancy from day one, it shows — in the incident data, in the DR test results, and in customer confidence.',
          likes: 7200,
          comments: 310,
        },
      ],
      skills: ['Azure Infrastructure', 'Cloud Reliability Engineering', 'Distributed Systems', 'Disaster Recovery', 'Well-Architected Framework'],
      mutualConnections: 5,
    },
    riskSignals: [],
    recommendations: {
      conversationStarters: [
        'The WAF certification is in hand — what\'s the fastest path to getting the co-authored infrastructure section into the Marketplace listing review queue?',
        'Your offer to co-author the infrastructure section is a significant signal of technical partnership — how can Aviso best support your team in drafting that section?',
        'Beyond Marketplace listing, are there other Azure reliability partnership programs that Aviso should be enrolled in given the WAF certification outcome?',
      ],
      followUpActions: [
        { action: 'Coordinate with Scott Guthrie\'s team to formally submit WAF certificate as part of Azure Marketplace listing application', urgency: 'high' },
        { action: 'Begin co-authoring Azure Marketplace infrastructure section with Erin\'s team — target completion in 2 weeks', urgency: 'high' },
        { action: 'Nominate Aviso for Azure Reliability Partner Program now that WAF certification is complete', urgency: 'medium' },
        { action: 'Schedule quarterly Azure infrastructure joint review as an ongoing partnership cadence', urgency: 'low' },
      ],
      funFacts: [
        'Erin has been at Microsoft for over 13 years and is one of the longest-serving members of the Azure infrastructure leadership team.',
        'She holds a BS in Computer Science from Carnegie Mellon University and is a frequent speaker at Azure infrastructure engineering conferences.',
        'Erin is a co-author of the Azure Well-Architected Framework reliability pillar documentation and was instrumental in its 2024 revision.',
      ],
      talkingPoints: [
        'Aviso passed all five Azure Well-Architected Framework pillars — the first revenue intelligence ISV to achieve this certification',
        'Cross-AZ replication latency of under 10ms exceeds Microsoft\'s own internal benchmark for production SaaS workloads on Azure',
        'Official WAF certification unlocks Azure Marketplace listing eligibility — direct path to co-sell with Scott Guthrie\'s team',
        'Erin\'s co-authorship of the Marketplace infrastructure section is an unprecedented level of Azure engineering endorsement for an ISV',
      ],
    },
  },
};
