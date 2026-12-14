// tone: 'base' | 'muted' | 'elevated' | 'accent' | 'image'
// span: [colSpan, rowSpan]
// level: 'h2' → large serif chapter heading; default → small-caps sub-label
// type: 'video' → Vimeo responsive embed
// type: 'accordion' → reusable Linear Docs FAQ-style disclosure rows; fields: heading, body, items[]
// content.type: 'embed' → full-bleed iframe (live site), opens like the image lightbox — see 'build' below
//   fields: src (iframe url), title (footnote heading, falls back to label), description (footnote body, optional)
// bg: backdrop color behind an 'image' tone tile/lightbox (matches the original site's per-image mat color)
// bgImage: optional textured backdrop image, layered behind bg — see 'print-switch'
// fit: 'contain' → tile/lightbox shows the whole image letterboxed on `bg` instead of cropping to cover
// body: separate paragraphs with \n\n

export const portfolioData = {
  id: 'root',
  type: 'grid',
  label: 'Chengchang Qian',
  items: [
    {
      id: 'hero',
      type: 'page',
      label: 'Chengchang Qian',
      span: [2, 1],
      tone: 'base',
      portrait: '/images/illustrations/Chengchang.svg',
      content: {
        type: 'about',
        name: 'Chengchang Qian',
        role: 'AI Native Product Designer',
        location: 'San Francisco Bay Area',
        resumeUrl: '/resume.pdf',
        resumeTitle: 'Chengchang Qian — Résumé',
        resumeDownloadName: 'Chengchang-Qian-Resume.pdf',
        bio: "I'm a Staff Product Designer focused on driving experience vision for AI-native products and complex platform ecosystems.\n\nWith over 10 years of experience across enterprise and consumer platforms, I specialize in systematic thinking, transforming fragmented systems into cohesive, scalable experiences that help people accomplish meaningful work.\n\nAt ServiceNow, I lead the design and vision for AI-native customer and partner experiences, establishing foundational UX architecture and scalable interaction patterns that enable AI-assisted workflows across the ecosystem.\n\nMy work focuses on defining product vision, UX frameworks, and system-level design patterns that help organizations translate emerging technologies into cohesive, real-world product experiences.",
        journey: [
          {
            id: 'journey-beijing',
            place: 'Beijing',
            coordinates: [116.4074, 39.9042],
            eyebrow: '2008–2012 · Beijing, China',
            title: 'Computer Science opened the door to HCI',
            body: 'At the University of Science and Technology Beijing, I studied Computer Science and first encountered Human–Computer Interaction. That shift from understanding how systems work to exploring how people experience them led me to pursue HCI in the United States.',
            tags: ['Computer Science', 'HCI'],
          },
          {
            id: 'journey-ann-arbor',
            place: 'Ann Arbor',
            coordinates: [-83.743, 42.2808],
            eyebrow: '2012–2014 · Ann Arbor, MI',
            title: 'I built a foundation in both design and engineering',
            body: 'While earning my master’s in HCI at the University of Michigan, I built a foundation in both design and engineering, and grew especially interested in data visualization. At Deepfield, as a UX Engineer, I designed, developed, and evaluated data visualizations for real-time network performance and security monitoring.',
            tags: ['MS in HCI', 'Front-end Development', 'Data Visualization'],
            // First = center card. The logo is letterboxed on white (fit: 'contain').
            photos: [
              { src: '/images/about/michigan-campus.jpg', alt: 'University of Michigan campus building' },
              { src: '/images/about/deepfield-dashboard.jpg', alt: 'Deepfield network traffic dashboard' },
              { src: '/images/about/deepfield-logo.png', alt: 'Deepfield logo', fit: 'contain' },
            ],
          },
          {
            id: 'journey-los-angeles',
            place: 'Los Angeles',
            coordinates: [-118.2437, 34.0522],
            eyebrow: '2014–2020 · Los Angeles, CA',
            title: 'I found my true passion was design',
            body: 'I started at MarketShare as a front-end developer. Once I found that my true passion was design, I transitioned into a full-time design role. At MarketShare and Neustar, I specialized in advertising measurement, designing products for multi-touch attribution, marketing mix modeling, planning, and optimization while helping establish a scalable design foundation.',
            tags: ['Product Design', 'AdTech', 'Measurement'],
          },
          {
            id: 'journey-linkedin-lbp',
            place: 'Sunnyvale',
            coordinates: [-122.0363, 37.3688],
            eyebrow: '2020–2024 · Sunnyvale, CA',
            title: 'Designing the foundation for doing business on LinkedIn',
            body: 'On LinkedIn Business Platform, the team that helps LinkedIn do business across consumer and business channels, I designed the end-to-end customer journey (acquire, manage, succeed, and grow), spanning checkout, global payments and billing, customer success, and administration. As a platform team, we partnered with stakeholders across all six of LinkedIn’s lines of business.',
            tags: ['LBP', 'Checkout', 'Payments', 'Admin'],
            group: 'bay-area',
            phase: 1,
          },
          {
            id: 'journey-linkedin-lss',
            place: 'Sunnyvale',
            coordinates: [-122.0363, 37.3688],
            eyebrow: '2020–2024 · Sunnyvale, CA',
            title: 'Generative AI turned account research into clear insight',
            body: 'On LinkedIn Sales Solutions, I designed Account IQ, an AI-assisted sales intelligence experience that synthesizes company information, business signals, and relationship context into a concise account summary that helps sellers prepare. Across both teams, I also mentored summer interns and designers.',
            tags: ['LSS', 'Account IQ', 'Generative AI'],
            photos: [
              { src: '/images/about/linkedin-sign.jpg', alt: 'Chengchang at the LinkedIn logo sign in Sunnyvale' },
              { src: '/images/about/linkedin-office.jpg', alt: 'LinkedIn campus building at dusk' },
              { src: '/images/about/account-iq-1.jpg', alt: 'Account IQ in LinkedIn Sales Navigator: get an account overview using AI' },
            ],
            group: 'bay-area',
            phase: 2,
          },
          {
            id: 'journey-servicenow',
            place: 'Santa Clara',
            coordinates: [-121.9552, 37.3541],
            eyebrow: '2024–Present · Santa Clara, CA',
            title: 'Defining conversational, agentic, AI-native experiences',
            body: 'At ServiceNow, I pioneered the 0→1 design that unifies the customer success experience, and I lead the vision for AI-native customer and partner experiences: GenAI conversations, AI search, agentic workflows, and the foundational UX architecture needed to turn intent into coordinated action.',
            tags: ['ServiceNow', 'Conversational AI', 'Agentic UX'],
            group: 'bay-area',
            phase: 3,
          },
          {
            id: 'journey-beyond-work',
            place: 'Santa Clara',
            coordinates: [-121.9552, 37.3541],
            eyebrow: 'Beyond work · Santa Clara, CA',
            title: 'Board games, travel videos, Legos, and Eevee',
            body: 'Outside of work, I play board games with friends, shoot short videos while traveling with my family, and build Legos when my mind needs a short break. And then there’s Eevee, my design buddy and pawject manager. He sits right next to me while I work, eyes locked on my cursor, and every so often he swats at it, so I’m pretty sure he has a great designer’s eye. When he’s not reviewing my work, he’s napping beside my laptop.',
            tags: ['Board games', 'Travel videos', 'Lego'],
            group: 'bay-area',
            phase: 4,
            zoom: 1.3,
            photos: [
              { src: '/images/about/eevee.jpg', alt: 'Eevee, a ragdoll cat, resting in a cat-tree hammock' },
              { src: '/images/about/board-games.jpg', alt: 'Board games: Flamecraft, Camel Up, and Secret Hitler' },
              { src: '/images/about/lego.jpg', alt: 'LEGO Friends Central Perk set' },
            ],
          },
        ],
        experience: [
          {
            id: 'exp-servicenow',
            company: 'ServiceNow',
            role: 'Staff Product Designer',
            period: 'May 2024 – Present',
            location: 'Santa Clara, CA · Hybrid',
            description: 'Led the design and vision for AI-native customer and partner experiences, establishing foundational UX architecture and scalable interaction patterns. Drove 0→1 design of MyNow — ServiceNow\'s personalized customer portal — and led Unified AI Search across the ServiceNow ecosystem.',
          },
          {
            id: 'exp-linkedin-senior',
            company: 'LinkedIn',
            role: 'Senior Product Designer',
            period: 'Sep 2021 – Apr 2024',
            location: 'Sunnyvale, CA',
            description: 'Led design and product vision for monetization (eCommerce, checkouts, global payments & billing), customer success, and admin experiences. Launched Account IQ — a GenAI B2B selling tool that drove $22.6M in new customer acquisition in 2 months with 86% CSAT, ramped to all Sales Navigator users.',
          },
          {
            id: 'exp-linkedin',
            company: 'LinkedIn',
            role: 'Product Designer',
            period: 'Jun 2020 – Oct 2021',
            location: 'Sunnyvale, CA',
            description: 'Led design of monetization, customer success, and administrative experiences across self-serve and field-assisted channels.',
          },
          {
            id: 'exp-neustar',
            company: 'Neustar',
            role: 'Senior UX Designer',
            period: 'Dec 2016 – Jun 2020',
            location: 'Greater Los Angeles Area',
            description: 'Led design of marketing measurement, attribution, and optimization solutions for Fortune 500 clients. Built and maintained the design system; shipped high-impact features including Scenario Listing and Custom Report Export.',
          },
          {
            id: 'exp-marketshare',
            company: 'Neustar MarketShare',
            role: 'UX Designer',
            period: 'Jun 2014 – Dec 2016',
            location: 'Los Angeles, CA',
            description: 'Led design of core products — Multi-Touch Attribution, Marketing Mix Modeling, and Dynamic Pricing. Contributed to client growth across MasterCard, Intel, USAA, CarMax, and Twitter, helping position MarketShare as a Forrester Wave leader.',
          },
          {
            id: 'exp-deepfield',
            company: 'Deepfield (Nokia)',
            role: 'UX Engineer',
            period: 'May 2013 – Aug 2013',
            location: 'Ann Arbor, MI',
            description: 'Designed, developed, and evaluated data visualizations for real-time network performance and security monitoring, deployed across 90% of U.S. cable infrastructure.',
          },
        ],
        education: [
          {
            school: 'University of Michigan',
            degree: 'MS, Human-Computer Interaction',
            period: '2012 – 2014',
          },
          {
            school: 'University of Science and Technology Beijing',
            degree: 'BS, Computer Science',
            period: '2008 – 2012',
          },
        ],
      },
    },

    // ── Projects ──────────────────────────────────────────────────────────────
    {
      id: 'projects',
      type: 'grid',
      label: 'Projects',
      illustration: 'projects',
      span: [2, 1],
      tone: 'base',
      items: [

        // ── AI native vision ─────────────────────────────────────────────────
        {
          id: 'project-ai-vision',
          type: 'page',
          label: 'AI native vision',
          span: [2, 2],
          tone: 'base',
          content: {
            type: 'project',
            heroImage: null,
            tagline: 'Rethinking the interface for AI-native workflows',
            year: '2024',
            role: 'Lead Designer',
            timeline: 'In progress',
            team: 'TBD',
            tools: 'TBD',
            tags: ['AI/ML', 'Vision', 'In Progress'],
            sections: [
              { body: 'Coming soon' },
            ],
          },
        },

        // ── Account IQ ────────────────────────────────────────────────────────
        {
          id: 'project-account-iq',
          type: 'page',
          label: 'Account IQ',
          span: [2, 1],
          tone: 'base',
          image: '/images/projects/account-iq.png',
          content: {
            type: 'project',
            heroImage: '/images/projects/account-iq-hero.png',
            tagline: 'AI-powered account overview to help sellers save time in conducting account research',
            year: '2023',
            role: 'Lead designer',
            timeline: 'Jul 2023 - Dec. 2023',
            team: '1 PM, 1 designer, and 5 engineers',
            tools: 'Figma, Figjam',
            tags: ['AI/ML', 'B2B', 'LinkedIn'],
            sections: [
              {
                level: 'h2',
                heading: 'What is Account IQ?',
                body: 'On Dec 6, 2023, I helped launch the Account IQ feature to all the users on the LinkedIn Sales Navigator product. This new feature uses GenAI to consolidate in one place everything a sales rep needs to know about their target accounts: their financials, their strategic priorities, pain points, what leaders are talking about on LinkedIn and more. It allows salespeople to get prepared for a customer call in just a few minutes when it took them hours of research in the past.\n\nThis project is one of the highlighted LinkedIn GAI projects in LinkedIn\'s strategy to deliver AI-powered, tailored advice & guidance to every member & customer through each of our products.',
              },
              {
                level: 'h2',
                heading: 'My contributions',
                body: 'As the lead designer on the team:\n\n• I collaborated with my product partner to create a clear product roadmap and negotiated feature priorities for launch in various stages.\n• I partnered with user researcher and PMM to run user testings and surveys to uncover insights and quickly gather feedback to help the design iterations.\n• I presented my designs to gain approval from senior stakeholders in both design and product, and prepared materials for presentation to the LinkedIn CEO and CPO.\n• I designed user flows, wireframes, hi-fi prototypes and collaborated with engineers and PM partners to ensure a smooth handoff. I also created the vision and strategy for future design explorations.',
              },
              {
                level: 'h2',
                heading: 'Outcome and Impact',
                type: 'metrics',
                items: [
                  { value: '22.6M', label: 'Revenue delivered in 2 months' },
                  { value: '86%',   label: 'Customer satisfaction (CSAT)' },
                  { value: '86%',   label: 'Thumbs-up rate' },
                ],
                body: 'Account IQ is the biggest revenue driving GAI investment across all of LinkedIn. In just 2 months, Account IQ has helped deliver $17M in new customer acquisition and revenue wins.\n\n• Sellers start to book more meetings\n• Sellers said prospects were impressed by their knowledge about their companies\n• Sellers were considering replacing other sales tools\n\nAccount IQ has received over 50 media coverages as of November 2013, and this number continues to rise.',
                links: [
                  {
                    label: 'LinkedIn',
                    url: 'https://www.linkedin.com/business/sales/blog/product-updates/introducing-account-iq-what-it-is-and-how-to-best-use-it',
                  },
                  {
                    label: 'TechEdt',
                    url: 'https://www.techedt.com/linkedin-enhances-sales-navigator-with-new-ai-features',
                  },
                  {
                    label: 'Social Sales Link',
                    url: 'https://socialsaleslink.com/podcast/episode-243-sales-navigator-account-iq-review-2023/',
                  },
                  {
                    label: 'Demand Gen Report',
                    url: 'https://www.demandgenreport.com/industry-news/linkedin-releases-ai-assisted-intelligence-features/8097/',
                  },
                ],
              },
              {
                level: 'h2',
                heading: 'Full case study',
                type: 'case-study',
                body: 'This presentation contains confidential work and is password protected. Please contact me to request access.',
                contactEmail: 'chengchangqian@gmail.com',
                contactSubject: 'Request case study access',
                ctaLabel: 'View case study',
                url: 'https://www.figma.com/proto/GVEm7Ukm5xElVtbLONnTZF/Job-Application-2023?node-id=2025-76203&viewport=423%2C44%2C0.06&t=aQEkCYbPg0xyGLla-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2025%3A76203&page-id=2025%3A69897',
              },
            ],
          },
        },

        // ── Configurable checkout ─────────────────────────────────────────────
        {
          id: 'project-configurable-checkout',
          type: 'page',
          label: 'Configurable checkout',
          span: [2, 1],
          tone: 'base',
          image: '/images/projects/configurable-checkout-hero.png',
          content: {
            type: 'project',
            heroImage: '/images/projects/configurable-checkout-hero.png',
            tagline: "Design vision and strategy to unify LinkedIn's checkout experience",
            year: '2023',
            role: 'Lead designer',
            timeline: 'May 2023 - Aug. 2023',
            team: '1 designer and 1 researcher',
            tools: 'Figma',
            tags: ['Platform', 'Checkout', 'Design system', 'LinkedIn'],
            overview: "Configurable Checkout explored a unified foundation for LinkedIn's checkout experience. The vision used flexible, reusable components to support different product needs while creating a more consistent purchasing experience across the ecosystem.",
            sections: [
              {
                level: 'h2',
                heading: 'My contributions',
                body: "• Strategy: I helped the team align by visualizing and presenting a complex strategy to cross-functional stakeholders, enabling a clearer product roadmap for LinkedIn's online self-serve transformation.\n• Design system: I created a custom design library aligned with LinkedIn's global design system and tailored to checkout and payment management experiences.\n• Coordination: I collaborated with multiple LinkedIn product teams to create a unified checkout experience while allowing each team to configure the experience for its needs.",
              },
              {
                level: 'h2',
                heading: 'Full case study',
                type: 'case-study',
                body: 'This presentation contains confidential work and is password protected. Please contact me to request access.',
                contactEmail: 'chengchangqian@gmail.com',
                contactSubject: 'Request case study access',
                ctaLabel: 'View case study',
                url: 'https://www.figma.com/proto/GVEm7Ukm5xElVtbLONnTZF/Job-Application-2023?node-id=2025-73172&viewport=343%2C302%2C0.06&t=t6kwMM2xmCmroRAQ-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2025%3A73172&page-id=2025%3A69897',
              },
            ],
          },
        },

        // ── LinkedIn Design Challenge ────────────────────────────
        {
          id: 'project-linkedin-ask',
          type: 'page',
          label: 'LinkedIn Design Challenge',
          span: [1, 1],
          tone: 'base',
          image: '/images/projects/linkedin-ask.jpg',
          content: {
            type: 'project',
            heroImage: '/images/projects/linkedin-ask-hero.jpg',
            tagline: 'Overcome the barriers for novice contributors to share on LinkedIn',
            year: '2019',
            role: 'UX designer, UX researcher and prototyper',
            timeline: 'Jan. 17, 2019 - Jan. 21, 2019 (5 Days)',
            team: 'Solo Project',
            tools: 'Figma, Sketch, Adobe Photoshop, ScreenFlow',
            tags: ['Mobile', 'Social', 'UX Research'],
            sections: [
              {
                level: 'h2',
                heading: 'Design Prompt',
                body: 'LinkedIn enables professionals to be more productive and successful by helping them stay informed and build meaningful relationships. A productive content ecosystem relies on a healthy balance of content contributors and consumers that share and learn knowledge about their industries, careers and professional interests. For many members, however, it feels scary or risky to contribute to the platform since their actions are tied to their professional identities.\n\nTask: Design an experience that helps novice contributors overcome the barriers to sharing.',
                type: 'split',
                mediaType: 'lottie',
                src: '/animations/projects/linkedin-task.json',
                caption: 'Novice contributors overcoming the barriers to sharing',
              },
              {
                level: 'h2',
                heading: 'Final Design',
                type: 'video',
                src: 'https://player.vimeo.com/video/390843638?quality=1080p',
              },
              {
                type: 'gallery',
                carousel: true,
                aspectRatio: '3/4',
                images: [
                  { id: 'li-screen1', src: '/images/projects/linkedin-ask-screen1.jpg', caption: 'Screen 1' },
                  { id: 'li-screen2', src: '/images/projects/linkedin-ask-screen2.jpg', caption: 'Screen 2' },
                  { id: 'li-screen3', src: '/images/projects/linkedin-ask-screen3.jpg', caption: 'Screen 3' },
                  { id: 'li-screen4', src: '/images/projects/linkedin-ask-screen4.jpg', caption: 'Screen 4' },
                ],
              },
              {
                level: 'h2',
                heading: 'Design Process',
                body: 'My design process consist of:\n\n• Empathise: Gain an empathic understanding of the problem I am trying to solve.\n• Define: Synthesize information in the Empathise phase in order to define the core problems in human-centric ways.\n• Ideate: Start generating design ideas.\n• Prototype: Scope down the design ideas and explore the best possible solution for the problem.\n• Test: Evaluate solution in Prototype phase. The results generated are often used to redefine the problem, inform the understanding of the users, and refine the problem solutions.',
                type: 'image',
                id: 'li-design-process',
                src: '/images/projects/linkedin-ask-design-process.jpg',
                caption: 'My design process: Empathise → Define → Ideate → Prototype',
              },
              { level: 'h2', heading: 'Empathise' },
              {
                heading: 'Questions',
                body: 'I started decoding the design prompt by asking a few questions below. These questions can help me clarify the area that I want to gather insights from in the user research.',
                type: 'image',
                id: 'li-questions',
                src: '/images/projects/linkedin-ask-questions.png',
                caption: 'Initial research questions',
              },
              {
                heading: 'User Survey',
                body: 'Based on my initial questions and thoughts on why users consume or contribute on LinkedIn, I designed a 13 questions user survey, and received 22 valid responses. The survey is sent to a wide variety of LinkedIn users.\n\nOnly 22.7% users rarely (less than once a month) consume LinkedIn Feeds (Read, like, comment, and share), and everyone have consumed Linked Feeds before.\n\nOn the other hand, 81.8% of users rarely or never post LinkedIn Feeds. So these users fit perfectly as my target users, novice contributors, who have consumed content on LinkedIn but not contributing contents.\n\nThe survey is aiming for giving a general understanding of my target users, novice contributor, and learning their barriers to sharing contents on LinkedIn. Below are my survey results:',
              },
              {
                heading: 'Survey Findings',
                type: 'accordion',
                body: '77.3% of users consume content but only only 18.2% post content. Novice contributor takes up a huge portion of LinkedIn users.\n\nAmong those who consume or post LinkedIn feeds, more users use LinkedIn on mobile.',
                items: [
                  {
                    heading: 'Top reasons users want to consume Feeds are:',
                    body: '• Learning interesting industry articles or news.\n• Learning my connections\' latest updates.',
                  },
                  {
                    heading: 'Top pain points users don\'t want to consume Feeds are:',
                    body: '• Feeds are not relevant to me\n• Too many advertisements.\n• I am not interested in consuming feeds.',
                  },
                  {
                    heading: 'Top contents users post on LinkedIn are:',
                    body: '• Personal professional updates.\n• Interesting articles or news',
                  },
                  {
                    heading: 'Top reasons users want to post Feeds are:',
                    body: '• Helping my career development.\n• Building up my professional reputation.',
                  },
                  {
                    heading: 'Top pain points users don\'t want to post Feeds are:',
                    body: "• I am afraid people will judge me.\n• The posts tie to my professional identities.\n• I don't know what to post.",
                  },
                ],
              },
              {
                type: 'gallery',
                carousel: true,
                aspectRatio: '4/3',
                images: [
                  { id: 'li-q1',  src: '/images/projects/linkedin-ask-q1.jpg',  caption: 'Q1' },
                  { id: 'li-q2',  src: '/images/projects/linkedin-ask-q2.jpg',  caption: 'Q2' },
                  { id: 'li-q3',  src: '/images/projects/linkedin-ask-q3.jpg',  caption: 'Q3' },
                  { id: 'li-q4',  src: '/images/projects/linkedin-ask-q4.jpg',  caption: 'Q4' },
                  { id: 'li-q5',  src: '/images/projects/linkedin-ask-q5.jpg',  caption: 'Q5' },
                  { id: 'li-q6',  src: '/images/projects/linkedin-ask-q6.jpg',  caption: 'Q6' },
                  { id: 'li-q7',  src: '/images/projects/linkedin-ask-q7.jpg',  caption: 'Q7' },
                  { id: 'li-q8',  src: '/images/projects/linkedin-ask-q8.jpg',  caption: 'Q8' },
                  { id: 'li-q9',  src: '/images/projects/linkedin-ask-q9.jpg',  caption: 'Q9' },
                  { id: 'li-q10', src: '/images/projects/linkedin-ask-q10.jpg', caption: 'Q10' },
                  { id: 'li-q11', src: '/images/projects/linkedin-ask-q11.jpg', caption: 'Q11' },
                  { id: 'li-q12', src: '/images/projects/linkedin-ask-q12.jpg', caption: 'Q12' },
                ],
              },
              {
                heading: 'User Interviews',
                body: 'Having all the survey results, I recruited 3 users from the survey to conduct more in-depth user interviews through Google Hangouts. These users all fall into the group of novice contributor, but they have different concerns and pain points.\n\nThese user interviews will help me gather insights that I missed from the survey, for example, what are the reasons behind their barriers to share content? What could encourage them to contribute more? What kind of feeds will bring true value to them.',
              },
              {
                type: 'image',
                id: 'li-interview',
                src: '/images/projects/linkedin-ask-interview.jpg',
                caption: 'User interview sessions via Google Hangouts',
              },
              {
                body: 'Below are highlights of what they are saying, names and avatars are faked for privacy.',
                type: 'image',
                id: 'li-interview-highlight',
                src: '/images/projects/linkedin-ask-interview-highlight.jpg',
                caption: 'User interview highlights',
              },
              { level: 'h2', heading: 'Define' },
              {
                heading: 'Affnity Diagram',
                body: "I created an affinity diagram based on all my survey and interview data to organize and visualize my key insights.\n\nThe core reason that users don't post on Linkedin can be broke into 4 different pressures:\n\n• Pressure from limited information.\n• Pressure to express myself.\n• Pressure of professional identity.\n• Pressure from social networking.\n\nThe first two pressure come from internal and the latter two come from external.\n\nThere are three primary reasons that user want to become contributor:\n\n• Gain knowledge\n• Build connection\n• Career development\n\nPressure from limited information and pressure to express myself are connected with gain knowledge, pressure of professional identity are related to career development, and finally pressure from social networking is linked with build connection.",
                type: 'image',
                id: 'li-affinity',
                src: '/images/projects/linkedin-ask-affinity.jpg',
                caption: 'Affinity diagram — all survey and interview data organized into key insights',
              },
              {
                heading: 'Personas',
                body: "Combined with these 4 pressures and 3 reasons, I created a persona, that can better tell the story, let's meet Annie.",
                type: 'image',
                id: 'li-persona',
                src: '/images/projects/linkedin-ask-persona.jpg',
                caption: 'Persona — Annie, the novice LinkedIn contributor',
              },
              {
                heading: 'Design Goal',
                body: 'Equipped with the persona and all my research insights, below is my design goal that I want to achieve to help break the barriers for novice contributors.',
                type: 'design-goal',
                id: 'li-design-goal',
                src: '/images/projects/linkedin-ask-design-goal.jpg',
                caption: 'Design goal framework',
              },
              { level: 'h2', heading: 'Ideate' },
              {
                heading: 'Hook Model',
                body: 'Before I start to brainstorm and ideate solutions, this typical user generate content problem in a social platform reminds of a book that I have read before, "Hooked: How to Build Habit-Forming Products" by Nil Eyal.\n\nIn the book, Nil introduced the hook model, this model describes how businesses can fundamentally change behavior within their users, and create day-to-day habits around their products.\n\nThe hook model contains 4 part:\n\n• Trigger: This is either external, (something that queues an action), or internal, (a subconscious urge that happens when the user is browsing through the product itself).\n• Action: Something that happens when the user expects a reward.\n• Variable reward: The reward for the user changes on context, but provides an opportunity for the user to be hooked.\n• Investment: By mixing the three previous elements, the user now has the ability to feed back into the network to make it part of their routine.\n\nI think hook model could be very helpful when I am brainstorming ideas, because I am trying to establish a routine behavior (contribute contents) for the novice contributors.\n\nSo to put his model in our design problem\'s context.\n\n• There are appropriate entry points for users to log in Linkedin, and become the consumer of existing contents.\n• User feel interesting and has the intention to creating contents.\n• Users try to post contents on LinkedIn and receive all kinds of positive rewards/feedback.\n• Users have great fulfillment and keep creating content to contribute to the platform.',
                type: 'image',
                id: 'li-hook',
                src: '/images/projects/linkedin-ask-hook.jpg',
                caption: 'Hook Model applied to our design problem',
              },
              {
                heading: 'Brainstorming',
                body: 'Taking my design goal in mind along with the hook model, I started to ask HMW questions for ideation.',
              },
              {
                type: 'gallery',
                images: [
                  { id: 'li-hmw1', src: '/images/projects/linkedin-ask-hmw1.jpg', caption: 'HMW questions — round 1' },
                  { id: 'li-hmw2', src: '/images/projects/linkedin-ask-hmw2.jpg', caption: 'HMW questions — round 2' },
                ],
              },
              {
                body: 'After analyzing pros and cons for all ideas, I found out there are two ideas that keep popping up in almost all the HMW categories. I want to combine 2 ideas and bring them to life:\n\n• LinkedIn Ask: A new section to help users ask and answer questions within specific industry/topics/interests. LinkedIn Ask will becomes a new place to generate contents that greatly reduce all pressures from novice contributors, and help them connect talents, gain knowledge and build up professional reputation at the same time.\n• Topics: A new feature within LinkedIn Ask to help users tailor their questions to their specific interests/industry/topics. So when users are reading through the questions, they will feel very organized and relevant, this will trigger users to contribute more valuable, relevant and high quality questions/answers on LinkedIn Ask, also Topics can help users control the visibility of the questions when posting.',
              },
              {
                heading: 'Low Fidelity Sketches & Wireframes',
                body: 'I started sketching out key screens that covers the the above features. The screens can be further broke into 6 categories:\n\n• Onboarding.\n• In-app guides.\n• Topics\n• Questions\n• Ask a question.\n• Connecting with people in LinkedIn Ask.',
              },
              {
                type: 'gallery',
                images: [
                  { id: 'li-sketch1', src: '/images/projects/linkedin-ask-sketch1.jpg', caption: 'Sketch explorations — set 1' },
                  { id: 'li-sketch2', src: '/images/projects/linkedin-ask-sketch2.jpg', caption: 'Sketch explorations — set 2' },
                  { id: 'li-sketch3', src: '/images/projects/linkedin-ask-sketch3.jpg', caption: 'Sketch explorations — set 3' },
                ],
              },
              {
                heading: 'User Flow',
                body: 'I also created user flow for LinkedIn Ask, illustrating how users interact through different screens, and also how this can tie back to our design goal.',
                type: 'image',
                id: 'li-userflow',
                src: '/images/projects/linkedin-ask-userflow.jpg',
                caption: 'LinkedIn Ask user flow',
              },
              { level: 'h2', heading: 'Prototype' },
              {
                heading: 'Hi-Fi Prototype',
                body: 'Annie is an entry-level UX designer with two years of experience. She wants to grow her expertise, build her professional reputation, and eventually join a larger company.\n\nWhile browsing LinkedIn on mobile, Annie discovers LinkedIn Ask, a place to ask and answer questions by topic. After choosing Design, Technology, and UX Research, she follows Figma, reads relevant discussions, and anonymously asks, “What are some good learning materials to get started with Figma?” The topic is added automatically, making posting feel simple and low-risk.\n\nBy contributing to topic-based conversations and connecting with knowledgeable members, Annie can learn, build relationships, and strengthen her professional profile.',
                type: 'video',
                src: 'https://player.vimeo.com/video/390843638?quality=1080p',
              },
              {
                type: 'image',
                id: 'li-allscreens',
                src: '/images/projects/linkedin-ask-allscreens.jpg',
                caption: 'LinkedIn Ask — all screens overview',
              },
              {
                level: 'h2',
                heading: 'Future Work',
                body: 'Because of the time limitation, I don\'t have time to conduct proper user testing sessions, user testing could help me keep refining my design and there are still lots of areas that need me think through.\n\n• How to control the quality of the questions and answers?\n• How to deal with the scalability problem, when questions and answers reach a huge number?\n• How to calculate users\' reputation based on this system. Do we need a formula, a gamification system? Is the reward valuable enough to let users get hooked into our platform.\n• I didn\'t solve the problems of original feeds, I am planning to let users get used to this new positive feedback loop of contributing contents before applying this pattern back to LinkedIn\'s original feeds.',
              },
              {
                level: 'h2',
                heading: "What I've Learned",
                body: "This is overall an exciting, exhausted but fully valuable experience, it is always fun to enjoy the entire end-to-end design journey and see how I gradually reach my design goal. Below are a few thing that I learned throughout the process:\n\n• Failed to plan is plan to fail, I can't finished this project without proper planning when I started, please see my timeline for this project below.\n• I would like to add a link to an online scheduling tool to the last question of my survey in the future, I think this could save tons of time that I wasted recruiting for user interviews.\n• How to encourage users to constantly generate high-quality content is eternally a hard problem to solve, the key is the empathy to learn novice contributors' pain points and truly understand what brings value to them.",
                type: 'image',
                id: 'li-timeline',
                src: '/images/projects/linkedin-ask-timeline.jpg',
                caption: '5-day design sprint timeline',
              },
            ],
          },
        },

        // ── Scenario Listing ──────────────────────────────────────────────────
        {
          id: 'project-scenario',
          type: 'page',
          label: 'Scenario Listing',
          span: [1, 1],
          tone: 'base',
          image: '/images/projects/scenario.jpg',
          content: {
            type: 'project',
            heroImage: '/images/projects/scenario-hero.jpg',
            tagline: 'Rethinking how to find and organize Scenarios in MMM app.',
            year: '2017',
            role: 'UX designer and prototyper',
            timeline: 'Mar. 2017 - Jun. 2017',
            team: '2 Product managers, 4 front-end and back-end engineers, and me',
            tools: 'Sketch, Figma, Principle, InVision, Adobe Illustrator',
            tags: ['Enterprise', 'B2B SaaS', 'Data'],
            sections: [
              {
                level: 'h2',
                heading: 'What is MMM?',
                body: 'MMM (Marketing Mix Modeling) is an important technique in Marketing Analytics, It helps know which marketing channels contribute to your business outcomes. Refine campaigns on the fly and use predictive insights to see how changes to your plan will impact results.\n\nNeustar MMM is a collaborative analytics application born based on this technique. It uses interactive and forward-looking custom models to predict outcomes based on marketing and non-marketing business drivers.\n\nUsers can use this application to:\n\n• Review business performance\n• Create Quarterly and Annual marketing plans\n• Answer Ad Hoc questions',
              },
              {
                level: 'h2',
                heading: 'What is Scenario Listing?',
                body: "Plan and optimize is the core feature for Neustar MMM platform, users can use the Plan & Optimize area to create scenarios and test potential outcomes of marketing decisions or review Neustar MMM's optimization recommendations.\n\nScenarios are the basic building blocks for plan and optimize, A scenario is basically a set of assumptions about the marketing and non-marketing drivers of your business. Those drivers include marketing spends, cost assumptions, and control variables. Because it contains so much information, it is always a headache to quickly find and organize scenarios in the right way.",
                type: 'image',
                id: 'sc-mmm',
                src: '/images/projects/scenario-mmm.jpg',
                caption: 'Neustar MMM — Plan & Optimize overview',
              },
              {
                body: 'Scenario listing page is the primary navigation for the plan & optimize area. As the designer for this project. I am asked to rethink how our users interact with Scenarios in their daily workflow and how to make finding, organizing and creating Scenarios like a breeze.',
              },
              {
                level: 'h2',
                heading: 'Who Am I Designed For?',
                body: 'So the first question, who are the major personas in this story? To answer this question, the design team interviewed both internal TPMs (Technical product mangers) and external client users, we observed how they use our products, understood their day to day workflow and how they interact with people in different roles, then we consolidated all the findings into 3 personas that can best represent the users that use our MMM application.',
              },
              {
                level: 'h2',
                heading: "Let's Meet Jill, Liz and Pete",
              },
              {
                heading: 'Jill',
                type: 'split',
                mediaType: 'image',
                id: 'sc-jill',
                src: '/images/projects/scenario-jill.png',
                caption: 'Jill — CMO',
                body: 'Jill is the CMO of the company, she wants to maximize corporate profits and efficiency by leveraging their corporate data with the best tools.\n\nShe uses MMM because she wants to get a pulse of marketing performance and impact on business, set high level budget and easily test hypotheses, get notified on opportunities and risks, and understand what other business drivers impact business.',
              },
              {
                heading: 'Liz',
                type: 'split',
                mediaType: 'image',
                mediaSide: 'left',
                id: 'sc-liz',
                src: '/images/projects/scenario-liz.png',
                caption: 'Liz — Director of Marketing Analytics & Insights',
                body: "Liz is the director of marketing analytics & insights under Jill. She manage spend across multiple channels and need plan budget allocation on a month-to-month basis.\n\nShe uses MMM to react to business requests from peers and managers, identify optimization opportunities, understand what's working and what's not working cross channels, understand how to respond to certain circumstances and develop compelling business cases to drive decision making manage team work.",
              },
              {
                heading: 'Pete',
                type: 'split',
                mediaType: 'image',
                id: 'sc-pete',
                src: '/images/projects/scenario-pete.jpg',
                caption: 'Pete — Manager of Marketing Insights',
                body: 'Pete is the manager of marketing insights, he works under Jill and manages only one channel. He needs to provide measurement & insight regarding marketing campaigns, and provides recommendations on how to best optimize marketing investments.\n\nHe uses MMM to produce quality analysis in a rapid fashion, manage analysis in one location and mandate from Jill.',
              },
              {
                level: 'h2',
                heading: "Pete's Challenge",
                body: "So, Jill oversees the entire business strategy, Liz manages across channels and plan budget allocation, and Pete responds to ad hoc requests from various stakeholders.\n\nApparently, Pete is the one who does all the tactical work, and Scenario Listing page will benefit him the most.\n\nHis challenges is difficult to manage, understand and remember Scenarios. He doesn't know what are changes to the Scenarios and key insights. It is hard for him to manage, organize Scenarios to quickly develop large scale analysis, and it is also very hard to analyze results and gather insights which are his primary tasks using MMM throughout the day.",
              },
              {
                level: 'h2',
                heading: 'What Problems Are They Facing?',
                body: 'After I have a better understanding of the goal and the key persona, then I target all the pain points they have. I used FullStory in addition to capture all the sessions they navigate in the current scenario listing page and observe when and where they face challenges.',
                type: 'image',
                id: 'sc-oldpage',
                src: '/images/projects/scenario-oldpage.jpg',
                caption: 'Current Scenario Listing page — before redesign',
              },
              {
                heading: 'Pain Point 1:',
                body: 'Users rarely interact with the charts on the right side, which takes up two thirds of the page, it is originally designed to help compare multiple scenarios and view the impact of business changes.',
                type: 'split',
                mediaType: 'image',
                id: 'sc-pain1',
                src: '/images/projects/scenario-pain1.jpg',
              },
              {
                heading: 'Pain Point 2:',
                body: 'Users keep scrolling rather than searching, finding a scenario they want to find generally takes a long time',
                type: 'split',
                mediaType: 'image',
                mediaSide: 'left',
                id: 'sc-pain2',
                src: '/images/projects/scenario-pain2.jpg',
              },
              {
                heading: 'Pain Point 3:',
                body: 'All the metadata for the scenarios is grouped in limited space, in the UI it doesn’t show what each field means and very often the metadata for different scenarios could be very similar, so users need to spend a lot of time to browse through the list.',
                type: 'split',
                mediaType: 'image',
                id: 'sc-pain3',
                src: '/images/projects/scenario-pain3.jpg',
              },
              {
                heading: 'Pain Point 4:',
                body: 'The scenarios is grouped into three sections (my scenarios, current plan & recommendations, shared scenarios), which are limited. Users generally want more flexible way to organize scenarios in their own way. And they need to scroll down if the scenarios they want access is in the sections down in the list.',
                type: 'split',
                mediaType: 'image',
                mediaSide: 'left',
                id: 'sc-pain4',
                src: '/images/projects/scenario-pain4.jpg',
              },
              {
                heading: 'Pain Point 5:',
                body: 'There are too many exit points on this page and in different styles (New scenarios, constraints, view detailed results, edit scenarios), users spend lots of time hovering over those links and buttons and hesitate to click on them because they are not sure what page that will lead to.',
                type: 'split',
                mediaType: 'image',
                id: 'sc-pain5',
                src: '/images/projects/scenario-pain5.jpg',
              },
              {
                level: 'h2',
                heading: 'What Should Scenario Look Like?',
                body: 'It is easy that we want to fit in all information related to the Scenarios on this page, but then it will be no different than a huge spreadsheet. Showing just sufficient amount of information and providing a good visual hierarchy will be the key for this project.\n\nSo how to determine what information I should show for each scenario? One finding I found during the observation is users generally put the most important and distinctive information in the scenario name, so that it can help them quickly find scenarios in the current UI.\n\nSo I collected scenario names from all clients to learn what information they care the most in the scenarios and how many scenarios they need to organize.',
              },
              {
                type: 'gallery',
                images: [
                  { id: 'sc-json',   src: '/images/projects/scenario-json.jpg',   caption: 'Scenario names from all clients' },
                  { id: 'sc-client', src: '/images/projects/scenario-client.jpg', caption: 'Client analysis' },
                ],
              },
              {
                body: 'Then I try out lots of different layouts based on this list and focus on the visual hierarchy of the scenario. You can see the evolvement of the layouts.',
                type: 'image',
                id: 'sc-structure',
                src: '/images/projects/scenario-structure.jpg',
                caption: 'Layout evolution — from sketch to structure',
              },
              {
                level: 'h2',
                heading: 'Introducing the New Scenario Listing Page',
              },
              {
                heading: 'Easy to Organize',
                body: 'The new listing page giving you the flexible to organize Scenarios in your own way, you can create folders and assign scenarios to those folders.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382706253?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                heading: 'Clean Visual Hierarchy',
                body: 'The new layout for scenario are very easy to consume, information are placed in a good information hierarchy that makes it easy to scan.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382717355?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                heading: 'Less is More',
                body: 'Secondary information like actions and calculation status are hidden by default, you can reveal those information when hover over the scenarios card and calculation status icons.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382717716?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                heading: 'No More Scroll, Just Search',
                body: 'The new smart search function, covers all metadata for your scenarios, you can easily search keywords like scenario or folder name, scenario type, creator name etc to find the scenarios you want. Search results are categorized into two fields, folders and scenarios.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382718226?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                level: 'h2',
                heading: 'Keep It Consistent',
                body: 'The style for the scenario listing page is based on the style guide I created for the MMM application to keep the app, elements, and components consistent, organized and available to the team at all times.',
              },
              {
                type: 'gallery',
                carousel: true,
                aspectRatio: '16/9',
                images: [
                  { id: 'sc-ds-space-inset',  src: '/images/projects/scenario-ds-space-inset.png',  caption: 'Space — Inset' },
                  { id: 'sc-ds-space-stack',  src: '/images/projects/scenario-ds-space-stack.png',  caption: 'Space — Stack & Inline' },
                  { id: 'sc-ds-color',        src: '/images/projects/scenario-ds-color.png',        caption: 'Color' },
                  { id: 'sc-ds-typography',   src: '/images/projects/scenario-ds-typography.png',   caption: 'Typography' },
                  { id: 'sc-ds-forms',        src: '/images/projects/scenario-ds-forms.png',        caption: 'Forms' },
                  { id: 'sc-ds-dropdowns',    src: '/images/projects/scenario-ds-dropdowns.png',    caption: 'Dropdowns' },
                  { id: 'sc-ds-buttons',      src: '/images/projects/scenario-ds-buttons.png',      caption: 'Buttons' },
                  { id: 'sc-ds-table',        src: '/images/projects/scenario-ds-table.png',        caption: 'Table' },
                  { id: 'sc-ds-notif',        src: '/images/projects/scenario-ds-notifications.png', caption: 'Notifications' },
                  { id: 'sc-ds-icons',        src: '/images/projects/scenario-ds-icons.png',        caption: 'Icons' },
                ],
              },
              {
                level: 'h2',
                heading: 'Outcome and Impact',
                type: 'metrics',
                items: [
                  { value: '420',       label: 'Total visitors' },
                  { value: '180',       label: 'Total accounts' },
                  { value: '31,385',    label: 'Total page views' },
                  { value: '11m 34s',   label: 'Average daily time per user' },
                ],
                body: 'This page became the most frequently used page across the entire MMM app. Clients say this is the most intuitive feature among all feature updates. This page became the navigation hub for the entire application. For year 2019 across all clients (Jan.1, 2019 - Dec 31, 2019):',
              },
              {
                level: 'h2',
                heading: "What I've Learned",
                body: "It is important to find the primary users I am designing for, especially for 2B products. Most of the time, the users I am selling to may not be the users that use our products daily. I found the primary users that will use Scenario Listing by conducting lots of contextual inquiries and observing how users interact with Scenarios using customers experience tracking tool, Fullstory.\n\nI designed a new way to help our users organize and digest information from Scenarios. I minimized the extraneous cognitive load of our users through following ways:\n\n• Only exposing the information they need to retrieve for making a decision.\n• Limiting the available options on this page.\n• Taking into consideration of visual and content simplicity the whole time.\n\nI kept iterating my design by conducting user testing and running design critique sessions. These sessions helped me made design decisions with confidence. In addition, they helped me on track of my design goals in my entire design journey.",
              },
            ],
          },
        },

        // ── Lighthouse ────────────────────────────────────────────────────────
        {
          id: 'project-lighthouse',
          type: 'page',
          label: 'Lighthouse',
          span: [1, 1],
          tone: 'base',
          image: '/images/projects/lighthouse.jpg',
          content: {
            type: 'project',
            heroImage: '/images/projects/lighthouse-hero.jpg',
            tagline: 'Perfecting tool for data collection and validation.',
            year: '2018',
            role: 'UX designer and prototyper',
            timeline: 'Mar. 2018 - Aug. 2018',
            team: '1 Product managers, 4 front-end and back-end engineers, 2 data strategists, and me',
            tools: 'Sketch, Principle, InVision Studio',
            tags: ['Enterprise', 'Data', 'B2B'],
            sections: [
              {
                level: 'h2',
                heading: 'What is Lighthouse?',
                body: 'Through a couple of rounds of iterations. I redesigned a tool, so called Lighthouse, to help our clients submit better quality of data and have a better understanding of the data collection and validation process in the data on-boarding.',
              },
              {
                level: 'h2',
                heading: 'Why We Need Lighthouse?',
                body: 'At Neustar, to build the most accurate and effective attribution models, it’s important to capture as many events as possible that our customer has with their brand. So it is very important to pull in data from many different sources to paint a highly accurate picture of our users’ customers’ journeys.',
                type: 'image',
                id: 'lh-intro-journey',
                src: '/images/projects/lighthouse-intro-journey.gif',
                caption: 'The complexity of a client\'s data journey — many sources, many gaps',
              },
              {
                body: 'So, our data team needs a tool to help bridge the gap between what our clients can provide and what we expect to receive. This also contributes to our end goal of automating the entire process and greatly improve our efficiency in collecting data and shorten the on-boarding time for our clients.\n\nAs the UX designer for this project, I am responsible to redesign the whole experience of data collection and data validation.',
              },
              {
                level: 'h2',
                heading: 'Who Am I Designed For?',
                body: 'Our data strategist who expect to receive high quality of data coming from our clients and validate the data so that they can pass the data to modelers.\n\nOur clients who expect to have a portal to send all their data easily and fast, so that they can have a short period of time of deployment and start using our marketing analysis tools as soon as possible.',
              },
              {
                level: 'h2',
                heading: 'What Problems Are They Facing?',
                body: 'I interviewed 5 data strategists in our data team, each have worked with multiple clients and frequently communicated with them. I wanted to understand why our current app and process impede our clients from submitting good quality of data we could use and how the daily communication goes between them and the clients. I consolidated all the findings into a few pain points below:',
              },
              {
                type: 'gallery',
                images: [
                  { id: 'lh-pain-email1', src: '/images/projects/lighthouse-pain-email1.jpg', caption: 'Email chains for data requests' },
                  { id: 'lh-pain-email2', src: '/images/projects/lighthouse-pain-email2.jpg', caption: 'More email back-and-forth' },
                  { id: 'lh-pain-email3', src: '/images/projects/lighthouse-pain-email3.jpg', caption: 'Manual coordination' },
                  { id: 'lh-pain-excel', src: '/images/projects/lighthouse-pain-excel.jpg',  caption: 'Excel-based data exchange' },
                ],
              },
              {
                heading: 'Pain Point 1:',
                body: "Our current tool is just a glorified FTP, clients simply asked for white glove service after they submitted the files. Clients didn't participate in the data collection process. Our data strategists need to proactively request data, solve data issues and track the data collection progress with clients using emails, which are very time consuming.",
                type: 'split',
                mediaType: 'lottie',
                mediaGroup: 'pain-point',
                src: '/animations/projects/lighthouse-bubble.json',
                caption: 'Time-consuming manual communication',
              },
              {
                heading: 'Pain Point 2:',
                body: "Our clients don't know what data we expect to receive.",
                type: 'split',
                mediaType: 'lottie',
                mediaGroup: 'pain-point',
                mediaSide: 'left',
                src: '/animations/projects/lighthouse-data.json',
                caption: 'Unclear data expectations',
              },
              {
                heading: 'Pain Point 3:',
                body: "Our clients don't know what is happening with their data when it is in data collection.",
                type: 'split',
                mediaType: 'lottie',
                mediaGroup: 'pain-point',
                src: '/animations/projects/lighthouse-management.json',
                caption: 'Limited visibility into data collection',
              },
              {
                heading: 'Pain Point 4:',
                body: 'Normally, we have a tight schedule, the process is very time sensitive.',
                type: 'split',
                mediaType: 'lottie',
                mediaGroup: 'pain-point',
                mediaSide: 'left',
                src: '/animations/projects/lighthouse-time.json',
                caption: 'A time-sensitive process',
              },
              {
                level: 'h2',
                heading: 'Main Focuses',
                body: 'Before jumping to design, I decided to focus on three main points. This will ensure the design scope to achieve a viable and consistent design.',
              },
              {
                heading: 'Design Goal',
                type: 'design-goal',
                body: 'My goal of the design is to provide our clients an interactive way of uploading and validating data.',
              },
              {
                body: 'This new flow empowers them easily track their uploading progress, submit better data and understand what is happening with their data when it is in the system.',
              },
              {
                type: 'columns',
                items: [
                  {
                    id: 'lh-transparent',
                    heading: 'Be Transparent',
                    body: 'It is very important to let our users know where they are in the data collection process, how good is the data, if there are issues, how can they solve them.',
                    image: '/images/projects/lighthouse-transparent.png',
                    caption: 'Be Transparent',
                  },
                  {
                    id: 'lh-effective',
                    heading: 'Be Effective',
                    body: 'Because the data collection process is time sensitive, this tool should allow users to submit all of their data in an effective way.',
                    image: '/images/projects/lighthouse-effective.png',
                    caption: 'Be Effective',
                  },
                  {
                    id: 'lh-delightful',
                    heading: 'Be Delightful',
                    body: 'The data collection process could be cumbersome, if we invite our clients to participate in this process, it is important to make the whole experience fun and easy to follow.',
                    image: '/images/projects/lighthouse-delightful.png',
                    caption: 'Be Delightful',
                  },
                ],
              },
              {
                body: 'In order to improve transparency to the user, I should let clients know which set of data they can upload or download. Also clients should know whether the data collecting in progress? For which period? By when they are expected to submit all the data? When they are uploading, it should be easy for them to understand how much work is still left and which files need to resubmit. And finally when they are done with uploading, I should clearly show they have completed which portion of the data collection.\n\nIn order to make the tool more effective, I should allow users to submit multiple files at the same time. Give them a very clear structure to manage their files. Also the entire flow should be very straight forward, easy to follow and quick.\n\nIn order to make the tool more delightful, the copy should be easy to understand, general visual style could be playful.',
              },
              {
                level: 'h2',
                heading: 'Data Collection',
                body: 'After equipped with user research, I am confident to start the design process. There are two phases in the uploading process, data collection and data validation.\n\nFirst, I started designing user flows for data collection phase. I organized the data files into a three-layer structure including dashboard, folders, and files/sheets.\n\nThe user flow below illustrates how users upload files across these three layers, and how it helps users to upload and manage their data files effectively.',
                type: 'image',
                id: 'lh-userflow',
                src: '/images/projects/lighthouse-userflow.png',
                caption: 'Data collection user flow — three-layer structure',
              },
              {
                body: 'After having a holistic picture in mind, let’s take a deep look into key design changes for data collection phase.',
              },
              {
                level: 'h2',
                heading: 'Dashboard',
                type: 'video',
                src: 'https://player.vimeo.com/video/382720540?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                type: 'comparison',
                before: { id: 'lh-dash-old', src: '/images/projects/lighthouse-dash-old.jpg', label: 'Before' },
                after:  { id: 'lh-dash-new', src: '/images/projects/lighthouse-dash-new.jpg', label: 'After' },
              },
              {
                body: "In the current design, it is very hard to keep track of the progress of the data collection. Users don’t know which files they didn't upload in which folders and there is only one progress bar at the top of the page that is not informative to the users.\n\nKey Changes:\n\n• Added a card on top of the page reporting the current data collection progress, including number of days till the end of data collection, folders that are in progress collecting data and folders that have completed data collection.\n• Remove requested and received date columns, instead, added a new column showing the collecting status of the folders.\n• Not only show how many files within the folders, but also show files that have issues.\n• Added searching function, so it is easy to find folders when there are too many of them.\n• Added a notification panel to notify users about all the recent changes, issues that need to solve and data collection progress.",
              },
              {
                level: 'h2',
                heading: 'Upload Flow',
                type: 'video',
                src: 'https://player.vimeo.com/video/382820051?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                type: 'comparison',
                before: { id: 'lh-upload-old', src: '/images/projects/lighthouse-upload-old.jpg', label: 'Before' },
                after:  { id: 'lh-upload-new', src: '/images/projects/lighthouse-upload-new.jpg', label: 'After' },
              },
              {
                body: 'Current uploading process is like ftp, users can only use the tool to download previously uploaded files and upload new files. The new design is a completely revamped flow involve assigning meta-data.\n\nKey Changes:\n\n• The new flow is a guided flow that welcome users to upload files and assign meta-data.\n• Users can upload multiple files, if the spreadsheet contains multiple sheets, users can choose which ones they want to upload.',
              },
              {
                level: 'h2',
                heading: 'Folder View',
                type: 'video',
                src: 'https://player.vimeo.com/video/382819989?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                type: 'comparison',
                before: { id: 'lh-folder-old', src: '/images/projects/lighthouse-upload-old.jpg', label: 'Before' },
                after:  { id: 'lh-folder-new', src: '/images/projects/lighthouse-folder-new.jpg', label: 'After' },
              },
              {
                body: 'Currently, there is no folder views, there is only one modal per folder that allow you to upload and download files. The new design includes a completely new page for folders, where users can manage their files and track their uploading status of files within that folder.\n\nKey Changes:\n\n• A new page for managing files within folders, users can click the file name to have a closer look at the files, reviewing the results or fixing data issues.\n• Add a column to show the status of uploading files, for example, data accepted, irregular values etc.\n• Users can close the folder if they think the collection process for this folder is completed. This will be reflected in the dashboard.',
              },
              {
                level: 'h2',
                heading: 'Data Validation',
                body: 'The second phase for uploading process is data validation.\n\nAfter users successfully uploading all their data, they want to\n\n• validate their data to see how good their data is\n• explore data in any aggregation level to help discover data issues.\n• quickly fix common data issues by reuploading the file\n• know the progress of solving data issues.\n• reach out to our data specialists if the issues cannot be solved on their end.\n• have a good communications with data specialist throughout the process.\n\nThe user flow below illustrates the general interactions between our data specialist and clients, and how the new flow can help streamline the communications and solve data issues faster.',
                type: 'image',
                id: 'lh-flow-validation',
                src: '/images/projects/lighthouse-flow-validation.jpg',
                caption: 'Data validation UX flow — client and data specialist interactions',
              },
              {
                body: 'Again, let’s take a deep look into key design changes for data validation phase.',
              },
              {
                level: 'h2',
                heading: 'Data Validation Flow',
                type: 'video',
                src: 'https://player.vimeo.com/video/382820023?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
                body: 'In the new design, I introduced a new data validation flow after files have been uploaded. Users can quickly solve common data issues.\n\nUsers can check if the headers for the data spreadsheet is as expected, are there any missing headers or headers that have been assigned incorrectly. Users can also check if the data types are wrong, what are the expected data format and what are the issues about the current data.\n\nThen users can fix the data file by reuploading that file again or send the file to our data specialist for help. Below is the user flow for reuploading.',
              },
              {
                type: 'image',
                id: 'lh-flow-reupload',
                src: '/images/projects/lighthouse-flow-reupload.jpg',
                caption: 'Reupload flow after validation issues are detected',
              },
              {
                level: 'h2',
                heading: 'Validation Report Dashboard',
                type: 'video',
                src: 'https://player.vimeo.com/video/383185433?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                type: 'comparison',
                before: { id: 'lh-val-old', src: '/images/projects/lighthouse-validation-old.jpg', label: 'Before' },
                after:  { id: 'lh-val-new', src: '/images/projects/lighthouse-validation-new.jpg', label: 'After' },
              },
              {
                body: 'Validation reports are generated after data collection to help users explore data from any perspective so as to find discrepancy and outliers in data. Users can start conversation with our data specialist in all reports.\n\nCurrently, the reports dashboard does not help users track the status of solving issues in validation reports. Also users need to click into each report to view the up to date conversions. So users have no context of the data issues and cannot easily access to them.\n\nKey Changes:\n\n• Added scorecard on the right side, including pending conversation, reports that need review and reports that have signed off, in consistent with the data collection dashboard, these metrics help users on track of their data validation progress.\n• Added a new column showing the status of the reports. So it is very easy to tell what reports still need review.\n• Show all conversations when users click on one report, resolved conversations are hidden by default so users only need to work on pending conversations. They can access to the conversation with one click.',
              },
              {
                level: 'h2',
                heading: 'Conversations',
                type: 'video',
                src: 'https://player.vimeo.com/video/383194655?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                type: 'comparison',
                before: { id: 'lh-conv-old', src: '/images/projects/lighthouse-conv-old.jpg', label: 'Before' },
                after:  { id: 'lh-conv-new', src: '/images/projects/lighthouse-conv-new.jpg', label: 'After' },
              },
              {
                body: 'Currently, the comments dropdown overlap the report, so users cannot review the report and write down the comment at the same time, also the metrics panel on the left side takes up too much horizontal space, users cannot immediately get on the report when they come to this page.\n\nKey Changes:\n\n• Combine metrics panel with comments into one, since users will only either tweak metrics or write comments.\n• Move report to the left and put panels on the right side, so users can focus on report when they come to this page.\n• Make it easy to add a snapshot of the current report and share it with others, this can help users provide a context for the data issues in the conversation and get answer faster.',
                type: 'image',
                id: 'lh-flow-conversation',
                src: '/images/projects/lighthouse-flow-conversation.jpg',
                caption: 'Conversation UX flow — snapshot and collaboration',
              },
              {
                level: 'h2',
                heading: 'Email Templates',
                body: 'Finally, In addition to all the design changes, I design a set of email templates to help notify users about\n\n• the data collection that is in progress.\n• pending conversations.\n• newly published reports that need review.\n• reports that get signed off and conversations that get resolved.\n\nThese emails serve as the entry points for the users to keep track of their data collection and validation progress. It helps increase user engagement with the app and facilitate the communications between users and data specialists. Examples are shown below.',
              },
              {
                type: 'gallery',
                images: [
                  { id: 'lh-email1', src: '/images/projects/lighthouse-email1.jpg', caption: 'Reminder to sign off' },
                  { id: 'lh-email2', src: '/images/projects/lighthouse-email2.jpg', caption: 'Reminder for data collection' },
                  { id: 'lh-email3', src: '/images/projects/lighthouse-email3.jpg', caption: 'Reminder for sign-off on pending report' },
                  { id: 'lh-email4', src: '/images/projects/lighthouse-email4.jpg', caption: 'Reply in conversation' },
                ],
              },
              {
                level: 'h2',
                heading: 'Outcome',
                body: 'Unfortunately, with some key members leaving the team, and shifting priority for the year of 2019, this project was put on hold, but the good news is this project has been rebooted by the end of 2019, and I have been working with all the talented people on the team to move this project forward.',
                type: 'split',
                mediaType: 'lottie',
                src: '/animations/projects/lighthouse-complete.json',
                caption: 'Completing the redesigned workflow',
              },
              {
                level: 'h2',
                heading: "What I've Learned",
                body: '• It is important to set up design goal before dive into the design and prototype phases, this can help the design on track and help me make decisions that contribute to the goals during iterations.\n• Before starting the redesign process, it is important to ask why we want to conduct the redesign, also a redesign can run the gamut from a visual refresh to a complete user experience overhaul, if it requires a complete overhaul, I will be responsible for understanding every single piece of information that must go into the redesign and how that information fits together.\n• Moreover, for a redesign, it is important to improve upon the prior design while avoiding radical changes that may confuse the existing users.',
              },
            ],
          },
        },

        // ── Dream Hatcher ─────────────────────────────────────────────────────
        // Hidden — not deleted. Remove this /* */ wrapper to bring it back.
        /*
        {
          id: 'project-dreamhatcher',
          type: 'page',
          label: 'Dream Hatcher',
          span: [1, 1],
          tone: 'base',
          image: '/images/projects/dreamhatcher.jpg',
          content: {
            type: 'project',
            heroImage: null,
            tagline: "Sharing hard-to-realize dreams and getting suggestions in a collaborative Q&A community",
            year: '2013',
            role: 'Team lead, UX designer, UX researcher and prototyper',
            timeline: 'Sep 2013 – Jan 2014',
            team: 'Kan Yu, Xiaoyu Ji, Hengjuan Qian, Jun Zhang, and me',
            tools: 'Adobe Photoshop, Adobe Illustrator, Balsamiq Wireframes, Axure',
            tags: ['Student Project', 'UX Research', 'Community'],
            sections: [
              {
                level: 'h2',
                heading: 'What is Dream Hatcher?',
                body: "DreamHatcher is a collaborative Q&A e-community where people can share dreams they can't realize on their own and receive professional suggestions on specific questions.\n\nThe platform helps solve the problem that people are too shy to share their hard-to-realize dreams, and facilitates communication between people who share similar dreams.\n\nThe crowdsourcing approach makes DreamHatcher a better knowledge management system, so people can access solutions quickly and achieve dreams collaboratively. This was a project for the CHI 2013 Student Design Competition.",
              },
              {
                level: 'h2',
                heading: 'Initial Survey',
                body: "In our initial survey, we raised 15 questions classified by three key points: general questions about dreams, questions about dream sharing, and questions about contributing to others' dreams. The survey had 199 successful respondents, and we gathered a few valuable findings:\n\n• People tend to choose the option that takes less effort in helping others fulfill their dreams — encouragement and knowledge sharing rather than sharing workload or donating money.\n• More than half of people want to share their dreams with others.\n• Over 90% of people want to help others achieve their dreams — more people want to help than to share their own.\n• Compared to people who want to frequently update their dreams, more people prefer to browse others' dreams.\n• More people value the process of helping others than the final achievement.\n• Sometimes, people don't know where to start with their own dreams.",
                type: 'image',
                id: 'dh-design-process',
                src: '/images/projects/dreamhatcher-design-process.jpg',
                caption: 'Initial survey findings',
              },
              {
                level: 'h2',
                heading: 'Contextual Inquiry',
                body: '"I\'d like to share my dreams with others because I want to seek good solutions."\n\n"I\'d like to give suggestions to people who want to be a tennis player."\n\n"I wish I could seek useful professional knowledge on this platform and adopt advice from others."\n\n"I feel happy when I offer help to others."\n\n"I think my dream might inspire other users."',
              },
              {
                level: 'h2',
                heading: 'Affinity Wall',
                body: "Based on 288 affinity notes collected from six interviews, we created an affinity wall. Findings led to many design ideas for our platform, and also informed our personas.\n\nFinding 1 — Dream sharing: Some people are open to sharing different types of dreams with tags. Sharing dreams can inspire other people, seek suggestions, mitigate loneliness, and find matches. Dreams are subjective and mostly long-term; the excitement of fulfilling a dream can motivate the dreamer.\n\nFinding 2 — Checking & Notifications: Some people prefer to receive notifications for their dreams and suggestions, but won't update dreams except in certain circumstances — such as when other users have demands or dreams need refining.\n\nFinding 3 — Suggestions: Common interests and knowledge, friendship, inner happiness, and the desire to help others are primary motivations for providing suggestions. Some people prefer selecting practical suggestions themselves, giving positive feedback but refusing offensive suggestions.\n\nFinding 4 — Platform Features: The system should be entertaining but also professional, and should let users search for interesting ideas. Some people don't care whether the person they help knows their identity, as long as the system doesn't expose it. Some prefer face-to-face elements for intimacy and instant feedback, but don't trust a Wikipedia-style format for searching.",
                type: 'image',
                id: 'dh-affinity',
                src: '/images/projects/dreamhatcher-affinity-wall.jpg',
                caption: 'Affinity wall — 288 notes from six interviews',
              },
              {
                level: 'h2',
                heading: 'Behavioral Map',
                body: 'We created a behavioral map to better understand patterns among our interviewees. We identified ten high-level behavioral variables that guided our final design. Based on results from our contextual inquiry, we placed each interviewee along a spectrum for each variable — two major clusters of behavior directly led to our two personas.',
                type: 'image',
                id: 'dh-behavioral-map',
                src: '/images/projects/dreamhatcher-behavioral-map.jpg',
                caption: 'Behavioral map — ten variables across interviewees',
              },
              {
                heading: 'Personas',
                type: 'image',
                id: 'dh-persona',
                src: '/images/projects/dreamhatcher-persona.jpg',
                caption: 'Personas derived from the behavioral map',
              },
              {
                level: 'h2',
                heading: 'Design Journey',
                body: 'We drew design inspiration from several goal-sharing and troubleshooting websites, such as Quora, WikiHow, and Kickstarter — we wanted a platform where users could post their dreams and adopt suggestions from others, sharing professional knowledge and skills.\n\nWe started with 12 sketches for brainstorming, then narrowed down to 5 ideas for further exploration, which led to low-fi, mid-fi, and high-fi prototypes.',
              },
              {
                type: 'gallery',
                images: [
                  { id: 'dh-screen1', src: '/images/projects/dreamhatcher-screen1.png', caption: 'Prototype screens — set 1' },
                  { id: 'dh-screen2', src: '/images/projects/dreamhatcher-screen2.png', caption: 'Prototype screens — set 2' },
                  { id: 'dh-screen3', src: '/images/projects/dreamhatcher-screen3.png', caption: 'Prototype screens — set 3' },
                  { id: 'dh-screen4', src: '/images/projects/dreamhatcher-screen4.png', caption: 'Prototype screens — set 4' },
                ],
              },
              {
                level: 'h2',
                heading: 'Prototype',
                body: 'A walkthrough video for the mid-fi prototype.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382821353?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
              },
              {
                type: 'image',
                id: 'dh-prototype',
                src: '/images/projects/dreamhatcher-prototype.jpg',
                caption: 'Prototype walkthrough',
              },
              {
                level: 'h2',
                heading: 'Usability Testing',
                body: 'In order to revise our prototypes iteratively, we conducted usability testing to evaluate the platform\'s feasibility, functionality, and interface design. We took participants\' reflections into consideration and applied several adjustments:\n\n"I want to know more details about other users, like education background and life experience, so I can communicate with them easily."\n\n"The platform is functional basically but it could be more straightforward."\n\n"It is hard to distinguish comments from suggestions."\n\n"The background color of the platform should be lighter, to better match the theme of dream sharing."\n\n"The questions edited by users clarify the barriers of realizing a specific dream."',
              },
              {
                level: 'h2',
                heading: 'Future Work',
                body: "We plan to expand our target users by integrating online and offline activities. Further studies on people's motivation for sharing their wisdom could help encourage more high-quality suggestions. Improving our discovery feature to recommend good dreams to a particular user is also worth exploring.\n\nOverall, we believe DreamHatcher can not only help people clarify the process of achieving their dreams, but also satisfy the need for self-actualization.",
              },
            ],
          },
        },
        */

        // ── Neustar Academy ───────────────────────────────────────────────────
        {
          id: 'project-neustar-academy',
          type: 'page',
          label: 'Neustar Academy',
          span: [1, 1],
          tone: 'base',
          image: '/images/projects/neustar-academy.jpg',
          content: {
            type: 'project',
            heroImage: '/images/projects/neustar-academy-hero.jpg',
            tagline: 'Creating digital training courses for Neustar products.',
            year: '2018',
            role: 'Motion Graphic Designer, Cameraman, Video Editor, UX Designer',
            timeline: 'Nov. 2018 - Present',
            team: '1 Design lead, 2 content strategist, and me',
            tools: 'Sketch, Figma, Principle, After Effects, Premiere Pro, ScreenFlow',
            sections: [
              {
                level: 'h2',
                heading: 'What is Neustar Academy?',
                body: 'Marketing analytics is a field that requires lots of experience and knowledge, even through we can make the UI of our application as intuitive as possible, we have constantly received feedback from internal teams and external clients that they don’t know how to interpret reports, create plans based on their ad hoc questions or don’t know how to solve their business questions and get insights using our powerful tools.\n\nWe want to make tackling marketing analytics problems using our tools more accessible to everyone, and make the learning experience more than just user guide and screenshots.\n\nThat’s how we decided to create a series of course and make them as easy to consume as possible. This project is called Neustar Academy',
              },
              {
                level: 'h2',
                heading: 'List of Courses We Produce',
                body: '• Multi-Touch Attribution Essentials\n• Marketing Mix Modeling Essentials\n• Neustar Academy Creator Orientation',
              },
              {
                level: 'h2',
                heading: 'Design Goals',
                type: 'design-goal',
                body: 'As the UX designer and the motion designer for this project, I am asked to produces high quality courses with unified visual representation, provide a smooth learning experience for learners both internally and externally and gather feedback so we can keep improving and producing more courses.',
              },
              {
                level: 'h2',
                heading: 'Who Am I Designed For?',
                body: '• All internal users in marketing solution team who want to be trained and have a better understanding of our marketing analytics solutions and products.\n• All clients who want to learn more and want to have more hands on our products.',
              },
              {
                level: 'h2',
                heading: 'On Camera Shooting',
                body: 'We recruit 4 experts for MTA and 7 experts for MMM to be the teachers and narrators for the courses, they lending their expertise, voice and time to the course and bring diversity to the courses. I am responsible for all sessions of camera shooting and voice recording.',
                type: 'gallery',
                images: [
                  { id: 'na-cam1', src: '/images/projects/na-camera-1.jpg', caption: 'On-camera recording session' },
                  { id: 'na-cam2', src: '/images/projects/na-camera-2.jpg', caption: 'Expert narration setup' },
                  { id: 'na-cam3', src: '/images/projects/na-camera-3.jpg', caption: 'Studio lighting and framing' },
                  { id: 'na-cam4', src: '/images/projects/na-camera-4.jpg', caption: 'Recording in progress' },
                ],
              },
              {
                level: 'h2',
                heading: 'Unified Motion Graphics Templates',
                body: 'I first design mockups in Sketch, then I created all motion graphics elements in Adobe After Effects. Finally, I assembled all elements in Screenflow as a video template.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382823615?quality=1080p&autoplay=1&loop=1&autopause=0&muted=1',
              },
              {
                heading: 'Color Palette',
                body: 'I want to bring dynamic and vibrant feeling to this course, so I used different shade of the same color with fast transition to achieve the result.',
                type: 'image',
                id: 'na-motion',
                src: '/images/projects/na-motion-template.png',
                caption: 'Color palette system',
              },
              {
                heading: 'Explanatory Custom Animation',
                body: 'I created explanatory animations to convey complicated marketing analytics concepts. Based on the script, I first drew storyboards and then recreated the animations in AE/Principle to bring them to life.',
                type: 'video',
                src: 'https://player.vimeo.com/video/382822855?quality=1080p&autoplay=1&loop=1&autopause=0&muted=1',
              },
              {
                heading: 'Cover Images',
                body: 'I also created a template in Sketch to generate cover images for different courses.',
                type: 'image',
                id: 'na-ss1',
                src: '/images/projects/na-screenshots-1.png',
                caption: 'Cover image template',
              },
              {
                heading: 'PowerPoint Slides Template',
                body: 'I designed a deck contains slides teachers can use to create their content with a unified style, for example, titles, numbered lists, bulleted lists, definitions, etc.',
                type: 'image',
                id: 'na-ss2',
                src: '/images/projects/na-screenshots-2.png',
                caption: 'PowerPoint slides template',
              },
              {
                level: 'h2',
                heading: 'Putting Everything Together',
                body: 'With the help of the unified style guide and templates I created, we then assembled all the contents and crafted the course in a cloud-hosted learning management system called Talentlms.\n\nThe courses are divided into sections, for each section, it contains video tutorials and quizzes.',
                type: 'image',
                id: 'na-courses',
                src: '/images/projects/na-courses.png',
                caption: 'Course catalog in TalentLMS',
              },
              {
                level: 'h2',
                heading: 'Keep Learners in the Loop',
                body: 'We created surveys at the end of our courses, so we can constantly getting feedback from our learners and keep improving our courses.\n\nFor MTA Essential course, we received 276 valid responses and for MMM Essential course, we received 122 valid responses.',
              },
              {
                // Survey questions as accordion rows; each opens to its chart. Values are
                // [MTA, MMM] % per rating 1–5, transcribed exactly from the original
                // na-chart-*.jpg images (kept in public/, no longer referenced).
                id: 'na-survey',
                heading: 'Survey results',
                type: 'accordion',
                items: [
                  {
                    heading: 'How helpful was the course in getting you the information you need?',
                    chart: {
                      caption: 'Survey results — overall helpfulness',
                      low: 'Not Helpful at All', high: 'Very Helpful',
                      series: ['Multi-Touch Attribution Essentials', 'Marketing Mix Modeling Essentials'],
                      values: [[0, 0], [0, 1], [9, 16], [37, 37], [53, 47]],
                    },
                  },
                  {
                    heading: 'On a scale of 1 to 5, how much do the on-camera shots of the narrators?',
                    chart: {
                      caption: 'Survey results — on-camera narrators',
                      low: "Doesn't matter", high: 'key to my experience',
                      series: ['Multi-Touch Attribution Essentials', 'Marketing Mix Modeling Essentials'],
                      values: [[15, 21], [12, 14], [30, 28], [25, 19], [19, 18]],
                    },
                  },
                  {
                    heading: 'On a scale of 1 to 5, where 1 is too short and 5 is too long, how would you rate the length of these tutorial videos?',
                    chart: {
                      caption: 'Survey results — video length',
                      low: 'Too short', high: 'Too long',
                      series: ['Multi-Touch Attribution Essentials', 'Marketing Mix Modeling Essentials'],
                      values: [[1, 1], [5, 6], [80, 76], [12, 14], [2, 2]],
                    },
                  },
                ],
              },
              {
                heading: 'What was your favorite part of the course?',
                type: 'message-bubbles',
                items: [
                  { text: '“Short, concise quizzes. Variety of videos and narrators.”' },
                  { text: '“Using a "real" example helped me understand how I could apply it to my own data.”' },
                  { text: '“Bite sized information. Easy to follow. Good mix of lesson, demo and quiz. Nice engagement for on-demand training.”' },
                  { text: '“Going through each report. Understanding the functionality and how it would be beneficial to the client marketing team.”' },
                ],
              },
              {
                level: 'h2',
                heading: 'Outcome and Impact',
                type: 'metrics',
                items: [
                  { value: '8',                  label: 'Active courses' },
                  { value: '1413',               label: 'Active users' },
                  { value: '8,751',              label: 'Course assignments' },
                  { value: '1,106',              label: 'Completed courses' },
                  { value: '9m 4d', label: 'Total training time' },
                ],
                body: 'We launch the first Neustar Academy course, Multi-Touch Attribution Essentials on July 26th, 2018, now we have:\n\nAnd these numbers have been increasing since the first day of release.',
              },
            ],
          },
        },

      ],
    },

    // ── Row 2 ──────────────────────────────────────────────────────────────────
    {
      id: 'process',
      type: 'page',
      label: 'Process',
      illustration: 'process',
      span: [1, 1],
      tone: 'base',
      // Scroll-driven "Double Diamond → Bet · Loop · Settle" story. Copy was
      // agreed with Chengchang from the AI-Native Design Process write-up;
      // ProcessStory renders it with the pinned ProcessDiagram.
      content: {
        type: 'process',
        eyebrow: 'Process',
        headline: "Making got cheaper. Judgment didn't.",
        subline: "AI doesn't make the Double Diamond obsolete. It changes the premise, so I've reshaped my process around what stays human: judgment.",
        steps: [
          { id: 'classic',    title: 'The classic way', body: 'The Double Diamond assumes making is expensive. So teams understand and define the problem before building anything, then narrow down twice, at Define and at Deliver, handing deliverables from phase to phase.' },
          { id: 'changed',    title: 'What changed',    body: "AI changes that. Divergence, going wide (research, options, variants, prototypes), is now nearly free. Convergence, narrowing down (deciding what's worth solving and what's right), is not. So the process reshapes around what's still hard: deciding." },
          { id: 'bet',        title: 'Bet',             body: "My process still starts by defining the problem, but as a bet: a hypothesis, not a conclusion. It states what I believe the problem is, why, and what evidence would change my mind. The first diamond still exists; it's just shorter. Skipping it is the AI-era trap: when making is cheap, it's tempting to start generating options immediately, and iterate very fast in the wrong direction." },
          { id: 'loop',       title: 'Loop',            body: "Then I iterate in small, fast loops. Each loop is an asymmetric diamond: divergence is wide and nearly free; convergence is narrow and takes judgment. Early loops build to learn: prototypes test the bet itself, asking whether this is the right problem. Later loops build to ship: once the bet holds up, prototypes refine how the solution works. That's why each loop is narrower than the last." },
          { id: 'route',      title: 'Route',           body: "Each loop produces a lot of feedback, and most of it is noise. This is where AI helps convergence: it doesn't decide, it routes. Every piece goes to one of three places:\n• Noise: it changes neither how it's built nor whether it's the right problem, so it fades out.\n• How it's built: execution issues go back into the next loop.\n• Right problem?: direction signals come down to me.\n\nAlong the way, it marks what repeats across loops, what conflicts, and what lacks evidence." },
          { id: 'settle',     title: 'Settle',          body: "I decide which direction signals to keep. Each one gets one of three calls:\n• Settle: it repeats across loops, or user research confirms it. Only these settle into direction.\n• Test next: it looks right but lacks evidence, so it goes back into the next loop.\n• Drop: it doesn't hold up.\n\nOnce settled, direction guides the loops that follow, so moving fast doesn't mean drifting." },
          { id: 'difference', title: 'The difference',  body: "In the Double Diamond, convergence is an event: it happens at Define and at Deliver. In an AI-native process, it's continuous: a little settles in every loop, and direction builds up over time." },
        ],
        closing: {
          line: 'AI makes divergence nearly free, and convergence better informed. The decision stays human.',
          tagline: 'Start with a bet. Loop fast. Let direction settle.',
        },
      },
    },
    {
      id: 'build',
      type: 'grid',
      label: 'Build',
      illustration: 'build',
      span: [1, 1],
      tone: 'base',
      items: [
        // Each page opens a full-bleed iframe pointing at its own folder under
        // public/vibe/, named after the project (placeholders keep project-N). Drop a real site's built files (index.html + its own
        // relative assets) into that project's folder and it replaces the
        // placeholder — no code changes needed. Add an `image` (real screenshot)
        // once one exists to switch the tile to the Print & Visual-style
        // image-with-caption treatment; until then tone: 'base' keeps them
        // theme-responsive like every other plain tile.
        { id: 'vibe-1', type: 'page', label: 'Vibe Coding 1', span: [2, 1], tone: 'base', content: { type: 'embed', src: '/vibe/project-1/index.html', caption: 'Vibe Coding Project 1' } },
        { id: 'vibe-2', type: 'page', label: 'Brand 2.0 Arc & Seismic analysis', span: [1, 1], tone: 'base', illustration: 'brand-tokens', content: { type: 'embed', src: '/vibe/brand-2-arc-seismic-analysis/index.html', title: 'Brand 2.0 Arc & Seismic analysis', description: 'A typography and color analysis tool for Brand 2.0. Compare Seismic and Arc design tokens, explore CSS and Figma variable mappings across breakpoints, and match color swatches by Delta E accuracy.' } },
        { id: 'vibe-3', type: 'page', label: 'Product layout inspector', span: [1, 1], tone: 'base', illustration: 'layout-inspector', content: { type: 'embed', src: '/vibe/product-layout-inspector/index.html', title: 'Product layout inspector', description: 'A resizable canvas for testing layouts across breakpoints. Pick a breakpoint, drag the edges, or type a width, then hover or tap an element to inspect its margins and gutters.' } },
        { id: 'vibe-4', type: 'page', label: 'Design interview hub', span: [2, 1], tone: 'base', illustration: 'interview-journey', content: { type: 'embed', src: '/vibe/design-interview-hub/index.html', title: 'Design interview hub', description: 'An internal tool for design interviewers: pick the round and level to get the questions and the bar, compare levels, run a timed whiteboard session, and write the review with a Claude skill. All content shown is fictional example content modeled on the real internal rubric.' } },
        // Embeds the live client site (external src, no local folder). Never
        // name the client in copy; the iframe sends no referrer.
        { id: 'vibe-5', type: 'page', label: 'Construction company website', span: [2, 1], tone: 'base', illustration: 'construction-crane', content: { type: 'embed', src: 'https://pankuinc.com/', title: 'Construction company website', description: 'Designed and built in Framer, with a CMS and multilingual support.' } },
      ],
      gallery: true,
    },
    {
      id: 'craft',
      type: 'grid',
      label: 'Craft',
      illustration: 'craft',
      span: [1, 1],
      tone: 'base',
      items: [
        {
          id: 'craft-motion',
          type: 'grid',
          label: 'Motion & Animation',
          span: [2, 2],
          tone: 'base',
          image: '/images/craft/motion-cover.gif',
          previewFit: 'cover',
          gallery: true,
          items: [
            { id: 'motion-planet',    type: 'page', label: 'Planet Animation',      span: [2,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-4.gif',     content: { type: 'image', src: '/images/craft/motion-4.gif',     caption: 'Planet animation' } },
            { id: 'motion-alignment', type: 'page', label: 'Alignment Interaction', span: [1,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-1.gif',     content: { type: 'image', src: '/images/craft/motion-1.gif',     caption: 'Alignment interaction' } },
            { id: 'motion-swiping',   type: 'page', label: 'Cards Swiping',         span: [1,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-2.gif',     content: { type: 'image', src: '/images/craft/motion-2.gif',     caption: 'Cards swiping gesture' } },
            { id: 'motion-icons',     type: 'page', label: 'Icons Animation',       span: [1,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-3.gif',     content: { type: 'image', src: '/images/craft/motion-3.gif',     caption: 'Icons animation' } },
            { id: 'motion-smoke',     type: 'page', label: 'Smoke Trail',           span: [1,1], tone: 'image', bg: '#32254a', fit: 'contain', image: '/images/craft/motion-5.gif',     content: { type: 'image', src: '/images/craft/motion-5.gif',     caption: 'Smoke trail effect' } },
            { id: 'motion-city',      type: 'page', label: 'City Cards',            span: [2,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-7.gif',     content: { type: 'image', src: '/images/craft/motion-7.gif',     caption: 'City cards animation' } },
            { id: 'motion-text',      type: 'page', label: 'Text Alignment',        span: [1,1], tone: 'image', bg: '#2f2b41', fit: 'contain', image: '/images/craft/motion-6.gif',     content: { type: 'image', src: '/images/craft/motion-6.gif',     caption: 'Text alignment animation' } },
            { id: 'motion-3d',        type: 'page', label: '3D Text',               span: [1,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-8.gif',     content: { type: 'image', src: '/images/craft/motion-8.gif',     caption: '3D text animation' } },
            { id: 'motion-clock',    type: 'page', label: 'Clock',            span: [1,1], tone: 'image', bg: '#f8fbfb', fit: 'contain', image: '/images/craft/motion-clock.gif',   content: { type: 'image', src: '/images/craft/motion-clock.gif',   caption: 'Clock animation' } },
            { id: 'motion-loader',   type: 'page', label: 'Loader',           span: [1,1], tone: 'image', bg: '#ffffff', fit: 'contain', image: '/images/craft/motion-loader.gif',  content: { type: 'image', src: '/images/craft/motion-loader.gif',  caption: 'Loader animation' } },
            { id: 'motion-bubble',   type: 'page', label: 'Bubble',           span: [1,1], tone: 'image', bg: '#f1e4e5', fit: 'contain', image: '/images/craft/motion-bubble.gif',  content: { type: 'image', src: '/images/craft/motion-bubble.gif',  caption: 'Bubble animation' } },
            { id: 'motion-stepped',  type: 'page', label: 'Stepped Animation',span: [2,1], tone: 'image', bg: '#f2e8e8', fit: 'contain', image: '/images/craft/motion-stepped.gif', content: { type: 'image', src: '/images/craft/motion-stepped.gif', caption: 'Stepped animation' } },
            { id: 'motion-beaker',   type: 'page', label: 'Beaker',           span: [1,1], tone: 'image', bg: '#010101', fit: 'contain', image: '/images/craft/motion-beaker.gif',  content: { type: 'image', src: '/images/craft/motion-beaker.gif',  caption: 'Beaker animation' } },
            { id: 'motion-splash',   type: 'page', label: 'Splash Animation', span: [2,1], tone: 'image', bg: '#000101', fit: 'contain', image: '/images/craft/motion-splash.gif',  content: { type: 'image', src: '/images/craft/motion-splash.gif',  caption: 'Splash animation' } },
            { id: 'motion-break',    type: 'page', label: 'Break Text',       span: [2,1], tone: 'image', bg: '#000000', fit: 'contain', image: '/images/craft/motion-break.gif',   content: { type: 'image', src: '/images/craft/motion-break.gif',   caption: 'Break text animation' } },
          ],
        },
        {
          id: 'craft-print',
          type: 'grid',
          label: 'Print & Visual',
          span: [2, 1],
          tone: 'elevated',
          bg: 'var(--surface-1)',
          image: '/images/craft/print-poster.jpg',
          gallery: true,
          items: [
            { id: 'print-poster',   type: 'page', label: 'Poster',              span: [2,1], tone: 'image', bg: '#dadada', fit: 'contain', image: '/images/craft/print-poster.jpg',   content: { type: 'image', src: '/images/craft/print-poster.jpg',   caption: 'Poster' } },
            { id: 'print-bifold',   type: 'page', label: 'Bifold Design',       span: [1,1], tone: 'image', bg: 'linear-gradient(135deg, #dadada 0%, #cdcdcd 50%, #c1c1c1 100%)', previewBg: '#d0d0d0', fit: 'contain', image: '/images/craft/print-bifold.jpg',   content: { type: 'image', src: '/images/craft/print-bifold.jpg',   caption: 'Bifold design' } },
            { id: 'print-brochure', type: 'page', label: 'Brochure',            span: [1,1], tone: 'image', bg: '#e3e3e3', fit: 'contain', image: '/images/craft/print-brochure.jpg', content: { type: 'image', src: '/images/craft/print-brochure.jpg', caption: 'Brochure' } },
            { id: 'print-signing',  type: 'page', label: 'Signing Wall',        span: [2,1], tone: 'image', bg: 'linear-gradient(180deg, #f6f6f6 0%, #f2f2f2 65%, #eaeaea 100%)', previewBg: '#f2f2f2', fit: 'contain', image: '/images/craft/print-signing.jpg',  content: { type: 'image', src: '/images/craft/print-signing.jpg',  caption: 'Signing wall' } },
            { id: 'print-pantone',  type: 'page', label: 'Pantone Color Study', span: [1,1], tone: 'image', bg: '#000000', fit: 'contain', image: '/images/craft/print-pantone.jpg',  content: { type: 'image', src: '/images/craft/print-pantone.jpg',  caption: 'Pantone color project' } },
            { id: 'print-books',    type: 'page', label: 'House in the Book',   span: [1,1], tone: 'image', bg: '#000000', fit: 'contain', image: '/images/craft/print-books.jpg',    content: { type: 'image', src: '/images/craft/print-books.jpg',    caption: 'House in the Book' } },
            { id: 'illus-sunset',   type: 'page', label: 'Sunset Illustration', span: [2,1], tone: 'image', bg: '#f6fbfb', fit: 'contain', image: '/images/craft/illus-sunset.png',   content: { type: 'image', src: '/images/craft/illus-sunset.png',   caption: 'Sunset illustration' } },
            { id: 'illus-planet',   type: 'page', label: 'Planet Illustration', span: [1,1], tone: 'image', bg: '#fcdd56', fit: 'contain', image: '/images/craft/illus-planet.png',   content: { type: 'image', src: '/images/craft/illus-planet.png',   caption: 'Planet illustration' } },
            { id: 'print-switch',   type: 'page', label: 'Switch',             span: [1,1], tone: 'image', fit: 'contain', bgImage: '/images/craft/print-switch-bg.png', image: '/images/craft/print-switch.png', content: { type: 'image', src: '/images/craft/print-switch.png', caption: 'Switch design' } },
          ],
        },
        {
          id: 'craft-dataviz',
          type: 'page',
          label: 'Data Visualization',
          span: [2, 1],
          tone: 'image',
          image: '/images/projects/dataviz-hero.jpg',
          content: {
            type: 'project',
            heroImage: '/images/projects/dataviz-hero.jpg',
            tagline: 'Data visualizations designed and built for marketing analytics, network intelligence, and public datasets',
            year: '2013–2016',
            role: 'UX designer & front-end developer',
            timeline: '2013 – 2016',
            team: 'Solo projects',
            tools: 'HTML / CSS, Javascript, D3.js, Angular, jQuery',
            sections: [
              {
                level: 'h2',
                heading: 'Multi-Touch Attribution Recommendations',
                body: 'I designed and developed two fully customized data visualizations in Neustar Multi-Touch Attribution product using D3.js and AngularJS.\n\nThe first time series diagram can help our users get an overview of how well their marketing plan go by comparing projected revenue with no changes in their marketing plan and potential revenue if they were to apply all recommended changes.\n\nThe donut chart and table below shows the breakdown of top recommendations by channel. Users can see projected (current) spend versus recommended spend, and the potential revenue lift for each area, if they were to apply the recommended spend.',
              },
              {
                type: 'video',
                src: 'https://player.vimeo.com/video/382824779?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                level: 'h2',
                heading: "Oscar's Best Picture Nominees Analysis",
                body: "This project learns the characteristics and trends of Oscar Best-Picture movies.\n\nWe can find valuable insights from several tasks below:\n\n• Find how Oscar Best-Picture movies distribute in different genres.\n• Find which movie/genre is most profitable and popular.\n• Find the correlation among budget, gross, and rating.\n• Find the trend of movie rating, votes, gross, budget, and profit.",
                link: { url: 'http://sherlocq.github.io/oscar/', label: 'View Live Site' },
              },
              {
                type: 'video',
                src: 'https://player.vimeo.com/video/382824801?quality=2k&autoplay=1&loop=1&autopause=0&muted=1',
                aspectRatio: '1920/1397',
              },
              {
                level: 'h2',
                heading: 'Deepfield UX Engineer Intern',
                body: 'I worked as an UX Engineer intern at Deepfield (Ann Arbor, MI) during summer 2013, a great practical experience for quickly going through the design, development and evaluation cycle.\n\nMy job at Deepfield involves creating new data visualizations for the product and wrapping data visualizations into reusable and customizable UI components.',
              },
              {
                type: 'gallery',
                carousel: true,
                aspectRatio: '16/9',
                images: [
                  { id: 'dv-deepfield-1', src: '/images/craft/dv-deepfield-1.png', caption: 'Deepfield — network intelligence dashboard' },
                  { id: 'dv-deepfield-2', src: '/images/craft/dv-deepfield-2.png', caption: 'Deepfield — traffic analysis view' },
                  { id: 'dv-deepfield-3', src: '/images/craft/dv-deepfield-3.png', caption: 'Deepfield — anomaly detection' },
                  { id: 'dv-deepfield-4', src: '/images/craft/dv-deepfield-4.png', caption: 'Deepfield — flow visualization' },
                  { id: 'dv-deepfield-5', src: '/images/craft/dv-deepfield-5.png', caption: 'Deepfield — network traffic detail' },
                  { id: 'dv-deepfield-6', src: '/images/craft/dv-deepfield-6.png', caption: 'Deepfield — reusable visualization components' },
                ],
              },
              {
                level: 'h2',
                heading: 'Crash Finder',
                body: 'Crash Finder is a data visualization that can help people explore civil aviation accidents and selected incidents within the United States from 1962 to present based on locations, date, and injury severity.\n\nThis visualization can inform users about the change of safety of aviation throughout time and help them make the decision for a safer flight trip.',
                link: { url: 'https://sherlocq.github.io/crashfinder/', label: 'View Live Site' },
              },
              {
                type: 'gallery',
                carousel: true,
                aspectRatio: '16/9',
                images: [
                  { id: 'dv-crash-1', src: '/images/craft/dv-crash-1.jpg', caption: 'Crash Finder — U.S. aviation accidents explorer' },
                  { id: 'dv-crash-2', src: '/images/craft/dv-crash-2.jpg', caption: 'Crash Finder — accident detail view' },
                  { id: 'dv-crash-3', src: '/images/craft/dv-crash-3.jpg', caption: 'Crash Finder — timeline and severity filters' },
                  { id: 'dv-crash-4', src: '/images/craft/dv-crash-4.jpg', caption: 'Crash Finder — location-based accident analysis' },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'contact',
      type: 'page',
      label: 'Contact',
      illustration: 'contact',
      span: [1, 1],
      tone: 'base',
      content: {
        type: 'contact',
        email: 'chengchangqian@gmail.com',
        linkedin: 'https://linkedin.com/in/chengchangqian/',
      },
    },
  ],
};

export function getNodeByPath(root, path) {
  let node = root;
  for (const id of path) {
    if (!node.items) return null;
    node = node.items.find((n) => n.id === id);
    if (!node) return null;
  }
  return node;
}

export function getBreadcrumbs(root, path) {
  const crumbs = [{ id: null, label: root.label }];
  let node = root;
  for (const id of path) {
    if (!node.items) break;
    node = node.items.find((n) => n.id === id);
    if (!node) break;
    crumbs.push({ id: node.id, label: node.label });
  }
  return crumbs;
}
