import { projects } from '@/data/content';
import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import Section from './Section';

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Things I've built and shipped"
      intro="Analytics, machine learning, systems and full-stack web. Each one links to the live work, the write-up or the code where it can be public."
    >
      <FeaturedProject />
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.name} delay={(i % 3) * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
