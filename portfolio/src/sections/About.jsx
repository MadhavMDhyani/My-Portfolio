import { aboutInfo } from "../utils/data";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2
          id="about-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-8"
        >
          About
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="max-w-[65ch] text-base leading-relaxed text-muted">
              {aboutInfo.bio}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-card border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold text-ink mb-2">Education</h3>
            <p className="text-sm font-medium text-ink leading-relaxed">
              {aboutInfo.education.degree}
            </p>
            <p className="mt-1 text-sm text-muted">
              {aboutInfo.education.institution}
            </p>
            <p className="mt-1 text-sm text-muted">
              {aboutInfo.education.graduation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
