// components/PoliticalInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Vote,
  Calendar,
  DollarSign,
  Badge as BadgeIcon,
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

interface VotingRecordInput {
  id: string;
  electionType: string;
  electionName: string;
  date: string;
  status: string;
}

interface EventAttendanceInput {
  id: string;
  eventName: string;
  date: string;
  description: string;
  eventType: string;
}

interface PoliticalDonationInput {
  id: string;
  recipient: string;
  amount: string;
  date: string;
  donationType: string;
}

// API structure mapping
interface PoliticalInfoData {
  politicalProfile: {
    partyAffiliation: string;
    registrationDate: string;
    votingConsistency: number;
    keyIssues: string[];
  };
  eventAttendance: {
    eventName: string;
    eventDate: string;
    details: string;
  }[];
  politicalDonations: {
    recipient: string;
    amount: number;
    date: string;
  }[];
  voter_voting_history: {
    electionName: string;
    electionDate: string;
    voted: boolean;
  }[];
  voter_event_attendance: {
    eventName: string;
    eventDate: string;
    details: string;
  }[];
  voter_political_donation: {
    recipient: string;
    amount: number;
    date: string;
  }[];
  steps_completed: number;
}

interface PoliticalInfoEditProps {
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

const PoliticalInfoEdit: React.FC<PoliticalInfoEditProps> = ({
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
    // Political Profile
    partyAffiliation: "",
    registrationDate: "",
    votingConsistency: "",
    keyIssues: [] as string[],
    // Records
    votingHistory: [] as VotingRecordInput[],
    eventAttendance: [] as EventAttendanceInput[],
    politicalDonations: [] as PoliticalDonationInput[],
  });

  const [newIssue, setNewIssue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Predefined options
  const partyOptions = [
    "Independent",
    "Republican",
    "Democratic",
    "Libertarian",
    "Green",
    "Other",
  ];

  const electionTypes = [
    "General Election",
    "Primary Election",
    "State Election",
    "Local Election",
    "Special Election",
    "Referendum",
  ];

  const votingStatuses = [
    "Voted",
    "Did Not Vote",
    "Absentee Vote",
    "Early Vote",
  ];

  const eventTypes = [
    "Town Hall",
    "Policy Forum",
    "Campaign Event",
    "Campaign Rally",
    "Debate",
    "Community Meeting",
    "Fundraiser",
    "Youth Workshop",
    "Other",
  ];

  const issueOptions = [
    "Education",
    "Healthcare",
    "Economy",
    "Environment",
    "Immigration", 
    "Defense",
    "Infrastructure",
    "Social Issues",
  ];

  // Helper function to transform voting history from API to UI format
  const transformVotingHistory = (apiHistory: any[]): VotingRecordInput[] => {
    if (!apiHistory || !Array.isArray(apiHistory)) return [];
    
    return apiHistory.map((record, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      electionType: "General Election", // Default since API doesn't store this
      electionName: record.electionName || "",
      date: record.electionDate || "",
      status: record.voted ? "Voted" : "Did Not Vote",
    }));
  };

  // Helper function to transform event attendance from API to UI format
  const transformEventAttendance = (apiEvents: any[]): EventAttendanceInput[] => {
    if (!apiEvents || !Array.isArray(apiEvents)) return [];
    
    return apiEvents.map((event, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      eventName: event.eventName || "",
      date: event.eventDate || "",
      description: event.details || "",
      eventType: "Campaign Event", // Default since API doesn't store this
    }));
  };

  // Helper function to transform political donations from API to UI format
  const transformPoliticalDonations = (apiDonations: any[]): PoliticalDonationInput[] => {
    if (!apiDonations || !Array.isArray(apiDonations)) return [];
    
    return apiDonations.map((donation, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      recipient: donation.recipient || "",
      amount: donation.amount?.toString() || "",
      date: donation.date || "",
      donationType: "Individual", // Default since API doesn't store this
    }));
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling PoliticalInfo with data:", existingData);
      
      try {
        const transformedData = {
          partyAffiliation: existingData.politicalProfile?.partyAffiliation || "",
          registrationDate: existingData.politicalProfile?.registrationDate?.split('T')[0] || "", // Convert ISO to date input format
          votingConsistency: existingData.politicalProfile?.votingConsistency?.toString() || "",
          keyIssues: existingData.politicalProfile?.keyIssues || [],
          votingHistory: transformVotingHistory(existingData.voter_voting_history || []),
          eventAttendance: transformEventAttendance(existingData.voter_event_attendance || []),
          politicalDonations: transformPoliticalDonations(existingData.voter_political_donation || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ PoliticalInfoEdit form prefilled successfully:", {
          partyAffiliation: transformedData.partyAffiliation,
          registrationDate: transformedData.registrationDate,
          votingConsistency: transformedData.votingConsistency,
          keyIssuesCount: transformedData.keyIssues.length,
          votingHistoryCount: transformedData.votingHistory.length,
          eventAttendanceCount: transformedData.eventAttendance.length,
          politicalDonationsCount: transformedData.politicalDonations.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling PoliticalInfo:", error);
        setIsFormReady(true); // Allow form to work even if prefill fails
      }
    }
  }, [isDataLoaded, existingData, stepNumber]);

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert("No voter ID found. Cannot update political information.");
      return;
    }

    setIsLoading(true);

    // Transform data to match API structure
    const payload: PoliticalInfoData = {
      politicalProfile: {
        partyAffiliation: formData.partyAffiliation,
        registrationDate: formData.registrationDate || new Date().toISOString(),
        votingConsistency: parseInt(formData.votingConsistency) || 0,
        keyIssues: formData.keyIssues,
      },
      eventAttendance: formData.eventAttendance.map((event) => ({
        eventName: event.eventName,
        eventDate: event.date,
        details: event.description,
      })),
      politicalDonations: formData.politicalDonations.map((donation) => ({
        recipient: donation.recipient,
        amount: parseFloat(donation.amount) || 0,
        date: donation.date,
      })),
      voter_voting_history: formData.votingHistory.map((record) => ({
        electionName: record.electionName,
        electionDate: record.date,
        voted: record.status === "Voted",
      })),
      voter_event_attendance: formData.eventAttendance.map((event) => ({
        eventName: event.eventName,
        eventDate: event.date,
        details: event.description,
      })),
      voter_political_donation: formData.politicalDonations.map((donation) => ({
        recipient: donation.recipient,
        amount: parseFloat(donation.amount) || 0,
        date: donation.date,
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
      console.log("✅ Political info updated:", result);
      alert("Political information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating political info:", error);
      alert(`Failed to update political information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Key Issues Functions
  const addKeyIssue = () => {
    if (newIssue.trim() && !formData.keyIssues.includes(newIssue.trim())) {
      setFormData((prev) => ({
        ...prev,
        keyIssues: [...prev.keyIssues, newIssue.trim()],
      }));
      setNewIssue("");
    }
  };

  const removeKeyIssue = (issue: string) => {
    setFormData((prev) => ({
      ...prev,
      keyIssues: prev.keyIssues.filter((i) => i !== issue),
    }));
  };

  // Voting History Functions
  const addVotingRecord = () => {
    const newRecord: VotingRecordInput = {
      id: Date.now().toString(),
      electionType: "",
      electionName: "",
      date: "",
      status: "",
    };
    setFormData((prev) => ({
      ...prev,
      votingHistory: [...prev.votingHistory, newRecord],
    }));
  };

  const updateVotingRecord = (
    id: string,
    field: keyof VotingRecordInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      votingHistory: prev.votingHistory.map((record) =>
        record.id === id ? { ...record, [field]: value } : record
      ),
    }));
  };

  const removeVotingRecord = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      votingHistory: prev.votingHistory.filter((record) => record.id !== id),
    }));
  };

  // Event Attendance Functions
  const addEventAttendance = () => {
    const newEvent: EventAttendanceInput = {
      id: Date.now().toString(),
      eventName: "",
      date: "",
      description: "",
      eventType: "",
    };
    setFormData((prev) => ({
      ...prev,
      eventAttendance: [...prev.eventAttendance, newEvent],
    }));
  };

  const updateEventAttendance = (
    id: string,
    field: keyof EventAttendanceInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      eventAttendance: prev.eventAttendance.map((event) =>
        event.id === id ? { ...event, [field]: value } : event
      ),
    }));
  };

  const removeEventAttendance = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      eventAttendance: prev.eventAttendance.filter((event) => event.id !== id),
    }));
  };

  // Political Donations Functions
  const addPoliticalDonation = () => {
    const newDonation: PoliticalDonationInput = {
      id: Date.now().toString(),
      recipient: "",
      amount: "",
      date: "",
      donationType: "",
    };
    setFormData((prev) => ({
      ...prev,
      politicalDonations: [...prev.politicalDonations, newDonation],
    }));
  };

  const updatePoliticalDonation = (
    id: string,
    field: keyof PoliticalDonationInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      politicalDonations: prev.politicalDonations.map((donation) =>
        donation.id === id ? { ...donation, [field]: value } : donation
      ),
    }));
  };

  const removePoliticalDonation = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      politicalDonations: prev.politicalDonations.filter(
        (donation) => donation.id !== id
      ),
    }));
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Voted":
        return "bg-green-100 text-green-800 border-green-200";
      case "Did Not Vote":
        return "bg-red-100 text-red-800 border-red-200";
      case "Absentee Vote":
      case "Early Vote":
        return "bg-blue-100 text-blue-800 border-blue-200";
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
          <span className="text-lg text-gray-600">Loading political information...</span>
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
            <Vote className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update political information.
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
            <Vote className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Political Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Political Profile Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BadgeIcon className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Political Profile
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Party Affiliation */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Party Affiliation
              </Label>
              <Select
                value={formData.partyAffiliation}
                onValueChange={(value) =>
                  handleInputChange("partyAffiliation", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select party" />
                </SelectTrigger>
                <SelectContent>
                  {partyOptions.map((party) => (
                    <SelectItem key={party} value={party}>
                      {party}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Registration Date */}
            <div className="space-y-2">
              <Label
                htmlFor="registrationDate"
                className="text-sm font-medium text-gray-700"
              >
                Registration Date
              </Label>
              <Input
                id="registrationDate"
                type="date"
                value={formData.registrationDate}
                onChange={(e) =>
                  handleInputChange("registrationDate", e.target.value)
                }
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Voting Consistency */}
            <div className="space-y-2">
              <Label
                htmlFor="votingConsistency"
                className="text-sm font-medium text-gray-700"
              >
                Voting Consistency (%)
              </Label>
              <Input
                id="votingConsistency"
                type="number"
                min="0"
                max="100"
                value={formData.votingConsistency}
                onChange={(e) =>
                  handleInputChange("votingConsistency", e.target.value)
                }
                placeholder="95"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>

          {/* Key Issues */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Key Issues
            </Label>

            {/* Add Issue Input */}
            <div className="flex gap-2 mb-4">
              <Input
                type="text"
                value={newIssue}
                onChange={(e) => setNewIssue(e.target.value)}
                placeholder="Add key issue"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
              <Button
                type="button"
                onClick={addKeyIssue}
                disabled={!newIssue.trim()}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-1 text-white" />
                Add
              </Button>
            </div>

            {/* Quick Add Buttons */}
            <div className="flex flex-wrap gap-2 mb-3">
              {issueOptions.map((issue) => (
                <Button
                  key={issue}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (!formData.keyIssues.includes(issue)) {
                      setFormData((prev) => ({
                        ...prev,
                        keyIssues: [...prev.keyIssues, issue],
                      }));
                    }
                  }}
                  className="text-xs hover:border-orange-300"
                >
                  {issue}
                </Button>
              ))}
            </div>

            {/* Display Selected Issues */}
            {formData.keyIssues.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.keyIssues.map((issue, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-orange-100 text-orange-800 border-orange-200"
                  >
                    {issue}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeKeyIssue(issue)}
                      className="ml-1 h-auto p-0 text-[#4CAF50] hover:text-orange-800 hover:bg-transparent"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Voting History Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Vote className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Voting History
            </h3>
            <Button
              type="button"
              onClick={addVotingRecord}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Voting Record
            </Button>
          </div>

          {formData.votingHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Vote className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No voting history added</p>
              <p className="text-sm text-gray-400 mb-4">
                Add voting records to track election participation
              </p>
              <Button
                type="button"
                onClick={addVotingRecord}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add Voting Record
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.votingHistory.map((record) => (
                <div
                  key={record.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <Vote className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {record.electionName || "Election Name"}
                      </span>
                      {record.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {record.date}
                        </span>
                      )}
                      {record.status && (
                        <Badge
                          variant="secondary"
                          className={`ml-3 ${getStatusBadgeColor(
                            record.status
                          )}`}
                        >
                          {record.status}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeVotingRecord(record.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Election Type
                      </Label>
                      <Select
                        value={record.electionType}
                        onValueChange={(value) =>
                          updateVotingRecord(record.id, "electionType", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {electionTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Election Name
                      </Label>
                      <Input
                        type="text"
                        value={record.electionName}
                        onChange={(e) =>
                          updateVotingRecord(
                            record.id,
                            "electionName",
                            e.target.value
                          )
                        }
                        placeholder="State Election 2024"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Date
                      </Label>
                      <Input
                        type="date"
                        value={record.date}
                        onChange={(e) =>
                          updateVotingRecord(record.id, "date", e.target.value)
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Status
                      </Label>
                      <Select
                        value={record.status}
                        onValueChange={(value) =>
                          updateVotingRecord(record.id, "status", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          {votingStatuses.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event Attendance Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Event Attendance
            </h3>
            <Button
              type="button"
              onClick={addEventAttendance}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Event
            </Button>
          </div>

          {formData.eventAttendance.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No event attendance recorded</p>
              <p className="text-sm text-gray-400 mb-4">
                Add political events and rallies attended
              </p>
              <Button
                type="button"
                onClick={addEventAttendance}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add Event Attendance
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.eventAttendance.map((event) => (
                <div
                  key={event.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {event.eventName || "Event Name"}
                      </span>
                      {event.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {event.date}
                        </span>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEventAttendance(event.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Event Name
                      </Label>
                      <Input
                        type="text"
                        value={event.eventName}
                        onChange={(e) =>
                          updateEventAttendance(
                            event.id,
                            "eventName",
                            e.target.value
                          )
                        }
                        placeholder="Local Campaign Rally"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Date
                      </Label>
                      <Input
                        type="date"
                        value={event.date}
                        onChange={(e) =>
                          updateEventAttendance(
                            event.id,
                            "date",
                            e.target.value
                          )
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Event Type
                      </Label>
                      <Select
                        value={event.eventType}
                        onValueChange={(value) =>
                          updateEventAttendance(event.id, "eventType", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {eventTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Description/Notes
                    </Label>
                    <Textarea
                      value={event.description}
                      onChange={(e) =>
                        updateEventAttendance(
                          event.id,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="Attended and volunteered"
                      rows={2}
                      className="focus:border-[#66BB6A] resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Political Donations Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Political Donations
            </h3>
            <Button
              type="button"
              onClick={addPoliticalDonation}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Donation
            </Button>
          </div>

          {formData.politicalDonations.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <DollarSign className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No political donations recorded</p>
              <p className="text-sm text-gray-400 mb-4">
                Add political contributions and donations
              </p>
              <Button
                type="button"
                onClick={addPoliticalDonation}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add Political Donation
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.politicalDonations.map((donation) => (
                <div
                  key={donation.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {donation.recipient || "Donation Recipient"}
                      </span>
                      {donation.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {donation.date}
                        </span>
                      )}
                      {donation.amount && (
                        <Badge
                          variant="secondary"
                          className="ml-2 bg-purple-100 text-purple-800"
                        >
                          ${donation.amount}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removePoliticalDonation(donation.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Recipient
                      </Label>
                      <Input
                        type="text"
                        value={donation.recipient}
                        onChange={(e) =>
                          updatePoliticalDonation(
                            donation.id,
                            "recipient",
                            e.target.value
                          )
                        }
                        placeholder="Local Candidate"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Amount
                      </Label>
                      <Input
                        type="number"
                        value={donation.amount}
                        onChange={(e) =>
                          updatePoliticalDonation(
                            donation.id,
                            "amount",
                            e.target.value
                          )
                        }
                        placeholder="1000"
                        min="0"
                        step="0.01"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Date
                      </Label>
                      <Input
                        type="date"
                        value={donation.date}
                        onChange={(e) =>
                          updatePoliticalDonation(
                            donation.id,
                            "date",
                            e.target.value
                          )
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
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

export default PoliticalInfoEdit;
