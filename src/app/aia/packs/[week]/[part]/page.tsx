import { PackPart, partMetadata, partParams } from "@/components/packs/PackRoutes";

type Props = { params: Promise<{ week: string; part: string }> };

export const generateStaticParams = () => partParams("aia-g6");
export const generateMetadata = (props: Props) => partMetadata("aia-g6", props);

export default function Page(props: Props) {
  return <PackPart course="aia-g6" {...props} />;
}
