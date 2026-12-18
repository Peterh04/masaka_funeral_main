// Fallback guides, used until the API is connected (or if it fails).
// Expected API shape per guide: { id, slug, title, image }

import Plan1 from "../assets/images/plan1.jpg";
import Counsel from "../assets/images/counsel.jpg";
import Package from "../assets/images/package.jpg";
const guides = [
  {
    id: 1,
    slug: "how-to-plan-a-funeral-in-uganda",
    title: "How to plan a funeral in Uganda",
    image: Plan1,
  },
  {
    id: 2,
    slug: "what-to-do-after-a-death",
    title: "What to do immediately after a death",
    image: Counsel,
  },
  {
    id: 3,
    slug: "funeral-costs-in-uganda",
    title: "Funeral costs: planning within your budget",
    image: Package,
  },
];

export default guides;
