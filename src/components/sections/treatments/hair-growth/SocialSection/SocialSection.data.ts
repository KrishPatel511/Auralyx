import { asset } from "@/src/lib/assets";
import type { SocialPost, SocialProfile } from "./types";

export const socialSectionData = {
  eyebrow: "EXPERIENCE AURALYX",
  heading: {
    before: "Let’s",
    highlight: "Socialise",
  },
  description:
    "Follow our journey and experience the world of AURALYX through expert skincare insights, inspiring treatment transformations and exclusive behind-the-scenes moments.",
};

export const socialProfile: SocialProfile = {
  name: "AURALYX Clinic",
  handle: "@auralyx.clinic",
  avatar: `${asset("/assets/auralyx/team/avatar-a.jpg")}`,
  posts: "69",
  followers: "6.1K",
  href: "https://www.instagram.com/",
};

export const socialPosts: SocialPost[] = [
  {
    id: "post-01",
    type: "image",
    image: `${asset("/assets/auralyx/social/glow-1.jpg")}`,
    alt: "Glowing, healthy skin",
    href: "https://www.instagram.com/",
  },
  {
    id: "post-02",
    type: "image",
    image: `${asset("/assets/auralyx/social/glow-2.jpg")}`,
    alt: "Nourishing facial oil",
    href: "https://www.instagram.com/",
  },
  {
    id: "post-03",
    type: "image",
    image: `${asset("/assets/auralyx/social/glow-3.jpg")}`,
    alt: "Professional facial treatment",
    href: "https://www.instagram.com/",
  },
  {
    id: "post-04",
    type: "image",
    image: `${asset("/assets/auralyx/social/glow-4.jpg")}`,
    alt: "Radiant skin with moisturiser",
    href: "https://www.instagram.com/",
  },
  {
    id: "post-05",
    type: "image",
    image: `${asset("/assets/auralyx/social/glow-5.jpg")}`,
    alt: "Soft light on glowing skin",
    href: "https://www.instagram.com/",
  },
  {
    id: "post-06",
    type: "image",
    image: `${asset("/assets/auralyx/social/glow-6.jpg")}`,
    alt: "Skin rejuvenation treatment",
    href: "https://www.instagram.com/",
  },
];
