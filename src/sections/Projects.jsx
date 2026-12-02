import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4">
        <Reveal>
          <SectionHeading eyebrow="Selected work" title="Projects I’m proud of" />
        </Reveal>

        <div className="flex flex-col gap-20 md:gap-28">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}