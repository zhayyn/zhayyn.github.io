import profileJson from './data/profile.json';
import projectsJson from './data/projects.json';
import { AboutTimelineSection } from './components/AboutTimelineSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectCatalog } from './components/ProjectCatalog';
import type { ProfileData, ProjectItem } from './types/portfolio';

const profile = profileJson as ProfileData;
const projects = projectsJson as ProjectItem[];

export function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar profile={profile} />
      <main className="flex-1">
        <HeroSection profile={profile} />
        <ProjectCatalog projects={projects} />
        <CapabilitiesSection capabilities={profile.capabilities} />
        <AboutTimelineSection profile={profile} />
      </main>
      <ContactFooter profile={profile} />
    </div>
  );
}

export default App;
