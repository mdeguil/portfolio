import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { MethodSection } from './components/MethodSection.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { Timeline } from './components/Timeline.tsx'
import { method, profile, projects, skillGroups, timeline } from './data/portfolio.ts'
import { careerPlan } from './utils/careerPlan.ts'

const plan = careerPlan(timeline, projects)

export function App() {
  return (
    <>
      <Header name={profile.name} />
      <main>
        <Hero profile={profile} plan={plan} />
        <Projects projects={projects} githubUrl={profile.githubUrl} />
        <MethodSection method={method} />
        <Skills groups={skillGroups} projects={projects} />
        <Timeline entries={timeline} />
        <About profile={profile} />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.name} />
    </>
  )
}
