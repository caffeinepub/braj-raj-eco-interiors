import { ASSETS } from '@/lib/assets';

export default function WorkGallery() {
  const galleryImages = [
    { src: ASSETS.workGallery1, alt: 'Rustic eco interior room with natural mud plaster' },
    { src: ASSETS.workGallery2, alt: 'Wide angle view of eco-friendly plastered room' },
    { src: ASSETS.workGallery3, alt: 'Close-up of handcrafted mud wall texture' },
    { src: ASSETS.workGallery4, alt: 'Detailed view of traditional plaster work' },
    { src: ASSETS.workGallery5, alt: 'Peaceful ashram interior with earthy tones' },
    { src: ASSETS.workGallery6, alt: 'Natural plaster corner detail with soft lighting' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {galleryImages.map((image, index) => (
        <div
          key={index}
          className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border/40 bg-muted"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
