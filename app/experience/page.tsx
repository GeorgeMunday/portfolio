import Timeline from "@/components/Timeline";
import Skills from "@/components/Skills";

export const metadata = { title: "Experience" };

export default function Page() {
  return (
    <>
      <Timeline />
      <Skills expanded />
    </>
  );
}
