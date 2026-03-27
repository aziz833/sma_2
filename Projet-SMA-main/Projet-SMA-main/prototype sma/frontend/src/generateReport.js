import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const PRIMARY = [0, 180, 200]; // NETINFO Cyan (#00B4C8)
const SECONDARY = [16, 185, 129];
const DANGER = [230, 51, 38]; // NETINFO Red (#E63326)
const WARNING = [245, 158, 11];
const DARK = [15, 23, 42];
const GRAY = [100, 116, 139];
const LIGHT_GRAY = [241, 245, 249];
const WHITE = [255, 255, 255];
const ACCENT_RED = [230, 51, 38];
const ACCENT_CYAN = [0, 180, 200];

const PROJECTS = [
  { name: 'Refonte E-commerce', status: 'En cours', progress: 67, totalTasks: 12, completedTasks: 8, budget: '78%', start: '01 Fév 2026', end: '30 Avr 2026', owner: 'Sarah Dupont',
    tasks: [
      { title: 'Maquette accueil', state: 'Complété', assignee: 'Julie Blanc', deadline: '20 Mars 2026', priority: 'Haute' },
      { title: 'API Panier V2', state: 'En cours', assignee: 'Marc Lemaire', deadline: '25 Mars 2026', priority: 'Haute' },
      { title: 'Intégration Stripe V3', state: 'À faire', assignee: 'Marc Lemaire', deadline: '05 Avr 2026', priority: 'Haute' },
      { title: 'Page produit responsive', state: 'Complété', assignee: 'Sarah Dupont', deadline: '15 Mars 2026', priority: 'Normale' },
      { title: 'Tests E2E checkout', state: 'En cours', assignee: 'Kevin B.', deadline: '28 Mars 2026', priority: 'Normale' },
      { title: 'Dashboard admin', state: 'À faire', assignee: 'Sarah Dupont', deadline: '10 Avr 2026', priority: 'Basse' },
    ]
  },
  { name: 'Application Mobile RH', status: 'En cours', progress: 35, totalTasks: 8, completedTasks: 3, budget: '40%', start: '15 Fév 2026', end: '15 Mai 2026', owner: 'Kevin B.',
    tasks: [
      { title: 'Onboarding Flow', state: 'En cours', assignee: 'Kevin B.', deadline: 'Demain', priority: 'Haute' },
      { title: 'Authentification SSO', state: 'Complété', assignee: 'Marc Lemaire', deadline: '10 Mars 2026', priority: 'Haute' },
      { title: 'Module congés', state: 'À faire', assignee: 'Sarah Dupont', deadline: '20 Avr 2026', priority: 'Normale' },
    ]
  },
  { name: 'Migration Cloud AWS', status: 'En retard', progress: 20, totalTasks: 15, completedTasks: 3, budget: '55%', start: '01 Jan 2026', end: '31 Mars 2026', owner: 'Marc Lemaire',
    tasks: [
      { title: 'Audit infrastructure', state: 'Complété', assignee: 'Marc Lemaire', deadline: '20 Jan 2026', priority: 'Haute' },
      { title: 'Migration base de données', state: 'En cours', assignee: 'Marc Lemaire', deadline: '25 Mars 2026', priority: 'Critique' },
      { title: 'Config VPC & sécurité', state: 'À faire', assignee: 'Kevin B.', deadline: '28 Mars 2026', priority: 'Critique' },
    ]
  },
  { name: 'CRM Interne V1', status: 'Terminé', progress: 100, totalTasks: 20, completedTasks: 20, budget: '96%', start: '01 Oct 2025', end: '15 Fév 2026', owner: 'Julie Blanc',
    tasks: [
      { title: 'Module Clients', state: 'Complété', assignee: 'Sarah Dupont', deadline: '15 Nov 2025', priority: 'Haute' },
      { title: 'API Facturation', state: 'Complété', assignee: 'Marc Lemaire', deadline: '01 Jan 2026', priority: 'Haute' },
      { title: 'Dashboard Admin', state: 'Complété', assignee: 'Julie Blanc', deadline: '15 Fév 2026', priority: 'Normale' },
    ]
  },
];

const TEAM = [
  { name: 'Sarah Dupont', role: 'Frontend Dev', grade: 'Senior', load: 92, alert: 'Surcharge détectée — sprint eCommerce', tasks: 5, completed: 3 },
  { name: 'Marc Lemaire', role: 'Backend Architect', grade: 'Lead', load: 55, alert: null, tasks: 4, completed: 2 },
  { name: 'Julie Blanc', role: 'UI/UX Designer', grade: 'Mid', load: 70, alert: null, tasks: 3, completed: 1 },
  { name: 'Kevin B.', role: 'Data Scientist', grade: 'Junior', load: 40, alert: 'Formation requise sur Python 3.12', tasks: 2, completed: 1 },
];

const RISKS = [
  { level: 'Critique', description: 'Retard migration AWS — intégration API tierce', prob: '68%', impact: 'Élevé', mitigation: 'Ajout de 2 sprints de buffer, escalade au directeur technique' },
  { level: 'Élevé', description: 'Surcharge de Sarah Dupont (92% de charge)', prob: '85%', impact: 'Moyen', mitigation: 'Redistribution des tâches vers Marc Lemaire' },
  { level: 'Moyen', description: 'Dépendance fournisseur cloud non confirmée', prob: '45%', impact: 'Moyen', mitigation: 'Contrat de SLA signé, fournisseur de secours identifié' },
  { level: 'Faible', description: 'Mise à jour sécurité mineure à planifier', prob: '20%', impact: 'Faible', mitigation: 'Planifiée au prochain sprint de maintenance' },
];

const DECISIONS = [
  { date: '23 Mars 2026', agent: 'Agent Planification', decision: 'Réorganisation du Sprint 2 : déplacement de 3 tâches non critiques au Sprint 3', impact: 'Positif' },
  { date: '22 Mars 2026', agent: 'Agent Décision', decision: 'Affectation de Kevin B. aux tests E2E du module e-commerce pour soulager Sarah', impact: 'Positif' },
  { date: '20 Mars 2026', agent: 'Agent Risques', decision: 'Escalade du risque de retard AWS au comité de pilotage', impact: 'Neutre' },
  { date: '18 Mars 2026', agent: 'Agent Innovation', decision: 'Recommandation d\'adoption de React 19 + Vite 8 pour les nouveaux projets', impact: 'Positif' },
  { date: '15 Mars 2026', agent: 'Agent Communication', decision: 'Envoi du rapport hebdomadaire aux stakeholders avec alerte surcharge', impact: 'Neutre' },
  { date: '10 Mars 2026', agent: 'Agent Suivi & KPI', decision: 'Ajustement du seuil d\'alerte budget à 80% (précédemment 85%)', impact: 'Positif' },
];

function addHeader(doc, pageNum, total) {
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, 210, 14, 'F');
  doc.setTextColor(...WHITE);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('SMA — Système Multi-Agents IA | Rapport Complet', 10, 9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Page ${pageNum} / ${total}`, 200, 9, { align: 'right' });
  doc.setTextColor(...DARK);
}

function addFooter(doc) {
  doc.setFillColor(...LIGHT_GRAY);
  doc.rect(0, 285, 210, 12, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(...GRAY);
  doc.setFont('helvetica', 'italic');
  doc.text('Généré automatiquement par le Système Multi-Agents SMA — Confidentiel', 105, 291, { align: 'center' });
  doc.text(`© ${new Date().getFullYear()} SMA Platform`, 105, 295, { align: 'center' });
}

function sectionTitle(doc, y, text) {
  doc.setFillColor(...PRIMARY);
  doc.roundedRect(10, y, 190, 9, 2, 2, 'F');
  doc.setTextColor(...WHITE);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(text, 15, y + 6.2);
  doc.setTextColor(...DARK);
  return y + 14;
}

function drawBarChart(doc, x, y, w, h, data, title) {
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...DARK);
  doc.text(title, x, y - 2);

  doc.setDrawColor(220, 220, 235);
  doc.setFillColor(...LIGHT_GRAY);
  doc.roundedRect(x, y, w, h, 2, 2, 'FD');

  const barW = (w - 20) / data.length - 4;
  const maxVal = Math.max(...data.map(d => d.value));

  data.forEach((d, i) => {
    const bx = x + 10 + i * (barW + 4);
    const barH = ((d.value / maxVal) * (h - 20));
    const by = y + h - 8 - barH;
    const color = d.value >= 80 ? DANGER : d.value >= 60 ? WARNING : SECONDARY;
    doc.setFillColor(...color);
    doc.roundedRect(bx, by, barW, barH, 1, 1, 'F');
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...WHITE);
    if (barH > 8) doc.text(`${d.value}%`, bx + barW / 2, by + barH / 2 + 2.5, { align: 'center' });
    doc.setTextColor(...GRAY);
    doc.setFont('helvetica', 'normal');
    const label = d.label.length > 8 ? d.label.slice(0, 8) + '.' : d.label;
    doc.text(label, bx + barW / 2, y + h - 2, { align: 'center' });
  });
}

function drawDonut(doc, cx, cy, r, percent, label, color) {
  const total = 360;
  const filled = (percent / 100) * total;
  doc.setDrawColor(230, 232, 245);
  doc.setLineWidth(5);
  doc.circle(cx, cy, r, 'S');
  doc.setDrawColor(...color);
  doc.setLineWidth(5);
  // Approximate arc with lines
  const steps = Math.floor(filled / 10);
  for (let i = 0; i < steps; i++) {
    const a1 = ((i * 10 - 90) * Math.PI) / 180;
    const a2 = (((i + 1) * 10 - 90) * Math.PI) / 180;
    doc.line(cx + r * Math.cos(a1), cy + r * Math.sin(a1), cx + r * Math.cos(a2), cy + r * Math.sin(a2));
  }
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...color);
  doc.text(`${percent}%`, cx, cy + 1, { align: 'center' });
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...GRAY);
  doc.text(label, cx, cy + 7, { align: 'center' });
}

function drawArchitectureDiagram(doc, x, y) {
  // Main Container
  doc.setDrawColor(...PRIMARY);
  doc.setLineWidth(0.5);
  doc.setFillColor(...LIGHT_GRAY);
  doc.roundedRect(x, y, 186, 100, 3, 3, 'FD');

  // Cloud Layer
  doc.setFillColor(...WHITE);
  doc.setDrawColor(...GRAY);
  doc.roundedRect(x + 10, y + 10, 50, 20, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(...PRIMARY);
  doc.text('CLOUD SERVICES', x + 35, y + 18, { align: 'center' });
  doc.setFontSize(6);
  doc.setTextColor(...GRAY);
  doc.text('AWS / Azure / GCP', x + 35, y + 24, { align: 'center' });

  // Agent Layer
  const agents = ['PLAN', 'KPI', 'INNO', 'RISK', 'DEC', 'COMM'];
  agents.forEach((agent, i) => {
    const ax = x + 10 + i * 29;
    const ay = y + 45;
    doc.setFillColor(...PRIMARY);
    doc.roundedRect(ax, ay, 25, 25, 2, 2, 'F');
    doc.setTextColor(...WHITE);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(agent, ax + 12.5, ay + 14, { align: 'center' });
    doc.setFontSize(5);
    doc.setFont('helvetica', 'normal');
    doc.text('AGENT IA', ax + 12.5, ay + 20, { align: 'center' });
    
    // Links to Cloud
    doc.setDrawColor(...PRIMARY);
    doc.setLineWidth(0.2);
    doc.line(ax + 12.5, ay, x + 35, y + 30);
  });

  // DB Layer
  doc.setFillColor(...DARK);
  doc.roundedRect(x + 60, y + 80, 66, 15, 2, 2, 'F');
  doc.setTextColor(...WHITE);
  doc.setFontSize(8);
  doc.text('CENTRAL KNOWLEDGE BASE (RAG)', x + 93, y + 90, { align: 'center' });

  // Links to DB
  agents.forEach((agent, i) => {
    const ax = x + 10 + i * 29;
    doc.line(ax + 12.5, y + 70, x + 93, y + 80);
  });
}

export function generatePDFReport(reportData) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const TODAY = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const TOTAL_PAGES = 7;

  // ─────────────────────────────────────────
  // PAGE 1 — COVER
  // ─────────────────────────────────────────
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, 210, 297, 'F');

  doc.setFillColor(255, 255, 255, 0.05);
  for (let i = 0; i < 5; i++) {
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.2);
    doc.circle(170, 250 - i * 25, 20 + i * 12, 'S');
  }

  doc.setTextColor(...WHITE);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('SYSTÈME MULTI-AGENTS', 105, 70, { align: 'center' });

  doc.setFontSize(32);
  doc.text('RAPPORT COMPLET', 105, 88, { align: 'center' });
  doc.setFontSize(18);
  doc.setFont('helvetica', 'normal');
  doc.text("d'Avancement Projet", 105, 100, { align: 'center' });

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.line(40, 108, 170, 108);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(`Généré le : ${TODAY}`, 105, 120, { align: 'center' });

  const metrics = [
    { label: 'Projets Actifs', value: '4' },
    { label: 'Tâches Totales', value: '55' },
    { label: 'Membres Équipe', value: '4' },
    { label: 'Agents IA', value: '6' },
  ];
  metrics.forEach((m, i) => {
    const bx = 15 + i * 46;
    doc.setFillColor(255, 255, 255, 0.15);
    doc.setDrawColor(255, 255, 255);
    doc.roundedRect(bx, 138, 40, 28, 3, 3, 'D');
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...WHITE);
    doc.text(m.value, bx + 20, 152, { align: 'center' });
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.text(m.label, bx + 20, 160, { align: 'center' });
  });

  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(200, 210, 255);
  doc.text('Confidentiel — Usage interne uniquement', 105, 278, { align: 'center' });
  doc.setFontSize(8);
  doc.text('SMA Platform © 2026', 105, 285, { align: 'center' });

  // ─────────────────────────────────────────
  // PAGE 2 — RÉSUMÉ EXÉCUTIF + KPIs
  // ─────────────────────────────────────────
  doc.addPage();
  addHeader(doc, 2, TOTAL_PAGES);

  let y = 22;
  y = sectionTitle(doc, y, '1. RÉSUMÉ EXÉCUTIF');
  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...DARK);
  const summary = reportData?.summary ||
    "Le portefeuille de projets SMA affiche une santé globale satisfaisante avec un score composite de 72/100. Trois projets sont en cours d'exécution active, un projet est en retard sur la migration Cloud AWS nécessitant une attention urgente, et un projet (CRM Interne V1) a été livré avec succès. L'équipe maintient une vélocité stable de 26 points par sprint avec une qualité de code notée A-. Les agents IA ont identifié 4 risques actifs dont 1 critique. Six décisions stratégiques ont été prises cette semaine par les agents Planification, Décision et Risques.";
  const sumLines = doc.splitTextToSize(summary, 185);
  doc.text(sumLines, 12, y);
  y += sumLines.length * 5.5 + 6;

  // KPI boxes
  const kpis = [
    { label: 'Vélocité Sprint', value: '26 pts', color: SECONDARY },
    { label: 'Qualité Code', value: 'A−', color: PRIMARY },
    { label: 'Budget Consommé', value: '62%', color: WARNING },
    { label: 'Score Santé', value: '72/100', color: SECONDARY },
    { label: 'Tâches Complétées', value: '34/55', color: PRIMARY },
    { label: 'Risques Actifs', value: '4', color: DANGER },
  ];
  kpis.forEach((k, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const kx = 10 + col * 63;
    const ky = y + row * 26;
    doc.setFillColor(...LIGHT_GRAY);
    doc.roundedRect(kx, ky, 60, 22, 2, 2, 'F');
    doc.setFillColor(...k.color);
    doc.roundedRect(kx, ky, 4, 22, 2, 2, 'F');
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...k.color);
    doc.text(k.value, kx + 35, ky + 10, { align: 'center' });
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...GRAY);
    doc.text(k.label, kx + 35, ky + 17, { align: 'center' });
  });
  y += 58;

  // Bar chart — charge équipe
  y = sectionTitle(doc, y, '2. CHARGE DE L\'ÉQUIPE (%)');
  drawBarChart(doc, 12, y, 186, 55, TEAM.map(t => ({ label: t.name.split(' ')[0], value: t.load })), '');
  y += 65;

  // Donut gauges — projets
  y = sectionTitle(doc, y, '3. AVANCEMENT PROJETS');
  const projColors = [SECONDARY, PRIMARY, DANGER, WARNING];
  PROJECTS.slice(0, 4).forEach((p, i) => {
    const cx = 25 + i * 47;
    drawDonut(doc, cx, y + 18, 12, p.progress, p.name.split(' ')[0], projColors[i]);
  });

  addFooter(doc);

  // ─────────────────────────────────────────
  // PAGE 3 — TÂCHES
  // ─────────────────────────────────────────
  doc.addPage();
  addHeader(doc, 3, TOTAL_PAGES);
  y = 22;
  y = sectionTitle(doc, y, '4. DÉTAIL DES TÂCHES PAR PROJET');

  PROJECTS.forEach((p) => {
    if (y > 245) { doc.addPage(); addHeader(doc, 3, TOTAL_PAGES); y = 22; }
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    const statusColor = p.status === 'Terminé' ? SECONDARY : p.status === 'En retard' ? DANGER : p.status === 'En pause' ? WARNING : PRIMARY;
    doc.setTextColor(...statusColor);
    doc.text(`▶  ${p.name}`, 12, y);
    doc.setTextColor(...GRAY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`Chef de projet : ${p.owner}  |  Début : ${p.start}  |  Fin prévue : ${p.end}  |  Budget : ${p.budget}  |  Avancement : ${p.progress}%`, 12, y + 5);
    y += 9;

    autoTable(doc, {
      startY: y,
      head: [['Tâche', 'Assigné à', 'Échéance', 'Priorité', 'État']],
      body: p.tasks.map(t => [t.title, t.assignee, t.deadline, t.priority, t.state]),
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2.5, textColor: DARK },
      headStyles: { fillColor: PRIMARY, textColor: WHITE, fontStyle: 'bold', fontSize: 8.5 },
      columnStyles: {
        0: { cellWidth: 65 },
        1: { cellWidth: 40 },
        2: { cellWidth: 35 },
        3: { cellWidth: 25 },
        4: { cellWidth: 25 },
      },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 4) {
          const v = data.cell.raw;
          data.cell.styles.textColor = v === 'Complété' ? SECONDARY : v === 'En cours' ? PRIMARY : GRAY;
          data.cell.styles.fontStyle = 'bold';
        }
        if (data.section === 'body' && data.column.index === 3) {
          const v = data.cell.raw;
          data.cell.styles.textColor = v === 'Critique' ? DANGER : v === 'Haute' ? WARNING : GRAY;
        }
      },
      margin: { left: 12, right: 12 },
    });
    y = doc.lastAutoTable.finalY + 8;
  });

  addFooter(doc);

  // ─────────────────────────────────────────
  // PAGE 4 — ÉQUIPE
  // ─────────────────────────────────────────
  doc.addPage();
  addHeader(doc, 4, TOTAL_PAGES);
  y = 22;
  y = sectionTitle(doc, y, '5. ANALYSE DES MEMBRES DE L\'ÉQUIPE');

  autoTable(doc, {
    startY: y,
    head: [['Membre', 'Rôle', 'Niveau', 'Charge', 'Tâches Total', 'Terminées', 'Alerte']],
    body: TEAM.map(t => [
      t.name, t.role, t.grade,
      `${t.load}%`, t.tasks, t.completed,
      t.alert || '—',
    ]),
    theme: 'striped',
    styles: { fontSize: 8.5, cellPadding: 3, textColor: DARK },
    headStyles: { fillColor: PRIMARY, textColor: WHITE, fontStyle: 'bold' },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 3) {
        const val = parseInt(data.cell.raw);
        data.cell.styles.textColor = val >= 80 ? DANGER : val >= 65 ? WARNING : SECONDARY;
        data.cell.styles.fontStyle = 'bold';
      }
      if (data.section === 'body' && data.column.index === 6 && data.cell.raw !== '—') {
        data.cell.styles.textColor = DANGER;
        data.cell.styles.fontStyle = 'bold';
      }
    },
    margin: { left: 12, right: 12 },
  });
  y = doc.lastAutoTable.finalY + 14;

  y = sectionTitle(doc, y, '6. MATRICE DE CHARGE — VISUALISATION');
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
  const loads = [
    [5, 4, 3, 5, 5],
    [2, 3, 2, 2, 1],
    [3, 3, 4, 2, 2],
    [1, 2, 1, 1, 1],
  ];
  const cellW = 22, cellH = 10;
  const tableX = 12;

  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...GRAY);
  days.forEach((d, i) => {
    doc.text(d, tableX + 38 + i * cellW, y + 5, { align: 'center' });
  });

  loads.forEach((row, ri) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...DARK);
    doc.text(TEAM[ri].name.split(' ')[0], tableX + 2, y + 14 + ri * cellH + 4);
    row.forEach((val, ci) => {
      const grad = val >= 5 ? DANGER : val >= 4 ? WARNING : val >= 3 ? PRIMARY : SECONDARY;
      doc.setFillColor(...grad);
      doc.setDrawColor(...WHITE);
      doc.roundedRect(tableX + 35 + ci * cellW, y + 12 + ri * cellH, cellW - 2, cellH - 2, 1, 1, 'FD');
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...WHITE);
      doc.text(String(val), tableX + 35 + ci * cellW + (cellW - 2) / 2, y + 12 + ri * cellH + 6, { align: 'center' });
    });
  });
  y += 14 + loads.length * cellH + 12;

  // Load legend
  [{ color: SECONDARY, label: '1-2 : Disponible' }, { color: PRIMARY, label: '3 : Normal' }, { color: WARNING, label: '4 : Chargé' }, { color: DANGER, label: '5 : Surcharge' }].forEach((l, i) => {
    doc.setFillColor(...l.color);
    doc.roundedRect(12 + i * 47, y, 6, 5, 1, 1, 'F');
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...GRAY);
    doc.text(l.label, 20 + i * 47, y + 4);
  });

  addFooter(doc);

  // ─────────────────────────────────────────
  // PAGE 5 — RISQUES + DÉCISIONS
  // ─────────────────────────────────────────
  doc.addPage();
  addHeader(doc, 5, TOTAL_PAGES);
  y = 22;
  y = sectionTitle(doc, y, '7. MATRICE DES RISQUES');

  autoTable(doc, {
    startY: y,
    head: [['Niveau', 'Description du Risque', 'Probabilité', 'Impact', 'Plan de Mitigation']],
    body: RISKS.map(r => [r.level, r.description, r.prob, r.impact, r.mitigation]),
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 3, textColor: DARK },
    headStyles: { fillColor: [239, 68, 68], textColor: WHITE, fontStyle: 'bold' },
    columnStyles: { 0: { cellWidth: 22 }, 1: { cellWidth: 55 }, 2: { cellWidth: 22 }, 3: { cellWidth: 20 }, 4: { cellWidth: 71 } },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 0) {
        const v = data.cell.raw;
        data.cell.styles.textColor = v === 'Critique' ? DANGER : v === 'Élevé' ? [220, 80, 30] : v === 'Moyen' ? WARNING : SECONDARY;
        data.cell.styles.fontStyle = 'bold';
      }
    },
    margin: { left: 12, right: 12 },
  });
  y = doc.lastAutoTable.finalY + 14;

  // Risk bubble chart (simplified)
  y = sectionTitle(doc, y, '8. CARTOGRAPHIE DES RISQUES');
  doc.setFillColor(...LIGHT_GRAY);
  doc.roundedRect(12, y, 186, 52, 3, 3, 'F');
  doc.setDrawColor(200, 210, 230);
  doc.setLineWidth(0.3);
  doc.line(12, y + 26, 198, y + 26);
  doc.line(105, y, 105, y + 52);
  doc.setFontSize(7);
  doc.setTextColor(...GRAY);
  doc.text('← Probabilité Faible | Probabilité Haute →', 105, y + 50, { align: 'center' });
  doc.text('Impact\nFaible', 14, y + 28);
  doc.text('Impact\nÉlevé', 14, y + 18);

  const bubbleData = [
    { x: 160, y: y + 12, r: 7, color: DANGER, label: 'AWS' },
    { x: 85, y: y + 10, r: 5, color: [220, 80, 30], label: 'RH' },
    { x: 130, y: y + 32, r: 4, color: WARNING, label: 'Cloud' },
    { x: 50, y: y + 38, r: 3, color: SECONDARY, label: 'Sécu' },
  ];
  bubbleData.forEach(b => {
    doc.setFillColor(...b.color);
    doc.circle(b.x, b.y, b.r, 'F');
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...WHITE);
    doc.text(b.label, b.x, b.y + 2.5, { align: 'center' });
  });
  y += 62;

  y = sectionTitle(doc, y, '9. JOURNAL DES DÉCISIONS IA');
  autoTable(doc, {
    startY: y,
    head: [['Date', 'Agent IA', 'Décision Prise', 'Impact']],
    body: DECISIONS.map(d => [d.date, d.agent, d.decision, d.impact]),
    theme: 'striped',
    styles: { fontSize: 8, cellPadding: 2.5, textColor: DARK },
    headStyles: { fillColor: [139, 92, 246], textColor: WHITE, fontStyle: 'bold' },
    columnStyles: { 0: { cellWidth: 26 }, 1: { cellWidth: 38 }, 2: { cellWidth: 105 }, 3: { cellWidth: 21 } },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 3) {
        data.cell.styles.textColor = data.cell.raw === 'Positif' ? SECONDARY : data.cell.raw === 'Négatif' ? DANGER : GRAY;
        data.cell.styles.fontStyle = 'bold';
      }
    },
    margin: { left: 12, right: 12 },
  });

  addFooter(doc);

  // ─────────────────────────────────────────
  // PAGE 6 — TIMELINE + RECOMMANDATIONS
  // ─────────────────────────────────────────
  doc.addPage();
  addHeader(doc, 6, TOTAL_PAGES);
  y = 22;
  y = sectionTitle(doc, y, '10. TIMELINE DES PROJETS');

  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'];
  const tlX = 30, tlW = 168, tlY = y;
  const colW = tlW / months.length;

  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...GRAY);
  months.forEach((m, i) => {
    doc.text(m, tlX + i * colW + colW / 2, tlY + 5, { align: 'center' });
    doc.setDrawColor(220, 220, 235);
    doc.setLineWidth(0.3);
    doc.line(tlX + i * colW, tlY + 8, tlX + i * colW, tlY + 8 + PROJECTS.length * 16 + 2);
  });

  const ganttData = [
    { name: 'Refonte E-commerce', startM: 1, endM: 4, color: PRIMARY },
    { name: 'Application Mobile RH', startM: 1.5, endM: 4.5, color: SECONDARY },
    { name: 'Migration AWS', startM: 0, endM: 3, color: DANGER },
    { name: 'CRM Interne V1', startM: 0, endM: 1.5, color: WARNING },
  ];

  ganttData.forEach((g, i) => {
    const gy = tlY + 12 + i * 16;
    const gx = tlX + g.startM * colW;
    const gw = (g.endM - g.startM) * colW;
    doc.setFillColor(...g.color);
    doc.roundedRect(gx, gy, gw, 10, 2, 2, 'F');
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...WHITE);
    doc.text(g.name, gx + gw / 2, gy + 6.5, { align: 'center', maxWidth: gw - 4 });
    doc.setTextColor(...DARK);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(PROJECTS[i].name.slice(0, 20), 10, gy + 6.5);
  });

  // Today marker
  const todayX = tlX + 2.7 * colW;
  doc.setDrawColor(...DANGER);
  doc.setLineWidth(0.8);
  doc.line(todayX, tlY + 8, todayX, tlY + 8 + PROJECTS.length * 16 + 2);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...DANGER);
  doc.text('Aujourd\'hui', todayX, tlY + 7, { align: 'center' });

  y = tlY + PROJECTS.length * 16 + 22;

  y = sectionTitle(doc, y, '11. RECOMMANDATIONS IA');
  const recs = [
    { num: '01', agent: 'Agent Planification', text: "Réorganiser le Sprint 3 pour absorber les tâches décalées de la migration AWS. Recommandation : ajouter un buffer de 5 jours et prioriser les dépendances critiques.", color: PRIMARY },
    { num: '02', agent: 'Agent Décision', text: "Affecter immédiatement 1 ressource supplémentaire à la migration AWS ou envisager un prestataire externe pour les semaines 13-14. Délai estimé sans action : +3 semaines.", color: [139, 92, 246] },
    { num: '03', agent: 'Agent Risques', text: "Réduire la charge de Sarah Dupont à max 75% en redistribuant 2 tâches au sprint suivant. Risque de burnout détecté à 92% de charge sur 3 semaines consécutives.", color: DANGER },
    { num: '04', agent: 'Agent Innovation', text: "Adopter Vite 8 + React 19 pour les nouveaux développements dès le prochain projet. Gains estimés : 30% sur les temps de build, amélioration DX significative.", color: WARNING },
  ];

  recs.forEach((r) => {
    if (y > 260) return;
    doc.setFillColor(...LIGHT_GRAY);
    doc.roundedRect(12, y, 186, 18, 2, 2, 'F');
    doc.setFillColor(...r.color);
    doc.roundedRect(12, y, 6, 18, 2, 2, 'F');
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...r.color);
    doc.text(r.num, 27, y + 12);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...DARK);
    doc.text(r.agent, 38, y + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    const lines = doc.splitTextToSize(r.text, 150);
    doc.text(lines[0], 38, y + 12);
    if (lines[1]) doc.text(lines[1], 38, y + 17);
    y += 22;
  });

  addFooter(doc);

  // ─────────────────────────────────────────
  // PAGE 7 — ARCHITECTURE & INFRASTRUCTURE
  // ─────────────────────────────────────────
  doc.addPage();
  addHeader(doc, 7, TOTAL_PAGES);
  y = 22;
  y = sectionTitle(doc, y, '12. ARCHITECTURE TECHNIQUE DU SYSTÈME');
  
  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...DARK);
  const archText = "L'infrastructure SMA repose sur une architecture multi-agents orchestrée par un moteur de décision central. Chaque agent spécialisé communique via un bus d'événements sécurisé et accède à une base de connaissances partagée (RAG - Retrieval Augmented Generation). Le système utilise React 19 pour le frontend et un backend Node.js robuste pour l'exécution des workflows IA.";
  const archLines = doc.splitTextToSize(archText, 185);
  doc.text(archLines, 12, y);
  y += archLines.length * 5.5 + 10;

  drawArchitectureDiagram(doc, 12, y);
  y += 110;

  y = sectionTitle(doc, y, '13. INFRASTRUCTURE & DÉPLOIEMENT');
  autoTable(doc, {
    startY: y,
    head: [['Composant', 'Technologie', 'Statut', 'Performance']],
    body: [
      ['Frontend Application', 'React 19 + Vite 8', 'Opérationnel', '98/100 Lighthouse'],
      ['Backend Orchestrator', 'Node.js Express', 'Opérationnel', '< 50ms latency'],
      ['IA Model Runtime', 'Gemini 1.5 Pro', 'Actif', 'High Throughput'],
      ['Knowledge Base', 'Vector DB (Pinecone)', 'Synchronisé', 'Real-time sync'],
      ['Cloud Provider', 'AWS (EKS)', 'En ligne', '99.9% Uptime'],
    ],
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 3 },
    headStyles: { fillColor: PRIMARY, textColor: WHITE },
  });

  addFooter(doc);

  // Save
  const filename = `SMA_Rapport_Complet_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename);
}
