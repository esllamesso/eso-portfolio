import { projects, sections, videoShowcase } from '../data/portfolio.js';
import { sectionEyebrow } from '../data/navigation.js';
import Collapsible from '../components/Collapsible.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import VideoCarousel from '../components/VideoCarousel.jsx';

const featured = projects.filter((project) => project.featured !== false);
// Latest work (websites and systems) comes first, as landscape cards.
const latest = featured.filter((project) => project.group === 'latest');
const others = featured.filter((project) => project.group !== 'latest');
// Projects with a screenshot form the showcase; the rest are listed as compact cards.
const showcase = others.filter((project) => project.image);
const more = others.filter((project) => !project.image);
const highlight = showcase.find((project) => project.highlight);
// Landscape screenshots get a full-width card after the grid so they aren't cropped.
const wide = showcase.filter((project) => project.layout === 'wide' && project !== highlight);
const rest = showcase.filter((project) => project !== highlight && !wide.includes(project));

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionTitle
          eyebrow={sectionEyebrow('projects')}
          title={sections.projects.title}
          description={sections.projects.description}
          id="projects-title"
          align="split"
        />

        {latest.length > 0 && (
          <div className="projects-latest">
            <h3 className="projects-more__title reveal">{sections.projects.latestTitle}</h3>
            {sections.projects.latestNote && <p className="projects-latest__note reveal">{sections.projects.latestNote}</p>}
            {/* Websites: a row and a half, the rest behind "show all" */}
            <Collapsible moreLabel={`Show all ${latest.length} projects`}>
              <ul className="projects-latest__grid">
                {latest.map((project) => (
                  <li className="reveal" key={project.title} data-row-item>
                    <ProjectCard project={project} web />
                  </li>
                ))}
              </ul>
            </Collapsible>
          </div>
        )}

        {/* Videos sit between the websites and the apps; always fully shown */}
        {videoShowcase.items.length > 0 && <VideoCarousel {...videoShowcase} />}

        {(latest.length > 0 || videoShowcase.items.length > 0) && showcase.length > 0 && (
          <h3 className="projects-more__title projects-showcase__title reveal">{sections.projects.showcaseTitle}</h3>
        )}

        <Collapsible moreLabel={`Show all ${others.length} apps`}>
          {highlight && (
            <div className="reveal" data-row-item>
              <ProjectCard project={highlight} large />
            </div>
          )}

          {rest.length > 0 && (
            <ul className="projects-grid">
              {rest.map((project) => (
                <li className="reveal" key={project.title} data-row-item>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          )}

          {wide.map((project) => (
            <div className="projects-wide reveal" key={project.title} data-row-item>
              <ProjectCard project={project} large wide />
            </div>
          ))}

          {more.length > 0 && (
            <div className="projects-more">
              <h3 className="projects-more__title reveal">{sections.projects.moreTitle}</h3>
              <ul className="projects-more__grid">
                {more.map((project) => (
                  <li className="reveal" key={project.title} data-row-item>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Collapsible>
      </div>
    </section>
  );
}
