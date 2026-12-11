/**
 * Service catalogue. Each entry becomes its own page at /services/<slug>/.
 *
 * NOTE: the descriptions below are draft copy written from the brief and the
 * event photographs supplied. Review and adjust them to match the real offer.
 */
export type Service = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  short: string;
  icon: 'factory' | 'globe' | 'compass' | 'briefcase' | 'team' | 'mic';
  hero: string;
  intro: string[];
  glance: { label: string; value: string }[];
  included: { title: string; text: string }[];
  outcomes: string[];
  idealFor: string[];
  gallery: string[];
};

export const services: Service[] = [
  {
    slug: 'industrial-visits',
    number: '01',
    title: 'Industrial Visits',
    kicker: 'See the theory running at full speed',
    short:
      'Curated plant, factory and corporate-campus visits that turn textbook concepts into something students have walked through, questioned and remembered.',
    icon: 'factory',
    hero: 'pune-industrial-visit',
    intro: [
      'A good industrial visit is not a bus ride and a photo. We work backwards from your syllabus to pick host organisations where students can see operations, supply chains, quality systems and leadership decisions in action.',
      'From FMCG manufacturing near Pune to engineering and technology parks across Maharashtra, every visit is pre-briefed, hosted by people who run the floor, and closed with a structured debrief so the learning sticks.',
    ],
    glance: [
      { label: 'Format', value: 'Half-day / full-day / multi-day' },
      { label: 'Group size', value: '20 – 300 students' },
      { label: 'Regions', value: 'Pune, Maharashtra & pan-India' },
    ],
    included: [
      { title: 'Curriculum mapping', text: 'Host organisations chosen against course outcomes, specialisation and semester.' },
      { title: 'Host coordination', text: 'Permissions, safety briefings, plant-walk routes and speaker slots handled end to end.' },
      { title: 'Travel & logistics', text: 'Transport, meals, attendance and on-ground coordinators for every batch.' },
      { title: 'Learning toolkit', text: 'Pre-visit primer, observation sheets and a post-visit reflection exercise.' },
      { title: 'Faculty support', text: 'Single point of contact for faculty, with live updates throughout the day.' },
      { title: 'Visit report', text: 'Photographs, attendance and a summary report ready for your academic records.' },
    ],
    outcomes: [
      'Students connect classroom frameworks to real operations',
      'Sharper questions in interviews and group discussions',
      'Stronger institutional relationships with industry hosts',
      'Documented evidence of experiential learning for accreditation',
    ],
    idealFor: ['MBA / PGDM', 'BBA / BMS', 'B.Tech / B.E.', 'Diploma programmes'],
    gallery: ['lotte-students', 'pune-plant-walk', 'lotte-group', 'pune-iv-group', 'pune-welcome', 'lotte-hosts'],
  },
  {
    slug: 'global-immersion',
    number: '02',
    title: 'Global Immersion Programmes',
    kicker: 'A classroom with an international address',
    short:
      'Short international programmes, from Dubai’s innovation districts onwards, that expose students to global business ecosystems, start-up hubs and cross-cultural leadership.',
    icon: 'globe',
    hero: 'dubai-group',
    intro: [
      'Global immersions give students a first-hand view of how business is done in fast-moving international markets. We design programmes around ecosystem visits, sessions with founders and leaders, and a certificate of participation.',
      'Our recent programme at Dubai’s technology and innovation hubs combined ecosystem walkthroughs with interactive sessions on entrepreneurship, free-zone business models and the region’s start-up support network.',
    ],
    glance: [
      { label: 'Format', value: '4 – 10 day programmes' },
      { label: 'Destinations', value: 'Dubai & other global hubs' },
      { label: 'Certification', value: 'Certificate of participation' },
    ],
    included: [
      { title: 'Programme design', text: 'An academic agenda built with your faculty around themes that matter to the cohort.' },
      { title: 'Ecosystem access', text: 'Visits to innovation hubs, free zones, incubators and leading organisations.' },
      { title: 'Expert sessions', text: 'Talks and Q&A with founders, ecosystem leaders and industry practitioners.' },
      { title: 'Travel management', text: 'Visas, flights, stays, insurance and local transport coordinated for the group.' },
      { title: 'Safety & care', text: 'Trained escorts, briefings and round-the-clock support for students and faculty.' },
      { title: 'Certification', text: 'Participation certificates and a programme report for the institution.' },
    ],
    outcomes: [
      'A global perspective on markets, policy and entrepreneurship',
      'Confidence in cross-cultural, professional settings',
      'A differentiated experience on every participant’s CV',
      'International visibility for the institution',
    ],
    idealFor: ['MBA / PGDM', 'Executive programmes', 'BBA / BMS', 'Engineering management'],
    gallery: ['dubai-certificate', 'dubai-session', 'dubai-delegation', 'dubai-ecosystem', 'dubai-discussion'],
  },
  {
    slug: 'study-tours',
    number: '03',
    title: 'Experiential Study Tours',
    kicker: 'Business, culture and community, in the field',
    short:
      'Multi-day domestic tours that blend enterprise visits, heritage businesses and rural community interactions, so students understand the full value chain.',
    icon: 'compass',
    hero: 'goa-cashew-group',
    intro: [
      'Study tours take students beyond a single site to understand a region’s economy: its family businesses, heritage brands, agri-value chains and communities.',
      'Our Goa study tour, for example, moved from a local cashew trading business to a heritage manufacturing brand and a village community session, giving students a ground-level view of entrepreneurship, branding and rural livelihoods in a single trip.',
    ],
    glance: [
      { label: 'Format', value: '2 – 6 day tours' },
      { label: 'Destinations', value: 'Goa, Maharashtra & across India' },
      { label: 'Focus', value: 'Enterprise, culture & community' },
    ],
    included: [
      { title: 'Themed itinerary', text: 'Routes built around entrepreneurship, branding, agri-business or sustainability.' },
      { title: 'Enterprise visits', text: 'Family businesses, heritage brands and regional manufacturers.' },
      { title: 'Community sessions', text: 'Structured conversations with local communities and grassroots organisations.' },
      { title: 'Stay & travel', text: 'Vetted accommodation, group transport and meals throughout the tour.' },
      { title: 'Field assignments', text: 'Mini-projects and presentations that turn observations into insight.' },
      { title: 'Tour documentation', text: 'Photo records and a consolidated report for faculty and management.' },
    ],
    outcomes: [
      'An end-to-end understanding of regional value chains',
      'Empathy and context for rural and social enterprise',
      'Teamwork and leadership on the move',
      'Field projects that feed into coursework',
    ],
    idealFor: ['MBA / PGDM', 'BBA / BMS', 'Rural & agri-business programmes', 'First-year induction'],
    gallery: ['goa-heritage', 'goa-village-session', 'goa-distillery-group', 'goa-interaction', 'goa-awards-wall', 'goa-village-talk'],
  },
  {
    slug: 'corporate-readiness',
    number: '04',
    title: 'Corporate Readiness Training',
    kicker: 'Campus to corporate, without the culture shock',
    short:
      'Hands-on workshops on communication, case solving, group discussions, interviews and workplace skills, delivered by trainers who have hired and led teams.',
    icon: 'briefcase',
    hero: 'workshop-discussion',
    intro: [
      'Recruiters consistently say the gap is not knowledge, it is readiness. Our training modules focus on the skills students need to perform in selection processes and in their first year at work.',
      'Sessions are workshop-led rather than lecture-led: case discussions, mock interviews, group-discussion drills and presentation practice, with individual feedback built in.',
    ],
    glance: [
      { label: 'Format', value: 'Workshops, bootcamps, semester modules' },
      { label: 'Delivery', value: 'On campus or online' },
      { label: 'Batch size', value: '30 – 60 per trainer' },
    ],
    included: [
      { title: 'Readiness diagnostic', text: 'A short baseline to identify where each batch needs the most support.' },
      { title: 'Communication labs', text: 'Business writing, presentations and professional conversations.' },
      { title: 'Case & GD practice', text: 'Structured problem-solving and group-discussion drills with feedback.' },
      { title: 'Mock interviews', text: 'Panel-style interviews with practitioners and individual feedback notes.' },
      { title: 'Workplace skills', text: 'Teamwork, ownership, email etiquette and stakeholder management.' },
      { title: 'Progress report', text: 'Batch-level insights shared with the placement cell and faculty.' },
    ],
    outcomes: [
      'Higher confidence in placement processes',
      'Clear, structured communication',
      'Better performance in GDs and interviews',
      'Measurable progress the placement cell can track',
    ],
    idealFor: ['Final-year students', 'MBA / PGDM', 'B.Tech / B.E.', 'Placement cells'],
    gallery: ['workshop-casework', 'workshop-laptops', 'classroom-teams', 'lecture-audience'],
  },
  {
    slug: 'outbound-learning',
    number: '05',
    title: 'Outbound & Experiential Learning',
    kicker: 'Leadership is learnt on your feet',
    short:
      'Facilitated outdoor activities and team challenges that build trust, leadership and collaboration, followed by debriefs that connect the experience to the workplace.',
    icon: 'team',
    hero: 'outbound-pyramid',
    intro: [
      'Some lessons land better outdoors. Our outbound programmes use carefully designed team challenges to surface how students communicate, plan, lead and support each other under pressure.',
      'Every activity is followed by a facilitated debrief, the part that turns a fun afternoon into a leadership lesson students carry into internships and jobs.',
    ],
    glance: [
      { label: 'Format', value: 'Half-day to 2-day programmes' },
      { label: 'Venue', value: 'On campus or outbound venues' },
      { label: 'Ideal batch', value: '25 – 120 participants' },
    ],
    included: [
      { title: 'Programme design', text: 'Activities chosen for the cohort’s stage: induction, mid-programme or pre-placement.' },
      { title: 'Certified facilitators', text: 'Experienced facilitators who run activities safely and debrief with depth.' },
      { title: 'Team challenges', text: 'Problem-solving, trust and coordination tasks with clear learning goals.' },
      { title: 'Reflection debriefs', text: 'Guided conversations that connect behaviour to workplace situations.' },
      { title: 'Safety planning', text: 'Venue checks, equipment and on-ground safety protocols.' },
      { title: 'Programme summary', text: 'Observations on team dynamics shared with faculty mentors.' },
    ],
    outcomes: [
      'Stronger peer bonds and class culture',
      'Visible leadership and ownership',
      'Better collaboration in group projects',
      'A memorable start or finish to the academic year',
    ],
    idealFor: ['Induction programmes', 'MBA / PGDM', 'B.Tech / B.E.', 'Student clubs & councils'],
    gallery: ['outbound-team', 'outbound-pyramid-2'],
  },
  {
    slug: 'industry-expert-sessions',
    number: '06',
    title: 'Industry Expert Sessions',
    kicker: 'Bring the boardroom to the classroom',
    short:
      'Guest lectures, panel discussions and leadership conversations with practitioners from the companies your students want to work for.',
    icon: 'mic',
    hero: 'lecture-session',
    intro: [
      'Expert sessions keep curriculum current. We connect your departments with practitioners, from functional heads to founders, who can speak to how industries are changing right now.',
      'Sessions can be one-off guest lectures, a semester-long speaker series or themed panels around events and fests, delivered on campus or at the host organisation.',
    ],
    glance: [
      { label: 'Format', value: 'Guest lectures, panels, speaker series' },
      { label: 'Delivery', value: 'On campus, at host sites or online' },
      { label: 'Domains', value: 'Management, technology & operations' },
    ],
    included: [
      { title: 'Speaker curation', text: 'Practitioners matched to the subject, specialisation and student level.' },
      { title: 'Session design', text: 'Talk, case walkthrough, panel or fireside, agreed with faculty in advance.' },
      { title: 'Interactive Q&A', text: 'Moderated questions so students get real answers, not just slides.' },
      { title: 'Speaker series', text: 'Semester-long calendars that build depth across a programme.' },
      { title: 'End-to-end coordination', text: 'Scheduling, briefing, hosting and follow-ups handled for you.' },
      { title: 'Session records', text: 'Photographs, attendance and summaries for institutional reporting.' },
    ],
    outcomes: [
      'Curriculum that reflects current industry practice',
      'Networks between students and practitioners',
      'Career clarity across specialisations',
      'Ongoing industry relationships for the institution',
    ],
    idealFor: ['MBA / PGDM', 'B.Tech / B.E.', 'Departments & clubs', 'Annual events and fests'],
    gallery: ['lotte-session', 'dubai-session', 'pune-welcome', 'lecture-audience'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
