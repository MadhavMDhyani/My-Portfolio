import { personalInfo } from "../utils/data";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-surface pb-[env(safe-area-inset-bottom,0px)]">
      <div className="mx-auto flex w-full max-w-page flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm text-muted">
          © {currentYear} {personalInfo.name}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted hover:text-accent transition-colors min-h-[44px] inline-flex items-center rounded-card px-1 -ml-1 sm:ml-0"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted hover:text-accent transition-colors min-h-[44px] inline-flex items-center rounded-card px-1"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-sm font-medium text-muted hover:text-accent transition-colors min-h-[44px] inline-flex items-center rounded-card px-1"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
