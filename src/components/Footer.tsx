import { stringToSlug } from "../utils";

const sponsors = (
  <>
    <div className="justify-end">
      {/* Right: fixed 4x2 grid of sponsor logos (no wrapping) */}
      <div
        className="
                grid grid-cols-4 items-center
                "
      >
        {/* Row 1: first 4 */}
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/wcmr-logo.webp"
            alt="WCMR"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/waterloo-science-logo-horiz-rgb.webp"
            alt="UW Faculty of Science"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/weef-logo-yellow-0.webp"
            alt="WEEF"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/mef-final-logo.webp"
            alt="MEF"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
      </div>
      <div
        className="
                grid grid-cols-3 items-center justify-end
                "
      >
        {/* Row 2: remaining logos (4th cell left empty on purpose) */}
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/waterloo-engineering-logo-horiz-rgb-1.webp"
            alt="UW Faculty of Engineering"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/idt-header-logo2x.webp"
            alt="IDT"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
        <div className="flex items-center justify-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/scisoc-logo.webp"
            alt="Science Society"
            className="w-full max-w-[240px] object-contain
                    h-[clamp(28px,6vw,48px)]"
          />
        </div>
      </div>
    </div>
  </>
);

export function Footer() {
  const teamYear = import.meta.env.VITE_TEAM_YEAR;
  const teamName = import.meta.env.VITE_TEAM_NAME;
  const teamSlug = stringToSlug(teamName);

  return (
    <footer className="pt-5 pb-5 footer py-5 mt-5 bg-[#D9D9D9] text-dark">
      <div className="container">
        <div className="mx-auto max-w-7xl px-4 py-4">
          {/* Desktop: two rows of logos with the main mark and socials on the left */}
          <div className="grid grid-cols-[25%_75%] items-center">
            {/* Left: main logo + socials */}
            <div className="flex flex-col items-start gap-2 width-[25%]">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/waterloo-igem-logo.webp"
                alt="Main mark"
                className="h-16 w-auto md:h-20"
              />

              <div className="flex items-center gap-3">
                <a
                  href="https://igem.uwaterloo.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Website"
                >
                  <img
                    src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/social-media-icons/website-icon.webp"
                    alt="Website"
                    className="h-auto w-6"
                  />
                </a>
                <a
                  href="https://www.instagram.com/waterloo.igem/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <img
                    src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/social-media-icons/instagram-icon.webp"
                    alt="Instagram"
                    className="h-auto w-6"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/waterloo-igem/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <img
                    src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/social-media-icons/linkedin-icon.webp"
                    alt="LinkedIn"
                    className="h-auto w-6"
                  />
                </a>
                <a
                  href="https://gitlab.igem.org/2025/waterloo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitLab"
                >
                  <img
                    src="https://static.igem.wiki/teams/5572/public/wikiassets/wikifooter/social-media-icons/gitlab-icon.webp"
                    alt="GitLab"
                    className="h-auto w-6"
                  />
                </a>
              </div>
            </div>
            {sponsors}
          </div>
          <hr />
          {/* The following MUST be on every page: license information and link to the repository on gitlab.igem.org */}
          <div className="row mt-4">
            <div className="col">
              <p className="mb-0">
                <small>
                  © 2025 - Content on this site is licensed under a{" "}
                  <a
                    className="subfoot text-black"
                    href="https://creativecommons.org/licenses/by/4.0/"
                    rel="license"
                  >
                    Creative Commons Attribution 4.0 International license
                  </a>
                  .
                </small>
              </p>
              <p>
                <small>
                  The repository used to create this website is available at{" "}
                  <a
                    href={`https://gitlab.igem.org/${teamYear}/${teamSlug}`}
                    className="text-black"
                  >
                    gitlab.igem.org/{teamYear}/{teamSlug}
                  </a>
                  .
                </small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
