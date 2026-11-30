import { EvidenceCardType } from "@/lib/types";
import EvidenceCard from "./EvidenceCard";

interface EvidenceCollectionProps {
  items: EvidenceCardType[];
}

const EvidenceCollection: React.FC<EvidenceCollectionProps> = ({ items }) => {
  const xml: React.ReactNode = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {items.map((item) => (
        <EvidenceCard item={item} key={item.id} />
      ))}
    </div>
  );
  return xml;
};

export default EvidenceCollection;
