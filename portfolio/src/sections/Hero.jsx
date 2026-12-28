import { FiDownload } from "react-icons/fi";
import NetworkBackground from "../components/NetworkBackground";
import profilePhoto from "../assets/profile.jpg";
import { hasResume, personalInfo } from "../utils/data";

const Hero = () => {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden border-b border-border"
    >
      <NetworkBackground />
      <div className="relative z-10 mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="flex flex-col-reverse items-start justify-between gap-8 sm:flex-row sm:items-center sm:gap-12">
          <div className="flex-1 min-w-0">
            <p className="text-base font-medium text-accent mb-2">
              {personalInfo.role}
            </p>
            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink leading-tight"
            >
              {personalInfo.name}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base sm:text-lg leading-relaxed text-muted">
              {personalInfo.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-card bg-accent px-6 py-2.5 text-sm font-medium text-surface transition-opacity hover:opacity-90"
              >
                View projects
              </a>

              {hasResume && (
                <a
                  href={personalInfo.resume}
                  download
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-card border border-border bg-surface px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <FiDownload className="h-4 w-4" aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              )}
            </div>
          </div>

          <div className="shrink-0">
            <img
              src={profilePhoto}
              alt="Portrait of Madhav Dhyani"
              width="160"
              height="160"
              className="h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40 rounded-card border border-border object-cover object-center bg-surface"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
