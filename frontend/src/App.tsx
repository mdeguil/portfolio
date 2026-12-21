import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { StackTicker } from './components/StackTicker.tsx'
import { Timeline } from './components/Timeline.tsx'
import { profile, projects, skillGroups, timeline } from './data/portfolio.ts'

export function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header name={profile.name} />
      <main className="flex-1">
        <Hero
          profile={profile}
          stats={{
            projects: projects.length,
            skills: skillGroups.reduce((total, group) => total + group.skills.length, 0),
            steps: timeline.length,
          }}
        />
        <StackTicker skills={skillGroups.flatMap((group) => group.skills)} />
        <About profile={profile} />
        <Projects projects={projects} githubUrl={profile.githubUrl} />
        <Skills groups={skillGroups} />
        <Timeline entries={timeline} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  )
}
