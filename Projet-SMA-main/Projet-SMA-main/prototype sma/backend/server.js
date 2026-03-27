import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Multi-Agent System Simulation Endpoint
app.post('/api/orchestrate', async (req, res) => {
  const { message, hasAttachment } = req.body;
  const msgLower = message?.toLowerCase() || "";
  
  console.log(`[Orchestrateur] Reçu : "${message}" (Pièce jointe: ${hasAttachment})`);
  
  // ============================================================
  // CASE 1: Document attached → ALL agents respond in sequence
  // ============================================================
  if (hasAttachment) {
    return res.json({
      success: true,
      workflow: [
        { 
          agent: 'comm', delay: 800, 
          text: "📄 Document reçu ! Je lance l'analyse complète par tous les agents. Coordination en cours..." 
        },
        { 
          agent: 'plan', delay: 2500, 
          text: "📋 Analyse du document terminée. J'ai identifié 12 tâches clés et organisé 3 sprints. Sprint 1 démarre immédiatement avec les tâches critiques : Architecture, Setup CI/CD, et Maquettes UI." 
        },
        { 
          agent: 'suivi', delay: 4000, 
          text: "📊 KPIs initiaux configurés. Vélocité cible : 28 pts/sprint. Je surveillerai les métriques de progression et déclencherai des alertes si le burn-down dévie de plus de 15%." 
        },
        { 
          agent: 'innov', delay: 5500, 
          text: "💡 Veille technologique activée. D'après le cahier des charges, je recommande l'utilisation de React 19 + Vite pour le frontend et une architecture microservices pour le backend. Cela correspond aux tendances actuelles du marché." 
        },
        { 
          agent: 'risk', delay: 7000, 
          text: "⚠️ Analyse des risques complétée. 3 risques identifiés :\n• Risque technique (Moyen) : Intégration API tierce\n• Risque planning (Élevé) : Deadline serrée sur le Sprint 2\n• Risque ressources (Faible) : Disponibilité de l'équipe backend\nPlans de mitigation en cours de rédaction." 
        },
        { 
          agent: 'dec', delay: 8500, 
          text: "⚡ Décisions prises et ressources allouées :\n• Sarah Dupont → Frontend (Sprint 1-3)\n• Marc Lemaire → Architecture Backend\n• Julie Blanc → UX/UI Design\n• Kevin B. → Data & Tests\nPriorité recommandée : commencer par le module client critique." 
        },
        { 
          agent: 'comm', delay: 10000, 
          text: "✅ Organisation du projet terminée ! Tous les agents ont contribué. Résumé :\n• 3 Sprints planifiés\n• 4 membres assignés\n• 3 risques identifiés et mitigés\n• Stack technologique validée\n\nLe projet est prêt à démarrer. Souhaitez-vous un rapport détaillé ?" 
        }
      ]
    });
  }

  // ============================================================
  // CASE 2: Text message → Route to responsible agent
  // ============================================================

  // --- Agent Planification ---
  if (msgLower.includes('sprint') || msgLower.includes('planning') || msgLower.includes('planif') || 
      msgLower.includes('tâche') || msgLower.includes('tache') || msgLower.includes('deadline') || 
      msgLower.includes('backlog') || msgLower.includes('calendrier') || msgLower.includes('organiser')) {
    return res.json({
      success: true,
      workflow: [
        { agent: 'plan', delay: 800, text: "📋 Je prends en charge votre demande de planification." },
        { agent: 'plan', delay: 2500, text: `Voici l'état actuel des sprints :\n• Sprint 1 (en cours) : 8/12 tâches complétées, vélocité 24 pts\n• Sprint 2 (à venir) : 15 tâches prévues, démarrage le 28 Mars\n• Backlog : 23 items en attente de priorisation\n\nVoulez-vous que je réorganise les priorités ou que je crée de nouvelles tâches ?` }
      ]
    });
  }

  // --- Agent Suivi & KPI ---
  if (msgLower.includes('kpi') || msgLower.includes('suivi') || msgLower.includes('performance') || 
      msgLower.includes('métrique') || msgLower.includes('progression') || msgLower.includes('avancement') ||
      msgLower.includes('statistique') || msgLower.includes('dashboard') || msgLower.includes('burn')) {
    return res.json({
      success: true,
      workflow: [
        { agent: 'suivi', delay: 800, text: "📊 Analyse des métriques en cours..." },
        { agent: 'suivi', delay: 2500, text: `Dashboard de suivi mis à jour :\n• Vélocité moyenne : 26 pts/sprint (+8% vs objectif)\n• Taux de complétion : 78%\n• Qualité du code : Score A-\n• Budget consommé : 62% (dans les limites)\n• Burn-down : Conforme au planning\n\nAucune alerte critique détectée. Prochaine revue dans 3 jours.` }
      ]
    });
  }

  // --- Agent Innovation ---
  if (msgLower.includes('innovation') || msgLower.includes('veille') || msgLower.includes('technologie') || 
      msgLower.includes('tech') || msgLower.includes('tendance') || msgLower.includes('outil') ||
      msgLower.includes('framework') || msgLower.includes('librairie') || msgLower.includes('solution')) {
    return res.json({
      success: true,
      workflow: [
        { agent: 'innov', delay: 800, text: "💡 Veille technologique activée..." },
        { agent: 'innov', delay: 2800, text: `Résultats de la veille :\n• Nouvelle version de React 19 stable — amélioration de 30% des performances\n• Vercel a lancé un nouveau SDK pour le déploiement automatisé\n• Tendance : adoption croissante de Bun comme runtime JS (+45% ce mois)\n• Recommandation : Envisager la migration vers TypeScript 5.4 pour le typage amélioré\n\nJe peux approfondir n'importe quel sujet.` }
      ]
    });
  }

  // --- Agent Risques ---
  if (msgLower.includes('risque') || msgLower.includes('problème') || msgLower.includes('probleme') || 
      msgLower.includes('alerte') || msgLower.includes('danger') || msgLower.includes('blocage') ||
      msgLower.includes('retard') || msgLower.includes('bug') || msgLower.includes('incident')) {
    return res.json({
      success: true,
      workflow: [
        { agent: 'risk', delay: 800, text: "⚠️ Scan des risques en cours..." },
        { agent: 'risk', delay: 2500, text: `Matrice des risques actualisée :\n\n🔴 Critique (1) :\n• Retard potentiel sur l'intégration API — Impact: élevé, Probabilité: 60%\n\n🟡 Modéré (2) :\n• Surcharge de Sarah Dupont sur le sprint en cours\n• Dépendance externe non confirmée (fournisseur cloud)\n\n🟢 Faible (1) :\n• Mise à jour mineure de sécurité à planifier\n\nPlans de mitigation disponibles pour chaque risque.` }
      ]
    });
  }

  // --- Agent Communication ---
  if (msgLower.includes('rapport') || msgLower.includes('synthèse') || msgLower.includes('report') || 
      msgLower.includes('résumé') || msgLower.includes('resume') || msgLower.includes('bilan') ||
      msgLower.includes('compte rendu') || msgLower.includes('email') || msgLower.includes('message')) {
    return res.json({
      success: true,
      workflow: [
        { agent: 'comm', delay: 800, text: "📝 Préparation du rapport en cours..." },
        { agent: 'suivi', delay: 2000, text: "📊 Collecte des KPI pour le rapport... Performance globale : 85%." },
        { 
          agent: 'comm', 
          delay: 3500, 
          text: "Le rapport est prêt. Voici la synthèse :",
          report: {
            title: "Rapport d'Avancement Hebdomadaire",
            date: new Date().toLocaleDateString('fr-FR'),
            summary: "Le projet progresse conformément au planning. L'Agent d'Innovation recommande une attention particulière sur la v2 de l'API. L'équipe maintient une vélocité stable.",
            kpis: [
              { label: "Vélocité", value: "24 pts/sem" },
              { label: "Qualité Code", value: "A-" },
              { label: "Budget", value: "72% utilisé" }
            ],
            downloadUrl: "/reports/rapport_genere.pdf"
          }
        }
      ]
    });
  }

  // --- Agent Décision ---
  if (msgLower.includes('décision') || msgLower.includes('decision') || msgLower.includes('recommand') || 
      msgLower.includes('priorité') || msgLower.includes('priorite') || msgLower.includes('choisir') ||
      msgLower.includes('assigner') || msgLower.includes('affecter') || msgLower.includes('ressource') ||
      msgLower.includes('équipe') || msgLower.includes('equipe') || msgLower.includes('membre')) {
    return res.json({
      success: true,
      workflow: [
        { agent: 'dec', delay: 800, text: "⚡ Analyse décisionnelle en cours..." },
        { agent: 'dec', delay: 2800, text: `Recommandations basées sur l'analyse des données :\n\n1. 🎯 Priorité immédiate : Finaliser le module d'authentification (bloquant pour 3 tâches)\n2. 👥 Réaffectation suggérée : Kevin B. est disponible, l'assigner au testing Sprint 1\n3. 📅 Optimisation : Les mercredis sont 20% plus productifs — planifier les reviews ce jour\n4. 💰 Budget : Marge disponible pour un outil de monitoring supplémentaire\n\nVoulez-vous que j'applique ces recommandations ?` }
      ]
    });
  }

  // --- Default: Agent Orchestrateur ---
  return res.json({
    success: true,
    workflow: [
      { agent: 'comm', delay: 500, text: "🤖 J'analyse votre demande et je la redirige vers l'agent approprié..." },
      { agent: 'dec', delay: 1800, text: `J'ai bien compris votre message. Voici ce que je peux faire pour vous :\n\n• 📋 Tapez "sprint" ou "planning" → Agent Planification\n• 📊 Tapez "kpi" ou "suivi" → Agent Suivi & KPI\n• 💡 Tapez "innovation" ou "tech" → Agent Innovation\n• ⚠️ Tapez "risque" ou "alerte" → Agent Risques\n• 📝 Tapez "rapport" ou "synthèse" → Agent Communication\n• ⚡ Tapez "décision" ou "priorité" → Agent Décision\n• 📎 Attachez un document → Tous les agents collaborent\n\nComment puis-je vous aider ?` }
    ]
  });
});

app.listen(port, () => {
  console.log(`Backend SMA lancé sur le port ${port}`);
});
