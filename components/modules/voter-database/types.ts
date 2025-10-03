export interface Voter {
  id?: string;
  name?: string;
  age?: number;
  gender?: string;
  address?: string;
  phone?: string;
  email?: string;
  ward?: string;
  booth?: string;
  tags?: string[];
  status?: "active" | "inactive";
  lastContact?: string;
  notes?: string;
  votingHistory?: VotingRecord[];
  contactHistory?: ContactRecord[];
}

export interface VotingRecord {
  election: string;
  date: string;
  voted: boolean;
}

export interface ContactRecord {
  date: string;
  type: "phone" | "email" | "sms" | "door" | "event";
  notes: string;
  outcome: "positive" | "neutral" | "negative" | "no-contact";
  campaignMember: string;
}

export interface Tag {
  name: string;
  color: string;
  count: number;
}
