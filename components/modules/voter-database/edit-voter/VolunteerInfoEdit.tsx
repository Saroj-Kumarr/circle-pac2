// components/VolunteerInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Users,
  Clock,
  Award,
  Phone,
  Home,
  Calendar,
  Star,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface VolunteerActivityInput {
  id: string;
  activity: string;
  date: string;
  hours: string;
  performance: string;
  description: string;
}

interface VolunteerSummary {
  totalHours: number;
  activities: number;
  performance: string;
}

interface VolunteerOpportunity {
  id: string;
  role: string;
  reason: string;
}

// API structure mapping
interface VolunteerInfoData {
  volunteer: {
    totalHours: number;
    activitiesCount: number;
    performance: string;
  };
  voter_volunteer_history: {
    activity: string;
    date: string;
    hours: number;
    feedback: string;
    rating: string;
  }[];
  steps_completed: number;
}

interface VolunteerInfoEditProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
  // Edit mode props
  editMode: boolean;
  existingData?: any;
  isDataLoaded: boolean;
}

const VolunteerInfoEdit: React.FC<VolunteerInfoEditProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
  editMode,
  existingData,
  isDataLoaded,
}) => {
  const { voterId } = useVoterContext();

  const [formData, setFormData] = useState({
    volunteerHistory: [] as VolunteerActivityInput[],
    summary: {
      totalHours: 0,
      activities: 0,
      performance: "Excellent",
    } as VolunteerSummary,
    opportunities: [
      {
        id: "1",
        role: "Phone Banking",
        reason: "Based on previous excellent performance",
      },
      {
        id: "2",
        role: "Event Organization",
        reason: "Matches professional skills",
      },
      {
        id: "3",
        role: "Digital Campaign Support",
        reason: "Aligns with social media presence",
      },
    ] as VolunteerOpportunity[],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Activity types
  const activityTypes = [
    "Phone Banking",
    "Door Knocking",
    "Door-to-door campaign",
    "Event Setup",
    "Event Organization",
    "Digital Campaign Support",
    "Voter Registration",
    "Literature Distribution",
    "Data Entry",
    "Other",
  ];

  // Performance ratings
  const performanceRatings = [
    "Excellent",
    "Good",
    "Satisfactory",
    "Needs Improvement",
  ];

  // Helper function to transform volunteer history from API to UI format
  const transformVolunteerHistory = (apiHistory: any[]): VolunteerActivityInput[] => {
    if (!apiHistory || !Array.isArray(apiHistory)) return [];
    
    return apiHistory.map((record, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      activity: record.activity || "",
      date: record.date || "",
      hours: record.hours?.toString() || "",
      performance: record.rating || "",
      description: record.feedback || "",
    }));
  };

  // Helper function to calculate summary from existing data
  const calculateSummaryFromExisting = (apiSummary: any, apiHistory: any[]): VolunteerSummary => {
    // Use API summary if available, otherwise calculate from history
    if (apiSummary && typeof apiSummary === 'object') {
      return {
        totalHours: apiSummary.totalHours || 0,
        activities: apiSummary.activitiesCount || (apiHistory?.length || 0),
        performance: apiSummary.performance || "Excellent",
      };
    }
    
    // Fallback: calculate from individual volunteer activities
    let totalHours = 0;
    let activities = apiHistory?.length || 0;
    let excellentCount = 0;
    let goodCount = 0;

    if (apiHistory && Array.isArray(apiHistory)) {
      apiHistory.forEach((record) => {
        const hours = parseFloat(record.hours?.toString()) || 0;
        totalHours += hours;
        
        if (record.rating === "Excellent") excellentCount++;
        if (record.rating === "Good") goodCount++;
      });
    }

    // Determine overall performance
    let performance = "Excellent";
    if (activities > 0) {
      if (excellentCount >= activities * 0.7) performance = "Excellent";
      else if (goodCount + excellentCount >= activities * 0.5) performance = "Good";
      else performance = "Satisfactory";
    }

    return {
      totalHours,
      activities,
      performance,
    };
  };

  // Generate dynamic volunteer opportunities based on existing data
  const generateOpportunities = (summary: VolunteerSummary, history: VolunteerActivityInput[]): VolunteerOpportunity[] => {
    const opportunities: VolunteerOpportunity[] = [];
    
    // Base opportunities
    if (summary.performance === "Excellent") {
      opportunities.push({
        id: "1",
        role: "Team Leadership",
        reason: "Excellent performance record demonstrates leadership potential",
      });
    }
    
    if (summary.totalHours > 20) {
      opportunities.push({
        id: "2",
        role: "Volunteer Coordinator",
        reason: `${summary.totalHours} hours of experience shows commitment`,
      });
    }
    
    // Activity-specific opportunities
    const phoneActivity = history.find(h => h.activity?.toLowerCase().includes('phone'));
    if (phoneActivity) {
      opportunities.push({
        id: "3",
        role: "Phone Banking Supervisor",
        reason: "Previous phone banking experience",
      });
    }
    
    const eventActivity = history.find(h => h.activity?.toLowerCase().includes('event'));
    if (eventActivity) {
      opportunities.push({
        id: "4",
        role: "Event Organization",
        reason: "Experience with event activities",
      });
    }
    
    // Default opportunities if none specific
    if (opportunities.length === 0) {
      opportunities.push(
        {
          id: "default-1",
          role: "Phone Banking",
          reason: "Great starting point for volunteer involvement",
        },
        {
          id: "default-2",
          role: "Event Support",
          reason: "Flexible role suitable for various skill levels",
        }
      );
    }
    
    return opportunities;
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling VolunteerInfo with data:", existingData);
      
      try {
        const volunteerHistory = transformVolunteerHistory(existingData.voter_volunteer_history || []);
        const summary = calculateSummaryFromExisting(existingData.volunteer, existingData.voter_volunteer_history || []);
        const opportunities = generateOpportunities(summary, volunteerHistory);

        const transformedData = {
          volunteerHistory,
          summary,
          opportunities,
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ VolunteerInfoEdit form prefilled successfully:", {
          volunteerHistoryCount: transformedData.volunteerHistory.length,
          totalHours: transformedData.summary.totalHours,
          activities: transformedData.summary.activities,
          performance: transformedData.summary.performance,
          opportunitiesCount: transformedData.opportunities.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling VolunteerInfo:", error);
        setIsFormReady(true); // Allow form to work even if prefill fails
      }
    }
  }, [isDataLoaded, existingData, stepNumber]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert("No voter ID found. Cannot update volunteer information.");
      return;
    }

    setIsLoading(true);

    // Transform data to match API structure
    const payload: VolunteerInfoData = {
      volunteer: {
        totalHours: formData.summary.totalHours,
        activitiesCount: formData.summary.activities,
        performance: formData.summary.performance,
      },
      voter_volunteer_history: formData.volunteerHistory.map((activity) => ({
        activity: activity.activity,
        date: activity.date,
        hours: parseFloat(activity.hours) || 0,
        feedback: activity.description,
        rating: activity.performance,
      })),
      steps_completed: stepNumber,
    };

    try {
      const response = await fetch(
        `https://cpac.marketsverse.com/admin/v1/update/steps/${voterId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ Volunteer info updated:", result);
      alert("Volunteer information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating volunteer info:", error);
      alert(`Failed to update volunteer information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addVolunteerActivity = () => {
    const newActivity: VolunteerActivityInput = {
      id: Date.now().toString(),
      activity: "",
      date: new Date().toISOString().split("T")[0],
      hours: "",
      performance: "",
      description: "",
    };
    setFormData((prev) => ({
      ...prev,
      volunteerHistory: [...prev.volunteerHistory, newActivity],
    }));
  };

  const updateVolunteerActivity = (
    id: string,
    field: keyof VolunteerActivityInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      volunteerHistory: prev.volunteerHistory.map((activity) =>
        activity.id === id ? { ...activity, [field]: value } : activity
      ),
    }));
  };

  const removeVolunteerActivity = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      volunteerHistory: prev.volunteerHistory.filter(
        (activity) => activity.id !== id
      ),
    }));
  };

  // Update summary whenever volunteer history changes
  useEffect(() => {
    const calculateSummary = () => {
      let totalHours = 0;
      let activities = formData.volunteerHistory.length;
      let excellentCount = 0;
      let goodCount = 0;

      formData.volunteerHistory.forEach((activity) => {
        const hours = parseFloat(activity.hours) || 0;
        totalHours += hours;

        if (activity.performance === "Excellent") excellentCount++;
        if (activity.performance === "Good") goodCount++;
      });

      // Determine overall performance
      let performance = "Excellent";
      if (activities > 0) {
        if (excellentCount >= activities * 0.7) performance = "Excellent";
        else if (goodCount + excellentCount >= activities * 0.5)
          performance = "Good";
        else performance = "Satisfactory";
      }

      setFormData((prev) => ({
        ...prev,
        summary: {
          totalHours,
          activities,
          performance,
        },
      }));
    };

    // Only recalculate if form is ready to avoid overriding prefilled data
    if (isFormReady) {
      calculateSummary();
    }
  }, [formData.volunteerHistory, isFormReady]);

  const getActivityIcon = (activity: string) => {
    switch (activity.toLowerCase()) {
      case "phone banking":
        return <Phone className="w-4 h-4 text-[#4CAF50]" />;
      case "door knocking":
      case "door-to-door campaign":
        return <Home className="w-4 h-4 text-[#4CAF50]" />;
      case "event setup":
      case "event organization":
        return <Calendar className="w-4 h-4 text-[#4CAF50]" />;
      default:
        return <Users className="w-4 h-4 text-[#4CAF50]" />;
    }
  };

  const getPerformanceBadgeColor = (performance: string) => {
    switch (performance.toLowerCase()) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-200";
      case "good":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "satisfactory":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "needs improvement":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading volunteer information...</span>
        </div>
      </div>
    );
  }

  // Show error if no voter ID
  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <Users className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update volunteer information.
            </p>
          </div>
          <Button onClick={onPrevious} variant="outline" className="mt-4">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Go Back to Personal Info
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <form onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 flex items-center">
            <Users className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Volunteer Summary
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
          <Button
            type="button"
            onClick={addVolunteerActivity}
            className="bg-[#4CAF50] hover:bg-[#388E3C]"
          >
            <Plus className="w-4 h-4 mr-2 text-white" />
            Add Volunteer Activity
          </Button>
        </div>

        {/* Volunteer Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Total Hours</div>
            <div className="text-2xl font-bold text-gray-900">
              {formData.summary.totalHours}
            </div>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Activities</div>
            <div className="text-2xl font-bold text-gray-900">
              {formData.summary.activities}
            </div>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Performance</div>
            <div className="text-2xl font-bold text-gray-900">
              {formData.summary.performance}
            </div>
          </div>
        </div>

        {/* Volunteer History Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Volunteer History
          </h3>

          {formData.volunteerHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No volunteer activities recorded</p>
              <p className="text-sm text-gray-400 mb-4">
                Add volunteer activities to track contribution history
              </p>
              <Button
                type="button"
                onClick={addVolunteerActivity}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add First Activity
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.volunteerHistory.map((activity) => (
                <div
                  key={activity.id}
                  className="p-4 border border-gray-200 rounded-lg bg-white"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      {getActivityIcon(activity.activity)}
                      <span className="ml-2 font-medium text-gray-900">
                        {activity.activity || "Activity"}
                      </span>
                      {activity.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {activity.date}
                        </span>
                      )}
                      {activity.hours && (
                        <div className="ml-2 flex items-center text-sm text-gray-600">
                          <Clock className="w-3 h-3 mr-1 text-[#4CAF50]" />
                          {activity.hours} hours
                        </div>
                      )}
                      {activity.performance && (
                        <Badge
                          variant="secondary"
                          className={`ml-3 ${getPerformanceBadgeColor(
                            activity.performance
                          )}`}
                        >
                          {activity.performance}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeVolunteerActivity(activity.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Activity <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Select
                        value={activity.activity}
                        onValueChange={(value) =>
                          updateVolunteerActivity(
                            activity.id,
                            "activity",
                            value
                          )
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select activity" />
                        </SelectTrigger>
                        <SelectContent>
                          {activityTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Date <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Input
                        type="date"
                        value={activity.date}
                        onChange={(e) =>
                          updateVolunteerActivity(
                            activity.id,
                            "date",
                            e.target.value
                          )
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Hours <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Input
                        type="number"
                        value={activity.hours}
                        onChange={(e) =>
                          updateVolunteerActivity(
                            activity.id,
                            "hours",
                            e.target.value
                          )
                        }
                        placeholder="5"
                        min="0"
                        step="0.5"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Performance <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Select
                        value={activity.performance}
                        onValueChange={(value) =>
                          updateVolunteerActivity(
                            activity.id,
                            "performance",
                            value
                          )
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select performance" />
                        </SelectTrigger>
                        <SelectContent>
                          {performanceRatings.map((rating) => (
                            <SelectItem key={rating} value={rating}>
                              {rating}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Feedback/Description
                    </Label>
                    <Textarea
                      value={activity.description}
                      onChange={(e) =>
                        updateVolunteerActivity(
                          activity.id,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="Very helpful"
                      rows={2}
                      className="focus:border-[#66BB6A] resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Volunteer Opportunities Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Award className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Volunteer Opportunities
          </h3>
          <p className="text-sm text-gray-600 mb-4">Recommended Roles Based on History</p>

          <div className="space-y-3">
            {formData.opportunities.map((opportunity) => (
              <div
                key={opportunity.id}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border"
              >
                <Star className="w-4 h-4 text-[#4CAF50]" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {opportunity.role}
                  </div>
                  <div className="text-sm text-gray-600">
                    {opportunity.reason}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onPrevious}
            disabled={isFirstStep || isLoading}
            className={isFirstStep ? "opacity-50 cursor-not-allowed" : ""}
          >
            <ChevronLeft className="w-4 h-4 mr-2 text-[#4CAF50]" />
            Previous
          </Button>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="hover:bg-gray-50"
              disabled={isLoading}
            >
              Save Draft
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#4CAF50] hover:bg-[#388E3C] disabled:bg-gray-400"
            >
              {isLoading
                ? "Updating..."
                : isLastStep
                ? "Complete"
                : "Save & Next"}
              {!isLastStep && !isLoading && (
                <ChevronRight className="w-4 h-4 ml-2 text-white" />
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default VolunteerInfoEdit;
