// components/ProfessionalInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Briefcase,
  Building,
  Clock,
  Users,
  Target,
  MapPin,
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
import { Badge } from "@/components/ui/badge";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface EmploymentHistoryRecord {
  id: string;
  company: string;
  position: string;
  startYear: string;
  endYear: string;
}

interface ProfessionalAssociationRecord {
  id: string;
  name: string;
  membershipType: string;
  isActive: boolean;
}

// API structure mapping
interface ProfessionalInfoData {
  currentEmployment: {
    occupation: string;
    employer: string;
    industry: string;
    workAddress: string;
  };
  professionalAssociations: string[];
  professionalInsights: string[];
  voter_employment_history: {
    employer: string;
    position: string;
    startYear: number;
    endYear: number;
  }[];
  steps_completed: number;
}

interface ProfessionalInfoEditProps {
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

const ProfessionalInfoEdit: React.FC<ProfessionalInfoEditProps> = ({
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
    currentOccupation: "",
    currentEmployer: "",
    currentIndustry: "",
    workAddress: "",
    employmentHistory: [] as EmploymentHistoryRecord[],
    professionalAssociations: [] as ProfessionalAssociationRecord[],
    campaignImplications: [] as string[],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Industry options
  const industryOptions = [
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Manufacturing",
    "Retail",
    "Government",
    "Non-profit",
    "Legal",
    "Real Estate",
    "Agriculture",
    "Energy",
    "Transportation",
    "Media/Entertainment",
    "Marketing",
    "Other",
  ];

  // Membership types
  const membershipTypes = [
    "Full Member",
    "Associate Member",
    "Board Member",
    "Committee Member",
    "Volunteer",
    "Other",
  ];

  // Pre-defined campaign implications
  const campaignImplications = [
    {
      id: "innovation-policies",
      label:
        "Technology industry background - likely interested in innovation policies",
    },
    {
      id: "marketing-expertise",
      label: "Marketing expertise could be valuable for campaign",
    },
    {
      id: "business-policy",
      label: "Chamber of Commerce connection suggests business policy interest",
    },
    {
      id: "economic-development",
      label: "May support economic development initiatives",
    },
    {
      id: "professional-networks",
      label: "Has professional networks that could be leveraged",
    },
    {
      id: "strong-network",
      label: "Strong network in local business community",
    },
  ];

  // Helper function to reverse map campaign implications (labels → IDs)
  const reverseMapCampaignImplications = (labels: string[]): string[] => {
    return campaignImplications
      .filter(implication => labels.includes(implication.label))
      .map(implication => implication.id);
  };

  // Helper function to transform employment history from API to UI format
  const transformEmploymentHistory = (apiHistory: any[]): EmploymentHistoryRecord[] => {
    if (!apiHistory || !Array.isArray(apiHistory)) return [];
    
    return apiHistory.map((employment, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      company: employment.employer || "",
      position: employment.position || "",
      startYear: employment.startYear?.toString() || "",
      endYear: employment.endYear?.toString() || "",
    }));
  };

  // Helper function to transform professional associations from API to UI format
  const transformProfessionalAssociations = (apiAssociations: string[]): ProfessionalAssociationRecord[] => {
    if (!apiAssociations || !Array.isArray(apiAssociations)) return [];
    
    return apiAssociations.map((association, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      name: association,
      membershipType: "Full Member", // Default since API doesn't store this
      isActive: true, // Default since API doesn't store this
    }));
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling ProfessionalInfo with data:", existingData);
      
      try {
        const transformedData = {
          currentOccupation: existingData.currentEmployment?.occupation || "",
          currentEmployer: existingData.currentEmployment?.employer || "",
          currentIndustry: existingData.currentEmployment?.industry || "",
          workAddress: existingData.currentEmployment?.workAddress || "",
          employmentHistory: transformEmploymentHistory(existingData.voter_employment_history || []),
          professionalAssociations: transformProfessionalAssociations(existingData.professionalAssociations || []),
          campaignImplications: reverseMapCampaignImplications(existingData.professionalInsights || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ ProfessionalInfoEdit form prefilled successfully:", {
          currentOccupation: transformedData.currentOccupation,
          currentEmployer: transformedData.currentEmployer,
          currentIndustry: transformedData.currentIndustry,
          workAddress: transformedData.workAddress,
          employmentHistoryCount: transformedData.employmentHistory.length,
          professionalAssociationsCount: transformedData.professionalAssociations.length,
          campaignImplicationsCount: transformedData.campaignImplications.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling ProfessionalInfo:", error);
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
      alert("No voter ID found. Cannot update professional information.");
      return;
    }

    setIsLoading(true);

    // Transform data to match API structure
    const payload: ProfessionalInfoData = {
      currentEmployment: {
        occupation: formData.currentOccupation,
        employer: formData.currentEmployer,
        industry: formData.currentIndustry,
        workAddress: formData.workAddress,
      },
      professionalAssociations: formData.professionalAssociations
        .filter((assoc) => assoc.name.trim() !== "")
        .map((assoc) => assoc.name),
      professionalInsights: formData.campaignImplications.map(
        (implicationId) => {
          const implication = campaignImplications.find(
            (i) => i.id === implicationId
          );
          return implication?.label || implicationId;
        }
      ),
      voter_employment_history: formData.employmentHistory.map((emp) => ({
        employer: emp.company,
        position: emp.position,
        startYear: parseInt(emp.startYear) || 0,
        endYear: parseInt(emp.endYear) || 0,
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
      console.log("✅ Professional info updated:", result);
      alert("Professional information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating professional info:", error);
      alert(`Failed to update professional information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addEmploymentHistory = () => {
    const newEmployment: EmploymentHistoryRecord = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startYear: "",
      endYear: "",
    };
    setFormData((prev) => ({
      ...prev,
      employmentHistory: [...prev.employmentHistory, newEmployment],
    }));
  };

  const updateEmploymentHistory = (
    id: string,
    field: keyof EmploymentHistoryRecord,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      employmentHistory: prev.employmentHistory.map((employment) =>
        employment.id === id ? { ...employment, [field]: value } : employment
      ),
    }));
  };

  const removeEmploymentHistory = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      employmentHistory: prev.employmentHistory.filter(
        (employment) => employment.id !== id
      ),
    }));
  };

  const addProfessionalAssociation = () => {
    const newAssociation: ProfessionalAssociationRecord = {
      id: Date.now().toString(),
      name: "",
      membershipType: "",
      isActive: true,
    };
    setFormData((prev) => ({
      ...prev,
      professionalAssociations: [
        ...prev.professionalAssociations,
        newAssociation,
      ],
    }));
  };

  const updateProfessionalAssociation = (
    id: string,
    field: keyof ProfessionalAssociationRecord,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      professionalAssociations: prev.professionalAssociations.map(
        (association) =>
          association.id === id
            ? { ...association, [field]: value }
            : association
      ),
    }));
  };

  const removeProfessionalAssociation = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      professionalAssociations: prev.professionalAssociations.filter(
        (association) => association.id !== id
      ),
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

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading professional information...</span>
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
            <Briefcase className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update professional information.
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
            <Briefcase className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Professional Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Current Employment Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Building className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Current Employment
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Occupation */}
            <div className="space-y-2">
              <Label
                htmlFor="currentOccupation"
                className="text-sm font-medium text-gray-700"
              >
                Occupation <span className="text-[#66BB6A]">*</span>
              </Label>
              <Input
                id="currentOccupation"
                type="text"
                required
                value={formData.currentOccupation}
                onChange={(e) =>
                  handleInputChange("currentOccupation", e.target.value)
                }
                placeholder="Marketing Manager"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Employer */}
            <div className="space-y-2">
              <Label
                htmlFor="currentEmployer"
                className="text-sm font-medium text-gray-700"
              >
                Employer <span className="text-[#66BB6A]">*</span>
              </Label>
              <Input
                id="currentEmployer"
                type="text"
                required
                value={formData.currentEmployer}
                onChange={(e) =>
                  handleInputChange("currentEmployer", e.target.value)
                }
                placeholder="ABC Pvt Ltd"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Industry */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Industry <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.currentIndustry}
                onValueChange={(value) =>
                  handleInputChange("currentIndustry", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  {industryOptions.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Work Address */}
            <div className="space-y-2">
              <Label
                htmlFor="workAddress"
                className="flex items-center text-sm font-medium text-gray-700"
              >
                <MapPin className="w-4 h-4 mr-2 text-[#4CAF50]" />
                Work Address
              </Label>
              <Input
                id="workAddress"
                type="text"
                value={formData.workAddress}
                onChange={(e) =>
                  handleInputChange("workAddress", e.target.value)
                }
                placeholder="45 Business Street, Jaipur"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Employment History Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Employment History
            </h3>
            <Button
              type="button"
              onClick={addEmploymentHistory}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Employment
            </Button>
          </div>

          {formData.employmentHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Briefcase className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No employment history added</p>
              <p className="text-sm text-gray-400 mb-4">
                Add previous employment to track career history
              </p>
              <Button
                type="button"
                onClick={addEmploymentHistory}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add Employment History
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.employmentHistory.map((employment) => (
                <div
                  key={employment.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <Building className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {employment.company || "Company Name"}
                      </span>
                      {employment.position && (
                        <span className="ml-2 text-gray-500">
                          {employment.position}
                        </span>
                      )}
                      {employment.startYear && employment.endYear && (
                        <Badge
                          variant="secondary"
                          className="ml-2 bg-orange-100 text-orange-800"
                        >
                          {employment.startYear}-{employment.endYear}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEmploymentHistory(employment.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Company
                      </Label>
                      <Input
                        type="text"
                        value={employment.company}
                        onChange={(e) =>
                          updateEmploymentHistory(
                            employment.id,
                            "company",
                            e.target.value
                          )
                        }
                        placeholder="XYZ Ltd"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Position
                      </Label>
                      <Input
                        type="text"
                        value={employment.position}
                        onChange={(e) =>
                          updateEmploymentHistory(
                            employment.id,
                            "position",
                            e.target.value
                          )
                        }
                        placeholder="Sales Executive"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Start Year
                      </Label>
                      <Input
                        type="number"
                        value={employment.startYear}
                        onChange={(e) =>
                          updateEmploymentHistory(
                            employment.id,
                            "startYear",
                            e.target.value
                          )
                        }
                        placeholder="2015"
                        min="1950"
                        max="2030"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        End Year
                      </Label>
                      <Input
                        type="number"
                        value={employment.endYear}
                        onChange={(e) =>
                          updateEmploymentHistory(
                            employment.id,
                            "endYear",
                            e.target.value
                          )
                        }
                        placeholder="2017"
                        min="1950"
                        max="2030"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Professional Associations Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Users className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Professional Associations
            </h3>
            <Button
              type="button"
              onClick={addProfessionalAssociation}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Association
            </Button>
          </div>

          {formData.professionalAssociations.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">
                No professional associations added
              </p>
              <p className="text-sm text-gray-400 mb-4">
                Add professional memberships and associations
              </p>
              <Button
                type="button"
                onClick={addProfessionalAssociation}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add Professional Association
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.professionalAssociations.map((association) => (
                <div
                  key={association.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {association.name || "Association Name"}
                      </span>
                      {association.isActive && (
                        <Badge
                          variant="secondary"
                          className="ml-2 bg-green-100 text-green-800"
                        >
                          Active
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        removeProfessionalAssociation(association.id)
                      }
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Association Name
                      </Label>
                      <Input
                        type="text"
                        value={association.name}
                        onChange={(e) =>
                          updateProfessionalAssociation(
                            association.id,
                            "name",
                            e.target.value
                          )
                        }
                        placeholder="Rotary Club"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Membership Type
                      </Label>
                      <Select
                        value={association.membershipType}
                        onValueChange={(value) =>
                          updateProfessionalAssociation(
                            association.id,
                            "membershipType",
                            value
                          )
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select membership" />
                        </SelectTrigger>
                        <SelectContent>
                          {membershipTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Status
                      </Label>
                      <div className="flex items-center space-x-2 pt-2">
                        <Checkbox
                          id={`active-${association.id}`}
                          checked={association.isActive}
                          onCheckedChange={(checked) =>
                            updateProfessionalAssociation(
                              association.id,
                              "isActive",
                              checked
                            )
                          }
                          className="data-[state=checked]:bg-[#4CAF50] data-[state=checked]:border-[#4CAF50]"
                        />
                        <Label
                          htmlFor={`active-${association.id}`}
                          className="text-sm text-gray-700 cursor-pointer"
                        >
                          Active Membership
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Professional Insights Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Professional Insights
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
                  <Briefcase className="w-4 h-4 mr-2 text-[#4CAF50]" />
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

export default ProfessionalInfoEdit;
