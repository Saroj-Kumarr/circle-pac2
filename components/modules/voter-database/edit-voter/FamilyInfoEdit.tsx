// components/FamilyInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Users,
  User,
  Heart,
  Target,
  UserPlus,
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
import { Checkbox } from "@/components/ui/checkbox";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface FamilyMemberRecord {
  id: string;
  name: string;
  relationship: string;
  age: string;
  isVoter: boolean;
}

// API structure mapping
interface FamilyInfoData {
  familySummary: {
    maritalStatus: string;
    householdSize: number;
    registeredVoters: number;
  };
  familyMembers: {
    name: string;
    relationship: string;
    age: number;
  }[];
  familyInfluence: string[];
  steps_completed: number;
}

interface FamilyInfoEditProps {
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

const FamilyInfoEdit: React.FC<FamilyInfoEditProps> = ({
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
    maritalStatus: "",
    householdSize: "",
    registeredVoters: "",
    familyMembers: [] as FamilyMemberRecord[],
    campaignImplications: [] as string[],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Pre-defined relationship options
  const relationshipOptions = [
    "Wife",
    "Son",
    "Daughter",
    "Spouse",
    "Child",
    "Parent",
    "Father",
    "Mother",
    "Sibling",
    "Brother",
    "Sister",
    "Grandparent",
    "Grandchild",
    "Other Relative",
    "Non-Relative",
  ];

  // Pre-defined campaign implications
  const campaignImplications = [
    {
      id: "family-messaging",
      label: "Family-oriented messaging may resonate well",
    },
    {
      id: "other-voters",
      label: "Consider outreach to other voting-age family members",
    },
    {
      id: "education-policy",
      label: "Education policy may be important due to school-age children",
    },
    {
      id: "healthcare-family",
      label: "Healthcare policies affecting families may be relevant",
    },
    {
      id: "economic-family",
      label: "Economic policies impacting families may influence decisions",
    },
    {
      id: "joint-family",
      label: "Joint family system",
    },
    {
      id: "community-respect",
      label: "Community respect",
    },
  ];

  // Helper function to reverse map campaign implications (labels → IDs)
  const reverseMapCampaignImplications = (labels: string[]): string[] => {
    return campaignImplications
      .filter(implication => labels.includes(implication.label))
      .map(implication => implication.id);
  };

  // Helper function to transform family members from API to UI format
  const transformFamilyMembers = (apiMembers: any[]): FamilyMemberRecord[] => {
    if (!apiMembers || !Array.isArray(apiMembers)) return [];
    
    return apiMembers.map((member, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      name: member.name || "",
      relationship: member.relationship || "",
      age: member.age?.toString() || "",
      isVoter: false, // Default value since API doesn't store this UI-only field
    }));
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling FamilyInfo with data:", existingData);
      
      try {
        const transformedData = {
          maritalStatus: existingData.familySummary?.maritalStatus || "",
          householdSize: existingData.familySummary?.householdSize?.toString() || "",
          registeredVoters: existingData.familySummary?.registeredVoters?.toString() || "",
          familyMembers: transformFamilyMembers(existingData.familyMembers || []),
          campaignImplications: reverseMapCampaignImplications(existingData.familyInfluence || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ FamilyInfoEdit form prefilled successfully:", {
          maritalStatus: transformedData.maritalStatus,
          householdSize: transformedData.householdSize,
          registeredVoters: transformedData.registeredVoters,
          familyMembersCount: transformedData.familyMembers.length,
          campaignImplicationsCount: transformedData.campaignImplications.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling FamilyInfo:", error);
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
      alert("No voter ID found. Cannot update family information.");
      return;
    }

    setIsLoading(true);

    // Transform data to match API structure
    const payload: FamilyInfoData = {
      familySummary: {
        maritalStatus: formData.maritalStatus,
        householdSize: parseInt(formData.householdSize) || 0,
        registeredVoters: parseInt(formData.registeredVoters) || 0,
      },
      familyMembers: formData.familyMembers.map((member) => ({
        name: member.name,
        relationship: member.relationship,
        age: parseInt(member.age) || 0,
      })),
      familyInfluence: formData.campaignImplications.map((implicationId) => {
        const implication = campaignImplications.find(
          (i) => i.id === implicationId
        );
        return implication?.label || implicationId;
      }),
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
      console.log("✅ Family info updated:", result);
      alert("Family information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating family info:", error);
      alert(`Failed to update family information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addFamilyMember = () => {
    const newMember: FamilyMemberRecord = {
      id: Date.now().toString(),
      name: "",
      relationship: "",
      age: "",
      isVoter: false,
    };
    setFormData((prev) => ({
      ...prev,
      familyMembers: [...prev.familyMembers, newMember],
    }));
  };

  const updateFamilyMember = (
    id: string,
    field: keyof FamilyMemberRecord,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.map((member) =>
        member.id === id ? { ...member, [field]: value } : member
      ),
    }));
  };

  const removeFamilyMember = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.filter((member) => member.id !== id),
    }));
  };

  const toggleCampaignImplication = (implicationId: string) => {
    setFormData((prev) => ({
      ...prev,
      campaignImplications: prev.campaignImplications.includes(implicationId)
        ? prev.campaignImplications.filter((id) => id !== implicationId)
        : [...prev.campaignImplications, implicationId],
    }));
  };

  // Group family members by relationship
  const groupedMembers = formData.familyMembers.reduce((groups, member) => {
    const relationship = member.relationship || "Other";
    if (!groups[relationship]) {
      groups[relationship] = [];
    }
    groups[relationship].push(member);
    return groups;
  }, {} as Record<string, FamilyMemberRecord[]>);

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading family information...</span>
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
              No voter ID found. Cannot update family information.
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
            Family Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Family Summary Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Family Summary
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Marital Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Marital Status <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.maritalStatus}
                onValueChange={(value) =>
                  handleInputChange("maritalStatus", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select marital status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Single">Single</SelectItem>
                  <SelectItem value="Married">Married</SelectItem>
                  <SelectItem value="Divorced">Divorced</SelectItem>
                  <SelectItem value="Widowed">Widowed</SelectItem>
                  <SelectItem value="Separated">Separated</SelectItem>
                  <SelectItem value="Domestic Partnership">
                    Domestic Partnership
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Household Size */}
            <div className="space-y-2">
              <Label
                htmlFor="householdSize"
                className="text-sm font-medium text-gray-700"
              >
                Household Size <span className="text-[#66BB6A]">*</span>
              </Label>
              <Input
                id="householdSize"
                type="number"
                required
                min="1"
                max="20"
                value={formData.householdSize}
                onChange={(e) =>
                  handleInputChange("householdSize", e.target.value)
                }
                placeholder="5"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Registered Voters */}
            <div className="space-y-2">
              <Label
                htmlFor="registeredVoters"
                className="text-sm font-medium text-gray-700"
              >
                Registered Voters in Household{" "}
                <span className="text-[#66BB6A]">*</span>
              </Label>
              <Input
                id="registeredVoters"
                type="number"
                required
                min="0"
                max="20"
                value={formData.registeredVoters}
                onChange={(e) =>
                  handleInputChange("registeredVoters", e.target.value)
                }
                placeholder="3"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Family Members Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <User className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Family Members
            </h3>
            <Button
              type="button"
              onClick={addFamilyMember}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Family Member
            </Button>
          </div>

          {formData.familyMembers.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No family members added yet</p>
              <Button
                type="button"
                onClick={addFamilyMember}
                className="mt-4 bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <UserPlus className="w-4 h-4 mr-2 text-white" />
                Add First Family Member
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Display grouped family members */}
              {Object.entries(groupedMembers).map(([relationship, members]) => (
                <div key={relationship} className="space-y-4">
                  <h4 className="font-medium text-gray-700 capitalize">
                    {relationship}
                  </h4>
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2 text-[#4CAF50]" />
                          <span className="font-medium text-gray-900">
                            {member.name || "Unnamed Member"}
                          </span>
                          {member.isVoter && (
                            <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                              Voter
                            </span>
                          )}
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFamilyMember(member.id)}
                          className="text-red-600 hover:text-red-800 hover:bg-red-50"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            Name
                          </Label>
                          <Input
                            type="text"
                            value={member.name}
                            onChange={(e) =>
                              updateFamilyMember(
                                member.id,
                                "name",
                                e.target.value
                              )
                            }
                            placeholder="Rita Yadav"
                            className="focus:border-[#66BB6A]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            Relationship
                          </Label>
                          <Select
                            value={member.relationship}
                            onValueChange={(value) =>
                              updateFamilyMember(
                                member.id,
                                "relationship",
                                value
                              )
                            }
                          >
                            <SelectTrigger className="focus:border-[#66BB6A]">
                              <SelectValue placeholder="Select relationship" />
                            </SelectTrigger>
                            <SelectContent>
                              {relationshipOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {option}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            Age
                          </Label>
                          <Input
                            type="number"
                            value={member.age}
                            onChange={(e) =>
                              updateFamilyMember(
                                member.id,
                                "age",
                                e.target.value
                              )
                            }
                            placeholder="27"
                            min="0"
                            max="120"
                            className="focus:border-[#66BB6A]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            Voting Status
                          </Label>
                          <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                              id={`voter-${member.id}`}
                              checked={member.isVoter}
                              onCheckedChange={(checked) =>
                                updateFamilyMember(
                                  member.id,
                                  "isVoter",
                                  checked
                                )
                              }
                              className="data-[state=checked]:bg-[#4CAF50] data-[state=checked]:border-[#4CAF50]"
                            />
                            <Label
                              htmlFor={`voter-${member.id}`}
                              className="text-sm text-gray-700 cursor-pointer"
                            >
                              Registered Voter
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Family Influence Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Family Influence
          </h3>
          <p className="text-sm text-gray-600 mb-4">Campaign Implications</p>

          <div className="space-y-3">
            {campaignImplications.map((implication) => (
              <div key={implication.id} className="flex items-center space-x-3">
                <Checkbox
                  id={implication.id}
                  checked={formData.campaignImplications.includes(
                    implication.id
                  )}
                  onCheckedChange={() =>
                    toggleCampaignImplication(implication.id)
                  }
                  className="data-[state=checked]:bg-[#4CAF50] data-[state=checked]:border-[#4CAF50]"
                />
                <Label
                  htmlFor={implication.id}
                  className="text-sm text-gray-700 cursor-pointer flex items-center"
                >
                  <Users className="w-4 h-4 mr-2 text-[#4CAF50]" />
                  {implication.label}
                </Label>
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

export default FamilyInfoEdit;
