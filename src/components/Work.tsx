import { productCountWord } from '../content/highlights';
import { projects } from '../content/projects';
import Highlights from './Highlights';
import ProjectCard from './ProjectCard';
import CubeText from './CubeText';
import SectionLabel from './SectionLabel';
import ParallaxCard from './motion/ParallaxCard';
import Reveal from './motion/Reveal';

/** Renders the Work chapter with summary metrics and expandable product cards. */
export default function Work() {
  return (
    <section className="chapter chapter--sand" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="chapter__head">
          <SectionLabel number="01">Work</SectionLabel>
          <CubeText as="h2" id="work-title" className="chapter__title">
            {productCountWord(projects.length)} products, <em>each from a real problem.</em>
          </CubeText>
          <p className="chapter__lead">
            Ordered by reach. Each one starts with the problem, where existing options fall short, the decisions behind the solution, and what exists today.
          </p>
        </Reveal>
        <Highlights />
        <ul className="moments">
          {projects.map((project, index) => (
            <ParallaxCard key={project.id} index={index} className="moment">
              <ProjectCard project={project} />
            </ParallaxCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
