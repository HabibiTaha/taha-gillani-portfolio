import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Briefcase, Code, Circle } from 'lucide-react';
import MarketDashboard from '../MarketDashboard';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="12"
    height="12"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface AccordionItem {
  id: string;
  title: string;
  subtitle: string;
  tagline?: string;
  color: string;
  lightColor: string;
  bullets: string[];
  tech?: string[];
  logo?: string;
  logoBg?: string;
  github?: string;
  live?: string;
}

const EXPERIENCE_ITEMS: AccordionItem[] = [
  {
    id: 'exp-2',
    title: 'Full Stack Engineer',
    subtitle: 'Imperio Property Management LTD. | Calgary, AB (June 2024 – August 2025)',
    color: '#FFFF00',
    lightColor: '#1B365D',
    logo: '/imperio.png',
    logoBg: '#ffffff',
    bullets: [
      'Moved daily operations 100% online across 20+ rental units by building a central web portal where staff track leases, tenants, and maintenance requests in one place.',
      'Eliminated duplicate records and team handoff delays by automating live updates across every staff dashboard whenever a property record changed.',
      'Saved operations staff 10+ hours every week in manual admin work by sitting directly with property managers and automating their most repetitive daily bottlenecks.'
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Workflow Automation', 'Operational Dashboards']
  },
  {
    id: 'exp-1',
    title: 'Commissioned Sales Specialist',
    subtitle: 'Visions Electronics | Calgary, AB (October 2024 – August 2025)',
    color: '#FF00FF',
    lightColor: '#047857',
    logo: '/visions.png',
    logoBg: '#ffffff',
    bullets: [
      'Generated over $400,000 in gross revenue across home theater, audio, and protection packages by solving customer setup problems, ranking among the top accessory sales reps in Canada.',
      'Translated complex technical specs into clear, practical value for everyday buyers—building the trust that drove repeat customers and word-of-mouth referrals.',
      'Maximized profit per sale by tracking daily margin reports and attachment rates, pairing high-margin accessories and warranties to consistently beat revenue targets.'
    ],
    tech: ['Consultative Sales', 'Margin & Commission Analysis', 'Client Advisory', 'Revenue Optimization']
  }
];

const PROJECT_ITEMS: AccordionItem[] = [
  {
    id: 'proj-tradeai',
    title: 'TradeAI — Automated Market Research & Trade Alert Assistant',
    subtitle: 'AI Market Monitor · Earnings Analysis · Automated Alerts',
    color: '#00FFFF',
    lightColor: '#1B365D',
    logo: '/engine_logo.png',
    logoBg: '#0f172a',
    bullets: [
      'Built an AI assistant that reads live S&P 500 prices, earnings call transcripts, and financial news—replacing hours of daily manual market research.',
      'Automated trade evaluation by having the AI weigh risk-to-reward on emerging market trends, send structured trade alerts, and execute automated buy/sell rules.',
      'Added a second AI monitor that scans online news and social sentiment to predict early trends and deliver instant daily briefings straight to Discord.'
    ],
    tech: ['Python', 'AI Agents', 'Financial Data Feeds', 'Discord Alerts', 'Risk Analysis'],
    github: 'https://github.com/HabibiTaha'
  },
  {
    id: 'proj-hatewatch',
    title: 'Hatewatch — Live NFL Mistake Tracker & Alert Engine',
    subtitle: 'Real-Time Sports Analytics · Live AI Alerts · Web Dashboard',
    tagline: 'Named after the sports-fan tradition of rooting for a rival team to lose—a live tracker built for fans who enjoy watching rivals slip up.',
    color: '#FF0055',
    lightColor: '#BE123C',
    logo: '/cloud_db_logo.png',
    logoBg: '#0f172a',
    bullets: [
      'Built a live NFL dashboard that monitors every game in real time and flags everything that goes wrong—turnovers, penalties, blown plays, and costly errors.',
      'Created an automated AI alert system that reads live play-by-play logs and sends instant updates the moment a player commits a costly mistake.',
      'Designed a custom "liability rating" formula that scores and ranks players and teams live on a web dashboard based on who hurts their team the most.'
    ],
    tech: ['Python', 'AI Alerts', 'Live Game Feeds', 'PostgreSQL', 'React'],
    github: 'https://github.com/HabibiTaha'
  },
  {
    id: 'proj-aws',
    title: 'Crypto Live AWS Dashboard',
    subtitle: 'Live Cloud Price Monitor · Serverless AWS Pipeline',
    color: '#00FFA3',
    lightColor: '#0369A1',
    logo: '/cloud_db_logo.png',
    logoBg: '#0f172a',
    bullets: [
      'Built a hands-free cloud pipeline on AWS that pulls live Bitcoin and Ethereum market data around the clock without manual server upkeep.',
      'Stored live price feeds in a fast cloud database for high-frequency updates and reliable intraday history tracking.',
      'Connected the feed to an interactive dashboard displaying real-time price swings, 24-hour trading volume, and live intraday trend charts.'
    ],
    tech: ['Python', 'AWS Lambda', 'DynamoDB', 'Serverless', 'Live Market Feed'],
    github: 'https://github.com/HabibiTaha/aws-live-crypto-dashboard'
  },
  {
    id: 'proj-1',
    title: 'Interactive Physics-Sandbox Developer Portfolio',
    subtitle: 'React · TypeScript · Framer Motion · Matter.js',
    color: '#00FFA3',
    lightColor: '#0F766E',
    logo: '/physics_logo.png',
    logoBg: '#0f172a',
    bullets: [
      'Designed a fast single-page portfolio combining clean editorial presentation with an interactive 2D physics skills sandbox.',
      'Built a custom typewriter intro and responsive accordion layout with seamless light and dark theme switching.',
      'Engineered an interactive Matter.js canvas hosting 34 skill blocks with category column stacking and Zero Gravity play mode.'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Matter.js', 'Vite'],
    github: 'https://github.com/HabibiTaha/taha-gillani-portfolio',
    live: 'https://tahagillani.ca'
  },
  {
    id: 'proj-2',
    title: 'NPC & Item Management Engine',
    subtitle: 'Modern C++ · Modular Architecture · CMake',
    color: '#00FFFF',
    lightColor: '#4338CA',
    logo: '/engine_logo.png',
    logoBg: '#0f172a',
    bullets: [
      'Built a modular game entity and inventory engine in modern C++ focused on speed, clean architecture, and zero memory leaks.',
      'Decoupled character definitions from runtime behavior so new game items and NPC types can be added without rewriting core systems.',
      'Automated cross-platform builds and testing with CMake.'
    ],
    tech: ['C++', 'OOP', 'Bridge Pattern', 'RAII', 'CMake'],
    github: 'https://github.com/HabibiTaha'
  }
];

export default function TabsContent({ theme = 'light' }: { theme?: 'dark' | 'light' }) {
  const [activeTab, setActiveTab] = useState<'experience' | 'projects'>('experience');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isLight = theme === 'light';

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const items = activeTab === 'experience' ? EXPERIENCE_ITEMS : PROJECT_ITEMS;

  return (
    <div className="w-full max-w-5xl mx-auto font-mono select-none">
      {/* ─── TAB TOGGLE HEADER ─── */}
      <div className={`flex justify-center gap-10 mb-10 border-b pb-5 ${
        isLight ? 'border-slate-200' : 'border-white/10'
      }`}>
        <button
          onClick={() => {
            setActiveTab('experience');
            setExpandedId(null);
          }}
          className={`text-xs md:text-sm lg:text-base xl:text-lg font-bold tracking-widest transition-all pb-2.5 relative uppercase cursor-pointer ${
            activeTab === 'experience'
              ? isLight ? 'text-slate-900' : 'text-white'
              : isLight ? 'text-slate-400 hover:text-slate-700' : 'text-white/40 hover:text-white'
          }`}
        >
          <span>Experience</span>
          {activeTab === 'experience' && (
            <motion.div
              layoutId="activeTabUnderline"
              className={`absolute bottom-0 left-0 right-0 h-[2px] ${
                isLight
                  ? 'bg-[#1b365d]'
                  : 'bg-accent-neon shadow-[0_0_8px_#00FFA3]'
              }`}
            />
          )}
        </button>

        <button
          onClick={() => {
            setActiveTab('projects');
            setExpandedId(null);
          }}
          className={`text-xs md:text-sm lg:text-base xl:text-lg font-bold tracking-widest transition-all pb-2.5 relative uppercase cursor-pointer ${
            activeTab === 'projects'
              ? isLight ? 'text-slate-900' : 'text-white'
              : isLight ? 'text-slate-400 hover:text-slate-700' : 'text-white/40 hover:text-white'
          }`}
        >
          <span>Projects</span>
          {activeTab === 'projects' && (
            <motion.div
              layoutId="activeTabUnderline"
              className={`absolute bottom-0 left-0 right-0 h-[2px] ${
                isLight
                  ? 'bg-[#0369a1]'
                  : 'bg-accent-blue shadow-[0_0_8px_#00B8FF]'
              }`}
            />
          )}
        </button>
      </div>

      {/* ─── ACCORDION CONTAINER ─── */}
      <div className="flex flex-col gap-4 md:gap-5">
        {items.map((item) => {
          const isOpen = expandedId === item.id;
          const accent = isLight ? item.lightColor : item.color;
          return (
            <div
              key={item.id}
              className={`border rounded-xl overflow-hidden transition-all duration-300 accordion-panel ${
                isLight ? 'bg-white border-slate-200' : 'bg-studio-900/40 border-white/5'
              }`}
              style={{
                borderColor: isOpen
                  ? isLight ? `${accent}55` : `${accent}40`
                  : isLight ? '#e2e8f0' : 'rgba(255, 255, 255, 0.05)',
                boxShadow: isOpen
                  ? isLight ? '0 10px 28px rgba(15, 23, 42, 0.07)' : `0 0 15px ${accent}10`
                  : undefined
              }}
            >
              {/* Row Header Trigger */}
              <button
                onClick={() => toggleExpand(item.id)}
                className={`w-full text-left px-6 py-5 md:px-8 md:py-6 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  isLight ? 'hover:bg-slate-50/80' : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-4">
                  {item.logo ? (
                    <div
                      className={`w-9 h-9 md:w-11 md:h-11 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1.5 border shadow-xs ${
                        isLight ? 'border-slate-200' : 'border-white/10'
                      }`}
                      style={{ backgroundColor: item.logoBg || '#ffffff' }}
                    >
                      <img src={item.logo} alt={`${item.title} logo`} className="w-full h-full object-contain" />
                    </div>
                  ) : activeTab === 'experience' ? (
                    <Briefcase className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" style={{ color: accent }} />
                  ) : (
                    <Code className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" style={{ color: accent }} />
                  )}
                  <div>
                    <h3 className={`text-xs md:text-sm lg:text-base xl:text-lg font-bold uppercase tracking-wider ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}>
                      {item.title}
                    </h3>
                    <span className={`text-[10px] md:text-xs lg:text-sm mt-1 block ${
                      isLight ? 'text-slate-500' : 'text-white/40'
                    }`}>
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={isLight ? 'text-slate-400' : 'text-white/40'}
                >
                  <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
                </motion.div>
              </button>

              {/* Smooth Drawer Expand */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className={`px-6 pb-6 pt-4 md:px-8 md:pb-8 border-t flex flex-col gap-5 ${
                      isLight ? 'border-slate-100' : 'border-white/5'
                    }`}>
                      {/* Optional plain-English tagline (e.g. Hatewatch context) */}
                      {item.tagline && (
                        <p className={`text-xs md:text-sm italic font-sans px-3.5 py-2.5 rounded-lg border-l-2 ${
                          isLight
                            ? 'bg-slate-50 text-slate-600 border-[#1b365d]'
                            : 'bg-white/5 text-white/60 border-white/30'
                        }`}>
                          {item.tagline}
                        </p>
                      )}

                      {/* Bullets */}
                      <ul className="flex flex-col gap-3">
                        {item.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className={`flex gap-3 text-xs md:text-sm lg:text-base leading-relaxed font-sans ${
                              isLight ? 'text-slate-700' : 'text-white/70'
                            }`}
                          >
                            <Circle
                              className="mt-2 flex-shrink-0 w-1.5 h-1.5 md:w-2 md:h-2"
                              style={{ fill: accent, color: accent }}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack badges (placed cleanly below bullets) */}
                      {item.tech && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.tech.map((t) => (
                            <span
                              key={t}
                              className="text-[10px] md:text-xs px-2.5 py-1 rounded-full border font-medium"
                              style={{
                                color: accent,
                                borderColor: isLight ? `${accent}30` : `${accent}30`,
                                backgroundColor: isLight ? `${accent}0D` : `${accent}08`
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Injected AWS Dashboard */}
                      {item.id === 'proj-aws' && (
                        <div className="w-full mt-2 flex justify-center">
                          <div className="w-full max-w-[650px]">
                            <MarketDashboard theme={theme} />
                          </div>
                        </div>
                      )}

                      {/* Project Links */}
                      {(item.github || item.live) && (
                        <div className={`flex flex-wrap gap-3 mt-2 pt-4 border-t ${
                          isLight ? 'border-slate-100' : 'border-white/5'
                        }`}>
                          {item.github && (
                            <a
                              href={item.github}
                              target="_blank"
                              rel="noreferrer"
                              className={`flex items-center gap-2.5 font-mono text-[10px] md:text-xs px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                                isLight
                                  ? 'border-slate-200 bg-white text-slate-700 hover:text-slate-950 hover:border-slate-900 hover:bg-slate-50'
                                  : 'border-white/10 bg-white/2 text-white/60 hover:text-[#00FFFF] hover:border-[#00FFFF]/30 hover:bg-[#00FFFF]/5 social-link github'
                              }`}
                            >
                              <GithubIcon className="flex-shrink-0 w-4 h-4" />
                              <span>Check it out on GitHub</span>
                              <span>↗</span>
                            </a>
                          )}
                          {item.live && (
                            <a
                              href={item.live}
                              target="_blank"
                              rel="noreferrer"
                              className={`flex items-center gap-2 font-mono text-[10px] md:text-xs px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                                isLight
                                  ? 'border-slate-200 bg-white text-[#1b365d] hover:border-[#1b365d] hover:bg-slate-50'
                                  : 'border-white/10 bg-white/2 text-white/60 hover:text-[#00FF00] hover:border-[#00FF00]/30 hover:bg-[#00FF00]/5 social-link resume'
                              }`}
                            >
                              <span>Live Site</span>
                              <span>↗</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
