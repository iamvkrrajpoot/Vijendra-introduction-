import { useEffect, useRef, useState } from 'react';
import { ExternalLink, ImagePlus, Trash2, X } from 'lucide-react';
import { BilingualContent } from '../content';
import { ContactDetails, EducationDetails, ProjectCategory, ProjectItem } from '../types';

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function ModalShell({
  title,
  closeLabel,
  onClose,
  children,
}: {
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07162A]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-white border border-[#DCE4F0] shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE4F0] px-6 py-4">
          <h3 className="font-display text-lg font-bold text-[#0B1F3A]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

interface AddProjectModalProps {
  t: BilingualContent;
  initialCategory: ProjectCategory;
  onClose: () => void;
  onSave: (project: ProjectItem) => void;
}

export function AddProjectModal({
  t,
  initialCategory,
  onClose,
  onSave,
}: AddProjectModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>(initialCategory);
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleImagePick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > MAX_IMAGE_BYTES) {
      setError(t.hero.photoError);
      event.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setError(null);
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedLink = link.trim();

    if (!trimmedTitle) {
      setError(t.work.titleRequiredError);
      return;
    }
    if (trimmedLink && !isSafeHttpUrl(trimmedLink)) {
      setError(t.work.linkInvalidError);
      return;
    }

    onSave({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: trimmedTitle,
      category,
      description: description.trim(),
      link: trimmedLink || undefined,
      imageDataUrl,
      createdAt: new Date().toISOString().slice(0, 10),
    });
    onClose();
  };

  return (
    <ModalShell title={t.work.modalTitle} closeLabel={t.work.close} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="project-title">
            {t.work.fieldTitle}
          </label>
          <input
            id="project-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError(null);
            }}
            placeholder={t.work.fieldTitlePlaceholder}
            className="w-full h-11 rounded-md border border-[#CBD5E1] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">
            {t.work.fieldCategory}
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-md bg-[#F4F7FB] border border-[#DCE4F0]">
            {(['editing', 'website'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`h-9 rounded text-sm font-semibold transition-colors cursor-pointer ${
                  category === item
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-[#334155] hover:text-[#0B1F3A]'
                }`}
              >
                {item === 'editing' ? t.work.categoryLabelEditing : t.work.categoryLabelWebsite}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="project-desc">
            {t.work.fieldDescription}
          </label>
          <textarea
            id="project-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t.work.fieldDescriptionPlaceholder}
            className="w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 resize-y"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="project-link">
            {t.work.fieldLink}
          </label>
          <input
            id="project-link"
            type="text"
            inputMode="url"
            value={link}
            onChange={(e) => {
              setLink(e.target.value);
              setError(null);
            }}
            placeholder={t.work.fieldLinkPlaceholder}
            className="w-full h-11 rounded-md border border-[#CBD5E1] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">
            {t.work.fieldImage}
          </span>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImagePick}
            className="sr-only"
          />
          {imageDataUrl ? (
            <div className="relative overflow-hidden rounded-lg border border-[#DCE4F0]">
              <img
                src={imageDataUrl}
                alt={title || t.work.fieldImage}
                referrerPolicy="no-referrer"
                className="h-40 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setImageDataUrl(undefined)}
                className="absolute right-2.5 top-2.5 inline-flex h-8 items-center gap-1 rounded-md bg-[#0B1F3A]/90 px-2.5 text-xs font-semibold text-white hover:bg-[#0B1F3A] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.work.removeImage}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-md border border-dashed border-[#94A3B8] bg-[#F8FAFC] text-sm font-medium text-[#334155] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              <span>{t.work.fieldImageHint}</span>
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#EEF2F8]">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-md border border-[#DCE4F0] px-4 text-sm font-semibold text-[#334155] hover:bg-[#F4F7FB] transition-colors cursor-pointer"
          >
            {t.work.cancel}
          </button>
          <button
            type="submit"
            className="h-10 rounded-md bg-[#0B1F3A] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            {t.work.saveProject}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

interface ProjectDetailModalProps {
  t: BilingualContent;
  project: ProjectItem;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export function ProjectDetailModal({
  t,
  project,
  onClose,
  onDelete,
}: ProjectDetailModalProps) {
  return (
    <ModalShell title={project.title} closeLabel={t.work.close} onClose={onClose}>
      <div className="space-y-4">
        {project.imageDataUrl && (
          <img
            src={project.imageDataUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full max-h-72 rounded-lg object-cover border border-[#DCE4F0]"
          />
        )}

        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
          <span>
            {project.category === 'editing'
              ? t.work.categoryLabelEditing
              : t.work.categoryLabelWebsite}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.createdAt}</span>
        </div>

        {project.description && (
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#334155] whitespace-pre-wrap">
            {project.description}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EEF2F8]">
          {project.link && isSafeHttpUrl(project.link) ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#0B1F3A] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
            >
              <span>{t.work.openLink}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => {
              onDelete(project.id);
              onClose();
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#DCE4F0] px-4 text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.work.deleteProject}</span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface EducationModalProps {
  t: BilingualContent;
  value: EducationDetails;
  onClose: () => void;
  onSave: (value: EducationDetails) => void;
}

export function EducationModal({ t, value, onClose, onSave }: EducationModalProps) {
  const [course, setCourse] = useState(value.course);
  const [year, setYear] = useState(value.year);
  const [notes, setNotes] = useState(value.notes);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSave({
      course: course.trim(),
      year: year.trim(),
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <ModalShell title={t.education.modalTitle} closeLabel={t.work.close} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-[#475569]">{t.education.honestyNote}</p>

        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="edu-course">
            {t.education.courseLabel}
          </label>
          <input
            id="edu-course"
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder={t.education.coursePlaceholder}
            className="w-full h-11 rounded-md border border-[#CBD5E1] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="edu-year">
            {t.education.yearLabel}
          </label>
          <input
            id="edu-year"
            type="text"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder={t.education.yearPlaceholder}
            className="w-full h-11 rounded-md border border-[#CBD5E1] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="edu-notes">
            {t.education.notesLabel}
          </label>
          <textarea
            id="edu-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.education.notesPlaceholder}
            className="w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#EEF2F8]">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-md border border-[#DCE4F0] px-4 text-sm font-semibold text-[#334155] hover:bg-[#F4F7FB] transition-colors cursor-pointer"
          >
            {t.education.cancel}
          </button>
          <button
            type="submit"
            className="h-10 rounded-md bg-[#0B1F3A] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            {t.education.save}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

interface ContactModalProps {
  t: BilingualContent;
  value: ContactDetails;
  onClose: () => void;
  onSave: (value: ContactDetails) => void;
}

export function ContactModal({ t, value, onClose, onSave }: ContactModalProps) {
  const [email, setEmail] = useState(value.email);
  const [whatsapp, setWhatsapp] = useState(value.whatsapp);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t.contact.emailInvalidError);
      return;
    }
    onSave({
      email: trimmedEmail,
      whatsapp: whatsapp.trim(),
    });
    onClose();
  };

  return (
    <ModalShell title={t.contact.modalTitle} closeLabel={t.work.close} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="contact-email">
            {t.contact.emailLabel}
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError(null);
            }}
            placeholder={t.contact.emailPlaceholder}
            className="w-full h-11 rounded-md border border-[#CBD5E1] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5" htmlFor="contact-whatsapp">
            {t.contact.whatsappLabel}
          </label>
          <input
            id="contact-whatsapp"
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder={t.contact.whatsappPlaceholder}
            className="w-full h-11 rounded-md border border-[#CBD5E1] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
          <p className="mt-1.5 text-xs text-[#64748B]">{t.contact.whatsappHint}</p>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#EEF2F8]">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-md border border-[#DCE4F0] px-4 text-sm font-semibold text-[#334155] hover:bg-[#F4F7FB] transition-colors cursor-pointer"
          >
            {t.contact.cancel}
          </button>
          <button
            type="submit"
            className="h-10 rounded-md bg-[#0B1F3A] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            {t.contact.save}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
