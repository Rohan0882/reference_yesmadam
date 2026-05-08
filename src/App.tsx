import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  ShieldCheck, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight,
  Stethoscope,
  Scissors,
  Package,
  Calendar,
  DollarSign,
  LayoutDashboard,
  Box,
  ClipboardList,
  History,
  TrendingDown,
  BarChart3,
  Activity,
  Heart,
  X,
  Sparkles,
  CheckCircle2,
  Lock,
  LayoutGrid,
  MapPin,
  BrainCircuit,
  Cpu,
  Target,
  ChevronRight,
  Truck,
  Warehouse,
  User,
  Radio,
  Check,
  Search,
  Camera,
  Video,
  Aperture,
  Bell,
  BellDot,
  AlertCircle,
  Menu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Legend
} from 'recharts';
import { 
  UNIT_ECONOMICS_DATA, 
  DERMA_METRICS,
  DERMA_DOCTORS,
  DERMA_HISTORICAL_DATA,
  DERMA_SERVICE_DETAILS,
  DEMAND_SUPPLY_DATA,
  TIME_FILTERS,
  type TimeFilter,
  AI_STRATEGIC_INSIGHTS,
  CEO_DIRECTIVES,
  TRANSPARENCY_DATA,
  DERMA_COMMAND_KPIs,
  PATIENT_JOURNEY_STEPS,
  DR_AVAILABILITY,
  FACILITY_ROOMS,
  HOME_SALON_LOCATIONS,
  HOME_SALON_TRENDS,
  SUPPLY_DEMAND_GAP,
  SUPPLY_CHAIN_INVENTORY,
  INITIAL_AUDIT_LOGS,
  type AuditLog,
  UNIT_ECONOMICS_TIMELINE
} from './constants';
import { cn } from './util';

const Pill = ({ children, color, onClick, active }: { children: React.ReactNode, color: 'blue' | 'green' | 'red' | 'amber', onClick?: () => void, active?: boolean }) => {
  const styles = {
    blue: active ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-50 text-blue-800 border-blue-100 hover:bg-blue-100',
    green: active ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-emerald-800 border-emerald-100 hover:bg-emerald-100',
    red: active ? 'bg-rose-600 text-white border-rose-600' : 'bg-rose-50 text-rose-800 border-rose-100 hover:bg-rose-100',
    amber: active ? 'bg-amber-600 text-white border-amber-600' : 'bg-amber-50 text-amber-800 border-amber-100 hover:bg-amber-100'
  };
  return (
    <button 
      onClick={onClick}
      className={cn("px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer", styles[color])}
    >
      {children}
    </button>
  );
};

const HeaderKPI = ({ label, value, trend, color }: { label: string, value: string, trend?: string, color: string }) => (
  <div className="border-l-3 pl-3" style={{ borderLeftColor: color }}>
    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-none mb-1">{label}</div>
    <div className="text-base font-bold flex items-baseline gap-1">
      {value} 
      {trend && (
        <span className={cn("text-[10px] font-medium flex items-center gap-0.5", trend.includes('↑') ? "text-emerald-600" : "text-rose-600")}>
          {trend}
        </span>
      )}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = React.useState<'overview' | 'derma_intel' | 'facility' | 'matchmaking' | 'supply_chain' | 'home_salon' | 'audits'>('overview');
  const [logs, setLogs] = React.useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [inventory, setInventory] = React.useState(SUPPLY_CHAIN_INVENTORY);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = React.useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  
  const addLog = (action: string, section: string, status: AuditLog['status'], details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'rohan941024', // Static user as per requirement
      action,
      section,
      status,
      details
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const [selectedDr, setSelectedDr] = React.useState<string | null>('dr1');
  const [timeFilter, setTimeFilter] = React.useState<TimeFilter>('Weekly');
  const [syncStatus, setSyncStatus] = React.useState<'synced' | 'saving' | 'idle'>('synced');
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);
  const [selectedSlot, setSelectedSlot] = React.useState<{day: string, date: string, time: string} | null>(null);
  const [bookingForm, setBookingForm] = React.useState({ patient: '', treatment: '' });
  const [homeSalonDispatchOpen, setHomeSalonDispatchOpen] = React.useState(false);
  const [selectedTechnician, setSelectedTechnician] = React.useState<string | null>(null);
  const [doctors, setDoctors] = React.useState(DERMA_DOCTORS);
  const [availability, setAvailability] = React.useState(DR_AVAILABILITY);
  const [rooms, setRooms] = React.useState(FACILITY_ROOMS);
  const [availabilityDays, setAvailabilityDays] = React.useState(7);
  const [selectedHomeSalonLocation, setSelectedHomeSalonLocation] = React.useState<string>(HOME_SALON_LOCATIONS[0].id);
  const [selectedHomeSalonMetric, setSelectedHomeSalonMetric] = React.useState<'revenue' | 'bookings' | 'utilization'>('revenue');
  
  // Match Engine State
  const [matchStep, setMatchStep] = React.useState<'input' | 'processing' | 'result'>('input');
  const [matchFormStep, setMatchFormStep] = React.useState<number>(1);
  const [matchCriteria, setMatchCriteria] = React.useState({ patient: '', concern: '', priority: 'Standard' });
  const [matchResult, setMatchResult] = React.useState<any>(null);
  const [isDeployingMatch, setIsDeployingMatch] = React.useState(false);

  // Supply Chain Real-time Alert System
  React.useEffect(() => {
    const lowStockItems = inventory.filter(item => item.stock < (item.threshold * 0.2));
    
    lowStockItems.forEach(item => {
      // Check if alert already exists in logs recently to prevent spam
      const alreadyAlerted = logs.slice(0, 10).some(l => l.action === 'STOCK_CRITICAL' && l.details.includes(item.item));
      
      if (!alreadyAlerted) {
        addLog('STOCK_CRITICAL', 'Supply Chain', 'error', `CRITICAL INVENTORY: ${item.item} has fallen below 20% of safety threshold (${item.stock}/${item.threshold}). Dispatching emergency reorder.`);
      }
    });
  }, [inventory]);

  // Patient Photo State
  const [isCameraModalOpen, setIsCameraModalOpen] = React.useState(false);
  const [capturedPhoto, setCapturedPhoto] = React.useState<string | null>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      addLog('CAMERA_ERROR', 'Facility', 'error', 'Failed to access device camera.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        // Match canvas to video dimensions
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setCapturedPhoto(dataUrl);
        addLog('PHOTO_CAPTURED', 'Facility', 'success', 'Patient clinical photo captured and stored in temporary session buffer.');
      }
    }
  };

  const handleDeployMatch = () => {
    setIsDeployingMatch(true);
    addLog('MATCH_DEPLOY_INIT', 'Matchmaking', 'info', `Transferring allocation data for Dr. ${matchResult.doctor.name} to Hub Sector 4...`);
    
    setTimeout(() => {
      setSelectedDr(matchResult.doctor.id);
      setActiveTab('facility');
      setIsDeployingMatch(false);
      addLog('MATCH_DEPLOY_COMPLETE', 'Facility', 'success', `Strategic allocation for Case #941 finalized in Live Portal.`);
    }, 1500);
  };

  const [noteContent, setNoteContent] = React.useState(`Patient reports slight itching in the treated area from last session. Skin analysis shows mild erythema. 

Plan: 
1. Reduce laser intensity to 4.2
2. Apply barrier cream post-op
3. Follow-up in 10 days.`);

  const currentDoctor = doctors.find(d => d.id === selectedDr);

  const startMatchAnalysis = () => {
    setMatchStep('processing');
    addLog('MATCH_START', 'Matchmaking', 'info', `Initialized matching protocol for Patient: ${matchCriteria.patient}`);
    setTimeout(() => {
      // Logic for "Best Match"
      const result = {
        doctor: doctors[Math.floor(Math.random() * doctors.length)],
        score: Math.floor(Math.random() * 15 + 85), // 85-99
        factors: [
          { label: 'Clinical Expertise', value: 'High' },
          { label: 'Room Placement', value: 'Optimal' },
          { label: 'Patient Rapport', value: '98%' }
        ]
      };
      setMatchResult(result);
      setMatchStep('result');
      addLog('MATCH_COMPLETE', 'Matchmaking', 'success', `Optimal match found: ${result.doctor.name} (Score: ${result.score}%)`);
    }, 2500);
  };

  const handleConfirmBooking = () => {
    if (!selectedDr || !selectedSlot || !bookingForm.patient || !bookingForm.treatment) return;

    // 1. Update Availability (Matching by unique date)
    const updatedAvailability = { ...availability };
    const drSlots = updatedAvailability[selectedDr];
    if (drSlots) {
      const dayIndex = drSlots.findIndex(d => d.date === selectedSlot.date);
      if (dayIndex !== -1) {
        const slotIndex = drSlots[dayIndex].slots.findIndex((s: any) => s.time === selectedSlot.time);
        if (slotIndex !== -1) {
          drSlots[dayIndex].slots[slotIndex].status = 'booked';
        }
      }
    }
    setAvailability(updatedAvailability);
    // 2. Update Doctor's Patient Queue
    const patientMap: Record<string, string> = {
      'p1': 'Aditya Varma',
      'p2': 'Sneha Kapoor',
      'p3': 'Vikram Malhotra',
      'p4': 'Meera Joshi'
    };
    
    const treatmentMap: Record<string, string> = {
      't1': 'HydraFacial Pro',
      't2': 'MNRF Advanced',
      't3': 'Laser Hair Reduction',
      't4': 'Chemical Peel'
    };

    const newPatient = {
      name: patientMap[bookingForm.patient] || 'New Patient',
      status: 'Waiting',
      progress: 0,
      lastStep: 'Booking Confirmed',
      waitTime: '0m',
      procedure: treatmentMap[bookingForm.treatment] || 'Consultation',
      priority: 'Medium' as const
    };

    addLog('BOOKING_CONFIRMED', 'Facility', 'success', `Appointment confirmed for ${newPatient.name} with ${currentDoctor?.name}`);

    const updatedDoctors = doctors.map(dr => {
      if (dr.id === selectedDr) {
        return {
          ...dr,
          patientsCount: dr.patientsCount + 1,
          patients: [...dr.patients, newPatient]
        };
      }
      return dr;
    });
    setDoctors(updatedDoctors);

    // 3. Reset and Close
    setIsBookingModalOpen(false);
    setBookingForm({ patient: '', treatment: '' });
    setSelectedSlot(null);
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNoteContent(e.target.value);
    setSyncStatus('saving');
    setTimeout(() => {
      setSyncStatus('synced');
      addLog('CLINICAL_NOTE_UPDATE', 'Derma Intel', 'success', `Clinical notes modified for Dr. ${currentDoctor?.name}`);
    }, 1500);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-[260px] bg-slate-900 text-white p-6 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:z-0 shrink-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl font-black text-sky-400 flex items-center gap-2 tracking-tight">
            Yesmadam <span className="text-white opacity-90">Console</span>
          </h2>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex-1 space-y-8 overflow-y-auto no-scrollbar">
          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400 tracking-[0.2em] mb-4 px-3">Management</div>
            <ul className="space-y-2">
              <li 
                onClick={() => {
                  setActiveTab('overview');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Overview', 'info', 'User navigated to Overview dashboard');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'overview' ? "text-white font-bold bg-white/10 shadow-lg shadow-black/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <LayoutDashboard className="w-4 h-4" /> Overview
              </li>
              <li 
                onClick={() => {
                  setActiveTab('matchmaking');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Matchmaking', 'info', 'User initiated neural matchmaking interface');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'matchmaking' ? "text-white font-bold bg-blue-500 shadow-lg shadow-blue-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Zap className="w-4 h-4" /> Matchmaking
              </li>
              <li 
                onClick={() => {
                  setActiveTab('supply_chain');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Supply Chain', 'info', 'User accessed supply network metrics');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'supply_chain' ? "text-white font-bold bg-indigo-500 shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Box className="w-4 h-4" /> Supply Chain
              </li>
              <li 
                onClick={() => {
                  setActiveTab('derma_intel');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Derma Intel', 'info', 'User viewing historical clinical data');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'derma_intel' ? "text-white font-bold bg-amber-500 shadow-lg shadow-amber-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <History className="w-4 h-4" /> Derma Intel
              </li>
            </ul>
          </div>
          
          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400 tracking-[0.2em] mb-4 px-3">Verticals</div>
            <ul className="space-y-2">
              <li 
                onClick={() => {
                  setActiveTab('home_salon');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Home Salon', 'info', 'User analyzing salon fleet performance');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'home_salon' ? "text-white font-bold bg-fuchsia-500 shadow-lg shadow-fuchsia-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Scissors className="w-4 h-4" /> Home Salon
              </li>
              <li 
                onClick={() => {
                  setActiveTab('facility');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Facility', 'info', 'User accessed derma facility live portal');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'facility' ? "text-white font-bold bg-emerald-500 shadow-lg shadow-emerald-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Stethoscope className="w-4 h-4" /> Facility Portal
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400 tracking-[0.2em] mb-4 px-3">Security</div>
            <ul className="space-y-2">
              <li 
                onClick={() => {
                  setActiveTab('audits');
                  setIsSidebarOpen(false);
                  addLog('TAB_CHANGE', 'Audit Log', 'info', 'Administrator accessed system audit logs');
                }}
                className={cn(
                  "flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all text-sm",
                  activeTab === 'audits' ? "text-white font-bold bg-slate-700 shadow-lg shadow-black/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <ShieldCheck className="w-4 h-4" /> Audit Logs
              </li>
            </ul>
          </div>
        </nav>

        <div className="pt-6 border-t border-slate-800 text-[10px] text-slate-500 leading-tight">
          System Version 2.4.1<br />
          Operational Intelligence
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="min-h-[60px] py-4 lg:py-0 lg:h-[60px] bg-white border-b border-slate-200 px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between shrink-0 gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-1 sm:flex-none min-w-0">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-none mb-1 truncate">
                {activeTab === 'overview' ? 'Operations MVP Dashboard' : 
                 activeTab === 'matchmaking' ? 'Supply & Demand Matchmaking' :
                 activeTab === 'supply_chain' ? 'Supply Chain & P&L Control' :
                 activeTab === 'derma_intel' ? 'Derma Historical Trends' : 
                 activeTab === 'audits' ? 'System Integrity Audits' :
                 activeTab === 'home_salon' ? 'Home Salon Pro Analytics' : 'Derma Doctor Facility Portal'}
              </h1>
              <p className="text-[11px] text-slate-500">
                {activeTab === 'overview' ? 'Reporting Period: Q3 FY2024 (Real-time)' : 
                 activeTab === 'matchmaking' ? 'Real-time Balancing & Dead-mile Reduction' :
                 activeTab === 'supply_chain' ? 'Inventory Velocity & Unit Economics' :
                 activeTab === 'derma_intel' ? 'Strategic Multi-Year Performance Matrix' : 
                 activeTab === 'audits' ? 'Security & Event Infrastructure Logs' :
                 activeTab === 'home_salon' ? 'Professional Service Quality & Growth' : 'Live Treatment Queue & Clinical Actions'}
              </p>
            </div>

            {/* Global Time Filter */}
            <div className="hidden lg:flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              {TIME_FILTERS.map(f => (
                <button 
                  key={f}
                  onClick={() => {
                    setTimeFilter(f);
                    addLog('FILTER_CHANGE', activeTab.toUpperCase(), 'info', `Time filter updated to ${f}`);
                  }}
                  className={cn(
                    "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                    timeFilter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 w-full sm:w-auto mt-4 sm:mt-0">
            <HeaderKPI 
              label={activeTab === 'overview' ? "GLOBAL EBITDA" : activeTab === 'audits' ? "LOG INTEGRITY" : "DERMA CTR"} 
              value={
                activeTab === 'overview' 
                  ? (timeFilter === 'Yearly' ? '22.4%' : timeFilter === 'Quarterly' ? '19.8%' : '18.4%')
                  : activeTab === 'audits' ? '99.9%' : "22.5%"
              } 
              trend={activeTab === 'overview' ? `↑ ${timeFilter === 'Yearly' ? '4.5%' : '2.1%'}` : "↑ 4.2%"} 
              color="#059669" 
            />
            <HeaderKPI 
              label={activeTab === 'overview' ? "NET REVENUE (RUN)" : activeTab === 'audits' ? "ACCESS POOL" : "EQUIP UTILIZATION"} 
              value={
                activeTab === 'overview'
                  ? (timeFilter === 'Yearly' ? '₹14.2Cr' : timeFilter === 'Quarterly' ? '₹4.8Cr' : '₹1.2Cr')
                  : activeTab === 'audits' ? '12 Admins' : "84.2%"
              } 
              trend={activeTab === 'overview' ? `↑ ${timeFilter === 'Yearly' ? '24%' : '12%'}` : "↓ 1.5%"}
              color="#2563eb" 
            />

            {/* Notification Center Trigger */}
            <div className="flex items-center pl-4 border-l border-slate-200">
               <button 
                onClick={() => setIsNotificationPanelOpen(true)}
                className="relative p-2 rounded-xl hover:bg-slate-100 transition-all text-slate-500 hover:text-indigo-600 group"
               >
                 {logs.length > 0 ? (
                   <BellDot className="w-6 h-6 animate-pulse text-rose-500" />
                 ) : (
                   <Bell className="w-6 h-6" />
                 )}
                 {logs.length > 0 && (
                   <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-600 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-white">
                     {logs.length > 9 ? '9+' : logs.length}
                   </span>
                 )}
                 <div className="absolute top-full right-0 mt-2 py-1 px-2 bg-slate-900 text-white text-[9px] font-black rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity uppercase tracking-widest z-50">
                    Live Feed Center
                 </div>
               </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 no-scrollbar bg-slate-50">
          
          {/* Removed Real-time Alerts Ticker as per requirement - shifted to Notification Icon */}

          {(activeTab === 'overview' || activeTab === 'supply_chain' || activeTab === 'matchmaking') && (
            <div className="flex flex-col gap-12 w-full">
              {/* Top Priority Control Grid - 4 Functional Squares */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {/* Section 1: Fleet Dashboard (Formerly Blue) - High Readability Slate Style */}
                  <div className="bg-white border border-indigo-100 p-8 rounded-[2rem] shadow-sm flex flex-col justify-between min-h-[250px] group transition-all relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                    <div className="flex justify-between items-start">
                      <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center border border-indigo-100 shadow-sm">
                        <Zap className="w-7 h-7 text-indigo-600" />
                      </div>
                      <div className="bg-emerald-100 text-[10px] font-black px-3 py-1 rounded-lg text-emerald-800 tracking-[0.2em] uppercase border border-emerald-200">
                        Secure
                      </div>
                    </div>
                    <div className="mt-6">
                      <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Fleet Health Matrix</div>
                      <div className="text-5xl font-black text-slate-900 tracking-tighter mb-3 leading-none flex items-baseline gap-2">
                        94% <span className="text-[12px] text-emerald-600 font-bold tracking-normal">PEAK</span>
                      </div>
                      <p className="text-[13px] text-slate-500 font-medium leading-relaxed">System-wide SLA stability is performing at maximum efficiency.</p>
                    </div>
                  </div>

                  {/* Section 2: Supply Critical */}
                  <div className="bg-white border border-rose-100 p-8 rounded-[2rem] shadow-sm flex flex-col justify-between min-h-[250px] group transition-all relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-rose-500"></div>
                    <div className="flex justify-between items-start">
                      <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center border border-rose-100 shadow-sm">
                        <AlertTriangle className="w-7 h-7 text-rose-500" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></div>
                        <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest leading-none">Critical</span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Supply Shortage</div>
                      <p className="text-[15px] font-bold text-slate-900 leading-tight mb-4 uppercase">West Hub Alert: Hub technicians capacity reached for 4PM.</p>
                      <button className="text-[11px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                        Resolve Task <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Section 3: Revenue Audit */}
                  <div className="bg-white border border-amber-100 p-8 rounded-[2rem] shadow-sm flex flex-col justify-between min-h-[250px] group transition-all relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
                    <div className="flex justify-between items-start">
                      <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center border border-amber-100 shadow-sm">
                        <TrendingUp className="w-7 h-7 text-amber-500" />
                      </div>
                    </div>
                    <div className="mt-6">
                      <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Margin Audit</div>
                      <p className="text-[15px] font-bold text-slate-900 leading-tight mb-4 uppercase">Indiranagar LTV dip detected. Investigating ROI leakage.</p>
                      <button className="text-[11px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                        View Audit <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Section 4: Logistics Sync */}
                  <div className="bg-white border border-emerald-100 p-8 rounded-[2rem] shadow-sm flex flex-col justify-between min-h-[250px] group transition-all relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                    <div className="flex justify-between items-start">
                      <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100 shadow-sm">
                        <Box className="w-7 h-7 text-emerald-500" />
                      </div>
                    </div>
                    <div className="mt-6">
                      <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Logistics Optima</div>
                      <p className="text-[15px] font-bold text-slate-900 leading-tight mb-4 uppercase">Deploy South Hub consolidation to recover CAC leak.</p>
                      <button className="text-[11px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                         Execute Deploy <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Vertical Quick Metrics Row */}
                  <div className="col-span-1 sm:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                     <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl flex flex-col items-center text-center group border border-slate-800">
                        <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/10 shadow-inner">
                          <Scissors className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <div className="text-[12px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Home Salon Efficiency</div>
                        <div className="text-4xl font-black text-white tracking-tighter mb-4">4.8 ★ <span className="text-slate-700 font-light px-2">/</span> 92%</div>
                        <div className="px-5 py-2 bg-emerald-500/10 rounded-full text-[11px] font-black text-emerald-400 uppercase tracking-widest">
                          ↑ 2.4% MoM Retention
                        </div>
                     </div>
                     <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl flex flex-col items-center text-center group border border-slate-800">
                        <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/10 shadow-inner">
                          <Stethoscope className="w-8 h-8 text-sky-400" />
                        </div>
                        <div className="text-[12px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Medical Derma AOV</div>
                        <div className="text-4xl font-black text-white tracking-tighter mb-4">₹4,200 <span className="text-[16px] text-slate-600 ml-1 font-bold">AVG</span></div>
                        <div className="px-5 py-2 bg-emerald-500/10 rounded-full text-[11px] font-black text-emerald-400 uppercase tracking-widest">
                          ↑ 14% Conv. Rate
                        </div>
                     </div>
                     <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl flex flex-col items-center text-center group border border-slate-800">
                        <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/10 shadow-inner">
                          <Package className="w-8 h-8 text-indigo-400" />
                        </div>
                        <div className="text-[12px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Supply Ecosystem Health</div>
                        <div className="text-4xl font-black text-white tracking-tighter mb-4">4.2 <span className="text-[16px] text-slate-600 ml-1 font-bold">DAYS</span></div>
                        <div className="px-5 py-2 bg-rose-500/10 rounded-full text-[11px] font-black text-rose-400 uppercase tracking-widest">
                          ↓ 3% System Wastage
                        </div>
                     </div>
                  </div>
                </div>
              )}



              {/* Unit Economics Pillar: CM1, CM2, CM3 Breakdown - Only shown in Overview */}
              {activeTab === 'overview' && (
                <div className="flex flex-col gap-8">
                  {/* Dynamic Unit Economics Chart */}
                  <section className="bg-white border border-slate-100 p-8 rounded-[3rem] shadow-sm overflow-hidden relative group">
                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase">Unit Economics Dynamics</h3>
                        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">CM Contribution across verticals ({timeFilter})</p>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex flex-col items-end">
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Growth Velocity</span>
                           <span className="text-lg font-black text-emerald-600">+12.4%</span>
                        </div>
                      </div>
                    </div>

                    <div className="h-[350px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={UNIT_ECONOMICS_TIMELINE[timeFilter]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 11, fontWeight: 800, fill: '#64748b' }} 
                            dy={10} 
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                            tickFormatter={(value) => `₹${value > 1000 ? (value / 1000).toFixed(1) + 'k' : value}`}
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }}
                            labelStyle={{ fontWeight: 900, marginBottom: '10px', color: '#1e293b', textTransform: 'uppercase' }}
                          />
                          <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '30px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }} />
                          <Line 
                            type="monotone" 
                            dataKey="dermaCM" 
                            name="Derma CM" 
                            stroke="#6366f1" 
                            strokeWidth={4} 
                            dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} 
                            activeDot={{ r: 8, strokeWidth: 0 }} 
                          />
                          <Line 
                            type="monotone" 
                            dataKey="homeSalonCM" 
                            name="Home Salon CM" 
                            stroke="#ec4899" 
                            strokeWidth={4} 
                            dot={{ r: 4, fill: '#ec4899', strokeWidth: 2, stroke: '#fff' }} 
                            activeDot={{ r: 8, strokeWidth: 0 }} 
                          />
                          <Line 
                            type="monotone" 
                            dataKey="revenue" 
                            name="Total Revenue" 
                            stroke="#0f172a" 
                            strokeWidth={2} 
                            strokeDasharray="5 5" 
                            dot={false} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </section>

                  <section className="card-container flex flex-col rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden bg-white mb-8">
                  <div className="section-header px-8 py-6 border-b border-slate-50 mb-0 flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-black tracking-widest text-slate-900 uppercase">Unit Economics ({timeFilter})</h3>
                      <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">Full Service Margin Analysis</p>
                    </div>
                    <div className="flex gap-2">
                       <div className="flex items-center gap-2 text-xs text-emerald-600 font-black bg-emerald-50 px-4 py-2 rounded-xl uppercase tracking-tighter border border-emerald-100">
                         <TrendingUp className="w-4 h-4" /> +5.2% Margin
                       </div>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-50/50">
                          <th className="text-left text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] py-4 px-6">Structure</th>
                          <th className="text-right text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] py-4 px-4">Home Salon</th>
                          <th className="text-right text-[11px] font-black text-slate-800 uppercase tracking-[0.2em] py-4 px-6 bg-slate-100/50">Medical Derma</th>
                        </tr>
                      </thead>
                      <tbody>
                        {UNIT_ECONOMICS_DATA[timeFilter]?.map((row, i) => (
                          <tr key={i} className={cn("group transition-colors", row.isTotal ? "bg-slate-50/50 font-bold" : "hover:bg-slate-50")}>
                            <td className={cn("py-4 px-6 text-sm", row.isTotal ? "text-slate-900 font-black" : "text-slate-600 font-medium")}>
                               {row.label.includes('CM') ? (
                                 <span className="flex items-center gap-3">
                                   <div className="w-2 h-4 bg-indigo-500 rounded-full shadow-sm shadow-indigo-200"></div>
                                   <span className="font-black text-indigo-900 tracking-tight">{row.label}</span>
                                 </span>
                               ) : row.label}
                            </td>
                            <td className={cn("py-4 px-4 text-right font-mono text-sm", row.homeSalon < 0 && !row.isTotal ? "text-rose-600" : "text-slate-700", row.isTotal && "text-emerald-700")}>
                              {row.homeSalon < 0 ? `-₹${Math.abs(row.homeSalon)}` : `₹${row.homeSalon}`}
                            </td>
                            <td className={cn("py-4 px-6 text-right font-mono text-sm bg-slate-100/30", row.derma < 0 && !row.isTotal ? "text-rose-600 font-black" : "text-slate-900 font-black", row.isTotal && "bg-sky-50 text-sky-700")}>
                              {row.derma < 0 ? `-₹${Math.abs(row.derma)}` : `₹${row.derma}`}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="m-6 p-5 bg-amber-50 border border-amber-200 rounded-[1.5rem] shadow-inner shadow-amber-500/5">
                    <div className="text-amber-800 font-black mb-1 uppercase tracking-[0.2em] flex items-center gap-2 text-[11px]">
                      <AlertTriangle className="w-4 h-4" /> Strategic Intel
                    </div>
                    <p className="text-[13px] text-amber-900 font-medium leading-relaxed">
                      Derma CM3 is <b className="text-black underline underline-offset-4 decoration-amber-500/50">9.1x</b> higher than Home Salon. Priority: Shift marketing spillover to Derma conversion Funnels.
                    </p>
                  </div>
                </section>
              </div>
            )}

              {/* Supply Chain Tab Content */}
              {activeTab === 'supply_chain' && (
                <div className="w-full grid grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                    {/* Operational Flow Visualization - Redesigned as a Tactical Pipeline */}
                    <section className="bg-slate-900 border-none p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-500/5 blur-[120px] pointer-events-none"></div>
                      <div className="relative z-10">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between mb-8 sm:mb-16 gap-6">
                          <div className="space-y-1 text-center sm:text-left">
                            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tighter uppercase">Logistics Pipeline Hub</h3>
                            <div className="flex items-center justify-center sm:justify-start gap-2">
                              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                              <p className="text-[11px] text-indigo-400 font-black uppercase tracking-[0.2em]">Autonomous Supply Propagation • Active</p>
                            </div>
                          </div>
                          <div className="flex gap-4">
                             <div className="bg-white/5 border border-white/10 px-4 sm:px-5 py-2 sm:py-3 rounded-2xl flex flex-col items-end">
                               <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Network Latency</span>
                               <span className="text-lg font-black text-white">14ms</span>
                             </div>
                             <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 sm:px-5 py-2 sm:py-3 rounded-2xl flex flex-col items-end">
                               <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Sync Integrity</span>
                               <span className="text-lg font-black text-emerald-400">99.9%</span>
                             </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between relative px-4 gap-8">
                           {/* Connecting Line background */}
                           <div className="absolute top-10 left-0 w-full h-[2px] bg-white/5 z-0 hidden sm:block"></div>
                           
                           {[
                             { label: 'Central Depot', icon: Warehouse, val: '12.4k', sub: 'Inventory Pool', color: 'text-indigo-400' },
                             { label: 'Transit Node', icon: MapPin, val: '86%', sub: 'Flow Efficiency', color: 'text-sky-400' },
                             { label: 'Merchant Hub', icon: Truck, val: '148', sub: 'Active Dispatches', color: 'text-amber-400' },
                             { label: 'Last Mile', icon: User, val: '94%', sub: 'SLA Fulfillment', color: 'text-emerald-400' }
                           ].map((step, idx) => (
                             <div key={idx} className="flex flex-col items-center group relative z-10 w-full sm:w-auto">
                               <div className={cn(
                                 "w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3",
                                 "bg-slate-800 border-2 border-white/5 shadow-2xl shadow-indigo-500/10 group-hover:border-indigo-500/50"
                               )}>
                                 <step.icon className={cn("w-9 h-9", step.color)} />
                               </div>
                               <div className="text-[13px] font-black text-white uppercase tracking-tight mb-1">{step.label}</div>
                               <div className="text-xl font-black text-slate-300 mb-1">{step.val}</div>
                               <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{step.sub}</div>
                               
                               {/* Flow animation indicator */}
                               {idx < 3 && (
                                  <div className="absolute top-10 left-[calc(100%+1rem)] w-24 h-[2px] overflow-hidden hidden lg:block">
                                     <motion.div 
                                       animate={{ x: [-40, 100] }}
                                       transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                       className="w-10 h-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
                                     />
                                  </div>
                               )}
                             </div>
                           ))}
                        </div>
                      </div>
                    </section>

                    {/* Redesigned Inventory Velocity Matrix */}
                    <section className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col p-6 sm:p-10">
                      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between mb-8 sm:mb-10 gap-6">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-900 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/20 shrink-0">
                            <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tighter uppercase leading-tight">Inventory Velocity Matrix</h3>
                            <p className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Statistical Demand-Supply Convergence</p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                           <div className="flex flex-col items-end">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Peak Flow</span>
                              <span className="text-lg font-black text-slate-900">125% Volatility</span>
                           </div>
                        </div>
                      </div>

                      <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={SUPPLY_DEMAND_GAP}>
                            <defs>
                               <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#f1f5f9" stopOpacity={1}/>
                                  <stop offset="95%" stopColor="#f1f5f9" stopOpacity={0}/>
                               </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                            <Tooltip 
                               contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }}
                               labelStyle={{ fontWeight: 900, marginBottom: '10px', color: '#1e293b', textTransform: 'uppercase' }}
                            />
                            <Area type="monotone" dataKey="demand" fill="url(#demandGrad)" stroke="none" name="Statistical Demand" />
                            <Bar dataKey="supply" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Fleet Stock Inventory" barSize={48} />
                            <Line type="monotone" dataKey="fulfillment" stroke="#10b981" strokeWidth={5} dot={{ r: 6, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }} name="Fulfillment Precision" />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 pt-8 border-t border-slate-50">
                        <div className="bg-rose-50 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-rose-100 flex items-start gap-4">
                          <AlertTriangle className="w-8 h-8 text-rose-500 shrink-0 mt-1" />
                          <div>
                            <span className="text-[11px] font-black text-rose-600 uppercase tracking-widest block mb-1">Bottleneck Analysis</span>
                            <p className="text-[13px] text-slate-600 font-medium leading-relaxed">
                              Saturday surge (125%) creates a <b>20% fulfillment gap</b>. Suggesting pre-dispatching inventory by Friday 22:00.
                            </p>
                          </div>
                        </div>
                        <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex items-start gap-4">
                          <Zap className="w-8 h-8 text-indigo-500 shrink-0 mt-1" />
                          <div>
                            <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest block mb-1">Automated Recovery</span>
                            <p className="text-[13px] text-slate-600 font-medium leading-relaxed">
                              Fleet rebalancing can recover <b>₹2.4L in weekly slippage</b> by optimizing route-to-stock ratio.
                            </p>
                            <button className="text-[11px] font-black text-indigo-600 uppercase tracking-widest mt-3 flex items-center gap-2 hover:gap-3 transition-all">
                              Initiate Recovery <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>

                  <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
                     {/* Stock Metrics Sidebar Improvements */}
                    <section className="bg-white p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-[2rem] flex items-center justify-center mb-6">
                           <Package className="w-8 h-8 text-slate-900" />
                        </div>
                        <h4 className="text-xl font-black text-slate-900 tracking-tighter uppercase mb-2">Inventory Health</h4>
                        <div className="flex gap-3 mb-8">
                           <div className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[9px] font-black rounded-lg uppercase tracking-widest">Optimized</div>
                           <div className="px-3 py-1 bg-amber-100 text-amber-700 text-[9px] font-black rounded-lg uppercase tracking-widest">FEFO Active</div>
                        </div>

                        <div className="w-full space-y-6 text-left">
                          {inventory.map(item => {
                            const isCritical = item.stock < (item.threshold * 0.2);
                            return (
                              <div key={item.id} className={cn("group rounded-xl transition-all", isCritical && "bg-rose-50 -mx-4 px-4 py-2 ring-1 ring-rose-200 animate-pulse")}>
                                <div className="flex justify-between items-end mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-black text-slate-700 uppercase tracking-tight">{item.item}</span>
                                    {isCritical && <AlertCircle className="w-3 h-3 text-rose-500" />}
                                  </div>
                                  <span className={cn("text-[10px] font-bold", isCritical ? "text-rose-600" : "text-slate-400")}>
                                    {item.stock} / {item.threshold}
                                  </span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.max((item.stock / item.threshold) * 100, 2)}%` }}
                                    className={cn(
                                      "h-full rounded-full transition-all",
                                      isCritical ? 'bg-rose-500' : (item.stock < item.threshold ? 'bg-amber-500' : 'bg-indigo-500')
                                    )}
                                  />
                                </div>
                                {isCritical && (
                                  <div className="mt-2 text-[8px] font-black text-rose-600 uppercase tracking-widest">
                                    Low Stock Triggered: 20% threshold breached
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="w-full space-y-3 mt-8">
                          <button 
                            onClick={() => {
                              // Simulate a stock depletion for demo purposes
                              const newInventory = [...inventory];
                              const randomIndex = Math.floor(Math.random() * newInventory.length);
                              newInventory[randomIndex] = {
                                ...newInventory[randomIndex],
                                stock: Math.floor(newInventory[randomIndex].threshold * 0.15) // Force it below 20%
                              };
                              setInventory(newInventory);
                            }}
                            className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20"
                          >
                            Simulate Consumption Spike
                          </button>
                          <button 
                            onClick={() => setInventory(SUPPLY_CHAIN_INVENTORY)}
                            className="w-full py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                          >
                            Reset Inventory
                          </button>
                        </div>
                    </section>
                    
                    <section className="bg-indigo-600 p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
                       <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                       <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-8">
                             <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner">
                                <Truck className="w-6 h-6 text-indigo-100" />
                             </div>
                             <div>
                                <span className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">En-Route Inbound</span>
                                <span className="text-base font-black flex items-center gap-2">Botox 100U Pool</span>
                             </div>
                          </div>
                          
                          <div className="space-y-6">
                             <div>
                                <div className="flex justify-between text-[11px] font-extrabold uppercase mb-2">
                                   <span className="text-indigo-200">Delivery Status</span>
                                   <span>In Last Mile</span>
                                </div>
                                <div className="h-3 bg-white/10 rounded-full p-1 border border-white/5">
                                   <motion.div 
                                      animate={{ x: [0, 220, 0] }}
                                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                      className="h-full w-12 bg-white rounded-full shadow-lg shadow-white/20"
                                   />
                                </div>
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                   <div className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">ETA Window</div>
                                   <div className="text-lg font-black text-white leading-none">14:45</div>
                                </div>
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                   <div className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">Hub Destination</div>
                                   <div className="text-lg font-black text-white leading-none text-xs">Sector 45</div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </section>

                    <section className="bg-slate-900 p-8 rounded-[2.5rem] relative overflow-hidden h-[300px] flex flex-col justify-center">
                        <div className="absolute top-0 right-0 p-8 opacity-[0.05]">
                          <BrainCircuit className="w-48 h-48 text-white" />
                        </div>
                        <div className="relative z-10 text-center">
                           <div className="inline-block px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-xl mb-6">
                              <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">AI Replenishment Core</span>
                           </div>
                           <h4 className="text-2xl font-black text-white tracking-tighter uppercase mb-4 leading-none">Autonomous <br/> Supply Ordering</h4>
                           <p className="text-slate-400 text-[13px] leading-relaxed mb-8 px-4">
                             Algorithm predicts stock exhaust for <b>Fillers</b> in 48H. Suggesting automated batch procurement.
                           </p>
                           <button className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all shadow-2xl shadow-blue-600/30">
                             Authorize Smart-Buy
                           </button>
                        </div>
                    </section>

                    {/* Tactical Supply Chain Activity Log */}
                    <section className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-sm animate-in fade-in zoom-in duration-500 mt-2">
                       <div className="flex items-center justify-between mb-6">
                          <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-widest">Tactical Dispatch Stream</h4>
                          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                       </div>
                       <div className="space-y-4">
                          {[
                             { label: 'Botox 100U', pos: 'Transit', time: '2m ago', status: 'En Route', color: 'text-amber-500' },
                             { label: 'Restylane L', pos: 'Sector 4', time: '14m ago', status: 'Delivered', color: 'text-emerald-500' },
                             { label: 'Fillers Pool', pos: 'Hub Beta', time: '35m ago', status: 'Staging', color: 'text-indigo-500' }
                          ].map((act, i) => (
                             <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
                                <div>
                                   <div className="text-[11px] font-black text-slate-800 uppercase leading-none mb-1">{act.label}</div>
                                   <div className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">{act.pos} • {act.time}</div>
                                </div>
                                <span className={cn("text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white border border-slate-100 shadow-sm", act.color)}>{act.status}</span>
                             </div>
                          ))}
                       </div>
                    </section>
                </div>
              </div>
            )}

            {activeTab === 'matchmaking' && (
              <div className="grid grid-cols-12 gap-8 content-start animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                  {/* Match Control Center */}
                  <section className="bg-white border border-slate-100 p-8 rounded-[3rem] shadow-sm flex flex-col min-h-[600px] relative overflow-hidden">
                    <div className="flex items-center gap-6 mb-10 pb-6 border-b border-slate-50 overflow-x-auto no-scrollbar">
                      {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-3 shrink-0">
                          <div className={cn(
                            "w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-black transition-all duration-500",
                            matchFormStep === s 
                              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-110" 
                              : matchFormStep > s 
                                ? "bg-emerald-500 text-white" 
                                : "bg-slate-100 text-slate-400"
                          )}>
                            {matchFormStep > s ? <Check className="w-4 h-4" /> : s}
                          </div>
                          <span className={cn(
                            "text-[9px] font-black uppercase tracking-widest hidden sm:block",
                            matchFormStep === s ? "text-slate-900" : "text-slate-400"
                          )}>
                            {s === 1 ? "Identity" : s === 2 ? "Clinical" : "Priority"}
                          </span>
                          {s < 3 && <div className="w-4 h-0.5 bg-slate-100"></div>}
                        </div>
                      ))}
                    </div>

                    <div className="flex-1">
                      <AnimatePresence mode="wait">
                        {matchFormStep === 1 && (
                          <motion.div 
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                          >
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <label className="text-[12px] font-black text-slate-900 uppercase tracking-widest block ml-1">
                                  Patient Focus <span className="text-rose-500">*</span>
                                </label>
                                {!matchCriteria.patient && <span className="text-[9px] text-rose-500 font-bold uppercase animate-pulse">Required</span>}
                              </div>
                              <div className="relative group">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                <select 
                                  value={matchCriteria.patient}
                                  onChange={(e) => setMatchCriteria({...matchCriteria, patient: e.target.value})}
                                  className="w-full bg-slate-50 border rounded-[1.5rem] pl-14 pr-6 py-5 text-sm font-bold shadow-sm transition-all outline-none appearance-none"
                                >
                                  <option value="">Search protocol database...</option>
                                  <option value="p1">Aditya Varma (MNRF-Elite / Sector 4)</option>
                                  <option value="p2">Sneha Kapoor (New Directive / Dermatitus)</option>
                                  <option value="p3">Vikram Malhotra (LTV-Max / Botox-Recurring)</option>
                                </select>
                              </div>
                              <p className="text-[10px] text-slate-400 leading-relaxed px-2">
                                Selecting a patient locks in their historical clinical variance and previous consultant affinity scores.
                              </p>
                            </div>

                            <button 
                              onClick={() => setMatchFormStep(2)}
                              disabled={!matchCriteria.patient}
                              className={cn(
                                "w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all flex items-center justify-center gap-2",
                                matchCriteria.patient 
                                  ? "bg-slate-900 text-white hover:bg-black shadow-xl" 
                                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
                              )}
                            >
                              Configure Clinical Params <ChevronRight className="w-4 h-4" />
                            </button>
                          </motion.div>
                        )}

                        {matchFormStep === 2 && (
                          <motion.div 
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                          >
                            <div className="space-y-4">
                              <label className="text-[12px] font-black text-slate-900 uppercase tracking-widest block ml-1">
                                Medical Designation <span className="text-rose-500">*</span>
                              </label>
                              <div className="grid grid-cols-1 gap-3">
                                {[
                                  { id: 'acne', label: 'Acne Scar Revision', sub: 'MNRF-Pro System' },
                                  { id: 'rejuvenation', label: 'Global Rejuvenation', sub: 'Fillers & Botox' },
                                  { id: 'pigment', label: 'Pigment Correction', sub: 'Laser Modulation' }
                                ].map(concern => (
                                  <button
                                    key={concern.id}
                                    onClick={() => setMatchCriteria({...matchCriteria, concern: concern.id})}
                                    className={cn(
                                      "w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group",
                                      matchCriteria.concern === concern.id 
                                        ? "bg-indigo-50 border-indigo-200 ring-2 ring-indigo-500/10" 
                                        : "bg-white border-slate-100 hover:border-slate-200"
                                    )}
                                  >
                                    <div>
                                      <div className={cn(
                                        "text-[13px] font-black leading-none mb-1",
                                        matchCriteria.concern === concern.id ? "text-indigo-600" : "text-slate-900"
                                      )}>{concern.label}</div>
                                      <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{concern.sub}</div>
                                    </div>
                                    <div className={cn(
                                      "w-2 h-2 rounded-full transition-all",
                                      matchCriteria.concern === concern.id ? "bg-indigo-600 scale-150" : "bg-slate-200"
                                    )}></div>
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <button 
                                onClick={() => setMatchFormStep(1)}
                                className="flex-1 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100 transition-all"
                              >
                                Back
                              </button>
                              <button 
                                onClick={() => setMatchFormStep(3)}
                                disabled={!matchCriteria.concern}
                                className={cn(
                                  "flex-[2] py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all flex items-center justify-center gap-2",
                                  matchCriteria.concern 
                                    ? "bg-slate-900 text-white hover:bg-black shadow-xl" 
                                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                                )}
                              >
                                Set Priority <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {matchFormStep === 3 && (
                          <motion.div 
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                          >
                            <div className="space-y-6">
                              <div className="space-y-4">
                                <label className="text-[12px] font-black text-slate-900 uppercase tracking-widest block ml-1">Strategic Priority</label>
                                <div className="grid grid-cols-3 gap-3">
                                  {['Standard', 'Urgent', 'VVIP'].map(p => (
                                    <button
                                      key={p}
                                      onClick={() => setMatchCriteria({...matchCriteria, priority: p})}
                                      className={cn(
                                        "py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                                        matchCriteria.priority === p 
                                          ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                                          : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
                                      )}
                                    >
                                      {p}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Review</h4>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[11px] font-bold text-slate-600">Patient Object</span>
                                    <span className="text-[11px] font-black text-indigo-600 uppercase">{matchCriteria.patient || 'Not Selected'}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-[11px] font-bold text-slate-600">Case Logic</span>
                                    <span className="text-[11px] font-black text-indigo-600 uppercase">{matchCriteria.concern || 'Not Selected'}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-[11px] font-bold text-slate-600">Load Bias</span>
                                    <span className="text-[11px] font-black text-indigo-600 uppercase">{matchCriteria.priority}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <button 
                                onClick={() => setMatchFormStep(2)}
                                className="flex-1 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100 transition-all"
                              >
                                Back
                              </button>
                              <button 
                                onClick={startMatchAnalysis}
                                className="flex-[2] py-6 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-[11px] shadow-2xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                              >
                                <Zap className="w-5 h-5" /> Run Match Protocol
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Floating status badge */}
                    <div className="absolute bottom-10 left-10 right-10 flex items-center justify-center pointer-events-none opacity-20">
                       <div className="px-4 py-2 bg-slate-900 rounded-full flex items-center gap-3">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                          <span className="text-[8px] font-black text-white uppercase tracking-[0.2em]">Matrix v4.2 Stable</span>
                       </div>
                    </div>
                  </section>

                  {/* Quick Strategic Context Card */}
                  <div className="bg-slate-900 p-8 rounded-[3rem] text-white overflow-hidden relative group">
                     <Target className="absolute -top-6 -right-6 w-32 h-32 text-indigo-500/10 group-hover:scale-110 transition-transform duration-700" />
                     <div className="relative z-10">
                        <h4 className="text-lg font-black tracking-tighter uppercase mb-2">Strategic Goal</h4>
                        <p className="text-slate-400 text-[10px] leading-relaxed mb-4">
                          Maximize theater utilization by allocating consultants based on <b>Clinical Affinity</b> and <b>Live Load</b>.
                        </p>
                        <div className="flex items-center gap-3">
                           <div className="flex items-center gap-1.5 text-[8px] font-black uppercase text-emerald-400">
                             <ShieldCheck className="w-3 h-3" /> ISO Sec
                           </div>
                           <div className="flex items-center gap-1.5 text-[8px] font-black uppercase text-indigo-400">
                             <Radio className="w-3 h-3" /> Real-time
                           </div>
                        </div>
                     </div>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-8 bg-slate-900 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col min-h-[600px] border border-white/5">
                  {/* Background Grid Pattern */}
                  <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}></div>
                  
                  {matchStep === 'input' && (
                    <div className="flex-1 flex flex-col p-10 overflow-y-auto no-scrollbar">
                      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                         <div className="flex items-center gap-3">
                            <Radio className="w-5 h-5 text-indigo-400 animate-pulse" />
                            <div>
                               <h4 className="text-base font-black text-white uppercase">Consultant Pool</h4>
                               <p className="text-[9px] text-slate-500 font-bold uppercase">Tactical Availability Matrix</p>
                            </div>
                         </div>
                         <div className="flex gap-2">
                           <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-[9px] font-black text-emerald-400 uppercase tracking-widest">Live Sync</div>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         {doctors.map(dr => (
                            <div key={dr.id} className="bg-white/5 border border-white/5 p-4 rounded-2xl group hover:border-indigo-500/30 transition-all flex items-center justify-between">
                               <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl overflow-hidden grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all border border-white/10">
                                     <img src={dr.avatar} alt="" className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                     <div className="text-xs font-black text-white uppercase">{dr.name.replace('Dr. ', '')}</div>
                                     <div className="text-[8px] text-slate-500 font-bold uppercase">{dr.specialty}</div>
                                  </div>
                               </div>
                               <div className="text-right">
                                  <div className="text-[10px] font-black text-indigo-400">{(dr.queue || []).length} Active</div>
                                  <div className="w-12 h-1 bg-white/5 rounded-full mt-1">
                                     <div 
                                        className={cn("h-full rounded-full", (dr.queue || []).length > 2 ? "bg-rose-500" : "bg-emerald-500")}
                                        style={{ width: `${((dr.queue || []).length / 5) * 100}%` }}
                                     ></div>
                                  </div>
                               </div>
                            </div>
                         ))}
                      </div>

                      <div className="mt-auto pt-10 text-center">
                         <p className="text-slate-500 text-[10px] italic max-w-xs mx-auto leading-relaxed">
                           "Define parameters on the left to activate neural allocation engine. System cross-references clinical history with theater availability."
                         </p>
                      </div>
                    </div>
                  )}

                  {matchStep === 'processing' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-12 space-y-10">
                      <div className="relative">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="w-40 h-40 border-2 border-indigo-500/10 rounded-full border-t-indigo-500"
                        ></motion.div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Cpu className="w-12 h-12 text-indigo-400 animate-pulse" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-xl font-black text-white uppercase tracking-widest">Optimizing Allocation...</h3>
                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Scoring clinical affinity / Analyzing sterility cycles</p>
                      </div>
                    </div>
                  )}

                  {matchStep === 'result' && matchResult && (
                    <div className="flex-1 p-10 overflow-y-auto no-scrollbar relative animate-in zoom-in duration-500">
                      <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner group">
                               <BrainCircuit className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                               <div className="text-indigo-400 uppercase font-black text-[9px] mb-1 font-mono">Deployment Optimized</div>
                               <h3 className="text-2xl font-black text-white tracking-tighter uppercase leading-none">Intelligence Report</h3>
                            </div>
                         </div>
                         <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl flex flex-col items-center justify-center">
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Score</span>
                            <span className="text-2xl font-black text-indigo-400">{matchResult.score}%</span>
                         </div>
                      </div>

                      <div className="grid grid-cols-12 gap-10">
                        <div className="col-span-12 lg:col-span-5">
                          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                            <img src={matchResult.doctor.avatar} alt="" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6">
                              <div className="text-white font-black text-2xl tracking-tighter uppercase mb-2 line-clamp-1">{matchResult.doctor.name}</div>
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{matchResult.doctor.specialty}</div>
                            </div>
                          </div>
                        </div>

                        <div className="col-span-12 lg:col-span-7 flex flex-col justify-between py-2">
                          <div className="space-y-6">
                             <div className="space-y-3">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Match Rationale</h4>
                                <div className="space-y-2">
                                  {matchResult.factors.map((f: any, idx: number) => (
                                    <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center justify-between">
                                      <span className="text-[10px] font-bold text-slate-400 uppercase">{f.label}</span>
                                      <span className="text-xs font-black text-white">{f.value}</span>
                                    </div>
                                  ))}
                                </div>
                             </div>

                             <div className="bg-indigo-500/10 border border-indigo-500/20 p-5 rounded-2xl">
                                <p className="text-[11px] text-slate-300 italic leading-relaxed">
                                  "Dr. {matchResult.doctor.name.split(' ')[1]} has higher resolution velocity for {matchCriteria.concern} cases with this clinical profile."
                                </p>
                             </div>
                          </div>

                          <div className="flex gap-3 mt-8">
                             <button 
                               onClick={() => setMatchStep('input')}
                               className="flex-1 py-4 border border-white/5 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-white/5 transition-all"
                             >
                               Recalibrate
                             </button>
                             <button 
                               onClick={handleDeployMatch}
                               disabled={isDeployingMatch}
                               className="flex-[2] py-4 bg-white text-slate-900 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
                             >
                               {isDeployingMatch ? 'Deploying...' : 'Confirm Match'}
                             </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
            </div>
          )}













          {/* Actionable CEO Decisions */}
          {activeTab === 'overview' && (
            <section className="card-container col-span-2 bg-slate-50 border-2 border-slate-200">
                  <div className="section-header border-b border-slate-200 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                      <span className="text-lg font-black tracking-tight text-slate-900">ACTIONABLE CEO STRATEGIC COMMAND PANEL</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">Decision Engine: Q3 FY2026 Target Alignment</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {CEO_DIRECTIVES.map((directive) => (
                      <div key={directive.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:ring-2 hover:ring-indigo-500 transition-all cursor-pointer">
                        <div className="flex items-center justify-between mb-3">
                          <div className={cn(
                            "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest",
                            directive.category === 'Supply' ? "bg-rose-100 text-rose-700" :
                            directive.category === 'Growth' ? "bg-emerald-100 text-emerald-700" :
                            "bg-indigo-100 text-indigo-700"
                          )}>
                            {directive.category}
                          </div>
                          <div className="text-[10px] font-bold text-emerald-600">{directive.impact}</div>
                        </div>
                        <h4 className="text-sm font-black text-slate-900 mb-1">{directive.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-tight">{directive.context}</p>
                        <div className="mt-4 flex items-center justify-between">
                          <button className="text-[10px] font-bold text-indigo-600 hover:underline uppercase tracking-widest">Execute Mandate →</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

          {activeTab === 'home_salon' && (
            <div className="grid grid-cols-12 gap-4 content-start">
              {/* Location Selection Sidebar */}
              <aside className="col-span-12 lg:col-span-3 space-y-4 order-2 lg:order-1">
                <section className="card-container bg-white border border-slate-200 p-4">
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center justify-between">
                      <span>Service Hubs</span>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        <span className="text-[9px] text-emerald-600">Active</span>
                      </div>
                   </div>
                   <div className="space-y-2">
                      {HOME_SALON_LOCATIONS.map(loc => (
                        <div 
                          key={loc.id} 
                          onClick={() => setSelectedHomeSalonLocation(loc.id)}
                          className={cn(
                            "p-3 rounded-xl border transition-all cursor-pointer group",
                            selectedHomeSalonLocation === loc.id 
                              ? "bg-slate-900 border-slate-900 shadow-lg shadow-slate-200" 
                              : "bg-slate-50 border-slate-100 hover:border-slate-300"
                          )}
                        >
                           <div className="flex justify-between items-start mb-1">
                              <span className={cn(
                                "text-xs font-black tracking-tight",
                                selectedHomeSalonLocation === loc.id ? "text-white" : "text-slate-900"
                              )}>{loc.name}</span>
                              <div className={cn(
                                "text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase",
                                loc.status === 'high' ? "bg-emerald-100 text-emerald-700" :
                                loc.status === 'medium' ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"
                              )}>{loc.status}</div>
                           </div>
                           <div className="flex justify-between items-center mt-2">
                              <div className={cn(
                                "text-[10px] font-mono",
                                selectedHomeSalonLocation === loc.id ? "text-slate-400" : "text-slate-500"
                              )}>{loc.revenue}</div>
                              <div className={cn(
                                "text-[10px] font-bold",
                                selectedHomeSalonLocation === loc.id ? "text-sky-400" : "text-slate-700"
                              )}>{loc.utilization} Util</div>
                           </div>
                        </div>
                      ))}
                   </div>
                </section>

                <section className="card-container bg-fuchsia-900 border-none p-4 text-white">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-fuchsia-300" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-fuchsia-300">Hub Efficiency AI</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-fuchsia-100 mb-4 opacity-80 italic">
                    "Peak demand in {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.name} is shifting towards evening slots. Suggest 1.5x surge pricing for weekends."
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-end border-b border-white/10 pb-2">
                      <span className="text-[9px] font-bold opacity-60 uppercase">Capacity Score</span>
                      <span className="text-sm font-black">94.2%</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-white/10 pb-2">
                      <span className="text-[9px] font-bold opacity-60 uppercase">Lead Conv.</span>
                      <span className="text-sm font-black">68%</span>
                    </div>
                  </div>
                </section>
              </aside>

              {/* Main Analysis Area */}
              <div className="col-span-12 lg:col-span-9 space-y-4 order-1 lg:order-2">
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
                   <div className="flex items-center gap-2">
                     <MapPin className="w-4 h-4 text-sky-600" />
                     <span className="text-xs font-black uppercase tracking-widest text-slate-900">
                        Active Zone: {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.name}
                     </span>
                   </div>
                   <button 
                    onClick={() => {
                      setBookingForm({ patient: '', treatment: '' });
                      setHomeSalonDispatchOpen(true);
                    }}
                    className="px-4 py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-700 transition-all flex items-center gap-2"
                   >
                     <Zap className="w-3 h-3" /> Dispatch Technician
                   </button>
                </div>

                    {/* Home Salon top KPIs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="card-container bg-white flex flex-col p-4 border border-slate-200">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Revenue</div>
                    <div className="text-2xl font-black text-slate-900 tracking-tighter">
                      {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.revenue}
                    </div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> 12.4% vs prev {timeFilter.toLowerCase()}
                    </div>
                  </div>
                  <div className="card-container bg-white flex flex-col p-4 border border-slate-200">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Bookings</div>
                    <div className="text-2xl font-black text-slate-900 tracking-tighter">
                      {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.bookings}
                    </div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> 8.1% vs prev {timeFilter.toLowerCase()}
                    </div>
                  </div>
                  <div className="card-container bg-white flex flex-col p-4 border border-slate-200">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Fleet Utilization</div>
                    <div className="text-2xl font-black text-slate-900 tracking-tighter">
                      {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.utilization}
                    </div>
                    <div className="text-[10px] text-rose-600 font-bold mt-1 flex items-center gap-1">
                      <ArrowDownRight className="w-3 h-3" /> 2.4% vs target
                    </div>
                  </div>
                  <div className="card-container bg-white flex flex-col p-4 border border-slate-200">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Average Wait</div>
                    <div className="text-2xl font-black text-slate-900 tracking-tighter">18m</div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> Elite SLA met
                    </div>
                  </div>
                </div>

                <section className="card-container bg-white border border-slate-200 p-6 h-[400px] flex flex-col">
                   <div className="flex items-center justify-between mb-8">
                     <div>
                        <h3 className="text-base font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
                           <TrendingUp className="w-5 h-5 text-sky-600" /> 
                           Trend Analysis: {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.name}
                        </h3>
                        <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-widest">
                           {timeFilter} Data Visualization • Multi-dimensional Vector
                        </p>
                     </div>
                     <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                           <div className="w-3 h-3 bg-sky-500 rounded-full"></div>
                           <span className="text-[10px] font-black text-slate-600 uppercase">Revenue Growth</span>
                        </div>
                        <div className={cn(
                          "px-3 py-1 bg-slate-100 rounded text-[10px] font-black text-slate-900 border border-slate-200"
                        )}>METRIC: TREND VECTOR</div>
                     </div>
                   </div>

                   <div className="flex-1">
                     <div className="grid grid-cols-3 gap-6 mb-4">
                        {[
                          { id: 'revenue', label: 'Revenue Trend', color: '#0ea5e9', unit: '₹' },
                          { id: 'bookings', label: 'Bookings Volume', color: '#f43f5e', unit: '' },
                          { id: 'utilization', label: 'Fleet Utilization', color: '#10b981', unit: '%' }
                        ].map(metric => (
                          <button 
                            key={metric.id}
                            onClick={() => setSelectedHomeSalonMetric(metric.id as any)}
                            className={cn(
                              "flex flex-col items-start p-3 rounded-xl border transition-all",
                              selectedHomeSalonMetric === metric.id 
                                ? "bg-slate-900 border-slate-900 shadow-lg" 
                                : "bg-slate-50 border-slate-100 hover:border-slate-300"
                            )}
                          >
                             <div className={cn(
                               "text-[10px] font-black uppercase tracking-widest mb-1",
                               selectedHomeSalonMetric === metric.id ? "text-slate-400" : "text-slate-500"
                             )}>{metric.label}</div>
                             <div className={cn(
                               "text-lg font-black tracking-tighter",
                               selectedHomeSalonMetric === metric.id ? "text-white" : "text-slate-900"
                             )}>
                               {metric.id === 'revenue' ? 'Vector Analysis' : metric.id === 'bookings' ? 'Volume Flow' : 'Efficiency %'}
                             </div>
                          </button>
                        ))}
                     </div>

                     <div className="h-[280px]">
                       <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={HOME_SALON_TRENDS[selectedHomeSalonLocation][timeFilter]}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                             <XAxis 
                                dataKey="name" 
                                fontSize={10} 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#94a3b8', fontWeight: 700 }}
                             />
                             <YAxis 
                                fontSize={10} 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#94a3b8', fontWeight: 700 }}
                                tickFormatter={(val) => selectedHomeSalonMetric === 'revenue' ? `₹${val}k` : selectedHomeSalonMetric === 'utilization' ? `${val}%` : val}
                             />
                             <Tooltip 
                                contentStyle={{ 
                                  backgroundColor: '#0f172a', 
                                  border: 'none', 
                                  borderRadius: '12px', 
                                  padding: '12px', 
                                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' 
                                }}
                                itemStyle={{ color: '#fff', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase' }}
                                labelStyle={{ color: '#64748b', fontSize: '9px', fontWeight: 900, marginBottom: '4px', textTransform: 'uppercase' }}
                             />
                             <Line 
                                type="monotone" 
                                dataKey={selectedHomeSalonMetric} 
                                stroke={selectedHomeSalonMetric === 'revenue' ? '#0ea5e9' : selectedHomeSalonMetric === 'bookings' ? '#f43f5e' : '#10b981'} 
                                strokeWidth={4} 
                                dot={{ r: 6, fill: selectedHomeSalonMetric === 'revenue' ? '#0ea5e9' : selectedHomeSalonMetric === 'bookings' ? '#f43f5e' : '#10b981', strokeWidth: 2, stroke: '#fff' }} 
                                activeDot={{ r: 8, strokeWidth: 0 }}
                                animationDuration={2000}
                             />
                             {/* Background ghost lines */}
                             <Line 
                                type="monotone" 
                                dataKey="revenue" 
                                stroke="#0ea5e9" 
                                strokeWidth={1} 
                                opacity={selectedHomeSalonMetric === 'revenue' ? 0 : 0.1}
                                dot={false}
                             />
                             <Line 
                                type="monotone" 
                                dataKey="bookings" 
                                stroke="#f43f5e" 
                                strokeWidth={1} 
                                opacity={selectedHomeSalonMetric === 'bookings' ? 0 : 0.1}
                                dot={false}
                             />
                             <Line 
                                type="monotone" 
                                dataKey="utilization" 
                                stroke="#10b981" 
                                strokeWidth={1} 
                                opacity={selectedHomeSalonMetric === 'utilization' ? 0 : 0.1}
                                dot={false}
                             />
                          </LineChart>
                       </ResponsiveContainer>
                     </div>
                   </div>
                </section>

                <div className="grid grid-cols-2 gap-4">
                   <div className="card-container bg-slate-50 border border-slate-200 p-4">
                      <div className="flex items-center gap-2 mb-3">
                         <Users className="w-4 h-4 text-slate-400" />
                         <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Technician Performance</span>
                      </div>
              <div className="space-y-2">
                         {[1, 2].map(i => (
                           <div 
                             key={i} 
                             onClick={() => {
                               setSelectedTechnician(`Expert ${i}`);
                               setHomeSalonDispatchOpen(true);
                             }}
                             className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-100 hover:border-sky-300 cursor-pointer transition-all hover:bg-sky-50 group"
                           >
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-[10px] font-black text-sky-700 group-hover:bg-sky-500 group-hover:text-white transition-colors">T{i}</div>
                                 <span className="text-xs font-bold text-slate-900">Expert Consultant {i}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black text-emerald-600">4.92 ★</span>
                                <div className="text-[8px] font-bold bg-emerald-50 text-emerald-600 px-1 rounded">READY</div>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                   <div className="card-container bg-slate-50 border border-slate-200 p-4 flex flex-col min-h-[140px]">
                      <div className="flex items-center justify-between mb-2">
                         <div className="flex items-center gap-2">
                           <BarChart3 className="w-4 h-4 text-slate-400" />
                           <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Service Conversion</span>
                         </div>
                         <div className="flex gap-2">
                            <div className="flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div> Cross</div>
                            <div className="flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> Repeat</div>
                         </div>
                      </div>
                      <div className="flex-1 w-full mt-2">
                         <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={HOME_SALON_TRENDS[selectedHomeSalonLocation][timeFilter]}>
                               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fff" />
                               <XAxis dataKey="name" hide />
                               <YAxis hide domain={[0, 100]} />
                               <Tooltip 
                                 contentStyle={{ fontSize: '10px', borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }}
                                 itemStyle={{ fontSize: '9px', fontWeight: 'bold' }}
                               />
                               <Area type="monotone" dataKey="conversion" stroke="#6366f1" fill="#6366f133" strokeWidth={2} name="Salon-to-Derma" />
                               <Area type="monotone" dataKey="repeat" stroke="#10b981" fill="#10b98133" strokeWidth={2} name="Repeat Rate" />
                            </AreaChart>
                         </ResponsiveContainer>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'derma_intel' && (
            <div className="grid grid-cols-12 gap-4">
              {/* Derma Command Center KPIs */}
              <section className="card-container col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-900 border-none">
                 {DERMA_COMMAND_KPIs.map((kpi, idx) => (
                   <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{kpi.label}</div>
                      <div className="flex items-baseline gap-2">
                         <div className={cn(
                           "text-2xl font-black",
                           kpi.status === 'success' ? "text-emerald-400" : "text-amber-400"
                         )}>{kpi.value}</div>
                         <div className="text-[9px] text-slate-500 font-mono">Target: {kpi.target}</div>
                      </div>
                      <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                         <div 
                           className={cn("h-full", kpi.status === 'success' ? "bg-emerald-500" : "bg-amber-500")}
                           style={{ width: kpi.status === 'success' ? '100%' : '85%' }}
                         ></div>
                      </div>
                   </div>
                 ))}
              </section>

              {/* Derma Historical Trends */}
              <section className="card-container col-span-12 lg:col-span-8 flex flex-col">
                <div className="section-header">
                  <span>Facility Growth & Revenue Trends • {timeFilter} Analysis</span>
                  <div className="flex gap-2">
                    <Pill color="green">Revenue (₹Cr)</Pill>
                    <Pill color="blue" active>Avg Margin (%)</Pill>
                  </div>
                </div>
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DERMA_HISTORICAL_DATA}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ fontSize: '10px' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#2563eb" fillOpacity={1} fill="url(#colorRev)" />
                      <Line type="monotone" dataKey="margin" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-center text-[10px] text-slate-400 mt-2">Historical Growth Analysis (Jan - May 2026)</div>
              </section>

              {/* Service Details Breakdown */}
              <section className="card-container col-span-12 lg:col-span-4">
                <div className="section-header">
                  <span>Core Service Velocity</span>
                </div>
                <div className="space-y-3">
                  {DERMA_SERVICE_DETAILS.map((svc, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-100">
                      <div>
                        <div className="font-bold text-[11px] text-slate-900">{svc.name}</div>
                        <div className="text-[10px] text-slate-500">{svc.sessions} Sessions • {svc.price}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-700 font-bold text-[11px]">{svc.growth}</div>
                        <div className="text-[10px] font-mono text-slate-400">Margin: {svc.margin}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Doctors Pool Analysis */}
              <section className="card-container col-span-12 lg:col-span-7">
                <div className="section-header">
                  <span>Medical Pool Analysis (Pedigree & Availability)</span>
                  <div className="text-[10px] font-mono text-slate-400">
                    Occupied: {doctors.filter(d => d.status === 'Occupied').length} / {doctors.length}
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px]">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left p-2 uppercase text-slate-400">Doctor</th>
                        <th className="text-left p-2 uppercase text-slate-400">Profile (Age/G)</th>
                        <th className="text-left p-2 uppercase text-slate-400">Pedigree</th>
                        <th className="text-left p-2 uppercase text-slate-400">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {doctors.map(dr => (
                        <tr 
                          key={dr.id} 
                          onClick={() => setSelectedDr(dr.id)}
                          className={cn(
                            "cursor-pointer transition-colors",
                            selectedDr === dr.id ? "bg-sky-50 border-sky-200" : "hover:bg-slate-50"
                          )}
                        >
                          <td className="p-2 font-bold text-slate-900">{dr.name}</td>
                          <td className="p-2 text-slate-600">{dr.age}Y • {dr.gender}</td>
                          <td className="p-2 text-slate-500 font-medium italic">{dr.pedigree}</td>
                          <td className="p-2">
                            <Pill color={dr.status === 'Available' ? 'green' : 'amber'}>{dr.status}</Pill>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Patient History Detail (Contextual) */}
              <section className="card-container col-span-12 lg:col-span-5 flex flex-col bg-slate-900 text-white">
                <div className="section-header">
                  <span className="text-sky-300">Hub Patient Live Feed</span>
                  {currentDoctor && <span className="text-[10px] font-mono text-slate-400">Linked to {currentDoctor.name}</span>}
                </div>
                
                {!currentDoctor || currentDoctor.patients.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center opacity-40">
                    <ClipboardList className="w-8 h-8 mb-2" />
                    <span className="text-xs">No Active Patients</span>
                  </div>
                ) : (
                  <div className="flex-1 space-y-4">
                    {currentDoctor.patients.map((p, i) => (
                      <div key={i} className="border-l-2 border-sky-500 pl-3 py-1 bg-white/5 rounded-r">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-bold text-xs">{p.name}</span>
                          <span className="text-[10px] bg-sky-900/50 text-sky-300 px-1.5 rounded">{p.status}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mb-2">Current Activity: {p.lastStep}</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[9px] text-slate-500">
                            <span>TREATMENT PROGRESS</span>
                            <span>{p.progress}%</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-sky-400 transition-all duration-1000" 
                              style={{ width: `${p.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="mt-4 pt-3 border-t border-white/10 text-[10px] text-slate-400 italic">
                  * Clinical data synced from Hub Portal. Doctor verification active.
                </div>
              </section>
            </div>
          )}

          {activeTab === 'facility' && (
            <div className="grid grid-cols-12 gap-4 h-full content-start">
              {/* Top Priority Bar */}
              <section className="card-container col-span-12 flex items-center justify-between py-2 border-l-4 border-l-rose-500 bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Hub Monitoring: Emergency Protocol Standard</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded flex items-center gap-1.5 hover:bg-slate-800 transition-colors">
                    <History className="w-3 h-3" /> Shift Handover
                  </button>
                  <button className="px-3 py-1 bg-white border border-slate-200 text-[10px] font-bold rounded flex items-center gap-2 hover:bg-slate-50">
                    <Box className="w-3 h-3" /> Inventory Check
                  </button>
                </div>
              </section>

              {/* Prominent Room Status Overview */}
              <section className="col-span-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {rooms.map(room => (
                    <div key={room.id} className={cn(
                      "bg-white border rounded-2xl p-3 flex flex-col gap-2 transition-all hover:shadow-lg hover:-translate-y-1 relative group",
                      room.status === 'Occupied' ? "border-rose-200" : 
                      room.status === 'Cleaning' ? "border-amber-200" : "border-emerald-200"
                    )}>
                       <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{room.id}</span>
                          <div className={cn(
                            "w-2 h-2 rounded-full shadow-sm",
                            room.status === 'Occupied' ? "bg-rose-500 animate-pulse" : 
                            room.status === 'Cleaning' ? "bg-amber-400 rotate-animation" : "bg-emerald-500"
                          )}></div>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center shadow-inner",
                            room.status === 'Occupied' ? "bg-rose-50 text-rose-600" : 
                            room.status === 'Cleaning' ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                          )}>
                             {room.status === 'Occupied' ? <Lock className="w-5 h-5" /> : 
                              room.status === 'Cleaning' ? <Sparkles className="w-5 h-5" /> : 
                              <CheckCircle2 className="w-5 h-5" />}
                          </div>
                          <div>
                             <div className="text-[12px] font-black text-slate-900 tracking-tight leading-none mb-1">{room.status}</div>
                             <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{room.name}</div>
                          </div>
                       </div>
                       {room.patient ? (
                         <div className="mt-2 pt-2 border-t border-slate-50">
                            <div className="flex justify-between items-center text-[9px] font-bold">
                               <span className="text-slate-400 uppercase">Patient</span>
                               <span className="text-slate-900">{room.patient}</span>
                            </div>
                            <div className="flex justify-between items-center text-[9px] font-bold mt-0.5">
                               <span className="text-slate-400 uppercase">Consultant</span>
                               <span className="text-slate-600">{room.dr}</span>
                            </div>
                         </div>
                       ) : (
                         <div className="mt-2 pt-2 border-t border-slate-50 flex items-center justify-center">
                            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Standing By</span>
                         </div>
                       )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Sidebar: Doctor Selector & Hub Stats */}
              <aside className="col-span-12 lg:col-span-3 space-y-4 order-2 lg:order-1">
                <section className="card-container bg-slate-900 text-white border-none p-0 overflow-hidden">
                  <div className="p-3 bg-white/5 border-b border-white/10 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Medical Staff On-Duty</span>
                    <span className="text-[10px] font-mono text-slate-500">{DERMA_DOCTORS.length} Active</span>
                  </div>
                  <div className="divide-y divide-white/5">
                    {DERMA_DOCTORS.map(dr => (
                      <div 
                        key={dr.id}
                        onClick={() => setSelectedDr(dr.id)}
                        className={cn(
                          "p-3 cursor-pointer transition-all border-l-4",
                          selectedDr === dr.id ? "bg-white/10 border-sky-400 shadow-inner" : "border-transparent hover:bg-white/5"
                        )}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <span className={cn("text-xs font-bold", selectedDr === dr.id ? "text-white" : "text-slate-400")}>{dr.name}</span>
                          <div className={cn("w-1.5 h-1.5 rounded-full", dr.status === 'Available' ? "bg-emerald-500" : "bg-amber-500")}></div>
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium truncate">{dr.pedigree}</div>
                        {selectedDr === dr.id && (
                          <div className="mt-2 text-[9px] text-sky-400 font-bold uppercase tracking-tighter flex items-center gap-1">
                            <TrendingUp className="w-2.5 h-2.5" /> Viewing Records
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="card-container bg-emerald-50 border-emerald-200">
                  <div className="text-[10px] font-black text-emerald-800 uppercase mb-3 tracking-widest">Hub Efficiency</div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-emerald-600 font-medium">Avg Consultation time</span>
                        <span className="font-bold">18 min</span>
                      </div>
                      <div className="h-1 bg-emerald-200 rounded-full">
                        <div className="w-[60%] h-full bg-emerald-600 rounded-full"></div>
                      </div>
                    </div>
                    <div className="pt-2 flex justify-between items-center text-[11px] border-t border-emerald-100">
                      <span className="text-emerald-700">Patient NPS</span>
                      <span className="font-bold text-emerald-900">4.9/5</span>
                    </div>
                  </div>
                </section>
              </aside>

              {/* Main Doctor Interface */}
              <div className="col-span-12 lg:col-span-9 space-y-4 order-1 lg:order-2">
                {/* Active Patient Card */}
                <section className="card-container bg-white border-2 border-slate-900 p-0 overflow-hidden">
                  <div className="flex flex-col lg:flex-row">
                    {/* Left: Patient Info */}
                    <div className="w-full lg:w-1/3 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/50">
                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-4 tracking-widest">Active Treatment Context</div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl uppercase border-4 border-white shadow-md">
                          {currentDoctor?.patients[0]?.name[0] || '?'}
                        </div>
                        <div>
                          <div className="font-black text-lg text-slate-900 leading-none">{currentDoctor?.patients[0]?.name || 'No Patient'}</div>
                          <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">ID: MD-7742-001</div>
                          <button 
                            onClick={() => {
                              setIsCameraModalOpen(true);
                              startCamera();
                            }}
                            className="mt-4 flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95 group"
                          >
                            <Camera className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                            Capture Patient Photo
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="p-3 bg-white rounded border border-slate-200 shadow-sm">
                          <div className="text-[9px] font-bold text-slate-400 mb-1">TREATMENT PLAN</div>
                          <div className="text-xs font-bold text-slate-800">{currentDoctor?.patients[0]?.lastStep || 'N/A'}</div>
                        </div>
                        <div className="p-3 bg-white rounded border border-slate-200 shadow-sm">
                          <div className="text-[9px] font-bold text-slate-400 mb-1">ALLERGIES/CONTRAINDICATIONS</div>
                          <div className="text-[10px] font-bold text-rose-600">Sensitive to Tretinoin (L2)</div>
                        </div>
                        
                        {/* Full Medical Journey Tracker */}
                        <div className="pt-2">
                           <div className="text-[10px] font-black text-slate-500 uppercase mb-4 tracking-widest border-t border-slate-100 pt-4">Clinical Journey Progress</div>
                           <div className="space-y-4 relative">
                              <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-slate-100 -z-0"></div>
                              {PATIENT_JOURNEY_STEPS.map((step) => (
                                <div key={step.id} className="flex items-center gap-3 relative z-10">
                                   <div className={cn(
                                     "w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black transition-all",
                                     step.status === 'completed' ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" :
                                     step.status === 'active' ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20 ring-4 ring-sky-500/10" :
                                     "bg-slate-200 text-slate-400 border border-slate-300"
                                   )}>
                                      {step.status === 'completed' ? '✓' : step.id}
                                   </div>
                                   <div className={cn(
                                     "text-[10px] font-bold tracking-tight",
                                     step.status === 'active' ? "text-sky-600 scale-105 origin-left" :
                                     step.status === 'completed' ? "text-slate-500" : "text-slate-300"
                                   )}>
                                      {step.label}
                                   </div>
                                </div>
                              ))}
                           </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Session Control */}
                    <div className="flex-1 p-6 flex flex-col">
                      <div className="flex justify-between items-start mb-8">
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Current Session Intensity</div>
                          <div className="flex items-center gap-3">
                            <span className="text-4xl font-black text-slate-900">4.5</span>
                            <div className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-[10px] font-bold uppercase tracking-widest">Stable Vitals</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Session Duration</div>
                          <div className="text-2xl font-mono font-bold text-slate-900">12:44</div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-8">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>EPIDERMAL RECOVERY DEPTH</span>
                          <span>{currentDoctor?.patients[0]?.progress || 0}% TARGET</span>
                        </div>
                        <div className="h-4 bg-slate-100 rounded p-0.5 border border-slate-200">
                          <div 
                            className="h-full bg-gradient-to-r from-sky-400 to-emerald-500 rounded-sm relative overflow-hidden transition-all duration-1000" 
                            style={{ width: `${currentDoctor?.patients[0]?.progress || 0}%` }}
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-auto">
                        <button className="flex-1 bg-slate-900 text-white py-3 rounded-lg font-bold text-sm hover:translate-y-[-2px] transition-all shadow-lg active:translate-y-0">
                          Complete Step
                        </button>
                        <button className="flex-1 border-2 border-slate-900 py-3 rounded-lg font-bold text-sm hover:bg-slate-50 transition-colors">
                          Prescribe Meds
                        </button>
                        <button className="p-3 border border-slate-200 rounded-lg hover:bg-rose-50 hover:border-rose-200 transition-colors">
                          <AlertTriangle className="w-5 h-5 text-rose-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
                
                {/* Dr. Availability Calendar (Conditional per selected Dr) */}
                {selectedDr && availability[selectedDr] && (
                  <section className="card-container bg-white border border-slate-200">
                    <div className="section-header border-b border-slate-100 pb-2 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-sky-600" />
                        <span className="text-slate-900 font-black uppercase tracking-tight">{currentDoctor?.name}'s Availability</span>
                      </div>
                      <div className="flex gap-6 items-center">
                        <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                          {[7, 14, 30].map(days => (
                            <button 
                              key={days}
                              onClick={() => {
                                setAvailabilityDays(days);
                                addLog('AVAILABILITY_RANGE_CHANGE', 'Facility', 'info', `Availability view adjusted to ${days} days for tactical planning.`);
                              }}
                              className={cn(
                                "px-2 py-1 text-[9px] font-black rounded-md transition-all uppercase tracking-tighter",
                                availabilityDays === days ? "bg-white text-sky-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
                              )}
                            >
                              {days} Days
                            </button>
                          ))}
                        </div>
                        <div className="flex gap-4">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Available</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Booked</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col lg:grid lg:grid-cols-7 gap-2 max-h-[400px] overflow-y-auto pr-1 no-scrollbar">
                      {availability[selectedDr].slice(0, availabilityDays).map((day: any, idx: number) => (
                        <div key={idx} className="flex flex-col gap-2">
                          <div className="bg-slate-50 rounded p-2 text-center border border-slate-100">
                            <div className="text-[10px] font-black text-slate-900 uppercase leading-none">{day.day}</div>
                            <div className="text-[9px] text-slate-400 font-bold mt-1">{day.date}</div>
                          </div>
                          <div className="space-y-1.5">
                            {day.slots.map((slot: any, sIdx: number) => (
                              <div 
                                key={sIdx} 
                                onClick={() => {
                                  if (slot.status === 'available') {
                                    setSelectedSlot({ day: day.day, date: day.date, time: slot.time });
                                    setIsBookingModalOpen(true);
                                  }
                                }}
                                className={cn(
                                  "p-1.5 rounded text-center text-[9px] font-bold border transition-all cursor-pointer",
                                  slot.status === 'booked' 
                                    ? "bg-rose-50 border-rose-100 text-rose-700 opacity-60 cursor-not-allowed" 
                                    : "bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100 shadow-sm hover:translate-y-[-1px]"
                                )}
                              >
                                {slot.time}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Patient Queue & Notes Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                  {/* Clinical Consultation Notes */}
                  <section className="card-container col-span-1 lg:col-span-3">
                    <div className="section-header border-b border-slate-100 pb-2 mb-3">
                      <span>Clinical Consultation Notes</span>
                      <div className={cn(
                        "flex items-center gap-2 text-[9px] font-bold transition-all",
                        syncStatus === 'synced' ? "text-emerald-600" : "text-amber-600"
                      )}>
                         <div className={cn(
                           "w-1.5 h-1.5 rounded-full transition-all",
                           syncStatus === 'synced' ? "bg-emerald-500" : "bg-amber-500 animate-pulse"
                         )}></div>
                         {syncStatus === 'synced' ? 'LIVE CLOUD SYNC' : 'SAVING CHANGES...'}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="relative">
                        <textarea 
                          onChange={handleNoteChange}
                          value={noteContent}
                          className="w-full h-32 bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all resize-none shadow-inner"
                          placeholder="Type clinical findings, patient reactions, or prescriptions here..."
                        ></textarea>
                        <div className="absolute bottom-3 right-3 flex gap-2">
                          <button className="px-3 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold shadow-sm hover:bg-slate-50">Draft Presc.</button>
                          <button className="px-3 py-1 bg-sky-600 text-white rounded text-[10px] font-bold shadow-md hover:bg-sky-700">Save Note</button>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* AI Strategic Decision Support */}
                  <section className="card-container col-span-1 lg:col-span-2 bg-indigo-900 text-white border-none">
                    <div className="section-header border-b border-white/10 pb-2 mb-3">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <span className="text-white">AI CLINICAL ASSIST</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-sky-400 uppercase tracking-widest">Problem Detected</span>
                        <div className="text-[11px] font-bold leading-tight">Hyper-sensitivity risk detected in Fitzpatrick Type IV.</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-amber-400 uppercase tracking-widest">Reasoning</span>
                        <div className="text-[10px] text-slate-400 leading-snug">Previous recovery cycle was 48h longer than cohort average. Fluence levels at 4.5J/cm² may cause secondary pigment.</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">AI Solution</span>
                        <div className="text-[11px] font-bold bg-white/10 p-2 rounded border border-white/5">
                          Reduce Fluence to 4.2J/cm² & pulse width +5ms.
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                        <div className="text-center">
                          <div className="text-[8px] text-slate-500 uppercase font-bold">Short-term</div>
                          <div className="text-[10px] font-bold text-emerald-400">Zero Burns</div>
                        </div>
                        <div className="text-center">
                          <div className="text-[8px] text-slate-500 uppercase font-bold">Long-term</div>
                          <div className="text-[10px] font-bold text-sky-400">98% NPS</div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Patient Queue Bar */}
                <section className="card-container flex flex-col gap-3 bg-slate-50">
                   <div className="flex items-center justify-between">
                     <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                       <Users className="w-3.5 h-3.5" /> Upcoming Patients Queue
                     </div>
                     <span className="text-[9px] font-bold text-slate-400 uppercase">Avg Wait: 24m</span>
                   </div>
                   <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                     {currentDoctor?.patients.slice(1).map((p: any, i: number) => (
                       <div key={i} className="shrink-0 flex flex-col min-w-[180px] bg-white border border-slate-200 p-3 rounded-xl shadow-sm hover:border-sky-500 transition-all cursor-pointer group hover:-translate-y-0.5">
                         <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                               <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-black group-hover:bg-slate-900 group-hover:text-white transition-colors">{p.name[0]}</div>
                               <div className="text-[11px] font-black text-slate-900 tracking-tight">{p.name}</div>
                            </div>
                            <span className={cn(
                              "text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase",
                              p.priority === 'High' ? "bg-rose-100 text-rose-700" :
                              p.priority === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                            )}>{p.priority}</span>
                         </div>
                         <div className="text-[10px] font-bold text-slate-700 mb-1 border-b border-slate-50 pb-1">{p.procedure}</div>
                         <div className="flex justify-between items-center text-[10px]">
                            <div className="flex items-center gap-1 text-slate-400">
                               <Calendar className="w-2.5 h-2.5" />
                               <span>Wait: <span className="text-slate-900 font-bold">{p.waitTime}</span></span>
                            </div>
                            <div className="text-sky-600 font-black uppercase tracking-tighter text-[9px]">{p.status}</div>
                         </div>
                       </div>
                     ))}
                     {(!currentDoctor || currentDoctor.patients.length <= 1) && (
                       <div className="flex-1 text-center py-2 text-[10px] text-slate-400 font-medium italic">No more patients in immediate queue</div>
                     )}
                   </div>
                </section>
              </div>
            </div>
          )}

          {activeTab === 'audits' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
              <section className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">System Audit Infrastructure</h3>
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">Real-time trace of user interactions & state mutations</p>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        setLogs([]);
                        addLog('LOG_CLEAR', 'Audit Log', 'warning', 'Administrator cleared all system logs');
                      }}
                      className="px-6 py-2.5 bg-rose-50 text-rose-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-rose-100 hover:bg-rose-100 transition-all"
                    >
                      Clear All Logs
                    </button>
                    <button className="px-6 py-2.5 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20">
                      Export Data (CSV)
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-white">
                        <th className="text-left py-6 px-10 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Timestamp</th>
                        <th className="text-left py-6 px-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">User ID</th>
                        <th className="text-left py-6 px-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Action Vector</th>
                        <th className="text-left py-6 px-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Entity Domain</th>
                        <th className="text-left py-6 px-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                        <th className="text-left py-6 px-10 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Log Manifest / Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {logs.map((log) => (
                        <tr key={log.id} className="group hover:bg-slate-50 transition-colors">
                          <td className="py-6 px-10">
                            <div className="text-[11px] font-mono font-bold text-slate-500">
                              {new Date(log.timestamp).toLocaleDateString()}
                            </div>
                            <div className="text-[13px] font-black text-slate-900">
                              {new Date(log.timestamp).toLocaleTimeString()}
                            </div>
                          </td>
                          <td className="py-6 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                                <User className="w-4 h-4 text-slate-500" />
                              </div>
                              <span className="text-sm font-bold text-slate-700">{log.user}</span>
                            </div>
                          </td>
                          <td className="py-6 px-4">
                            <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-600 border border-slate-200 uppercase">
                              {log.action}
                            </span>
                          </td>
                          <td className="py-6 px-4">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">
                              {log.section}
                            </span>
                          </td>
                          <td className="py-6 px-4">
                            <div className="flex items-center gap-2">
                              <div className={cn(
                                "w-2 h-2 rounded-full",
                                log.status === 'success' ? 'bg-emerald-500' :
                                log.status === 'warning' ? 'bg-amber-500 animate-pulse' :
                                log.status === 'error' ? 'bg-rose-500' : 'bg-blue-500'
                              )}></div>
                              <span className={cn(
                                "text-[10px] font-black uppercase tracking-widest",
                                log.status === 'success' ? 'text-emerald-600' :
                                log.status === 'warning' ? 'text-amber-600' :
                                log.status === 'error' ? 'text-rose-600' : 'text-blue-600'
                              )}>
                                {log.status}
                              </span>
                            </div>
                          </td>
                          <td className="py-6 px-10">
                            <p className="text-[13px] font-medium text-slate-600 max-w-md leading-relaxed">
                              {log.details}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {logs.length === 0 && (
                    <div className="p-20 text-center flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100">
                        <History className="w-10 h-10 text-slate-300" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-slate-900 uppercase">Archive Empty</h4>
                        <p className="text-sm text-slate-400 font-medium">System activity will populate here in real-time.</p>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              <div className="grid grid-cols-3 gap-8">
                 <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden border border-slate-800">
                   <div className="relative z-10">
                     <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2">Integrity Status</span>
                     <div className="text-4xl font-black text-white tracking-tighter mb-4">99.99%</div>
                     <p className="text-slate-400 text-xs leading-relaxed font-medium">Chain-of-custody for all medical data verified by Yesmadam Security Protocols.</p>
                   </div>
                   <ShieldCheck className="absolute top-10 right-10 w-32 h-32 text-white/5 -rotate-12" />
                 </div>
                 <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-2">Active Sessions</span>
                      <div className="text-4xl font-black text-slate-900 tracking-tighter mb-1">12</div>
                      <div className="text-[11px] font-bold text-emerald-600 mb-4 uppercase">All Verified Admin Pool</div>
                    </div>
                    <div className="flex -space-x-2">
                       {/* Mock Users */}
                       <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-black text-slate-500">U1</div>
                       <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-black text-slate-500">U2</div>
                       <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-black text-slate-500">U3</div>
                       <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[8px] font-black text-white">+7</div>
                     </div>
                  </div>
                 <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-200 flex flex-col justify-between relative overflow-hidden group">
                    <div className="relative z-10">
                      <span className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] block mb-2">Retention Policy</span>
                      <div className="text-4xl font-black text-white tracking-tighter mb-4">365 <span className="text-base text-indigo-300">DAYS</span></div>
                      <p className="text-indigo-100 text-[11px] leading-relaxed font-medium">System logs are archived to cold storage after 1 year of high-availability access.</p>
                    </div>
                    <Lock className="absolute -bottom-4 -right-4 w-40 h-40 text-white/10 group-hover:scale-110 transition-transform duration-700" />
                 </div>
              </div>
            </div>
          )}
        </main>
      </div>
      {/* Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-900 p-6 text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-widest">Confirm Booking</h3>
                  <p className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-widest">Medical Ops • Scheduling</p>
                </div>
                <button onClick={() => setIsBookingModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="shrink-0 w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Consultant</div>
                  <div className="font-black text-lg">{currentDoctor?.name}</div>
                  <div className="text-xs font-mono text-sky-400">{selectedSlot?.day}, {selectedSlot?.time}</div>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block ml-1">Select Patient</label>
                <select 
                  value={bookingForm.patient}
                  onChange={(e) => setBookingForm({...bookingForm, patient: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
                >
                  <option value="">Choose registered patient...</option>
                  <option value="p1">Aditya Varma (98% Trust)</option>
                  <option value="p2">Sneha Kapoor (New Case)</option>
                  <option value="p3">Vikram Malhotra (LTV-High)</option>
                  <option value="p4">Meera Joshi (Follow-up)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block ml-1">Treatment Vertical</label>
                <select 
                  value={bookingForm.treatment}
                  onChange={(e) => setBookingForm({...bookingForm, treatment: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
                >
                  <option value="">Select recommended service...</option>
                  <option value="t1">HydraFacial Pro (Session 1)</option>
                  <option value="t2">MNRF Advanced Rejuvenation</option>
                  <option value="t3">Laser Hair Reduction (Large Zone)</option>
                  <option value="t4">Chemical Peel (Medical Grade)</option>
                </select>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex gap-4">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="text-[10px] font-black text-emerald-800 uppercase leading-none mb-1">AI Margin Predictor</div>
                  <p className="text-[11px] text-emerald-900 leading-tight">This booking represents a <b>₹4.2k CM3 gain</b> and 100% equipment utilization.</p>
                </div>
              </div>

              <button 
                onClick={handleConfirmBooking}
                className={cn(
                  "w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all",
                  bookingForm.patient && bookingForm.treatment 
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98]" 
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                Schedule Treatment
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Home Salon Dispatch Modal (Same flow design) */}
      {homeSalonDispatchOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-fuchsia-900 p-6 text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-widest">Home Salon Dispatch</h3>
                  <p className="text-fuchsia-300 text-[10px] font-bold mt-1 uppercase tracking-widest">Dispatch • {HOME_SALON_LOCATIONS.find(l => l.id === selectedHomeSalonLocation)?.name}</p>
                </div>
                <button onClick={() => {setHomeSalonDispatchOpen(false); setSelectedTechnician(null);}} className="text-fuchsia-300 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="shrink-0 w-12 h-12 bg-fuchsia-500 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-fuchsia-200 uppercase">Technician Allocated</div>
                  <div className="font-black text-lg">{selectedTechnician || 'Fleet-Next (Auto)'}</div>
                  <div className="text-xs font-mono text-fuchsia-300">Live Dispatch: ASAP Queue</div>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block ml-1">Client Selection</label>
                <select 
                  value={bookingForm.patient}
                  onChange={(e) => setBookingForm({...bookingForm, patient: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all outline-none"
                >
                  <option value="">Registered loyalty members...</option>
                  <option value="p1">Aditya Varma (Gold Client)</option>
                  <option value="p2">Sneha Kapoor (New App Inquiry)</option>
                  <option value="p3">Vikram Malhotra (Prepaid)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block ml-1">Service Bundle</label>
                <select 
                  value={bookingForm.treatment}
                  onChange={(e) => setBookingForm({...bookingForm, treatment: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all outline-none"
                >
                  <option value="">Select mobile service package...</option>
                  <option value="t1">Standard Grooming (60m)</option>
                  <option value="t2">Premium Home Facial (90m)</option>
                  <option value="t3">Laser Consultation @Home</option>
                </select>
              </div>

              <div className="bg-fuchsia-50 border border-fuchsia-100 rounded-2xl p-4 flex gap-4">
                <div className="w-8 h-8 bg-fuchsia-100 rounded-full flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4 text-fuchsia-600" />
                </div>
                <div>
                  <div className="text-[10px] font-black text-fuchsia-800 uppercase leading-none mb-1">Logistics Engine</div>
                  <p className="text-[11px] text-fuchsia-900 leading-tight">Optimized route found. Estimated travel time to client: <b>22 mins</b>.</p>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (bookingForm.patient && bookingForm.treatment) {
                    setHomeSalonDispatchOpen(false);
                    setSelectedTechnician(null);
                    setBookingForm({ patient: '', treatment: '' });
                  }
                }}
                className={cn(
                  "w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all",
                  bookingForm.patient && bookingForm.treatment 
                    ? "bg-fuchsia-900 text-white shadow-xl shadow-fuchsia-900/20 hover:scale-[1.02] active:scale-[0.98]" 
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                Confirm Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
      {isCameraModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 border border-white/20">
            <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Clinical Imaging Core</h3>
                <p className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Secure Biometric Capture Active
                </p>
              </div>
              <button 
                onClick={() => {
                  stopCamera();
                  setIsCameraModalOpen(false);
                  setCapturedPhoto(null);
                }} 
                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 space-y-8 bg-slate-50">
              <div className="relative aspect-video bg-black rounded-[2rem] overflow-hidden shadow-inner border border-slate-200">
                {!capturedPhoto ? (
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover grayscale-[0.2]"
                  />
                ) : (
                  <img src={capturedPhoto} alt="Captured" className="w-full h-full object-cover" />
                )}
                
                {/* HUD Elements */}
                <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
                   <div className="flex justify-between">
                      <div className="w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-lg"></div>
                      <div className="w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-lg"></div>
                   </div>
                   <div className="flex justify-center">
                      <div className="px-3 py-1 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-[8px] font-black text-white uppercase tracking-[0.3em]">Phase Alignment v2.4</div>
                   </div>
                   <div className="flex justify-between">
                      <div className="w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-lg"></div>
                      <div className="w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-lg"></div>
                   </div>
                </div>
              </div>

              <canvas ref={canvasRef} className="hidden" />

              <div className="flex gap-4">
                {!capturedPhoto ? (
                  <button 
                    onClick={takePhoto}
                    className="flex-1 bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl flex items-center justify-center gap-3"
                  >
                    <Aperture className="w-5 h-5 animate-spin-slow" /> Snap Clinical Image
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => setCapturedPhoto(null)}
                      className="flex-1 bg-white border border-slate-200 text-slate-900 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
                    >
                      <Video className="w-5 h-5" /> Retake Image
                    </button>
                    <button 
                      onClick={() => {
                        stopCamera();
                        setIsCameraModalOpen(false);
                        addLog('PHOTO_FINALIZED', 'Facility', 'success', 'Patient clinical image finalized and linked to record MD-7742-001.');
                      }}
                      className="flex-1 bg-emerald-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5" /> Save to Record
                    </button>
                  </>
                )}
              </div>
              
              <p className="text-[10px] text-slate-400 text-center font-medium leading-relaxed italic">
                Images are encrypted and stored in a HIPAA-compliant vault. Temporary local sessions are purged upon handover.
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Notification Center Slide-out Panel */}
      <AnimatePresence>
        {isNotificationPanelOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNotificationPanelOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[200]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[201] flex flex-col border-l border-slate-200"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                    <Bell className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-sm font-black uppercase tracking-widest text-slate-900">Live Feed Center</h2>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">System Events & Tactical Alerts</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setLogs([])}
                    className="p-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    Clear All
                  </button>
                  <button 
                    onClick={() => setIsNotificationPanelOpen(false)}
                    className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all shadow-sm"
                  >
                    <X className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-10">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-dashed border-slate-200">
                      <Radio className="w-8 h-8 text-slate-300" />
                    </div>
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Frequency Silent</div>
                    <p className="text-[10px] text-slate-400 font-medium max-w-[200px]">Waiting for system triggers or operational events...</p>
                  </div>
                ) : (
                  [...logs].reverse().map((log) => (
                    <motion.div 
                      key={log.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm relative group hover:border-indigo-200 transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "w-2 h-2 rounded-full mt-1.5 shrink-0",
                          log.status === 'success' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" :
                          log.status === 'warning' ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" :
                          log.status === 'error' ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" :
                          "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                        )} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{log.action.replace(/_/g, ' ')}</span>
                            <span className="text-[9px] font-mono text-slate-400">{log.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium mb-2">
                            {log.details}
                          </p>
                          <div className="flex items-center gap-2">
                             <div className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-black text-slate-500 uppercase tracking-tight">
                               #{log.section}
                             </div>
                             <div className={cn(
                               "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tight",
                               log.status === 'success' ? "bg-emerald-50 text-emerald-600" :
                               log.status === 'warning' ? "bg-amber-50 text-amber-600" :
                               log.status === 'error' ? "bg-rose-50 text-rose-600" :
                               "bg-blue-50 text-blue-600"
                             )}>
                               {log.status}
                             </div>
                             <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="text-[9px] font-black text-indigo-600 uppercase tracking-widest hover:underline cursor-pointer">
                                  Inspect Details
                                </button>
                             </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              <div className="p-6 bg-slate-900 text-white rounded-t-[2.5rem]">
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tactical Health</span>
                    <span className="text-[10px] font-black text-emerald-400">SECURE: v2.4.1</span>
                 </div>
                 <div className="flex gap-4">
                    <div className="flex-1 bg-white/5 border border-white/10 p-3 rounded-2xl">
                       <div className="text-[9px] font-black text-slate-500 uppercase mb-1">Event Latency</div>
                       <div className="text-lg font-black text-white">12ms</div>
                    </div>
                    <div className="flex-1 bg-white/5 border border-white/10 p-3 rounded-2xl">
                       <div className="text-[9px] font-black text-slate-500 uppercase mb-1">Traffic Pulse</div>
                       <div className="text-lg font-black text-white">Normal</div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
