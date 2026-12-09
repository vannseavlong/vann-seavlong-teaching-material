import { PacksIndex, packsIndexMetadata } from "@/components/packs/PackRoutes";

export const metadata = packsIndexMetadata("aia-g6");

export default function Page() {
  return <PacksIndex course="aia-g6" />;
}
