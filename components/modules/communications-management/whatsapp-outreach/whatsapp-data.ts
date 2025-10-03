// Verified WhatsApp Contact Lists
export const verifiedLists = [
  {
    id: "list-1",
    name: "Primary Voters - District 5",
    contacts: 1250,
    verified: 1180,
    status: "Active",
    created: "May 1, 2023",
  },
  {
    id: "list-2",
    name: "Campaign Volunteers",
    contacts: 85,
    verified: 85,
    status: "Active",
    created: "Apr 15, 2023",
  },
  {
    id: "list-3",
    name: "Event Attendees - Town Hall",
    contacts: 320,
    verified: 298,
    status: "Active",
    created: "Mar 28, 2023",
  },
  {
    id: "list-4",
    name: "Donors Q1 2023",
    contacts: 175,
    verified: 162,
    status: "Inactive",
    created: "Feb 10, 2023",
  },
]

// WhatsApp Message Templates
export const messageTemplates = [
  {
    id: "template-1",
    name: "Event Reminder",
    content:
      "Hello {first_name}, this is a reminder about our upcoming town hall meeting on Saturday at 3 PM. We hope to see you there! Reply YES to confirm your attendance.",
  },
  {
    id: "template-2",
    name: "Donation Thank You",
    content:
      "Dear {first_name}, thank you for your generous donation to our campaign. Your support helps us continue our important work for the community. Would you like to receive updates on how your contribution is making a difference?",
  },
  {
    id: "template-3",
    name: "Volunteer Opportunity",
    content:
      "Hi {first_name}, we have an upcoming volunteer opportunity this weekend for canvassing in District 5. Can you join us? Reply YES if you're available or NO if you can't make it this time.",
  },
  {
    id: "template-4",
    name: "Voting Information",
    content:
      "Important voting information for {first_name} {last_name}: Your polling station is at Central High School, 123 Main St. Polls are open 7 AM - 8 PM on Tuesday. Need a ride? Reply RIDE and we'll arrange transportation.",
  },
]

// Campaign Messages for Tracking
export const campaignMessages = [
  {
    id: "campaign-1",
    name: "Town Hall Invitation - May 2023",
    stats: {
      total: 1250,
      delivered: 1180,
      read: 950,
      responded: 425,
    },
    messages: [
      {
        id: "msg-1",
        recipient: "John Smith",
        phone: "+1 (555) 123-4567",
        sent: "May 1, 10:15 AM",
        delivered: "May 1, 10:16 AM",
        read: "May 1, 11:22 AM",
        status: "Read",
      },
      {
        id: "msg-2",
        recipient: "Maria Garcia",
        phone: "+1 (555) 234-5678",
        sent: "May 1, 10:15 AM",
        delivered: "May 1, 10:16 AM",
        read: "May 1, 2:45 PM",
        status: "Read",
      },
      {
        id: "msg-3",
        recipient: "Robert Johnson",
        phone: "+1 (555) 345-6789",
        sent: "May 1, 10:15 AM",
        delivered: "May 1, 10:17 AM",
        read: null,
        status: "Delivered",
      },
      {
        id: "msg-4",
        recipient: "Sarah Williams",
        phone: "+1 (555) 456-7890",
        sent: "May 1, 10:15 AM",
        delivered: "May 1, 10:16 AM",
        read: "May 1, 10:30 AM",
        status: "Read",
      },
      {
        id: "msg-5",
        recipient: "David Brown",
        phone: "+1 (555) 567-8901",
        sent: "May 1, 10:15 AM",
        delivered: null,
        read: null,
        status: "Failed",
      },
    ],
  },
  {
    id: "campaign-2",
    name: "Fundraising Drive - April 2023",
    stats: {
      total: 850,
      delivered: 830,
      read: 720,
      responded: 215,
    },
    messages: [
      {
        id: "msg-6",
        recipient: "Jennifer Lee",
        phone: "+1 (555) 678-9012",
        sent: "Apr 15, 9:00 AM",
        delivered: "Apr 15, 9:01 AM",
        read: "Apr 15, 9:45 AM",
        status: "Read",
      },
      {
        id: "msg-7",
        recipient: "Michael Wilson",
        phone: "+1 (555) 789-0123",
        sent: "Apr 15, 9:00 AM",
        delivered: "Apr 15, 9:02 AM",
        read: "Apr 15, 12:30 PM",
        status: "Read",
      },
      {
        id: "msg-8",
        recipient: "Lisa Martinez",
        phone: "+1 (555) 890-1234",
        sent: "Apr 15, 9:00 AM",
        delivered: "Apr 15, 9:01 AM",
        read: null,
        status: "Delivered",
      },
      {
        id: "msg-9",
        recipient: "James Taylor",
        phone: "+1 (555) 901-2345",
        sent: "Apr 15, 9:00 AM",
        delivered: "Apr 15, 9:03 AM",
        read: "Apr 15, 10:15 AM",
        status: "Read",
      },
      {
        id: "msg-10",
        recipient: "Patricia Anderson",
        phone: "+1 (555) 012-3456",
        sent: "Apr 15, 9:00 AM",
        delivered: "Apr 15, 9:01 AM",
        read: "Apr 15, 9:20 AM",
        status: "Read",
      },
    ],
  },
]
