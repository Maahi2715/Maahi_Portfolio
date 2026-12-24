/* Maahi Patel — Personal UI/UX Designer Portfolio data model (v2).
   Features EXACTLY FOUR real uploaded projects:
   1. MN Engineering – Mechanical Engineering Company Website
   2. Rangrez Cafe – Cafe Website
   3. Jobs – Job Search and Recruitment Platform
   4. TripMind – Travel Planning Product
   Zero fabricated research findings, metrics, statistics, or testimonials. */
(function () {
  var DATA_KEY = 'maahi_portfolio_data_v2';

  var DEFAULT_DATA = {
    profile: {
      name: 'Maahi Patel',
      title: 'Junior UI/UX Designer & Product Designer',
      heroHeadline: "Hey, I'm Maahi Patel. I design digital experiences that make life easier.",
      heroSub: "I'm a UI/UX designer passionate about turning complex problems into simple, intuitive and meaningful digital experiences.",
      availability: 'Open to junior roles, internships & freelance projects',
      location: '[Add City, Country]',
      email: 'your.email@example.com',
      linkedin: 'https://linkedin.com/in/your-handle',
      linkedinLabel: 'linkedin.com/in/your-handle',
      aboutIntro: "I'm Maahi Patel, an emerging UI/UX and product designer curious about how thoughtful structure, clear language, and joyful visual craft work together to make everyday digital products feel calmer and easier to use.",
      philosophy: 'Good design removes friction without stripping away personality. I focus on understanding the real human problem first, organizing information clearly, and adding just enough color and visual warmth so an interface feels welcoming.',
      approach: 'When approaching a new problem, I start by asking simple clarifying questions, sketching rough flows on paper, mapping structure in FigJam, and iterating quickly in Figma. I value honest feedback, accessibility, and small details that build user trust.',
      interests: [
        'Human-centered mobile & web interfaces',
        'Design systems & clean visual typography',
        'Accessibility & inclusive interaction patterns',
        'Editorial layouts & playful micro-interactions'
      ],
      careerGoals: 'I am looking to grow alongside a thoughtful design team or product studio where I can sharpen my UX research, systems thinking, and prototyping skills while shipping meaningful work that helps real people.',
      resumeEducation: '[Degree / Program Name] — [School / University] ([Year])',
      resumeExperience: '[Add internship, freelance, academic, or volunteer project experience here]',
      resumeSummary: 'Creative, curious, and detail-oriented junior UI/UX designer showcasing real web and mobile product design work across industrial engineering, hospitality, recruitment, and travel planning.'
    },

    categories: ['Web Design', 'Mobile App'],

    projects: [
      {
        slug: 'mn-engineering',
        num: '01',
        title: 'MN Engineering',
        subtitle: 'Mechanical Engineering Company Website',
        shortTitle: 'MN Engineering',
        category: 'Web Design',
        mockupType: 'browser',
        description: 'A single-page corporate website design for Maruti Nandan Engineering Works presenting machining capabilities, company story, industries served, real shop-floor photography, and an enquiry flow.',
        role: 'UI/UX Designer (editable)',
        tools: 'Figma · [Confirm other tools]',
        duration: '[Add duration]',
        year: '[Year]',
        accent: '#F26B1D',
        accentInk: '#202020',
        surface: '#EDF2F7',
        themeKey: 'mn',
        coverKey: 'mn-full',
        screens: [
          { key: 'mn-full', label: 'Full Website Layout', caption: 'Complete landing page architecture for Maruti Nandan Engineering Works, from hero banner through services, gallery, quality assurance, and enquiry form.' }
        ],
        details: {
          overview: 'Maruti Nandan Engineering Works (established in 2000 in Anand, Gujarat) needed a structured web presence to present its fabrication, turning, boring, and VMC machining capabilities alongside company background and direct enquiry details.',
          focusAreas: ['Website UX', 'Visual Identity', 'Navigation', 'Responsive Design', 'Information Architecture'],
          navItems: ['HOME', 'ABOUT', 'SERVICES', 'PHOTOS', 'CONTACT', 'Direct Phone & Email Bar'],
          servicesShown: [
            { title: 'Heavy Sheet Metal Fabrication', text: 'Structural and heavy-duty fabrication for machinery, equipment, and industrial projects.' },
            { title: 'Turning Job Work', text: 'Accurate turning operations for shafts, bushings, and precision-engineered components.' },
            { title: 'Boring Machine Job Work', text: 'Precision boring services for components requiring exact dimensions and finishing.' },
            { title: 'VMC Machining', text: 'Vertical Machining Center operations for precision manufacturing and customized engineering parts.' }
          ],
          iaSections: [
            { num: '01', title: 'Header & Quick Contact', note: 'Sticky top bar with orange MN monogram, 5 anchor links, clickable phone number, and email address.' },
            { num: '02', title: 'Industrial Split Hero', note: 'Three-panel machining photo backdrop establishing domain credibility immediately with clear headline and positioning subline.' },
            { num: '03', title: 'Core Services Grid', note: 'Four scannable white cards highlighting Heavy Fabrication, Turning, Boring, and VMC Machining.' },
            { num: '04', title: 'About, Vision, Mission & Values', note: 'Company founding context (2000) paired with bold orange circular icons for Vision, Mission, and Core Values.' },
            { num: '05', title: 'Why Choose Us & Industries', note: 'Six capability pillars plus a nine-sector industry list covering Industrial, Agriculture, Medical, Automobile, and Pumps & Valves.' },
            { num: '06', title: 'Image Gallery & Quality Assurance', note: '15 authentic workshop, team, and machined part photographs followed by a 4-point Quality Assurance checklist.' },
            { num: '07', title: 'Contact & Send Us an Enquiry', note: 'Two-column contact panel showing address, phone, email, hours (Mon–Sat, 9 AM–6 PM), and an inline enquiry form.' }
          ],
          palette: [
            { name: 'Industrial Navy', hex: '#0F2942' },
            { name: 'Safety Orange', hex: '#F26B1D' },
            { name: 'Cool Blueprint BG', hex: '#F4F7FA' },
            { name: 'Card White', hex: '#FFFFFF' }
          ],
          visualIdentity: 'The palette pairs trustworthy industrial navy headings and CTA button with high-visibility safety orange reserved for the MN mark, navigation highlights, and Vision/Mission/Core Values iconography. Soft rounded white cards float over a cool off-white canvas for clean visual rhythm across dense technical content.',
          navigationNote: 'A single horizontal bar connects all major sections via concise one-word labels (Home, About, Services, Photos, Contact) while keeping phone and email visible on the right so B2B buyers can reach out from any point.',
          responsivePlan: [
            '4-column Services grid collapses gracefully to 2 columns on tablet and 1 stacked column on mobile.',
            '3-column Why Choose Us cards and 5-column Image Gallery reflow into 2-column touch-friendly grids on smaller screens.',
            'Two-column Contact & Enquiry form stacks vertically on mobile with full-width tap inputs and direct tap-to-call phone link.',
            'Top contact phone/email utility condenses cleanly into the mobile navigation drawer.'
          ],
          editableNotes: [
            'Project duration, exact toolset, and whether this was built live or as a concept — update in the Customize drawer.',
            'Optional: add any real feedback received from the company team or stakeholders here.'
          ]
        }
      },
      {
        slug: 'rangrez-cafe',
        num: '02',
        title: 'Rangrez Cafe',
        subtitle: 'Cafe Website',
        shortTitle: 'Rangrez Cafe',
        category: 'Web Design',
        mockupType: 'trio-browser',
        description: 'A heritage-inspired cafe website design celebrating Indian folk artistry, artisan coffee, and traditional chai through an illustrated hero, categorized flavour menu, and visual brand story.',
        role: 'UI/UX Designer (editable)',
        tools: 'Figma · [Confirm other tools]',
        duration: '[Add duration]',
        year: '[Year]',
        accent: '#64233C',
        accentInk: '#F8F5EF',
        surface: '#F1E6D4',
        themeKey: 'rangrez',
        coverKey: 'rangrez-hero',
        screens: [
          { key: 'rangrez-hero', label: 'Home & Hero', caption: 'Landing screen pairing the bilingual रंगREZ Cafe wordmark, arched jharokha illustration, peacock & elephant motifs, and Explore Menu / Reserve actions.' },
          { key: 'rangrez-menu', label: 'A Palette of Flavours (Menu)', caption: 'Tabbed menu layout (Coffee, Chai, Food, Desserts) featuring Madhubani-inspired storytelling alongside priced signature brews with lotus dividers.' },
          { key: 'rangrez-story', label: 'Our Story', caption: 'Editorial split screen combining a multi-photo craft, textile, spice, and chai collage with the cafe narrative and vintage tea-stall imagery.' }
        ],
        details: {
          overview: 'Rangrez Cafe (रंगREZ Cafe) is a cultural cafe website design built around the tagline "Rooted in Tradition, Refined for Today." Across three linked views — Hero, Menu, and Our Story — the experience blends traditional Indian visual storytelling with clean, scannable web usability.',
          focusAreas: ['Website UX', 'Visual Identity', 'Navigation', 'Responsive Design', 'Information Architecture'],
          navItems: ['HOME', 'OUR STORY', 'MENU', 'EVENTS', 'Side Carousel Arrows'],
          menuPreview: [
            { name: 'Hazelnut Mocha', desc: 'Rich mocha with roasted hazelnut', price: '₹240' },
            { name: 'Kesar Latte', desc: 'Espresso with saffron-infused milk and pistachio', price: '₹250' },
            { name: 'Jaggery Cappuccino', desc: 'Cappuccino sweetened with organic jaggery', price: '₹230' },
            { name: 'Rose Cardamom Latte', desc: 'Creamy latte infused with rose and cardamom', price: '₹220' },
            { name: 'Filter Coffee', desc: 'Authentic South Indian filter coffee', price: '₹220' },
            { name: 'Cinnamon Mocha', desc: 'Espresso with chocolate and cinnamon', price: '₹240' }
          ],
          iaSections: [
            { num: '01', title: 'Landing Hero', note: 'Immediate brand expression with bilingual wordmark (रंगREZ Cafe), arched illustration frame, and two clear actions: Explore Menu and Reserve.' },
            { num: '02', title: 'A Palette of Flavours (Menu)', note: 'Horizontal category tabs (Coffee, Chai, Food, Desserts) organize offerings cleanly; left panel builds cultural context while right panel lists items and ₹ prices.' },
            { num: '03', title: 'Our Story', note: 'Asymmetric heritage collage paired with brand philosophy celebrating earthen kulhads, spices, textiles, and warm hospitality.' },
            { num: '04', title: 'Events (Nav Destination)', note: 'Listed in the primary navigation bar — ready to expand with cultural evenings, workshops, or reservation details.' }
          ],
          palette: [
            { name: 'Royal Plum', hex: '#64233C' },
            { name: 'Heritage Sage', hex: '#3D5E47' },
            { name: 'Warm Parchment', hex: '#EFE3CC' },
            { name: 'Antique Gold Accent', hex: '#B99862' }
          ],
          visualIdentity: 'Warm aged parchment replaces plain white to evoke handmade paper and vintage art prints. High-contrast plum serif typography drives display headlines and the bilingual रंगREZ wordmark, balanced by deep muted sage green for buttons, menu copy, and subtle botanical diamond dividers.',
          navigationNote: 'The top header keeps navigation calm with four core links (Home, Our Story, Menu, Events) anchored above a delicate diamond-marked hairline divider, reinforced by left/right side arrows and dot pagination for browsing through the story deck.',
          responsivePlan: [
            'Hero arch illustration scales proportionally above the Explore Menu and Reserve buttons on mobile, tucking ornamental side motifs gently behind.',
            'Menu view stacks the Coffee/Chai/Food/Desserts tab strip into a scrollable row, placing the lotus-divided drink list neatly beneath the inspiration block.',
            'Our Story collage reflows from 3 staggered columns into a compact 2-column gallery followed by legible body text.',
            'Ensure sufficient text contrast for muted prices and "Read more" links across textured parchment backgrounds.'
          ],
          editableNotes: [
            'Confirm whether Rangrez Cafe was a personal concept or client design, and add your exact project duration.',
            'Optional: upload additional screens for the Chai/Food/Desserts tabs, Events page, or Reserve modal anytime.'
          ]
        }
      },
      {
        slug: 'jobs',
        num: '03',
        title: 'Jobs',
        subtitle: 'Job Search and Recruitment Platform',
        shortTitle: 'Jobs App',
        category: 'Mobile App',
        mockupType: 'trio-phone',
        description: 'A mobile job discovery and application flow designed for entry-level developers to browse local roles, scan key details quickly, and jump into a simple application screen.',
        role: 'UI/UX Designer (editable)',
        tools: 'Figma · [Confirm other tools]',
        duration: '[Add duration]',
        year: '[Year]',
        accent: '#045930',
        accentInk: '#F8F5EF',
        surface: '#E4FBE2',
        themeKey: 'jobs',
        coverKey: 'jobs-list',
        screens: [
          { key: 'jobs-splash', label: '01. Welcome Screen', caption: 'Clean splash screen introducing the jobs.com two-tone green wordmark with a welcoming "hello, welcome!" greeting.' },
          { key: 'jobs-list', label: '02. Search & Discovery', caption: 'Developer-focused job feed with greeting header, rounded search input, and scannable cards listing company, city, type, phone contact, and salary range.' },
          { key: 'jobs-detail', label: '03. Role Detail & Apply', caption: 'Dedicated company view ("Developers Stop") summarizing role, required skills, experience level, work type, location, resume reminder, and prominent APPLY CTA.' }
        ],
        details: {
          overview: 'Jobs (jobs.com) is a mobile job discovery concept built around a straightforward three-step candidate journey: welcome, browse local developer roles, and apply with minimal friction.',
          focusAreas: ['User Problems', 'Job Discovery', 'Search Experience', 'Candidate Journeys', 'Application Flows'],
          userProblems: [
            'Entry-level developers often navigate cluttered job boards packed with tiny text and complex forms before seeing basic salary or location details.',
            'Key decision cues — city, full-time vs. internship, expected package, and direct contact info — are frequently buried deep inside listings.',
            'First-time applicants benefit from a friendly, calm interface that clearly states required skills and what to prepare (resume and portfolio) before clicking Apply.'
          ],
          sampleListings: [
            { company: 'Developers Stop', loc: 'Ahmedabad, Gujarat', type: 'Full time', salary: '1–2 Lacs PA' },
            { company: 'Codepay', loc: 'Gandhinagar, Gujarat', type: 'Full time', salary: '10–12 Lacs PA' },
            { company: 'Infosis', loc: 'Ahmedabad, Gujarat', type: 'Full time', salary: '5–6 Lacs PA' }
          ],
          journeySteps: [
            { num: '01', stage: 'Launch & Orient', screen: 'Welcome', note: 'Immediate brand introduction with jobs.com mark and friendly tone setting expectations.' },
            { num: '02', stage: 'Search & Scan', screen: 'Job Feed', note: 'Top search bar lets candidates query roles; deep green container frames high-contrast mint cards displaying company, location, type, phone, and salary at a glance.' },
            { num: '03', stage: 'Evaluate Fit', screen: 'Role Detail', note: 'Dedicated detail card lists Software Developer requirements (Java/Python, HTML, CSS, JavaScript, Git), experience level (Freshers / Entry Level), and resume prompt.' },
            { num: '04', stage: 'Take Action', screen: 'Apply CTA', note: 'High-visibility lime green APPLY button anchors the bottom of the card for one-tap progression.' }
          ],
          palette: [
            { name: 'Forest Green', hex: '#045930' },
            { name: 'Emerald Brand', hex: '#10B866' },
            { name: 'Fresh Mint Surface', hex: '#D6FFD2' },
            { name: 'Lime Apply CTA', hex: '#70F339' }
          ],
          uxObservations: [
            'Data consistency check: on the discovery card, Developers Stop shows Ahmedabad, Gujarat, while the detail view shows Location: Mumbai — aligning copy across screens would strengthen trust.',
            'Search experience next step: adding quick filter controls (Location, Experience Level, Salary Range) right under the search bar would help candidates narrow results faster.',
            'Application flow next step: adding an upload-resume confirmation modal and an Applied status indicator gives candidates clear feedback after tapping APPLY.',
            'Accessibility refinement: checking contrast on the purple arrow icon and body labels ensures effortless readability on every mobile screen.'
          ],
          editableNotes: [
            'No user testing numbers or hiring outcomes were attached, so this case study documents only visible screens and honest UX design observations.',
            'Add your exact duration, tools, and any research notes via Customize.'
          ]
        }
      },
      {
        slug: 'tripmind',
        num: '04',
        title: 'TripMind',
        subtitle: 'Travel Planning Product',
        shortTitle: 'TripMind',
        category: 'Mobile App',
        mockupType: 'trio-phone',
        description: 'A mobile travel discovery and trip-planning product exploring calm coastal aesthetics, destination browsing, curated places to visit, tours, stays, and an AI-assisted booking panel.',
        role: 'UI/UX Designer (editable)',
        tools: 'Figma · [Confirm other tools]',
        duration: '[Add duration]',
        year: '[Year]',
        accent: '#465BFF',
        accentInk: '#FFFFFF',
        surface: '#EBF0FA',
        themeKey: 'tripmind',
        coverKey: 'tripmind-explore',
        screens: [
          { key: 'tripmind-splash', label: '01. Onboarding', caption: 'Full-bleed coastal entry screen with the two-tone TRIPMIND wordmark, "THINK LESS. EXPLORE MORE" tagline, "Start planning" CTA, and Google sign-in option.' },
          { key: 'tripmind-explore', label: '02. Explore Destinations', caption: 'Category tabs (Popular, Beach, Jungle, Mountain…) above rounded photo cards with frosted glass overlays for Santorini, Bali, Goa, and Lakshadweep.' },
          { key: 'tripmind-detail', label: '03. Santorini Experience', caption: 'Long-form destination view featuring filter bar (Date, Theme, Duration, Languages), Places to Visit, Private Tours, Stay in Santorini, review card carousel (UI mockup), and booking panel.' }
        ],
        details: {
          overview: 'TripMind is a mobile travel planning product concept centered on the idea "Think Less. Explore More." It guides travelers from atmospheric onboarding through visual destination discovery and into detailed itinerary planning for places like Santorini.',
          focusAreas: ['Travel Planning', 'User Journeys', 'Trip Discovery', 'Product Experience'],
          destinationsShown: [
            { name: 'Santorini', country: 'Greece', note: 'Whitewashed cliffs and unforgettable sunsets.' },
            { name: 'Bali', country: 'Indonesia', note: 'Tropical beaches and endless adventure.' },
            { name: 'Goa', country: 'India', note: 'Golden shores, lively nightlife, and laid-back vibes.' },
            { name: 'Lakshadweep', country: 'India', note: 'Crystal-clear lagoons and island paradise.' }
          ],
          journeySteps: [
            { num: '01', stage: 'Inspire & Enter', screen: 'Onboarding', note: 'Full-bleed sea view with soft sky-blue overlay establishes an unhurried mood. Two low-friction choices: Start planning or Continue with Google.' },
            { num: '02', stage: 'Browse by Mood', screen: 'Explore', note: 'Horizontal category buttons (Popular, Beach, Jungle, Mountain) let travelers discover destinations visually through large frosted-glass photography cards.' },
            { num: '03', stage: 'Narrow & Plan', screen: 'Santorini Detail', note: 'Compact bar surfaces Date, Theme, Duration, Languages, and Results filters above Places to Visit (Sunset in Oia), Private Tours (Full Day 8h, Caldera 5h), and Stay options.' },
            { num: '04', stage: 'Book & Assist', screen: 'Booking Panel', note: 'Split footer card invites travelers to Book Trip or fill a compact Name / Email / Phone form paired with a "Book By AI" button.' }
          ],
          palette: [
            { name: 'Deep Coastal Navy', hex: '#1F3854' },
            { name: 'Sky Periwinkle', hex: '#7BA3CE' },
            { name: 'Blush Lavender', hex: '#E7BDD4' },
            { name: 'Clean Canvas', hex: '#F4F6FA' }
          ],
          productNotes: [
            'Visual storytelling drives discovery: frosted glass overlays keep destination photography prominent while framing location, country, and one-line mood copy.',
            'Progressive disclosure keeps Santorini scannable: travelers move logically from overview → Places to Visit → Private Tours → Stays → Booking without hitting a wall of forms.',
            'Mockup honesty note: the "Recent Reviews" cards visible in the Santorini screen screenshot are sample UI layout cards included to test carousel spacing, not verified customer testimonials.',
            'Next iteration opportunities: strengthen white-text contrast over light frosted blur areas (e.g., Lakshadweep card) and clarify how the "Book By AI" button behaves once tapped.'
          ],
          editableNotes: [
            'Replace [Add duration] and confirm exact tools used in the Customize drawer.',
            'Optional: link your clickable Figma prototype URL inside this case study.'
          ]
        }
      }
    ],

    skills: [
      {
        category: 'UX Skills',
        note: 'Editable — keep only skills you actively practice',
        items: ['User Research', 'User Interviews', 'Information Architecture', 'User Flows', 'Wireframing', 'Usability Testing']
      },
      {
        category: 'UI Skills',
        note: 'Editable — adjust to reflect your real focus areas',
        items: ['Visual Design', 'Typography', 'Color Theory', 'Responsive Design', 'Design Systems', 'Prototyping']
      },
      {
        category: 'Tools',
        note: 'Editable — add or remove tools you use',
        items: ['Figma', 'FigJam', 'Adobe Photoshop', 'Adobe Illustrator']
      }
    ],

    process: [
      { num: '01', name: 'Discover', accent: '#465BFF', accentInk: '#FFFFFF', surface: '#ECEFFF', summary: 'Understand the context, listen to users, and gather honest observations before jumping to screens.', outputs: 'Research notes · User interviews · Audit' },
      { num: '02', name: 'Define', accent: '#C8B8FF', accentInk: '#202020', surface: '#F1ECFF', summary: 'Synthesize findings to clarify the real problem statement, core user needs, and project goals.', outputs: 'Problem statement · Pain points · Persona' },
      { num: '03', name: 'Ideate', accent: '#D7F36B', accentInk: '#202020', surface: '#F4FBE0', summary: 'Explore multiple structural directions, map user journeys, and organize content logically.', outputs: 'User flows · Site map · Rough sketches' },
      { num: '04', name: 'Design', accent: '#FF7955', accentInk: '#202020', surface: '#FFEFE9', summary: 'Craft clear wireframes and expressive, accessible visual interfaces with intentional typography and color.', outputs: 'Wireframes · UI kit · High-fidelity screens' },
      { num: '05', name: 'Prototype', accent: '#465BFF', accentInk: '#FFFFFF', surface: '#ECEFFF', summary: 'Connect key screens into interactive flows to feel how navigation, timing, and states behave in use.', outputs: 'Interactive flows · Micro-interactions' },
      { num: '06', name: 'Test', accent: '#C8B8FF', accentInk: '#202020', surface: '#F1ECFF', summary: 'Observe real people moving through the prototype to uncover confusion, friction, or missed cues.', outputs: 'Task walkthroughs · Feedback notes' },
      { num: '07', name: 'Improve', accent: '#D7F36B', accentInk: '#202020', surface: '#F4FBE0', summary: 'Refine hierarchy, tighten copy, and resolve edge cases so the final product feels effortless.', outputs: 'Updated screens · Design takeaways' }
    ],

    faq: [
      { q: 'What kinds of roles or projects are you open to?', a: 'I am open to junior UI/UX designer roles, product design internships, design studio collaborations, and thoughtfully scoped freelance projects.' },
      { q: 'Are the project screenshots shown here real designs?', a: 'Yes — all four main projects (MN Engineering, Rangrez Cafe, Jobs, and TripMind) showcase my actual uploaded screenshots. No fake user statistics, fabricated research, or invented testimonials are included.' },
      { q: 'How can I update project durations or add prototype links?', a: 'Click "Customize" in the footer or "Edit Project Info" on any case study page to adjust duration, tools, role, prototype URLs, or personal contact details.' },
      { q: 'Can recruiters download my resume?', a: 'Yes. Click "Resume" in the top navigation bar to preview, print as PDF, or download a clean standalone HTML copy.' }
    ]
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function loadData() {
    try {
      var raw = localStorage.getItem(DATA_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      var parsed = JSON.parse(raw);
      return {
        profile: Object.assign(clone(DEFAULT_DATA.profile), parsed.profile || {}),
        categories: clone(DEFAULT_DATA.categories),
        projects: Array.isArray(parsed.projects) && parsed.projects.length === 4 ? parsed.projects : clone(DEFAULT_DATA.projects),
        skills: Array.isArray(parsed.skills) && parsed.skills.length ? parsed.skills : clone(DEFAULT_DATA.skills),
        process: clone(DEFAULT_DATA.process),
        faq: clone(DEFAULT_DATA.faq)
      };
    } catch (e) {
      return clone(DEFAULT_DATA);
    }
  }

  window.DEFAULT_PORTFOLIO_DATA = DEFAULT_DATA;
  window.PORTFOLIO_DATA = loadData();

  window.savePortfolioData = function (next) {
    window.PORTFOLIO_DATA = next || window.PORTFOLIO_DATA;
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(window.PORTFOLIO_DATA));
      return true;
    } catch (e) {
      return false;
    }
  };

  window.resetPortfolioData = function () {
    window.PORTFOLIO_DATA = clone(DEFAULT_DATA);
    try { localStorage.removeItem(DATA_KEY); } catch (e) { /* noop */ }
    if (window.clearUserMedia) window.clearUserMedia();
  };
})();
