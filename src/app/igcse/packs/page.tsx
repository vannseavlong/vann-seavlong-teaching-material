import { PacksIndex, packsIndexMetadata } from "@/components/packs/PackRoutes";

export const metadata = packsIndexMetadata("igcse");

export default function Page() {
  return <PacksIndex course="igcse" />;
}
