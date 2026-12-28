import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "About the Real Estate Website Demo | ElixCode",
  "Learn about ElixCode's real estate website concept, featuring illustrative listings and agency layouts. Contact ElixCode to discuss a property website project.",
  "/about"
);

export default function AboutPage() {
  return (
    <div className="py-[--sectionY]">
      <div className="mx-auto max-w-[--container] px-4"><div className="section-panel prose">
        <h1>About this real estate website demo</h1>
        <p>
          This ElixCode website concept demonstrates a property brochure layout with image carousels, sample listings, neighbourhood content and contact sections.
          Estate Elixflare is the illustrative agency brand used in this design; its listings, prices, testimonials and agency claims are demonstration content.
        </p>
        <p>
          ElixCode develops websites and software from Sandton, South Africa, with remote delivery across Africa.
          {" "}<a href="https://elixcode.com/quote?service=website-design">Request a real estate website project quote.</a>
        </p>
      </div></div>
    </div>
  );
}
