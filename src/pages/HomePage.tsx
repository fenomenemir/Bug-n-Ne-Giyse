import { mockOutfits } from '../lib/data';
import OutfitCardItem from '../components/ui/OutfitCard';

export default function HomePage() {
  return (
    <div className="p-4">
      {mockOutfits.map((outfit) => (
        <OutfitCardItem key={outfit.id} outfit={outfit} />
      ))}
    </div>
  );
}
