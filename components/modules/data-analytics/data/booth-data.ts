// Minimal booth data
export const boothData = [
  {
    id: "B001",
    location: "Central Community Center",
    address: "123 Main St",
    ward: "W1",
    supportRate: 78,
    activityRate: 82,
    volunteerCoverage: 90,
    registeredVoters: 2500,
  },
  {
    id: "B002",
    location: "North Library",
    address: "456 Oak Ave",
    ward: "W2",
    supportRate: 65,
    activityRate: 70,
    volunteerCoverage: 75,
    registeredVoters: 1800,
  },
  {
    id: "B003",
    location: "East Elementary School",
    address: "789 Pine Rd",
    ward: "W3",
    supportRate: 35,
    activityRate: 42,
    volunteerCoverage: 50,
    registeredVoters: 2200,
  },
]

export const wardData = [
  {
    id: "W1",
    number: 1,
    name: "Central Ward",
    supportRate: 75,
    activityRate: 80,
    volunteerCoverage: 85,
    overallPerformance: 78,
    booths: 5,
    registeredVoters: 12000,
    activeVolunteers: 45,
  },
  {
    id: "W2",
    number: 2,
    name: "North District",
    supportRate: 68,
    activityRate: 72,
    volunteerCoverage: 70,
    overallPerformance: 70,
    booths: 4,
    registeredVoters: 9500,
    activeVolunteers: 32,
  },
  {
    id: "W3",
    number: 3,
    name: "East County",
    supportRate: 45,
    activityRate: 50,
    volunteerCoverage: 55,
    overallPerformance: 48,
    booths: 6,
    registeredVoters: 15000,
    activeVolunteers: 38,
  },
]

export const boothPerformanceData = [
  { name: "Booth 1", supportRate: 75, activityRate: 80, volunteerCoverage: 85 },
  { name: "Booth 2", supportRate: 65, activityRate: 70, volunteerCoverage: 75 },
  { name: "Booth 3", supportRate: 55, activityRate: 60, volunteerCoverage: 65 },
]

// Booth leaderboard data
export const boothLeaderboardData = [
  {
    id: 4,
    name: "South Side Booth #4",
    manager: "Priya Sharma",
    supportRate: 67.8,
    voterTurnout: 81.3,
    rank: 1,
    change: 2,
  },
  {
    id: 1,
    name: "Central Ward Booth #1",
    manager: "Michael Chen",
    supportRate: 62.3,
    voterTurnout: 78.4,
    rank: 2,
    change: -1,
  },
  {
    id: 6,
    name: "Downtown Booth #2",
    manager: "Sarah Johnson",
    supportRate: 61.4,
    voterTurnout: 76.5,
    rank: 3,
    change: 1,
  },
  {
    id: 2,
    name: "North District Booth #3",
    manager: "David Wilson",
    supportRate: 58.9,
    voterTurnout: 65.7,
    rank: 4,
    change: -2,
  },
  {
    id: 3,
    name: "East County Booth #2",
    manager: "Aisha Patel",
    supportRate: 54.2,
    voterTurnout: 72.1,
    rank: 5,
    change: 0,
  },
  {
    id: 5,
    name: "West End Booth #1",
    manager: "Robert Garcia",
    supportRate: 49.3,
    voterTurnout: 59.8,
    rank: 6,
    change: 0,
  },
]

// Booth trend data over time
export const boothTrendData = [
  {
    date: "2023-01-01",
    "Central Ward": 58.2,
    "North District": 52.1,
    "East County": 49.8,
    "South Side": 61.3,
    "West End": 45.7,
    Downtown: 56.9,
  },
  {
    date: "2023-02-01",
    "Central Ward": 59.5,
    "North District": 53.4,
    "East County": 50.2,
    "South Side": 62.8,
    "West End": 46.1,
    Downtown: 57.5,
  },
  {
    date: "2023-03-01",
    "Central Ward": 60.1,
    "North District": 55.2,
    "East County": 51.7,
    "South Side": 64.2,
    "West End": 47.3,
    Downtown: 58.4,
  },
  {
    date: "2023-04-01",
    "Central Ward": 61.4,
    "North District": 56.8,
    "East County": 52.9,
    "South Side": 65.7,
    "West End": 48.1,
    Downtown: 59.2,
  },
  {
    date: "2023-05-01",
    "Central Ward": 62.3,
    "North District": 58.9,
    "East County": 54.2,
    "South Side": 67.8,
    "West End": 49.3,
    Downtown: 61.4,
  },
]

// Booth issue categories
export const boothIssueCategories = [
  { category: "Equipment", count: 12, percentage: 32 },
  { category: "Staffing", count: 9, percentage: 24 },
  { category: "Voter Assistance", count: 7, percentage: 19 },
  { category: "Security", count: 5, percentage: 13 },
  { category: "Materials", count: 3, percentage: 8 },
  { category: "Other", count: 2, percentage: 4 },
]

// Booth resource allocation
export const boothResourceAllocation = [
  { booth: "Central Ward Booth #1", volunteers: 24, materials: 85, budget: 12500 },
  { booth: "North District Booth #3", volunteers: 18, materials: 72, budget: 9800 },
  { booth: "East County Booth #2", volunteers: 15, materials: 68, budget: 8500 },
  { booth: "South Side Booth #4", volunteers: 22, materials: 90, budget: 13200 },
  { booth: "West End Booth #1", volunteers: 12, materials: 60, budget: 7500 },
  { booth: "Downtown Booth #2", volunteers: 20, materials: 82, budget: 11000 },
]

// Booth hourly activity
export const boothHourlyActivity = [
  { time: "08:00", visitors: 45, interactions: 32, conversions: 18 },
  { time: "09:00", visitors: 78, interactions: 56, conversions: 31 },
  { time: "10:00", visitors: 112, interactions: 87, conversions: 42 },
  { time: "11:00", visitors: 145, interactions: 102, conversions: 58 },
  { time: "12:00", visitors: 156, interactions: 118, conversions: 67 },
  { time: "13:00", visitors: 132, interactions: 95, conversions: 51 },
  { time: "14:00", visitors: 124, interactions: 89, conversions: 48 },
  { time: "15:00", visitors: 138, interactions: 104, conversions: 59 },
  { time: "16:00", visitors: 115, interactions: 82, conversions: 45 },
  { time: "17:00", visitors: 92, interactions: 68, conversions: 37 },
  { time: "18:00", visitors: 65, interactions: 47, conversions: 25 },
]
