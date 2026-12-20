import {localImage} from "@/lib/assets";

export default function PageHeroImage({image,alt}:{image:string;alt:string}) {
  return <div className="page-hero-visual" aria-hidden="true">
    <img src={localImage(image)} alt={alt} />
  </div>;
}
