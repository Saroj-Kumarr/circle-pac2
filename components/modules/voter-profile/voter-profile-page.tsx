"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Edit,
  FileText,
  Globe,
  GraduationCap,
  Home,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Share2,
  Star,
  Tag,
  User,
  Users,
  Briefcase,
  Heart,
  DollarSign,
  Clock,
  BarChart3,
  Flag,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusIndicator } from "@/components/status-indicator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { Voter } from "../voter-database/types";
import {
  PersonalInfoSection,
  EducationSection,
  FamilySection,
  GeographicSection,
  SocialMediaSection,
  ProfessionalSection,
  PoliticalSection,
  ContactHistorySection,
  DonationSection,
  VolunteerSection,
  NotesSection,
} from "./profile-sections";

// Enhanced voter data with additional fields for the comprehensive profile
// In a real app, this would come from your API/database
const enhancedVoterData = {
  education: {
    level: "Bachelor's Degree",
    institutions: [
      {
        name: "Springfield University",
        degree: "B.A. Political Science",
        year: "2008-2012",
      },
      {
        name: "Springfield High School",
        degree: "High School Diploma",
        year: "2004-2008",
      },
    ],
    interests: ["Public Policy", "Environmental Studies"],
  },
  family: {
    maritalStatus: "Married",
    spouseName: "Emily Smith",
    children: [
      { name: "Michael Smith", age: 12 },
      { name: "Sarah Smith", age: 8 },
    ],
    householdSize: 4,
    registeredVotersInHousehold: 2,
  },
  geographic: {
    residenceType: "Single-family home",
    homeownership: "Owner",
    residenceYears: 7,
    previousAddresses: [
      "421 Elm St, Springfield, Ward 3 (2010-2016)",
      "105 University Ave, Springfield, Ward 1 (2008-2010)",
    ],
    neighborhoodDemographics: {
      medianIncome: "$68,500",
      medianAge: 38,
      politicalLeaning: "Mixed, slight Democratic advantage",
    },
  },
  socialMedia: {
    platforms: [
      {
        name: "Facebook",
        handle: "@johnsmith",
        engagement: "Medium",
        lastChecked: "2023-04-10",
      },
      {
        name: "Twitter",
        handle: "@john_smith42",
        engagement: "High",
        lastChecked: "2023-04-15",
      },
      {
        name: "LinkedIn",
        handle: "john-smith-springfield",
        engagement: "Low",
        lastChecked: "2023-03-22",
      },
    ],
    politicalPosts: 12,
    sentimentAnalysis:
      "Mostly positive toward environmental policies, critical of tax increases",
  },
  professional: {
    occupation: "Marketing Manager",
    employer: "Springfield Tech Solutions",
    industry: "Technology",
    workAddress: "780 Tech Park Dr, Springfield",
    previousEmployment: [
      {
        employer: "Digital Marketing Associates",
        role: "Senior Marketing Specialist",
        years: "2015-2018",
      },
      {
        employer: "Springfield Media Group",
        role: "Marketing Coordinator",
        years: "2012-2015",
      },
    ],
    professionalAssociations: [
      "Springfield Chamber of Commerce",
      "Digital Marketing Alliance",
    ],
  },
  political: {
    registrationDate: "2008-09-15",
    partyAffiliation: "Independent, leans Democratic",
    votingConsistency: "85%",
    issueInterests: [
      "Environment",
      "Education",
      "Technology",
      "Small Business",
    ],
    eventAttendance: [
      {
        name: "Town Hall on Education",
        date: "2023-02-15",
        feedback: "Asked question about school funding",
      },
      {
        name: "Environmental Policy Forum",
        date: "2022-11-08",
        feedback: "Actively engaged in discussion",
      },
    ],
    politicalDonations: [
      { recipient: "Jane Wilson Campaign", amount: "$250", date: "2022-10-05" },
      {
        recipient: "Environmental Action PAC",
        amount: "$100",
        date: "2022-08-12",
      },
    ],
  },
  donations: [
    {
      amount: 250,
      date: "2023-03-15",
      campaign: "Primary 2023",
      method: "Credit Card",
      recurring: false,
    },
    {
      amount: 100,
      date: "2023-01-10",
      campaign: "End of Year",
      method: "Credit Card",
      recurring: false,
    },
    {
      amount: 50,
      date: "2022-11-01",
      campaign: "Get Out The Vote",
      method: "PayPal",
      recurring: false,
    },
    {
      amount: 25,
      date: "2022-10-01",
      campaign: "Monthly Supporter",
      method: "Bank Transfer",
      recurring: true,
    },
    {
      amount: 25,
      date: "2022-09-01",
      campaign: "Monthly Supporter",
      method: "Bank Transfer",
      recurring: true,
    },
  ],
  volunteerHistory: [
    {
      role: "Phone Banking",
      date: "2023-04-02",
      hours: 3,
      performance: "Excellent",
      notes: "Contacted 45 voters, very persuasive",
    },
    {
      role: "Door Knocking",
      date: "2023-03-18",
      hours: 4,
      performance: "Good",
      notes: "Covered assigned area efficiently",
    },
    {
      role: "Event Setup",
      date: "2023-02-25",
      hours: 2,
      performance: "Good",
      notes: "Helped with town hall meeting setup",
    },
  ],
  riskAssessment: {
    supportScore: 85,
    turnoutLikelihood: "High",
    persuadability: "Medium",
    influenceLevel: "Medium-High",
    riskFactors: ["Has expressed concerns about property tax proposal"],
    opportunities: [
      "Very interested in environmental initiatives",
      "Has large social network",
    ],
  },
};

interface VoterProfilePageProps {
  voter: Voter;
}

export function VoterProfilePage({ voter }: VoterProfilePageProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");

  // In a real app, we would fetch the enhanced data from the API
  // For this demo, we'll combine our sample voter with the enhanced data
  const voterProfile = { ...voter, ...enhancedVoterData };

  // Calculate total donations
  const totalDonations = voterProfile.donations.reduce(
    (sum, donation) => sum + donation.amount,
    0
  );

  // Calculate total volunteer hours
  const totalVolunteerHours = voterProfile.volunteerHistory.reduce(
    (sum, record) => sum + record.hours,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header with navigation and actions */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center">
              <Link
                href="/voter-database"
                className="text-sm text-muted-foreground hover:underline"
              >
                Voter Database
              </Link>
              <ChevronRight className="h-4 w-4 mx-1 text-muted-foreground" />
              <span className="text-sm font-medium">Voter Profile</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold mt-2">{voter.name}</h1>
          <div className="flex items-center mt-1">
            <Badge variant="outline" className="mr-2">
              {voter.id}
            </Badge>
            <StatusIndicator
              status={voter.status === "active" ? "success" : "warning"}
              text={voter.status === "active" ? "Active" : "Inactive"}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm">
            <Phone className="h-4 w-4 mr-2" />
            Call
          </Button>
          <Button variant="outline" size="sm">
            <Mail className="h-4 w-4 mr-2" />
            Email
          </Button>
          <Button variant="outline" size="sm">
            <MessageSquare className="h-4 w-4 mr-2" />
            SMS
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Profile summary card */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <Avatar className="h-24 w-24">
                  <AvatarImage
                    src={`/thoughtful-artist.png?key=d52jh&height=96&width=96&query=portrait of ${voter.name}`}
                    alt={voter.name}
                  />
                  <AvatarFallback>
                    {voter.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </div>

              <div className="flex-grow space-y-4">
                <div className="flex flex-wrap gap-1">
                  {voter.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className={
                        tag === "Supporter"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : tag === "Volunteer"
                          ? "bg-orange-50 text-[#388E3C] border-orange-200"
                          : tag === "Undecided"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                          : tag === "Opponent"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : tag === "Donor"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : "bg-gray-50 text-gray-700 border-gray-200"
                      }
                    >
                      {tag}
                    </Badge>
                  ))}
                  <Button variant="ghost" size="sm" className="h-6 px-2">
                    <Tag className="h-3 w-3 mr-1" />
                    Add Tag
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <User className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Age & Gender
                      </p>
                      <p className="text-sm font-medium">
                        {voter.age} years, {voter.gender}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="text-sm font-medium">{voter.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="text-sm font-medium">
                        {voter.phone || "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Mail className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="text-sm font-medium">
                        {voter.email || "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Home className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Ward/Booth
                      </p>
                      <p className="text-sm font-medium">
                        {voter.ward}, {voter.booth}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Calendar className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Last Contact
                      </p>
                      <p className="text-sm font-medium">
                        {new Date(voter.lastContact).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Support Score</CardTitle>
            <CardDescription>
              Likelihood of supporting our campaign
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold">
                {voterProfile.riskAssessment.supportScore}%
              </span>
              <Badge
                variant="outline"
                className={
                  voterProfile.riskAssessment.supportScore > 80
                    ? "bg-green-50 text-green-700 border-green-200"
                    : voterProfile.riskAssessment.supportScore > 50
                    ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                    : "bg-red-50 text-red-700 border-red-200"
                }
              >
                {voterProfile.riskAssessment.supportScore > 80
                  ? "Strong Supporter"
                  : voterProfile.riskAssessment.supportScore > 50
                  ? "Leaning Support"
                  : "Needs Persuasion"}
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Turnout Likelihood</span>
                <span className="font-medium">
                  {voterProfile.riskAssessment.turnoutLikelihood}
                </span>
              </div>
              <Progress
                value={
                  voterProfile.riskAssessment.turnoutLikelihood === "High"
                    ? 90
                    : voterProfile.riskAssessment.turnoutLikelihood === "Medium"
                    ? 60
                    : 30
                }
                className="h-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Persuadability</span>
                <span className="font-medium">
                  {voterProfile.riskAssessment.persuadability}
                </span>
              </div>
              <Progress
                value={
                  voterProfile.riskAssessment.persuadability === "High"
                    ? 90
                    : voterProfile.riskAssessment.persuadability === "Medium"
                    ? 60
                    : 30
                }
                className="h-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Influence Level</span>
                <span className="font-medium">
                  {voterProfile.riskAssessment.influenceLevel}
                </span>
              </div>
              <Progress
                value={
                  voterProfile.riskAssessment.influenceLevel === "High"
                    ? 90
                    : voterProfile.riskAssessment.influenceLevel ===
                      "Medium-High"
                    ? 75
                    : voterProfile.riskAssessment.influenceLevel === "Medium"
                    ? 60
                    : 30
                }
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Donations</p>
              <p className="text-2xl font-bold">${totalDonations}</p>
            </div>
            <DollarSign className="h-8 w-8 text-muted-foreground opacity-50" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Volunteer Hours</p>
              <p className="text-2xl font-bold">{totalVolunteerHours}</p>
            </div>
            <Clock className="h-8 w-8 text-muted-foreground opacity-50" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Voting Consistency
              </p>
              <p className="text-2xl font-bold">
                {voterProfile.political.votingConsistency}
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-muted-foreground opacity-50" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Household Influence
              </p>
              <p className="text-2xl font-bold">
                {voterProfile.family.registeredVotersInHousehold}
              </p>
            </div>
            <Users className="h-8 w-8 text-muted-foreground opacity-50" />
          </CardContent>
        </Card>
      </div>

      {/* Main content tabs */}
      <Tabs
        defaultValue="overview"
        className="w-full"
        onValueChange={setActiveTab}
      >
        <TabsList className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="family">Family</TabsTrigger>
          <TabsTrigger value="geographic">Geographic</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="professional">Professional</TabsTrigger>
          <TabsTrigger value="political">Political</TabsTrigger>
          <TabsTrigger value="contact">Contact History</TabsTrigger>
          <TabsTrigger value="donations">Donations</TabsTrigger>
          <TabsTrigger value="volunteer">Volunteer</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <PersonalInfoSection voter={voterProfile} />
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("personal")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Highest Education
                      </p>
                      <p className="text-sm font-medium">
                        {voterProfile.education.level}
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Institutions
                      </p>
                      {voterProfile.education.institutions
                        .slice(0, 1)
                        .map((edu, i) => (
                          <div key={i} className="text-sm">
                            <p className="font-medium">{edu.name}</p>
                            <p>
                              {edu.degree}, {edu.year}
                            </p>
                          </div>
                        ))}
                      {voterProfile.education.institutions.length > 1 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          +{voterProfile.education.institutions.length - 1} more
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("education")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="h-5 w-5 mr-2" />
                    Family
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Marital Status
                      </p>
                      <p className="text-sm font-medium">
                        {voterProfile.family.maritalStatus}
                      </p>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Household Size
                      </p>
                      <p className="text-sm font-medium">
                        {voterProfile.family.householdSize}
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Children
                      </p>
                      <div className="text-sm">
                        {voterProfile.family.children.map((child, i) => (
                          <p key={i}>
                            {child.name}, {child.age} years
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("family")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Geographic
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Residence Type
                      </p>
                      <p className="text-sm font-medium">
                        {voterProfile.geographic.residenceType}
                      </p>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">Ownership</p>
                      <p className="text-sm font-medium">
                        {voterProfile.geographic.homeownership}
                      </p>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Years at Address
                      </p>
                      <p className="text-sm font-medium">
                        {voterProfile.geographic.residenceYears}
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("geographic")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Social Media
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {voterProfile.socialMedia.platforms.map((platform, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center">
                          {platform.name === "Facebook" && (
                            <Facebook className="h-4 w-4 mr-2 text-blue-600" />
                          )}
                          {platform.name === "Twitter" && (
                            <Twitter className="h-4 w-4 mr-2 text-blue-400" />
                          )}
                          {platform.name === "LinkedIn" && (
                            <Linkedin className="h-4 w-4 mr-2 text-blue-700" />
                          )}
                          {platform.name === "Instagram" && (
                            <Instagram className="h-4 w-4 mr-2 text-pink-600" />
                          )}
                          {platform.name === "YouTube" && (
                            <Youtube className="h-4 w-4 mr-2 text-red-600" />
                          )}
                          <span className="text-sm">{platform.handle}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {platform.engagement} engagement
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("social")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2" />
                    Professional
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Current Position
                      </p>
                      <p className="text-sm font-medium">
                        {voterProfile.professional.occupation}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {voterProfile.professional.employer}
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Industry
                      </p>
                      <p className="text-sm">
                        {voterProfile.professional.industry}
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Professional Associations
                      </p>
                      <p className="text-sm">
                        {voterProfile.professional.professionalAssociations[0]}
                      </p>
                      {voterProfile.professional.professionalAssociations
                        .length > 1 && (
                        <p className="text-xs text-muted-foreground">
                          +
                          {voterProfile.professional.professionalAssociations
                            .length - 1}{" "}
                          more
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("professional")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Flag className="h-5 w-5 mr-2" />
                  Political Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Party Affiliation
                    </p>
                    <p className="text-sm font-medium">
                      {voterProfile.political.partyAffiliation}
                    </p>
                    <Separator />
                    <p className="text-sm text-muted-foreground">
                      Registration Date
                    </p>
                    <p className="text-sm font-medium">
                      {new Date(
                        voterProfile.political.registrationDate
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Key Issues</p>
                    <div className="flex flex-wrap gap-1">
                      {voterProfile.political.issueInterests.map((issue, i) => (
                        <Badge key={i} variant="outline">
                          {issue}
                        </Badge>
                      ))}
                    </div>
                    <Separator />
                    <p className="text-sm text-muted-foreground">
                      Event Attendance
                    </p>
                    <p className="text-sm font-medium">
                      {voterProfile.political.eventAttendance.length} events
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Voting History
                    </p>
                    <div className="space-y-1">
                      {voter.votingHistory &&
                        voter.votingHistory.slice(0, 2).map((record, i) => (
                          <div key={i} className="flex justify-between">
                            <p className="text-sm">{record.election}</p>
                            <Badge
                              variant={record.voted ? "default" : "outline"}
                              className="text-xs"
                            >
                              {record.voted ? "Voted" : "Did Not Vote"}
                            </Badge>
                          </div>
                        ))}
                    </div>
                    <Separator />
                    <p className="text-sm text-muted-foreground">
                      Political Donations
                    </p>
                    <p className="text-sm font-medium">
                      {voterProfile.political.politicalDonations.length}{" "}
                      donations
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" size="sm" className="ml-auto" asChild>
                  <Link href="#" onClick={() => setActiveTab("political")}>
                    View Details
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Risk Factors
                      </p>
                      <ul className="space-y-1">
                        {voterProfile.riskAssessment.riskFactors.map(
                          (factor, i) => (
                            <li key={i} className="flex items-start">
                              <XCircle className="h-4 w-4 mr-2 text-red-500 shrink-0 mt-0.5" />
                              <span className="text-sm">{factor}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Opportunities
                      </p>
                      <ul className="space-y-1">
                        {voterProfile.riskAssessment.opportunities.map(
                          (opportunity, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle2 className="h-4 w-4 mr-2 text-green-500 shrink-0 mt-0.5" />
                              <span className="text-sm">{opportunity}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Notes & Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Voter Notes
                      </p>
                      <p className="text-sm">
                        {voter.notes || "No notes available."}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Recommended Actions
                      </p>
                      <ul className="space-y-1">
                        <li className="flex items-start">
                          <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                          <span className="text-sm">
                            Follow up about environmental policy concerns
                          </span>
                        </li>
                        <li className="flex items-start">
                          <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                          <span className="text-sm">
                            Invite to upcoming town hall on education
                          </span>
                        </li>
                        <li className="flex items-start">
                          <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                          <span className="text-sm">
                            Ask about volunteering for phone banking again
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="ml-auto" asChild>
                    <Link href="#" onClick={() => setActiveTab("notes")}>
                      View Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="personal">
            <PersonalInfoSection voter={voterProfile} />
          </TabsContent>

          <TabsContent value="education">
            <EducationSection education={voterProfile.education} />
          </TabsContent>

          <TabsContent value="family">
            <FamilySection family={voterProfile.family} />
          </TabsContent>

          <TabsContent value="geographic">
            <GeographicSection geographic={voterProfile.geographic} />
          </TabsContent>

          <TabsContent value="social">
            <SocialMediaSection socialMedia={voterProfile.socialMedia} />
          </TabsContent>

          <TabsContent value="professional">
            <ProfessionalSection professional={voterProfile.professional} />
          </TabsContent>

          <TabsContent value="political">
            <PoliticalSection
              political={voterProfile.political}
              votingHistory={voter.votingHistory}
            />
          </TabsContent>

          <TabsContent value="contact">
            <ContactHistorySection contactHistory={voter.contactHistory} />
          </TabsContent>

          <TabsContent value="donations">
            <DonationSection donations={voterProfile.donations} />
          </TabsContent>

          <TabsContent value="volunteer">
            <VolunteerSection
              volunteerHistory={voterProfile.volunteerHistory}
            />
          </TabsContent>

          <TabsContent value="notes">
            <NotesSection
              notes={voter.notes}
              riskAssessment={voterProfile.riskAssessment}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
