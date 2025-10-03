import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Book,
  Briefcase,
  Building,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Edit,
  Facebook,
  GraduationCap,
  Home,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Star,
  Twitter,
  User,
  Users,
  XCircle,
  Youtube,
  Globe,
} from "lucide-react";
import type { Voter } from "../voter-database/types";

// Personal Information Section
export function PersonalInfoSection({ voter }: { voter: Voter }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="text-base font-medium">{voter.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Voter ID</p>
              <p className="text-base font-medium">{voter.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Age</p>
              <p className="text-base font-medium">{voter.age} years</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Gender</p>
              <p className="text-base font-medium">{voter.gender}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge
                variant={voter.status === "active" ? "default" : "secondary"}
              >
                {voter.status === "active" ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center mb-1">
                <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Phone Number</p>
              </div>
              <p className="text-base font-medium">
                {voter.phone || "Not provided"}
              </p>
            </div>
            <div>
              <div className="flex items-center mb-1">
                <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Email Address</p>
              </div>
              <p className="text-base font-medium">
                {voter.email || "Not provided"}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center mb-1">
              <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Address</p>
            </div>
            <p className="text-base font-medium">{voter.address}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Ward</p>
              <p className="text-base font-medium">{voter.ward}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Booth</p>
              <p className="text-base font-medium">{voter.booth}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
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
            <Button variant="outline" size="sm" className="h-6">
              <Plus className="h-3 w-3 mr-1" />
              Add Tag
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Education Section
export function EducationSection({ education }: { education: any }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Education Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Highest Level of Education
              </p>
              <p className="text-base font-medium">{education.level}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Educational Interests
            </p>
            <div className="flex flex-wrap gap-2">
              {education.interests.map((interest: string, i: number) => (
                <Badge key={i} variant="outline">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Education History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {education.institutions.map((institution: any, i: number) => (
              <div key={i} className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-base font-medium">{institution.name}</p>
                    <p className="text-sm">{institution.degree}</p>
                    <p className="text-sm text-muted-foreground">
                      {institution.year}
                    </p>
                  </div>
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                </div>
                {i < education.institutions.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Educational Implications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Policy Interests Based on Education
              </p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <Book className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Likely interested in education policy reform
                  </span>
                </li>
                <li className="flex items-start">
                  <Book className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    May respond to environmental policy messaging
                  </span>
                </li>
                <li className="flex items-start">
                  <Book className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Higher education background suggests data-driven approach
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Family Section
export function FamilySection({ family }: { family: any }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Family Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Marital Status</p>
              <p className="text-base font-medium">{family.maritalStatus}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Household Size</p>
              <p className="text-base font-medium">
                {family.householdSize} people
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Registered Voters</p>
              <p className="text-base font-medium">
                {family.registeredVotersInHousehold} in household
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Family Members</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {family.spouseName && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Spouse</p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center mr-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-base font-medium">{family.spouseName}</p>
                  <p className="text-sm text-muted-foreground">Spouse</p>
                </div>
              </div>
              <Separator />
            </div>
          )}

          {family.children && family.children.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Children</p>
              <div className="space-y-3">
                {family.children.map((child: any, i: number) => (
                  <div key={i} className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center mr-3">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-base font-medium">{child.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {child.age} years old
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Family Influence</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Campaign Implications
              </p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <Users className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Family-oriented messaging may resonate well
                  </span>
                </li>
                <li className="flex items-start">
                  <Users className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Consider outreach to other voting-age family members
                  </span>
                </li>
                <li className="flex items-start">
                  <Users className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Education policy may be important due to school-age children
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Geographic Section
export function GeographicSection({ geographic }: { geographic: any }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Residence Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Residence Type</p>
              <p className="text-base font-medium">
                {geographic.residenceType}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ownership Status</p>
              <p className="text-base font-medium">
                {geographic.homeownership}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Years at Current Address
              </p>
              <p className="text-base font-medium">
                {geographic.residenceYears} years
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Neighborhood Demographics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Median Income</p>
              <p className="text-base font-medium">
                {geographic.neighborhoodDemographics.medianIncome}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Median Age</p>
              <p className="text-base font-medium">
                {geographic.neighborhoodDemographics.medianAge} years
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Political Leaning</p>
              <p className="text-base font-medium">
                {geographic.neighborhoodDemographics.politicalLeaning}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Address History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Previous Addresses
              </p>
              <div className="space-y-3">
                {geographic.previousAddresses.map(
                  (address: string, i: number) => (
                    <div key={i} className="flex items-start">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground shrink-0 mt-0.5" />
                      <p className="text-sm">{address}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Geographic Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Campaign Implications
              </p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <Home className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Homeowner likely concerned with property taxes and local
                    development
                  </span>
                </li>
                <li className="flex items-start">
                  <Home className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Long-term resident suggests strong community ties
                  </span>
                </li>
                <li className="flex items-start">
                  <Home className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Neighborhood demographics indicate moderate political views
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Social Media Section
export function SocialMediaSection({ socialMedia }: { socialMedia: any }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Social Media Presence</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            {socialMedia.platforms.map((platform: any, i: number) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center">
                  {platform.name === "Facebook" && (
                    <Facebook className="h-5 w-5 mr-3 text-blue-600" />
                  )}
                  {platform.name === "Twitter" && (
                    <Twitter className="h-5 w-5 mr-3 text-blue-400" />
                  )}
                  {platform.name === "LinkedIn" && (
                    <Linkedin className="h-5 w-5 mr-3 text-blue-700" />
                  )}
                  {platform.name === "Instagram" && (
                    <Instagram className="h-5 w-5 mr-3 text-pink-600" />
                  )}
                  {platform.name === "YouTube" && (
                    <Youtube className="h-5 w-5 mr-3 text-red-600" />
                  )}
                  <div>
                    <p className="text-base font-medium">{platform.name}</p>
                    <p className="text-sm">{platform.handle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline">
                    {platform.engagement} engagement
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    Last checked: {platform.lastChecked}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Social Media Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Political Posts</p>
              <p className="text-base font-medium">
                {socialMedia.politicalPosts} in the last year
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Sentiment Analysis
              </p>
              <p className="text-base font-medium">
                {socialMedia.sentimentAnalysis.includes("positive")
                  ? "Positive"
                  : socialMedia.sentimentAnalysis.includes("negative")
                  ? "Negative"
                  : "Neutral"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">
              Content Analysis
            </p>
            <p className="text-sm">{socialMedia.sentimentAnalysis}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Social Media Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Campaign Implications
              </p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <Globe className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Active on Twitter - consider targeted messaging
                  </span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Responds positively to environmental content
                  </span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Potential social media amplifier for campaign messages
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Professional Section
export function ProfessionalSection({ professional }: { professional: any }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Current Employment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Occupation</p>
              <p className="text-base font-medium">{professional.occupation}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Employer</p>
              <p className="text-base font-medium">{professional.employer}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Industry</p>
              <p className="text-base font-medium">{professional.industry}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Work Address</p>
              <p className="text-base font-medium">
                {professional.workAddress}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Employment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {professional.previousEmployment.map((job: any, i: number) => (
              <div key={i} className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-base font-medium">{job.employer}</p>
                    <p className="text-sm">{job.role}</p>
                    <p className="text-sm text-muted-foreground">{job.years}</p>
                  </div>
                  <Briefcase className="h-5 w-5 text-muted-foreground" />
                </div>
                {i < professional.previousEmployment.length - 1 && (
                  <Separator />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Professional Associations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {professional.professionalAssociations.map(
              (association: string, i: number) => (
                <div key={i} className="flex items-start">
                  <Building className="h-4 w-4 mr-2 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-sm">{association}</p>
                </div>
              )
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Professional Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Campaign Implications
              </p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <Briefcase className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Technology industry background - likely interested in
                    innovation policies
                  </span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Marketing expertise could be valuable for campaign
                  </span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Chamber of Commerce connection suggests business policy
                    interest
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Political Section
export function PoliticalSection({
  political,
  votingHistory,
}: {
  political: any;
  votingHistory: any;
}) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Political Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Party Affiliation</p>
              <p className="text-base font-medium">
                {political.partyAffiliation}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Registration Date</p>
              <p className="text-base font-medium">
                {new Date(political.registrationDate).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Voting Consistency
              </p>
              <p className="text-base font-medium">
                {political.votingConsistency}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Key Issues</p>
            <div className="flex flex-wrap gap-2">
              {political.issueInterests.map((issue: string, i: number) => (
                <Badge key={i} variant="outline">
                  {issue}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Voting History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {votingHistory &&
              votingHistory.map((record: any, i: number) => (
                <div key={i} className="flex justify-between items-center">
                  <div>
                    <p className="text-base font-medium">{record.election}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(record.date).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    variant={record.voted ? "default" : "outline"}
                    className={
                      record.voted
                        ? "bg-green-100 text-green-800 hover:bg-green-100"
                        : "bg-gray-100 text-gray-800"
                    }
                  >
                    {record.voted ? "Voted" : "Did Not Vote"}
                  </Badge>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Event Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {political.eventAttendance.map((event: any, i: number) => (
              <div key={i} className="space-y-2">
                <div>
                  <p className="text-base font-medium">{event.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-sm">{event.feedback}</p>
                {i < political.eventAttendance.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Political Donations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {political.politicalDonations.map((donation: any, i: number) => (
              <div key={i} className="flex justify-between items-center">
                <div>
                  <p className="text-base font-medium">{donation.recipient}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(donation.date).toLocaleDateString()}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="bg-purple-50 text-purple-700 border-purple-200"
                >
                  {donation.amount}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Contact History Section
export function ContactHistorySection({
  contactHistory,
}: {
  contactHistory: any;
}) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Contact History</CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add Contact
          </Button>
        </CardHeader>
        <CardContent>
          {contactHistory && contactHistory.length > 0 ? (
            <div className="space-y-6">
              {contactHistory.map((contact: any, i: number) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center">
                        {contact.type === "phone" && (
                          <Phone className="h-4 w-4 mr-2 text-primary" />
                        )}
                        {contact.type === "email" && (
                          <Mail className="h-4 w-4 mr-2 text-primary" />
                        )}
                        {contact.type === "sms" && (
                          <MessageSquare className="h-4 w-4 mr-2 text-primary" />
                        )}
                        {contact.type === "door" && (
                          <Home className="h-4 w-4 mr-2 text-primary" />
                        )}
                        {contact.type === "event" && (
                          <Calendar className="h-4 w-4 mr-2 text-primary" />
                        )}
                        <p className="text-base font-medium">
                          {contact.type === "phone" && "Phone Call"}
                          {contact.type === "email" && "Email"}
                          {contact.type === "sms" && "SMS"}
                          {contact.type === "door" && "Door Knock"}
                          {contact.type === "event" && "Event"}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(contact.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        contact.outcome === "positive"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : contact.outcome === "neutral"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                          : contact.outcome === "negative"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-gray-50 text-gray-700 border-gray-200"
                      }
                    >
                      {contact.outcome === "positive" && "Positive"}
                      {contact.outcome === "neutral" && "Neutral"}
                      {contact.outcome === "negative" && "Negative"}
                      {contact.outcome === "no-contact" && "No Contact"}
                    </Badge>
                  </div>
                  <p className="text-sm">{contact.notes}</p>
                  <p className="text-xs text-muted-foreground">
                    By: {contact.campaignMember}
                  </p>
                  {i < contactHistory.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-muted-foreground">
              <p>No contact history available</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Contact Methods</p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {["Phone", "Email", "SMS", "Door", "Event"].map((method) => {
                  const count =
                    contactHistory?.filter(
                      (c: any) => c.type.toLowerCase() === method.toLowerCase()
                    ).length || 0;

                  return (
                    <Card key={method} className="p-3 text-center">
                      <p className="text-2xl font-bold">{count}</p>
                      <p className="text-xs text-muted-foreground">{method}</p>
                    </Card>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Response Outcomes</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {["Positive", "Neutral", "Negative", "No Contact"].map(
                  (outcome) => {
                    const count =
                      contactHistory?.filter(
                        (c: any) =>
                          c.outcome.toLowerCase() ===
                          outcome.toLowerCase().replace(" ", "-")
                      ).length || 0;

                    return (
                      <Card key={outcome} className="p-3 text-center">
                        <p className="text-2xl font-bold">{count}</p>
                        <p className="text-xs text-muted-foreground">
                          {outcome}
                        </p>
                      </Card>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Donation Section
export function DonationSection({ donations }: { donations: any }) {
  const totalAmount = donations.reduce(
    (sum: number, donation: any) => sum + donation.amount,
    0
  );
  const recurringAmount = donations
    .filter((donation: any) => donation.recurring)
    .reduce((sum: number, donation: any) => sum + donation.amount, 0);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Donation Summary</CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Record Donation
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Total Donations</p>
              <p className="text-2xl font-bold">${totalAmount}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Recurring Monthly</p>
              <p className="text-2xl font-bold">${recurringAmount}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">
                Number of Donations
              </p>
              <p className="text-2xl font-bold">{donations.length}</p>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Donation History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {donations.map((donation: any, i: number) => (
              <div key={i} className="flex justify-between items-center">
                <div>
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-2 text-primary" />
                    <p className="text-base font-medium">${donation.amount}</p>
                    {donation.recurring && (
                      <Badge
                        variant="outline"
                        className="ml-2 bg-blue-50 text-blue-700 border-blue-200"
                      >
                        Recurring
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm">{donation.campaign}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(donation.date).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant="outline">{donation.method}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Donation Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Donation Frequency
              </p>
              <div className="h-[200px] w-full bg-muted rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">
                  Donation frequency chart would appear here
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Donation by Campaign
              </p>
              <div className="h-[200px] w-full bg-muted rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">
                  Donation by campaign chart would appear here
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Volunteer Section
export function VolunteerSection({
  volunteerHistory,
}: {
  volunteerHistory: any;
}) {
  const totalHours = volunteerHistory.reduce(
    (sum: number, record: any) => sum + record.hours,
    0
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Volunteer Summary</CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add Volunteer Activity
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Total Hours</p>
              <p className="text-2xl font-bold">{totalHours}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Activities</p>
              <p className="text-2xl font-bold">{volunteerHistory.length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Performance</p>
              <p className="text-2xl font-bold">
                {volunteerHistory.some(
                  (v: any) => v.performance === "Excellent"
                )
                  ? "Excellent"
                  : "Good"}
              </p>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Volunteer History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {volunteerHistory.map((record: any, i: number) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-base font-medium">{record.role}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(record.date).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      record.performance === "Excellent"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : record.performance === "Good"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-yellow-50 text-yellow-700 border-yellow-200"
                    }
                  >
                    {record.performance}
                  </Badge>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  <p className="text-sm">{record.hours} hours</p>
                </div>
                <p className="text-sm">{record.notes}</p>
                {i < volunteerHistory.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Volunteer Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground mb-1">
                Recommended Roles
              </p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Phone Banking - Based on previous excellent performance
                  </span>
                </li>
                <li className="flex items-start">
                  <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Event Organization - Matches professional skills
                  </span>
                </li>
                <li className="flex items-start">
                  <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Digital Campaign Support - Aligns with social media presence
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Notes Section
export function NotesSection({
  notes,
  riskAssessment,
}: {
  notes: any;
  riskAssessment: any;
}) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Voter Notes</CardTitle>
          <Button size="sm">
            <Edit className="h-4 w-4 mr-1" />
            Edit Notes
          </Button>
        </CardHeader>
        <CardContent>
          {notes ? (
            <p className="text-sm">{notes}</p>
          ) : (
            <p className="text-sm text-muted-foreground italic">
              No notes available for this voter.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Support Score</p>
              <div className="flex items-center space-x-4">
                <Progress
                  value={riskAssessment.supportScore}
                  className="h-2 flex-1"
                />
                <span className="text-sm font-medium">
                  {riskAssessment.supportScore}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Risk Factors
                </p>
                <ul className="space-y-1">
                  {riskAssessment.riskFactors.map(
                    (factor: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <XCircle className="h-4 w-4 mr-2 text-red-500 shrink-0 mt-0.5" />
                        <span className="text-sm">{factor}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Opportunities
                </p>
                <ul className="space-y-1">
                  {riskAssessment.opportunities.map(
                    (opportunity: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm">{opportunity}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recommended Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ul className="space-y-3">
              <li className="flex items-start">
                <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">
                    Follow up about environmental policy concerns
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Based on social media activity and expressed interests
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">
                    Invite to upcoming town hall on education
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Relevant to family with school-age children
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">
                    Ask about volunteering for phone banking again
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Previous excellent performance in this role
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Star className="h-4 w-4 mr-2 text-[#4CAF50] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">
                    Address concerns about property tax proposal
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Identified as a key risk factor
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Risk Assessment Section
export function RiskAssessmentSection({
  riskAssessment,
}: {
  riskAssessment: any;
}) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Support Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">Support Score</p>
              <p className="text-sm font-medium">
                {riskAssessment.supportScore}%
              </p>
            </div>
            <Progress value={riskAssessment.supportScore} className="h-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Turnout Likelihood
              </p>
              <p className="text-base font-medium">
                {riskAssessment.turnoutLikelihood}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Persuadability</p>
              <p className="text-base font-medium">
                {riskAssessment.persuadability}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
