export interface VoterPersona {
  id: string
  name: string
  description: string
  demographics: {
    ageRange: string
    gender: string[]
    location: string[]
    income: string
    education: string[]
  }
  interests: string[]
  painPoints: string[]
  goals: string[]
  channels: string[]
  image: string
}

export interface RetargetingList {
  id: string
  name: string
  source: string
  size: number
  lastUpdated: string
  status: "active" | "paused" | "draft"
  description: string
  matchRate?: number
}

export interface AdCampaign {
  id: string
  name: string
  platform: string
  budget: number
  spent: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  cpc: number
  roi: number
  status: "active" | "paused" | "completed"
  startDate: string
  endDate: string
}

export const adData = {
  personas: [
    {
      id: "1",
      name: "Engaged Parents",
      description: "Parents concerned about education and family policies",
      demographics: {
        ageRange: "30-45",
        gender: ["Male", "Female"],
        location: ["Suburban areas", "Family neighborhoods"],
        income: "Middle to upper-middle class",
        education: ["College degree", "Graduate degree"],
      },
      interests: ["Education", "Family activities", "Community events", "Child safety"],
      painPoints: ["School quality", "Work-life balance", "Childcare costs", "Family safety"],
      goals: ["Better schools", "Family-friendly policies", "Safe neighborhoods"],
      channels: ["Facebook", "Instagram", "Local news sites", "School newsletters"],
      image: "/parent-with-children.png",
    },
    {
      id: "2",
      name: "Young Professionals",
      description: "Career-focused individuals concerned about economic opportunities",
      demographics: {
        ageRange: "25-35",
        gender: ["Male", "Female", "Non-binary"],
        location: ["Urban areas", "Tech hubs"],
        income: "Middle to high income",
        education: ["College degree", "Graduate degree"],
      },
      interests: ["Career development", "Technology", "Urban development", "Networking"],
      painPoints: ["Housing costs", "Student debt", "Work opportunities", "Transportation"],
      goals: ["Career growth", "Affordable housing", "Student loan relief"],
      channels: ["LinkedIn", "Twitter", "Tech news sites", "Professional networks"],
      image: "/young-professional.png",
    },
    {
      id: "3",
      name: "Senior Voters",
      description: "Older voters concerned about healthcare and retirement security",
      demographics: {
        ageRange: "65+",
        gender: ["Male", "Female"],
        location: ["Retirement communities", "Suburban areas"],
        income: "Fixed income, retirement savings",
        education: ["Varied"],
      },
      interests: ["Healthcare", "Social security", "Community services", "Local news"],
      painPoints: ["Healthcare costs", "Fixed income challenges", "Safety concerns"],
      goals: ["Healthcare access", "Retirement security", "Community services"],
      channels: ["Facebook", "Local newspapers", "TV news", "Community centers"],
      image: "/thoughtful-senior.png",
    },
  ] as VoterPersona[],

  retargetingLists: [
    {
      id: "1",
      name: "Website Visitors",
      source: "Campaign website",
      size: 15420,
      lastUpdated: "2023-06-09",
      status: "active",
      description: "People who visited the campaign website in the last 30 days",
      matchRate: 78,
    },
    {
      id: "2",
      name: "Donation Page Abandoners",
      source: "Donation page",
      size: 3245,
      lastUpdated: "2023-06-10",
      status: "active",
      description: "People who visited the donation page but did not complete a donation",
      matchRate: 82,
    },
    {
      id: "3",
      name: "Event Attendees",
      source: "Event registration system",
      size: 2150,
      lastUpdated: "2023-06-08",
      status: "active",
      description: "People who registered for or attended campaign events",
      matchRate: 91,
    },
    {
      id: "4",
      name: "Email Subscribers",
      source: "Email marketing platform",
      size: 8750,
      lastUpdated: "2023-06-10",
      status: "active",
      description: "People who subscribed to campaign emails",
      matchRate: 85,
    },
    {
      id: "5",
      name: "Volunteer Database",
      source: "Volunteer management system",
      size: 1250,
      lastUpdated: "2023-06-07",
      status: "active",
      description: "Current and past campaign volunteers",
      matchRate: 94,
    },
  ] as RetargetingList[],

  campaigns: [
    {
      id: "1",
      name: "Facebook Awareness Campaign",
      platform: "Facebook",
      budget: 5000,
      spent: 3250,
      impressions: 450000,
      clicks: 12500,
      conversions: 850,
      ctr: 2.78,
      cpc: 0.26,
      roi: 3.2,
      status: "active",
      startDate: "2023-05-15",
      endDate: "2023-06-15",
    },
    {
      id: "2",
      name: "Google Search Campaign",
      platform: "Google",
      budget: 3500,
      spent: 2800,
      impressions: 125000,
      clicks: 8200,
      conversions: 410,
      ctr: 6.56,
      cpc: 0.34,
      roi: 2.8,
      status: "active",
      startDate: "2023-05-20",
      endDate: "2023-06-20",
    },
    {
      id: "3",
      name: "Instagram Youth Outreach",
      platform: "Instagram",
      budget: 2500,
      spent: 1800,
      impressions: 210000,
      clicks: 9500,
      conversions: 320,
      ctr: 4.52,
      cpc: 0.19,
      roi: 3.5,
      status: "active",
      startDate: "2023-05-25",
      endDate: "2023-06-25",
    },
    {
      id: "4",
      name: "LinkedIn Professional Network",
      platform: "LinkedIn",
      budget: 2000,
      spent: 1950,
      impressions: 85000,
      clicks: 3200,
      conversions: 180,
      ctr: 3.76,
      cpc: 0.61,
      roi: 2.2,
      status: "completed",
      startDate: "2023-05-01",
      endDate: "2023-05-31",
    },
    {
      id: "5",
      name: "YouTube Video Campaign",
      platform: "YouTube",
      budget: 4000,
      spent: 1200,
      impressions: 95000,
      clicks: 4800,
      conversions: 210,
      ctr: 5.05,
      cpc: 0.25,
      roi: 4.1,
      status: "active",
      startDate: "2023-06-01",
      endDate: "2023-07-01",
    },
  ] as AdCampaign[],
}
