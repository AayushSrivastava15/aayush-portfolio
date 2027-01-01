import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { cn } from '@/lib/utils';

interface WorkspaceTab {
  id: string;
  filename: string;
  badge: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  pipeline: string[];
  codeLines: Array<{ num: string; tokens: Array<{ text: string; tone?: 'kw' | 'str' | 'fn' | 'cm' | 'ty' }> }>;
  terminalLines: string[];
}

const WORKSPACE_TABS: WorkspaceTab[] = [
  {
    id: 'rag',
    filename: 'rag_pipeline.py',
    badge: 'FastAPI · ChromaDB · Ollama',
    subtitle: 'Hybrid BM25 + dense vector retrieval with cross-encoder reranking and SSE citations.',
    icon: Layers,
    pipeline: ['Query Rewrite', 'BM25 + Dense', 'Cross-Encoder', 'SSE Citations'],
    codeLines: [
      {
        num: '01',
        tokens: [
          { text: 'async def ', tone: 'kw' },
          { text: 'stream_answer', tone: 'fn' },
          { text: '(query: ', },
          { text: 'str', tone: 'ty' },
          { text: ', session_id: ', },
          { text: 'str', tone: 'ty' },
          { text: '):' },
        ],
      },
      {
        num: '02',
        tokens: [{ text: '    # Rewrite query using multi-turn conversation memory', tone: 'cm' }],
      },
      {
        num: '03',
        tokens: [
          { text: '    rewritten = ' },
          { text: 'await ', tone: 'kw' },
          { text: 'rewrite_with_memory', tone: 'fn' },
          { text: '(query, session_id)' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '    sparse = bm25_index.' },
          { text: 'search', tone: 'fn' },
          { text: '(rewritten, top_k=12)' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '    dense = chroma_store.' },
          { text: 'similarity_search', tone: 'fn' },
          { text: '(rewritten, k=12)' },
        ],
      },
      {
        num: '06',
        tokens: [
          { text: '    ranked = reranker.' },
          { text: 'score', tone: 'fn' },
          { text: '(rewritten, merge(sparse, dense))[:5]' },
        ],
      },
      {
        num: '07',
        tokens: [
          { text: '    async for ', tone: 'kw' },
          { text: 'token ' },
          { text: 'in ', tone: 'kw' },
          { text: 'ollama_stream', tone: 'fn' },
          { text: '(rewritten, context=ranked):' },
        ],
      },
      {
        num: '08',
        tokens: [
          { text: '        yield ', tone: 'kw' },
          { text: 'format_sse', tone: 'fn' },
          { text: '(token, citations=ranked.sources)' },
        ],
      },
    ],
    terminalLines: [
      'INFO  [ingestion] Indexed chunks -> ChromaDB + BM25 ready',
      'INFO  [rerank]    Cross-encoder refined 24 candidates -> top 5 grounded passages',
      'INFO  [stream]    SSE channel open · inline source citations attached',
    ],
  },
  {
    id: 'backend',
    filename: 'SecurityConfig.java',
    badge: 'Spring Boot · MySQL · Docker',
    subtitle: 'JWT authentication, role-based access control and Hibernate query optimization (~35% lower latency).',
    icon: Database,
    pipeline: ['JWT Filter', 'RBAC Policy', 'Indexed SQL', 'Retry / Breaker'],
    codeLines: [
      {
        num: '01',
        tokens: [
          { text: '@Bean', tone: 'ty' },
          { text: ' public SecurityFilterChain ', tone: 'kw' },
          { text: 'filterChain', tone: 'fn' },
          { text: '(HttpSecurity http) {' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: '    return ', tone: 'kw' },
          { text: 'http.csrf(AbstractHttpConfigurer::disable)' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '        .sessionManagement(s -> s.sessionCreationPolicy(' },
          { text: 'STATELESS', tone: 'ty' },
          { text: '))' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '        .authorizeHttpRequests(auth -> auth' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '            .requestMatchers(' },
          { text: '"/api/v1/admin/**"', tone: 'str' },
          { text: ').hasRole(' },
          { text: '"ADMIN"', tone: 'str' },
          { text: ')' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '            .anyRequest().authenticated())' }],
      },
      {
        num: '07',
        tokens: [
          { text: '        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)' },
        ],
      },
      {
        num: '08',
        tokens: [{ text: '        .build(); }' }],
      },
    ],
    terminalLines: [
      'INFO  [security]  Stateless JWT filter chain + RBAC policies active',
      'INFO  [hibernate] Composite index & fetch tuning reduced endpoint latency ~35%',
      'INFO  [resilience] Third-party HTTP client wrapped in retry + circuit breaker',
    ],
  },
  {
    id: 'licensing',
    filename: 'licenseGuard.ts',
    badge: 'Next.js · TypeScript · Firestore',
    subtitle: 'Multi-tenant cryptographic license validation, usage quotas and heartbeat telemetry.',
    icon: ShieldCheck,
    pipeline: ['Crypto Key', 'Tenant RBAC', 'Quota Check', 'Heartbeat'],
    codeLines: [
      {
        num: '01',
        tokens: [
          { text: 'export async function ', tone: 'kw' },
          { text: 'validateLicense', tone: 'fn' },
          { text: '(key: ', },
          { text: 'string', tone: 'ty' },
          { text: ', tenantId: ', },
          { text: 'string', tone: 'ty' },
          { text: ') {' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: '  const ', tone: 'kw' },
          { text: 'record = ' },
          { text: 'await ', tone: 'kw' },
          { text: 'getTenantLicense', tone: 'fn' },
          { text: '(tenantId, hashKey(key));' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '  if ', tone: 'kw' },
          { text: '(!record || record.status === ' },
          { text: '"suspended"', tone: 'str' },
          { text: ') ' },
          { text: 'return ', tone: 'kw' },
          { text: '{ valid: false };' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  if ', tone: 'kw' },
          { text: '(record.expiresAt < Date.now()) ' },
          { text: 'return ', tone: 'kw' },
          { text: '{ valid: false, reason: ' },
          { text: '"expired"', tone: 'str' },
          { text: ' };' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '  if ', tone: 'kw' },
          { text: '(record.usage >= record.quota) ' },
          { text: 'return ', tone: 'kw' },
          { text: '{ valid: false, reason: ' },
          { text: '"quota"', tone: 'str' },
          { text: ' };' },
        ],
      },
      {
        num: '06',
        tokens: [
          { text: '  await ', tone: 'kw' },
          { text: 'recordHeartbeat', tone: 'fn' },
          { text: '(record.id, { lastSeen: Date.now() });' },
        ],
      },
      {
        num: '07',
        tokens: [
          { text: '  return ', tone: 'kw' },
          { text: '{ valid: true, tenantId, remaining: record.quota - record.usage };' },
        ],
      },
      {
        num: '08',
        tokens: [{ text: '}' }],
      },
    ],
    terminalLines: [
      'OK    [aegisflow] Multi-tenant Firestore rules & RBAC guard verified',
      'OK    [telemetry] Heartbeat stream active · expiry & suspension enforced',
      'OK    [crypto]    Validation API verifies signed key hash per tenant',
    ],
  },
];

const toneClass: Record<string, string> = {
  kw: 'text-[#C4B5FD]',
  str: 'text-[#E9D5FF]',
  fn: 'text-[#E8EAF0]',
  cm: 'text-[#989DAE] italic',
  ty: 'text-[#DDD6FE]',
};

interface WorkspaceShowcaseProps {
  onWorkspaceInteract?: (thinking: boolean) => void;
}

export const WorkspaceShowcase: React.FC<WorkspaceShowcaseProps> = ({
  onWorkspaceInteract,
}) => {
  const [activeTabId, setActiveTabId] = useState<string>('rag');
  const activeTab = WORKSPACE_TABS.find((t) => t.id === activeTabId) ?? WORKSPACE_TABS[0];

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
    if (onWorkspaceInteract) {
      onWorkspaceInteract(true);
      window.setTimeout(() => onWorkspaceInteract(false), 1200);
    }
  };

  return (
    <section
      aria-label="Engineering workspace preview"
      className="relative bg-[#09090D] border-t border-white/[0.12]"
    >
      <ContainerScroll
        titleComponent={
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
              <ScrambleLabel text="Inside The Engineering Workspace" durationMs={560} />
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#E8EAF0] leading-[0.94]">
              <MaskedWordReveal text="Clean Systems. Real Architecture." stagger={0.055} />
            </h2>
            <p className="text-sm sm:text-base text-[#B8BCC8] leading-[1.68] max-w-xl mx-auto">
              Scroll to flatten the viewport and switch between live representative modules from my AI, backend and multi-tenant SaaS builds.
            </p>
          </div>
        }
      >
        <div className="flex flex-col bg-[#09090D] text-[#E8EAF0]">
          {/* Browser / IDE Chrome Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.12] bg-[#101118] px-4 sm:px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]/80" />
              <span className="ml-3 hidden sm:inline font-mono text-[11px] text-[#989DAE]">
                aayush-srivastava / workspace / {activeTab.filename}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {WORKSPACE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(tab.id)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[11px] font-mono transition whitespace-nowrap',
                      isActive
                        ? 'border-[#8B5CF6]/65 bg-[#171923] text-[#E8EAF0]'
                        : 'border-transparent bg-transparent text-[#989DAE] hover:border-white/15 hover:text-[#E8EAF0]'
                    )}
                  >
                    <Icon className={cn('h-3.5 w-3.5', isActive ? 'text-[#C4B5FD]' : 'text-[#989DAE]')} />
                    {tab.filename}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workspace Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar Architecture Overview */}
            <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/[0.12] bg-[#0E0F16] p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="inline-block rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4B5FD]">
                  {activeTab.badge}
                </span>
                <p className="text-sm text-[#D8DCE8] leading-[1.65]">{activeTab.subtitle}</p>

                {/* Flow Pipeline Steps */}
                <div className="space-y-2 pt-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                    Execution Pipeline
                  </p>
                  <div className="space-y-1.5">
                    {activeTab.pipeline.map((step, i) => (
                      <div
                        key={step}
                        className="flex items-center justify-between rounded-lg border border-white/[0.12] bg-[#171923] px-3 py-2 text-xs font-mono"
                      >
                        <span className="text-[#E8EAF0]">{step}</span>
                        <span className="text-[#C4B5FD]">0{i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.12] font-mono text-[11px] uppercase tracking-[0.16em] text-[#989DAE]">
                <span>Illustrative Snippet</span>
                <span className="text-[#C4B5FD]">Active</span>
              </div>
            </aside>

            {/* Right Code Editor + Terminal */}
            <div className="lg:col-span-8 flex flex-col justify-between bg-[#09090D]">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-x-auto p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-6 sm:leading-7"
              >
                {activeTab.codeLines.map((line) => (
                  <div key={line.num} className="flex gap-4 sm:gap-6 min-w-max">
                    <span className="w-5 select-none text-right text-[#7E8496]">{line.num}</span>
                    <span className="text-[#D8DCE8] whitespace-pre">
                      {line.tokens.map((tok, i) => (
                        <span key={i} className={tok.tone ? toneClass[tok.tone] : undefined}>
                          {tok.text}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* Terminal Strip */}
              <div className="border-t border-white/[0.12] bg-[#101118] px-5 sm:px-6 py-4 space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center gap-2 text-[#989DAE] uppercase tracking-[0.18em] pb-1">
                  <Terminal className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  <span>Pipeline Status</span>
                </div>
                {activeTab.terminalLines.map((line) => (
                  <p key={line} className="text-[#C8CDD9] leading-[1.65]">
                    <span className="text-[#C4B5FD] mr-2">&gt;</span>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
};

export default WorkspaceShowcase;
