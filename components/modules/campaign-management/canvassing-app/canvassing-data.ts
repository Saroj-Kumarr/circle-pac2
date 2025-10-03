export interface CanvassingRoute {
  id: string
  name: string
  location: string
  status: "Not Started" | "In Progress" | "Completed"
  households: number
  voters: number
  distance: string
  progress: number
  completed: number
}

export const canvassingRoutes: CanvassingRoute[] = [
  {
    id: "route-1",
    name: "Downtown East",
    location: "Ward 3, Precinct 5",
    status: "In Progress",
    households: 45,
    voters: 78,
    distance: "1.2 miles",
    progress: 60,
    completed: 27,
  },
  {
    id: "route-2",
    name: "Riverside North",
    location: "Ward 2, Precinct 3",
    status: "Not Started",
    households: 32,
    voters: 56,
    distance: "0.8 miles",
    progress: 0,
    completed: 0,
  },
  {
    id: "route-3",
    name: "Highland Park",
    location: "Ward 1, Precinct 2",
    status: "Completed",
    households: 28,
    voters: 49,
    distance: "1.5 miles",
    progress: 100,
    completed: 28,
  },
  {
    id: "route-4",
    name: "Oakwood Heights",
    location: "Ward 4, Precinct 1",
    status: "In Progress",
    households: 52,
    voters: 91,
    distance: "2.1 miles",
    progress: 35,
    completed: 18,
  },
  {
    id: "route-5",
    name: "Meadowbrook",
    location: "Ward 5, Precinct 4",
    status: "Not Started",
    households: 38,
    voters: 67,
    distance: "1.7 miles",
    progress: 0,
    completed: 0,
  },
  {
    id: "route-6",
    name: "Cedar Ridge",
    location: "Ward 3, Precinct 2",
    status: "Not Started",
    households: 41,
    voters: 72,
    distance: "1.3 miles",
    progress: 0,
    completed: 0,
  },
  {
    id: "route-7",
    name: "Westside Commons",
    location: "Ward 2, Precinct 5",
    status: "In Progress",
    households: 36,
    voters: 63,
    distance: "1.0 miles",
    progress: 25,
    completed: 9,
  },
]

export interface VoterResponse {
  id: string
  name: string
  support: "Strong Support" | "Leaning Support" | "Undecided" | "Leaning Against" | "Strong Against" | "Refused"
  issues: string[]
  volunteer: boolean
  donate: boolean
  notes: string
}

export const supportLevels = [
  { value: "Strong Support", label: "Strong Support" },
  { value: "Leaning Support", label: "Leaning Support" },
  { value: "Undecided", label: "Undecided" },
  { value: "Leaning Against", label: "Leaning Against" },
  { value: "Strong Against", label: "Strong Against" },
  { value: "Refused", label: "Refused" },
]

export const keyIssues = [
  { value: "education", label: "Education" },
  { value: "healthcare", label: "Healthcare" },
  { value: "economy", label: "Economy" },
  { value: "environment", label: "Environment" },
  { value: "housing", label: "Housing" },
  { value: "transportation", label: "Transportation" },
  { value: "public_safety", label: "Public Safety" },
  { value: "taxes", label: "Taxes" },
]
