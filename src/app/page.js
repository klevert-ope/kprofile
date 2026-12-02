import { site } from "@/lib/site";

export const metadata = {
  title: { absolute: "Klevert Opee" },
  description: site.description,
};

export default function Home() {
  return (
    <main className="profile">
      <p className="introduction">
        I’m Klevert Opee. I collect questions, follow unlikely connections, and
        enjoy the moment something familiar starts to look new.
      </p>
    </main>
  );
}
