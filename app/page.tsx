import ProfileCard from "@/components/ProfileCard";
import Activity from "@/components/Activity";
import { About, Education, Experience, Pinned, Projects } from "@/components/Sections";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <ProfileCard />
      <About />
      <Pinned />
      <Experience />
      <Education />
      <Activity />
      <Projects />
      <Skills />
    </>
  );
}
