// Audio Files for the Auto Dialer
export const audioFiles = [
  {
    id: "audio-1",
    name: "Campaign Announcement",
    duration: "0:45",
    format: "MP3",
    created: "Apr 28, 2023",
    status: "Ready",
  },
  {
    id: "audio-2",
    name: "Town Hall Invitation",
    duration: "0:32",
    format: "MP3",
    created: "Apr 25, 2023",
    status: "Ready",
  },
  {
    id: "audio-3",
    name: "Voting Reminder",
    duration: "0:28",
    format: "MP3",
    created: "Apr 22, 2023",
    status: "Ready",
  },
  {
    id: "audio-4",
    name: "Fundraising Appeal",
    duration: "1:05",
    format: "WAV",
    created: "Apr 20, 2023",
    status: "Processing",
  },
]

// Call Lists for the IVR Campaign Scheduler
export const callLists = [
  {
    id: "list-1",
    name: "Primary Voters - District 5",
    numbers: 1250,
    created: "May 1, 2023",
  },
  {
    id: "list-2",
    name: "Previous Donors",
    numbers: 450,
    created: "Apr 15, 2023",
  },
  {
    id: "list-3",
    name: "Event Attendees",
    numbers: 320,
    created: "Mar 28, 2023",
  },
  {
    id: "list-4",
    name: "Undecided Voters",
    numbers: 780,
    created: "Feb 10, 2023",
  },
]

// IVR Campaigns for the Campaign Scheduler
export const ivrCampaigns = [
  {
    id: "1",
    name: "Town Hall Announcement",
    audio: "Town Hall Invitation",
    recipients: 1250,
    schedule: "May 8, 2023 at 5:00 PM",
    status: "Scheduled",
  },
  {
    id: "2",
    name: "Fundraising Drive",
    audio: "Fundraising Appeal",
    recipients: 450,
    progress: "120/450 (27%)",
    started: "May 1, 2023",
    status: "Active",
  },
  {
    id: "3",
    name: "Voting Day Reminder",
    audio: "Voting Reminder",
    recipients: 1250,
    completed: "1180/1250 (94%)",
    endDate: "Apr 15, 2023",
    status: "Completed",
  },
  {
    id: "4",
    name: "Campaign Launch",
    audio: "Campaign Announcement",
    recipients: 780,
    progress: "350/780 (45%)",
    status: "Paused",
  },
]

// Call Stats for the Call Log Analysis
export const callStats = [
  {
    id: "campaign-1",
    name: "Fundraising Drive - May 2023",
    stats: {
      total: 450,
      answered: 215,
      voicemail: 180,
      failed: 55,
      responses: 120,
    },
    responses: [
      { option: "1", label: "Will donate", count: 45 },
      { option: "2", label: "Need more info", count: 35 },
      { option: "3", label: "Not interested", count: 25 },
      { option: "4", label: "Call back later", count: 15 },
    ],
  },
  {
    id: "campaign-2",
    name: "Town Hall Announcement - April 2023",
    stats: {
      total: 1250,
      answered: 620,
      voicemail: 450,
      failed: 180,
      responses: 320,
    },
    responses: [
      { option: "1", label: "Will attend", count: 180 },
      { option: "2", label: "Maybe", count: 85 },
      { option: "3", label: "Cannot attend", count: 55 },
    ],
  },
]

// Call Logs for the Call Log Analysis
export const callLogs = [
  {
    id: "call-1",
    recipient: "John Smith",
    phone: "(555) 123-4567",
    time: "May 1, 10:15 AM",
    duration: "0:42",
    status: "Answered",
    response: "Option 1: Will donate",
  },
  {
    id: "call-2",
    recipient: "Maria Garcia",
    phone: "(555) 234-5678",
    time: "May 1, 10:18 AM",
    duration: "0:35",
    status: "Answered",
    response: "Option 2: Need more info",
  },
  {
    id: "call-3",
    recipient: "Robert Johnson",
    phone: "(555) 345-6789",
    time: "May 1, 10:20 AM",
    duration: null,
    status: "Voicemail",
    response: null,
  },
  {
    id: "call-4",
    recipient: "Sarah Williams",
    phone: "(555) 456-7890",
    time: "May 1, 10:22 AM",
    duration: "0:28",
    status: "Answered",
    response: "Option 1: Will donate",
  },
  {
    id: "call-5",
    recipient: "David Brown",
    phone: "(555) 567-8901",
    time: "May 1, 10:25 AM",
    duration: null,
    status: "Failed",
    response: null,
  },
  {
    id: "call-6",
    recipient: "Jennifer Lee",
    phone: "(555) 678-9012",
    time: "May 1, 10:28 AM",
    duration: null,
    status: "Voicemail",
    response: null,
  },
  {
    id: "call-7",
    recipient: "Michael Wilson",
    phone: "(555) 789-0123",
    time: "May 1, 10:30 AM",
    duration: "0:45",
    status: "Answered",
    response: "Option 3: Not interested",
  },
  {
    id: "call-8",
    recipient: "Lisa Martinez",
    phone: "(555) 890-1234",
    time: "May 1, 10:32 AM",
    duration: null,
    status: "Voicemail",
    response: null,
  },
]
