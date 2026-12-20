export default function PageHeroImage({image,alt}:{image:string;alt:string}) {
  const src = image.startsWith("https://images.unsplash.com/")
    ? image
    : image;
  return (
    <div className="page-hero-visual">
      <img src={src} alt={alt} />
    </div>
  );
}
