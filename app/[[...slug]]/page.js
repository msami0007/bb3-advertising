import { notFound } from "next/navigation";
import pages from "../../content/pages.json";

const byPath = Object.fromEntries(Object.values(pages).map(p => [p.path, p]));
const pathOf = slug => "/" + (slug || []).join("/") + (slug?.length ? "/" : "");

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(pages).map(p => ({ slug: p.path === "/" ? [] : p.path.slice(1, -1).split("/") }));

export async function generateMetadata({ params }) {
  const p = byPath[pathOf((await params).slug)];
  if (!p) return {};
  return { title: p.title, description: p.description, openGraph: { title: p.title, description: p.description } };
}

const moments = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default async function Page({ params }) {
  const p = byPath[pathOf((await params).slug)];
  if (!p) notFound();
  return (
    <>
      {p.moments && <script dangerouslySetInnerHTML={{ __html: moments }} />}
      <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: p.body }} />
    </>
  );
}
