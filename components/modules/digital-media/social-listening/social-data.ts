export interface SocialMention {
  id: string
  platform: "twitter" | "facebook" | "instagram"
  username: string
  content: string
  hashtags: string[]
  timestamp: string
  likes: number
  shares: number
  sentiment: "positive" | "neutral" | "negative"
  profileImage: string
}

export interface InfluencerData {
  id: string
  name: string
  username: string
  platform: "twitter" | "facebook" | "instagram"
  followers: number
  engagement: number
  sentiment: "positive" | "neutral" | "negative"
  recentMentions: number
  profileImage: string
}

export interface SentimentData {
  date: string
  positive: number
  neutral: number
  negative: number
}

export const socialData = {
  trackedHashtags: ["election2023", "voteforchange", "campaign"],

  mentions: [
    {
      id: "1",
      platform: "twitter",
      username: "voter_jane",
      content: "Really impressed with the new policy proposals! #election2023 #voteforchange",
      hashtags: ["election2023", "voteforchange"],
      timestamp: "2023-06-10T14:32:00Z",
      likes: 45,
      shares: 12,
      sentiment: "positive",
      profileImage: "/abstract-profile.png",
    },
    {
      id: "2",
      platform: "facebook",
      username: "john_citizen",
      content: "Not sure about these tax plans. Need more details. #election2023",
      hashtags: ["election2023"],
      timestamp: "2023-06-10T13:15:00Z",
      likes: 23,
      shares: 5,
      sentiment: "neutral",
      profileImage: "/abstract-profile.png",
    },
    {
      id: "3",
      platform: "twitter",
      username: "political_watcher",
      content: "The infrastructure plan is exactly what we need! Great vision. #voteforchange #campaign",
      hashtags: ["voteforchange", "campaign"],
      timestamp: "2023-06-10T12:45:00Z",
      likes: 78,
      shares: 34,
      sentiment: "positive",
      profileImage: "/abstract-profile.png",
    },
    {
      id: "4",
      platform: "instagram",
      username: "community_voice",
      content: "Disappointed by the lack of environmental policies. We need better. #election2023 #campaign",
      hashtags: ["election2023", "campaign"],
      timestamp: "2023-06-10T11:20:00Z",
      likes: 56,
      shares: 18,
      sentiment: "negative",
      profileImage: "/abstract-profile.png",
    },
    {
      id: "5",
      platform: "twitter",
      username: "local_news",
      content: "Candidate will be speaking at the town hall tomorrow. #election2023 #campaign",
      hashtags: ["election2023", "campaign"],
      timestamp: "2023-06-10T10:05:00Z",
      likes: 34,
      shares: 21,
      sentiment: "neutral",
      profileImage: "/abstract-profile.png",
    },
  ] as SocialMention[],

  influencers: [
    {
      id: "1",
      name: "Sarah Johnson",
      username: "sarah_politics",
      platform: "twitter",
      followers: 125000,
      engagement: 3.2,
      sentiment: "positive",
      recentMentions: 7,
      profileImage: "/abstract-profile.png",
    },
    {
      id: "2",
      name: "News Daily",
      username: "news_daily",
      platform: "twitter",
      followers: 450000,
      engagement: 2.8,
      sentiment: "neutral",
      recentMentions: 4,
      profileImage: "/abstract-profile.png",
    },
    {
      id: "3",
      name: "Political Analyst",
      username: "pol_analyst",
      platform: "twitter",
      followers: 89000,
      engagement: 4.1,
      sentiment: "positive",
      recentMentions: 9,
      profileImage: "/abstract-profile.png",
    },
    {
      id: "4",
      name: "Community Channel",
      username: "community_channel",
      platform: "facebook",
      followers: 215000,
      engagement: 3.5,
      sentiment: "neutral",
      recentMentions: 3,
      profileImage: "/abstract-profile.png",
    },
    {
      id: "5",
      name: "Environmental Group",
      username: "env_action",
      platform: "instagram",
      followers: 78000,
      engagement: 5.2,
      sentiment: "negative",
      recentMentions: 6,
      profileImage: "/abstract-profile.png",
    },
  ] as InfluencerData[],

  sentimentData: [
    { date: "2023-06-04", positive: 45, neutral: 30, negative: 25 },
    { date: "2023-06-05", positive: 48, neutral: 32, negative: 20 },
    { date: "2023-06-06", positive: 52, neutral: 28, negative: 20 },
    { date: "2023-06-07", positive: 55, neutral: 25, negative: 20 },
    { date: "2023-06-08", positive: 60, neutral: 25, negative: 15 },
    { date: "2023-06-09", positive: 58, neutral: 27, negative: 15 },
    { date: "2023-06-10", positive: 62, neutral: 23, negative: 15 },
  ] as SentimentData[],

  hashtagVolume: {
    election2023: [120, 145, 165, 180, 210, 195, 230],
    voteforchange: [85, 90, 110, 125, 140, 135, 150],
    campaign: [65, 70, 85, 95, 110, 105, 120],
  },
}
