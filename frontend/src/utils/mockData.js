// Mock database for NyayaAI Frontend

export const mockDashboardStats = {
  activeChats: 12,
  generatedDocs: 24,
  scannedDocs: 8,
  pendingConsultations: 2,
};

export const mockRecentActivities = [
  { id: 1, type: 'chat', text: 'Queried about Property Encroachment remedies', date: '2 hours ago' },
  { id: 2, type: 'document', text: 'Generated Employment Complaint draft', date: '5 hours ago' },
  { id: 3, type: 'scan', text: 'Scanned Rental Agreement OCR analysis', date: '1 day ago' },
  { id: 4, type: 'consultation', text: 'Booked consultation with Adv. Rohan Sharma', date: '2 days ago' },
];

export const mockRecentDocuments = [
  { id: 'doc_1', title: 'Employment Dispute Complaint', type: 'Employment Complaint', date: '2026-06-29', status: 'Draft' },
  { id: 'doc_2', title: 'RTI Road Construction Query', type: 'RTI', date: '2026-06-25', status: 'Completed' },
  { id: 'doc_3', title: 'Property Tenancy Legal Notice', type: 'Legal Notice', date: '2026-06-18', status: 'Saved' },
];

export const mockUpcomingConsultations = [
  {
    id: 'c_1',
    lawyerName: 'Adv. Rohan Sharma',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    specialization: 'Civil & Property Disputes',
    date: '2026-07-01',
    time: '10:00 AM',
    status: 'Confirmed',
  },
  {
    id: 'c_2',
    lawyerName: 'Adv. Anjali Mehta',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    specialization: 'Women & Family Law',
    date: '2026-07-04',
    time: '3:30 PM',
    status: 'Pending Document Review',
  },
];

export const mockArticles = [
  {
    id: 1,
    title: "Women's Rights in Parental Property",
    category: "Family Law",
    summary: "Understand the Hindu Succession (Amendment) Act, 2005, which gives daughters equal coparcenary rights in coparcenary property.",
    content: "Under the Hindu Succession Act, 1956, daughters were initially not recognized as coparceners. The landmarks amendment in 2005 granted equal rights to daughters as sons, regardless of when they were born. This holds true for ancestral property and means daughters inherit ancestral property by birth in the same manner as sons.",
    bookmarked: true,
  },
  {
    id: 2,
    title: "E-Commerce Refund Regulations",
    category: "Consumer Rights",
    summary: "How to claim a refund for defective items under the Consumer Protection (E-Commerce) Rules, 2020.",
    content: "The Consumer Protection (E-Commerce) Rules, 2020 prohibit e-commerce platforms from refusing to take back goods or withdraw services if they are defective, deficient, late, or do not conform to advertising. Refunds must be processed within a reasonable period, typically 7-14 business days.",
    bookmarked: false,
  },
  {
    id: 3,
    title: "Understanding phishing and digital fraud liability",
    category: "Cyber Laws",
    summary: "Examine banking customer liabilities in fraudulent electronic transactions under RBI guidelines.",
    content: "Under the Reserve Bank of India (RBI) circular, a customer's liability is zero if the electronic fraud occurs due to bank negligence or third-party breaches reported to the bank within 3 working days of the unauthorized transaction.",
    bookmarked: false,
  },
  {
    id: 4,
    title: "Drafting a Valid Rental Agreement",
    category: "Property Law",
    summary: "Essential elements of a residential lease agreement, including registration requirements.",
    content: "A rental agreement exceeding 11 months must be compulsorily registered under the Registration Act, 1908. It should clearly define rent amounts, security deposits, lease terms, maintenance costs, and termination notices to prevent landlord-tenant disputes.",
    bookmarked: true,
  },
  {
    id: 5,
    title: "Maternity Benefit Act Guidelines",
    category: "Labour Law",
    summary: "Know your rights concerning paid leaves and job security under the Maternity Benefit Amendment Act, 2017.",
    content: "The Maternity Benefit Amendment Act, 2017 increased the duration of paid maternity leave from 12 weeks to 26 weeks for female employees. It is mandatory for establishments with 50 or more employees to provide creche facilities.",
    bookmarked: false,
  },
  {
    id: 6,
    title: "Legal Protections against Cyberbullying",
    category: "Cyber Laws",
    summary: "Remedies under Information Technology Act Section 66E and Indian Penal Code.",
    content: "Cyberbullying, stalking, and identity theft are punishable offenses. Section 66E of the IT Act addresses violations of privacy, and Sections 354D and 509 of the IPC cover stalking and insult to the modesty of women online.",
    bookmarked: false,
  },
];

export const mockLawyers = [
  {
    id: 'l_1',
    name: 'Adv. Rohan Sharma',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    rating: 4.9,
    reviews: 142,
    experience: 12,
    specialization: 'Civil & Property Disputes',
    location: 'Mumbai, Maharashtra',
    fee: '₹2,500/session',
    email: 'rohan.sharma@nyaya.ai',
    bio: 'Adv. Rohan Sharma specializes in civil suits, land acquisitions, and partition suits. He has represented over 500 clients in Mumbai District and High Courts.',
  },
  {
    id: 'l_2',
    name: 'Adv. Anjali Mehta',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 4.8,
    reviews: 98,
    experience: 9,
    specialization: 'Women & Family Law',
    location: 'Delhi NCR',
    fee: '₹2,000/session',
    email: 'anjali.mehta@nyaya.ai',
    bio: 'Anjali is a passionate advocate for women\'s safety, domestic issues, divorces, and child custody hearings. Expert mediator.',
  },
  {
    id: 'l_3',
    name: 'Adv. Kabir Kapoor',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 4.7,
    reviews: 75,
    experience: 7,
    specialization: 'Cyber Law & Tech Compliance',
    location: 'Bengaluru, Karnataka',
    fee: '₹3,000/session',
    email: 'kabir.kapoor@nyaya.ai',
    bio: 'Kabir specializes in data privacy laws, IT disputes, digital security breaches, copyright violations, and startup advisory.',
  },
  {
    id: 'l_4',
    name: 'Adv. Harpreet Singh',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 4.6,
    reviews: 58,
    experience: 15,
    specialization: 'Labour & Employment Disputes',
    location: 'Chandigarh',
    fee: '₹1,800/session',
    email: 'harpreet.singh@nyaya.ai',
    bio: 'Expert in workplace safety, wage issues, illegal termination claims, unions, and industrial tribunals.',
  },
];

export const mockNearbyServices = [
  {
    id: 's_1',
    name: 'Ghatkopar Police Station',
    type: 'police',
    address: 'LBS Marg, Ghatkopar West, Mumbai, Maharashtra 400086',
    distance: '1.2 km',
    phone: '022-25113940',
    coordinates: { lat: 19.088, lng: 72.909 },
  },
  {
    id: 's_2',
    name: 'Kurla Metropolitan Magistrate Court',
    type: 'court',
    address: 'SG Barve Marg, Kurla West, Mumbai, Maharashtra 400070',
    distance: '3.5 km',
    phone: '022-26500122',
    coordinates: { lat: 19.068, lng: 72.888 },
  },
  {
    id: 's_3',
    name: 'District Legal Services Authority (DLSA)',
    type: 'center',
    address: 'High Court Building, Fort, Mumbai 400032',
    distance: '14.2 km',
    phone: '022-22673233',
    coordinates: { lat: 18.930, lng: 72.831 },
  },
  {
    id: 's_4',
    name: 'Prerna Free Legal Aid Clinic',
    type: 'center',
    address: 'Sion Circle, Sion, Mumbai, Maharashtra 400022',
    distance: '5.8 km',
    phone: '022-24019230',
    coordinates: { lat: 19.037, lng: 72.862 },
  },
];

export const mockAdminStats = {
  totalUsers: 1450,
  totalLawyers: 85,
  totalDocuments: 3200,
  totalQueries: 5120,
  registrationTrend: [
    { month: 'Jan', users: 200, lawyers: 12 },
    { month: 'Feb', users: 350, lawyers: 20 },
    { month: 'Mar', users: 500, lawyers: 35 },
    { month: 'Apr', users: 800, lawyers: 52 },
    { month: 'May', users: 1100, lawyers: 70 },
    { month: 'Jun', users: 1450, lawyers: 85 },
  ],
};

export const mockThreads = [
  { id: '1', title: 'Consultation about property dispute', timestamp: '2 hours ago' },
  { id: '2', title: 'FIR process for cyber theft', timestamp: '1 day ago' },
  { id: '3', title: 'RTI filing procedure for local road construction', timestamp: '3 days ago' }
];
