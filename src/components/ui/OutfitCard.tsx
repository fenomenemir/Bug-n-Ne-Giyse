import { Star, Heart, Bookmark } from 'lucide-react';

interface OutfitProps {
  outfit: {
    id: string;
    user: string;
    title: string;
    image: string;
    score: number;
    category: string;
  };
  key?: string | number; // Added to satisfy TS
}

export default function OutfitCardItem({ outfit }: OutfitProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 mb-6">
      <div className="p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-primary font-bold">
          {outfit.user[0].toUpperCase()}
        </div>
        <span className="font-semibold text-sm">{outfit.user}</span>
      </div>
      <img src={outfit.image} alt={outfit.title} className="w-full h-80 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{outfit.title}</h3>
        <p className="text-slate-500 text-sm mb-3">{outfit.category}</p>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1 text-accent font-bold">
            <Star size={18} fill="currentColor" />
            {outfit.score}
          </div>
          <div className="flex gap-2">
            <button className="text-slate-400 hover:text-secondary"><Heart size={22} /></button>
            <button className="text-slate-400 hover:text-primary"><Bookmark size={22} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
