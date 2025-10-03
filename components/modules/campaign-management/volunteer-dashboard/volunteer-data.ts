export interface Volunteer {
  id: string
  name: string
  email: string
  phone: string
  role: string
  skills: string[]
  availability: string
  status: "Active" | "Inactive"
  avatar?: string
}

export const volunteerData: Volunteer[] = [
  {
    id: "vol-001",
    name: "Jennifer Smith",
    email: "jennifer.smith@example.com",
    phone: "555-123-4567",
    role: "Canvassing Lead",
    skills: ["Canvassing", "Leadership", "Data Entry"],
    availability: "Evenings, Weekends",
    status: "Active",
  },
  {
    id: "vol-002",
    name: "Michael Rodriguez",
    email: "michael.rodriguez@example.com",
    phone: "555-234-5678",
    role: "Phone Banking Lead",
    skills: ["Phone Banking", "Leadership", "Recruitment"],
    availability: "Weekday Evenings",
    status: "Active",
  },
  {
    id: "vol-003",
    name: "Aisha Thomas",
    email: "aisha.thomas@example.com",
    phone: "555-345-6789",
    role: "Event Coordinator",
    skills: ["Event Planning", "Social Media", "Graphic Design"],
    availability: "Weekends",
    status: "Active",
  },
  {
    id: "vol-004",
    name: "David Chen",
    email: "david.chen@example.com",
    phone: "555-456-7890",
    role: "Data Analyst",
    skills: ["Data Analysis", "Phone Banking", "Canvassing"],
    availability: "Flexible",
    status: "Active",
  },
  {
    id: "vol-005",
    name: "Maria Garcia",
    email: "maria.garcia@example.com",
    phone: "555-567-8901",
    role: "Volunteer Coordinator",
    skills: ["Recruitment", "Training", "Leadership"],
    availability: "Weekdays",
    status: "Active",
  },
  {
    id: "vol-006",
    name: "James Wilson",
    email: "james.wilson@example.com",
    phone: "555-678-9012",
    role: "Canvasser",
    skills: ["Canvassing", "Data Entry"],
    availability: "Weekends",
    status: "Active",
  },
  {
    id: "vol-007",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "555-789-0123",
    role: "Booth Manager",
    skills: ["Leadership", "Training", "Voter Registration"],
    availability: "Weekends, Evenings",
    status: "Active",
  },
  {
    id: "vol-008",
    name: "Robert Kim",
    email: "robert.kim@example.com",
    phone: "555-890-1234",
    role: "Phone Banker",
    skills: ["Phone Banking", "Data Entry"],
    availability: "Weekday Evenings",
    status: "Inactive",
  },
  {
    id: "vol-009",
    name: "Lisa Patel",
    email: "lisa.patel@example.com",
    phone: "555-901-2345",
    role: "Social Media Coordinator",
    skills: ["Social Media", "Graphic Design", "Content Creation"],
    availability: "Remote, Flexible",
    status: "Active",
  },
  {
    id: "vol-010",
    name: "John Davis",
    email: "john.davis@example.com",
    phone: "555-012-3456",
    role: "Canvasser",
    skills: ["Canvassing", "Voter Registration"],
    availability: "Weekends",
    status: "Inactive",
  },
  {
    id: "vol-011",
    name: "Emily Wilson",
    email: "emily.wilson@example.com",
    phone: "555-123-7890",
    role: "Data Entry Specialist",
    skills: ["Data Entry", "Office Administration"],
    availability: "Weekdays",
    status: "Active",
  },
  {
    id: "vol-012",
    name: "Carlos Mendez",
    email: "carlos.mendez@example.com",
    phone: "555-234-8901",
    role: "Translator",
    skills: ["Translation", "Canvassing", "Phone Banking"],
    availability: "Weekends, Evenings",
    status: "Active",
  },
]
