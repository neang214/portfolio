import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderGit2,
  Globe,
  Lock,
  Mail,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROJECTS, SKILL_GROUPS, type ProjectCategory, type ProjectItem } from './data/projects';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Mobile & Web', 'Systems'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.year.toLowerCase().includes(q) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q)) ||
        project.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nenneang123@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-zinc-50/90 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            neang214.dev
          </a>
          <div className="flex items-center gap-5">
            <nav className="flex items-center gap-5 text-sm text-zinc-600 dark:text-zinc-400">
              <a href="#projects" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Projects ({PROJECTS.length})
              </a>
              <a href="#skills" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Stack
              </a>
              <a href="#contact" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Contact
              </a>
            </nav>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6 py-14">
        {/* Hero */}
        <section className="border-b border-zinc-200 pb-12 dark:border-zinc-800">
          <div className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Terminal className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
            B.S. Computer Science (NPIC) · 2026 Portfolio
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Nen Neang
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Full-stack and mobile engineer focused on pragmatic systems, relational data integrity,
            real-time workflows, and geospatial discovery.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/neang214"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <FolderGit2 className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
            >
              {copiedEmail ? (
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copiedEmail ? 'Copied email' : 'nenneang123@gmail.com'}
            </button>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-b border-zinc-200 py-12 dark:border-zinc-800">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
                Selected Projects
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Showing {filteredProjects.length} of {PROJECTS.length} core projects · Filter by
                category or search stack.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter stack, repo, year..."
                  className="w-full rounded-md border border-zinc-300 bg-white py-1.5 pl-8 pr-3 text-xs text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-600 sm:w-52"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-zinc-800 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-mono text-base font-semibold text-zinc-950 dark:text-white">
                          {project.name}
                        </h3>
                        <span className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                          {project.year}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {project.tagline}
                      </p>
                    </div>
                    <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                      {project.category}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {project.auditNotes && (
                    <div className="mt-4 rounded-md border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800/90 dark:bg-zinc-950/80">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        Audit Hardening
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                        {project.auditNotes.map((note) => (
                          <li key={note}>• {note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 border-t border-zinc-200 pt-3.5 dark:border-zinc-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-zinc-800 underline-offset-4 hover:text-zinc-950 hover:underline dark:text-zinc-200 dark:hover:text-white"
                    >
                      Details
                    </button>
                    <div className="flex items-center gap-4">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
                        >
                          Repository <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                          <Lock className="h-3 w-3" />
                          Private repo
                        </span>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          Live <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-b border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">Technical Stack</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {group.label}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pt-12">
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Contact &amp; Links
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:nenneang123@gmail.com"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href="https://github.com/neang214"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                github.com/neang214
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-10 text-center font-mono text-xs text-zinc-500 dark:text-zinc-500">
          © 2026 Nen Neang
        </footer>
      </main>

      {/* Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px] dark:bg-black/75"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {activeProject.category} · {activeProject.year} · {activeProject.visibility}
                </span>
                <h3 className="mt-0.5 font-mono text-lg font-semibold text-zinc-950 dark:text-white">
                  {activeProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded border border-zinc-300 p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
              {activeProject.tagline}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
              {activeProject.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {activeProject.auditNotes && (
              <div className="mt-4 rounded-md border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-center gap-1.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Code Audit &amp; Hardening
                </div>
                <ul className="mt-2 space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
                  {activeProject.auditNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-4 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
              {activeProject.repoUrl ? (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-zinc-950 hover:underline dark:text-white"
                >
                  Repository <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                  <Lock className="h-3.5 w-3.5" />
                  Private repository
                </span>
              )}
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 hover:text-zinc-950 hover:underline dark:text-zinc-300 dark:hover:text-white"
                >
                  Live App <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
