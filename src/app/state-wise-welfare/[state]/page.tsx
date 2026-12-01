import { redirect } from "next/navigation";
import { getAllWelfareStates } from "@/lib/welfareStore";

type Props = { params: Promise<{ state: string }> };

export async function generateStaticParams() {
  const states = getAllWelfareStates();
  return states.map((s) => ({ state: s.slug }));
}

export default async function StateWiseWelfareDetailRedirect({ params }: Props) {
  const { state: slug } = await params;
  redirect(`/welfare/${slug}`);
}
