import { notFound } from "next/navigation";
import { meta } from "@/studio/meta";
import { entries } from "../../data";
import Page from "../../experience";
export const dynamicParams = false;
export const generateStaticParams = () => entries.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = entries.find((x) => x.slug === slug);
  if (!item) notFound();
  return meta("wedding-photography", item.name, "/stories/" + slug);
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const index = entries.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  return <Page detail={index} />;
}
