import { useState, useRef, useEffect } from 'react';
import { generatePDFReport } from './generateReport';
import { 
  FolderKanban, Users, User, Bot, Bell, Calendar, Activity, 
  Lightbulb, ShieldAlert, MessageCircle, Zap, CheckSquare, 
  CheckCircle2, Mic, ImageIcon, Send, Paperclip, LayoutDashboard, BrainCircuit,
  FileText, TrendingUp, Clock, AlertTriangle, Plus, X, LogOut
} from 'lucide-react';
import './index.css';
import Login from './Login';

// Custom Agents list used globally
const AGENTS = [
  { id: 'plan', name: 'Planification', icon: <Calendar size={20} />, role: 'Sprints & Dépend.', color: '#00B4C8' },
  { id: 'suivi', name: 'Suivi & KPI', icon: <Activity size={20} />, role: 'Alertes & Dashboards', color: '#10B981' },
  { id: 'innov', name: 'Innovation', icon: <Lightbulb size={20} />, role: 'Veille Tech', color: '#F59E0B' },
  { id: 'risk', name: 'Risques', icon: <ShieldAlert size={20} />, role: 'Couverture Risques', color: '#EF4444' },
  { id: 'comm', name: 'Communication', icon: <MessageCircle size={20} />, role: 'Reporting Auto', color: '#E63326' },
  { id: 'dec', name: 'Décision', icon: <Zap size={20} />, role: 'Recommandations', color: '#EC4899' },
];const INITIAL_PROJECTS = [
  { 
    id: 'p1', name: 'Refonte E-commerce', status: 'En cours', progress: 67, deadline: '15 Avril 2026',
    tasks: [
      { id: 't1', title: 'Maquette accueil', state: 'Done', priority: 'high', assigneeInitials: 'YO', assigneeName: 'Yosr', deadline: '10 Mars', assigneeColor: '#F59E0B' },
      { id: 't1b', title: 'Intégration HTML/CSS', state: 'Done', priority: 'normal', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '12 Mars', assigneeColor: '#06B6D4' },
      { id: 't1c', title: 'Routeur React', state: 'Done', priority: 'high', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '14 Mars', assigneeColor: '#06B6D4' },
      { id: 't1d', title: 'Composants Formulaire', state: 'Done', priority: 'normal', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '15 Mars', assigneeColor: '#06B6D4' },
      { id: 't1e', title: 'Optimisation SEO v1', state: 'Done', priority: 'normal', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '16 Mars', assigneeColor: '#06B6D4' },
      { id: 't1f', title: 'Analytics Setup', state: 'Done', priority: 'low', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '17 Mars', assigneeColor: '#10B981' },
      { id: 't1g', title: 'Vérification Accessibilité', state: 'Done', priority: 'normal', assigneeInitials: 'YO', assigneeName: 'Yosr', deadline: '18 Mars', assigneeColor: '#F59E0B' },
      { id: 't1h', title: 'Middleware Auth', state: 'Done', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '19 Mars', assigneeColor: '#10B981' },
      { id: 't2', title: 'API Panier V2', state: 'In Progress', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '25 Mars', progress: 60, assigneeColor: '#10B981' },
      { id: 't2b', title: 'Tests unitaires Panier', state: 'To Do', priority: 'high', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '26 Mars', assigneeColor: '#10B981' },
      { id: 't2c', title: 'Review Code UI', state: 'Review', priority: 'normal', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '28 Mars', assigneeColor: '#06B6D4' },
      { id: 't2d', title: 'Documentation API', state: 'Backlog', priority: 'normal', assigneeInitials: 'HI', assigneeName: 'Hiba', deadline: '30 Mars', assigneeColor: '#EF4444' },
    ]
  },
  { 
    id: 'p2', name: 'Application Mobile RH', status: 'En cours', progress: 38, deadline: '10 Mai 2026',
    tasks: [
      { id: 't40', title: 'Design System Validation', state: 'Done', priority: 'high', assigneeInitials: 'YO', assigneeName: 'Yosr', deadline: '15 Mars', progress: 100, assigneeColor: '#F59E0B' },
      { id: 't41', title: 'Setup Expo', state: 'Done', priority: 'high', assigneeInitials: 'HI', assigneeName: 'Hiba', deadline: '16 Mars', assigneeColor: '#EF4444' },
      { id: 't42', title: 'Authentification Firebase', state: 'Done', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '18 Mars', assigneeColor: '#10B981' },
      { id: 't4', title: 'Onboarding Flow', state: 'In Progress', priority: 'critical', assigneeInitials: 'TA', assigneeName: 'Tasnim', deadline: '25 Mars', progress: 40, assigneeColor: '#8B5CF6' },
      { id: 't5', title: 'Architecture Redux', state: 'In Progress', priority: 'high', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '26 Mars', progress: 15, assigneeColor: '#06B6D4' },
      { id: 't6', title: 'API Profil', state: 'To Do', priority: 'normal', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '30 Mars', assigneeColor: '#10B981' },
      { id: 't6b', title: 'Tests end-to-end', state: 'Backlog', priority: 'normal', assigneeInitials: 'TA', assigneeName: 'Tasnim', deadline: '5 Avril', assigneeColor: '#8B5CF6' },
      { id: 't43', title: 'Push Notifications', state: 'Backlog', priority: 'normal', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '10 Avril', assigneeColor: '#10B981' }
    ]
  },
  { 
    id: 'p3', name: 'Migration Cloud AWS', status: 'En retard', progress: 20, deadline: '25 Mai 2026',
    tasks: [
      { id: 't7', title: 'Audit infra actuelle', state: 'Done', priority: 'high', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '10 Fév', progress: 100, assigneeColor: '#10B981' },
      { id: 't7b', title: 'Plan de migration', state: 'Done', priority: 'high', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '15 Fév', progress: 100, assigneeColor: '#10B981' },
      { id: 't7c', title: 'Setup compte AWS Root', state: 'Done', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '20 Fév', progress: 100, assigneeColor: '#10B981' },
      { id: 't8', title: 'Setup VPC', state: 'In Progress', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '24 Mars', progress: 10, assigneeColor: '#10B981' },
      { id: 't9', title: 'Migration DB', state: 'To Do', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '10 Avril', assigneeColor: '#10B981' },
      { id: 't9b', title: 'Formation de l\'équipe', state: 'Backlog', priority: 'normal', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '15 Avril', assigneeColor: '#06B6D4' },
      { id: 't9c', title: 'Tests de charge', state: 'Backlog', priority: 'high', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '20 Avril', assigneeColor: '#10B981' },
      { id: 't9d', title: 'Backup Strategy', state: 'Backlog', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '22 Avril', assigneeColor: '#10B981' },
      { id: 't9e', title: 'IAM Roles Policies', state: 'Backlog', priority: 'normal', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '25 Avril', assigneeColor: '#10B981' },
      { id: 't9f', title: 'Monitoring CloudWatch', state: 'Backlog', priority: 'normal', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '30 Avril', assigneeColor: '#10B981' },
      { id: 't9g', title: 'CI/CD Pipelines', state: 'Backlog', priority: 'high', assigneeInitials: 'AZ', assigneeName: 'Aziz', deadline: '5 Mai', assigneeColor: '#06B6D4' },
      { id: 't9h', title: 'Optimisation des coûts', state: 'Backlog', priority: 'low', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '10 Mai', assigneeColor: '#10B981' },
      { id: 't9i', title: 'Sécurisation S3', state: 'Backlog', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '12 Mai', assigneeColor: '#10B981' },
      { id: 't9j', title: 'Route53 DNS Setup', state: 'Backlog', priority: 'normal', assigneeInitials: 'HI', assigneeName: 'Hiba', deadline: '15 Mai', assigneeColor: '#EF4444' },
      { id: 't9k', title: 'Migration finale prod', state: 'Backlog', priority: 'critical', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: '20 Mai', assigneeColor: '#10B981' }
    ] 
  },
  { id: 'p4', name: 'Outil de Facturation', status: 'En pause', deadline: '15 Juin 2026', tasks: [
      { id: 't10', title: 'Cahier des charges', state: 'Backlog', priority: 'high', assigneeInitials: 'YO', assigneeName: 'Yosr', deadline: 'TBD', assigneeColor: '#F59E0B' },
      { id: 't11', title: 'Choix de la gateway API', state: 'Backlog', priority: 'normal', assigneeInitials: 'MA', assigneeName: 'Mohamed Amine', deadline: 'TBD', assigneeColor: '#10B981' }
  ] },
  { 
    id: 'p5', name: 'CRM Interne V1', status: 'Terminé', deadline: '15 Fév 2026',
    tasks: Array.from({length: 20}, (_, i) => ({ id: `tp5-${i}`, title: `Tâche terminée ${i+1}`, state: 'Done', done: true, priority: 'normal', deadline: '15 Fév', assigneeInitials: 'TA', assigneeName: 'Tasnim', assigneeColor: '#8B5CF6' })),
    finalReport: {
      date: '15 Février 2026',
      performance: '98%',
      summary: "Déploiement réussi sans interruption majeure. L'équipe a dépassé les objectifs de vélocité.",
      deliverables: ["Module Clients", "API Facturation", "Dashboard Admin"]
    }
  }
];

const MONTH_MAP = { 'Jan':0,'Fév':1,'Mars':2,'Avr':3,'Mai':4,'Juin':5,'Juil':6,'Août':7,'Sep':8,'Oct':9,'Nov':10,'Déc':11 };
const parseDeadline = (d) => {
  if (!d) return new Date(9999,0,1);
  const [day, month] = d.split(' ');
  return new Date(2026, MONTH_MAP[month] ?? 2, parseInt(day));
};

const INITIAL_TEAM_MEMBERS = [
  { 
    id: 1, name: 'Aziz', init: 'AZ', role: 'Full Stack', grade: 'Senior', color: '#06B6D4', load: [2, 1, 3, 2, 1, 1],
    skills: ['React', 'FastAPI', 'Python', 'Docker'], status: 'Actif', projects: []
  },
  { 
    id: 2, name: 'Mohamed Amine', init: 'MA', role: 'Backend Dev', grade: 'Mid', color: '#10B981', load: [1, 2, 1, 2, 3, 1],
    skills: ['Node.js', 'PostgreSQL', 'MongoDB'], status: 'Actif', projects: []
  },
  { 
    id: 3, name: 'Yosr', init: 'YO', role: 'UI/UX Design', grade: 'Mid', color: '#F59E0B', load: [1, 1, 2, 1, 1, 1],
    skills: ['Figma', 'React', 'TypeScript'], status: 'Actif', projects: []
  },
  { 
    id: 4, name: 'Hiba', init: 'HI', role: 'Frontend Dev', grade: 'Junior', color: '#EF4444', load: [3, 2, 3, 4, 3, 1],
    skills: ['React', 'Vue', 'CSS', 'Git'], status: 'Actif', projects: []
  },
  { 
    id: 5, name: 'Tasnim', init: 'TA', role: 'Data Scientist', grade: 'Junior', color: '#8B5CF6', load: [1, 1, 1, 1, 1, 1],
    skills: ['Python', 'TensorFlow', 'PostgreSQL'], status: 'Actif', projects: []
  }
];


function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState('manager');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('sma_projects_v5');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  useEffect(() => {
    localStorage.setItem('sma_projects_v5', JSON.stringify(projects));
  }, [projects]);
  
  const [teamMembers, setTeamMembers] = useState(() => {
    const saved = localStorage.getItem('sma_teamMembers_v5');
    return saved ? JSON.parse(saved) : INITIAL_TEAM_MEMBERS;
  });

  useEffect(() => {
    localStorage.setItem('sma_teamMembers_v5', JSON.stringify(teamMembers));
  }, [teamMembers]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(null);
  const [teamKanbanProject, setTeamKanbanProject] = useState(null);

  const [editingTask, setEditingTask] = useState(null);
  const [selectedReportProject, setSelectedReportProject] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [newProjectStep, setNewProjectStep] = useState(1);
  const [newProjectData, setNewProjectData] = useState({ name: '', deadline: '', desc: '', team: [] });

  const [showAddDevModal, setShowAddDevModal] = useState(false);
  const [addDevStep, setAddDevStep] = useState(1);
  const [newDevData, setNewDevData] = useState({ firstName: '', lastName: '', email: '', phone: '', role: 'Frontend Dev', grade: 'Junior', skills: [], experience: 2, dispo: 'Disponible', linkedin: '', github: '', note: '' });
  
  const [selectedProfile, setSelectedProfile] = useState(null);

  const handleCreateProject = () => {
    if (!newProjectData.name) return;
    const newProj = {
      id: Date.now().toString(),
      name: newProjectData.name,
      status: 'En cours',
      progress: 0,
      deadline: newProjectData.deadline || '15 Juin 2026',
      team: newProjectData.team,
      tasks: []
    };
    setProjects([newProj, ...projects]);
    setIsCreatingProject(false);
    setNewProjectStep(1);
    setNewProjectData({ name: '', deadline: '', desc: '', team: [] });
  };

  const handleSaveTaskEdit = () => {
    if (!editingTask) return;
    setProjects(prev => prev.map(p => {
      if (p.id !== editingTask.projectId) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => t.id === editingTask.id ? { ...t, ...editingTask } : t)
      };
    }));
    setSelectedProject(prev => {
      if (!prev || prev.id !== editingTask.projectId) return prev;
      return {
        ...prev,
        tasks: prev.tasks.map(t => t.id === editingTask.id ? { ...t, ...editingTask } : t)
      };
    });
    setEditingTask(null);
  };

  const toggleTeamMemberTask = (memberId, projectId, taskId) => {
    setTeamMembers(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      return {
        ...m,
        projects: m.projects.map(p => {
          if (p.id !== projectId) return p;
          return {
            ...p,
            tasks: p.tasks.map(t => {
              if (t.id !== taskId) return t;
              const isNowDone = !t.done;
              return { ...t, done: isNowDone, state: isNowDone ? "Terminé" : "En cours" };
            })
          };
        })
      };
    }));
  };

  // Unified Kanban states for PM and Team
  const PM_ORDER = ['Backlog', 'To Do', 'In Progress', 'Review', 'Done'];

  const advanceTeamTask = (projectId, taskId) => {
    // Sync to PM projects board (single source of truth)
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId || !p.tasks) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => {
          if (t.id !== taskId) return t;
          const currPMIdx = PM_ORDER.indexOf(t.state);
          if (currPMIdx === -1 || currPMIdx >= PM_ORDER.length - 1) return t;
          return { ...t, state: PM_ORDER[currPMIdx + 1] };
        })
      };
    }));
    // Update selectedProject if PM is viewing it at the same time
    setSelectedProject(prev => {
      if (!prev || prev.id !== projectId || !prev.tasks) return prev;
      return {
        ...prev,
        tasks: prev.tasks.map(t => {
          if (t.id !== taskId) return t;
          const currPMIdx = PM_ORDER.indexOf(t.state);
          if (currPMIdx === -1 || currPMIdx >= PM_ORDER.length - 1) return t;
          return { ...t, state: PM_ORDER[currPMIdx + 1] };
        })
      };
    });
  };

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('sma_todos');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Valider design UI v2', done: false, deadline: '24 Mars' },
      { id: 2, text: 'Call client (14h)', done: false, deadline: '24 Mars' },
      { id: 3, text: 'Vérifier alertes AWS', done: false, deadline: '25 Mars' },
      { id: 4, text: 'Valider pull request', done: false, deadline: '26 Mars' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('sma_todos', JSON.stringify(todos));
  }, [todos]);
  const [isAddingTodo, setIsAddingTodo] = useState(false);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [newTodoDeadline, setNewTodoDeadline] = useState('');
  const [newTodoAssignee, setNewTodoAssignee] = useState('');

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const addTodo = () => {
    if (!newTodoTitle.trim()) return;
    
    let formattedDeadline = newTodoDeadline;
    if (newTodoDeadline) {
      const dateObj = new Date(newTodoDeadline);
      formattedDeadline = dateObj.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
    }

    const newTodo = {
      id: Date.now(),
      text: newTodoTitle,
      done: false,
      deadline: formattedDeadline,
      assignee: newTodoAssignee || 'Non assigné'
    };
    setTodos([newTodo, ...todos]);

    // Also inject the task directly to the team member's board
    if (newTodoAssignee) {
      const memObj = teamMembers.find(m => m.name === newTodoAssignee);
      if (memObj && memObj.projects.length > 0) {
        const newTask = { 
          id: Date.now().toString() + 't', 
          title: newTodoTitle, 
          state: "À faire", 
          done: false, 
          dayIndex: 0, 
          deadline: formattedDeadline 
        };
        setTeamMembers(prev => prev.map(m => {
          if (m.name !== newTodoAssignee) return m;
          const newProjs = m.projects.map(p => ({ ...p, tasks: [...p.tasks] }));
          newProjs[0].tasks.push(newTask);
          return { ...m, projects: newProjs };
        }));
      }
    }

    setNewTodoTitle('');
    setNewTodoDeadline('');
    setNewTodoAssignee('');
    setIsAddingTodo(false);
  };

  const [messages, setMessages] = useState([
    { sender: 'bot', agent: 'system', text: "Bonjour, je suis votre Assistant AI (Chef d'Orchestre). Téléversez un projet ou posez-moi une question pour commencer : je coordonnerai les agents spécialisés selon vos tâches." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typingAgent, setTypingAgent] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);
  const [attachedImage, setAttachedImage] = useState(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  
  const [pmNote, setPmNote] = useState('');
  const [pmNoteStatus, setPmNoteStatus] = useState(null);

  const handleSendPmNote = () => {
    if (!pmNote.trim()) return;
    
    // Add realistic notification
    const newNotif = {
      id: Date.now(),
      text: `Note de Sarah: ${pmNote.length > 35 ? pmNote.substring(0, 35) + '...' : pmNote}`,
      time: "À l'instant",
      type: "comm",
      unread: true
    };
    
    setPmNotifications(prev => [newNotif, ...prev]);
    setPmNoteStatus('Message envoyé et notifié au PM.');
    setPmNote('');
    setTimeout(() => {
       setPmNoteStatus(null);
    }, 4000);
  };
  
  const [pmNotifications, setPmNotifications] = useState(() => {
    const saved = localStorage.getItem('sma_pmNotifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Nouveau rapport d'innovation disponible", time: "5 min", type: "innov", unread: true },
      { id: 2, text: "Alerte surcharge : Sarah Dupont", time: "1h", type: "risk", unread: true },
      { id: 3, text: "Projet CRM Interne V1 terminé", time: "Hier", type: "comm", unread: true }
    ];
  });

  const [teamNotifications, setTeamNotifications] = useState(() => {
    const saved = localStorage.getItem('sma_teamNotifications');
    return saved ? JSON.parse(saved) : [
      { id: 10, text: "Votre demande de congés a été validée.", time: "Hier", type: "comm", unread: true }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sma_pmNotifications', JSON.stringify(pmNotifications));
  }, [pmNotifications]);

  useEffect(() => {
    localStorage.setItem('sma_teamNotifications', JSON.stringify(teamNotifications));
  }, [teamNotifications]);
  
  const activeNotifications = role === 'manager' ? pmNotifications : teamNotifications;
  const unreadCount = activeNotifications.filter(n => n.unread).length;

  const markAllAsRead = () => {
    if (role === 'manager') {
       setPmNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    } else {
       setTeamNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    }
  };

  const startVoiceRecording = () => {
    setIsRecording(true);
    // Simulate recording for 4 seconds then finish
    setTimeout(() => {
      stopVoiceRecording("Enregistrement vocal terminé : Analyse des KPIs en cours...");
    }, 4000);
  };

  const stopVoiceRecording = (text = "") => {
    setIsRecording(false);
    if (text) setInputValue(text);
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (type === 'image') {
      const reader = new FileReader();
      reader.onloadend = () => setAttachedImage(reader.result);
      reader.readAsDataURL(file);
    } else {
      setAttachedFile(file.name);
    }
  };

  // Modern Voice UI Component
  const VoiceRecordingOverlay = () => {
    if (!isRecording) return null;
    return (
      <div className="voice-overlay">
        <div className="voice-circle-container">
          <div className="voice-circle"></div>
          <div className="voice-wave"></div>
          <div className="voice-inner-circle">
            <Mic size={40} color="var(--primary)" />
          </div>
        </div>
        <div className="voice-status-text">Je vous écoute...</div>
        <p style={{color: 'var(--text-muted)', fontWeight: 600, marginTop: '0.5rem'}}>Dites quelque chose pour lancer l'analyse</p>
        <button className="voice-cancel-btn" onClick={() => stopVoiceRecording()}>Annuler</button>
      </div>
    );
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      const chatContainer = messagesEndRef.current.closest('.chat-messages');
      if (chatContainer) {
        chatContainer.scrollTo({
          top: chatContainer.scrollHeight,
          behavior: 'smooth'
        });
      }
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() && !attachedFile && !attachedImage) return;
    
    const userMsg = inputValue;
    const fileName = attachedFile || (attachedImage ? 'Image jointe' : null);
    
    setMessages(prev => [...prev, { 
      sender: 'user', 
      text: userMsg, 
      attachment: attachedFile,
      imagePreview: attachedImage 
    }]);
    setInputValue('');
    setAttachedFile(null);
    setAttachedImage(null);

    // If a file is attached, run background work and have Assistant AI summarize
    if (fileName) {
      const fileAnalysisWorkflow = [
        { 
          agent: 'system', 
          delay: 800,
          text: `📄 Document reçu : **${fileName}**. Je transmets ce fichier à l'équipe. Mes agents spécialisés (Planification, Risques, Innovation) collaborent actuellement en arrière-plan pour l'analyser...`
        },
        { 
          agent: 'system', 
          delay: 4500,
          text: `✅ L'analyse en arrière-plan est terminée. Voici le récapitulatif du travail des agents :\n\n• **Planification** : Le planning a été ajusté (+2 jours pour absorber le pic de charge).\n• **Risques** : Aucun risque critique détecté sur la nouvelle architecture.\n• **Innovation** : Recommandation d'ajouter une couche de cache Redis.\n\nSi vous avez des questions spécifiques (ex: "Comment va le planning ?"), l'agent responsable vous répondra directement.`
        }
      ];

      let accumulatedDelay = 0;
      fileAnalysisWorkflow.forEach((step, index) => {
        setTimeout(() => {
          setIsTyping(true);
          if (index === 0) setTypingAgent('system');
        }, accumulatedDelay);

        accumulatedDelay += step.delay;
        setTimeout(() => {
          const isLast = index === fileAnalysisWorkflow.length - 1;
          setIsTyping(!isLast);
          if (isLast) setTypingAgent(null);
          setMessages(prev => [...prev, { 
            sender: 'bot', 
            agent: step.agent, 
            text: step.text
          }]);
        }, accumulatedDelay);
      });
      return;
    }

    // Text message → Specific agent responds based on context
    simulateAgentWorkflow(userMsg);
  };

  const simulateAgentWorkflow = (userMsg) => {
    let chosenAgent = 'suivi';
    const lowerMsg = userMsg.toLowerCase();
    
    if (lowerMsg.includes('plan') || lowerMsg.includes('date') || lowerMsg.includes('sprint') || lowerMsg.includes('temps')) {
        chosenAgent = 'plan';
    } else if (lowerMsg.includes('risque') || lowerMsg.includes('alerte') || lowerMsg.includes('problème') || lowerMsg.includes('danger')) {
        chosenAgent = 'risk';
    } else if (lowerMsg.includes('tech') || lowerMsg.includes('archi') || lowerMsg.includes('inno') || lowerMsg.includes('idée')) {
        chosenAgent = 'innov';
    } else if (lowerMsg.includes('décis') || lowerMsg.includes('choix') || lowerMsg.includes('avis')) {
        chosenAgent = 'dec';
    } else if (lowerMsg.includes('comm') || lowerMsg.includes('notif') || lowerMsg.includes('équipe')) {
        chosenAgent = 'comm';
    }

    const responses = {
      'plan': "J'ai recalculé le chemin critique suite aux derniers développements. Nous avons une marge de 2 jours sur le sprint actuel si nous parallélisons les tests finaux.",
      'risk': "J'ai scanné les dépendances et le code. Je vois un risque modéré sur le module d'authentification. Rien d'insurmontable, j'ai déjà prévu un plan de mitigation B.",
      'innov': "D'après mon analyse, basculer sur cette nouvelle architecture réduira notre dette technique de 15%. C'est le moment idéal pour lancer ce chantier.",
      'dec': "Au vu des données compilées par mes collègues, ma recommandation ferme est de repousser la branche V2 et de sécuriser la V1 d'abord en production.",
      'suivi': "Les métriques actuelles sont nominales. L'équipe maintient un excellent rythme avec 85% de complétion sur les objectifs clés du mois.",
      'comm': "J'ai préparé un brouillon d'e-mail pour alerter les parties prenantes avec le résumé de la situation. Voulez-vous que je l'envoie ?"
    };

    setTimeout(() => {
      setTypingAgent(chosenAgent);
      setIsTyping(true);
    }, 500);

    setTimeout(() => {
      setIsTyping(false);
      setTypingAgent(null);
      setMessages(prev => [...prev, { sender: 'bot', agent: chosenAgent, text: `C'est mon domaine ! ${responses[chosenAgent] || 'Tout est sous contrôle.'}` }]);
    }, 2000);
  };


  // Modal Component for Team Member Details
  const TeamMemberModal = ({ member, onClose }) => {
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [showPmMessageInput, setShowPmMessageInput] = useState(false);
    const [pmMessageToTeam, setPmMessageToTeam] = useState('');
    if (!member) return null;
    
    const handleAssign = () => {
      if(!newTaskTitle.trim()) return;
      let newTaskId = Date.now().toString();
      let newTask = { id: newTaskId, title: newTaskTitle, state: "À faire", done: false, dayIndex: 0 };
      
      setTeamMembers(prev => prev.map(m => {
        if(m.id !== member.id) return m;
        // CREATE A DEEP CLONE OF PROJECTS TO PREVENT DOUBLE MUTATION REFERENCE BUGS!
        const newProjs = m.projects.map(p => ({ ...p, tasks: [...p.tasks] }));
        if(newProjs.length > 0) {
           newProjs[0].tasks.push(newTask);
        }
        return { ...m, projects: newProjs };
      }));
      
      const updatedMember = {...member, projects: member.projects.map((p, idx) => idx===0 ? {...p, tasks: [...p.tasks, newTask]} : p)};
      setSelectedMember(updatedMember);
      
      if (member.id === 1) { 
        setTeamNotifications(prev => [{
          id: Date.now(), text: `Nouvelle tâche assignée par le PM : ${newTaskTitle}`, time: "À l'instant", type: "comm", unread: true
        }, ...prev]);
      }
      setNewTaskTitle('');
    };

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1.5rem'}}>
            <div style={{display:'flex', gap:'1.5rem', alignItems:'center'}}>
               <div style={{width:'60px', height:'60px', borderRadius:'18px', background:'var(--primary)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', fontWeight:800}}>
                 {member.init}
               </div>
               <div>
                 <h2 style={{margin:0, fontSize:'1.6rem'}}>{member.name}</h2>
                 <p style={{margin:0, color:'var(--text-muted)', fontWeight:600}}>{member.role} • {member.grade}</p>
               </div>
            </div>
            <button className="icon-btn" onClick={onClose} style={{padding:'0.5rem'}}>✕</button>
          </div>

          <div className="panel-title">Tâches Actuelles</div>
          <div className="modal-task-list">
            {member.projects.flatMap(p => p.tasks).map((t, i) => (
              <div key={i} className="modal-task-item">
                <span style={{fontWeight:700, textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--text-muted)' : 'var(--text-main)'}}>{t.title}</span>
                <span className={`badge ${t.done ? 'badge-green' : 'badge-orange'}`}>{t.state}</span>
              </div>
            ))}
          </div>

          {member.alert && (
            <div className="team-alert-box">
              <ShieldAlert size={20} />
              <span>{member.alert}</span>
            </div>
          )}
          
          <div style={{marginTop:'2rem', display:'flex', gap:'1rem'}}>
            <input type="text" className="chat-input" placeholder="Titre de la nouvelle tâche..." value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} style={{flex: 1, padding:'0.75rem 1rem'}}/>
            <button className="btn-primary-gradient" style={{padding:'0.85rem', borderRadius:'12px', fontWeight:700}} onClick={handleAssign}>Assigner</button>
            <button className={`icon-btn ${showPmMessageInput ? 'active' : ''}`} style={{padding:'0.85rem', borderRadius:'12px', background: showPmMessageInput ? 'var(--primary-light)' : 'var(--surface-solid)'}} onClick={() => setShowPmMessageInput(!showPmMessageInput)}><MessageCircle size={20}/></button>
          </div>
          
          {showPmMessageInput && (
            <div style={{marginTop:'1rem', padding:'1rem', background:'var(--surface-solid)', borderRadius:'12px', display:'flex', gap:'1rem', border: '1px solid var(--border)'}}>
               <textarea placeholder={"Message direct pour " + member.name + "..."} className="chat-input" style={{flex:1, minHeight:'60px'}} value={pmMessageToTeam} onChange={e=>setPmMessageToTeam(e.target.value)}></textarea>
               <button className="btn-primary-gradient" style={{padding:'0 1rem', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center'}} onClick={() => {
                  if(!pmMessageToTeam.trim()) return;
                  if (member.id === 1) {
                    setTeamNotifications(prev => [{id: Date.now(), text: `Message du PM: ${pmMessageToTeam}`, time: "À l'instant", type: "comm", unread: true}, ...prev]);
                  }
                  setPmMessageToTeam('');
                  setShowPmMessageInput(false);
               }}>
                 <Send size={18} />
               </button>
            </div>
          )}
        </div>
      </div>
    );
  };


  if (!isAuthenticated) {
    return (
      <Login 
        onLogin={(email) => {
          if (email.includes('manager')) setRole('manager');
          else if (email.includes('dev')) setRole('team');
          else setRole('client');
          setIsAuthenticated(true);
        }} 
      />
    );
  }

  return (
    <div className="app-container">
      {showLogoutConfirm && (
        <div style={{position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', zIndex:10000, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(8px)', padding: '2rem'}}>
          <div style={{background:'white', width:'400px', borderRadius:'24px', padding:'2.5rem', boxShadow:'0 25px 50px -12px rgba(0,0,0,0.25)', textAlign:'center'}}>
            <div style={{width:'64px', height:'64px', background:'#FEE2E2', color:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem'}}>
              <LogOut size={32}/>
            </div>
            <h2 style={{margin:'0 0 1rem', fontSize:'1.4rem', fontWeight:800}}>Déconnexion</h2>
            <p style={{color:'var(--text-muted)', fontSize:'0.95rem', marginBottom:'2rem'}}>Voulez-vous vraiment vous déconnecter de votre espace SMA ?</p>
            <div style={{display:'flex', gap:'1rem'}}>
              <button style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:600, border:'1px solid var(--border)', background:'white', cursor:'pointer'}} onClick={() => setShowLogoutConfirm(false)}>Annuler</button>
              <button style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:700, border:'none', background:'#EF4444', color:'white', cursor:'pointer'}} onClick={() => {
                setShowLogoutConfirm(false);
                setIsAuthenticated(false);
                setRole('manager');
              }}>Se déconnecter</button>
            </div>
          </div>
        </div>
      )}

      {/* Decorative Blur Backgrounds */}
      <div className="orb-1"></div>
      <div className="orb-2"></div>

      {/* Sidebar */}
      <aside className="sidebar">

        {/* NETINFO Logo — top of sidebar */}
        <div style={{marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '0'}}>
            <span style={{fontFamily: '"Arial Black", "Arial Bold", Gadget, sans-serif', fontWeight: 900, fontSize: '1.4rem', color: '#111', letterSpacing: '0.04em', lineHeight: 1}}>
              NET
              <span style={{position: 'relative', display: 'inline-block'}}>
                I
                {/* The 2 'carrots' (squares) positioned above the 'I' */}
                <div style={{position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', width: '14px', height: '14px'}}>
                  <div style={{width: '8px', height: '8px', background: '#E63326', position: 'absolute', top: 0, left: 0, borderRadius: '1px'}}></div>
                  <div style={{width: '8px', height: '8px', background: '#00B4C8', position: 'absolute', bottom: 0, right: 0, borderRadius: '1px'}}></div>
                </div>
              </span>
              NFO
            </span>
          </div>
          <span style={{fontSize: '0.52rem', fontWeight: 800, color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase', textAlign: 'center', marginTop: '2px'}}>
            École d'Art et de Technologie
          </span>
        </div>

        <nav style={{display: 'flex', flexDirection: 'column', gap: '0.25rem'}}>
          <a className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={20} /> Dashboard
          </a>
          {role === 'manager' && (
            <>
              <a className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => setActiveTab('projects')}>
                <FolderKanban size={20} /> Gestion des Projets
              </a>
              <a className={`nav-item ${activeTab === 'team' ? 'active' : ''}`} onClick={() => setActiveTab('team')}>
                <Users size={20} /> Équipe
              </a>
              
              <div style={{height: '2rem'}}></div>
              <div style={{fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem', marginLeft: '1rem', letterSpacing: '0.1em'}}>
                Intelligence
              </div>
              
              <a className={`nav-item ${activeTab === 'ai-hub' ? 'active' : ''}`} onClick={() => setActiveTab('ai-hub')} style={{background: activeTab === 'ai-hub' ? 'linear-gradient(to right, rgba(99,102,241,0.1), transparent)' : 'transparent', color: activeTab === 'ai-hub' ? 'var(--primary)' : 'var(--text-muted)'}}>
                <Zap size={20} /> Chef d'Orchestre IA
              </a>
            </>
          )}

          <div style={{marginTop: '2rem', display: 'flex', flexDirection: 'column'}}>
            <a className="nav-item" onClick={() => setShowLogoutConfirm(true)} style={{color: '#EF4444'}}>
              <LogOut size={20} /> Se déconnecter
            </a>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div className="header-title">
            {activeTab === 'dashboard' && role === 'manager' && 'Dashboard Principal'}
            {activeTab === 'dashboard' && role === 'team' && 'Mon Espace Personnel'}
            {activeTab === 'projects' && !selectedProject && 'Gestion des Projets'}
            {activeTab === 'projects' && selectedProject && (
              <div style={{display:'flex', alignItems:'center', gap:'0.75rem'}}>
                <button
                  onClick={() => setSelectedProject(null)}
                  style={{display:'flex',alignItems:'center',gap:'6px',background:'var(--surface-solid)',border:'1px solid var(--border)',borderRadius:'10px',padding:'6px 14px',fontSize:'0.85rem',fontWeight:700,color:'var(--text-muted)',cursor:'pointer',transition:'all 0.2s'}}
                  onMouseEnter={e=>{e.currentTarget.style.color='var(--primary)';e.currentTarget.style.borderColor='var(--primary)';}}
                  onMouseLeave={e=>{e.currentTarget.style.color='var(--text-muted)';e.currentTarget.style.borderColor='var(--border)';}}>
                  ← Projets
                </button>
                <span style={{color:'var(--text-muted)',fontWeight:500}}>|</span>
                <span>{selectedProject.name}</span>
              </div>
            )}
            {activeTab === 'team' && "Vue Effectif & Surcharge"}
            {activeTab === 'ai-hub' && "Orchestrateur Multi-Agents"}
          </div>
          <div className="header-actions">
            <div style={{position: 'relative'}}>
              <button 
                className={`icon-btn ${showNotifications ? 'active' : ''}`} 
                style={{border: 'none', background: 'transparent', boxShadow: 'none', position: 'relative'}}
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={22} color={showNotifications ? "var(--primary)" : "var(--text-muted)"}/>
                {unreadCount > 0 && (
                  <div className="notification-badge">{unreadCount}</div>
                )}
              </button>
              
              {showNotifications && (
                <div className="notifications-dropdown">
                  <div className="notifications-header">
                    <h4>Notifications</h4>
                    <span className="mark-read" onClick={markAllAsRead}>Tout marquer comme lu</span>
                  </div>
                  <div className="notifications-list">
                    {activeNotifications.length > 0 ? (
                      activeNotifications.map(n => (
                        <div key={n.id} className={`notification-item ${n.unread ? 'unread' : ''}`}>
                          <div className={`notif-icon ${n.type}`}>
                            {n.type === 'innov' && <Lightbulb size={14}/>}
                            {n.type === 'risk' && <ShieldAlert size={14}/>}
                            {n.type === 'comm' && <MessageCircle size={14}/>}
                          </div>
                          <div className="notif-content">
                            <p>{n.text}</p>
                            <span>{n.time}</span>
                          </div>
                          {n.unread && <div className="unread-dot"></div>}
                        </div>
                      ))
                    ) : (
                      <div style={{padding: '2rem', textAlign: 'center', color: 'var(--text-muted)'}}>Aucune notification</div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div style={{position: 'relative'}}>
              <button 
                style={{width:'38px', height:'38px', borderRadius:'50%', background:'linear-gradient(135deg, #00B4C8 0%, #E63326 100%)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize: '0.8rem', fontWeight:800, boxShadow: 'var(--shadow-glow)', border:'none', cursor:'pointer'}}
                onClick={() => setShowUserDropdown(!showUserDropdown)}
              >
                {role === 'manager' ? 'PM' : 'SD'}
              </button>
              {showUserDropdown && (
                <div className="notifications-dropdown" style={{width: '200px', right: 0, padding:'0.5rem'}}>
                  <button onClick={() => {setShowUserDropdown(false);}} style={{display:'block', width:'100%', padding:'0.75rem', textAlign:'left', border:'none', background:'transparent', cursor:'pointer', fontWeight:600, color:'var(--text-main)', borderRadius:'8px'}}>👤 Mon Profil</button>
                  <button onClick={() => {setShowUserDropdown(false); setShowLogoutConfirm(true);}} style={{display:'block', width:'100%', padding:'0.75rem', textAlign:'left', border:'none', background:'transparent', cursor:'pointer', fontWeight:600, color:'#EF4444', borderRadius:'8px'}}>🔴 Se déconnecter</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="content-pad">
          
          {/* DASHBOARD VIEW: MANAGER */}
          {activeTab === 'dashboard' && role === 'manager' && (
            <div className="dashboard-grid">
              
              <div style={{display:'flex', flexDirection:'column', gap:'2rem'}}>
                <div className="glass-card">
                  <div className="card-header">
                     <h3 className="card-title">Projets en cours</h3>
                     <button className="btn-primary-gradient" style={{padding: '0.4rem 1rem', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem'}} onClick={() => setIsCreatingProject(true)}>
                       <Plus size={16} /> Nouveau Projet
                     </button>
                  </div>
                  <div className="list-group">
                    {projects.filter(p => p.status !== 'Terminé').slice(0, 4).map(p => {
                      const totalT = p.tasks?.length || 0;
                      const doneT = p.tasks?.filter(t => t.state === 'Done')?.length || 0;
                      const pct = totalT > 0 ? Math.round((doneT / totalT) * 100) : 0;
                      return (
                        <div className="list-item" key={p.id} onClick={() => { setSelectedProject(p); setActiveTab('projects'); }}>
                          <div style={{flex:1}}>
                            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.5rem'}}>
                              <span style={{fontWeight:700, fontSize:'1.05rem', color:'var(--text-main)'}}>{p.name}</span>
                              <span className={`badge ${p.status === 'En cours' ? 'badge-blue' : p.status === 'En retard' ? 'badge-red' : p.status === 'En pause' ? 'badge-orange' : 'badge-gray'}`}>{p.status}</span>
                            </div>
                            <div className="progress-bar-container">
                              <div className="progress-bar-fill" style={{width: `${pct}%`, background: p.status === 'En retard' ? '#EF4444' : p.status === 'En pause' ? '#F59E0B' : 'var(--primary)'}}></div>
                            </div>
                            <div style={{display:'flex', justifyContent:'space-between', marginTop:'0.4rem'}}>
                              <span style={{color:'var(--text-muted)', fontSize:'0.8rem', fontWeight: 600}}>{doneT}/{totalT} tâches</span>
                              <span style={{color:'var(--text-muted)', fontSize:'0.8rem', fontWeight: 700}}>{pct}%</span>
                            </div>
                            {p.deadline && (
                              <div style={{marginTop:'0.5rem', display:'flex', alignItems:'center', gap:'6px', fontSize:'0.75rem', color:'var(--text-muted)', fontWeight:600}}>
                                <Clock size={12} color="var(--primary)"/>
                                <span>Échéance projet : {p.deadline}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="glass-card">
                  <div className="card-header"><h3 className="card-title">Apprentissages IA (Conseils)</h3></div>
                  <div className="reco-card agent-1">
                    <div className="reco-title"><Lightbulb size={18}/> Agent Innovation</div>
                    <p className="reco-text">
                      L'outil "Outil de Facturation" est en pause. Une nouvelle librairie (Stripe V3) vient de sortir, ce pourrait être le bon moment pour l'Agent de Planification de réorganiser les sprints et l'inclure.
                    </p>
                  </div>
                  <div className="reco-card agent-2">
                    <div className="reco-title"><Zap size={18}/> Agent Décision</div>
                    <p className="reco-text">
                      Historiquement, l'équipe livre 20% plus vite le mercredi. Poussez les validations de pull requests critiques ce jour-là pour correspondre à cette vélocité.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{display:'flex', flexDirection:'column', gap:'2rem'}}>
                <div className="glass-card">
                  <div className="card-header">
                    <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                      <h3 className="card-title">Assignation des tâches</h3>
                      <button className="add-todo-btn" onClick={() => setIsAddingTodo(!isAddingTodo)}>
                        <Plus size={16} style={{strokeWidth: 3}}/>
                      </button>
                    </div>
                    <span style={{fontSize:'0.8rem', color:'var(--text-muted)', fontWeight:600}}>{todos.filter(t => t.done).length}/{todos.length} complétées</span>
                  </div>
                  
                  {isAddingTodo && (
                    <div className="new-todo-form" style={{background: 'rgba(99,102,241,0.05)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid rgba(99,102,241,0.2)'}}>
                      <div style={{fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Déléguer une nouvelle tâche</div>
                      <input 
                        className="todo-input-field" 
                        placeholder="Quoi faire ? (Titre de la tâche)" 
                        autoFocus
                        value={newTodoTitle}
                        onChange={e => setNewTodoTitle(e.target.value)}
                        style={{width: '100%', marginBottom: '8px', padding: '0.8rem 1rem'}}
                      />
                      <div style={{display:'flex', gap:'8px'}}>
                        <input 
                          type="date"
                          className="todo-input-field deadline" 
                          value={newTodoDeadline}
                          onChange={e => setNewTodoDeadline(e.target.value)}
                          style={{flex: 1, padding: '0.8rem 1rem'}}
                        />
                        <select 
                          className="todo-input-field" 
                          value={newTodoAssignee}
                          onChange={e => setNewTodoAssignee(e.target.value)}
                          style={{flex: 1, padding: '0.8rem 1rem'}}
                        >
                          <option value="">👤 Membre...</option>
                          {teamMembers.map(m => (
                            <option key={m.id} value={m.name}>{m.name}</option>
                          ))}
                        </select>
                      </div>
                      <div style={{display:'flex', gap:'8px', marginTop:'12px'}}>
                        <button className="btn-save-todo" onClick={addTodo} style={{flex: 1, padding: '0.75rem'}}>Assigner</button>
                        <button className="btn-cancel-todo" onClick={() => setIsAddingTodo(false)} style={{padding: '0.75rem 1rem'}}>✖</button>
                      </div>
                    </div>
                  )}

                  <div className="list-group">
                    {todos.map(item => (
                      <div 
                        className={`list-item todo-item ${item.done ? 'todo-done' : ''}`} 
                        key={item.id} 
                        style={{padding: '1rem', cursor: 'pointer'}} 
                        onClick={() => toggleTodo(item.id)}
                      >
                        <div style={{display:'flex', gap:'0.85rem', alignItems:'center', flex:1}}>
                          <div className={`todo-checkbox ${item.done ? 'checked' : ''}`}>
                            {item.done && <CheckCircle2 size={18} color="white"/>}
                          </div>
                          <div style={{display:'flex', flexDirection:'column'}}>
                            <span style={{
                              fontSize:'0.95rem', 
                              fontWeight: 700, 
                              color: item.done ? 'var(--text-muted)' : 'var(--text-main)',
                              textDecoration: 'none',
                              transition: 'all 0.3s ease'
                            }}>{item.text}</span>
                            {item.deadline && (
                              <span style={{fontSize:'0.75rem', color: item.done ? 'var(--text-muted)' : 'var(--primary)', fontWeight:600, marginTop: '4px', display:'flex', alignItems:'center', gap:'6px'}}>
                                <span style={{display:'flex', alignItems:'center', gap:'4px'}}><Clock size={12}/> Deadline: {item.deadline}</span>
                                {item.assignee && item.assignee !== 'Non assigné' && (
                                   <span style={{fontSize:'0.7rem', background:'var(--surface-solid)', border:'1px solid var(--border)', padding:'2px 6px', borderRadius:'4px', color:'var(--text-main)', display:'flex', alignItems:'center', gap:'3px'}}>
                                     <User size={10}/> {item.assignee}
                                   </span>
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                        {!item.done && (
                          <span style={{fontSize:'0.7rem', color:'var(--text-muted)', fontWeight:700, opacity:0}} className="done-label">Marquer fait</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card">
                  <div className="card-header"><h3 className="card-title">Projets terminés</h3></div>
                  <div className="list-group">
                    {projects.filter(p => p.status === 'Terminé').map(p => (
                      <div className="list-item" key={p.id} style={{padding: '0.85rem'}} onClick={() => { setSelectedProject(p); setActiveTab('projects'); }}>
                        <span style={{fontSize:'0.95rem', fontWeight: 700}}>{p.name}</span> 
                        <CheckCircle2 size={20} color="var(--secondary)"/>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* AI HUB VIEW */}
          {activeTab === 'ai-hub' && (
            <div className="chat-orchestrator-layout">
              {/* Chat View */}
              <div className="chat-container">
                <VoiceRecordingOverlay />
                <div className="chat-messages">
                  {messages.map((m, idx) => (
                    <div key={idx} className={`msg-wrapper ${m.sender}`}>
                      <div className="msg-avatar" style={{
                         background: m.sender === 'user' 
                           ? 'var(--text-main)' 
                           : (() => {
                               const agent = AGENTS.find(a => a.id === m.agent);
                               return agent 
                                 ? `linear-gradient(135deg, ${agent.color} 0%, ${agent.color}99 100%)` 
                                 : 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)';
                             })(),
                         color: 'white'
                      }}>
                        {m.sender === 'user' 
                          ? <User size={20}/> 
                          : (() => {
                              const agent = AGENTS.find(a => a.id === m.agent);
                              return agent ? agent.icon : <Bot size={20}/>;
                            })()
                        }
                      </div>
                      <div>
                        {m.sender === 'bot' && (
                          <div style={{fontSize: '0.8rem', color: AGENTS.find(a => a.id === m.agent)?.color || 'var(--text-muted)', marginBottom: '8px', marginLeft: '2px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em'}}>
                            Agent {AGENTS.find(a => a.id === m.agent)?.name || 'Orchestrateur'}
                          </div>
                        )}
                        <div className="msg-bubble">
                          {m.text}
                          
                          {/* Render Report Card if available */}
                          {m.report && (
                            <div className="report-card">
                              <div className="report-title">{m.report.title}</div>
                              <div style={{fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:'10px', fontWeight:600}}>{m.report.date}</div>
                              <p className="report-summary">{m.report.summary}</p>
                              <div className="report-stats">
                                {m.report.kpis.map((kpi, i) => (
                                  <div key={i} className="stat-item">
                                    <span className="stat-val">{kpi.value}</span>
                                    <span className="stat-lbl">{kpi.label}</span>
                                  </div>
                                ))}
                              </div>
                              <button className="download-btn" onClick={() => generatePDFReport(m.report)}>
                                <Paperclip size={18}/> Télécharger le rapport (PDF)
                              </button>
                            </div>
                          )}

                          {m.attachment && (
                            <div style={{marginTop:'12px', display:'flex', alignItems:'center', gap:'8px', fontSize:'0.9rem', fontWeight:700, color:'var(--primary)', background:'rgba(79, 70, 229, 0.05)', padding:'8px 12px', borderRadius:'8px', border:'1px solid rgba(79, 70, 229, 0.1)'}}>
                              <Paperclip size={18}/> {m.attachment}
                            </div>
                          )}

                          {m.imagePreview && (
                            <div style={{marginTop:'12px', borderRadius:'12px', overflow:'hidden', border:'1px solid var(--border)', maxWidth: '300px'}}>
                              <img src={m.imagePreview} alt="upload" style={{width:'100%', display:'block'}} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="msg-wrapper bot">
                      <div className="msg-avatar" style={{
                        background: (() => {
                          const agent = AGENTS.find(a => a.id === typingAgent);
                          return agent 
                            ? `linear-gradient(135deg, ${agent.color} 0%, ${agent.color}99 100%)` 
                            : 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)';
                        })(),
                        color: 'white'
                      }}>
                        {(() => {
                          const agent = AGENTS.find(a => a.id === typingAgent);
                          return agent ? agent.icon : <Bot size={20}/>;
                        })()}
                      </div>
                      <div>
                        <div style={{fontSize: '0.8rem', color: AGENTS.find(a => a.id === typingAgent)?.color || 'var(--text-muted)', marginBottom: '8px', marginLeft: '2px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em'}}>
                          Agent {AGENTS.find(a => a.id === typingAgent)?.name || 'Orchestrateur'}
                        </div>
                        <div className="msg-bubble typing-bubble">
                          <div className="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-area">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    style={{display:'none'}} 
                    onChange={(e) => handleFileChange(e, 'file')} 
                  />
                  <input 
                    type="file" 
                    ref={imageInputRef} 
                    accept="image/*" 
                    style={{display:'none'}} 
                    onChange={(e) => handleFileChange(e, 'image')} 
                  />

                  <button 
                    className={`icon-btn ${attachedFile ? 'active-attach' : ''}`} 
                    onClick={() => fileInputRef.current.click()}
                  >
                    <Paperclip size={22}/>
                  </button>
                  <button 
                    className={`icon-btn ${attachedImage ? 'active-attach' : ''}`} 
                    onClick={() => imageInputRef.current.click()}
                  >
                    <ImageIcon size={22}/>
                  </button>
                  
                  <div style={{flex: 1, position: 'relative', display: 'flex', alignItems:'center'}}>
                     {attachedFile && (
                       <div className="attachment-chip">
                         <Paperclip size={14}/> {attachedFile} 
                         <span className="remove-attach" onClick={() => setAttachedFile(null)}>×</span>
                       </div>
                     )}
                     {attachedImage && (
                        <div className="attachment-chip image-chip">
                          <ImageIcon size={14}/> Image sélectionnée
                          <span className="remove-attach" onClick={() => setAttachedImage(null)}>×</span>
                          <div className="image-hover-preview">
                            <img src={attachedImage} alt="preview" />
                          </div>
                        </div>
                     )}
                     
                     <input 
                       type="text" 
                       className="chat-input" 
                       placeholder="Messagez le Chef d'Orchestre..." 
                       value={inputValue}
                       onChange={e => setInputValue(e.target.value)}
                       onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                     />
                  </div>
                  
                  <button 
                    className={`icon-btn ${isRecording ? 'recording-active' : ''}`} 
                    onClick={startVoiceRecording}
                  >
                    <Mic size={22}/>
                  </button>
                  <button className="btn-primary-gradient" onClick={handleSendMessage} style={{borderRadius:'50%', width:'50px', height:'50px', display:'flex', alignItems:'center', justifyContent:'center'}}>
                    <Send size={20} style={{marginLeft: '2px'}} />
                  </button>
                </div>
              </div>

              {/* Functional Agents Status Side-Panel */}
              <div className="agents-panel">
                <div className="panel-title">Agents Disponibles</div>
                {AGENTS.map(agent => (
                  <div className="agent-status-card" key={agent.id}>
                    <div className="agent-avatar" style={{background: `linear-gradient(135deg, ${agent.color} 0%, #171717 200%)`, boxShadow: `0 4px 12px ${agent.color}40`}}>
                      {agent.icon}
                    </div>
                    <div className="agent-details">
                      <h4>{agent.name}</h4>
                      <p>{agent.role}</p>
                    </div>
                    <div className="status-dot"></div>
                  </div>
                ))}

              </div>
            </div>
          )}

          {/* PROJECTS VIEW — Grid */}
          {activeTab === 'projects' && !selectedProject && (
            <div style={{padding: '0.5rem 0'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem'}}>
                <div>
                  <h2 style={{margin:0, fontSize:'1.6rem', fontWeight:800, color:'var(--text-main)', letterSpacing:'-0.02em'}}>Tous les Projets</h2>
                  <p style={{margin:'4px 0 0', color:'var(--text-muted)', fontWeight:500, fontSize:'0.95rem'}}>{projects.length} projets au total</p>
                </div>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:'1.5rem'}}>
                {projects.map(p => {
                  const statusColor = p.status === 'Terminé' ? '#10B981' : p.status === 'En retard' ? '#EF4444' : p.status === 'En pause' ? '#F59E0B' : 'var(--primary)';
                  const statusBg = p.status === 'Terminé' ? '#DCFCE7' : p.status === 'En retard' ? '#FEE2E2' : p.status === 'En pause' ? '#FEF3C7' : '#E0FAFF';
                  const totalT = p.tasks?.length || 0;
                  const doneT = p.tasks?.filter(t => t.state === 'Done')?.length || 0;
                  const pct = totalT > 0 ? Math.round((doneT / totalT) * 100) : 0;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProject(p)}
                      style={{background:'white', borderRadius:'20px', padding:'1.75rem', boxShadow:'0 4px 20px rgba(0,0,0,0.05)', border:'1px solid rgba(0,0,0,0.04)', cursor:'pointer', transition:'all 0.25s cubic-bezier(0.4,0,0.2,1)', display:'flex', flexDirection:'column', gap:'1.25rem'}}
                      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,0.1)';}}
                      onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.05)';}}>
                      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                        <div style={{width:'44px', height:'44px', borderRadius:'14px', background:`${statusColor}18`, display:'flex', alignItems:'center', justifyContent:'center'}}>
                          <FolderKanban size={22} color={statusColor}/>
                        </div>
                        <span style={{fontSize:'0.72rem', fontWeight:800, padding:'0.3rem 0.8rem', borderRadius:'99px', background:statusBg, color:statusColor, letterSpacing:'0.03em'}}>{p.status}</span>
                      </div>
                      <div>
                        <h3 style={{margin:'0 0 4px', fontSize:'1.15rem', fontWeight:800, color:'#0F172A', lineHeight:1.3}}>{p.name}</h3>
                        <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                          <p style={{margin:0, fontSize:'0.82rem', color:'#94A3B8', fontWeight:600}}>{doneT}/{totalT} tâches complétées</p>
                          {p.deadline && (
                            <span style={{display:'flex', alignItems:'center', gap:'4px', fontSize:'0.78rem', color:'var(--primary)', fontWeight:700}}>
                              <Clock size={12}/> {p.deadline}
                            </span>
                          )}
                        </div>
                      </div>
                      <div>
                        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'6px'}}>
                          <span style={{fontSize:'0.78rem', fontWeight:700, color:'#64748B'}}>Avancement</span>
                          <span style={{fontSize:'0.78rem', fontWeight:800, color:statusColor}}>{pct}%</span>
                        </div>
                        <div style={{height:'6px', background:'#F1F5F9', borderRadius:'99px', overflow:'hidden'}}>
                          <div style={{height:'100%', width:`${pct}%`, background:statusColor, borderRadius:'99px', transition:'width 0.6s ease'}}></div>
                        </div>
                      </div>
                      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'auto'}}>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedReportProject(p); }}
                          style={{background:'none', border:'none', padding:0, fontSize:'0.82rem', fontWeight:700, color:'#F59E0B', display:'flex', alignItems:'center', gap:'6px', cursor:'pointer', transition:'all 0.2s'}}
                          onMouseEnter={e=>e.currentTarget.style.color='#D97706'}
                          onMouseLeave={e=>e.currentTarget.style.color='#F59E0B'}
                        >
                          <FileText size={16}/> Rapport du projet
                        </button>
                        <span style={{fontSize:'0.82rem', fontWeight:700, color:statusColor, display:'flex', alignItems:'center', gap:'4px'}}>
                          {p.status === 'Terminé' ? 'Voir le rapport' : 'Voir le Kanban'} →
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PROJECTS VIEW — Kanban Board */}
          {activeTab === 'projects' && selectedProject && (
            <div>
              {/* Project meta bar */}
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'2rem', padding:'1.25rem 1.75rem', background:'white', borderRadius:'16px', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', border:'1px solid rgba(0,0,0,0.04)'}}>
                <div style={{display:'flex', alignItems:'center', gap:'1.25rem'}}>
                  <div style={{display:'flex', flexDirection:'column'}}>
                    <span style={{fontSize:'0.75rem', fontWeight:700, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:'2px'}}>Projet</span>
                    <span style={{fontSize:'1.25rem', fontWeight:800, color:'#0F172A', letterSpacing:'-0.01em'}}>{selectedProject.name}</span>
                    {selectedProject.deadline && (
                      <span style={{fontSize:'0.8rem', fontWeight:700, color:'var(--primary)', display:'flex', alignItems:'center', gap:'6px', marginTop:'4px'}}>
                        <Calendar size={14}/> Échéance : {selectedProject.deadline}
                      </span>
                    )}
                  </div>
                  <span className={`badge ${
                    selectedProject.status === 'Terminé' ? 'badge-green' :
                    selectedProject.status === 'En retard' ? 'badge-red' :
                    selectedProject.status === 'En pause' ? 'badge-orange' : 'badge-blue'
                  }`}>{selectedProject.status}</span>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'2rem'}}>
                  {(() => {
                    const totalT = selectedProject.tasks?.length || 0;
                    const doneT = selectedProject.tasks?.filter(t => t.state === 'Done')?.length || 0;
                    const pct = totalT > 0 ? Math.round((doneT / totalT) * 100) : 0;
                    return (
                      <>
                        <div style={{textAlign:'center'}}>
                          <div style={{fontSize:'1.5rem', fontWeight:800, color:'#6366F1'}}>{pct}%</div>
                          <div style={{fontSize:'0.72rem', fontWeight:700, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.06em'}}>Avancement</div>
                        </div>
                        <div style={{textAlign:'center'}}>
                          <div style={{fontSize:'1.5rem', fontWeight:800, color:'#10B981'}}>{doneT}</div>
                          <div style={{fontSize:'0.72rem', fontWeight:700, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.06em'}}>Tâches terminées</div>
                        </div>
                        <div style={{textAlign:'center'}}>
                          <div style={{fontSize:'1.5rem', fontWeight:800, color:'#F59E0B'}}>{totalT}</div>
                          <div style={{fontSize:'0.72rem', fontWeight:700, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.06em'}}>Total tâches</div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Final report for finished project */}
              {selectedProject.status === 'Terminé' && selectedProject.finalReport ? (
                <div className="glass-card">
                  <div className="report-card" style={{background:'white', padding:'2rem'}}>
                    <h3 className="report-title">🎓 Rapport Final de Projet</h3>
                    <p style={{color:'var(--text-muted)', fontSize:'0.9rem', marginBottom:'1.5rem'}}>Clôturé le {selectedProject.finalReport.date}</p>
                    <div style={{background:'var(--background)', padding:'1.25rem', borderRadius:'var(--radius-md)', marginBottom:'1.5rem'}}>
                      <p style={{margin:0, fontWeight:600, fontSize:'1.1rem', color:'var(--secondary)'}}>Performance : {selectedProject.finalReport.performance}</p>
                    </div>
                    <p style={{lineHeight:1.6, marginBottom:'1.5rem'}}>{selectedProject.finalReport.summary}</p>
                    <div className="panel-title">Livrables Clés</div>
                    <ul style={{paddingLeft:'1.2rem', marginTop:'0.5rem'}}>
                      {selectedProject.finalReport.deliverables.map((d, i) => <li key={i} style={{marginBottom:'0.5rem', fontWeight:600}}>{d}</li>)}
                    </ul>
                    <button className="download-btn" style={{marginTop:'1.5rem'}} onClick={() => generatePDFReport({ title: selectedProject?.name, summary: selectedProject?.finalReport?.summary })}>
                      <CheckCircle2 size={18}/> Télécharger le Rapport Complet
                    </button>
                  </div>
                </div>
              ) : selectedProject.tasks && selectedProject.tasks.length > 0 ? (
                /* Kanban columns */
                <div style={{display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'1.25rem', alignItems:'start'}}>
                  {[
                    { id:'Backlog', label:'Backlog', dot:'#94A3B8', bg:'#F8FAFC' },
                    { id:'To Do', label:'To Do', dot:'#6366F1', bg:'#F5F3FF' },
                    { id:'In Progress', label:'In Progress', dot:'#F59E0B', bg:'#FFFBEB' },
                    { id:'Review', label:'Review', dot:'#10B981', bg:'#F0FDF4' },
                    { id:'Done', label:'Done', dot:'#059669', bg:'#ECFDF5' },
                  ].map(col => {
                    const colTasks = selectedProject.tasks.filter(t => t.state === col.id || (col.id === 'Backlog' && !t.state));
                    return (
                      <div key={col.id} style={{borderRadius:'20px', background:col.bg, border:`1px solid ${col.dot}20`, padding:'1.25rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
                        {/* Column header */}
                        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', paddingBottom:'0.75rem', borderBottom:`2px solid ${col.dot}30`}}>
                          <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                            <div style={{width:'10px', height:'10px', borderRadius:'50%', background:col.dot, boxShadow:`0 0 8px ${col.dot}80`}}></div>
                            <span style={{fontSize:'0.9rem', fontWeight:800, color:'#334155', letterSpacing:'-0.01em'}}>{col.label}</span>
                          </div>
                          <span style={{background:'white', color:'#64748B', fontWeight:800, fontSize:'0.72rem', padding:'3px 10px', borderRadius:'99px', boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>{colTasks.length}</span>
                        </div>
                        {/* Task cards */}
                        <div style={{display:'flex', flexDirection:'column', gap:'0.9rem'}}>
                          {colTasks.map(t => (
                            <div
                              key={t.id}
                              style={{background:'white', padding:'1.1rem 1.25rem', borderRadius:'14px', boxShadow:'0 2px 12px rgba(0,0,0,0.05)', border:'1px solid rgba(0,0,0,0.04)', cursor:'default', display:'flex', flexDirection:'column', gap:'0.75rem'}}>
                              {/* Priority + deadline */}
                              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                <span style={{fontSize:'0.62rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.06em', color: t.priority==='critical'?'#E63326': t.priority==='high'?'#F59E0B':'#94A3B8'}}>
                                  {t.priority==='critical'?'🔴 Critical': t.priority==='high'?'🟡 High':'• Normal'}
                                </span>
                                {t.deadline && (
                                  <span style={{fontSize:'0.68rem', fontWeight:700, color:'#94A3B8', display:'flex', alignItems:'center', gap:'3px'}}>
                                    <Clock size={10}/> {t.deadline}
                                  </span>
                                )}
                              </div>
                              {/* Title */}
                              <div style={{fontSize:'0.97rem', fontWeight:800, color:'#0F172A', lineHeight:1.4}}>{t.title}</div>
                              {/* Member + progress */}
                              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                                  <div style={{width:'28px', height:'28px', borderRadius:'50%', background: t.assigneeColor||'#8B5CF6', color:'white', fontSize:'0.68rem', fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 2px 6px ${t.assigneeColor||'#8B5CF6'}60`}}>
                                    {t.assigneeInitials||t.assignee}
                                  </div>
                                  {t.assigneeName && (
                                    <span style={{fontSize:'0.75rem', fontWeight:600, color:'#64748B'}}>{t.assigneeName}</span>
                                  )}
                                </div>
                                {t.progress !== undefined && (
                                  <div style={{display:'flex', alignItems:'center', gap:'6px'}}>
                                    <div style={{width:'40px', height:'4px', background:'#F1F5F9', borderRadius:'4px', overflow:'hidden'}}>
                                      <div style={{height:'100%', width:`${t.progress}%`, background:col.dot, borderRadius:'4px'}}></div>
                                    </div>
                                    <span style={{fontSize:'0.68rem', fontWeight:800, color:col.dot}}>{t.progress}%</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                          {colTasks.length === 0 && (
                            <div style={{textAlign:'center', padding:'2rem 0', color:'#CBD5E1', fontSize:'0.82rem', fontWeight:600, borderRadius:'12px', border:`1px dashed ${col.dot}40`}}>
                              Aucune tâche
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon"><FolderKanban size={48} color="var(--primary)" strokeWidth={1.5}/></div>
                  <h3 style={{margin:'1rem 0 0.5rem', fontSize:'1.3rem', color:'var(--text-main)'}}>Aucune tâche</h3>
                  <p style={{color:'var(--text-muted)', fontSize:'1rem', fontWeight:500}}>Ce projet n'a pas encore de tâches assignées.</p>
                </div>
              )}
            </div>
          )}

          {/* HR MANAGEMENT VIEW */}
          {activeTab === 'team' && (
            <div className="glass-card" style={{padding: '2rem'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem'}}>
                <h3 className="card-title" style={{fontSize: '1.5rem', margin: 0}}>Gestion de l'Équipe</h3>
                <button 
                  className="btn-primary-gradient" 
                  style={{padding: '0.6rem 1.25rem', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem'}}
                  onClick={() => { setAddDevStep(1); setShowAddDevModal(true); }}
                >
                  <Plus size={18} /> Ajouter un Développeur
                </button>
              </div>

              <table style={{width: '100%', borderCollapse: 'collapse'}}>
                <thead>
                  <tr style={{textAlign: 'left', borderBottom: '2px solid var(--border)', color: 'var(--text-muted)'}}>
                    <th style={{paddingBottom: '1rem', fontWeight: 700, fontSize:'0.9rem'}}>MEMBRE</th>
                    <th style={{paddingBottom: '1rem', fontWeight: 700, fontSize:'0.9rem'}}>RÔLE / SPÉCIALITÉ</th>
                    <th style={{paddingBottom: '1rem', fontWeight: 700, fontSize:'0.9rem'}}>COMPÉTENCES</th>
                    <th style={{paddingBottom: '1rem', fontWeight: 700, fontSize:'0.9rem'}}>STATUT</th>
                    <th style={{paddingBottom: '1rem', fontWeight: 700, fontSize:'0.9rem'}}>CHARGE</th>
                    <th style={{paddingBottom: '1rem', fontWeight: 700, fontSize:'0.9rem', textAlign: 'right'}}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map(m => {
                    const avgLoad = m.load ? m.load.reduce((a, b) => a + b, 0) / m.load.length : 1;
                    let capWord = 'Libre';
                    let capColor = '#10B981';
                    if (avgLoad > 4) { capWord = 'Surchargé'; capColor = '#EF4444'; }
                    else if (avgLoad > 2.5) { capWord = 'Élevé'; capColor = '#F59E0B'; }
                    else if (avgLoad > 1.5) { capWord = 'Modéré'; capColor = '#3B82F6'; }
                    
                    return (
                      <tr key={m.id} style={{borderBottom: '1px solid var(--border)'}}>
                        <td style={{padding: '1.25rem 0'}}>
                          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                            <div style={{width: '42px', height:'42px', borderRadius:'12px', background:'var(--surface-solid)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', fontWeight:'800', color:'var(--primary)'}}>
                              {m.init}
                            </div>
                            <span style={{fontWeight: 700, fontSize:'1rem', color: 'var(--text-main)'}}>{m.name}</span>
                          </div>
                        </td>
                        <td style={{padding: '1.25rem 0'}}>
                          <div style={{display: 'flex', flexDirection: 'column', gap: '0.2rem'}}>
                            <span style={{fontWeight: 700, fontSize: '0.9rem'}}>{m.role}</span>
                            <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{m.grade}</span>
                          </div>
                        </td>
                        <td style={{padding: '1.25rem 0', maxWidth: '250px'}}>
                          <div style={{display:'flex', flexWrap:'wrap', gap:'6px'}}>
                            {m.skills?.map(s => (
                              <span key={s} style={{background:'#F1F5F9', color:'#475569', fontSize:'0.75rem', fontWeight:600, padding:'2px 8px', borderRadius:'6px'}}>
                                {s}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td style={{padding: '1.25rem 0'}}>
                          <span style={{display: 'inline-flex', alignItems: 'center', gap: '6px', background: m.status === 'Actif' ? '#DCFCE7' : '#F1F5F9', color: m.status === 'Actif' ? '#166534' : '#64748B', fontWeight: 700, fontSize: '0.75rem', padding: '4px 10px', borderRadius: '99px'}}>
                            <div style={{width:'6px', height:'6px', borderRadius:'50%', background: m.status === 'Actif' ? '#166534' : '#64748B'}}></div>
                            {m.status}
                          </span>
                        </td>
                        <td style={{padding: '1.25rem 0'}}>
                          <div style={{display:'flex', flexDirection:'column', gap:'4px', width:'100px'}}>
                            <span style={{fontSize:'0.75rem', fontWeight:700, color:capColor}}>{capWord}</span>
                            <div style={{height:'4px', background:'#F1F5F9', borderRadius:'4px', overflow:'hidden'}}>
                               <div style={{height:'100%', width:`${Math.min(100, (avgLoad/5)*100)}%`, background:capColor, borderRadius:'4px'}}></div>
                            </div>
                          </div>
                        </td>
                        <td style={{padding: '1.25rem 0', textAlign: 'right'}}>
                          <div style={{display:'flex', gap:'8px', justifyContent:'flex-end'}}>
                            <button className="icon-btn" title="Voir CV" onClick={() => setSelectedProfile(m)}>👁</button>
                            <button className="icon-btn" title="Modifier">✏️</button>
                            <button className="icon-btn" title="Retirer" style={{color:'#EF4444', borderColor:'#FEE2E2', background:'#FEF2F2'}} onClick={() => {
                              if (window.confirm(`Êtes-vous sûr de vouloir retirer ${m.name} ?`)) {
                                setTeamMembers(prev => prev.filter(tm => tm.id !== m.id));
                              }
                            }}>🗑</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}


          {/* TEAM PERSONAL DASHBOARD - Project-Based Calendar View */}
          {activeTab === 'dashboard' && role === 'team' && (
            <div className="team-member-dashboard">
              <div className="tm-header">
                <div className="tm-greeting">
                  <h2>Mon Espace Personnel</h2>
                  <p>Bienvenue Sarah. Voici l'état de vos projets et affectations.</p>
                </div>

              </div>
              <div className="tm-grid" style={teamKanbanProject ? { gridTemplateColumns: '1fr' } : {}}>
                <div className="tm-col-left">

                  {/* Project selector or Kanban view */}
                  {!teamKanbanProject ? (
                    <div className="project-calendar-section">
                      <div className="project-cal-label"><FolderKanban size={16}/> Mes Projets</div>
                      <div className="project-card-list">
                        {projects.filter(p => p.tasks && p.tasks.some(t => t.assigneeInitials === teamMembers[0].init)).map((proj, pi) => {
                          const totalTasks = proj.tasks.length;
                          const doneTasks = proj.tasks.filter(t => t.state === 'Done').length;
                          const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
                          const colors = ['#6366F1','#10B981','#F59E0B','#EC4899'];
                          const accent = colors[pi % colors.length];
                          return (
                            <div key={proj.id}
                              onClick={() => setTeamKanbanProject(proj.id)}
                              style={{background:'white', borderRadius:'16px', padding:'1.25rem', marginBottom:'1rem', boxShadow:'0 2px 12px rgba(0,0,0,0.05)', border:'1px solid rgba(0,0,0,0.04)', cursor:'pointer', transition:'all 0.2s'}}
                              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow=`0 8px 24px ${accent}20`;}}
                              onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.05)';}}
                            >
                              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.75rem'}}>
                                <span style={{fontWeight:800, fontSize:'1rem', color:'#0F172A'}}>{proj.name}</span>
                                <span style={{fontSize:'0.78rem', fontWeight:800, color:accent}}>Voir Kanban →</span>
                              </div>
                              <div style={{fontSize:'0.8rem', color:'#94A3B8', marginBottom:'0.5rem', fontWeight:600}}>{doneTasks}/{totalTasks} tâches complétées</div>
                              <div style={{height:'5px', background:'#F1F5F9', borderRadius:'99px', overflow:'hidden'}}>
                                <div style={{height:'100%', width:`${pct}%`, background:accent, borderRadius:'99px', transition:'width 0.6s'}}></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div>
                      {/* Back button */}
                      <div style={{display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1.25rem'}}>
                        <button onClick={() => setTeamKanbanProject(null)}
                          style={{display:'flex', alignItems:'center', gap:'6px', background:'var(--surface-solid)', border:'1px solid var(--border)', borderRadius:'10px', padding:'6px 14px', fontSize:'0.85rem', fontWeight:700, color:'var(--text-muted)', cursor:'pointer'}}
                          onMouseEnter={e=>{e.currentTarget.style.color='var(--primary)';e.currentTarget.style.borderColor='var(--primary)';}}
                          onMouseLeave={e=>{e.currentTarget.style.color='var(--text-muted)';e.currentTarget.style.borderColor='var(--border)';}}
                        >← Mes projets</button>
                        <span style={{fontWeight:800, fontSize:'1rem', color:'#0F172A'}}>{projects.find(p => p.id === teamKanbanProject)?.name}</span>
                      </div>
                      {/* Kanban columns */}
                      <div style={{display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'0.9rem'}}>
                        {[
                          { id:'Backlog', label:'Backlog', dot:'#94A3B8', bg:'#F8FAFC' },
                          { id:'To Do', label:'To Do', dot:'#6366F1', bg:'#F5F3FF' },
                          { id:'In Progress', label:'In Progress', dot:'#F59E0B', bg:'#FFFBEB' },
                          { id:'Review', label:'Review', dot:'#10B981', bg:'#F0FDF4' },
                          { id:'Done', label:'Done', dot:'#059669', bg:'#ECFDF5' },
                        ].map(col => {
                          const activeProj = projects.find(p => p.id === teamKanbanProject);
                          // Filter tasks for this project that match the column state AND are assigned to Sarah (init: 'SD')
                          const colTasks = activeProj?.tasks?.filter(t =>
                           (t.state === col.id || (col.id === 'Backlog' && !t.state)) && t.assigneeInitials === teamMembers[0].init
                          ) || [];
                          const colIdx = PM_ORDER.indexOf(col.id);
                          const nextLabel = PM_ORDER[colIdx + 1];
                          return (
                            <div key={col.id} style={{borderRadius:'16px', background:col.bg, border:`1px solid ${col.dot}25`, padding:'1rem', display:'flex', flexDirection:'column', gap:'0.75rem'}}>
                              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', paddingBottom:'0.6rem', borderBottom:`2px solid ${col.dot}30`}}>
                                <div style={{display:'flex', alignItems:'center', gap:'7px'}}>
                                  <div style={{width:'9px', height:'9px', borderRadius:'50%', background:col.dot, boxShadow:`0 0 6px ${col.dot}`}}></div>
                                  <span style={{fontSize:'0.82rem', fontWeight:800, color:'#334155'}}>{col.label}</span>
                                </div>
                                <span style={{background:'white', color:'#64748B', fontWeight:800, fontSize:'0.68rem', padding:'2px 8px', borderRadius:'99px'}}>{colTasks.length}</span>
                              </div>
                              <div style={{display:'flex', flexDirection:'column', gap:'0.65rem'}}>
                                {colTasks.map(t => (
                                  <div key={t.id} style={{background:'white', borderRadius:'12px', padding:'0.85rem', boxShadow:'0 2px 8px rgba(0,0,0,0.04)', border:'1px solid rgba(0,0,0,0.04)'}}>
                                    {/* Priority + deadline */}
                                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.5rem'}}>
                                      <span style={{fontSize:'0.62rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.06em', color: t.priority==='critical'?'#E63326': t.priority==='high'?'#F59E0B':'#94A3B8'}}>
                                        {t.priority === 'critical' ? 'Critique' : t.priority === 'high' ? 'Haute' : 'Normale'}
                                      </span>
                                      {t.deadline && (
                                        <span style={{fontSize:'0.65rem', fontWeight:800, color:'#94A3B8', display:'flex', alignItems:'center', gap:'3px', background:'#F8FAFC', padding:'2px 6px', borderRadius:'4px'}}>
                                          <Clock size={10}/> {t.deadline}
                                        </span>
                                      )}
                                    </div>
                                    <div style={{fontWeight:800, fontSize:'0.85rem', color:'#0F172A', lineHeight:1.35, marginBottom:'0.8rem'}}>{t.title}</div>
                                    
                                    {/* Progress bar if applicable */}
                                    {t.progress !== undefined && (
                                      <div style={{marginBottom:'0.8rem'}}>
                                        <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.65rem', fontWeight:700, color:'#64748B', marginBottom:'4px'}}>
                                          <span>Avancement</span>
                                          <span style={{color:col.dot}}>{t.progress}%</span>
                                        </div>
                                        <div style={{height:'4px', background:'#F1F5F9', borderRadius:'99px', overflow:'hidden'}}>
                                          <div style={{height:'100%', width:`${t.progress}%`, background:col.dot, borderRadius:'99px'}}></div>
                                        </div>
                                      </div>
                                    )}

                                    {col.id !== 'Done' ? (
                                      <button
                                        onClick={() => advanceTeamTask(activeProj.id, t.id)}
                                        style={{width:'100%', padding:'0.45rem', background:`${col.dot}10`, color:col.dot, border:`1px solid ${col.dot}30`, borderRadius:'8px', fontSize:'0.75rem', fontWeight:800, cursor:'pointer', transition:'all 0.15s'}}
                                        onMouseEnter={e=>{e.currentTarget.style.background=`${col.dot}20`;}}
                                        onMouseLeave={e=>{e.currentTarget.style.background=`${col.dot}10`;}}>
                                        Avancer vers "{nextLabel}" →
                                      </button>
                                    ) : (
                                      <span style={{fontSize:'0.7rem', fontWeight:800, color:'#059669', display:'flex', alignItems:'center', justifyContent:'center', gap:'4px', padding:'0.45rem', background:'#ECFDF5', borderRadius:'8px', border:'1px solid #10B98130'}}>
                                        <CheckCircle2 size={12}/> Terminée
                                      </span>
                                    )}
                                  </div>
                                ))}
                                {colTasks.length === 0 && (
                                  <div style={{textAlign:'center', padding:'1.25rem 0', color:'#CBD5E1', fontSize:'0.78rem', fontWeight:600, border:`1px dashed ${col.dot}40`, borderRadius:'10px'}}>Aucune tâche assignée</div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                </div>

                {!teamKanbanProject && (
                  <div className="tm-col-right">
                    <div className="glass-card tm-card chat-pm-card">
                      <h3 className="card-title" style={{marginBottom:'0.5rem'}}><MessageCircle size={20}/> Contacter le Project Manager</h3>
                      <p style={{color:'var(--text-muted)', fontSize:'0.9rem', marginBottom:'1.5rem'}}>Envoyez une note de statut, un besoin d'aide ou signalez un retard directement à votre Project Manager.</p>
                      
                      <div className="pm-chat-input-wrapper">
                        <textarea 
                           placeholder="Écrire un message ou une alerte au PM..." 
                           rows="5" 
                           value={pmNote}
                           onChange={e => setPmNote(e.target.value)}
                        ></textarea>
                      </div>
                      <button className="btn-primary-gradient" style={{width:'100%', marginTop:'1rem', padding:'0.85rem', borderRadius:'var(--radius-lg)', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', cursor:'pointer'}} onClick={handleSendPmNote}>
                        <Send size={18} /> Envoyer la note
                      </button>
                      {pmNoteStatus && (
                         <div style={{marginTop:'1.5rem', padding:'1rem', background:'#DCFCE7', color:'#166534', borderRadius:'var(--radius-md)', fontSize:'0.95rem', fontWeight:600, display:'flex', alignItems:'center', gap:'8px', border:'1px solid #BBF7D0', boxShadow:'var(--shadow-sm)'}}>
                           <CheckCircle2 size={22}/> {pmNoteStatus}
                         </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Render Project Report Modal */}
      {selectedReportProject && (
        <div style={{position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', zIndex:10000, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(8px)', padding: '2rem'}} onClick={() => setSelectedReportProject(null)}>
          <div style={{background:'white', width:'900px', maxHeight:'90vh', borderRadius:'24px', overflow:'hidden', display:'flex', flexDirection:'column', boxShadow:'0 25px 50px -12px rgba(0,0,0,0.25)', border:'1px solid rgba(255,255,255,0.1)'}} onClick={e => e.stopPropagation()}>
            
            {/* Header Area with Gradient */}
            <div style={{background:'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', padding:'2.5rem', color:'white', position:'relative'}}>
               <button onClick={() => setSelectedReportProject(null)} style={{position:'absolute', top:'1.5rem', right:'1.5rem', background:'rgba(255,255,255,0.1)', border:'none', color:'white', width:'40px', height:'40px', borderRadius:'50%', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(4px)'}}>✕</button>
               <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
                 <div>
                   <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'0.75rem'}}>
                     <span style={{background:'#F59E0B', color:'#000', fontSize:'0.7rem', fontWeight:800, padding:'4px 12px', borderRadius:'99px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Rapport Stratégique</span>
                     <span style={{color:'rgba(255,255,255,0.6)', fontSize:'0.85rem', fontWeight:600}}>ID: {selectedReportProject.id}</span>
                   </div>
                   <h2 style={{margin:0, fontSize:'2.5rem', fontWeight:900, letterSpacing:'-0.02em'}}>{selectedReportProject.name}</h2>
                   <p style={{margin:'0.5rem 0 0', color:'rgba(255,255,255,0.7)', fontSize:'1.1rem', maxWidth:'600px'}}>Synthèse multidimensionnelle générée par l'Intelligence Collective du SMA.</p>
                 </div>
                 <div style={{textAlign:'right'}}>
                   <div style={{fontSize:'0.85rem', fontWeight:700, color:'rgba(255,255,255,0.5)', marginBottom:'4px'}}>ÉCHÉANCE</div>
                   <div style={{fontSize:'1.25rem', fontWeight:800, color:'#F59E0B'}}>{selectedReportProject.deadline || 'Non définie'}</div>
                 </div>
               </div>
            </div>

            {/* Content Area */}
            <div style={{flex:1, overflowY:'auto', padding:'2.5rem', background:'#f8fafc'}}>
              
              <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:'2.5rem'}}>
                
                {/* Left Column: Details & Architecture */}
                <div style={{display:'flex', flexDirection:'column', gap:'2.5rem'}}>
                  
                  <section>
                    <h3 style={{fontSize:'1.2rem', fontWeight:800, color:'#0f172a', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'10px'}}>
                      <FileText size={20} color="#6366F1"/> Description du Projet
                    </h3>
                    <div style={{background:'white', padding:'1.5rem', borderRadius:'16px', border:'1px solid #e2e8f0', lineHeight:1.6, color:'#475569', fontSize:'1rem'}}>
                      Ce projet vise à fournir une solution de haute performance pour les besoins critiques de l'organisation. L'architecture a été conçue pour garantir une scalabilité horizontale et une résilience optimale face aux pics de charge, tout en maintenant une expérience utilisateur fluide et intuitive.
                    </div>
                  </section>

                  <section>
                    <h3 style={{fontSize:'1.2rem', fontWeight:800, color:'#0f172a', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'10px'}}>
                      <BrainCircuit size={20} color="#00B4C8"/> Architecture & Stack
                    </h3>
                    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem'}}>
                      <div style={{background:'white', padding:'1.5rem', borderRadius:'16px', border:'1px solid #e2e8f0'}}>
                        <div style={{fontWeight:800, fontSize:'0.75rem', color:'#94a3b8', textTransform:'uppercase', marginBottom:'1rem'}}>Backend Infrastructure</div>
                        <ul style={{margin:0, paddingLeft:'1.2rem', color:'#475569', fontSize:'0.9rem', display:'flex', flexDirection:'column', gap:'8px'}}>
                          <li>Node.js / Express Architecture</li>
                          <li>Microservices avec Docker</li>
                          <li>PostgreSQL + Redis Cache</li>
                          <li>API Gateway & Auth JWT</li>
                        </ul>
                      </div>
                      <div style={{background:'white', padding:'1.5rem', borderRadius:'16px', border:'1px solid #e2e8f0'}}>
                        <div style={{fontWeight:800, fontSize:'0.75rem', color:'#94a3b8', textTransform:'uppercase', marginBottom:'1rem'}}>Frontend & UX</div>
                        <ul style={{margin:0, paddingLeft:'1.2rem', color:'#475569', fontSize:'0.9rem', display:'flex', flexDirection:'column', gap:'8px'}}>
                          <li>React 19 Core Framework</li>
                          <li>Vite 8.0 Build Environment</li>
                          <li>TailwindCSS / Framer Motion</li>
                          <li>State Management via Context/Zustand</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 style={{fontSize:'1.2rem', fontWeight:800, color:'#0f172a', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'10px'}}>
                      <TrendingUp size={20} color="#10B981"/> État d'Avancement (SMA Insight)
                    </h3>
                    <div style={{background:'white', padding:'2rem', borderRadius:'24px', border:'1px solid #e2e8f0', position:'relative', overflow:'hidden'}}>
                      <div style={{display:'flex', justifyContent:'space-around', alignItems:'center', position:'relative', zIndex:1}}>
                        {[
                          { label: 'Analysé', val: '100%', color: '#10B981' },
                          { label: 'Conception', val: '85%', color: '#6366F1' },
                          { label: 'Dév', val: Math.round(selectedReportProject.progress || 0) + '%', color: '#F59E0B' },
                          { label: 'Tests', val: '24%', color: '#EC4899' }
                        ].map((s, i) => (
                          <div key={i} style={{textAlign:'center'}}>
                            <div style={{width:'60px', height:'60px', borderRadius:'50%', border:`4px solid ${s.color}20`, borderTop:`4px solid ${s.color}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.9rem', fontWeight:800, color:s.color, marginBottom:'8px'}}>
                              {s.val}
                            </div>
                            <div style={{fontSize:'0.7rem', fontWeight:700, color:'#64748b', textTransform:'uppercase'}}>{s.label}</div>
                          </div>
                        ))}
                      </div>
                      {/* Connection Lines Simulation */}
                      <div style={{position:'absolute', top:'60px', left:'15%', right:'15%', height:'2px', background:'linear-gradient(to right, #10B981, #6366F1, #F59E0B, #EC4899)', opacity:0.1, zIndex:0}}></div>
                    </div>
                  </section>

                </div>

                {/* Right Column: Team & Stats */}
                <div style={{display:'flex', flexDirection:'column', gap:'2rem'}}>
                  
                  <section>
                    <h3 style={{fontSize:'1.2rem', fontWeight:800, color:'#0f172a', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'10px'}}>
                      <Users size={20} color="#3b82f6"/> L'Équipe
                    </h3>
                    <div style={{background:'white', padding:'1.25rem', borderRadius:'20px', border:'1px solid #e2e8f0', display:'flex', flexDirection:'column', gap:'1rem'}}>
                      {/* Team Leader */}
                      <div style={{display:'flex', alignItems:'center', gap:'12px', paddingBottom:'1rem', borderBottom:'1px solid #f1f5f9'}}>
                        <div style={{width:'40px', height:'40px', borderRadius:'12px', background:'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'0.85rem'}}>ML</div>
                        <div>
                          <div style={{fontSize:'0.9rem', fontWeight:800, color:'#0f172a'}}>Marc Lemaire</div>
                          <div style={{fontSize:'0.7rem', fontWeight:700, color:'#3b82f6', textTransform:'uppercase'}}>Team Leader</div>
                        </div>
                      </div>
                      {/* Members */}
                      {[
                        { name: 'Sarah Dupont', role: 'Lead Frontend', init: 'SD', col: '#8B5CF6' },
                        { name: 'Julie Blanc', role: 'UI/UX Expert', init: 'JB', col: '#E63326' },
                        { name: 'Kevin B.', role: 'Data Analyst', init: 'KB', col: '#F59E0B' }
                      ].map((m, i) => (
                        <div key={i} style={{display:'flex', alignItems:'center', gap:'12px'}}>
                          <div style={{width:'36px', height:'36px', borderRadius:'10px', background:`${m.col}15`, color:m.col, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'0.75rem', border:`1px solid ${m.col}20`}}>{m.init}</div>
                          <div>
                            <div style={{fontSize:'0.85rem', fontWeight:700, color:'#334155'}}>{m.name}</div>
                            <div style={{fontSize:'0.65rem', fontWeight:600, color:'#94a3b8'}}>{m.role}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div style={{background:'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', padding:'1.75rem', borderRadius:'24px', color:'white', textAlign:'center'}}>
                      <div style={{fontSize:'2.5rem', fontWeight:900, marginBottom:'0px'}}>A-</div>
                      <div style={{fontSize:'0.8rem', fontWeight:700, opacity:0.8, textTransform:'uppercase', letterSpacing:'0.1em'}}>Score Santé Projet</div>
                      <div style={{marginTop:'1.5rem', height:'8px', background:'rgba(255,255,255,0.2)', borderRadius:'4px', overflow:'hidden'}}>
                         <div style={{width:'88%', height:'100%', background:'white', borderRadius:'4px'}}></div>
                      </div>
                      <p style={{marginTop:'1rem', fontSize:'0.8rem', fontWeight:600, opacity:0.9}}>Performance excellente. L'Agent de Risque ne signale que des alertes mineures.</p>
                    </div>
                  </section>

                  <section>
                    <button 
                      onClick={() => generatePDFReport({ 
                        project: selectedReportProject,
                        summary: `Rapport stratégique pour ${selectedReportProject.name}. Analyse approfondie des performances, des risques et de l'architecture technique.`,
                        kpis: [
                          { label: "Avancement Global", value: selectedReportProject.progress + "%" },
                          { label: "Qualité Code", value: "A-" },
                          { label: "Budget Consommé", value: "62%" }
                        ]
                      })}
                      style={{width:'100%', padding:'1.25rem', borderRadius:'18px', background:'white', border:'2px solid #e2e8f0', color:'#0f172a', fontWeight:800, fontSize:'0.95rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', transition:'all 0.2s'}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor='#6366F1';e.currentTarget.style.color='#6366F1';}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor='#e2e8f0';e.currentTarget.style.color='#0f172a';}}
                    >
                      <Paperclip size={20}/> Générer PDF Complet
                    </button>
                  </section>

                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* Render Team Member Modal */}
      {selectedMember && <TeamMemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />}

      {/* Kanban Task Edit Modal */}
      {editingTask && (
        <div style={{position:'fixed', inset:0, background:'rgba(15,23,42,0.4)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(4px)'}} onClick={() => setEditingTask(null)}>
          <div style={{background:'white', width:'500px', borderRadius:'16px', padding:'2rem', display:'flex', flexDirection:'column', gap:'1.5rem', boxShadow:'0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)'}} onClick={e => e.stopPropagation()}>
            
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <h3 style={{margin:0, fontSize:'1.25rem', color:'#0F172A', fontWeight:800}}>Modifier la tâche</h3>
              <button onClick={() => setEditingTask(null)} style={{background:'transparent', border:'none', color:'#94A3B8', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', padding:'4px', transition:'color 0.2s'}} onMouseEnter={e=>e.currentTarget.style.color='#1E293B'} onMouseLeave={e=>e.currentTarget.style.color='#94A3B8'}><X size={20}/></button>
            </div>
            
            <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
              <div>
                <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Titre</label>
                <input type="text" value={editingTask.title} onChange={e => setEditingTask({...editingTask, title: e.target.value})} style={{width:'100%', padding:'0.85rem 1rem', borderRadius:'8px', border:'1px solid #E2E8F0', fontSize:'0.95rem', fontWeight:600, color:'#1E293B', background:'#F8FAFC', outline:'none'}} />
              </div>

              <div style={{display:'flex', gap:'1rem'}}>
                <div style={{flex:1}}>
                  <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Statut</label>
                  <select value={editingTask.state} onChange={e => setEditingTask({...editingTask, state: e.target.value})} style={{width:'100%', padding:'0.85rem 1rem', borderRadius:'8px', border:'1px solid #E2E8F0', fontSize:'0.95rem', fontWeight:600, color:'#1E293B', background:'#F8FAFC', outline:'none', cursor:'pointer'}}>
                    <option value="Backlog">Backlog</option>
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Review">Review</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
                
                <div style={{flex:1}}>
                  <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Priorité</label>
                  <select value={editingTask.priority || 'normal'} onChange={e => setEditingTask({...editingTask, priority: e.target.value})} style={{width:'100%', padding:'0.85rem 1rem', borderRadius:'8px', border:'1px solid #E2E8F0', fontSize:'0.95rem', fontWeight:600, color:'#1E293B', background:'#F8FAFC', outline:'none', cursor:'pointer'}}>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div style={{display:'flex', gap:'1rem', alignItems:'center'}}>
                <div style={{flex:1}}>
                  <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Assigné à (Initiales)</label>
                  <input type="text" value={editingTask.assigneeInitials || editingTask.assignee || ''} maxLength="2" onChange={e => setEditingTask({...editingTask, assigneeInitials: e.target.value, assignee: e.target.value})} style={{width:'100%', padding:'0.85rem 1rem', borderRadius:'8px', border:'1px solid #E2E8F0', fontSize:'0.95rem', fontWeight:600, color:'#1E293B', background:'#F8FAFC', outline:'none'}} />
                </div>
                <div style={{flex:1}}>
                  <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Couleur Assignation</label>
                  <div style={{display:'flex', gap:'8px'}}>
                    {['#8B5CF6', '#E63326', '#00B4C8', '#F59E0B', '#10B981'].map(color => (
                       <div key={color} onClick={() => setEditingTask({...editingTask, assigneeColor: color})} style={{width:'32px', height:'32px', borderRadius:'50%', background: color, cursor:'pointer', border: editingTask.assigneeColor === color ? '3px solid #1E293B' : 'none', padding: '2px', backgroundClip: 'content-box'}} />
                    ))}
                  </div>
                </div>
              </div>
              
              <div style={{display:'flex', gap:'1rem'}}>
                <div style={{flex:1}}>
                  <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Deadline</label>
                  <input type="text" value={editingTask.deadline || ''} onChange={e => setEditingTask({...editingTask, deadline: e.target.value})} style={{width:'100%', padding:'0.85rem 1rem', borderRadius:'8px', border:'1px solid #E2E8F0', fontSize:'0.95rem', fontWeight:600, color:'#1E293B', background:'#F8FAFC', outline:'none'}} />
                </div>
                <div style={{flex:1}}>
                  <label style={{display:'block', fontSize:'0.85rem', fontWeight:700, color:'#475569', marginBottom:'6px'}}>Progression (%)</label>
                  <input type="number" min="0" max="100" value={editingTask.progress || 0} onChange={e => setEditingTask({...editingTask, progress: parseInt(e.target.value) || 0})} style={{width:'100%', padding:'0.85rem 1rem', borderRadius:'8px', border:'1px solid #E2E8F0', fontSize:'0.95rem', fontWeight:600, color:'#1E293B', background:'#F8FAFC', outline:'none'}} />
                </div>
              </div>

            </div>
            
            <div style={{display:'flex', justifyContent:'flex-end', gap:'1rem', marginTop:'1rem', borderTop:'1px solid #E2E8F0', paddingTop:'1.5rem'}}>
              <button onClick={() => setEditingTask(null)} style={{background:'transparent', border:'1px solid #E2E8F0', color:'#64748B', fontWeight:700, fontSize:'0.95rem', padding:'0.75rem 1.5rem', cursor:'pointer', borderRadius:'8px'}}>Annuler</button>
              <button 
                onClick={handleSaveTaskEdit} 
                style={{background:'var(--primary)', border:'none', color:'white', fontWeight:700, fontSize:'0.95rem', padding:'0.75rem 1.5rem', cursor:'pointer', borderRadius:'8px', boxShadow:'var(--shadow-sm)'}}>
                Enregistrer
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Create Project Modal */}
      {isCreatingProject && (
        <div style={{position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', zIndex:10000, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(8px)', padding: '2rem'}}>
          <div style={{background:'white', width:'500px', borderRadius:'24px', padding:'2.5rem', boxShadow:'0 25px 50px -12px rgba(0,0,0,0.25)', position:'relative', maxHeight:'90vh', overflowY:'auto'}}>
            <button onClick={() => setIsCreatingProject(false)} style={{position:'absolute', top:'1.5rem', right:'1.5rem', background:'var(--surface-solid)', border:'1px solid var(--border)', width:'32px', height:'32px', borderRadius:'50%', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center'}}>✕</button>
            <h2 style={{margin:'0 0 0.5rem', fontSize:'1.5rem', fontWeight:800}}>Créer Nouveau Projet</h2>
            <div style={{display:'flex', gap:'8px', marginBottom:'2rem'}}>
              <div style={{flex:1, height:'4px', background: newProjectStep >= 1 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
              <div style={{flex:1, height:'4px', background: newProjectStep >= 2 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
              <div style={{flex:1, height:'4px', background: newProjectStep >= 3 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
              <div style={{flex:1, height:'4px', background: newProjectStep >= 4 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
            </div>
            
            {newProjectStep === 1 && (
              <div>
                <label style={{display:'block', marginBottom:'0.5rem', fontWeight:600, fontSize:'0.9rem', color:'#334155'}}>Nom du projet</label>
                <input type="text" value={newProjectData.name} onChange={e => setNewProjectData({...newProjectData, name: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)', marginBottom:'1rem'}} placeholder="Ex: Refonte Dashboard" />
                <label style={{display:'block', marginBottom:'0.5rem', fontWeight:600, fontSize:'0.9rem', color:'#334155'}}>Date limite</label>
                <input type="text" value={newProjectData.deadline} onChange={e => setNewProjectData({...newProjectData, deadline: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="Ex: 15 Juin 2026" />
                <button className="btn-primary-gradient" style={{width:'100%', padding:'0.85rem', borderRadius:'10px', marginTop:'2rem', fontWeight:700}} onClick={() => setNewProjectStep(2)}>Suivant</button>
              </div>
            )}
            {newProjectStep === 2 && (
              <div>
                <label style={{display:'block', marginBottom:'1rem', fontWeight:600, fontSize:'0.9rem', color:'#334155'}}>Sélection de l'équipe</label>
                <div style={{display:'flex', flexDirection:'column', gap:'0.75rem', marginBottom:'1.5rem'}}>
                  {teamMembers.map(dev => (
                    <label key={dev.id} style={{display:'flex', alignItems:'center', padding:'0.75rem', border: newProjectData.team?.includes(dev.id) ? '2px solid var(--primary)' : '1px solid var(--border)', borderRadius:'12px', cursor:'pointer', background: newProjectData.team?.includes(dev.id) ? 'var(--surface-solid)' : 'white'}}>
                      <input 
                        type="checkbox" 
                        checked={newProjectData.team?.includes(dev.id)} 
                        onChange={(e) => {
                          const current = newProjectData.team || [];
                          if (e.target.checked) setNewProjectData({...newProjectData, team: [...current, dev.id]});
                          else setNewProjectData({...newProjectData, team: current.filter(id => id !== dev.id)});
                        }}
                        style={{marginRight:'1rem'}}
                      />
                      <div style={{width:'36px', height:'36px', background:dev.color, color:'white', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.85rem', marginRight:'1rem'}}>
                        {dev.init}
                      </div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:600, fontSize:'0.9rem', color:'var(--text-main)'}}>{dev.name}</div>
                        <div style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>{dev.role}</div>
                      </div>
                    </label>
                  ))}
                </div>
                {newProjectData.team && newProjectData.team.length > 0 && (
                  <div style={{fontSize:'0.85rem', color:'var(--primary)', fontWeight:600, textAlign:'center'}}>
                    {newProjectData.team.length} {newProjectData.team.length > 1 ? 'développeurs sélectionnés' : 'développeur sélectionné'}
                  </div>
                )}
                <div style={{display:'flex', gap:'1rem', marginTop:'2rem'}}>
                  <button style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:600, border:'1px solid var(--border)', background:'white', cursor:'pointer'}} onClick={() => setNewProjectStep(1)}>Précédent</button>
                  <button className="btn-primary-gradient" style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:700}} onClick={() => setNewProjectStep(3)}>Suivant</button>
                </div>
              </div>
            )}
            {newProjectStep === 3 && (
              <div>
                <label style={{display:'block', marginBottom:'0.5rem', fontWeight:600, fontSize:'0.9rem', color:'#334155'}}>Description / Objectifs</label>
                <textarea rows={4} value={newProjectData.desc} onChange={e => setNewProjectData({...newProjectData, desc: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="Détails du projet..."></textarea>
                <div style={{display:'flex', gap:'1rem', marginTop:'2rem'}}>
                  <button style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:600, border:'1px solid var(--border)', background:'white', cursor:'pointer'}} onClick={() => setNewProjectStep(2)}>Précédent</button>
                  <button className="btn-primary-gradient" style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:700}} onClick={() => setNewProjectStep(4)}>Suivant</button>
                </div>
              </div>
            )}
            {newProjectStep === 4 && (
              <div style={{textAlign:'center'}}>
                <div style={{width:'64px', height:'64px', background:'#DCFCE7', color:'#166534', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem'}}>
                  <CheckCircle2 size={32}/>
                </div>
                <h3 style={{margin:'0 0 0.5rem'}}>Prêt à démarrer !</h3>
                <p style={{color:'var(--text-muted)', fontSize:'0.9rem', marginBottom:'2rem'}}>Le projet a été configuré et est prêt à être assigné à l'équipe.</p>
                <div style={{display:'flex', gap:'1rem'}}>
                  <button style={{flex:1, padding:'0.85rem', borderRadius:'10px', fontWeight:600, border:'1px solid var(--border)', background:'white', cursor:'pointer'}} onClick={() => setNewProjectStep(3)}>Précédent</button>
                  <button className="btn-primary-gradient" style={{flex:2, padding:'0.85rem', borderRadius:'10px', fontWeight:700}} onClick={handleCreateProject}>Terminer et Créer</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Developer Modal */}
      {showAddDevModal && (
        <div style={{position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', zIndex:10000, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(8px)', padding: '2rem'}}>
          <div style={{background:'white', width:'600px', borderRadius:'24px', padding:'2.5rem', boxShadow:'0 25px 50px -12px rgba(0,0,0,0.25)', position:'relative'}}>
            <button onClick={() => setShowAddDevModal(false)} style={{position:'absolute', top:'1.5rem', right:'1.5rem', background:'var(--surface-solid)', border:'1px solid var(--border)', width:'32px', height:'32px', borderRadius:'50%', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center'}}>✕</button>
            <h2 style={{margin:'0 0 0.5rem', fontSize:'1.5rem', fontWeight:800}}>Ajouter un Développeur</h2>
            <div style={{display:'flex', gap:'8px', marginBottom:'2rem'}}>
              <div style={{flex:1, height:'4px', background: addDevStep >= 1 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
              <div style={{flex:1, height:'4px', background: addDevStep >= 2 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
              <div style={{flex:1, height:'4px', background: addDevStep >= 3 ? 'var(--primary)' : '#E2E8F0', borderRadius:'4px'}}></div>
            </div>
            
            {addDevStep === 1 && (
              <div>
                <h3 style={{marginBottom:'1.5rem', fontSize:'1.1rem'}}>Étape 1 : Infos personnelles</h3>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Prénom</label>
                    <input type="text" value={newDevData.firstName} onChange={e => setNewDevData({...newDevData, firstName: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="Jean" />
                  </div>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Nom</label>
                    <input type="text" value={newDevData.lastName} onChange={e => setNewDevData({...newDevData, lastName: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="Dupont" />
                  </div>
                </div>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Email professionnel</label>
                    <input type="email" value={newDevData.email} onChange={e => setNewDevData({...newDevData, email: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="jean@pfe.com" />
                  </div>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Téléphone</label>
                    <input type="text" value={newDevData.phone} onChange={e => setNewDevData({...newDevData, phone: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="+33 6..." />
                  </div>
                </div>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Rôle</label>
                    <select value={newDevData.role} onChange={e => setNewDevData({...newDevData, role: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}}>
                      <option>Frontend Dev</option>
                      <option>Backend Dev</option>
                      <option>Full Stack</option>
                      <option>UI/UX Design</option>
                      <option>Data Scientist</option>
                      <option>DevOps</option>
                    </select>
                  </div>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Grade</label>
                    <select value={newDevData.grade} onChange={e => setNewDevData({...newDevData, grade: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}}>
                       <option>Junior</option>
                       <option>Mid</option>
                       <option>Senior</option>
                       <option>Lead</option>
                    </select>
                  </div>
                </div>
                <div>
                   <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Photo de profil</label>
                   <button style={{width:'100%', padding:'0.75rem', background:'#F8FAFC', color:'#64748B', border:'1px dashed #CBD5E1', borderRadius:'10px', fontWeight:600, cursor:'pointer'}}>Téléverser une image</button>
                </div>
                <button className="btn-primary-gradient" style={{width:'100%', padding:'0.85rem', borderRadius:'10px', marginTop:'2rem', fontWeight:700}} onClick={() => setAddDevStep(2)}>Suivant</button>
              </div>
            )}
            {addDevStep === 2 && (
              <div>
                <h3 style={{marginBottom:'1.5rem', fontSize:'1.1rem'}}>Étape 2 : Compétences</h3>
                <div style={{marginBottom:'1rem'}}>
                  <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Ajouter une compétence</label>
                  <input type="text" placeholder="Entrez une compétence (Ex: React)..." style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)', marginBottom:'0.5rem'}} onKeyDown={e => {
                    if(e.key==='Enter' && e.target.value.trim()){
                      setNewDevData({...newDevData, skills: [...newDevData.skills, e.target.value.trim()]});
                      e.target.value = '';
                    }
                  }}/>
                  <div style={{display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'1rem'}}>
                     {['React', 'Vue', 'Angular', 'Node.js', 'Python', 'FastAPI', 'Django', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Git', 'Figma', 'TypeScript'].map(s => (
                       <div key={s} 
                         style={{background: newDevData.skills.includes(s) ? '#0F766E' : '#F1F5F9', color: newDevData.skills.includes(s) ? 'white' : '#475569', fontSize:'0.75rem', fontWeight:600, padding:'4px 10px', borderRadius:'12px', cursor:'pointer'}}
                         onClick={() => {
                           if (newDevData.skills.includes(s)) setNewDevData({...newDevData, skills: newDevData.skills.filter(sk => sk !== s)});
                           else setNewDevData({...newDevData, skills: [...newDevData.skills, s]});
                         }}
                       >
                         {s}
                       </div>
                     ))}
                  </div>
                </div>
                <div style={{marginBottom:'1.5rem'}}>
                  <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Expérience ({newDevData.experience} ans)</label>
                  <input type="range" min="0" max="10" value={newDevData.experience} onChange={e => setNewDevData({...newDevData, experience: parseInt(e.target.value)})} style={{width:'100%'}}/>
                </div>
                <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem', background:'#F8FAFC', border:'1px solid var(--border)', borderRadius:'10px'}}>
                  <span style={{fontWeight:600, fontSize:'0.9rem'}}>Disponibilité Actuelle</span>
                  <select value={newDevData.dispo} onChange={e=>setNewDevData({...newDevData, dispo: e.target.value})} style={{padding:'0.4rem 0.8rem', borderRadius:'6px', border:'1px solid var(--border)'}}>
                     <option>Disponible</option>
                     <option>En mission</option>
                  </select>
                </div>
                
                <div style={{display:'flex', gap:'1rem', marginTop:'2rem'}}>
                  <button style={{flex:1, padding:'0.85rem', background:'#F1F5F9', color:'#475569', borderRadius:'10px', fontWeight:700, border:'none', cursor:'pointer'}} onClick={() => setAddDevStep(1)}>Retour</button>
                  <button className="btn-primary-gradient" style={{flex:2, padding:'0.85rem', borderRadius:'10px', fontWeight:700}} onClick={() => setAddDevStep(3)}>Suivant</button>
                </div>
              </div>
            )}
            {addDevStep === 3 && (
              <div>
                <h3 style={{marginBottom:'1.5rem', fontSize:'1.1rem'}}>Étape 3 : Documents & Liens</h3>
                <div style={{marginBottom:'1.5rem'}}>
                  <button style={{width:'100%', padding:'1rem', background:'#F8FAFC', color:'#64748B', border:'1px dashed #CBD5E1', borderRadius:'10px', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px'}}>
                    <FileText size={18} /> Téléverser le CV (PDF)
                  </button>
                  <div style={{marginTop:'0.5rem', fontSize:'0.8rem', color:'#10B981', display:'flex', alignItems:'center', gap:'4px', fontWeight:600}}>
                     <CheckCircle2 size={14}/> CV_Dupont_2026.pdf
                  </div>
                </div>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'}}>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>LinkedIn</label>
                    <input type="url" value={newDevData.linkedin} onChange={e => setNewDevData({...newDevData, linkedin: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="https://linkedin.com/in/..." />
                  </div>
                  <div>
                    <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>GitHub</label>
                    <input type="url" value={newDevData.github} onChange={e => setNewDevData({...newDevData, github: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="https://github.com/..." />
                  </div>
                </div>
                <div>
                  <label style={{display:'block', marginBottom:'0.3rem', fontWeight:600, fontSize:'0.85rem'}}>Notes et commentaires</label>
                  <textarea rows={3} value={newDevData.note} onChange={e => setNewDevData({...newDevData, note: e.target.value})} style={{width:'100%', padding:'0.75rem', borderRadius:'10px', border:'1px solid var(--border)'}} placeholder="Infos utiles..."></textarea>
                </div>
                
                <div style={{display:'flex', gap:'1rem', marginTop:'2rem'}}>
                  <button style={{flex:1, padding:'0.85rem', background:'#F1F5F9', color:'#475569', borderRadius:'10px', fontWeight:700, border:'none', cursor:'pointer'}} onClick={() => setAddDevStep(2)}>Retour</button>
                  <button className="btn-primary-gradient" style={{flex:2, padding:'0.85rem', borderRadius:'10px', fontWeight:700}} onClick={() => {
                    setTeamMembers([
                      { 
                        id: Date.now(), 
                        name: `${newDevData.firstName} ${newDevData.lastName}`, 
                        init: `${newDevData.firstName[0]}${newDevData.lastName[0]}`.toUpperCase(), 
                        role: newDevData.role, 
                        grade: newDevData.grade, 
                        load: [1, 1, 1, 1, 1, 1],
                        skills: newDevData.skills,
                        status: newDevData.dispo === 'Disponible' ? 'Actif' : 'En mission',
                        projects: []
                      },
                      ...teamMembers
                    ]);
                    setShowAddDevModal(false);
                  }}>✅ Ajouter au projet</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Developer Profile Side Panel */}
      {selectedProfile && (
        <>
          <div style={{position:'fixed', inset:0, background:'rgba(15,23,42,0.4)', zIndex:9999, backdropFilter:'blur(4px)'}} onClick={() => setSelectedProfile(null)}></div>
          <div style={{position:'fixed', top:0, right:0, bottom:0, width:'420px', background:'var(--surface-solid)', zIndex:10000, boxShadow:'-10px 0 40px rgba(0,0,0,0.1)', padding:'2rem', display:'flex', flexDirection:'column', overflowY:'auto', animation:'slideInRight 0.3s ease'}}>
             <button onClick={() => setSelectedProfile(null)} style={{position:'absolute', top:'1.5rem', right:'1.5rem', background:'var(--background)', border:'1px solid var(--border)', width:'32px', height:'32px', borderRadius:'50%', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center'}}>✕</button>
             
             <div style={{display:'flex', flexDirection:'column', alignItems:'center', marginTop:'1rem', marginBottom:'2rem'}}>
               <div style={{width:'90px', height:'90px', borderRadius:'24px', background:'var(--background)', border:'2px solid var(--primary)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'32px', fontWeight:900, color:'var(--primary)', marginBottom:'1rem'}}>
                 {selectedProfile.init}
               </div>
               <h2 style={{margin:'0 0 0.5rem', fontSize:'1.6rem', fontWeight:800}}>{selectedProfile.name}</h2>
               <div style={{display:'flex', gap:'8px'}}>
                 <span style={{background:'#F1F5F9', color:'#475569', fontSize:'0.8rem', fontWeight:700, padding:'4px 12px', borderRadius:'99px'}}>{selectedProfile.role}</span>
                 <span style={{background:'#DBEAFE', color:'#1E40AF', fontSize:'0.8rem', fontWeight:700, padding:'4px 12px', borderRadius:'99px'}}>{selectedProfile.grade}</span>
               </div>
             </div>

             <div style={{display:'flex', flexDirection:'column', gap:'1.5rem', flex:1}}>
               
               <div>
                  <h4 style={{margin:'0 0 0.5rem', fontSize:'0.85rem', color:'var(--text-muted)', textTransform:'uppercase'}}>Contact</h4>
                  <div style={{display:'flex', flexDirection:'column', gap:'8px', fontSize:'0.9rem', fontWeight:600}}>
                    <span style={{color:'var(--text-main)'}}>📧 {selectedProfile.init.toLowerCase()}@pfe.com</span>
                    <span style={{color:'var(--text-main)'}}>📱 +33 6 12 34 56 78</span>
                  </div>
               </div>

               <div>
                  <h4 style={{margin:'0 0 0.75rem', fontSize:'0.85rem', color:'var(--text-muted)', textTransform:'uppercase'}}>Compétences Techniques</h4>
                  <div style={{display:'flex', flexWrap:'wrap', gap:'8px'}}>
                    {selectedProfile.skills?.map(s => (
                      <span key={s} style={{background:'#F8FAFC', border:'1px solid var(--border)', color:'#334155', fontSize:'0.8rem', fontWeight:600, padding:'4px 10px', borderRadius:'8px'}}>{s}</span>
                    ))}
                  </div>
               </div>

               <div>
                  <h4 style={{margin:'0 0 0.5rem', fontSize:'0.85rem', color:'var(--text-muted)', textTransform:'uppercase'}}>Infos complémentaires</h4>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.5rem'}}>
                     <div style={{background:'#F8FAFC', padding:'1rem', borderRadius:'12px', border:'1px solid var(--border)'}}>
                       <div style={{fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:'4px'}}>Expérience</div>
                       <div style={{fontSize:'1rem', fontWeight:800}}>4+ années</div>
                     </div>
                     <div style={{background:'#F8FAFC', padding:'1rem', borderRadius:'12px', border:'1px solid var(--border)'}}>
                       <div style={{fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:'4px'}}>Projets en cours</div>
                       <div style={{fontSize:'1rem', fontWeight:800}}>{selectedProfile.projects?.length || 0}</div>
                     </div>
                  </div>
               </div>

               <div>
                  <h4 style={{margin:'0 0 0.75rem', fontSize:'0.85rem', color:'var(--text-muted)', textTransform:'uppercase'}}>Charge de travail</h4>
                  <div style={{background:'#F8FAFC', padding:'1rem', borderRadius:'12px', border:'1px solid var(--border)'}}>
                    <div style={{height:'8px', background:'#E2E8F0', borderRadius:'99px', overflow:'hidden'}}>
                       <div style={{height:'100%', width:`${Math.min(100, (selectedProfile.load?.reduce((a,b)=>a+b,0)/(selectedProfile.load?.length||1)/5)*100)}%`, background:'var(--primary)'}}></div>
                    </div>
                  </div>
               </div>

               <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem'}}>
                 <button style={{padding:'0.75rem', background:'var(--surface-solid)', border:'1px solid var(--border)', borderRadius:'10px', fontWeight:600, fontSize:'0.85rem', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', cursor:'pointer'}}><FileText size={16}/> CV_Document.pdf</button>
                 <button style={{padding:'0.75rem', background:'var(--surface-solid)', border:'1px solid var(--border)', borderRadius:'10px', fontWeight:600, fontSize:'0.85rem', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', cursor:'pointer'}}>LinkedIn ↗</button>
               </div>
             </div>

             <div style={{marginTop:'auto', paddingTop:'2rem'}}>
                <button 
                  style={{width:'100%', padding:'1rem', background:'#FEF2F2', color:'#DC2626', border:'1px solid #FCA5A5', borderRadius:'12px', fontWeight:700, fontSize:'0.9rem', cursor:'pointer'}}
                  onClick={() => {
                    if (window.confirm(`Êtes-vous sûr de vouloir retirer ${selectedProfile.name} de l'équipe ?`)) {
                      setTeamMembers(prev => prev.filter(m => m.id !== selectedProfile.id));
                      setSelectedProfile(null);
                    }
                  }}
                >
                  🗑 Retirer de l'équipe
                </button>
             </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

export default App;
