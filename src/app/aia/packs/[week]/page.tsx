import { coverMetadata, coverParams, PackCover } from "@/components/packs/PackRoutes";

type Props = { params: Promise<{ week: string }> };

export const generateStaticParams = () => coverParams("aia-g6");
export const generateMetadata = (props: Props) => coverMetadata("aia-g6", props);

export default function Page(props: Props) {
  return <PackCover course="aia-g6" {...props} />;
}
