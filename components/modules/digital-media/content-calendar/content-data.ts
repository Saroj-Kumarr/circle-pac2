export interface ContentEvent {
  id: string
  title: string
  description: string
  type: "social" | "blog" | "email" | "press"
  platform?: "facebook" | "twitter" | "instagram" | "linkedin"
  date: string
  time: string
  status: "draft" | "scheduled" | "published"
  assignedTo?: string
  tags?: string[]
}

export const contentData = {
  events: [
    {
      id: "1",
      title: "Campaign Launch Announcement",
      description: "Official announcement of our campaign launch with key policy points",
      type: "social",
      platform: "facebook",
      date: new Date().toISOString(), // Today
      time: "09:00",
      status: "published",
      assignedTo: "Emma Wilson",
      tags: ["launch", "announcement"],
    },
    {
      id: "2",
      title: "Education Policy Blog Post",
      description: "Detailed article about our education reform proposals",
      type: "blog",
      date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(), // Tomorrow
      time: "10:00",
      status: "scheduled",
      assignedTo: "James Thompson",
      tags: ["education", "policy"],
    },
    {
      id: "3",
      title: "Town Hall Event Promotion",
      description: "Promotional post for upcoming town hall meeting",
      type: "social",
      platform: "twitter",
      date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(), // Day after tomorrow
      time: "14:30",
      status: "draft",
      assignedTo: "Emma Wilson",
      tags: ["event", "townhall"],
    },
    {
      id: "4",
      title: "Weekly Newsletter",
      description: "Update on campaign activities and upcoming events",
      type: "email",
      date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
      time: "08:00",
      status: "scheduled",
      assignedTo: "Michael Brown",
      tags: ["newsletter", "weekly"],
    },
    {
      id: "5",
      title: "Economic Plan Press Release",
      description: "Official press release detailing our economic plan",
      type: "press",
      date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
      time: "11:00",
      status: "draft",
      assignedTo: "Sarah Johnson",
      tags: ["economy", "press"],
    },
    {
      id: "6",
      title: "Volunteer Thank You Post",
      description: "Social media post thanking our volunteers",
      type: "social",
      platform: "instagram",
      date: new Date(new Date().setDate(new Date().getDate() + 4)).toISOString(),
      time: "15:00",
      status: "draft",
      assignedTo: "Emma Wilson",
      tags: ["volunteers", "thankyou"],
    },
    {
      id: "7",
      title: "Healthcare Policy Video",
      description: "Video explaining our healthcare policy proposals",
      type: "social",
      platform: "facebook",
      date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
      time: "13:00",
      status: "draft",
      assignedTo: "James Thompson",
      tags: ["healthcare", "video"],
    },
    {
      id: "8",
      title: "Fundraising Campaign Email",
      description: "Email to supporters for end-of-month fundraising push",
      type: "email",
      date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), // Yesterday
      time: "09:30",
      status: "published",
      assignedTo: "Michael Brown",
      tags: ["fundraising", "donation"],
    },
    {
      id: "9",
      title: "Monthly Policy Roundup",
      description: "Blog post summarizing our policy positions and updates",
      type: "blog",
      date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
      time: "10:00",
      status: "published",
      assignedTo: "Sarah Johnson",
      tags: ["policy", "monthly"],
    },
  ] as ContentEvent[],
}
