// Put your real images in this folder, then import them here.
// Example:  import hero from './hero.jpg';   then   hero: hero,
// Anything left as null shows a neat placeholder block, so the site never breaks.

import HeroImage from "../images/home.jpg";
import KitovuHospital from "../images/kitovu.jpg";
import Preplan from "../images/preplan.jpg";

const images = {
  logo: null, // transparent PNG with white text (sits on the dark green header)
  hero: HeroImage,
  about: KitovuHospital,
  preplan: Preplan,
  gallery: [null, null, null],
  map: null,
};

export default images;
