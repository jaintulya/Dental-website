import { notFound } from "next/navigation";
import { meta } from "@/studio/meta";
import Page from "../experience";
import { pages } from "../sections";
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(pages).map((section) => ({ section }));
type Props = { params: Promise<{ section: string }> };
async function read({ params }: Props) {
  const { section } = await params;
  if (!Object.hasOwn(pages, section)) notFound();
  return section as keyof typeof pages;
}
export async function generateMetadata(props: Props) {
  const section = await read(props);
  return meta("wedding-photography", pages[section][0], "/" + section);
}
export default async function Section(props: Props) {
  return <Page section={await read(props)} />;
}
