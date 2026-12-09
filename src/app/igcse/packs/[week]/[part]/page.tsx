import { PackPart, partMetadata, partParams } from "@/components/packs/PackRoutes";

type Props = { params: Promise<{ week: string; part: string }> };

export const generateStaticParams = () => partParams("igcse");
export const generateMetadata = (props: Props) => partMetadata("igcse", props);

export default function Page(props: Props) {
  return <PackPart course="igcse" {...props} />;
}
