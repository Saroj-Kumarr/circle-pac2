"use client";

import { useState, useEffect } from "react";
import { FilterSidebar } from "./filter-sidebar";
import { VoterTable } from "./voter-table";
import { ActionToolbar } from "./action-toolbar";
import { ImportModal } from "./import-modal";
import ExportModal from "./export-modal"; // UPDATED: Import the new ExportModal
import { VoterDetailDrawer } from "./voter-detail-drawer";
import { TagManagementModal } from "./tag-management-modal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatusIndicator } from "@/components/status-indicator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Upload,
  RefreshCw,
  MapPin,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

// UPDATED: Districts list with correct 11 Karnataka districts
const DISTRICTS = [
  "bangalore",
  "chikkamagaluru",
  "chitradurga",
  "dakshina kannada",
  "hassan",
  "kodagu",
  "kolara",
  "mandya",
  "mysore",
  "shimoga",
  "tumkuru",
];

// Updated API Voter Type to match actual API response
interface ApiVoter {
  _id: string;
  voter_fullName: string;
  voter_voterId?: string | null;
  voter_status: string;
  voter_age?: number | null;
  voter_gender?: string | null;
  voter_phone: string;
  voter_email?: string | null;
  voter_tags: string[];
  voter_wardBooth?: string | null;
  voter_lastContactedAt?: string | null;
  voter_notes?: string;
  // Flat address properties (matching actual API response)
  houseNo?: string;
  street?: string;
  postalCode?: string | null;
  hcName?: string;
  vwName?: string;
  relationName?: string;
  allotSlno?: string;
  allotMemno?: string;
  slNo?: string;
  tlukSlno?: string;
  createdAt: string;
  updatedAt: string;
  __v?: number;
  riskAssessment?: {
    riskFactors: any[];
    opportunities: any[];
  };
  recommendedActions?: any[];
  eventAttendance?: any[];
  politicalDonations?: any[];
  geographicInsights?: any[];
  professionalAssociations?: any[];
  professionalInsights?: any[];
  socialMediaPresence?: any[];
  socialMediaInsights?: any[];
  educationalImplications?: any[];
  familyMembers?: any[];
  familyInfluence?: any[];
  voter_address_history?: any[];
  voter_donation_history?: any[];
  voter_volunteer_history?: any[];
  voter_contact_history?: any[];
  voter_voting_history?: any[];
  voter_event_attendance?: any[];
  voter_political_donation?: any[];
  voter_employment_history?: any[];
  voter_education_history?: any[];
  steps_completed?: number;
}

// Transformed Voter Type for UI
interface Voter {
  id: string;
  name: string;
  voterId: string;
  status: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  tags: string[];
  ward: string;
  booth: string;
  address: string;
  lastContact: string;
  createdAt: string;
}

// Updated API Response Types with pagination
interface VotersResponse {
  status: boolean;
  total: number;
  page: number;
  limit: number;
  data: ApiVoter[];
  message: string;
}

interface TagCount {
  _id: string;
  count: number;
}

interface ExtraCount {
  _id: null;
  missingPhone: number;
  missingEmail: number;
  untagged: number;
  inactive: number;
}

interface AnalyticsResponse {
  status: boolean;
  data: {
    tagCounts: TagCount[];
    extraCounts: ExtraCount[];
  };
  message: string;
}

// Server filter tracking interface
interface ServerFilterInfo {
  district: string;
  totalForDistrict: number;
  isDistrictFiltered: boolean;
}

export function VoterDatabasePage() {
  const [activeTab, setActiveTab] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const [selectedVoter, setSelectedVoter] = useState<Voter | null>(null);
  const [selectedVoters, setSelectedVoters] = useState<string[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [filters, setFilters] = useState({
    ward: [],
    booth: [],
    tags: [],
    status: [],
    ageRange: [18, 90],
    lastContactRange: ["", ""],
  });
  const [searchQuery, setSearchQuery] = useState("");

  const { t } = useTranslation("common");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // API State
  const [votersData, setVotersData] = useState<Voter[]>([]);
  const [analyticsData, setAnalyticsData] = useState<
    AnalyticsResponse["data"] | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // NEW: Server filter tracking
  const [serverFilterInfo, setServerFilterInfo] = useState<ServerFilterInfo>({
    district: "all",
    totalForDistrict: 0,
    isDistrictFiltered: false,
  });

  const router = useRouter();

  // Updated transform function to handle actual API structure
  const transformVoterData = (apiVoters: ApiVoter[]): Voter[] => {
    console.log("🔄 Transforming voter data, count:", apiVoters.length);

    return apiVoters.map((voter) => {
      // Build address from flat properties
      const addressParts = [
        voter.houseNo,
        voter.street,
        voter.hcName,
        voter.vwName,
      ].filter(Boolean);

      const fullAddress = addressParts.join(", ");

      const transformedVoter: Voter = {
        id: voter._id,
        name: voter.voter_fullName || "",
        voterId: voter.voter_voterId || "",
        status: voter.voter_status || "Active",
        age: voter.voter_age || 0,
        gender: voter.voter_gender || "",
        phone: voter.voter_phone || "",
        email: voter.voter_email || "",
        tags: voter.voter_tags || [],
        ward: voter.vwName || "",
        booth: voter.voter_wardBooth || "",
        address: fullAddress,
        lastContact: voter.voter_lastContactedAt || voter.updatedAt || "",
        createdAt: voter.createdAt || "",
      };

      return transformedVoter;
    });
  };

  // Updated fetchVoters function with server filter tracking
  const fetchVoters = async (district?: string, page: number = 1) => {
    console.log(
      "🚀 Fetching voters for district:",
      district || "all",
      "page:",
      page
    );
    setIsLoading(true);
    setError(null);

    try {
      // Build URL with pagination parameters
      const baseUrl = "https://cpac.marketsverse.com/admin/v1/get/all/voters";
      const params = new URLSearchParams();

      if (district && district !== "all") {
        params.append("district", district);
      }

      params.append("page", page.toString());
      params.append("limit", itemsPerPage.toString());

      const apiUrl = `${baseUrl}?${params.toString()}`;
      console.log("📡 API URL:", apiUrl);

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: VotersResponse = await response.json();

      console.log("✅ API Response:", {
        status: result.status,
        total: result.total,
        page: result.page,
        limit: result.limit,
        dataLength: result.data?.length || 0,
        district: district || "all",
      });

      if (result.status && result.data) {
        console.log("🔍 Sample voter data:", result.data[0]);

        const transformedVoters = transformVoterData(result.data);

        console.log("✨ Transformed voters:", {
          count: transformedVoters.length,
          sample: transformedVoters[0],
        });

        // Update pagination state
        setTotalItems(result.total);
        setTotalPages(Math.ceil(result.total / result.limit));
        setCurrentPage(result.page);

        // FIXED: Track server-side filter info
        setServerFilterInfo({
          district: district || "all",
          totalForDistrict: result.total,
          isDistrictFiltered: !!(district && district !== "all"),
        });

        console.log("🏙️ Server filter info:", {
          district: district || "all",
          totalForDistrict: result.total,
          isDistrictFiltered: !!(district && district !== "all"),
        });

        setVotersData(transformedVoters);
      } else {
        console.warn("⚠️ No data in API response:", result);
        setVotersData([]);
        setTotalItems(0);
        setTotalPages(0);
        setServerFilterInfo({
          district: "all",
          totalForDistrict: 0,
          isDistrictFiltered: false,
        });
        if (!result.status) {
          throw new Error(result.message || "API returned unsuccessful status");
        }
      }
    } catch (error: any) {
      console.error("❌ Error fetching voters:", error);
      setError(error.message);
      setVotersData([]);
      setTotalItems(0);
      setTotalPages(0);
      setServerFilterInfo({
        district: "all",
        totalForDistrict: 0,
        isDistrictFiltered: false,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch analytics data from API
  const fetchAnalytics = async () => {
    setIsLoadingAnalytics(true);

    try {
      const response = await fetch(
        "https://cpac.marketsverse.com/admin/v1/get/all/voters/analytics",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: AnalyticsResponse = await response.json();

      if (result.status && result.data) {
        setAnalyticsData(result.data);
      } else {
        console.warn("Analytics data not available:", result.message);
        setAnalyticsData(null);
      }
    } catch (error: any) {
      console.error("❌ Error fetching analytics:", error);
      setAnalyticsData(null);
    } finally {
      setIsLoadingAnalytics(false);
    }
  };

  // Handle district selection
  const handleDistrictChange = (district: string) => {
    console.log("🏙️ District selected:", district);
    setSelectedDistrict(district);
    setSelectedVoters([]);
    setCurrentPage(1); // Reset to first page when changing district

    // Fetch data based on district selection
    if (district === "all") {
      fetchVoters(undefined, 1);
    } else {
      fetchVoters(district, 1);
    }
  };

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      const nextPage = currentPage + 1;
      fetchVoters(
        selectedDistrict === "all" ? undefined : selectedDistrict,
        nextPage
      );
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1;
      fetchVoters(
        selectedDistrict === "all" ? undefined : selectedDistrict,
        prevPage
      );
    }
  };

  // Initial data load
  useEffect(() => {
    console.log("🚀 Component mounted - fetching initial data");
    fetchVoters(undefined, 1); // Load first page of all voters by default
    fetchAnalytics();
  }, []);

  // Calculate statistics from real data (note: these are now per-page stats)
  const calculateStats = () => {
    const currentPageVoters = votersData.length;

    // Count by tags (case-insensitive) - current page only
    const supporterCount = votersData.filter((voter) =>
      voter.tags.some((tag) => tag.toLowerCase().includes("support"))
    ).length;

    const undecidedCount = votersData.filter((voter) =>
      voter.tags.some((tag) => tag.toLowerCase().includes("undecided"))
    ).length;

    const opponentCount = votersData.filter((voter) =>
      voter.tags.some((tag) => tag.toLowerCase().includes("opponent"))
    ).length;

    const volunteerCount = votersData.filter((voter) =>
      voter.tags.some((tag) => tag.toLowerCase().includes("volunteer"))
    ).length;

    // Count by status - current page only
    const inactiveCount = votersData.filter(
      (voter) => voter.status.toLowerCase() === "inactive"
    ).length;

    // Data quality metrics - current page only
    const missingPhoneCount = votersData.filter(
      (voter) => !voter.phone || voter.phone.trim() === ""
    ).length;

    const missingEmailCount = votersData.filter(
      (voter) => !voter.email || voter.email.trim() === ""
    ).length;

    const untaggedCount = votersData.filter(
      (voter) => !voter.tags || voter.tags.length === 0
    ).length;

    const taggedVotersCount = currentPageVoters - untaggedCount;
    const taggedPercentage =
      currentPageVoters > 0
        ? Math.round((taggedVotersCount / currentPageVoters) * 100)
        : 0;
    const untaggedPercentage =
      currentPageVoters > 0
        ? Math.round((untaggedCount / currentPageVoters) * 100)
        : 0;

    return {
      totalVoters: totalItems, // Use total from API, not just current page
      currentPageVoters,
      supporterCount,
      undecidedCount,
      opponentCount,
      volunteerCount,
      inactiveCount,
      missingPhoneCount,
      missingEmailCount,
      untaggedCount,
      taggedVotersCount,
      taggedPercentage,
      untaggedPercentage,
    };
  };

  const stats = calculateStats();

  // Filter voters based on active tab, search query, and filters (client-side filtering)
  const filteredVoters = votersData.filter((voter) => {
    // Filter by tab
    if (
      activeTab === "supporters" &&
      !voter.tags.some((tag) => tag.toLowerCase().includes("support"))
    ) {
      return false;
    }
    if (
      activeTab === "undecided" &&
      !voter.tags.some((tag) => tag.toLowerCase().includes("undecided"))
    ) {
      return false;
    }
    if (
      activeTab === "opponents" &&
      !voter.tags.some((tag) => tag.toLowerCase().includes("opponent"))
    ) {
      return false;
    }
    if (
      activeTab === "volunteers" &&
      !voter.tags.some((tag) => tag.toLowerCase().includes("volunteer"))
    ) {
      return false;
    }
    if (activeTab === "inactive" && voter.status.toLowerCase() !== "inactive") {
      return false;
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        voter.name.toLowerCase().includes(query) ||
        voter.email.toLowerCase().includes(query) ||
        voter.voterId.toLowerCase().includes(query) ||
        voter.phone.toLowerCase().includes(query) ||
        voter.address.toLowerCase().includes(query);

      if (!matchesSearch) return false;
    }

    // Filter by ward
    if (filters.ward.length > 0 && !filters.ward.includes(voter.ward)) {
      return false;
    }

    // Filter by booth
    if (filters.booth.length > 0 && !filters.booth.includes(voter.booth)) {
      return false;
    }

    // Filter by tags
    if (
      filters.tags.length > 0 &&
      !filters.tags.some((tag) =>
        voter.tags.some((vTag) =>
          vTag.toLowerCase().includes(tag.toLowerCase())
        )
      )
    ) {
      return false;
    }

    // Filter by status
    if (filters.status.length > 0 && !filters.status.includes(voter.status)) {
      return false;
    }

    // Filter by age range (only if age is valid)
    if (
      voter.age > 0 &&
      (voter.age < filters.ageRange[0] || voter.age > filters.ageRange[1])
    ) {
      return false;
    }

    return true;
  });

  // FIXED: Calculate proper counts for export
  const getEffectiveFilteredCount = () => {
    if (serverFilterInfo.isDistrictFiltered) {
      // If district is filtered on server, we need to estimate the full filtered count
      // For now, we'll use the district total, but this could be improved
      return serverFilterInfo.totalForDistrict;
    } else {
      // No server-side district filtering, just client-side filtering
      // Since we only have one page, we can't accurately calculate total filtered count
      // We'll use current page filtered count (this is a limitation of the current architecture)
      return filteredVoters.length;
    }
  };

  const getEffectiveTotalCount = () => {
    if (serverFilterInfo.isDistrictFiltered) {
      // Return the district-filtered total from server
      return serverFilterInfo.totalForDistrict;
    } else {
      // Return the overall total
      return stats.totalVoters;
    }
  };

  const handleViewVoter = (voter: Voter) => {
    router.push(`/voter-database/view-details/${voter.id}`);
  };

  const handleEditVoter = (voter: Voter) => {
    router.push(`/voter-database/edit-voter/${voter.id}`);
  };

  const handleSelectVoter = (voterId: string, selected: boolean) => {
    if (selected) {
      setSelectedVoters([...selectedVoters, voterId]);
    } else {
      setSelectedVoters(selectedVoters.filter((id) => id !== voterId));
    }
  };

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedVoters(filteredVoters.map((voter) => voter.id));
    } else {
      setSelectedVoters([]);
    }
  };

  const clearFilters = () => {
    setFilters({
      ward: [],
      booth: [],
      tags: [],
      status: [],
      ageRange: [18, 90],
      lastContactRange: ["", ""],
    });
    setSearchQuery("");
  };

  const refreshData = () => {
    if (selectedDistrict && selectedDistrict !== "all") {
      fetchVoters(selectedDistrict, currentPage);
    } else {
      fetchVoters(undefined, currentPage);
    }
    fetchAnalytics();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin text-orange-600" />
        <span className="ml-2 text-lg">{t("loading_voters")}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {t("voter_database")}
          </h1>
          <p className="text-muted-foreground">{t("voter_manage_info")}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            disabled={isLoading || isLoadingAnalytics}
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${
                isLoading || isLoadingAnalytics ? "animate-spin" : ""
              }`}
            />
            {isLoading || isLoadingAnalytics ? t("loading") : t("refresh")}
          </Button>

          {/* UPDATED: New ExportModal with proper props */}
          <ExportModal
            totalVoters={getEffectiveTotalCount()}
            defaultDistrict={selectedDistrict !== "all" ? selectedDistrict : ""}
            trigger={
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                {t("export_voters")}
              </Button>
            }
          />

          {/* District Filter Dropdown */}
          <Select value={selectedDistrict} onValueChange={handleDistrictChange}>
            <SelectTrigger className="w-48">
              <MapPin className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Select District" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all_districts")}</SelectItem>
              {DISTRICTS.map((district) => (
                <SelectItem key={district} value={district}>
                  {district.charAt(0).toUpperCase() + district.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            className="bg-[#4CAF50] hover:bg-[#45A049] text-white"
            onClick={() => setImportModalOpen(true)}
          >
            <Upload className="mr-2 h-4 w-4" />
            {t("import_voters")}
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{t("api_error")}</AlertTitle>
          <AlertDescription>
            {t("failed_fetch_voters")} {error}.
            <Button
              variant="link"
              className="h-auto p-0 text-red-600 underline ml-2"
              onClick={refreshData}
            >
              {t("try_again")}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Current Filter Badge */}
      {selectedDistrict && selectedDistrict !== "all" && (
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            <MapPin className="mr-1 h-3 w-3" />
            {selectedDistrict.charAt(0).toUpperCase() +
              selectedDistrict.slice(1)}{" "}
            {t("district")}
          </Badge>
          <span className="text-sm text-muted-foreground">
            ({getEffectiveTotalCount().toLocaleString()} {t("total_voters")})
          </span>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center justify-between">
              {t("voter_summary")}
              {isLoadingAnalytics && (
                <RefreshCw className="h-4 w-4 animate-spin" />
              )}
            </CardTitle>
            <CardDescription>
              {t("total_voters")} {getEffectiveTotalCount().toLocaleString()}{" "}
              (Page {currentPage} of {totalPages})
              {serverFilterInfo.isDistrictFiltered && (
                <span className="block text-blue-600 text-xs mt-1">
                  {t("filtered_by")} {serverFilterInfo.district} {t("district")}
                </span>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {getEffectiveTotalCount().toLocaleString()}
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>{t("supporters")}</span>
                <span className="font-medium">
                  {stats.supporterCount.toLocaleString()}
                </span>
              </div>
              <Progress
                value={
                  stats.currentPageVoters > 0
                    ? Math.round(
                        (stats.supporterCount / stats.currentPageVoters) * 100
                      )
                    : 0
                }
                className="h-2 bg-muted"
              />

              <div className="flex justify-between text-sm">
                <span>{t("undecided")}</span>
                <span className="font-medium">
                  {stats.undecidedCount.toLocaleString()}
                </span>
              </div>
              <Progress
                value={
                  stats.currentPageVoters > 0
                    ? Math.round(
                        (stats.undecidedCount / stats.currentPageVoters) * 100
                      )
                    : 0
                }
                className="h-2 bg-muted"
              />

              <div className="flex justify-between text-sm">
                <span>{t("opponents")}</span>
                <span className="font-medium">
                  {stats.opponentCount.toLocaleString()}
                </span>
              </div>
              <Progress
                value={
                  stats.currentPageVoters > 0
                    ? Math.round(
                        (stats.opponentCount / stats.currentPageVoters) * 100
                      )
                    : 0
                }
                className="h-2 bg-muted"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{t("tagged_voters")}</CardTitle>
            <CardDescription>{t("voters_with_tag")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {stats.taggedVotersCount.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.taggedPercentage}% of current page
            </p>
            <div className="flex flex-wrap gap-1 mt-4">
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                {t("supporters")} ({stats.supporterCount})
              </Badge>
              <Badge
                variant="outline"
                className="bg-yellow-50 text-yellow-700 border-yellow-200"
              >
                {t("undecided")} ({stats.undecidedCount})
              </Badge>
              <Badge
                variant="outline"
                className="bg-orange-50 text-orange-700 border-orange-200"
              >
                {t("volunteer")} ({stats.volunteerCount})
              </Badge>
              <Badge
                variant="outline"
                className="bg-red-50 text-red-700 border-red-200"
              >
                {t("opponents")} ({stats.opponentCount})
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-6 px-2 mt-1"
                onClick={() => setTagModalOpen(true)}
              >
                {t("manage_tags")}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{t("data_quality")}</CardTitle>
            <CardDescription>{t("database_health_metrics")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">{t("missing_phone")}</span>
              <StatusIndicator
                status={
                  stats.missingPhoneCount > stats.currentPageVoters * 0.1
                    ? "error"
                    : "warning"
                }
                text={`${stats.missingPhoneCount} records`}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">{t("missing_email")}</span>
              <StatusIndicator
                status={
                  stats.missingEmailCount > stats.currentPageVoters * 0.1
                    ? "error"
                    : "warning"
                }
                text={`${stats.missingEmailCount} records`}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">{t("inactive_records")}</span>
              <StatusIndicator
                status={
                  stats.inactiveCount > stats.currentPageVoters * 0.2
                    ? "warning"
                    : "info"
                }
                text={`${stats.inactiveCount} records`}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">{t("untagged")}</span>
              <StatusIndicator
                status={stats.untaggedPercentage > 20 ? "warning" : "success"}
                text={`${stats.untaggedPercentage}%`}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col space-y-4">
        <Tabs value={activeTab} className="w-full" onValueChange={setActiveTab}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <TabsList className="grid grid-cols-3 md:grid-cols-6 w-full md:w-auto">
              <TabsTrigger value="all">{t("all_voters")}</TabsTrigger>
              <TabsTrigger value="supporters">
                {t("supporters")} ({stats.supporterCount})
              </TabsTrigger>
              <TabsTrigger value="undecided">
                {t("undecided")} ({stats.undecidedCount})
              </TabsTrigger>
              <TabsTrigger value="opponents">
                {t("opponents")} ({stats.opponentCount})
              </TabsTrigger>
              <TabsTrigger value="volunteers">
                {t("volunteers")} ({stats.volunteerCount})
              </TabsTrigger>
              <TabsTrigger value="inactive">
                {t("inactive")} ({stats.inactiveCount})
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <Filter className="mr-2 h-4 w-4" />
                {filterOpen ? t("hide_filters") : t("show_filters")}
              </Button>

              {(Object.values(filters).some((f) =>
                Array.isArray(f) ? f.length > 0 : f
              ) ||
                searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8"
                  onClick={clearFilters}
                >
                  {t("clear_filters")}
                </Button>
              )}
            </div>
          </div>

          <div className="flex mt-4 gap-4">
            {filterOpen && (
              <div className="w-64 shrink-0">
                <FilterSidebar
                  filters={filters}
                  setFilters={setFilters}
                  voterData={votersData}
                />
              </div>
            )}

            <div className="flex-1">
              <ActionToolbar
                selectedCount={selectedVoters.length}
                totalCount={filteredVoters.length}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onClearSelection={() => setSelectedVoters([])}
                onManageTags={() => setTagModalOpen(true)}
              />

              <TabsContent value="all" className="mt-2">
                <VoterTable
                  voters={filteredVoters}
                  selectedVoters={selectedVoters}
                  onSelectVoter={handleSelectVoter}
                  onSelectAll={handleSelectAll}
                  onViewVoter={handleViewVoter}
                  onEditVoter={handleEditVoter}
                />
              </TabsContent>

              <TabsContent value="supporters" className="mt-2">
                <VoterTable
                  voters={filteredVoters}
                  selectedVoters={selectedVoters}
                  onSelectVoter={handleSelectVoter}
                  onSelectAll={handleSelectAll}
                  onViewVoter={handleViewVoter}
                  onEditVoter={handleEditVoter}
                />
              </TabsContent>

              <TabsContent value="undecided" className="mt-2">
                <VoterTable
                  voters={filteredVoters}
                  selectedVoters={selectedVoters}
                  onSelectVoter={handleSelectVoter}
                  onSelectAll={handleSelectAll}
                  onViewVoter={handleViewVoter}
                  onEditVoter={handleEditVoter}
                />
              </TabsContent>

              <TabsContent value="opponents" className="mt-2">
                <VoterTable
                  voters={filteredVoters}
                  selectedVoters={selectedVoters}
                  onSelectVoter={handleSelectVoter}
                  onSelectAll={handleSelectAll}
                  onViewVoter={handleViewVoter}
                  onEditVoter={handleEditVoter}
                />
              </TabsContent>

              <TabsContent value="volunteers" className="mt-2">
                <VoterTable
                  voters={filteredVoters}
                  selectedVoters={selectedVoters}
                  onSelectVoter={handleSelectVoter}
                  onSelectAll={handleSelectAll}
                  onViewVoter={handleViewVoter}
                  onEditVoter={handleEditVoter}
                />
              </TabsContent>

              <TabsContent value="inactive" className="mt-2">
                <VoterTable
                  voters={filteredVoters}
                  selectedVoters={selectedVoters}
                  onSelectVoter={handleSelectVoter}
                  onSelectAll={handleSelectAll}
                  onViewVoter={handleViewVoter}
                  onEditVoter={handleEditVoter}
                />
              </TabsContent>

              {/* Updated Pagination Controls */}
              {filteredVoters.length > 0 && (
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-muted-foreground">
                    {t("showing")}{" "}
                    <strong>{(currentPage - 1) * itemsPerPage + 1}</strong> to{" "}
                    <strong>
                      {Math.min(
                        currentPage * itemsPerPage,
                        getEffectiveTotalCount()
                      )}
                    </strong>{" "}
                    of{" "}
                    <strong>{getEffectiveTotalCount().toLocaleString()}</strong>{" "}
                    {t("voters")}
                    {serverFilterInfo.isDistrictFiltered && (
                      <span className=" text-blue-600">
                        {" "}
                        (from {serverFilterInfo.district} district)
                      </span>
                    )}
                    {filteredVoters.length !== votersData.length && (
                      <span className=" text-orange-600">
                        {" "}
                        (filtered to {filteredVoters.length} on this page)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevPage}
                      disabled={currentPage <= 1 || isLoading}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      {t("previous")}
                    </Button>

                    <div className="flex items-center space-x-1 text-sm">
                      <span>Page</span>
                      <Badge variant="outline">{currentPage}</Badge>
                      <span>of</span>
                      <Badge variant="outline">{totalPages}</Badge>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleNextPage}
                      disabled={currentPage >= totalPages || isLoading}
                    >
                      {t("next")}
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {filteredVoters.length === 0 &&
                !isLoading &&
                votersData.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="text-muted-foreground mb-2">
                      No voters found for current filters
                    </div>
                    <Button variant="outline" onClick={clearFilters}>
                      Clear All Filters
                    </Button>
                  </div>
                )}

              {filteredVoters.length === 0 &&
                !isLoading &&
                votersData.length > 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="text-muted-foreground mb-2">
                      No voters match your current filters on this page
                    </div>
                    <Button variant="outline" onClick={clearFilters}>
                      Clear All Filters
                    </Button>
                  </div>
                )}
            </div>
          </div>
        </Tabs>
      </div>

      {/* UPDATED: Simplified Modals */}
      <ImportModal
        onSuccess={fetchVoters}
        open={importModalOpen}
        onOpenChange={setImportModalOpen}
      />

      {/* Removed the old ExportModal since we're using the new one above */}

      <TagManagementModal
        open={tagModalOpen}
        onOpenChange={setTagModalOpen}
        selectedVoterIds={selectedVoters}
        voterData={[]}
      />
    </div>
  );
}
