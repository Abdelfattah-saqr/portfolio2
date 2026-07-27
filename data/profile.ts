export type Profile = {
  fullName: string;
  title: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  profileImage: string;
  resume: string;
};

export const profile: Profile = {
  fullName: "Abdel Fattah Adel Saqr",
  title: "IT Support Engineer | Help Desk Specialist | System Administrator",
  headline:
    "Passionate IT professional focused on Windows administration, Active Directory, networking, Microsoft 365, and delivering exceptional technical support.",
  location: "Egypt",
  email: "abdelfattah_adel_saqr@outlook.com",
  phone: "+20 1026610845",
  linkedin: "https://www.linkedin.com/in/abdelfattah-sakr-49a327373",
  github: "https://github.com/Abdelfattah-saqr",
  profileImage: "/profile.jpg",
  resume: "/cv.pdf",
};

export const seoContent = {
  title: "Abdel Fattah Adel Saqr | IT Support Engineer | Help Desk Specialist",
  description:
    "Professional portfolio for Abdel Fattah Adel Saqr, an IT Support Engineer focused on Windows administration, Active Directory, networking, Microsoft 365, and technical support.",
  keywords: [
    "IT Support Engineer Egypt",
    "Help Desk Engineer",
    "Windows Administrator",
    "System Administrator",
    "Active Directory Engineer",
    "Microsoft 365 Support",
    "Networking Engineer",
    "IT Infrastructure",
  ],
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  jobTitle: profile.title,
  description: profile.headline,
  email: profile.email,
  telephone: profile.phone,
  url: profile.linkedin,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'EG',
    addressRegion: 'Egypt',
  },
  sameAs: [profile.linkedin],
};
