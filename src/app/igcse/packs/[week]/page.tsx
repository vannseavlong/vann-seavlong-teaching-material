import { coverMetadata, coverParams, PackCover } from "@/components/packs/PackRoutes";

type Props = { params: Promise<{ week: string }> };

export const generateStaticParams = () => coverParams("igcse");
export const generateMetadata = (props: Props) => coverMetadata("igcse", props);

export default function Page(props: Props) {
  return <PackCover course="igcse" {...props} />;
}
