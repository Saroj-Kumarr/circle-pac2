// components/FamilyInfo.tsx
import React, { useState } from "react";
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
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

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

interface FamilyInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const FamilyInfo: React.FC<FamilyInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { t } = useTranslation("common");
  const { voterId } = useVoterContext();

  const [formData, setFormData] = useState({
    maritalStatus: "",
    householdSize: "",
    registeredVoters: "",
    familyMembers: [] as FamilyMemberRecord[],
    campaignImplications: [] as string[],
  });

  const [isLoading, setIsLoading] = useState(false);

  // Relationship values (kept in English for backend). We'll render translated labels via a map.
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

  const relationshipLabelKey: Record<string, string> = {
    Wife: "rel_wife",
    Son: "rel_son",
    Daughter: "rel_daughter",
    Spouse: "rel_spouse",
    Child: "rel_child",
    Parent: "rel_parent",
    Father: "rel_father",
    Mother: "rel_mother",
    Sibling: "rel_sibling",
    Brother: "rel_brother",
    Sister: "rel_sister",
    Grandparent: "rel_grandparent",
    Grandchild: "rel_grandchild",
    "Other Relative": "rel_other_relative",
    "Non-Relative": "rel_non_relative",
  };

  // Pre-defined campaign implications (labels translated for UI)
  const campaignImplications = [
    { id: "family-messaging", label: t("imp_family_messaging") },
    { id: "other-voters", label: t("imp_other_voters") },
    { id: "education-policy", label: t("imp_education_policy") },
    { id: "healthcare-family", label: t("imp_healthcare_family") },
    { id: "economic-family", label: t("imp_economic_family") },
    { id: "joint-family", label: t("imp_joint_family") },
    { id: "community-respect", label: t("imp_community_respect") },
  ];

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert(t("no_voter_id_fill_personal_first"));
      return;
    }

    setIsLoading(true);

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
      // NOTE: this sends the (translated) label, matching your current code pattern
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
      alert(t("family_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating family info:", error);
      alert(`${t("family_save_failed")}: ${error.message}`);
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

  // Show error if no voter ID
  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <Users className="w-16 h-16 mx-auto mb-4" />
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
            <Users className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("family_information")}
          </h2>
        </div>

        {/* Family Summary Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("family_summary")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Marital Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("marital_status")} <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.maritalStatus}
                onValueChange={(value) =>
                  handleInputChange("maritalStatus", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_marital_status")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Single">{t("ms_single")}</SelectItem>
                  <SelectItem value="Married">{t("ms_married")}</SelectItem>
                  <SelectItem value="Divorced">{t("ms_divorced")}</SelectItem>
                  <SelectItem value="Widowed">{t("ms_widowed")}</SelectItem>
                  <SelectItem value="Separated">{t("ms_separated")}</SelectItem>
                  <SelectItem value="Domestic Partnership">
                    {t("ms_domestic_partnership")}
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
                {t("household_size")} <span className="text-[#66BB6A]">*</span>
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
                placeholder={t("household_size_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Registered Voters */}
            <div className="space-y-2">
              <Label
                htmlFor="registeredVoters"
                className="text-sm font-medium text-gray-700"
              >
                {t("registered_voters_in_household")}{" "}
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
                placeholder={t("registered_voters_placeholder") as string}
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
              {t("family_members")}
            </h3>
            <Button
              type="button"
              onClick={addFamilyMember}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_family_member")}
            </Button>
          </div>

          {formData.familyMembers.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_family_members_yet")}</p>
              <Button
                type="button"
                onClick={addFamilyMember}
                className="mt-4 bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <UserPlus className="w-4 h-4 mr-2 text-white" />
                {t("add_first_family_member")}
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
                            {member.name || t("unnamed_member")}
                          </span>
                          {member.isVoter && (
                            <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                              {t("voter_badge")}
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
                            {t("name")}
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
                            placeholder={t("name_placeholder") as string}
                            className="focus:border-[#66BB6A]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            {t("relationship")}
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
                              <SelectValue
                                placeholder={t("select_relationship")}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              {relationshipOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {t(relationshipLabelKey[option])}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            {t("age")}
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
                            {t("voting_status")}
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
                              {t("registered_voter")}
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
            {t("family_influence")}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {t("campaign_implications")}
          </p>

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

export default FamilyInfo;
