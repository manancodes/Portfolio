import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/content";
import Cover from "@/components/Cover";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function study({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await study(props);
  return {
    title: p.name + " — " + p.category,
    description: p.summary,
    alternates: { canonical: "/work/" + p.slug },
  };
}
export default async function Case(props: Props) {
  const p = await study(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap study">
      <Link href={"/#" + p.slug}>
        <ArrowLeft />
        Selected work
      </Link>
      <div className="lead">
        <div>
          <small>{p.category}</small>
          <h1>{p.name}</h1>
          <p>{p.summary}</p>
          <strong>{p.role}</strong>
        </div>
        <Cover index={projects.indexOf(p)} />
      </div>
      <div className="split">
        <aside>
          <h3>Technology</h3>
          <p>{p.stack}</p>
        </aside>
        <div>
          {p.sections.map(([heading, copy], i) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{copy}</p>
              {i === 0 && (
                <figure>
                  <figcaption>
                    {p.slug === "areela"
                      ? "Two data sources, one shared view"
                      : p.slug === "makro-pro"
                        ? "Assisted Sales workflow"
                        : "From machine to screen"}
                  </figcaption>
                  <ol>
                    {p.flow.map((step, j) => (
                      <li key={step}>
                        {step}
                        {j < p.flow.length - 1 && (
                          <ArrowRight
                            aria-hidden
                            className={
                              p.slug === "areela" && j >= 2 ? "reverse" : ""
                            }
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </figure>
              )}
            </section>
          ))}
        </div>
      </div>
      <Link className="heading" href={"/work/" + next.slug}>
        <small>Next case study</small>
        <h2>
          {next.name} <ArrowRight />
        </h2>
      </Link>
    </article>
  );
}
