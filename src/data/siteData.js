export const siteInfo = {
  name: 'Make Your Future',
  tagline: 'Your Trusted Education Consultancy',
  description:
    'Make Your Future is a trusted education consultancy specializing in domestic and international admissions. We provide expert guidance for course selection, college admissions, career counseling, documentation, and visa assistance, helping students secure admissions to leading institutions in India and abroad with a transparent and student-focused approach.',
  whatsapp: {
    url: 'https://api.whatsapp.com/send?phone=916282990569',
    phone: '+91 62829 90569',
  },
}

export const contact = {
  phones: ['8590779910', '7356154907', '8157909009'],
  emails: ['myfedukondotty@gmail.com', 'myfeducalicut@gmail.com'],
  offices: [
    {
      city: 'Kozhikode',
      address: '2nd Floor, 28/950 K.K Arcade, Mylambadi, Kottooli',
      mapUrl: 'https://maps.app.goo.gl/CwqYZTu92AwXj7iYA?g_st=ic',
    },
    {
      city: 'Malappuram',
      address: 'Near Kaziyarakam Juma Masjid, Pazhayangadi, Kondotty, Kerala 673638',
      mapUrl: 'https://maps.app.goo.gl/7BUQyrn9mobKrKrM8?g_st=ic',
    },
  ],
}

export const socialLinks = {
  instagram: [
    { label: 'Main Account', url: 'https://www.instagram.com/myf_eduexpert' },
    { label: 'Malappuram', url: 'https://www.instagram.com/myf_edu_malappuram' },
  ],
  facebook: 'https://www.facebook.com/share/1GmMRBJ9Zx/?mibextid=wwXIfr',
}

export const team = [
  {
    name: 'Madhav Ansh',
    role: 'Founder & CEO',
  },
  {
    name: 'Akhil Anand',
    role: 'Managing Director',
    image: '/team/akhil-anand.png',
  },
  {
    name: 'Muhammed Minhaj A P',
    role: 'Chief Finance Officer',
    image: '/team/muhammed-minhaj.png',
  },
  {
    name: 'P Manoharan',
    role: 'Chairman',
    image: '/team/p-manoharan.png',
    credentials: [
      'Government Surveyor',
      'Valuer',
      'Court Expert Commissioner',
      'Retired Naval Officer',
    ],
  },
  {
    name: 'Ashwanth M K',
    role: 'Co-Founder',
    image: '/team/ashwanth-mk.png',
  },
  {
    name: 'Aghin Das K P',
    role: 'Chief Marketing Officer',
  },
]

export const services = [
  {
    title: 'Course Selection',
    description:
      'Personalized guidance to help you choose the right course based on your interests, aptitude, and career goals.',
    icon: 'book',
    includes: [
      'Aptitude & interest assessment',
      'UG & PG course shortlisting',
      'India vs abroad comparison',
      'Career pathway planning',
    ],
  },
  {
    title: 'College Admissions',
    description:
      'End-to-end support for domestic and international admissions to top universities and colleges.',
    icon: 'school',
    includes: [
      'College & university shortlisting',
      'Application filing & follow-up',
      'Entrance & eligibility guidance',
      'Seat confirmation support',
    ],
  },
  {
    title: 'Career Counseling',
    description:
      'Expert career counseling to align your education path with long-term professional success.',
    icon: 'compass',
    includes: [
      'One-to-one counseling sessions',
      'Industry & job-market insights',
      'Stream & specialization advice',
      'Parent–student joint sessions',
    ],
  },
  {
    title: 'Documentation Support',
    description:
      'Complete assistance with application forms, certificates, transcripts, and admission paperwork.',
    icon: 'document',
    includes: [
      'Document checklist & review',
      'Certificate & transcript help',
      'SOP / personal statement support',
      'Application form filling',
    ],
  },
  {
    title: 'Visa Assistance',
    description:
      'Professional guidance for student visa applications, documentation, and interview preparation.',
    icon: 'globe',
    includes: [
      'Student visa documentation',
      'Visa form & filing support',
      'Interview preparation',
      'Travel & pre-departure tips',
    ],
  },
  {
    title: 'Scholarship Guidance',
    description:
      'Help identifying and applying for scholarships, grants, and financial aid opportunities.',
    icon: 'award',
    includes: [
      'Scholarship eligibility check',
      'Grant & aid shortlisting',
      'Application assistance',
      'Fee & budget planning',
    ],
  },
]

export const coursesByCountry = [
  {
    country: 'India',
    flag: '🇮🇳',
    type: 'Domestic',
    courses: [
      'MBBS',
      'BDS',
      'Nursing',
      'Paramedical',
      'Pharmacy',
      'B.Tech / BE',
      'BBA / B.Com',
      'BA / B.Sc / BCA',
      'MD / MS',
      'MBA / PGDM',
      'MCA',
    ],
  },
  {
    country: 'United Kingdom',
    flag: '🇬🇧',
    type: 'International',
    courses: [
      'Nursing',
      'Health Sciences',
      'Business / MBA',
      'Engineering',
      'Computer Science',
      'Arts & Sciences',
    ],
  },
  {
    country: 'Canada',
    flag: '🇨🇦',
    type: 'International',
    courses: [
      'Nursing',
      'Paramedical / Health Care',
      'Engineering & IT',
      'Business Management',
      'Computer Applications',
      'Arts & Sciences',
    ],
  },
  {
    country: 'Australia',
    flag: '🇦🇺',
    type: 'International',
    courses: [
      'Nursing',
      'Allied Health',
      'Engineering',
      'Business / MBA',
      'IT & Computing',
      'Pharmacy-related programs',
    ],
  },
  {
    country: 'Germany',
    flag: '🇩🇪',
    type: 'International',
    courses: [
      'Engineering & Technology',
      'Computer Science',
      'Management',
      'Applied Sciences',
    ],
  },
  {
    country: 'USA',
    flag: '🇺🇸',
    type: 'International',
    courses: [
      'Engineering & Technology',
      'Business / MBA',
      'Computer Science',
      'Health Sciences',
      'Arts & Sciences',
    ],
  },
  {
    country: 'UAE',
    flag: '🇦🇪',
    type: 'International',
    courses: [
      'Business / Management',
      'IT & Computing',
      'Engineering',
      'Health Sciences',
    ],
  },
  {
    country: 'Malaysia',
    flag: '🇲🇾',
    type: 'International',
    courses: [
      'Medicine-related pathways',
      'Engineering',
      'Business',
      'IT & Computing',
      'Hospitality & Management',
    ],
  },
]

export const coursesAfter12th = [
  {
    category: 'Medical',
    courses: ['MBBS', 'BDS'],
  },
  {
    category: 'Nursing',
    courses: ['B.Sc Nursing', 'GNM', 'ANM'],
  },
  {
    category: 'Paramedical & Allied Health Sciences',
    courses: [
      'BPT',
      'BMLT',
      'B.Sc Radiology',
      'Operation Theatre Technology',
      'Dialysis Technology',
      'Optometry',
      'Cardiac Care Technology',
    ],
  },
  {
    category: 'Pharmacy',
    courses: ['B.Pharm', 'D.Pharm', 'Pharm.D'],
  },
  {
    category: 'Engineering & Technology',
    courses: ['B.Tech / BE'],
  },
  {
    category: 'Management & Commerce',
    courses: ['BBA', 'B.Com'],
  },
  {
    category: 'Arts & Science',
    courses: ['BA', 'B.Sc', 'BCA'],
  },
]

export const coursesAfterUG = [
  {
    category: 'Medical',
    courses: ['MD', 'MS'],
  },
  {
    category: 'Nursing',
    courses: ['M.Sc Nursing'],
  },
  {
    category: 'Allied Health Sciences',
    courses: ['MPT', 'MMLT', 'M.Sc Radiology', 'Other specialized programs'],
  },
  {
    category: 'Pharmacy',
    courses: ['M.Pharm', 'Pharm.D (PB)'],
  },
  {
    category: 'Management',
    courses: ['MBA', 'PGDM'],
  },
  {
    category: 'Computer Applications',
    courses: ['MCA'],
  },
  {
    category: 'Commerce & Arts',
    courses: ['M.Com', 'MA', 'M.Sc'],
  },
]

export const whyChooseUs = [
  {
    title: 'Experienced Counselors',
    description: 'Our team has years of experience guiding students through complex admission processes.',
  },
  {
    title: 'Transparent Process',
    description: 'No hidden fees. Clear communication at every step of your admission journey.',
  },
  {
    title: 'Student-Focused Approach',
    description: 'We prioritize your goals, budget, and career aspirations in every recommendation.',
  },
  {
    title: 'Domestic & International',
    description: 'Admissions support for top institutions in India and abroad.',
  },
  {
    title: 'Two Convenient Locations',
    description: 'Visit us in Kozhikode or Malappuram for in-person counseling sessions.',
  },
  {
    title: 'End-to-End Support',
    description: 'From course selection to visa assistance — we are with you throughout.',
  },
]

export const processSteps = [
  { step: 1, title: 'Free Consultation', description: 'Book a free session to discuss your goals and options.' },
  { step: 2, title: 'Course & College Selection', description: 'We shortlist the best courses and institutions for you.' },
  { step: 3, title: 'Application & Documentation', description: 'We help prepare and submit all required documents.' },
  { step: 4, title: 'Admission & Visa Support', description: 'Guidance through admission confirmation and visa process.' },
]

export const stats = [
  { value: '500+', label: 'Students Guided' },
  { value: '50+', label: 'Partner Institutions' },
  { value: '10+', label: 'Years Experience' },
  { value: '95%', label: 'Success Rate' },
]

export const faqs = [
  {
    question: 'What services does Make Your Future provide?',
    answer:
      'We offer course selection, college admissions (domestic & international), career counseling, documentation support, visa assistance, and scholarship guidance.',
  },
  {
    question: 'Do you charge for the initial consultation?',
    answer:
      'We offer a free initial consultation to understand your profile, goals, and admission requirements before recommending a plan.',
  },
  {
    question: 'Which courses do you support after 12th?',
    answer:
      'We guide students for Medical (MBBS, BDS), Nursing, Paramedical, Pharmacy, Engineering, Management, Commerce, Arts, Science, and more.',
  },
  {
    question: 'Do you help with international admissions?',
    answer:
      'Yes. We assist with university selection, applications, documentation, and student visa processing for study abroad programs.',
  },
  {
    question: 'Where are your offices located?',
    answer:
      'We have offices in Kozhikode (Mylambadi, Kottooli) and Malappuram (Pazhayangadi, Kondotty). Visit us or contact us via phone, email, or WhatsApp.',
  },
  {
    question: 'How can I book a counseling session?',
    answer:
      'Call us at 8590779910, 7356154907, or 8157909009. You can also message us on WhatsApp or fill out the contact form on this website.',
  },
]

export const testimonials = [
  {
    name: 'Ayesha K.',
    course: 'MBBS Admission',
    text: 'Make Your Future guided me through every step of my medical admission. Their transparency and support made the process stress-free.',
  },
  {
    name: 'Rahul M.',
    course: 'B.Tech Engineering',
    text: 'Excellent career counseling! They helped me choose the right engineering branch and college based on my interests and budget.',
  },
  {
    name: 'Fatima S.',
    course: 'Study Abroad',
    text: 'From university selection to visa documentation, the team handled everything professionally. Highly recommended for international admissions.',
  },
]

export const chatbotOptions = [
  {
    id: 'courses-12',
    label: 'Courses after 12th',
    response:
      'We guide students for Medical (MBBS, BDS), Nursing, Paramedical, Pharmacy, Engineering, BBA, B.Com, BA, B.Sc, BCA and more. Would you like to speak with a counselor?',
  },
  {
    id: 'courses-pg',
    label: 'Postgraduate courses',
    response:
      'We support MD, MS, M.Sc Nursing, MPT, MBA, PGDM, MCA, M.Pharm, M.Com, MA, M.Sc and other PG programs. Shall I connect you on WhatsApp?',
  },
  {
    id: 'admission',
    label: 'Admission process',
    response:
      'Our process: Free consultation → Course & college selection → Application & documentation → Admission & visa support. Book a free session today!',
  },
  {
    id: 'contact',
    label: 'Contact & locations',
    response:
      'Offices in Kozhikode & Malappuram. Call: 8590779910, 7356154907, 8157909009. Email: myfedukondotty@gmail.com',
  },
  {
    id: 'visa',
    label: 'Visa assistance',
    response:
      'We provide complete student visa guidance including documentation, application support, and interview preparation for study abroad.',
  },
]

export const chatbotReplies = [
  {
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'namaste'],
    response:
      'Hello! 👋 Welcome to Make Your Future. I can help with courses, admissions, visa, or office details. What would you like to know?',
  },
  {
    keywords: ['mbbs', 'bds', 'medical', 'doctor', 'neet'],
    response:
      'We guide students for Medical courses including MBBS and BDS, plus counseling for NEET-related admissions. Want to talk to a counselor on WhatsApp?',
  },
  {
    keywords: ['nursing', 'gnm', 'anm', 'b.sc nursing', 'msc nursing'],
    response:
      'Yes! We support B.Sc Nursing, GNM, ANM, and M.Sc Nursing admissions. Shall I connect you with our team?',
  },
  {
    keywords: ['engineering', 'btech', 'b.tech', 'be ', 'be,'],
    response:
      'We help with B.Tech / BE admissions across top colleges. Tell us your preferred branch or chat with a counselor for personalized guidance.',
  },
  {
    keywords: ['mba', 'pgdm', 'bba', 'management'],
    response:
      'We guide for BBA, MBA, and PGDM programs. Free counseling is available — continue on WhatsApp for course shortlisting.',
  },
  {
    keywords: ['pharmacy', 'bpharm', 'b.pharm', 'dpharm', 'pharm'],
    response:
      'We support B.Pharm, D.Pharm, Pharm.D, M.Pharm, and Pharm.D (PB). Need help choosing the right pharmacy course?',
  },
  {
    keywords: ['paramedical', 'bpt', 'radiology', 'dialysis', 'optometry', 'allied'],
    response:
      'We cover Paramedical & Allied Health: BPT, BMLT, B.Sc Radiology, OT Technology, Dialysis, Optometry, Cardiac Care, and more.',
  },
  {
    keywords: ['abroad', 'foreign', 'overseas', 'international', 'study abroad'],
    response:
      'Yes — we handle international admissions including university selection, documentation, and student visa support.',
  },
  {
    keywords: ['visa'],
    response:
      'We provide complete student visa assistance: documents, application filing, and interview preparation for study abroad.',
  },
  {
    keywords: ['fee', 'fees', 'cost', 'charge', 'price', 'payment'],
    response:
      'Initial consultation is free. Course and college fees vary by institution. Chat with our counselor for transparent fee details.',
  },
  {
    keywords: ['office', 'location', 'address', 'kozhikode', 'calicut', 'malappuram', 'kondotty', 'where'],
    response:
      '📍 Kozhikode: 2nd Floor, 28/950 K.K Arcade, Mylambadi, Kottooli\n📍 Malappuram: Near Kaziyarakam Juma Masjid, Pazhayangadi, Kondotty\nCall: 8590779910 / 7356154907 / 8157909009',
  },
  {
    keywords: ['phone', 'call', 'number', 'contact', 'email', 'whatsapp'],
    response:
      '📞 8590779910, 7356154907, 8157909009\n✉️ myfedukondotty@gmail.com, myfeducalicut@gmail.com\nYou can also continue this chat on WhatsApp with our counselor.',
  },
  {
    keywords: ['process', 'admission', 'how', 'steps', 'apply'],
    response:
      'Our 4 steps: 1) Free consultation 2) Course & college selection 3) Application & documents 4) Admission & visa support. Ready to start?',
  },
  {
    keywords: ['scholarship', 'grant', 'financial'],
    response:
      'We help identify scholarship and financial-aid options based on your course and profile. Talk to a counselor for details.',
  },
  {
    keywords: ['pg', 'postgraduate', 'after ug', 'masters', 'mca', 'md', 'ms'],
    response:
      'For PG we guide MD, MS, M.Sc Nursing, MPT, MBA, PGDM, MCA, M.Pharm, M.Com, MA, M.Sc and more.',
  },
  {
    keywords: ['12th', 'plus two', 'after 12', 'undergraduate', 'ug'],
    response:
      'After 12th we guide Medical, Nursing, Paramedical, Pharmacy, Engineering, BBA, B.Com, BA, B.Sc, BCA and related courses.',
  },
  {
    keywords: ['thank', 'thanks', 'ok', 'okay'],
    response:
      "You're welcome! If you need anything else, just ask — or tap Continue on WhatsApp to speak with a counselor.",
  },
]

export const destinations = [
  {
    name: 'India',
    type: 'Domestic',
    highlight: 'Top medical, engineering & management colleges across India',
    places: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Maharashtra', 'Delhi NCR', 'Rajasthan'],
  },
  {
    name: 'United Kingdom',
    type: 'International',
    highlight: 'World-class universities with strong career outcomes',
    places: ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Glasgow'],
  },
  {
    name: 'Canada',
    type: 'International',
    highlight: 'Quality education with post-study work opportunities',
    places: ['Toronto', 'Vancouver', 'Montreal', 'Ottawa', 'Calgary'],
  },
  {
    name: 'Australia',
    type: 'International',
    highlight: 'Globally ranked universities and vibrant student life',
    places: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
  },
  {
    name: 'Germany',
    type: 'International',
    highlight: 'Affordable tuition and excellent engineering programs',
    places: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Stuttgart'],
  },
  {
    name: 'USA',
    type: 'International',
    highlight: 'Leading research universities and diverse campus life',
    places: ['New York', 'California', 'Texas', 'Massachusetts', 'Illinois'],
  },
  {
    name: 'UAE',
    type: 'International',
    highlight: 'Modern campuses and international university branches',
    places: ['Dubai', 'Abu Dhabi', 'Sharjah'],
  },
  {
    name: 'Malaysia',
    type: 'International',
    highlight: 'Cost-effective study options with English-medium programs',
    places: ['Kuala Lumpur', 'Penang', 'Johor Bahru'],
  },
]

export const academicAreas = [
  {
    title: 'Medical & Health Sciences',
    description: 'MBBS, BDS, Nursing, Paramedical, and allied health pathways with expert counseling.',
    programs: ['MBBS', 'BDS', 'B.Sc Nursing', 'BPT', 'Pharmacy'],
  },
  {
    title: 'Engineering & Technology',
    description: 'Guidance for B.Tech / BE across core and emerging technology branches.',
    programs: ['Computer Science', 'Mechanical', 'Civil', 'ECE', 'AI & Data Science'],
  },
  {
    title: 'Management & Commerce',
    description: 'Business and commerce programs for undergraduate and postgraduate careers.',
    programs: ['BBA', 'B.Com', 'MBA', 'PGDM', 'M.Com'],
  },
  {
    title: 'Arts, Science & IT',
    description: 'Flexible academic options in arts, pure sciences, and computer applications.',
    programs: ['BA', 'B.Sc', 'BCA', 'MCA', 'MA / M.Sc'],
  },
]

export const topUniversities = [
  {
    name: 'AIIMS',
    location: 'India',
    focus: 'Medical',
  },
  {
    name: 'JIPMER',
    location: 'India',
    focus: 'Medical',
  },
  {
    name: 'IITs / NITs',
    location: 'India',
    focus: 'Engineering',
  },
  {
    name: 'Manipal Academy of Higher Education',
    location: 'India',
    focus: 'Multi-disciplinary',
  },
  {
    name: 'Amrita Vishwa Vidyapeetham',
    location: 'India',
    focus: 'Medical & Engineering',
  },
  {
    name: 'Christ University',
    location: 'India',
    focus: 'Arts & Management',
  },
  {
    name: 'University of Manchester',
    location: 'UK',
    focus: 'Research & Academics',
  },
  {
    name: 'University of Toronto',
    location: 'Canada',
    focus: 'Multi-disciplinary',
  },
  {
    name: 'University of Melbourne',
    location: 'Australia',
    focus: 'Global Rankings',
  },
  {
    name: 'Technical University of Munich',
    location: 'Germany',
    focus: 'Engineering',
  },
  {
    name: 'University of California',
    location: 'USA',
    focus: 'Research Universities',
  },
  {
    name: 'University of Dubai',
    location: 'UAE',
    focus: 'Business & IT',
  },
]
