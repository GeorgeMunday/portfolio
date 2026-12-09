import Activity from "@/components/Activity";
import ActivityInsights from "@/components/ActivityInsights";

export const metadata = { title: "Activity" };

export default function Page() {
  return (
    <>
      <ActivityInsights />
      <Activity expanded />
    </>
  );
}
