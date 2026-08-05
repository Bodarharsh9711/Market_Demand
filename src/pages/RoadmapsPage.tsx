import React, { useState } from 'react';
import { PageRoute } from '../types';
import { ChevronRight, Map, CheckCircle2, Clock, Code2, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface RoadmapsPageProps {
  onNavigate: (route: PageRoute, roleId?: string) => void;
}

const ROADMAP_TRACKS = [
  {
    id: 'ai-track',
    title: 'AI & LLM Solutions Engineer Track',
    category: 'AI & ML',
    estimatedTime: '4 - 6 Months',
    description: 'Path from Python fundamentals to building autonomous RAG agents and deploying production AI microservices.',
    milestones: [
      {
        title: 'Phase 1: Python & Data Essentials',
        time: 'Weeks 1 - 4',
        skills: ['Python 3.12+', 'AsyncIO', 'REST APIs', 'JSON Data Wrangling'],
        project: 'Build a CLI tool that parses external APIs and outputs JSON reports.'
      },
      {
        title: 'Phase 2: LLM APIs & Prompt Engineering',
        time: 'Weeks 5 - 8',
        skills: ['Gemini API SDK', 'System Prompts', 'Structured Output Parsing', 'Token Economics'],
        project: 'Create a full-stack automated document summarizer web app.'
      },
      {
        title: 'Phase 3: RAG & Vector Databases',
        time: 'Weeks 9 - 14',
        skills: ['Embeddings', 'ChromaDB / Pinecone', 'LangChain', 'Document Chunking'],
        project: 'Develop a Chat-With-Your-PDF platform with vector retrieval.'
      },
      {
        title: 'Phase 4: Autonomous AI Agents & Production',
        time: 'Weeks 15 - 20',
        skills: ['Function Calling', 'Multi-Agent Workflows', 'FastAPI / Docker', 'Cloud Run'],
        project: 'Deploy a multi-agent market analysis bot to production cloud.'
      }
    ]
  },
  {
    id: 'cloud-track',
    title: 'Cloud Architect & DevOps Track',
    category: 'Cloud & DevOps',
    estimatedTime: '5 - 7 Months',
    description: 'Master modern infrastructure, containerization, Infrastructure as Code, and CI/CD automation.',
    milestones: [
      {
        title: 'Phase 1: Linux & Shell Automation',
        time: 'Weeks 1 - 4',
        skills: ['Linux Admin', 'Bash Scripting', 'SSH', 'Networking Protocols (HTTP, DNS)'],
        project: 'Automate system telemetry logging and alert webhooks in Bash.'
      },
      {
        title: 'Phase 2: Containerization with Docker',
        time: 'Weeks 5 - 9',
        skills: ['Dockerfile Optimization', 'Docker Compose', 'Multi-stage Builds', 'Networking'],
        project: 'Containerize a full-stack React + Node + PostgreSQL environment.'
      },
      {
        title: 'Phase 3: Infrastructure as Code (Terraform)',
        time: 'Weeks 10 - 15',
        skills: ['Terraform Modules', 'AWS / GCP Provisioning', 'State Management', 'Security IAM'],
        project: 'Provision cloud VPCs, load balancers, and database clusters via Terraform.'
      },
      {
        title: 'Phase 4: Kubernetes & CI/CD Pipelines',
        time: 'Weeks 16 - 24',
        skills: ['Kubernetes Pods & Services', 'Helm Charts', 'GitHub Actions', 'Monitoring'],
        project: 'Build an automated GitHub Action that tests and deploys K8s releases.'
      }
    ]
  },
  {
    id: 'fullstack-track',
    title: 'Full Stack TypeScript Developer Track',
    category: 'Full Stack',
    estimatedTime: '3 - 5 Months',
    description: 'End-to-end web application development with React, TypeScript, Express, and modern databases.',
    milestones: [
      {
        title: 'Phase 1: Modern TypeScript & DOM',
        time: 'Weeks 1 - 3',
        skills: ['TypeScript Generics', 'DOM Manipulation', 'ES Modules', 'Async/Await'],
        project: 'Build a typed interactive task manager application.'
      },
      {
        title: 'Phase 2: React & UI Frameworks',
        time: 'Weeks 4 - 8',
        skills: ['React Hooks', 'State Management', 'Tailwind CSS', 'Component Architecture'],
        project: 'Design a responsive data dashboard with live charts.'
      },
      {
        title: 'Phase 3: Backend APIs & Node.js',
        time: 'Weeks 9 - 13',
        skills: ['Express.js', 'REST API Architecture', 'JWT Authentication', 'Middleware'],
        project: 'Create a authenticated user profile and subscription API.'
      },
      {
        title: 'Phase 4: Persistence & Cloud Deployment',
        time: 'Weeks 14 - 18',
        skills: ['PostgreSQL / Prisma / Drizzle', 'Serverless Functions', 'Vite / Docker', 'Cloud Hosting'],
        project: 'Deploy a complete full-stack SaaS MVP to production.'
      }
    ]
  }
];

export const RoadmapsPage: React.FC<RoadmapsPageProps> = ({ onNavigate }) => {
  const [activeTrackId, setActiveTrackId] = useState<string>('ai-track');

  const currentTrack = ROADMAP_TRACKS.find(t => t.id === activeTrackId) || ROADMAP_TRACKS[0];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Page Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-indigo-600 font-medium">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold">Career Learning Roadmaps</span>
      </div>

      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold mb-2">
          <Map className="w-3.5 h-3.5 text-indigo-600" />
          <span>Step-by-Step Skill Progression</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Tech Career Learning Pathways
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Curated phase-by-phase roadmaps from foundational concepts to real-world production projects.
        </p>
      </div>

      {/* Track Selection Buttons */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
        {ROADMAP_TRACKS.map((track) => (
          <button
            key={track.id}
            onClick={() => setActiveTrackId(track.id)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTrackId === track.id
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {track.title}
          </button>
        ))}
      </div>

      {/* Active Track Overview */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <span className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-semibold">
              {currentTrack.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
              {currentTrack.title}
            </h2>
          </div>
          
          <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 rounded-xl text-xs font-bold text-slate-700 shrink-0">
            <Clock className="w-4 h-4 text-indigo-500" />
            <span>Duration: {currentTrack.estimatedTime}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {currentTrack.description}
        </p>
      </div>

      {/* Milestones List */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider text-xs">
          Milestone Progression ({currentTrack.milestones.length} Phases):
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {currentTrack.milestones.map((m, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <h4 className="text-base font-bold text-slate-900">{m.title}</h4>
                </div>
                <span className="text-xs font-semibold text-slate-400">{m.time}</span>
              </div>

              {/* Skills tags */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <Layers className="w-3 h-3 text-slate-400" />
                  <span>Target Competencies</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {m.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Benchmark */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-start space-x-2 text-xs text-slate-700">
                <Code2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Practical Milestone Project:</strong> {m.project}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Action CTA */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 text-center space-y-3">
        <h4 className="text-base font-bold text-slate-900">Want to explore all high-demand roles?</h4>
        <button
          onClick={() => onNavigate('skills')}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all inline-flex items-center space-x-2 shadow-xs"
        >
          <span>Browse Skills Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
