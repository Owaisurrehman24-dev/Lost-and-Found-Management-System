import { useState } from 'react';
import {
  Backpack,
  KeyRound,
  Smartphone,
  Wallet,
  Shirt,
  Glasses,
  FileText,
  PawPrint,
  Package,
} from 'lucide-react';

const CATEGORY_ICONS = {
  'Bags & Backpacks': Backpack,
  Keys: KeyRound,
  Electronics: Smartphone,
  'Wallets & Cards': Wallet,
  'Clothing & Accessories': Shirt,
  Eyewear: Glasses,
  Documents: FileText,
  Pets: PawPrint,
};

// Shows the item photo. If there is no photo (or it fails to load) it shows a
// friendly placeholder with an icon for the category.
export default function ItemImage({ src, alt, category, className = '', iconSize = 'h-12 w-12' }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
  }

  const Icon = CATEGORY_ICONS[category] || Package;
  return (
    <div
      role="img"
      aria-label={`${alt} (no photo)`}
      className={`flex items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200 text-brand-500 ${className}`}
    >
      <Icon className={iconSize} strokeWidth={1.5} />
    </div>
  );
}
