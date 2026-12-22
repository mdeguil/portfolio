import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Passions } from './components/Passions.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { Timeline } from './components/Timeline.tsx'
import { agentRun, passions, profile, projects, skillGroups, timeline } from './data/portfolio.ts'

export function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#contenu"
        className="sr-only z-50 rounded-md bg-ink text-label-lg text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-3"
      >
        Aller au contenu
      </a>
      <Header name={profile.name} />
      <main id="contenu" tabIndex={-1} className="flex-1 outline-hidden">
        <Hero profile={profile} />
        <About profile={profile} />
        <Passions passions={passions} agentRun={agentRun} />
        <Projects projects={projects} githubUrl={profile.githubUrl} />
        <Skills groups={skillGroups} projects={projects} />
        <Timeline entries={timeline} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  )
}
