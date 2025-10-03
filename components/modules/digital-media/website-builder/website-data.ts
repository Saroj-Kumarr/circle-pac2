export interface WebsiteSection {
  id: string
  type: string
  title: string
  content: string
  active: boolean
  imageUrl?: string
  buttonText?: string
  buttonUrl?: string
  backgroundColor?: string
  textColor?: string
  alignment?: "left" | "center" | "right"
  items?: {
    title: string
    description: string
    icon?: string
  }[]
}

export const websiteSections = [
  {
    id: "hero-template",
    type: "hero",
    title: "Hero Section",
    content: "Join our campaign for a better tomorrow",
    active: false,
    imageUrl: "/campaign-rally.png",
    buttonText: "Join Us",
    buttonUrl: "#join",
    backgroundColor: "#ffffff",
    textColor: "#000000",
    alignment: "center" as const,
  },
  {
    id: "bio-template",
    type: "bio",
    title: "Candidate Bio",
    content: "Learn about our candidate's background and vision for the future.",
    active: false,
    imageUrl: "/political-candidate-portrait.png",
    backgroundColor: "#f8f9fa",
    textColor: "#000000",
    alignment: "left" as const,
  },
  {
    id: "issues-template",
    type: "issues",
    title: "Key Issues",
    content: "Our stance on the most important issues facing our community.",
    active: false,
    backgroundColor: "#ffffff",
    textColor: "#000000",
    items: [
      {
        title: "Economy",
        description: "Creating jobs and supporting local businesses",
        icon: "dollar-sign",
      },
      {
        title: "Education",
        description: "Investing in our schools and teachers",
        icon: "book",
      },
      {
        title: "Healthcare",
        description: "Ensuring affordable healthcare for all",
        icon: "heart",
      },
    ],
  },
  {
    id: "donate-template",
    type: "donate",
    title: "Donate Section",
    content: "Support our campaign with a donation today.",
    active: false,
    buttonText: "Donate Now",
    buttonUrl: "#donate",
    backgroundColor: "#f8f9fa",
    textColor: "#000000",
    alignment: "center" as const,
  },
  {
    id: "events-template",
    type: "events",
    title: "Upcoming Events",
    content: "Join us at these upcoming campaign events.",
    active: false,
    backgroundColor: "#ffffff",
    textColor: "#000000",
    items: [
      {
        title: "Town Hall Meeting",
        description: "June 15, 2023 at 7:00 PM - Community Center",
      },
      {
        title: "Campaign Rally",
        description: "June 22, 2023 at 3:00 PM - City Park",
      },
      {
        title: "Fundraising Dinner",
        description: "July 1, 2023 at 6:30 PM - Grand Hotel",
      },
    ],
  },
  {
    id: "testimonials-template",
    type: "testimonials",
    title: "Endorsements",
    content: "See what community leaders are saying about our campaign.",
    active: false,
    backgroundColor: "#f8f9fa",
    textColor: "#000000",
    items: [
      {
        title: "Mayor Johnson",
        description: "A true leader with integrity and vision.",
      },
      {
        title: "Dr. Williams, Education Board",
        description: "Committed to improving our education system.",
      },
      {
        title: "Business Leader Sarah Chen",
        description: "Understands what our local economy needs to thrive.",
      },
    ],
  },
  {
    id: "contact-template",
    type: "contact",
    title: "Contact Us",
    content: "Get in touch with our campaign team.",
    active: false,
    backgroundColor: "#ffffff",
    textColor: "#000000",
    alignment: "center" as const,
  },
]
