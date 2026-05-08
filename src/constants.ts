export interface UnitEconomics {
  label: string;
  homeSalon: number;
  derma: number;
  isHeader?: boolean;
  isTotal?: boolean;
}

export const TIME_FILTERS = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'] as const;
export type TimeFilter = typeof TIME_FILTERS[number];

export const PATIENT_JOURNEY_STEPS = [
  { id: 1, label: 'Admission & Pre-Op', status: 'completed' },
  { id: 2, label: 'Medical Consultation', status: 'completed' },
  { id: 3, label: 'Advanced Diagnostic', status: 'active' },
  { id: 4, label: 'Clinical Treatment', status: 'pending' },
  { id: 5, label: 'Post-Op Recovery', status: 'pending' },
  { id: 6, label: 'Transparency Feedback', status: 'pending' },
];

export const AI_STRATEGIC_INSIGHTS = {
  overview: [
    {
      problem: 'Weekend Supply Choke',
      reason: 'Demand spikes by 3.2x on Sat-Sun while supply remains linear.',
      solution: 'Tiered weekend incentives for technicians.',
      shortImpact: '+15% Utilization',
      longImpact: '25% Revenue Growth on weekends'
    },
    {
      problem: 'Derma CM3 Compression',
      reason: 'High idle time of expensive Laser equipment in tier-2 hubs.',
      solution: 'Hub-and-spoke referral model from local salon techs.',
      shortImpact: '10% Higher Equipment ROI',
      longImpact: 'Break-even in 8 months instead of 14'
    }
  ],
  matchmaking: [
    {
      problem: 'Dead-Mile Inefficiency',
      reason: 'Cluster density in West Zone is 40% higher than average, causing long travels.',
      solution: 'Deploy "Floating Hubs" (Mobile supply containers) for peak hours.',
      shortImpact: '-18% Dead-mile Travel',
      longImpact: '₹4.2L Monthly OpEx Saving'
    }
  ],
  supply_chain: [
    {
      problem: 'Product Waste Spike',
      reason: 'MNRF kit expiration tracking failing at North-East Hub.',
      solution: 'Automate "FEFO" (First-Expiry-First-Out) alerting via Transparency Protocol.',
      shortImpact: '-12% Inventory Waste',
      longImpact: '↑ 4% Operational EBITDA'
    }
  ]
};

export const TRANSPARENCY_DATA = [
  { month: 'Jan', wasteScore: 82, retention: 68 },
  { month: 'Feb', wasteScore: 85, retention: 72 },
  { month: 'Mar', wasteScore: 89, retention: 75 },
  { month: 'Apr', wasteScore: 94, retention: 82 },
];

export const DERMA_COMMAND_KPIs = [
  { label: 'Equipment ROI', value: '18.2%', target: '22%', status: 'warning' },
  { label: 'Medical Compliance', value: '99.9%', target: '100%', status: 'success' },
  { label: 'Certification Rate', value: '94%', target: '100%', status: 'warning' },
  { label: 'LTV (12M Projection)', value: '₹42,500', target: '₹35,000', status: 'success' },
];

export const CEO_DIRECTIVES = [
  {
    id: 1,
    title: 'Scale Supply +20%',
    context: 'Sunday utilization in West Zone hit 99%.',
    impact: '₹12L Revenue Opportunity',
    category: 'Supply'
  },
  {
    id: 2,
    title: 'Automate Smart-Loyalty',
    context: 'Users with Transparency Score >90 have 2x more retention.',
    impact: '+15% Repeat Rate',
    category: 'Growth'
  },
  {
    id: 3,
    title: 'Capex Audit: Laser Hubs',
    context: 'Tier-2 hubs Equipment ROI lagging by 4%.',
    impact: '₹25L OpEx Saving',
    category: 'Strategy'
  }
];

export const UNIT_ECONOMICS_TIMELINE: Record<TimeFilter, any[]> = {
  'Daily': [
    { name: '08:00', homeSalonCM: 320, dermaCM: 1800, revenue: 5200 },
    { name: '12:00', homeSalonCM: 450, dermaCM: 2400, revenue: 12500 },
    { name: '16:00', homeSalonCM: 380, dermaCM: 2100, revenue: 18400 },
    { name: '20:00', homeSalonCM: 410, dermaCM: 2250, revenue: 8400 },
  ],
  'Weekly': [
    { name: 'Mon', homeSalonCM: 410, dermaCM: 2100, revenue: 42000 },
    { name: 'Tue', homeSalonCM: 380, dermaCM: 1950, revenue: 38000 },
    { name: 'Wed', homeSalonCM: 440, dermaCM: 2300, revenue: 51000 },
    { name: 'Thu', homeSalonCM: 430, dermaCM: 2200, revenue: 48000 },
    { name: 'Fri', homeSalonCM: 480, dermaCM: 2600, revenue: 68000 },
    { name: 'Sat', homeSalonCM: 550, dermaCM: 3100, revenue: 95000 },
    { name: 'Sun', homeSalonCM: 520, dermaCM: 2900, revenue: 88000 },
  ],
  'Monthly': [
    { name: 'W1', homeSalonCM: 1850, dermaCM: 10500, revenue: 285000 },
    { name: 'W2', homeSalonCM: 1920, dermaCM: 11200, revenue: 312000 },
    { name: 'W3', homeSalonCM: 2100, dermaCM: 12400, revenue: 385000 },
    { name: 'W4', homeSalonCM: 2450, dermaCM: 14500, revenue: 465000 },
  ],
  'Quarterly': [
    { name: 'Jan', homeSalonCM: 8200, dermaCM: 48000, revenue: 1250000 },
    { name: 'Feb', homeSalonCM: 8500, dermaCM: 52000, revenue: 1180000 },
    { name: 'Mar', homeSalonCM: 9800, dermaCM: 64000, revenue: 1450000 },
  ],
  'Yearly': [
    { name: 'Q1', homeSalonCM: 26000, dermaCM: 165000, revenue: 3800000 },
    { name: 'Q2', homeSalonCM: 29000, dermaCM: 185000, revenue: 4200000 },
    { name: 'Q3', homeSalonCM: 32000, dermaCM: 215000, revenue: 4800000 },
    { name: 'Q4', homeSalonCM: 45000, dermaCM: 285000, revenue: 6500000 },
  ],
};

export const UNIT_ECONOMICS_DATA: Record<TimeFilter, UnitEconomics[]> = {
  'Daily': [
    { label: 'Average Order Value (AOV)', homeSalon: 1150, derma: 4200, isHeader: true },
    { label: 'Service Cost (Payouts)', homeSalon: -690, derma: -1680 },
    { label: 'Product Cost (Used)', homeSalon: -95, derma: -420 },
    { label: 'CM1 (Gross Margin)', homeSalon: 365, derma: 2100, isTotal: true },
    { label: 'Platform Fee / Commission', homeSalon: 172, derma: 840 },
    { label: 'Marketing (CAC Sharing)', homeSalon: -115, derma: -750 },
    { label: 'CM2 (Operating Margin)', homeSalon: 422, derma: 2190, isTotal: true },
  ],
  'Weekly': [
    { label: 'Average Order Value (AOV)', homeSalon: 1200, derma: 4500, isHeader: true },
    { label: 'Service Cost (Payouts)', homeSalon: -720, derma: -1800 },
    { label: 'Product Cost (Used)', homeSalon: -100, derma: -450 },
    { label: 'CM1 (Gross Margin)', homeSalon: 380, derma: 2250, isTotal: true },
    { label: 'Platform Fee / Commission', homeSalon: 180, derma: 900 },
    { label: 'Marketing (CAC Sharing)', homeSalon: -120, derma: -800 },
    { label: 'CM2 (Operating Margin)', homeSalon: 440, derma: 2350, isTotal: true },
    { label: 'Logistics / Dead-mile', homeSalon: -80, derma: -150 },
    { label: 'Customer Acquisition (Blended)', homeSalon: -250, derma: -1200 },
    { label: 'CM3 (Contribution Margin)', homeSalon: 110, derma: 1000, isTotal: true },
  ],
  'Monthly': [
    { label: 'Average Order Value (AOV)', homeSalon: 1250, derma: 4800, isHeader: true },
    { label: 'Service Cost (Payouts)', homeSalon: -750, derma: -1920 },
    { label: 'Product Cost (Used)', homeSalon: -105, derma: -480 },
    { label: 'CM1 (Gross Margin)', homeSalon: 405, derma: 2400, isTotal: true },
  ],
  'Quarterly': [
    { label: 'Average Order Value (AOV)', homeSalon: 1300, derma: 5100, isHeader: true },
    { label: 'Service Cost (Payouts)', homeSalon: -780, derma: -2040 },
    { label: 'Product Cost (Used)', homeSalon: -110, derma: -510 },
    { label: 'CM1 (Gross Margin)', homeSalon: 410, derma: 2550, isTotal: true },
  ],
  'Yearly': [
    { label: 'Average Order Value (AOV)', homeSalon: 1450, derma: 5800, isHeader: true },
    { label: 'Service Cost (Payouts)', homeSalon: -870, derma: -2320 },
    { label: 'Product Cost (Used)', homeSalon: -120, derma: -580 },
    { label: 'CM1 (Gross Margin)', homeSalon: 460, derma: 2900, isTotal: true },
  ],
};

export const DEMAND_SUPPLY_DATA: Record<TimeFilter, any[]> = {
  'Daily': [
    { name: '08:00', demand: 120, supply: 100, util: 120, deadMile: 1.2 },
    { name: '12:00', demand: 300, supply: 250, util: 120, deadMile: 0.8 },
    { name: '16:00', demand: 450, supply: 300, util: 150, deadMile: 3.5 },
    { name: '20:00', demand: 280, supply: 280, util: 100, deadMile: 2.1 },
  ],
  'Weekly': [
    { name: 'Mon', demand: 400, supply: 380, util: 105, deadMile: 2.1 },
    { name: 'Tue', demand: 300, supply: 390, util: 77, deadMile: 2.3 },
    { name: 'Wed', demand: 520, supply: 400, util: 130, deadMile: 2.8 },
    { name: 'Thu', demand: 480, supply: 410, util: 117, deadMile: 3.2 },
    { name: 'Fri', demand: 700, supply: 430, util: 162, deadMile: 4.5 },
    { name: 'Sat', demand: 950, supply: 500, util: 190, deadMile: 5.2 },
    { name: 'Sun', demand: 880, supply: 480, util: 183, deadMile: 6.8 },
  ],
  'Monthly': [
    { name: 'W1', demand: 2400, supply: 2200, util: 109, deadMile: 3.1 },
    { name: 'W2', demand: 2100, supply: 2300, util: 91, deadMile: 3.8 },
    { name: 'W3', demand: 2800, supply: 2400, util: 116, deadMile: 2.5 },
    { name: 'W4', demand: 3500, supply: 2600, util: 134, deadMile: 4.2 },
  ],
  'Quarterly': [
    { name: 'M1', demand: 10200, supply: 9800, util: 104, deadMile: 3.2 },
    { name: 'M2', demand: 11500, supply: 10500, util: 109, deadMile: 3.5 },
    { name: 'M3', demand: 14000, supply: 11000, util: 127, deadMile: 3.8 },
  ],
  'Yearly': [
    { name: 'Q1', demand: 42000, supply: 38000, util: 110, deadMile: 3.3 },
    { name: 'Q2', demand: 48000, supply: 42000, util: 114, deadMile: 3.7 },
    { name: 'Q3', demand: 55000, supply: 46000, util: 119, deadMile: 4.1 },
    { name: 'Q4', demand: 72000, supply: 52000, util: 138, deadMile: 3.9 },
  ],
};

export const DERMA_HISTORICAL_DATA = [
  { month: 'Jan', revenue: 1.2, margin: 12, users: 150 },
  { month: 'Feb', revenue: 1.5, margin: 14, users: 180 },
  { month: 'Mar', revenue: 2.1, margin: 18, users: 240 },
  { month: 'Apr', revenue: 2.8, margin: 22, users: 310 },
  { month: 'May', revenue: 3.5, margin: 25, users: 400 },
];

export const DERMA_DOCTORS = [
  { 
    id: 'dr1', 
    name: 'Dr. Raju', 
    age: 42, 
    gender: 'Male', 
    pedigree: 'MD (Dermatology) - AIIMS', 
    specialty: 'Laser & Aesthetics',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Occupied', 
    patientsCount: 3,
    queue: [
      { name: 'Ram', status: 'In-Treatment', progress: 85, lastStep: 'Laser 3rd Session', waitTime: 'N/A', procedure: 'Laser Hair Reduction', priority: 'High' },
      { name: 'Shyam', status: 'Waiting', progress: 0, lastStep: 'Check-in Done', waitTime: '12m', procedure: 'Chemical Peel', priority: 'Medium' },
      { name: 'Ramu', status: 'Waiting', progress: 0, lastStep: 'Initial Consultation', waitTime: '45m', procedure: 'HydraFacial', priority: 'Low' }
    ],
    patients: [] // For backward compatibility if needed
  },
  { 
    id: 'dr2', 
    name: 'Dr. Priya', 
    age: 38, 
    gender: 'Female', 
    pedigree: 'MD - Maulana Azad Medical', 
    specialty: 'Clinical Dermatology',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Available', 
    patientsCount: 0,
    queue: [],
    patients: []
  },
  { 
    id: 'dr3', 
    name: 'Dr. Sameer', 
    age: 45, 
    gender: 'Male', 
    pedigree: 'MD - CMC Vellore', 
    specialty: 'Cosmetic Surgeon',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Occupied', 
    patientsCount: 1,
    queue: [
      { name: 'Amit', status: 'In-Treatment', progress: 60, lastStep: 'PRP Session 2', waitTime: 'N/A', procedure: 'MNRF', priority: 'High' }
    ],
    patients: []
  },
];

export const FACILITY_ROOMS = [
  { id: 'R-01', name: 'Room 01', status: 'Occupied', patient: 'Ram', dr: 'Dr. Raju' },
  { id: 'R-02', name: 'Room 02', status: 'Cleaning', patient: null, dr: null },
  { id: 'R-03', name: 'Room 03', status: 'Available', patient: null, dr: null },
  { id: 'R-04', name: 'Room 04', status: 'Cleaning', patient: null, dr: null },
  { id: 'R-05', name: 'Room 05', status: 'Occupied', patient: 'Amit', dr: 'Dr. Sameer' },
  { id: 'R-06', name: 'Room 06', status: 'Available', patient: null, dr: null },
];

export const DR_AVAILABILITY: Record<string, any[]> = {
  'dr1': Array.from({ length: 30 }, (_, i) => {
    const date = new Date(2026, 4, 4 + i); // Starts May 04
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      day: days[date.getDay()],
      date: `${months[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}`,
      slots: [
        { time: '09:00 AM', status: Math.random() > 0.5 ? 'available' : 'booked' },
        { time: '11:00 AM', status: Math.random() > 0.4 ? 'available' : 'booked' },
        { time: '02:00 PM', status: Math.random() > 0.6 ? 'available' : 'booked' },
        { time: '04:00 PM', status: Math.random() > 0.3 ? 'available' : 'booked' }
      ]
    };
  }),
  'dr2': Array.from({ length: 30 }, (_, i) => {
    const date = new Date(2026, 4, 4 + i);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      day: days[date.getDay()],
      date: `${months[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}`,
      slots: [
        { time: '10:00 AM', status: Math.random() > 0.3 ? 'available' : 'booked' },
        { time: '01:00 PM', status: Math.random() > 0.5 ? 'available' : 'booked' },
        { time: '03:00 PM', status: Math.random() > 0.4 ? 'available' : 'booked' }
      ]
    };
  }),
  'dr3': Array.from({ length: 30 }, (_, i) => {
    const date = new Date(2026, 4, 4 + i);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      day: days[date.getDay()],
      date: `${months[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}`,
      slots: [
        { time: '09:00 AM', status: Math.random() > 0.6 ? 'available' : 'booked' },
        { time: '12:00 PM', status: Math.random() > 0.4 ? 'available' : 'booked' },
        { time: '03:00 PM', status: Math.random() > 0.5 ? 'available' : 'booked' },
        { time: '05:00 PM', status: Math.random() > 0.7 ? 'available' : 'booked' }
      ]
    };
  })
};

export const DERMA_SERVICE_DETAILS = [
  { name: 'HydraFacial', sessions: 420, price: '₹4,500', margin: '45%', growth: '+12%' },
  { name: 'MNRF (Micro-needling)', sessions: 180, price: '₹12,000', margin: '55%', growth: '+25%' },
  { name: 'Laser Hair Reduction', sessions: 850, price: '₹2,500', margin: '65%', growth: '+8%' },
  { name: 'Chemical Peel', sessions: 310, price: '₹3,000', margin: '50%', growth: '+15%' },
];

export const HOME_SALON_LOCATIONS = [
  { id: 'loc1', name: 'South Mumbai', revenue: '₹42.5L', bookings: 1250, utilization: '92%', status: 'high' },
  { id: 'loc2', name: 'Bandra-West', revenue: '₹38.2L', bookings: 1120, utilization: '88%', status: 'high' },
  { id: 'loc3', name: 'Indiranagar, BLR', revenue: '₹29.8L', bookings: 980, utilization: '82%', status: 'medium' },
  { id: 'loc4', name: 'Gurgaon Sec-45', revenue: '₹45.1L', bookings: 1420, utilization: '95%', status: 'high' },
  { id: 'loc5', name: 'Whitefield, BLR', revenue: '₹22.4L', bookings: 750, utilization: '65%', status: 'low' },
];

export const HOME_SALON_TRENDS: Record<string, Record<TimeFilter, any[]>> = {
  'loc1': {
    'Daily': [
      { name: '08:00', revenue: 15, bookings: 5, utilization: 40, conversion: 12, repeat: 65 },
      { name: '12:00', revenue: 45, bookings: 15, utilization: 85, conversion: 28, repeat: 72 },
      { name: '16:00', revenue: 85, bookings: 28, utilization: 95, conversion: 42, repeat: 78 },
      { name: '20:00', revenue: 60, bookings: 20, utilization: 75, conversion: 35, repeat: 80 },
    ],
    'Weekly': [
      { name: 'Mon', revenue: 120, bookings: 40, utilization: 82, conversion: 30, repeat: 68 },
      { name: 'Tue', revenue: 110, bookings: 38, utilization: 78, conversion: 32, repeat: 70 },
      { name: 'Wed', revenue: 140, bookings: 48, utilization: 88, conversion: 38, repeat: 75 },
      { name: 'Thu', revenue: 135, bookings: 46, utilization: 85, conversion: 36, repeat: 74 },
      { name: 'Fri', revenue: 210, bookings: 75, utilization: 92, conversion: 45, repeat: 82 },
      { name: 'Sat', revenue: 350, bookings: 120, utilization: 98, conversion: 55, repeat: 85 },
      { name: 'Sun', revenue: 320, bookings: 110, utilization: 95, conversion: 52, repeat: 84 },
    ],
    'Monthly': [
      { name: 'W1', revenue: 850, bookings: 280, utilization: 88, conversion: 38, repeat: 72 },
      { name: 'W2', revenue: 920, bookings: 310, utilization: 90, conversion: 40, repeat: 74 },
      { name: 'W3', revenue: 1100, bookings: 380, utilization: 92, conversion: 44, repeat: 76 },
      { name: 'W4', revenue: 1350, bookings: 450, utilization: 95, conversion: 48, repeat: 80 },
    ],
    'Quarterly': [
      { name: 'M1', revenue: 3800, bookings: 1250, utilization: 90, conversion: 42, repeat: 75 },
      { name: 'M2', revenue: 4200, bookings: 1400, utilization: 92, conversion: 45, repeat: 77 },
      { name: 'M3', revenue: 5100, bookings: 1750, utilization: 94, conversion: 50, repeat: 80 },
    ],
    'Yearly': [
      { name: 'Q1', revenue: 12500, bookings: 4200, utilization: 88, conversion: 40, repeat: 74 },
      { name: 'Q2', revenue: 14200, bookings: 4800, utilization: 90, conversion: 43, repeat: 76 },
      { name: 'Q3', revenue: 16800, bookings: 5600, utilization: 92, conversion: 46, repeat: 78 },
      { name: 'Q4', revenue: 21500, bookings: 7200, utilization: 95, conversion: 52, repeat: 82 },
    ],
  },
  'loc2': {
    'Daily': [{ name: '08:00', revenue: 12, bookings: 4, utilization: 35, conversion: 10, repeat: 60 }, { name: '12:00', revenue: 38, bookings: 12, utilization: 78, conversion: 25, repeat: 70 }, { name: '16:00', revenue: 75, bookings: 25, utilization: 90, conversion: 38, repeat: 75 }, { name: '20:00', revenue: 55, bookings: 18, utilization: 70, conversion: 32, repeat: 78 }],
    'Weekly': [{ name: 'Mon', revenue: 100, bookings: 35, utilization: 80, conversion: 28, repeat: 66 }, { name: 'Tue', revenue: 95, bookings: 32, utilization: 75, conversion: 30, repeat: 68 }, { name: 'Wed', revenue: 125, bookings: 42, utilization: 85, conversion: 35, repeat: 72 }, { name: 'Thu', revenue: 115, bookings: 40, utilization: 82, conversion: 34, repeat: 71 }, { name: 'Fri', revenue: 190, bookings: 65, utilization: 88, conversion: 42, repeat: 80 }, { name: 'Sat', revenue: 310, bookings: 105, utilization: 95, conversion: 52, repeat: 82 }, { name: 'Sun', revenue: 280, bookings: 95, utilization: 92, conversion: 48, repeat: 81 }],
    'Monthly': [{ name: 'W1', revenue: 780, bookings: 260, utilization: 85, conversion: 34, repeat: 70 }, { name: 'W2', revenue: 850, bookings: 290, utilization: 87, conversion: 36, repeat: 73 }, { name: 'W3', revenue: 980, bookings: 340, utilization: 90, conversion: 40, repeat: 75 }, { name: 'W4', revenue: 1200, bookings: 410, utilization: 92, conversion: 45, repeat: 78 }],
    'Quarterly': [{ name: 'M1', revenue: 3500, bookings: 1150, utilization: 88, conversion: 40, repeat: 72 }, { name: 'M2', revenue: 3900, bookings: 1300, utilization: 90, conversion: 42, repeat: 75 }, { name: 'M3', revenue: 4700, bookings: 1600, utilization: 92, conversion: 46, repeat: 78 }],
    'Yearly': [{ name: 'Q1', revenue: 11500, bookings: 3900, utilization: 87, conversion: 38, repeat: 71 }, { name: 'Q2', revenue: 13000, bookings: 4400, utilization: 89, conversion: 40, repeat: 73 }, { name: 'Q3', revenue: 15500, bookings: 5200, utilization: 91, conversion: 44, repeat: 75 }, { name: 'Q4', revenue: 19800, bookings: 6700, utilization: 93, conversion: 48, repeat: 80 }],
  },
  'loc3': {
    'Daily': [{ name: '08:00', revenue: 10, bookings: 3, utilization: 30, conversion: 8, repeat: 55 }, { name: '12:00', revenue: 30, bookings: 10, utilization: 70, conversion: 20, repeat: 65 }, { name: '16:00', revenue: 60, bookings: 20, utilization: 85, conversion: 32, repeat: 70 }, { name: '20:00', revenue: 45, bookings: 15, utilization: 65, conversion: 28, repeat: 72 }],
    'Weekly': [{ name: 'Mon', revenue: 80, bookings: 28, utilization: 75, conversion: 25, repeat: 62 }, { name: 'Tue', revenue: 75, bookings: 26, utilization: 70, conversion: 26, repeat: 64 }, { name: 'Wed', revenue: 100, bookings: 34, utilization: 80, conversion: 30, repeat: 68 }, { name: 'Thu', revenue: 95, bookings: 32, utilization: 78, conversion: 29, repeat: 67 }, { name: 'Fri', revenue: 150, bookings: 52, utilization: 84, conversion: 38, repeat: 75 }, { name: 'Sat', revenue: 250, bookings: 85, utilization: 90, conversion: 45, repeat: 78 }, { name: 'Sun', revenue: 220, bookings: 75, utilization: 88, conversion: 42, repeat: 77 }],
    'Monthly': [{ name: 'W1', revenue: 650, bookings: 220, utilization: 80, conversion: 28, repeat: 65 }, { name: 'W2', revenue: 720, bookings: 250, utilization: 83, conversion: 30, repeat: 68 }, { name: 'W3', revenue: 850, bookings: 300, utilization: 86, conversion: 33, repeat: 70 }, { name: 'W4', revenue: 1050, bookings: 360, utilization: 89, conversion: 38, repeat: 74 }],
    'Quarterly': [{ name: 'M1', revenue: 2900, bookings: 980, utilization: 84, conversion: 32, repeat: 68 }, { name: 'M2', revenue: 3300, bookings: 1100, utilization: 86, conversion: 35, repeat: 70 }, { name: 'M3', revenue: 4000, bookings: 1350, utilization: 88, conversion: 40, repeat: 73 }],
    'Yearly': [{ name: 'Q1', revenue: 9500, bookings: 3300, utilization: 83, conversion: 30, repeat: 67 }, { name: 'Q2', revenue: 10800, bookings: 3800, utilization: 85, conversion: 33, repeat: 69 }, { name: 'Q3', revenue: 12500, bookings: 4400, utilization: 87, conversion: 36, repeat: 71 }, { name: 'Q4', revenue: 16200, bookings: 5500, utilization: 90, conversion: 42, repeat: 76 }],
  },
  'loc4': {
    'Daily': [{ name: '08:00', revenue: 20, bookings: 7, utilization: 45, conversion: 15, repeat: 70 }, { name: '12:00', revenue: 55, bookings: 18, utilization: 90, conversion: 35, repeat: 80 }, { name: '16:00', revenue: 95, bookings: 32, utilization: 98, conversion: 48, repeat: 85 }, { name: '20:00', revenue: 75, bookings: 25, utilization: 80, conversion: 40, repeat: 82 }],
    'Weekly': [{ name: 'Mon', revenue: 150, bookings: 50, utilization: 88, conversion: 38, repeat: 75 }, { name: 'Tue', revenue: 140, bookings: 46, utilization: 85, conversion: 36, repeat: 74 }, { name: 'Wed', revenue: 180, bookings: 60, utilization: 92, conversion: 42, repeat: 78 }, { name: 'Thu', revenue: 170, bookings: 58, utilization: 90, conversion: 40, repeat: 77 }, { name: 'Fri', revenue: 260, bookings: 90, utilization: 95, conversion: 52, repeat: 85 }, { name: 'Sat', revenue: 420, bookings: 145, utilization: 100, conversion: 65, repeat: 90 }, { name: 'Sun', revenue: 380, bookings: 130, utilization: 98, conversion: 60, repeat: 88 }],
    'Monthly': [{ name: 'W1', revenue: 1050, bookings: 360, utilization: 92, conversion: 45, repeat: 82 }, { name: 'W2', revenue: 1150, bookings: 400, utilization: 94, conversion: 48, repeat: 84 }, { name: 'W3', revenue: 1350, bookings: 460, utilization: 96, conversion: 52, repeat: 86 }, { name: 'W4', revenue: 1650, bookings: 560, utilization: 98, conversion: 58, repeat: 90 }],
    'Quarterly': [{ name: 'M1', revenue: 4500, bookings: 1550, utilization: 94, conversion: 50, repeat: 85 }, { name: 'M2', revenue: 5200, bookings: 1800, utilization: 96, conversion: 54, repeat: 88 }, { name: 'M3', revenue: 6300, bookings: 2200, utilization: 98, conversion: 60, repeat: 92 }],
    'Yearly': [{ name: 'Q1', revenue: 14500, bookings: 5000, utilization: 93, conversion: 48, repeat: 84 }, { name: 'Q2', revenue: 16500, bookings: 5700, utilization: 95, conversion: 52, repeat: 86 }, { name: 'Q3', revenue: 19500, bookings: 6800, utilization: 97, conversion: 56, repeat: 88 }, { name: 'Q4', revenue: 24500, bookings: 8500, utilization: 99, conversion: 62, repeat: 93 }],
  },
  'loc5': {
    'Daily': [{ name: '08:00', revenue: 8, bookings: 2, utilization: 25, conversion: 5, repeat: 50 }, { name: '12:00', revenue: 22, bookings: 7, utilization: 60, conversion: 15, repeat: 55 }, { name: '16:00', revenue: 45, bookings: 14, utilization: 75, conversion: 22, repeat: 60 }, { name: '20:00', revenue: 35, bookings: 10, utilization: 55, conversion: 18, repeat: 62 }],
    'Weekly': [{ name: 'Mon', revenue: 65, bookings: 22, utilization: 68, conversion: 18, repeat: 58 }, { name: 'Tue', revenue: 60, bookings: 20, utilization: 64, conversion: 15, repeat: 55 }, { name: 'Wed', revenue: 85, bookings: 28, utilization: 72, conversion: 20, repeat: 60 }, { name: 'Thu', revenue: 80, bookings: 26, utilization: 70, conversion: 19, repeat: 59 }, { name: 'Fri', revenue: 120, bookings: 40, utilization: 78, conversion: 28, repeat: 65 }, { name: 'Sat', revenue: 200, bookings: 68, utilization: 85, conversion: 35, repeat: 70 }, { name: 'Sun', revenue: 180, bookings: 60, utilization: 82, conversion: 32, repeat: 68 }],
    'Monthly': [{ name: 'W1', revenue: 550, bookings: 180, utilization: 72, conversion: 22, repeat: 62 }, { name: 'W2', revenue: 620, bookings: 210, utilization: 75, conversion: 24, repeat: 64 }, { name: 'W3', revenue: 750, bookings: 250, utilization: 78, conversion: 28, repeat: 66 }, { name: 'W4', revenue: 950, bookings: 320, utilization: 82, conversion: 32, repeat: 70 }],
    'Quarterly': [{ name: 'M1', revenue: 2400, bookings: 800, utilization: 76, conversion: 26, repeat: 68 }, { name: 'M2', revenue: 2800, bookings: 950, utilization: 79, conversion: 29, repeat: 71 }, { name: 'M3', revenue: 3500, bookings: 1200, utilization: 82, conversion: 34, repeat: 75 }],
    'Yearly': [{ name: 'Q1', revenue: 8200, bookings: 2800, utilization: 75, conversion: 24, repeat: 65 }, { name: 'Q2', revenue: 9500, bookings: 3200, utilization: 78, conversion: 27, repeat: 68 }, { name: 'Q3', revenue: 11200, bookings: 3800, utilization: 80, conversion: 30, repeat: 70 }, { name: 'Q4', revenue: 14500, bookings: 4900, utilization: 83, conversion: 36, repeat: 75 }],
  }
};

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  section: string;
  status: 'success' | 'warning' | 'error' | 'info';
  details: string;
}

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'log-1', timestamp: '2026-05-03T08:30:00Z', user: 'SYSTEM', action: 'CORE_INIT', section: 'Global', status: 'success', details: 'Operational intelligence core v2.4.1 initialized.' },
  { id: 'log-2', timestamp: '2026-05-03T09:15:00Z', user: 'User_X', action: 'TAB_CHANGE', section: 'Overview', status: 'info', details: 'Dashboard view sequence updated to Quarterly view.' },
  { id: 'log-3', timestamp: '2026-05-03T10:45:00Z', user: 'rohan', action: 'MATCH_ENGINE', section: 'Matchmaking', status: 'success', details: 'Neural mapping completed for Treatment: MNRF Advanced. Confidence: 94%.' },
  { id: 'log-4', timestamp: '2026-05-03T11:05:00Z', user: 'SYSTEM', action: 'SUPPLY_ALERT', section: 'Supply Chain', status: 'warning', details: 'Inventory depth for Botox 100U hit critical threshold (12/25 units).' },
];

export const SUPPLY_CHAIN_INVENTORY = [
  { id: 'inv1', item: 'Restylane L', category: 'Fillers', stock: 42, threshold: 50, trend: 'stable', leadTime: '3 days' },
  { id: 'inv2', item: 'Botox 100U', category: 'Neuromodulators', stock: 12, threshold: 25, trend: 'critical', leadTime: '5 days' },
  { id: 'inv3', item: 'Lidocaine 2%', category: 'Topical', stock: 85, threshold: 40, trend: 'surplus', leadTime: '2 days' },
  { id: 'inv4', item: 'Juvederm Ultra', category: 'Fillers', stock: 18, threshold: 30, trend: 'declining', leadTime: '4 days' },
  { id: 'inv5', item: 'Chemical Peel Sol', category: 'Chemicals', stock: 65, threshold: 50, trend: 'stable', leadTime: '7 days' },
];

export const SUPPLY_DEMAND_GAP = [
  { day: 'Mon', supply: 85, demand: 92, fulfillment: 92 },
  { day: 'Tue', supply: 82, demand: 85, fulfillment: 96 },
  { day: 'Wed', supply: 90, demand: 88, fulfillment: 100 },
  { day: 'Thu', supply: 88, demand: 95, fulfillment: 93 },
  { day: 'Fri', supply: 95, demand: 110, fulfillment: 86 },
  { day: 'Sat', supply: 100, demand: 125, fulfillment: 80 },
  { day: 'Sun', supply: 95, demand: 115, fulfillment: 82 },
];

export const DERMA_METRICS = {
  equipmentROI: '14.2 Months',
  complianceScore: '98.5%',
  techCertificationRate: '100%',
  avgTreatmentTime: '75 Mins',
  retentionLTV: '4.8x (vs 2.1x Salon)'
};
