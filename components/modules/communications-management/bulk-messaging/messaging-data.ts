// Sample Templates for the Template Builder
export const SAMPLE_TEMPLATES = [
  {
    id: "1",
    name: "Welcome Message",
    type: "SMS",
    content: "Hello {first_name}, thank you for your interest in our campaign. Reply STOP to opt out.",
    lastModified: "Apr 28, 2023",
  },
  {
    id: "2",
    name: "Donation Request",
    type: "Email",
    content: "Dear {first_name}, our campaign needs your support. Any contribution helps us reach more voters.",
    lastModified: "Apr 25, 2023",
  },
  {
    id: "3",
    name: "Event Reminder",
    type: "SMS",
    content: "Reminder: Join us tomorrow at 7PM for our town hall at City Center. We look forward to seeing you!",
    lastModified: "Apr 22, 2023",
  },
  {
    id: "4",
    name: "Volunteer Thank You",
    type: "Email",
    content: "Dear {first_name}, thank you for volunteering with our campaign. Your support makes a difference!",
    lastModified: "Apr 20, 2023",
  },
]

// Delivery Stats for the Delivery Tracking
export const deliveryStats = [
  {
    id: "campaign-1",
    name: "April Newsletter",
    stats: {
      total: 1250,
      delivered: 1180,
      opened: 950,
      clicked: 425,
    },
  },
  {
    id: "campaign-2",
    name: "Fundraising Drive",
    stats: {
      total: 850,
      delivered: 830,
      opened: 720,
      clicked: 215,
    },
  },
  {
    id: "campaign-3",
    name: "Event Invitation",
    stats: {
      total: 320,
      delivered: 315,
      opened: 290,
      clicked: 180,
    },
  },
]

// Message Deliveries for the Delivery Tracking
export const messageDeliveries = [
  {
    id: "msg-1",
    recipient: "John Smith",
    contact: "john.smith@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:16 AM",
    opened: "May 1, 11:22 AM",
    status: "Opened",
  },
  {
    id: "msg-2",
    recipient: "Maria Garcia",
    contact: "maria.garcia@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:16 AM",
    opened: "May 1, 2:45 PM",
    status: "Opened",
  },
  {
    id: "msg-3",
    recipient: "Robert Johnson",
    contact: "robert.johnson@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:17 AM",
    opened: null,
    status: "Delivered",
  },
  {
    id: "msg-4",
    recipient: "Sarah Williams",
    contact: "sarah.williams@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:16 AM",
    opened: "May 1, 10:30 AM",
    status: "Opened",
  },
  {
    id: "msg-5",
    recipient: "David Brown",
    contact: "david.brown@example.com",
    sent: "May 1, 10:15 AM",
    delivered: null,
    opened: null,
    status: "Failed",
  },
  {
    id: "msg-6",
    recipient: "Jennifer Lee",
    contact: "jennifer.lee@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:16 AM",
    opened: "May 1, 10:45 AM",
    status: "Opened",
  },
  {
    id: "msg-7",
    recipient: "Michael Wilson",
    contact: "michael.wilson@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:16 AM",
    opened: null,
    status: "Delivered",
  },
  {
    id: "msg-8",
    recipient: "Lisa Martinez",
    contact: "lisa.martinez@example.com",
    sent: "May 1, 10:15 AM",
    delivered: "May 1, 10:17 AM",
    opened: null,
    status: "Delivered",
  },
]
