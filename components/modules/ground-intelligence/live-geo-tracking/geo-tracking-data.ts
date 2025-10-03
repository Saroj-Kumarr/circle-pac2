export type Canvasser = {
  id: string
  name: string
  avatar: string
  status: "online" | "offline"
  region: string
  position: {
    x: number
    y: number
  }
  lastUpdated: string
  currentLocation: string
  battery: number
  surveysCompleted: number
}

export type GeoFence = {
  id: string
  name: string
  description: string
  region: string
  radius: number
  isActive: boolean
  position: {
    x: number
    y: number
  }
}

export type VisitHistoryItem = {
  id: string
  agentId: string
  agentName: string
  agentAvatar: string
  date: string
  time: string
  location: string
  description: string
  duration: string
  status: "completed" | "in-progress"
  photos?: string[]
}

export const canvassers: Canvasser[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    status: "online",
    region: "North Delhi",
    position: { x: 35, y: 30 },
    lastUpdated: "2 mins ago",
    currentLocation: "Chandni Chowk",
    battery: 85,
    surveysCompleted: 12,
    avatar: "/diverse-avatars.png",
  },
  {
    id: "2",
    name: "Priya Patel",
    status: "online",
    region: "South Delhi",
    position: { x: 65, y: 70 },
    lastUpdated: "5 mins ago",
    currentLocation: "Lajpat Nagar",
    battery: 62,
    surveysCompleted: 8,
    avatar: "/abstract-profile.png",
  },
  // Update other canvassers with more spread out positions
  {
    id: "3",
    name: "Amit Kumar",
    status: "offline",
    region: "East Delhi",
    position: { x: 75, y: 45 },
    lastUpdated: "1 hour ago",
    currentLocation: "Mayur Vihar",
    battery: 23,
    surveysCompleted: 5,
    avatar: "/young-professional.png",
  },
  {
    id: "4",
    name: "Deepika Singh",
    status: "online",
    region: "West Delhi",
    position: { x: 25, y: 55 },
    lastUpdated: "12 mins ago",
    currentLocation: "Rajouri Garden",
    battery: 91,
    surveysCompleted: 15,
    avatar: "/thoughtful-artist.png",
  },
  {
    id: "5",
    name: "Vikram Malhotra",
    status: "online",
    region: "Central Delhi",
    position: { x: 50, y: 50 },
    lastUpdated: "1 min ago",
    currentLocation: "Connaught Place",
    battery: 78,
    surveysCompleted: 10,
    avatar: "/thoughtful-senior.png",
  },
  {
    id: "6",
    name: "Neha Gupta",
    status: "offline",
    region: "North Delhi",
    position: { x: 40, y: 25 },
    lastUpdated: "3 hours ago",
    currentLocation: "Model Town",
    battery: 15,
    surveysCompleted: 7,
    avatar: "/parent-with-children.png",
  },
  {
    id: "7",
    name: "Rajesh Khanna",
    status: "online",
    region: "South Delhi",
    position: { x: 60, y: 75 },
    lastUpdated: "8 mins ago",
    currentLocation: "Saket",
    battery: 45,
    surveysCompleted: 9,
    avatar: "/placeholder-user.png",
  },
  {
    id: "8",
    name: "Ananya Reddy",
    status: "offline",
    region: "East Delhi",
    position: { x: 80, y: 40 },
    lastUpdated: "5 hours ago",
    currentLocation: "Laxmi Nagar",
    battery: 32,
    surveysCompleted: 4,
    avatar: "/abstract-profile.png",
  },
]

export const geofences: GeoFence[] = [
  {
    id: "1",
    name: "North Delhi Campaign Zone",
    position: { x: 35, y: 30 },
    radius: 50,
    color: "blue",
    active: true,
  },
  {
    id: "2",
    name: "South Delhi Priority Area",
    position: { x: 65, y: 70 },
    radius: 40,
    color: "green",
    active: true,
  },
  {
    id: "3",
    name: "Central Market",
    position: { x: 50, y: 50 },
    radius: 30,
    color: "orange",
    active: true,
  },
  {
    id: "4",
    name: "East Delhi Outreach",
    position: { x: 75, y: 45 },
    radius: 35,
    color: "purple",
    active: false,
  },
]

export const visitHistory: VisitHistoryItem[] = [
  {
    id: "visit1",
    agentId: "agent1",
    agentName: "Rahul Sharma",
    agentAvatar: "/abstract-rs.png",
    date: "2023-10-25",
    time: "10:30 AM",
    location: "Chandni Chowk Market, North Delhi",
    description: "Completed 12 voter preference surveys and distributed campaign materials.",
    duration: "2h 15m",
    status: "completed",
    photos: ["/bustling-market-scene.png", "/bustling-market-scene-2.png"],
  },
  {
    id: "visit2",
    agentId: "agent2",
    agentName: "Priya Patel",
    agentAvatar: "/interconnected-purple-spheres.png",
    date: "2023-10-25",
    time: "11:45 AM",
    location: "Lajpat Nagar Market, South Delhi",
    description: "Engaged with shop owners and collected feedback on local issues.",
    duration: "1h 30m",
    status: "completed",
    photos: ["/shop-owner-meeting.png"],
  },
  {
    id: "visit3",
    agentId: "agent5",
    agentName: "Vikram Malhotra",
    agentAvatar: "/virtual-machine-concept.png",
    date: "2023-10-25",
    time: "1:15 PM",
    location: "Connaught Place, Central Delhi",
    description: "Currently conducting surveys with office workers during lunch break.",
    duration: "45m",
    status: "in-progress",
  },
  {
    id: "visit4",
    agentId: "agent4",
    agentName: "Neha Singh",
    agentAvatar: "/abstract-geometric-shapes.png",
    date: "2023-10-24",
    time: "4:30 PM",
    location: "Rajouri Garden, West Delhi",
    description: "Organized a small community meeting and collected concerns from residents.",
    duration: "3h 00m",
    status: "completed",
    photos: ["/community-meeting-one.png", "/community-meeting-two.png", "/community-meeting-three.png"],
  },
  {
    id: "visit5",
    agentId: "agent3",
    agentName: "Amit Kumar",
    agentAvatar: "/ak-symbol.png",
    date: "2023-10-23",
    time: "10:00 AM",
    location: "Mayur Vihar Phase 1, East Delhi",
    description: "Door-to-door campaign in residential area, completed 20 households.",
    duration: "4h 30m",
    status: "completed",
  },
]
