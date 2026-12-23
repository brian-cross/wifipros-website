import type { CitySlug } from "./cities";

/** Places reviews come from that aren't in `cities` (no city page). */
export type ReviewCitySlug = CitySlug | "leduc-county" | "beaver-county";

export type ServiceSlug =
  | "ubiquiti-network-design-installation"
  | "unifi-protect-camera-installation"
  | "rural-acreage-internet-wifi-edmonton-area";

export interface Review {
  id: string;
  /** Full name as shown on Google. Don't render; use displayName. */
  name: string;
  displayName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Approximate, YYYY-MM */
  date: string;
  city: ReviewCitySlug;
  services: ServiceSlug[];
  /** Verbatim passage from fullText */
  excerpt: string;
  /** Verbatim review. Reference only; don't render. */
  fullText: string;
  featured: boolean;
}

export const reviews: Review[] = [
  {
    id: "rebecca-harrison",
    name: "Rebecca Harrison",
    displayName: "Rebecca",
    rating: 5,
    date: "2026-12",
    city: "edmonton",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "Phone in the morning and they were able to come out in the late afternoon of the same day. Service was amazing and professional.",
    fullText:
      "Phone in the morning and they were able to come out in the late afternoon of the same day. Service was amazing and professional.",
    featured: false,
  },
  {
    id: "cory-keith",
    name: "Cory Keith",
    displayName: "Cory",
    rating: 5,
    date: "2026-11",
    city: "edmonton",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "I highly recommend Brian from Wi-Fi Pros. Knowledgeable, friendly service.",
    fullText:
      "I highly recommend Brian from Wi-Fi Pros. Knowledgeable, friendly service. Installed ethernet switch to expand my wired internet connections for my home’s network.",
    featured: false,
  },
  {
    id: "matthew-butcher",
    name: "Matthew Butcher",
    displayName: "Matthew",
    rating: 5,
    date: "2026-11",
    city: "edmonton",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "Very knowledgable and excellent professional service. His rates were very reasonable.",
    fullText:
      "Very knowledgable and excellent professional service. His rates were very reasonable. I would recommend Brian to anyone looking to install a Ubiquity network in their home.",
    featured: false,
  },
  {
    id: "eddie-attridge",
    name: "Eddie Attridge",
    displayName: "Eddie",
    rating: 5,
    date: "2026-10",
    city: "sherwood-park",
    services: ["rural-acreage-internet-wifi-edmonton-area"],
    excerpt:
      "he had a solution to get internet out to my back barns. A week later it was installed and works as expected. Great guy and does clean professional work.",
    fullText:
      "I’ll be recommending wifi pros to my clients if they need any network solutions. I emailed Brian and he replied quickly and we set up a date for him to come and take a look and he had a solution to get internet out to my back barns. A week later it was installed and works as expected. Great guy and does clean professional work.",
    featured: true,
  },
  {
    id: "uzair-ali",
    name: "Uzair Ali",
    displayName: "Uzair",
    rating: 5,
    date: "2026-10",
    city: "edmonton",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "He left no trace of his work behind - everything was cleaned and the routing of the cables was done in a perfect manner.",
    fullText:
      "Brian is great. From my first contact with him to seeing the end result I could not be more satisfied. Although I wasn't physically present at the install location - Brian took care of everything and was able to install cable for 2 access points both on the first and second floor in a way that is commendable. He left no trace of his work behind - everything was cleaned and the routing of the cables was done in a perfect manner. I was able to connect and install my hardware the following day and everything worked perfectly. I recommend Brian and Wi-Fi pros for any network related work.",
    featured: true,
  },
  {
    id: "heather-hawley",
    name: "Heather Hawley",
    displayName: "Heather",
    rating: 5,
    date: "2026-09",
    city: "leduc-county",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "He was very responsive, answered all our questions very patiently, and the work was done in a very neat and tidy manner.",
    fullText:
      "Brian did a wonderful job installing a wireless access point system for the Internet in our home. He was very responsive, answered all our questions very patiently, and the work was done in a very neat and tidy manner. I would not hesitate to recommend Brian!",
    featured: false,
  },
  {
    id: "kevin-mulligan",
    name: "Kevin Mulligan",
    displayName: "Kevin",
    rating: 5,
    date: "2026-08",
    city: "sherwood-park",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "Fair and transparent pricing, excellent communication, and extremely quick turnaround that was faster than originally quoted.",
    fullText:
      "Brian was fantastic at helping set up my home network. Fair and transparent pricing, excellent communication, and extremely quick turnaround that was faster than originally quoted. Would recommend to anyone looking to improve their home internet situation!",
    featured: false,
  },
  {
    id: "richard-tiffany-houle",
    name: "Richard & Tiffany Houle",
    displayName: "Richard & Tiffany",
    rating: 5,
    date: "2026-07",
    city: "sherwood-park",
    services: ["ubiquiti-network-design-installation"],
    excerpt:
      "He solved our Wifi issues and years of frustration with poor connection in our 2 storey home in Sherwood Park.",
    fullText:
      "We would highly recommend Brian! He solved our Wifi issues and years of frustration with poor connection in our 2 storey home in Sherwood Park. He is knowledgeable about equipment and has years of experience in the telecommunications industry. We had given up on Rogers and Telus and then were able to get fibre optic through Northern Lights Fibre. Even the fibre didn’t fix our poor connection throughout the house. Brian was able to troubleshoot and recommended a solution. His costs are reasonable for the work he does and worth the investment in having reliable service (above and beyond what Rogers and Telus can provide)",
    featured: true,
  },
  {
    id: "tarek-oudeh",
    name: "Tarek Oudeh",
    displayName: "Tarek",
    rating: 5,
    date: "2026-07",
    city: "edmonton",
    services: [
      "ubiquiti-network-design-installation",
      "unifi-protect-camera-installation",
    ],
    excerpt:
      "Brian did an amazing work for my new house… a 109% recommendation for his work",
    fullText:
      "Brian did an amazing work for my new house… a 109% recommendation for his work",
    featured: false,
  },
  {
    id: "bill-french",
    name: "Bill French",
    displayName: "Bill",
    rating: 5,
    date: "2026-07",
    city: "beaver-county",
    services: [
      "ubiquiti-network-design-installation",
      "rural-acreage-internet-wifi-edmonton-area",
    ],
    excerpt: "Listens, knows his stuff, efficient",
    fullText: "Listens, knows his stuff, efficient and easy yo work with.",
    featured: false,
  },
];
