export type Survey = {
  id: string
  title: string
  description: string
  status: "draft" | "active" | "completed"
  createdAt: string
  updatedAt: string
  fields: any[]
  responses: number
  assignedAgents: number
  assignedAgentIds?: string[]
}

export type Agent = {
  id: string
  name: string
  email: string
  region: string
  avatar: string
  activeSurveys: number
}

export const surveys: Survey[] = [
  {
    id: "survey1",
    title: "Voter Preference Survey 2023",
    description: "Collecting voter preferences and key issues for the upcoming election",
    status: "active",
    createdAt: "Oct 15, 2023",
    updatedAt: "Oct 20, 2023",
    fields: [
      { id: "1", type: "text", label: "Full Name", required: true },
      {
        id: "2",
        type: "select",
        label: "Age Group",
        required: true,
        options: ["18-24", "25-34", "35-44", "45-54", "55+"],
      },
      {
        id: "3",
        type: "radio",
        label: "Voting Intention",
        required: true,
        options: ["Definitely voting", "Likely to vote", "Undecided", "Unlikely to vote", "Definitely not voting"],
      },
      {
        id: "4",
        type: "checkbox",
        label: "Key Issues",
        required: false,
        options: ["Economy", "Healthcare", "Education", "Environment", "Security"],
      },
      { id: "5", type: "textarea", label: "Additional Comments", required: false },
    ],
    responses: 342,
    assignedAgents: 12,
    assignedAgentIds: ["agent1", "agent3", "agent5"],
  },
  {
    id: "survey2",
    title: "Campaign Event Feedback",
    description: "Collecting feedback from attendees at campaign rallies and events",
    status: "active",
    createdAt: "Oct 10, 2023",
    updatedAt: "Oct 12, 2023",
    fields: [
      { id: "1", type: "text", label: "Name", required: false },
      {
        id: "2",
        type: "select",
        label: "Event Location",
        required: true,
        options: ["City Hall", "Community Center", "University Campus", "Other"],
      },
      {
        id: "3",
        type: "radio",
        label: "Overall Experience",
        required: true,
        options: ["Excellent", "Good", "Average", "Poor", "Very Poor"],
      },
      { id: "4", type: "textarea", label: "What did you like most about the event?", required: false },
      { id: "5", type: "textarea", label: "How can we improve future events?", required: false },
    ],
    responses: 156,
    assignedAgents: 8,
    assignedAgentIds: ["agent2", "agent4"],
  },
  {
    id: "survey3",
    title: "Booth Performance Survey",
    description: "Evaluating the performance and needs of polling booth volunteers",
    status: "draft",
    createdAt: "Oct 22, 2023",
    updatedAt: "Oct 22, 2023",
    fields: [
      { id: "1", type: "text", label: "Booth Location", required: true },
      { id: "2", type: "text", label: "Volunteer Name", required: true },
      { id: "3", type: "number", label: "Number of Voters Assisted", required: true },
      {
        id: "4",
        type: "checkbox",
        label: "Resources Needed",
        required: false,
        options: ["More Flyers", "Water", "Chairs", "Banners", "Technical Support"],
      },
      { id: "5", type: "textarea", label: "Issues Encountered", required: false },
    ],
    responses: 0,
    assignedAgents: 0,
    assignedAgentIds: [],
  },
]

export const agents: Agent[] = [
  {
    id: "agent1",
    name: "Rahul Sharma",
    email: "rahul.s@example.com",
    region: "North Delhi",
    avatar: "/abstract-rs.png",
    activeSurveys: 3,
  },
  {
    id: "agent2",
    name: "Priya Patel",
    email: "priya.p@example.com",
    region: "South Delhi",
    avatar: "/interconnected-purple-spheres.png",
    activeSurveys: 2,
  },
  {
    id: "agent3",
    name: "Amit Kumar",
    email: "amit.k@example.com",
    region: "East Delhi",
    avatar: "/ak-symbol.png",
    activeSurveys: 1,
  },
  {
    id: "agent4",
    name: "Neha Singh",
    email: "neha.s@example.com",
    region: "West Delhi",
    avatar: "/abstract-geometric-shapes.png",
    activeSurveys: 2,
  },
  {
    id: "agent5",
    name: "Vikram Malhotra",
    email: "vikram.m@example.com",
    region: "Central Delhi",
    avatar: "/virtual-machine-concept.png",
    activeSurveys: 4,
  },
  {
    id: "agent6",
    name: "Anjali Gupta",
    email: "anjali.g@example.com",
    region: "North West Delhi",
    avatar: "/abstract-geometric-AG.png",
    activeSurveys: 0,
  },
]
