export const COMMANDS = {
  HELP: '/help',
  ABOUT: '/about',
  SKILLS: '/skills',
  RAG: '/rag',
  EXTENSION: '/extension',
  CONTACT: '/contact',
  CLEAR: '/clear'
};

const COMMAND_LIST = [
  { name: COMMANDS.HELP, desc: 'Display all available console actions.' },
  { name: COMMANDS.ABOUT, desc: 'Overview of Prashant Kumar and development philosophy.' },
  { name: COMMANDS.SKILLS, desc: 'Show core engineering capabilities and tools.' },
  { name: COMMANDS.RAG, desc: 'Technical deep-dive on the Python FastAPI RAG backend.' },
  { name: COMMANDS.EXTENSION, desc: 'Details on the Karma Yog Chrome Extension SaaS architecture.' },
  { name: COMMANDS.CONTACT, desc: 'Get channels to connect.' },
  { name: COMMANDS.CLEAR, desc: 'Clear the interactive console history.' }
];

export const processCommand = (input) => {
  const cleanInput = input.trim().toLowerCase();

  switch (cleanInput) {
    case COMMANDS.HELP:
      return [
        { text: 'SYSTEM INTERACTIVE TERMINAL - CAPABILITIES MODULE', type: 'system' },
        { text: '===========================================', type: 'system' },
        ...COMMAND_LIST.map(cmd => ({
          text: `${cmd.name.padEnd(12)} - ${cmd.desc}`,
          type: 'output'
        }))
      ];

    case COMMANDS.ABOUT:
      return [
        { text: 'EXECUTING ABOUT_MODULE...', type: 'system' },
        { text: 'Name: PK Karn (Prashant Kumar)', type: 'output' },
        { text: 'Role: Full-Stack Developer & Systems Architect', type: 'output' },
        { text: 'Experience: 5+ Years (Specializing in Distributed Systems & AI Integrations)', type: 'output' },
        { text: '-------------------------------------------', type: 'system' },
        { text: 'Core Philosophy: Framework & Language Agnostic.', type: 'highlight' },
        { text: 'Given modern AI systems, clear design principles, core fundamentals, and strong systems architecture are far more valuable than dedication to a single stack. If you understand the core mechanics (data flow, concurrency, memory, caching), you can build production-ready software in any ecosystem.', type: 'output' }
      ];

    case COMMANDS.SKILLS:
      return [
        { text: 'LOADING SKILLS_MATRIX...', type: 'system' },
        { text: '===========================================', type: 'system' },
        { text: 'LANGUAGES       :: JavaScript (ES6+), TypeScript, Node.js, Python, SQL', type: 'output' },
        { text: 'FRONTEND STACK  :: React, Vue.js, Vite, Next.js, HTML5, CSS3, SASS', type: 'output' },
        { text: 'BACKEND & AI    :: Express.js, FastAPI, WebSockets, SQS, LangChain, OpenAI API', type: 'output' },
        { text: 'DATA & STORAGE  :: PostgreSQL, MongoDB, Pinecone (Vector), Supabase, Redis', type: 'output' },
        { text: 'AI Native Tools :: Cursor, Gemini CLI, Claude, Antigravity', type: 'output' },
        { text: '-------------------------------------------', type: 'system' },
        { text: 'Pro Tip: Type "/rag" or "/extension" to see these stacks in architectural detail.', type: 'highlight' }
      ];

    case COMMANDS.RAG:
      return [
        { text: 'QUERYING: LOGCHIT_RAG_BACKEND...', type: 'system' },
        { text: 'Repository: https://github.com/pkkarn/logchit-python-rag-backend', type: 'link', url: 'https://github.com/pkkarn/logchit-python-rag-backend' },
        { text: '-------------------------------------------', type: 'system' },
        { text: 'Key Achievements:', type: 'highlight' },
        { text: '• Built a highly scalable production-ready Retrieval-Augmented Generation (RAG) backend in Python & FastAPI, leveraging deep design principles.', type: 'output' },
        { text: '• Dual-Database Bridge: Integrated Pinecone as a fast vector routing index while retaining all metadata and raw text inside PostgreSQL (Supabase), cutting vector DB storage footprint by up to 80%.', type: 'output' },
        { text: '• Event-Driven Workers: Integrated AWS SQS queues to securely handle heavy document indexing workflows off the main server thread via worker tasks.', type: 'output' },
        { text: '• Semantic Cache: Configured an Upstash Vector cache layer, yielding near-instantaneous responses (saving downstream LLM costs on recurring queries).', type: 'output' }
      ];

    case COMMANDS.EXTENSION:
      return [
        { text: 'QUERYING: KARMA_YOG_CHROME_EXTENSION...', type: 'system' },
        { text: 'Demo Video: https://www.youtube.com/watch?v=tH21ZOAsBXM', type: 'link', url: 'https://www.youtube.com/watch?v=tH21ZOAsBXM' },
        { text: '-------------------------------------------', type: 'system' },
        { text: 'Key Achievements:', type: 'highlight' },
        { text: '• Client: Production-ready browser extension built with React + Vite + Chrome Extension Manifest V3.', type: 'output' },
        { text: '• Zero-Backend SaaS: Hosted entire backend within Supabase, using Supabase Auth (JWT) and strict Row Level Security (RLS) policies.', type: 'output' },
        { text: '• Database-Level AI: Executed Edge Functions with OpenAI integrations that run prompt-evaluations straight on database trigger pipelines.', type: 'output' },
        { text: '• Monetization: Wired Stripe checkout flows for subscription status validation and billing management.', type: 'output' }
      ];

    case COMMANDS.CONTACT:
      return [
        { text: 'FETCHING CONTACT_DETAILS...', type: 'system' },
        { text: 'Email     :: pk2psp@gmail.com', type: 'link', url: 'mailto:pk2psp@gmail.com' },
        { text: 'LinkedIn  :: linkedin.com/in/pkkarn', type: 'link', url: 'https://linkedin.com/in/pkkarn' },
        { text: 'GitHub    :: github.com/pkkarn', type: 'link', url: 'https://github.com/pkkarn' }
      ];

    default:
      return [
        { text: `Error: Command "${input}" not recognized.`, type: 'error' },
        { text: 'Type "/help" for the full directory of active system modules.', type: 'system' }
      ];
  }
};
