// ===== TIMELINE DATA =====
export interface TimelineMilestone {
  id: number;
  title: string;
  date: string;
  description: string;
  details: string[];
  icon: string;
  status: 'completed' | 'upcoming' | 'future';
}

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 1,
    title: 'Election Announcement',
    date: 'T - 45 days',
    description: 'The Election Commission of India announces the election schedule and the Model Code of Conduct comes into effect.',
    details: [
      'The Model Code of Conduct (MCC) is immediately enforced',
      'No new government schemes or policies can be announced',
      'Election Commission sets up monitoring teams across constituencies',
      'Political parties begin strategizing and selecting candidates',
    ],
    icon: 'megaphone',
    status: 'completed',
  },
  {
    id: 2,
    title: 'Voter Registration Deadline',
    date: 'T - 30 days',
    description: 'Last date to register as a voter or make corrections to your voter details on the electoral roll.',
    details: [
      'Register online via the NVSP (National Voter Service Portal)',
      'You can also register at your local Electoral Registration Office',
      'Form 6 is used for new voter registration',
      'Form 8 is used for corrections in existing entries',
      'Check your name on the voter list at electoralsearch.eci.gov.in',
    ],
    icon: 'userPlus',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Nomination Filing',
    date: 'T - 25 days',
    description: 'Candidates file their nomination papers with the Returning Officer of their constituency.',
    details: [
      'Candidates must submit Form 26 with details of criminal cases, assets, and liabilities',
      'A security deposit of ₹25,000 (General) or ₹12,500 (SC/ST) is required',
      'Nominations are scrutinized by the Returning Officer',
      'Candidates can withdraw nominations until the last date',
    ],
    icon: 'fileText',
    status: 'upcoming',
  },
  {
    id: 4,
    title: 'Campaigning Period',
    date: 'T - 21 to T - 2 days',
    description: 'Political parties and candidates campaign through rallies, advertisements, door-to-door visits, and social media.',
    details: [
      'Campaigning must stop 48 hours before polling (the "silent period")',
      'There are strict expenditure limits for each candidate',
      'No appeals to vote on the basis of religion, caste, or community',
      'Election Commission monitors all campaign spending',
      'Exit polls are banned until the last phase of voting is complete',
    ],
    icon: 'volume2',
    status: 'upcoming',
  },
  {
    id: 5,
    title: 'Polling Day(s)',
    date: 'Election Day',
    description: 'Voters cast their votes using Electronic Voting Machines (EVMs) at their designated polling stations.',
    details: [
      'Polling hours are typically 7:00 AM to 6:00 PM',
      'Carry a valid photo ID (Voter ID, Aadhaar, Passport, etc.)',
      'Votes are cast on the EVM and verified via the VVPAT slip',
      'NOTA (None of the Above) is available as an option',
      'Indelible ink is applied on the left index finger after voting',
      'If you are in the queue before 6 PM, you are entitled to vote',
    ],
    icon: 'vote',
    status: 'future',
  },
  {
    id: 6,
    title: 'Counting & Results',
    date: 'T + 3 days',
    description: 'Votes are counted at designated counting centers under strict supervision, and results are declared.',
    details: [
      'Counting begins at 8:00 AM on the counting day',
      'Postal ballots are counted first',
      'EVM results are tallied round by round',
      'VVPAT slips from randomly selected booths are verified',
      'Results are displayed live on the ECI website and media',
      'Winning candidates receive a Certificate of Election',
    ],
    icon: 'barChart',
    status: 'future',
  },
];

// ===== GUIDE STEPS =====
export interface GuideStep {
  id: number;
  title: string;
  description: string;
  details: string[];
  proTips: string[];
  icon: string;
}

export const guideSteps: GuideStep[] = [
  {
    id: 1,
    title: 'Check Your Eligibility',
    description: 'Verify that you meet the basic requirements to vote in Indian elections.',
    details: [
      'You must be a citizen of India',
      'You must be at least 18 years old on the qualifying date (January 1 of the year of revision)',
      'You must be a resident of the constituency where you wish to vote',
      'You must not be disqualified under any law (e.g., unsound mind, corrupt practices)',
    ],
    proTips: [
      'Even if you turn 18 after January 1, you can still register — your name will be added in the next revision',
      'NRIs can also register as overseas voters under Section 20A of the R.P. Act',
    ],
    icon: 'shieldCheck',
  },
  {
    id: 2,
    title: 'Register on the Voter Roll',
    description: 'Apply for voter registration through the NVSP portal or your local ERO office.',
    details: [
      'Visit voters.eci.gov.in or download the Voter Helpline App',
      'Fill out Form 6 for new registration',
      'Upload a passport-sized photo and age/address proof',
      'Your application will be verified by the BLO (Booth Level Officer)',
      'Track your application status online',
    ],
    proTips: [
      'Start the process early — verification can take 2-4 weeks',
      'If you have moved, use Form 6A to shift your registration to the new constituency',
    ],
    icon: 'clipboardList',
  },
  {
    id: 3,
    title: 'Get Your Voter ID Card',
    description: 'Receive your EPIC (Electors Photo Identity Card) — your Voter ID.',
    details: [
      'After verification, your name is added to the electoral roll',
      'You will receive your EPIC card at your registered address',
      'You can also download your e-EPIC from the NVSP portal',
      'The EPIC contains your name, photo, address, and unique voter ID number',
    ],
    proTips: [
      'e-EPIC is equally valid and can be stored on your phone',
      'Even without an EPIC, you can vote with other approved photo IDs',
    ],
    icon: 'creditCard',
  },
  {
    id: 4,
    title: 'Find Your Polling Booth',
    description: 'Locate your designated polling station where you will cast your vote.',
    details: [
      'Search for your polling station on electoralsearch.eci.gov.in',
      'Enter your EPIC number or personal details to find your booth',
      'Your polling station is based on your registered address',
      'Voter slips are distributed before election day with booth details',
    ],
    proTips: [
      'Visit your polling station before election day to know the exact location',
      'Save the location on your phone maps for easy navigation',
    ],
    icon: 'mapPin',
  },
  {
    id: 5,
    title: 'Prepare Your Documents',
    description: 'Gather the required identification documents before election day.',
    details: [
      'Primary ID: EPIC (Voter ID Card)',
      'Alternatively: Aadhaar Card, Passport, Driving License, PAN Card',
      'Government-issued photo ID with your name is mandatory',
      'No documents needed for the actual voting process (just ID for verification)',
    ],
    proTips: [
      'Keep a photocopy of your Voter ID in case of issues at the booth',
      'Check that your photo on the ID is recognizable and not damaged',
    ],
    icon: 'folderOpen',
  },
  {
    id: 6,
    title: 'At the Polling Booth',
    description: 'Understand the step-by-step process of casting your vote on election day.',
    details: [
      'Queue up at your designated polling station',
      'Show your photo ID to the polling officer for verification',
      'Your name is checked against the electoral roll',
      'Indelible ink is applied to your left index finger',
      'Press the button next to your chosen candidate on the EVM',
      'Verify your vote on the VVPAT slip (visible for 7 seconds)',
      'Your vote is now cast — it is completely secret',
    ],
    proTips: [
      'If unsure about any candidate, you can choose NOTA (None of the Above)',
      'Polling officials are there to help — don\'t hesitate to ask for assistance',
      'Persons with disabilities can request assisted voting',
    ],
    icon: 'checkSquare',
  },
  {
    id: 7,
    title: 'After Voting',
    description: 'What happens after you cast your vote and how to track results.',
    details: [
      'The indelible ink on your finger lasts 2-3 days',
      'Encourage friends and family to vote too',
      'Results are declared on the counting day (usually 2-3 days after polling)',
      'Track results live on results.eci.gov.in',
      'The Election Commission publishes detailed constituency-wise results',
    ],
    proTips: [
      'Take a selfie with your inked finger and share on social media to inspire others!',
      'Remember, your vote is secret — no one can force you to reveal your choice',
    ],
    icon: 'partyPopper',
  },
];

// ===== QUIZ DATA =====
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is the minimum age to vote in Indian elections?',
    options: ['16 years', '18 years', '21 years', '25 years'],
    correctIndex: 1,
    explanation: 'As per Article 326 of the Indian Constitution, every citizen who is 18 years of age or above is eligible to vote.',
  },
  {
    id: 2,
    question: 'What does NOTA stand for?',
    options: [
      'Not On The Agenda',
      'None of the Above',
      'National Order of Total Authority',
      'No Other Transparent Alternative',
    ],
    correctIndex: 1,
    explanation: 'NOTA (None of the Above) was introduced by the Supreme Court in 2013, allowing voters to reject all candidates.',
  },
  {
    id: 3,
    question: 'What is an EVM?',
    options: [
      'Electronic Voting Machine',
      'Election Verification Module',
      'Electoral Vote Monitor',
      'Emergency Voting Mechanism',
    ],
    correctIndex: 0,
    explanation: 'EVM stands for Electronic Voting Machine. India has been using EVMs since 1982, with nationwide adoption since 2004.',
  },
  {
    id: 4,
    question: 'What is the purpose of VVPAT?',
    options: [
      'To count votes digitally',
      'To verify the voter\'s identity',
      'To provide a paper trail for vote verification',
      'To prevent booth capturing',
    ],
    correctIndex: 2,
    explanation: 'VVPAT (Voter Verified Paper Audit Trail) prints a slip showing the candidate\'s name and symbol, visible for 7 seconds, to verify the vote was recorded correctly.',
  },
  {
    id: 5,
    question: 'Which body conducts elections in India?',
    options: [
      'Supreme Court of India',
      'Parliament of India',
      'Election Commission of India',
      'NITI Aayog',
    ],
    correctIndex: 2,
    explanation: 'The Election Commission of India (ECI) is an autonomous constitutional body responsible for administering election processes in India.',
  },
  {
    id: 6,
    question: 'What is the Model Code of Conduct?',
    options: [
      'A code for voters on election day',
      'Guidelines for political parties and candidates during elections',
      'A law that sets election dates',
      'A code for election officers',
    ],
    correctIndex: 1,
    explanation: 'The Model Code of Conduct is a set of guidelines issued by the ECI for political parties and candidates to ensure free and fair elections.',
  },
  {
    id: 7,
    question: 'How long before polling must campaigning stop?',
    options: ['12 hours', '24 hours', '48 hours', '72 hours'],
    correctIndex: 2,
    explanation: 'Campaigning must cease 48 hours before the polling time ends. This period is called the "silent period."',
  },
  {
    id: 8,
    question: 'What is the EPIC card?',
    options: [
      'A credit card for government employees',
      'Electors Photo Identity Card (Voter ID)',
      'Election Process Information Certificate',
      'Electronic Personal Identity Card',
    ],
    correctIndex: 1,
    explanation: 'EPIC stands for Electors Photo Identity Card, commonly known as the Voter ID Card. It serves as proof of identity for voting.',
  },
  {
    id: 9,
    question: 'Which form is used for new voter registration?',
    options: ['Form 1', 'Form 6', 'Form 8', 'Form 11'],
    correctIndex: 1,
    explanation: 'Form 6 is used for new voter registration. Form 8 is used for corrections, and Form 6A is for overseas voter registration.',
  },
  {
    id: 10,
    question: 'What is applied on the voter\'s finger after voting?',
    options: [
      'Temporary ink',
      'Indelible ink',
      'UV-reactive stamp',
      'Digital fingerprint marker',
    ],
    correctIndex: 1,
    explanation: 'Indelible ink is applied on the left index finger to prevent duplicate voting. It contains silver nitrate and lasts 2-3 days.',
  },
];

// ===== CHATBOT FAQ =====
export interface FAQEntry {
  keywords: string[];
  question: string;
  answer: string;
}

export const faqDatabase: FAQEntry[] = [
  {
    keywords: ['register', 'registration', 'sign up', 'enroll', 'enrol'],
    question: 'How do I register to vote?',
    answer: 'You can register to vote online through the NVSP portal (voters.eci.gov.in) or the Voter Helpline App. Fill out Form 6, upload your photo and address/age proof, and submit. A Booth Level Officer will verify your details. You can also visit your local Electoral Registration Office (ERO) in person.',
  },
  {
    keywords: ['nota', 'none of the above', 'reject'],
    question: 'What is NOTA?',
    answer: 'NOTA stands for "None of the Above." It was introduced by the Supreme Court in 2013. If you don\'t want to vote for any candidate, you can press the NOTA button on the EVM. However, even if NOTA gets the most votes, the candidate with the next highest votes still wins.',
  },
  {
    keywords: ['moved', 'shift', 'relocate', 'transfer', 'new city', 'different city'],
    question: 'Can I vote if I moved to a different city?',
    answer: 'If you\'ve moved, you need to transfer your voter registration to your new constituency. Fill Form 6A on the NVSP portal to shift your registration. Until the transfer is complete, you can vote at your previously registered constituency. Plan ahead as the process can take a few weeks.',
  },
  {
    keywords: ['document', 'id', 'identity', 'proof', 'carry', 'bring'],
    question: 'What documents do I need to vote?',
    answer: 'You need a valid photo ID to vote. The primary ID is your EPIC (Voter ID Card), but you can also use: Aadhaar Card, Passport, Driving License, PAN Card, or any government-issued photo ID. Just make sure your name matches the electoral roll.',
  },
  {
    keywords: ['evm', 'machine', 'electronic'],
    question: 'How does the EVM work?',
    answer: 'The Electronic Voting Machine (EVM) has two units: the Control Unit (with the polling officer) and the Ballot Unit (in the voting compartment). The ballot unit displays candidate names and party symbols. Press the button next to your chosen candidate. The VVPAT then displays a paper slip for 7 seconds to verify your vote.',
  },
  {
    keywords: ['age', 'eligible', 'eligibility', 'old enough', 'minimum age'],
    question: 'Am I eligible to vote?',
    answer: 'To vote in India, you must be: (1) a citizen of India, (2) at least 18 years old on the qualifying date (January 1 of the revision year), (3) a resident of the constituency, and (4) not disqualified under any law. If you meet these criteria, you\'re eligible!',
  },
  {
    keywords: ['polling', 'station', 'booth', 'where', 'location', 'find'],
    question: 'How do I find my polling station?',
    answer: 'Visit electoralsearch.eci.gov.in and enter your EPIC number or personal details. It will show your exact polling station address. You can also check through the Voter Helpline App (available on Android and iOS) or call 1950.',
  },
  {
    keywords: ['vvpat', 'paper', 'trail', 'verify', 'verification'],
    question: 'What is VVPAT?',
    answer: 'VVPAT (Voter Verified Paper Audit Trail) is a machine attached to the EVM that prints a small paper slip showing the candidate\'s name and party symbol after you vote. The slip is visible for 7 seconds through a glass window, then drops into a sealed box. This ensures your vote was recorded correctly.',
  },
  {
    keywords: ['result', 'counting', 'when', 'winner', 'declared'],
    question: 'When are results declared?',
    answer: 'Vote counting typically happens 2-3 days after the last phase of polling. Counting starts at 8 AM at designated centers. Postal ballots are counted first, followed by EVM results in rounds. Results are displayed live on results.eci.gov.in and through media. The entire process usually completes within a day.',
  },
  {
    keywords: ['ink', 'finger', 'mark', 'indelible'],
    question: 'What is the ink mark on the finger?',
    answer: 'Indelible ink (containing silver nitrate) is applied on the left index finger nail and cuticle before you vote. This prevents duplicate voting. The mark typically lasts 2-3 days and cannot be easily removed. It\'s a proud symbol of having participated in democracy!',
  },
  {
    keywords: ['model code', 'conduct', 'mcc', 'rules'],
    question: 'What is the Model Code of Conduct?',
    answer: 'The Model Code of Conduct (MCC) is a set of guidelines for political parties and candidates that comes into effect once elections are announced. Key rules include: no new government schemes, no appeals based on religion/caste, spending limits, and restrictions on using government resources for campaigning.',
  },
  {
    keywords: ['online', 'internet', 'digital', 'remote voting'],
    question: 'Can I vote online?',
    answer: 'Currently, India does not allow online voting for general elections. You must vote in person at your designated polling station using the EVM. However, voter registration and many other services are available online through the NVSP portal.',
  },
  {
    keywords: ['abroad', 'nri', 'overseas', 'foreign'],
    question: 'Can NRIs vote?',
    answer: 'Yes! NRIs (Non-Resident Indians) can register as overseas voters under Section 20A of the Representation of the People Act. Register through Form 6A on the NVSP portal. However, you currently need to be present at your registered polling station in India to cast your vote.',
  },
  {
    keywords: ['disability', 'disabled', 'wheelchair', 'blind', 'accessible'],
    question: 'What facilities are available for voters with disabilities?',
    answer: 'The ECI provides several facilities: wheelchair ramps at polling stations, Braille-enabled EVMs for visually impaired voters, assistance by a companion of choice, priority in queues, pick-and-drop facility on request, and specially trained polling staff to assist.',
  },
  {
    keywords: ['first time', 'new voter', 'beginner', 'never voted'],
    question: 'I\'m voting for the first time. What should I know?',
    answer: 'Welcome to democracy! Here\'s your checklist: (1) Register on voters.eci.gov.in, (2) Get your Voter ID (EPIC), (3) Find your polling station, (4) Carry a valid photo ID, (5) Go to your booth on election day, (6) Press the button next to your candidate on the EVM, (7) Verify on VVPAT, (8) Get your ink mark. That\'s it — you\'ve voted! 🎉',
  },
  {
    keywords: ['complaint', 'report', 'fraud', 'problem', 'issue', 'irregularity'],
    question: 'How do I report an election irregularity?',
    answer: 'You can report issues through: the cVIGIL app (for MCC violations with photo/video evidence), calling 1950 (Voter Helpline), contacting your District Election Officer, or filing a complaint on the ECI website. All complaints are taken seriously and investigated.',
  },
  {
    keywords: ['proxy', 'postal', 'mail', 'absentee'],
    question: 'What are postal and proxy voting?',
    answer: 'Postal voting is available for service voters (armed forces, diplomats), voters on election duty, persons in preventive detention, and senior citizens (85+)/PwD. Proxy voting is currently limited to classified service voters. Regular citizens must vote in person at their polling station.',
  },
  {
    keywords: ['help', 'hello', 'hi', 'hey', 'start'],
    question: 'Hello! How can I help?',
    answer: 'Hi there! 👋 I\'m your Election Education Assistant. I can help you with:\n\n• Voter registration process\n• Eligibility requirements\n• Finding your polling station\n• Understanding EVMs & VVPAT\n• Required documents\n• NOTA and voting options\n• Election results & timeline\n\nJust ask me anything about the election process!',
  },
];

// ===== STATS DATA =====
export interface StatItem {
  label: string;
  value: string;
  suffix: string;
  icon: string;
}

export const statsData: StatItem[] = [
  { label: 'Eligible Voters', value: '950', suffix: 'M+', icon: 'users' },
  { label: 'Polling Stations', value: '1', suffix: 'M+', icon: 'building' },
  { label: 'Digital EVMs', value: '100', suffix: '%', icon: 'monitor' },
  { label: 'Constituencies', value: '543', suffix: '', icon: 'mapPin' },
];

// ===== CHECKLIST DATA =====
export interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export const checklistItems: ChecklistItem[] = [
  {
    id: 'register',
    label: 'Register as a Voter',
    description: 'Complete your voter registration on the NVSP portal',
    icon: 'userPlus',
  },
  {
    id: 'voter-id',
    label: 'Get Your Voter ID (EPIC)',
    description: 'Receive or download your e-EPIC card',
    icon: 'creditCard',
  },
  {
    id: 'polling-station',
    label: 'Find Your Polling Station',
    description: 'Locate and visit your designated polling booth',
    icon: 'mapPin',
  },
  {
    id: 'documents',
    label: 'Prepare Your Documents',
    description: 'Keep your photo ID ready for election day',
    icon: 'folderOpen',
  },
  {
    id: 'candidates',
    label: 'Research Your Candidates',
    description: 'Learn about the candidates in your constituency',
    icon: 'search',
  },
  {
    id: 'plan',
    label: 'Plan Your Election Day',
    description: 'Decide when to go, arrange transport if needed',
    icon: 'calendar',
  },
];

// ===== VOTING METHODS =====
export interface VotingMethod {
  title: string;
  description: string;
  process: string[];
  eligibility: string;
  icon: string;
  color: string;
}

export const votingMethods: VotingMethod[] = [
  {
    title: 'In-Person (EVM)',
    description: 'The standard method for most voters — cast your vote at a polling station using an Electronic Voting Machine.',
    process: [
      'Go to your designated polling station',
      'Show your photo ID for verification',
      'Get indelible ink on your finger',
      'Enter the voting compartment',
      'Press the button next to your candidate on the EVM',
      'Verify via VVPAT slip',
    ],
    eligibility: 'All registered voters in their constituency',
    icon: 'monitor',
    color: '#3b82f6',
  },
  {
    title: 'Postal Ballot',
    description: 'Vote by mail for those who cannot visit the polling station in person due to duty or special circumstances.',
    process: [
      'Apply for a postal ballot through the prescribed form',
      'Receive the ballot paper by post',
      'Mark your choice on the ballot',
      'Seal and sign the declaration',
      'Send it back to the Returning Officer',
    ],
    eligibility: 'Service voters, election duty staff, senior citizens (85+), PwD voters',
    icon: 'mail',
    color: '#8b5cf6',
  },
  {
    title: 'Proxy Voting',
    description: 'Appoint someone to vote on your behalf — available for specific categories of service voters.',
    process: [
      'Apply to appoint a proxy through Form 13F',
      'The proxy must be a registered voter in the same constituency',
      'The proxy votes on your behalf at the polling station',
      'One person can be a proxy for only one voter',
    ],
    eligibility: 'Classified service voters (armed forces on active duty)',
    icon: 'userCheck',
    color: '#22c55e',
  },
];

// ===== SUGGESTED CHAT MESSAGES =====
export const suggestedMessages: string[] = [
  'How do I register to vote?',
  'What is NOTA?',
  'What documents do I need?',
  'Find my polling station',
  "I'm a first-time voter",
  'Can NRIs vote?',
];

// ===== STATES DATA =====
export const indianStates = [
  'National',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
