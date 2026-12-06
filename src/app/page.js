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
        enjoy the moment something familiar starts to look{" "}
        <span className="quote-finish">
          new.
          <svg
            className="quote-mark"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M10 2c.8 5.1 2.9 7.2 8 8-5.1.8-7.2 2.9-8 8-.8-5.1-2.9-7.2-8-8 5.1-.8 7.2-2.9 8-8Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M19 15v6m-3-3h6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </p>
    </main>
  );
}
