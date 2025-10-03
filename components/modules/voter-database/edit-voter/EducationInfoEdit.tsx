// components/EducationInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  GraduationCap,
  BookOpen,
  Target,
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
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface EducationHistoryRecord {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  endYear: string;
}

interface EducationInfoData {
  educationSummary: {
    highestLevel: string;
    interests: string[];
  };
  educationalImplications: string[];
  voter_education_history: {
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startYear: number;
    endYear: number;
  }[];
  steps_completed: number;
}

interface EducationInfoEditProps {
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

const EducationInfoEdit: React.FC<EducationInfoEditProps> = ({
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
    highestEducation: "",
    educationalInterests: [] as string[],
    educationHistory: [] as EducationHistoryRecord[],
    policyInterests: [] as string[],
  });

  const [newInterest, setNewInterest] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  const availableInterests = [
    "Public Policy",
    "Environmental Studies",
    "Economics",
    "Political Science",
    "Social Studies",
    "History",
    "Law",
    "Business Administration",
    "Healthcare",
    "Technology",
  ];

  const policyImplications = [
    {
      id: "education-reform",
      label: "Likely interested in education policy reform",
    },
    {
      id: "environmental-policy",
      label: "May respond to environmental policy messaging",
    },
    {
      id: "data-driven",
      label: "Higher education background suggests data-driven approach",
    },
    {
      id: "healthcare-policy",
      label: "May support healthcare policy initiatives",
    },
    {
      id: "economic-policy",
      label: "Interested in economic policy discussions",
    },
  ];

  // Helper function to reverse map policy implications (labels → IDs)
  const reverseMapPolicyImplications = (labels: string[]): string[] => {
    return policyImplications
      .filter(policy => labels.includes(policy.label))
      .map(policy => policy.id);
  };

  // Helper function to transform education history from API to UI format
  const transformEducationHistory = (apiHistory: any[]): EducationHistoryRecord[] => {
    if (!apiHistory || !Array.isArray(apiHistory)) return [];
    
    return apiHistory.map((edu, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      institution: edu.institution || "",
      degree: edu.degree || "",
      fieldOfStudy: edu.fieldOfStudy || "",
      startYear: edu.startYear?.toString() || "",
      endYear: edu.endYear?.toString() || "",
    }));
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling EducationInfo with data:", existingData);
      
      try {
        const transformedData = {
          highestEducation: existingData.educationSummary?.highestLevel || "",
          educationalInterests: existingData.educationSummary?.interests || [],
          educationHistory: transformEducationHistory(existingData.voter_education_history || []),
          policyInterests: reverseMapPolicyImplications(existingData.educationalImplications || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ EducationInfoEdit form prefilled successfully:", {
          highestEducation: transformedData.highestEducation,
          interestsCount: transformedData.educationalInterests.length,
          historyCount: transformedData.educationHistory.length,
          policyInterestsCount: transformedData.policyInterests.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling EducationInfo:", error);
        setIsFormReady(true); // Allow form to work even if prefill fails
      }
    }
  }, [isDataLoaded, existingData, stepNumber]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert("No voter ID found. Cannot update education information.");
      return;
    }

    setIsLoading(true);

    const payload: EducationInfoData = {
      educationSummary: {
        highestLevel: formData.highestEducation,
        interests: formData.educationalInterests,
      },
      educationalImplications: formData.policyInterests.map((policyId) => {
        const policy = policyImplications.find((p) => p.id === policyId);
        return policy?.label || policyId;
      }),
      voter_education_history: formData.educationHistory.map((edu) => ({
        institution: edu.institution,
        degree: edu.degree,
        fieldOfStudy: edu.fieldOfStudy,
        startYear: parseInt(edu.startYear) || 0,
        endYear: parseInt(edu.endYear) || 0,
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
      console.log("✅ Education info updated:", result);
      alert("Education information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating education info:", error);
      alert(`Failed to update education information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addEducationHistory = () => {
    const newEducation: EducationHistoryRecord = {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      startYear: "",
      endYear: "",
    };
    setFormData((prev) => ({
      ...prev,
      educationHistory: [...prev.educationHistory, newEducation],
    }));
  };

  const updateEducationHistory = (
    id: string,
    field: keyof EducationHistoryRecord,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      educationHistory: prev.educationHistory.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducationHistory = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      educationHistory: prev.educationHistory.filter((edu) => edu.id !== id),
    }));
  };

  const addInterest = () => {
    if (
      newInterest.trim() &&
      !formData.educationalInterests.includes(newInterest.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        educationalInterests: [
          ...prev.educationalInterests,
          newInterest.trim(),
        ],
      }));
      setNewInterest("");
    }
  };

  const removeInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      educationalInterests: prev.educationalInterests.filter(
        (int) => int !== interest
      ),
    }));
  };

  const togglePolicyInterest = (policyId: string) => {
    setFormData((prev) => ({
      ...prev,
      policyInterests: prev.policyInterests.includes(policyId)
        ? prev.policyInterests.filter((id) => id !== policyId)
        : [...prev.policyInterests, policyId],
    }));
  };

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading education information...</span>
        </div>
      </div>
    );
  }

  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <GraduationCap className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update education information.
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
            <GraduationCap className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Education Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Education Summary Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Education Summary
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Highest Level of Education */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Highest Level of Education{" "}
                <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.highestEducation}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, highestEducation: value }))
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select highest education" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High School Diploma">
                    High School Diploma
                  </SelectItem>
                  <SelectItem value="Associate Degree">
                    Associate Degree
                  </SelectItem>
                  <SelectItem value="Bachelor's Degree">
                    Bachelor's Degree
                  </SelectItem>
                  <SelectItem value="Master's Degree">
                    Master's Degree
                  </SelectItem>
                  <SelectItem value="MBA">MBA</SelectItem>
                  <SelectItem value="Doctoral Degree">
                    Doctoral Degree
                  </SelectItem>
                  <SelectItem value="Professional Degree">
                    Professional Degree
                  </SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Educational Interests */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Educational Interests
              </Label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  placeholder="Add educational interest"
                  className="focus:border-[#66BB6A] hover:border-gray-400"
                />
                <Button
                  type="button"
                  onClick={addInterest}
                  disabled={!newInterest.trim()}
                  className="bg-[#4CAF50] hover:bg-[#388E3C]"
                >
                  <Plus className="w-4 h-4 mr-1 text-white" />
                  Add
                </Button>
              </div>

              {/* Quick Add Buttons */}
              <div className="flex flex-wrap gap-2 mt-2">
                {availableInterests.map((interest) => (
                  <Button
                    key={interest}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (!formData.educationalInterests.includes(interest)) {
                        setFormData((prev) => ({
                          ...prev,
                          educationalInterests: [
                            ...prev.educationalInterests,
                            interest,
                          ],
                        }));
                      }
                    }}
                    className="text-xs hover:border-orange-300"
                  >
                    {interest}
                  </Button>
                ))}
              </div>

              {/* Display Selected Interests */}
              {formData.educationalInterests.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.educationalInterests.map((interest, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-orange-100 text-orange-800 border-orange-200"
                    >
                      {interest}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeInterest(interest)}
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
        </div>

        {/* Education History Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <GraduationCap className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Education History
            </h3>
            <Button
              type="button"
              onClick={addEducationHistory}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Education
            </Button>
          </div>

          {formData.educationHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <GraduationCap className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No education history added yet</p>
              <Button
                type="button"
                onClick={addEducationHistory}
                className="mt-4 bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add First Education Entry
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {formData.educationHistory.map((education) => (
                <div
                  key={education.id}
                  className="p-6 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-medium text-gray-900">
                      Education Entry
                    </h4>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEducationHistory(education.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Institution
                      </Label>
                      <Input
                        type="text"
                        value={education.institution}
                        onChange={(e) =>
                          updateEducationHistory(
                            education.id,
                            "institution",
                            e.target.value
                          )
                        }
                        placeholder="Rajasthan University"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Degree
                      </Label>
                      <Input
                        type="text"
                        value={education.degree}
                        onChange={(e) =>
                          updateEducationHistory(
                            education.id,
                            "degree",
                            e.target.value
                          )
                        }
                        placeholder="B.Com"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Field of Study
                      </Label>
                      <Input
                        type="text"
                        value={education.fieldOfStudy}
                        onChange={(e) =>
                          updateEducationHistory(
                            education.id,
                            "fieldOfStudy",
                            e.target.value
                          )
                        }
                        placeholder="Commerce"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          Start Year
                        </Label>
                        <Input
                          type="number"
                          value={education.startYear}
                          onChange={(e) =>
                            updateEducationHistory(
                              education.id,
                              "startYear",
                              e.target.value
                            )
                          }
                          placeholder="2010"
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
                          value={education.endYear}
                          onChange={(e) =>
                            updateEducationHistory(
                              education.id,
                              "endYear",
                              e.target.value
                            )
                          }
                          placeholder="2013"
                          min="1950"
                          max="2030"
                          className="focus:border-[#66BB6A]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Educational Implications Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Educational Implications
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Policy Interests Based on Education
          </p>

          <div className="space-y-3">
            {policyImplications.map((policy) => (
              <div key={policy.id} className="flex items-center space-x-3">
                <Checkbox
                  id={policy.id}
                  checked={formData.policyInterests.includes(policy.id)}
                  onCheckedChange={() => togglePolicyInterest(policy.id)}
                  className="data-[state=checked]:bg-[#4CAF50] data-[state=checked]:border-[#4CAF50]"
                />
                <Label
                  htmlFor={policy.id}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {policy.label}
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

export default EducationInfoEdit;
