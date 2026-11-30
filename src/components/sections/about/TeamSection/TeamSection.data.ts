import { asset } from "@/src/lib/assets";

export const teamData = {
  eyebrow: "MEET THE TEAM",
  before: "The people",
  highlight: "who listen first",
  description:
    "Every AURALYX practitioner is trained across our full range of Korean and Japanese technologies, and our signature protocols, HydraGlass™ included, are performed by all of them. Your treatment is never limited by who you see. What you will notice is what each of them is drawn to.",
  image: asset("/assets/auralyx/about/auralyx-about.jpg"), // Replace with your image
};

export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  description: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Anya",
    designation: "Senior Aesthetic Practitioner",
    description:
      "Anya believes the treatment is only half the result. She is drawn to microneedling and the precision it takes to do it beautifully, and she has a real fondness for congested skin, the kind that needs proper extraction work before anything else can be built on top of it. Clearing acne and blackheads is, in her words, the satisfying part. What follows is the aftercare journey she maps out around it, exactly what your skin needs in the days and weeks afterwards. Clients tend to leave her room understanding their own skin properly, often for the first time.",
    image: asset("/assets/auralyx/team/doc-1.jpg"),
  },
  {
    id: 2,
    name: "Mira",
    designation: "Senior Aesthetic Practitioner",
    description:
      "Mira is at her best with lifting and tightening technologies, HIFU above all. She has a particular eye for body transformation, designing considered programmes for clients working through stubborn areas or changes in skin firmness, including after pregnancy. She plans in phases rather than single sessions, which is why her results tend to hold.",
    image: asset("/assets/auralyx/team/doc-2.jpg"),
  },
  {
    id: 3,
    name: "Bianca",
    designation: "Senior Aesthetic Practitioner",
    description:
      "Bianca works at the level the eye cannot see. She is drawn to regenerative aesthetics, to polynucleotides (PDRN) and exosomes, and to the AI 4D analysis that shows what skin is actually doing beneath the surface. She thinks in months rather than appointments, which tends to suit clients who want a result that holds rather than a result that arrives quickly. ",
    image: asset("/assets/auralyx/team/doc-3.jpg"),
  },
  {
    id: 4,
    name: "Hana",
    designation: "Senior Aesthetic Practitioner",
    description:
      "Hana builds the plan around the person in front of her before she settles on a single setting. She is drawn to laser resurfacing and pigment work, to the glass skin protocols, and to reading the AI 4D analysis closely enough that nothing is left to assumption. Clients talk about her lightness of touch and about how completely the plan was theirs.",
    image: asset("/assets/auralyx/team/doc-4.jpg"),
  },
  {
    id: 5,
    name: "Dr. Ines",
    designation: "Medical Director",
    description:
      "Dr Ines leads the clinical side of AURALYX. She came to aesthetics from dentistry, which sounds like a departure and is in fact an advantage. Dental training studies the anatomy of the face as its core subject, the nerves, the muscles, the blood vessels and the bone beneath them, and then works with that anatomy every day, in millimetres, under local anaesthetic. Injecting accurately and safely in the most delicate areas of the face is not a skill she added to her practice later. It is the one she trained in from the beginning.Her manner is quiet and exact. She explains what she is doing and why before she does it, and she treats symmetry as something measured rather than judged by eye. Clients who see her for polynucleotides tend to say the same thing afterwards, that they barely felt it.",
    image: asset("/assets/auralyx/team/doc-5.jpg"),
  },
  {
    id: 6,
    name: "Dr. Amara",
    designation: "Aesthetic Doctor",
    description:
      "With more than 15 years of experience in aesthetic medicine and injectables, Dr Amara takes a considered, holistic approach to facial aesthetics.Every treatment begins with a detailed assessment of the face as a whole evaluating proportion, balance and symmetry before deciding what, if anything, should be treated. Her approach is precise and measured, with the aim of enhancing the features rather than changing them.Specialising in refined jawline definition, cheek contouring and lip enhancement, Dr Amara is known for results that feel balanced, natural and distinctly individual.Her philosophy is simple: subtle, sophisticated and never overdone. Every treatment is performed with precision, a light touch and meticulous attention to patient comfort.",
    image: asset("/assets/auralyx/team/doc-6.jpg"),
  },
  {
    id: 7,
    name: "Bella",
    designation: "Front of House",
    description:
      "With a genuine passion for aesthetics and a natural ability to connect with people, Bella plays an important role in creating the AURALYX experience. Managing our front of house, she oversees the daily operations of the clinic, ensuring everything runs efficiently while maintaining the highest standards of client care. Her interest in skincare and the latest aesthetic technologies allows her to guide clients through our treatments and answer their questions with confidence. Bella takes pride in creating a welcoming atmosphere, paying attention to the smallest details and ensuring every client enjoys a personalised experience from start to finish.",
    image: asset("/assets/auralyx/team/doc-7.jpg"),
  },
  {
    id: 8,
    name: "Elena",
    designation: "Front of House",
    description:
      "Elena brings a warm welcome and a passion for skincare and aesthetics to her role at AURALYX. As part of our front of house team, she helps clients feel comfortable and cared for from the moment they arrive. From arranging appointments to answering questions about the clinic, she is here to make every visit smooth and enjoyable. She loves learning about our treatments and seeing the confidence clients gain throughout their journey. For Elena, the most rewarding part is building relationships and making every client feel welcome.",
    image: asset("/assets/auralyx/team/doc-8.jpg"),
  },
  {
    id: 9,
    name: "Helena",
    designation: "Clinic Manager",
    description:
      "Helena is a visionary in the field of skincare, focusing on innovative techniques that go beyond the visible. She explores the potential of advanced materials like polynucleotides and exosomes, utilizing cutting-edge AI technology to analyze skin health deeply. Her approach is long-term, prioritizing sustainable results over quick fixes, appealing to clients who value lasting improvements.",
    image: asset("/assets/auralyx/team/doc-9.jpg"),
  },
];
