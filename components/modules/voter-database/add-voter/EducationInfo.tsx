// components/EducationInfo.tsx
import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  GraduationCap,
  BookOpen,
  Target,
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
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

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

interface EducationInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const EducationInfo: React.FC<EducationInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { t } = useTranslation("common");
  const { voterId } = useVoterContext();

  const [formData, setFormData] = useState({
    highestEducation: "",
    educationalInterests: [] as string[],
    educationHistory: [] as EducationHistoryRecord[],
    policyInterests: [] as string[],
  });

  const [newInterest, setNewInterest] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  // map interest value -> translation key for rendering (stores original English values)
  const interestLabelKey: Record<string, string> = {
    "Public Policy": "interest_public_policy",
    "Environmental Studies": "interest_environmental_studies",
    Economics: "interest_economics",
    "Political Science": "interest_political_science",
    "Social Studies": "interest_social_studies",
    History: "interest_history",
    Law: "interest_law",
    "Business Administration": "interest_business_administration",
    Healthcare: "interest_healthcare",
    Technology: "interest_technology",
  };

  const policyImplications = [
    {
      id: "education-reform",
      label: t("education_reform_interest"),
    },
    {
      id: "environmental-policy",
      label: t("environmental_policy_interest"),
    },
    {
      id: "data-driven",
      label: t("data_driven_interest"),
    },
    {
      id: "healthcare-policy",
      label: t("healthcare_policy_interest"),
    },
    {
      id: "economic-policy",
      label: t("economic_policy_interest"),
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert(t("no_voter_id_fill_personal_first"));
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
      // ✅ Using the same endpoint you had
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
      alert(t("education_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating education info:", error);
      alert(`${t("education_save_failed")}: ${error.message}`);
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

  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <GraduationCap className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">
              {t("voter_id_required_title")}
            </h3>
            <p className="text-sm mt-2">
              {t("complete_personal_info_to_continue")}
            </p>
          </div>
          <Button onClick={onPrevious} variant="outline" className="mt-4">
            <ChevronLeft className="w-4 h-4 mr-2" />
            {t("go_back_to_personal_info")}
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
            {t("education_information")}
          </h2>
        </div>

        {/* Education Summary Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("education_summary")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Highest Level of Education */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("highest_level_of_education")}{" "}
                <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.highestEducation}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, highestEducation: value }))
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_highest_education")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High School Diploma">
                    {t("high_school_diploma")}
                  </SelectItem>
                  <SelectItem value="Associate Degree">
                    {t("associate_degree")}
                  </SelectItem>
                  <SelectItem value="Bachelor's Degree">
                    {t("bachelors_degree")}
                  </SelectItem>
                  <SelectItem value="Master's Degree">
                    {t("masters_degree")}
                  </SelectItem>
                  <SelectItem value="MBA">{t("mba")}</SelectItem>
                  <SelectItem value="Doctoral Degree">
                    {t("doctoral_degree")}
                  </SelectItem>
                  <SelectItem value="Professional Degree">
                    {t("professional_degree")}
                  </SelectItem>
                  <SelectItem value="Other">{t("other")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Educational Interests */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("educational_interests")}
              </Label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  placeholder={t("add_educational_interest") as string}
                  className="focus:border-[#66BB6A] hover:border-gray-400"
                />
                <Button
                  type="button"
                  onClick={addInterest}
                  disabled={!newInterest.trim()}
                  className="bg-[#4CAF50] hover:bg-[#388E3C]"
                >
                  <Plus className="w-4 h-4 mr-1 text-white" />
                  {t("add")}
                </Button>
              </div>

              {/* Quick Add Buttons (display translated, store English) */}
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
                            interest, // store original value
                          ],
                        }));
                      }
                    }}
                    className="text-xs hover:border-orange-300"
                  >
                    {t(interestLabelKey[interest])}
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
              {t("education_history")}
            </h3>
            <Button
              type="button"
              onClick={addEducationHistory}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_education")}
            </Button>
          </div>

          {formData.educationHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <GraduationCap className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_education_history_yet")}</p>
              <Button
                type="button"
                onClick={addEducationHistory}
                className="mt-4 bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_first_education_entry")}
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
                      {t("education_entry")}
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
                        {t("institution")}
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
                        placeholder={t("institution_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("degree")}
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
                        placeholder={t("degree_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("field_of_study")}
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
                        placeholder={t("field_of_study_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          {t("start_year")}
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
                          {t("end_year")}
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
            {t("educational_implications")}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {t("policy_interests_based_on_education")}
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
            {t("previous")}
          </Button>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="hover:bg-gray-50"
              disabled={isLoading}
            >
              {t("save_draft")}
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#4CAF50] hover:bg-[#388E3C] disabled:bg-gray-400"
            >
              {isLoading
                ? t("saving")
                : isLastStep
                ? t("complete")
                : t("save_and_next")}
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

export default EducationInfo;
