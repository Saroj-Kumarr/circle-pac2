"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  Clock,
  Users,
  TrendingUp,
  AlertTriangle,
  Briefcase,
  GraduationCap,
  Heart,
  MessageSquare,
  Building,
  Vote,
  Target,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { t } from "i18next";

// (interfaces unchanged)...

export default function VoterDetailsPage() {
  const params = useParams();
  const voterId = params.id as string;

  const [voter, setVoter] = useState<Voter | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all voters and filter by ID
  const fetchVoterDetails = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://cpac.marketsverse.com/admin/v1/get/all/voters",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: VotersResponse = await response.json();

      if (result.status && result.data) {
        const foundVoter = result.data.find((v) => v._id === voterId);
        if (foundVoter) {
          setVoter(foundVoter);
        } else {
          throw new Error("Voter not found");
        }
      } else {
        throw new Error(result.message || "Failed to fetch voter data");
      }
    } catch (error: any) {
      console.error("❌ Error fetching voter:", error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (voterId) {
      fetchVoterDetails();
    }
  }, [voterId]);

  // Helper functions
  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-50 text-green-700 border-green-200";
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "inactive":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getSupportScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2 text-lg">{t("voter_loading")}</span>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto p-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {t("voter_loading")} {error}
              <Button
                variant="link"
                className="h-auto p-0 text-red-600 underline ml-2"
                onClick={fetchVoterDetails}
              >
                {t("voter_try_again")}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </DashboardLayout>
    );
  }

  if (!voter) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto p-6">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{t("voter_not_found")}</AlertDescription>
          </Alert>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t("back")}
            </Button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {t("page_title")}
              </h1>
              <p className="text-muted-foreground">{t("page_subtitle")}</p>
            </div>
          </div>
          <Button variant="outline" onClick={fetchVoterDetails}>
            <RefreshCw className="h-4 w-4 mr-2" />
            {t("refresh")}
          </Button>
        </div>

        {/* Main Profile Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <Avatar className="h-20 w-20">
                <AvatarImage src={voter.voter_avatarUrl} />
                <AvatarFallback className="text-lg">
                  {getInitials(voter.voter_fullName)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {voter.voter_fullName}
                    </h2>
                    <p className="text-muted-foreground">
                      {t("label_id")}: {voter.voter_voterId}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge
                        variant="outline"
                        className={getStatusColor(voter.voter_status)}
                      >
                        {voter.voter_status}
                      </Badge>
                      {voter.voter_tags?.map((tag, index) => (
                        <Badge key={index} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {voter.voter_supportScore && (
                    <div className="text-right">
                      <div
                        className={`text-3xl font-bold ${getSupportScoreColor(
                          voter.voter_supportScore.percent
                        )}`}
                      >
                        {voter.voter_supportScore.percent}%
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {voter.voter_supportScore.label}
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {voter.voter_age &&
                        t("years_gender", {
                          years: voter.voter_age,
                          gender: voter.voter_gender,
                        })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{voter.voter_phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{voter.voter_email || t("no_email")}</span>
                  </div>
                </div>

                {voter.voter_address && (
                  <div className="flex items-start gap-2 text-sm mt-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span>
                      {voter.voter_address.address_line1}
                      {voter.voter_address.address_line2 &&
                        `, ${voter.voter_address.address_line2}`}
                      <br />
                      {voter.voter_address.city}, {voter.voter_address.state}{" "}
                      {voter.voter_address.postalCode}
                      <br />
                      {voter.voter_wardBooth ||
                        `${voter.voter_address.ward} - ${voter.voter_address.booth}`}
                    </span>
                  </div>
                )}

                {voter.voter_notes && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">{voter.voter_notes}</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        {voter.voter_quickStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  {t("quick_total_donations")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(voter.voter_quickStats.totalDonations)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {t("quick_volunteer_hours")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {voter.voter_quickStats.volunteerHours}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Vote className="h-4 w-4" />
                  {t("quick_voting_consistency")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {voter.voter_quickStats.votingConsistencyPct}%
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  {t("quick_household_influence")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {voter.voter_quickStats.householdInfluence}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Detailed Information Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">{t("tabs_overview")}</TabsTrigger>
            <TabsTrigger value="political">{t("tabs_political")}</TabsTrigger>
            <TabsTrigger value="engagement">{t("tabs_engagement")}</TabsTrigger>
            <TabsTrigger value="history">{t("tabs_history")}</TabsTrigger>
            <TabsTrigger value="family">{t("tabs_family")}</TabsTrigger>
            <TabsTrigger value="insights">{t("tabs_insights")}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Support Score Details */}
              {voter.voter_supportScore && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      {t("overview_support_analysis")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{t("overview_support_score")}</span>
                        <span>{voter.voter_supportScore.percent}%</span>
                      </div>
                      <Progress value={voter.voter_supportScore.percent} />
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      <div className="flex justify-between">
                        <span className="text-sm">
                          {t("overview_turnout_likelihood")}
                        </span>
                        <Badge variant="outline">
                          {voter.voter_supportScore.turnoutLikelihood}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">
                          {t("overview_persuadability")}
                        </span>
                        <Badge variant="outline">
                          {voter.voter_supportScore.persuadability}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">
                          {t("overview_influence_level")}
                        </span>
                        <Badge variant="outline">
                          {voter.voter_supportScore.influenceLevel}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Employment Information */}
              {voter.currentEmployment && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      {t("overview_employment")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="font-medium">
                        {voter.currentEmployment.occupation}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {voter.currentEmployment.employer} •{" "}
                        {voter.currentEmployment.industry}
                      </p>
                    </div>
                    {voter.currentEmployment.workAddress && (
                      <div className="flex items-start gap-2 text-sm">
                        <Building className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <span>{voter.currentEmployment.workAddress}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Education */}
              {voter.educationSummary && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5" />
                      {t("overview_education")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium mb-2">
                      {voter.educationSummary.highestLevel}
                    </p>
                    {voter.educationSummary.interests.length > 0 && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {t("overview_interests")}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {voter.educationSummary.interests.map(
                            (interest, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs"
                              >
                                {interest}
                              </Badge>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Family Summary */}
              {voter.familySummary && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      {t("overview_family_info")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">
                        {t("overview_marital_status")}
                      </span>
                      <span className="font-medium">
                        {voter.familySummary.maritalStatus}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">
                        {t("overview_household_size")}
                      </span>
                      <span className="font-medium">
                        {voter.familySummary.householdSize}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">
                        {t("overview_registered_voters")}
                      </span>
                      <span className="font-medium">
                        {voter.familySummary.registeredVoters}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Political Tab */}
          <TabsContent value="political" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {voter.politicalProfile && (
                <Card>
                  <CardHeader>
                    <CardTitle>{t("political_profile")}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {t("political_party_affiliation")}
                      </p>
                      <p className="font-medium">
                        {voter.politicalProfile.partyAffiliation ||
                          "Independent"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {t("political_registration_date")}
                      </p>
                      <p className="font-medium">
                        {formatDate(voter.politicalProfile.registrationDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {t("political_voting_consistency")}
                      </p>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={voter.politicalProfile.votingConsistency}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium">
                          {voter.politicalProfile.votingConsistency}%
                        </span>
                      </div>
                    </div>
                    {voter.politicalProfile.keyIssues.length > 0 && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {t("political_key_issues")}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {voter.politicalProfile.keyIssues.map(
                            (issue, index) => (
                              <Badge key={index} variant="outline">
                                {issue}
                              </Badge>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {voter.riskAssessment && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      {t("risk_assessment")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {t("risk_support_score")}
                      </p>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={voter.riskAssessment.supportScore}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium">
                          {voter.riskAssessment.supportScore}%
                        </span>
                      </div>
                    </div>

                    {voter.riskAssessment.riskFactors.length > 0 && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {t("risk_risk_factors")}
                        </p>
                        <div className="space-y-1">
                          {voter.riskAssessment.riskFactors.map(
                            (factor, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 text-sm"
                              >
                                <AlertTriangle className="h-3 w-3 text-red-500" />
                                <span>{factor}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {voter.riskAssessment.opportunities.length > 0 && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {t("risk_opportunities")}
                        </p>
                        <div className="space-y-1">
                          {voter.riskAssessment.opportunities.map(
                            (opportunity, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 text-sm"
                              >
                                <TrendingUp className="h-3 w-3 text-green-500" />
                                <span>{opportunity}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Engagement Tab */}
          <TabsContent value="engagement" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {voter.donations && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      {t("engagement_donations")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {t("engagement_total_amount")}
                        </p>
                        <p className="text-xl font-bold">
                          {formatCurrency(voter.donations.totalAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {t("engagement_monthly_recurring")}
                        </p>
                        <p className="text-xl font-bold">
                          {formatCurrency(voter.donations.recurringMonthly)}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {t("engagement_number_of_donations")}
                      </p>
                      <p className="font-medium">
                        {voter.donations.numberOfDonations}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {voter.volunteer && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5" />
                      {t("engagement_volunteer_activity")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {t("engagement_total_hours")}
                        </p>
                        <p className="text-xl font-bold">
                          {voter.volunteer.totalHours}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {t("engagement_activities")}
                        </p>
                        <p className="text-xl font-bold">
                          {voter.volunteer.activitiesCount}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {t("engagement_performance")}
                      </p>
                      <Badge
                        variant="outline"
                        className="bg-green-50 text-green-700 border-green-200"
                      >
                        {voter.volunteer.performance}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {voter.recommendedActions &&
                voter.recommendedActions.length > 0 && (
                  <Card className="md:col-span-2">
                    <CardHeader>
                      <CardTitle>
                        {t("engagement_recommended_actions")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {voter.recommendedActions.map((action, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 p-2 bg-blue-50 rounded"
                          >
                            <Target className="h-4 w-4 text-blue-600" />
                            <span className="text-sm">{action}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            <div className="grid grid-cols-1 gap-6">
              {voter.voter_contact_history &&
                voter.voter_contact_history.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("history_contact_history")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {voter.voter_contact_history.map((contact, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded"
                          >
                            <div className="flex items-center gap-3">
                              <MessageSquare className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{contact.method}</p>
                                <p className="text-sm text-muted-foreground">
                                  {formatDate(contact.date)}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                contact.outcome === "Positive"
                                  ? "bg-green-50 text-green-700"
                                  : contact.outcome === "Negative"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-yellow-50 text-yellow-700"
                              }
                            >
                              {contact.outcome}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

              {voter.voter_voting_history &&
                voter.voter_voting_history.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("history_voting_history")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {voter.voter_voting_history.map((election, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded"
                          >
                            <div className="flex items-center gap-3">
                              <Vote className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">
                                  {election.electionName}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {formatDate(election.electionDate)}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                election.voted
                                  ? "bg-green-50 text-green-700"
                                  : "bg-red-50 text-red-700"
                              }
                            >
                              {election.voted
                                ? t("history_voted")
                                : t("history_did_not_vote")}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

              {voter.voter_donation_history &&
                voter.voter_donation_history.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("history_donation_history")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {voter.voter_donation_history.map((donation, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded"
                          >
                            <div className="flex items-center gap-3">
                              <DollarSign className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">
                                  {donation.description}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {formatDate(donation.date)} •{" "}
                                  {donation.method}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold">
                                {formatCurrency(donation.amount)}
                              </p>
                              <Badge variant="outline">{donation.type}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
            </div>
          </TabsContent>

          {/* Family Tab */}
          <TabsContent value="family" className="space-y-4">
            {voter.familyMembers && voter.familyMembers.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>{t("family_members")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {voter.familyMembers.map((member, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded"
                      >
                        <div className="flex items-center gap-3">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {member.relationship}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {member.age} {member.age && t("years")}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {voter.geographicInsights &&
                voter.geographicInsights.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("insights_geographic")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {voter.geographicInsights.map((insight, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <p className="text-sm">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

              {voter.professionalInsights &&
                voter.professionalInsights.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("insights_professional")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {voter.professionalInsights.map((insight, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Briefcase className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <p className="text-sm">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

              {voter.socialMediaInsights &&
                voter.socialMediaInsights.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("insights_social")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {voter.socialMediaInsights.map((insight, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <p className="text-sm">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

              {voter.familyInfluence && voter.familyInfluence.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>{t("insights_family_influence")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {voter.familyInfluence.map((influence, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-sm">{influence}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer Information */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <span>
                  {t("footer_profile_completion", {
                    done: voter.steps_completed,
                  })}
                </span>
                <Progress
                  value={(voter.steps_completed / 11) * 100}
                  className="w-32"
                />
              </div>
              <div className="flex items-center gap-4">
                <span>
                  {t("footer_created", { date: formatDate(voter.createdAt) })}
                </span>
                <span>
                  {t("footer_updated", { date: formatDate(voter.updatedAt) })}
                </span>
                {voter.voter_lastContactedAt && (
                  <span>
                    {t("footer_last_contact", {
                      date: formatDate(voter.voter_lastContactedAt),
                    })}
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
