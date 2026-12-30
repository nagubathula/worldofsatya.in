import Tracker from "@/components/tracker/Tracker";

// Private: the page holds no data until its owner signs in, and it stays out of
// search results, the sitemap and the menu.
export const metadata = {
  title: "Application tracker",
  description: "Private page.",
  robots: { index: false, follow: false },
};

export default function TrackerPage() {
  return (
    <main className="relative z-10 mx-auto min-h-screen w-full max-w-6xl px-4 pb-24 pt-24 sm:px-8 sm:pt-28">
      <Tracker />
    </main>
  );
}
