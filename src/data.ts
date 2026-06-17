export interface Skill {
  name: string;
  category: "digital" | "psychology" | "common";
  description: string;
}

export interface Education {
  degree: string;
  field: string;
  institutionPlaceholder: string;
  duration: string;
  description: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  totalExperience: string;
  description: string;
  highlights: string[];
}

export interface ContactLink {
  platform: string;
  label: string;
  url: string;
  color: string;
  hoverColor: string;
}

export const trishaProfileData = {
  personal: {
    fullName: "Trisha Paul",
    title: "Internet Presence Executive",
    currentCompany: "Kariwala Industries Ltd",
    experienceDuration: "1 year 4 months",
    location: "Kolkata, India",
    email: "trishapaul847@gmail.com",
    aboutIntro: "I am Trisha Paul, currently working as an Internet Presence Executive at Kariwala Industries Ltd. I have an academic background in Psychology and Industrial Psychology, which helps me understand people, communication, workplace behavior, and digital presence with more depth.",
    detailedAbout: "By bridging the gap between human behavior and digital landscapes, I craft online presences that are not only visible but resonate deeply with audiences. My academic roots in B.Sc. in Psychology and M.Sc. in Industrial Psychology provide a rich foundation for understanding target group attitudes, workplace dynamics, and employer branding. Today, I apply these insights to elevate Kariwala Industries Ltd's digital communication, coordinating content, and establishing a professional, high-trust brand identity across the global digital sphere.",
  },
  whatIDo: [
    {
      title: "Internet Presence & Brand Support",
      description: "Directing public brand strategies to establish Kariwala Industries Ltd as an industry leader, maintaining high integrity across online channels.",
      iconName: "Globe",
    },
    {
      title: "Online Visibility & Discovery",
      description: "Optimizing platforms to ensure top visibility, facilitating organic communication and searchability in professional networks.",
      iconName: "Search",
    },
    {
      title: "Content Coordination",
      description: "Streamlining copy, media, calendars, and digital announcements to deliver a coherent and highly professional corporate tone.",
      iconName: "FileText",
    },
    {
      title: "Digital Communication & PR",
      description: "Nurturing virtual professional networks, crafting clean messages, and coordinating responses to cultivate a trustworthy online community.",
      iconName: "MessageSquare",
    },
    {
      title: "Psychological Insights for Web",
      description: "Reviewing content through the lens of human cognition and industrial behavior to optimize community reception and user engagement.",
      iconName: "Brain",
    }
  ],
  education: [
    {
      degree: "M.Sc. in Industrial Psychology",
      field: "Industrial & Organizational Psychology",
      institutionPlaceholder: "Postgraduate Studies",
      duration: "Completed Masters",
      description: "Focused on human behavior in technical and corporate environments, organizational communication, employer branding, workplace motivation, and personnel development."
    },
    {
      degree: "B.Sc. in Psychology",
      field: "General Psychology",
      institutionPlaceholder: "De-affiliated/Central University",
      duration: "Completed Bachelors",
      description: "Studied core human cognitive behavior, interpersonal communication, social dynamics, and research methodologies, establishing a robust basis for analyzing public interactions."
    }
  ] as Education[],
  experience: {
    role: "Internet Presence Executive",
    company: "Kariwala Industries Ltd",
    duration: "Present (1 Year 4 Months)",
    totalExperience: "1 Year 4 Months",
    description: "Spearheading online communications, branding efforts, profile optimization, and general web brand integrity for a highly-reputed manufacturer and exporter, coordinating digital media assets at corporate level.",
    highlights: [
      "Secured consistent corporate brand styling and voice across all key platforms and social networks.",
      "Optimized Google Knowledge graph indicators, local directories, and corporate listings to maximize online discoverability.",
      "Coordinated content calendars and publication channels, linking internal achievements to global target audiences.",
      "Applied cognitive and motivational behavioral frameworks of Industrial Psychology to make outreach content more personable and engaging."
    ]
  } as Experience,
  skills: [
    {
      name: "Social Media Management",
      category: "digital",
      description: "Managing, curation, and optimization of corporate and personal social media channels to amplify online reach and engagement."
    },
    {
      name: "SEO",
      category: "digital",
      description: "Implementing Search Engine Optimization strategies, keyword maps, and visibility structures to secure organic findability."
    },
    {
      name: "Meta Ads",
      category: "digital",
      description: "Designing and managing target-focused advertising campaigns across Facebook and Instagram platforms with optimized budgets."
    },
    {
      name: "YouTube Ads",
      category: "digital",
      description: "Creating high-performing, rich video campaign structures on YouTube, utilizing key audience metrics and retargeting methods."
    },
    {
      name: "SMM",
      category: "digital",
      description: "Formulating organic and paid Social Media Marketing goals, editorial pipelines, and modern audience acquisition plans."
    },
    {
      name: "Communication & Interpersonal Relationship",
      category: "psychology",
      description: "Applying industrial-organizational psychology frameworks to coordinate public-facing messages and build deep-trust professional networks."
    },
    {
      name: "Website Editing: Framer & WordPress",
      category: "common",
      description: "Updating and maintaining user interfaces across Framer and WordPress platforms with high attention to brand guidelines."
    },
    {
      name: "One Page Website Development",
      category: "common",
      description: "Synthesizing fast-loading, visually gorgeous, single-page landing layouts and digital portfolios for seamless accessibility."
    }
  ] as Skill[],
  socialLinks: [
    {
      platform: "Email",
      label: "trishapaul847@gmail.com",
      url: "mailto:trishapaul847@gmail.com",
      color: "from-pink-500 to-rose-600",
      hoverColor: "hover:shadow-pink-100",
    },
    {
      platform: "LinkedIn",
      label: "Trisha Paul",
      url: "https://www.linkedin.com/in/trisha-paul-1a635b2b5?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      color: "from-rose-500 to-pink-600",
      hoverColor: "hover:shadow-rose-100",
    }
  ] as ContactLink[],
};
