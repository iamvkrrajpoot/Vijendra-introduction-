import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Film,
  GraduationCap,
  Mail,
  MessageCircle,
  Monitor,
  Pencil,
  Plus,
} from 'lucide-react';
import { CONTENT } from './content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  AddProjectModal,
  ContactModal,
  EducationModal,
  ProjectDetailModal,
} from './components/Modals';
import {
  ContactDetails,
  EducationDetails,
  Language,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
} from './types';
import { downloadSingleHtmlFile } from './utils/exportSingleHtml';

const STORAGE_KEY = 'vijendra_my_identity_portfolio_v1';
const LANG_STORAGE_KEY = 'vijendra_my_identity_lang_v1';

const EMPTY_DATA: PortfolioData = {
  photoDataUrl: null,
  education: {
    course: '',
    year: '',
    notes: '',
  },
  projects: [],
  contact: {
    email: '',
    whatsapp: '',
  },
};

function loadInitialData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      photoDataUrl: typeof parsed.photoDataUrl === 'string' ? parsed.photoDataUrl : null,
      education: {
        course: typeof parsed.education?.course === 'string' ? parsed.education.course : '',
        year: typeof parsed.education?.year === 'string' ? parsed.education.year : '',
        notes: typeof parsed.education?.notes === 'string' ? parsed.education.notes : '',
      },
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      contact: {
        email: typeof parsed.contact?.email === 'string' ? parsed.contact.email : '',
        whatsapp: typeof parsed.contact?.whatsapp === 'string' ? parsed.contact.whatsapp : '',
      },
    };
  } catch {
    return EMPTY_DATA;
  }
}

function loadInitialLang(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'hi';
  } catch {
    return 'hi';
  }
}

function getSkillStyle(id: 'computer' | 'editing' | 'website' | 'business') {
  switch (id) {
    case 'computer':
      return {
        icon: Monitor,
        topBar: 'border-t-2 border-t-[#1D4ED8]',
        iconBg: 'bg-[#EFF6FF] text-[#1D4ED8]',
        numColor: 'text-[#1D4ED8]',
        hoverBorder: 'hover:border-[#1D4ED8]',
      };
    case 'editing':
      return {
        icon: Film,
        topBar: 'border-t-2 border-t-[#4F46E5]',
        iconBg: 'bg-[#EEF2FF] text-[#4F46E5]',
        numColor: 'text-[#4F46E5]',
        hoverBorder: 'hover:border-[#4F46E5]',
      };
    case 'website':
      return {
        icon: Code2,
        topBar: 'border-t-2 border-t-[#0284C7]',
        iconBg: 'bg-[#F0F9FF] text-[#0284C7]',
        numColor: 'text-[#0284C7]',
        hoverBorder: 'hover:border-[#0284C7]',
      };
    case 'business':
      return {
        icon: Briefcase,
        topBar: 'border-t-2 border-t-[#D97706]',
        iconBg: 'bg-[#FFFBEB] text-[#B45309]',
        numColor: 'text-[#B45309]',
        hoverBorder: 'hover:border-[#D97706]',
      };
  }
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [data, setData] = useState<PortfolioData>(loadInitialData);
  const [workFilter, setWorkFilter] = useState<'all' | ProjectCategory>('all');
  const [addModalCategory, setAddModalCategory] = useState<ProjectCategory | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [educationModalOpen, setEducationModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
  };

  const handleUpdatePhoto = (photoDataUrl: string | null) => {
    setData((prev) => ({ ...prev, photoDataUrl }));
  };

  const handleSaveEducation = (education: EducationDetails) => {
    setData((prev) => ({ ...prev, education }));
  };

  const handleSaveContact = (contact: ContactDetails) => {
    setData((prev) => ({ ...prev, contact }));
  };

  const handleAddProject = (project: ProjectItem) => {
    setData((prev) => ({ ...prev, projects: [project, ...prev.projects] }));
  };

  const handleDeleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  };

  const handleCopy = async (field: 'email' | 'whatsapp', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownloadHtml = () => {
    downloadSingleHtmlFile(data, lang);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  const filteredProjects = data.projects.filter(
    (item) => workFilter === 'all' || item.category === workFilter
  );

  const whatsappDigits = data.contact.whatsapp.replace(/[^\d]/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Navbar t={t} onToggleLanguage={handleToggleLanguage} />

      <main className="flex-1">
        {/* 1. Home */}
        <HeroSection
          t={t}
          photoDataUrl={data.photoDataUrl}
          onUpdatePhoto={handleUpdatePhoto}
        />

        {/* 2. About Me */}
        <section id="about" className="bg-white border-b border-[#DCE4F0]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold text-[#1D4ED8] tabular-nums mb-2">
                  {t.about.index}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#0B1F3A]">
                  {t.about.title}
                </h2>
                <p className="mt-5 text-lg sm:text-xl font-semibold text-[#1E3A8A] leading-snug">
                  {t.about.lead}
                </p>
                <p className="mt-4 max-w-[62ch] text-[15px] sm:text-base leading-[1.75] text-[#334155]">
                  {t.about.paragraph}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-6 py-2">
                {[
                  { label: t.about.labels.name, value: t.about.values.name },
                  { label: t.about.labels.role, value: t.about.values.role },
                  { label: t.about.labels.college, value: t.about.values.college },
                  { label: t.about.labels.goal, value: t.about.values.goal },
                ].map((row, idx, arr) => (
                  <div
                    key={row.label}
                    className={`flex items-baseline justify-between gap-4 py-4 text-sm sm:text-[15px] ${
                      idx < arr.length - 1 ? 'border-b border-[#BFDBFE]' : ''
                    }`}
                  >
                    <span className="text-[#1E40AF] font-medium shrink-0">{row.label}</span>
                    <span className={`text-right ${row.value ? 'font-bold text-[#0B1F3A]' : 'italic text-[#64748B]'}`}>
                      {row.value || t.education.emptyValue}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Education */}
        <section id="education" className="bg-gradient-to-b from-[#EFF6FF] to-[#F8FAFC] border-b border-[#DCE4F0]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold text-[#1D4ED8] tabular-nums mb-2">
                  {t.education.index}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#0B1F3A]">
                  {t.education.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setEducationModalOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#BFDBFE] bg-white px-4 text-sm font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>{t.education.editButton}</span>
              </button>
            </div>

            <div className="rounded-xl border border-[#BFDBFE] bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-start gap-4 pb-6 border-b border-[#E2E8F0]">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#0B1F3A] to-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    {t.education.institutionLabel}
                  </p>
                  <h3 className={`font-display text-xl sm:text-2xl font-bold mt-0.5 ${t.education.institutionName ? 'text-[#0B1F3A]' : 'text-[#64748B] italic'}`}>
                    {t.education.institutionName || t.education.emptyValue}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div>
                  <p className="text-xs font-medium text-[#475569] mb-1.5">
                    {t.education.courseLabel}
                  </p>
                  <p
                    className={
                      data.education.course
                        ? 'text-sm sm:text-[15px] font-semibold text-[#0B1F3A]'
                        : 'text-sm text-[#64748B] italic'
                    }
                  >
                    {data.education.course || t.education.emptyValue}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#475569] mb-1.5">
                    {t.education.yearLabel}
                  </p>
                  <p
                    className={
                      data.education.year
                        ? 'text-sm sm:text-[15px] font-semibold text-[#0B1F3A] tabular-nums'
                        : 'text-sm text-[#64748B] italic'
                    }
                  >
                    {data.education.year || t.education.emptyValue}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#475569] mb-1.5">
                    {t.education.notesLabel}
                  </p>
                  <p
                    className={
                      data.education.notes
                        ? 'text-sm sm:text-[15px] font-semibold text-[#0B1F3A]'
                        : 'text-sm text-[#64748B] italic'
                    }
                  >
                    {data.education.notes || t.education.emptyValue}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Skills */}
        <section id="skills" className="bg-white border-b border-[#DCE4F0]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <div className="max-w-xl mb-10">
              <p className="text-xs font-bold text-[#1D4ED8] tabular-nums mb-2">
                {t.skills.index}
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#0B1F3A]">
                {t.skills.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#334155]">
                {t.skills.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.skills.items.map((skill, idx) => {
                const style = getSkillStyle(skill.id);
                const Icon = style.icon;
                return (
                  <article
                    key={skill.id}
                    className={`flex flex-col rounded-xl border border-[#DCE4F0] ${style.topBar} ${style.hoverBorder} bg-white p-6 transition-colors`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className={`h-11 w-11 rounded-lg ${style.iconBg} flex items-center justify-center`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className={`text-xs font-bold tabular-nums ${style.numColor}`}>
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                      {skill.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[#334155]">
                      {skill.summary}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. My Work */}
        <section id="work" className="bg-[#F4F7FB] border-b border-[#DCE4F0]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-bold text-[#1D4ED8] tabular-nums mb-2">
                  {t.work.index}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#0B1F3A]">
                  {t.work.title}
                </h2>
                <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[#334155]">
                  {t.work.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="tablist"
                  aria-label={t.work.title}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#CBD8EC] bg-white p-1"
                >
                  {(
                    [
                      { key: 'all', label: t.work.filterAll },
                      { key: 'editing', label: t.work.filterEditing },
                      { key: 'website', label: t.work.filterWebsite },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={workFilter === tab.key}
                      onClick={() => setWorkFilter(tab.key)}
                      className={`h-9 rounded-md px-3.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        workFilter === tab.key
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#334155] hover:text-[#1D4ED8]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setAddModalCategory(workFilter === 'website' ? 'website' : 'editing')
                  }
                  className="inline-flex h-11 items-center gap-1.5 rounded-md bg-[#0B1F3A] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.work.addProject}</span>
                </button>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(workFilter === 'all' || workFilter === 'editing') && (
                  <button
                    type="button"
                    onClick={() => setAddModalCategory('editing')}
                    className="group text-left rounded-xl border border-dashed border-[#818CF8] bg-[#F5F3FF] p-7 sm:p-8 hover:border-[#4F46E5] hover:bg-[#EEF2FF] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-11 w-11 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center">
                        <Film className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#4F46E5]">
                        {t.work.categoryLabelEditing}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                      {t.work.emptyEditingTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#475569]">
                      {t.work.emptyEditingText}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5]">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{t.work.emptySlotAction}</span>
                    </span>
                  </button>
                )}

                {(workFilter === 'all' || workFilter === 'website') && (
                  <button
                    type="button"
                    onClick={() => setAddModalCategory('website')}
                    className="group text-left rounded-xl border border-dashed border-[#38BDF8] bg-[#F0F9FF] p-7 sm:p-8 hover:border-[#0284C7] hover:bg-[#E0F2FE] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-11 w-11 rounded-lg bg-[#0284C7] text-white flex items-center justify-center">
                        <Code2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#0284C7]">
                        {t.work.categoryLabelWebsite}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                      {t.work.emptyWebsiteTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#475569]">
                      {t.work.emptyWebsiteText}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{t.work.emptySlotAction}</span>
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#DCE4F0] bg-white hover:border-[#0B1F3A]/40 transition-colors"
                  >
                    {project.imageDataUrl && (
                      <img
                        src={project.imageDataUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="h-44 w-full object-cover border-b border-[#DCE4F0]"
                      />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] mb-2">
                        <span>
                          {project.category === 'editing'
                            ? t.work.categoryLabelEditing
                            : t.work.categoryLabelWebsite}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.createdAt}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                        {project.title}
                      </h3>

                      {project.description && (
                        <p className="mt-2 text-sm leading-[1.65] text-[#334155] line-clamp-3">
                          {project.description}
                        </p>
                      )}

                      <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-sm font-semibold text-[#1D4ED8] hover:text-[#0B1F3A] transition-colors cursor-pointer"
                        >
                          {t.work.viewDetails}
                        </button>

                        {project.link && isSafeHttpUrl(project.link) && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#0B1F3A] transition-colors"
                          >
                            <span>{t.work.openLink}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 6. My Dream */}
        <section id="dream" className="bg-gradient-to-br from-[#07162A] via-[#0F2F6B] to-[#1E40AF] text-white">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
            <p className="text-xs font-bold text-[#FCD34D] tabular-nums mb-2">
              {t.dream.index}
            </p>
            <p className="text-sm font-medium text-[#BFDBFE]">{t.dream.title}</p>

            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-tight text-white">
              {t.dream.headline}
            </h2>

            <p className="mt-6 max-w-[60ch] text-[15px] sm:text-base leading-[1.75] text-white/85 tracking-[0.01em]">
              {t.dream.body}
            </p>

            <div className="mt-12 pt-8 border-t border-white/20 grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.dream.pillars.map((pillar) => (
                <div key={pillar.index}>
                  <p className="text-xs font-bold text-[#FCD34D] tabular-nums mb-2">
                    {pillar.index}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#DBEAFE]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <section id="contact" className="bg-[#F0F7FF]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold text-[#1D4ED8] tabular-nums mb-2">
                  {t.contact.index}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#0B1F3A]">
                  {t.contact.title}
                </h2>
                <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-[#334155]">
                  {t.contact.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="mt-7 inline-flex h-11 items-center gap-2 rounded-md bg-[#1D4ED8] px-5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.editButton}</span>
                </button>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {/* Email slot */}
                <div className="rounded-xl border border-[#BFDBFE] bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="h-11 w-11 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#1D4ED8]">
                          {t.contact.emailLabel}
                        </p>
                        {data.contact.email ? (
                          <p className="mt-1 text-base font-semibold text-[#0B1F3A] break-all">
                            {data.contact.email}
                          </p>
                        ) : (
                          <p className="mt-1 text-sm text-[#64748B] italic">
                            {t.contact.emptySlot}
                          </p>
                        )}
                      </div>
                    </div>

                    {data.contact.email && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy('email', data.contact.email)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DCE4F0] bg-white px-3 text-xs font-semibold text-[#0B1F3A] hover:border-[#1D4ED8] cursor-pointer"
                        >
                          {copiedField === 'email' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                              <span>{t.contact.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.contact.copy}</span>
                            </>
                          )}
                        </button>
                        <a
                          href={`mailto:${data.contact.email}`}
                          className="inline-flex h-9 items-center gap-1 rounded-md bg-[#1D4ED8] px-3 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors"
                        >
                          <span>{t.contact.openEmail}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* WhatsApp slot */}
                <div className="rounded-xl border border-[#A7F3D0] bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="h-11 w-11 rounded-lg bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#047857]">
                          {t.contact.whatsappLabel}
                        </p>
                        {data.contact.whatsapp ? (
                          <p className="mt-1 text-base font-semibold text-[#0B1F3A] tabular-nums">
                            {data.contact.whatsapp}
                          </p>
                        ) : (
                          <p className="mt-1 text-sm text-[#64748B] italic">
                            {t.contact.emptySlot}
                          </p>
                        )}
                      </div>
                    </div>

                    {data.contact.whatsapp && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy('whatsapp', data.contact.whatsapp)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DCE4F0] bg-white px-3 text-xs font-semibold text-[#0B1F3A] hover:border-[#059669] cursor-pointer"
                        >
                          {copiedField === 'whatsapp' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                              <span>{t.contact.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.contact.copy}</span>
                            </>
                          )}
                        </button>
                        {whatsappDigits && (
                          <a
                            href={`https://wa.me/${whatsappDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1 rounded-md bg-[#047857] px-3 text-xs font-semibold text-white hover:bg-[#065F46] transition-colors"
                          >
                            <span>{t.contact.openWhatsapp}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#07162A] text-white/80 border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#BFDBFE]">{t.footer.copyright}</p>

          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#1D4ED8] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4 text-[#FCD34D]" aria-hidden="true" />
                <span>{t.footer.downloadDone}</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.downloadHtml}</span>
              </>
            )}
          </button>
        </div>
      </footer>

      {addModalCategory && (
        <AddProjectModal
          t={t}
          initialCategory={addModalCategory}
          onClose={() => setAddModalCategory(null)}
          onSave={handleAddProject}
        />
      )}

      {selectedProject && (
        <ProjectDetailModal
          t={t}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onDelete={handleDeleteProject}
        />
      )}

      {educationModalOpen && (
        <EducationModal
          t={t}
          value={data.education}
          onClose={() => setEducationModalOpen(false)}
          onSave={handleSaveEducation}
        />
      )}

      {contactModalOpen && (
        <ContactModal
          t={t}
          value={data.contact}
          onClose={() => setContactModalOpen(false)}
          onSave={handleSaveContact}
        />
      )}
    </div>
  );
}
