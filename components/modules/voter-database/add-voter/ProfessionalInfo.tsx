// components/ProfessionalInfo.tsx
import React, { useState } from "react";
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
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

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

interface ProfessionalInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const ProfessionalInfo: React.FC<ProfessionalInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { voterId } = useVoterContext();
  const { t } = useTranslation("common");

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

  // Industry options (values kept in English for backend; labels translated)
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
  ] as const;
  const industryLabelKey: Record<(typeof industryOptions)[number], string> = {
    Technology: "industry_technology",
    Healthcare: "industry_healthcare",
    Finance: "industry_finance",
    Education: "industry_education",
    Manufacturing: "industry_manufacturing",
    Retail: "industry_retail",
    Government: "industry_government",
    "Non-profit": "industry_non_profit",
    Legal: "industry_legal",
    "Real Estate": "industry_real_estate",
    Agriculture: "industry_agriculture",
    Energy: "industry_energy",
    Transportation: "industry_transportation",
    "Media/Entertainment": "industry_media_entertainment",
    Marketing: "industry_marketing",
    Other: "other",
  };

  // Membership types (values kept in English; labels translated)
  const membershipTypes = [
    "Full Member",
    "Associate Member",
    "Board Member",
    "Committee Member",
    "Volunteer",
    "Other",
  ] as const;
  const membershipLabelKey: Record<(typeof membershipTypes)[number], string> = {
    "Full Member": "membership_full",
    "Associate Member": "membership_associate",
    "Board Member": "membership_board",
    "Committee Member": "membership_committee",
    Volunteer: "membership_volunteer",
    Other: "other",
  };

  // Pre-defined campaign implications (UI labels translated; IDs stable)
  const campaignImplications = [
    { id: "innovation-policies", label: t("pi_innovation_policies") },
    { id: "marketing-expertise", label: t("pi_marketing_expertise") },
    { id: "business-policy", label: t("pi_business_policy") },
    { id: "economic-development", label: t("pi_economic_development") },
    { id: "professional-networks", label: t("pi_professional_networks") },
    { id: "strong-network", label: t("pi_strong_network") },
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
      alert(t("professional_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating professional info:", error);
      alert(`${t("professional_save_failed")}: ${error.message}`);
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

  // Show error if no voter ID
  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <Briefcase className="w-16 h-16 mx-auto mb-4" />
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
            <Briefcase className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("professional_information")}
          </h2>
        </div>

        {/* Current Employment Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Building className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("current_employment")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Occupation */}
            <div className="space-y-2">
              <Label
                htmlFor="currentOccupation"
                className="text-sm font-medium text-gray-700"
              >
                {t("occupation")} <span className="text-[#66BB6A]">*</span>
              </Label>
              <Input
                id="currentOccupation"
                type="text"
                required
                value={formData.currentOccupation}
                onChange={(e) =>
                  handleInputChange("currentOccupation", e.target.value)
                }
                placeholder={t("occupation_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Employer */}
            <div className="space-y-2">
              <Label
                htmlFor="currentEmployer"
                className="text-sm font-medium text-gray-700"
              >
                {t("employer")} <span className="text-[#66BB6A]">*</span>
              </Label>
              <Input
                id="currentEmployer"
                type="text"
                required
                value={formData.currentEmployer}
                onChange={(e) =>
                  handleInputChange("currentEmployer", e.target.value)
                }
                placeholder={t("employer_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Industry */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("industry")} <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.currentIndustry}
                onValueChange={(value) =>
                  handleInputChange("currentIndustry", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_industry")} />
                </SelectTrigger>
                <SelectContent>
                  {industryOptions.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {t(industryLabelKey[industry])}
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
                {t("work_address")}
              </Label>
              <Input
                id="workAddress"
                type="text"
                value={formData.workAddress}
                onChange={(e) =>
                  handleInputChange("workAddress", e.target.value)
                }
                placeholder={t("work_address_placeholder") as string}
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
              {t("employment_history")}
            </h3>
            <Button
              type="button"
              onClick={addEmploymentHistory}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_employment")}
            </Button>
          </div>

          {formData.employmentHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Briefcase className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_employment_history")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_previous_employment_hint")}
              </p>
              <Button
                type="button"
                onClick={addEmploymentHistory}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_employment_history")}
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
                        {employment.company || t("company_name")}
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
                        {t("company")}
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
                        placeholder={t("company_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("position")}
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
                        placeholder={t("position_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("start_year")}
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
                        {t("end_year")}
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
              {t("professional_associations")}
            </h3>
            <Button
              type="button"
              onClick={addProfessionalAssociation}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_association")}
            </Button>
          </div>

          {formData.professionalAssociations.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">
                {t("no_professional_associations")}
              </p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_professional_memberships_hint")}
              </p>
              <Button
                type="button"
                onClick={addProfessionalAssociation}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_professional_association")}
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
                        {association.name || t("association_name")}
                      </span>
                      {association.isActive && (
                        <Badge
                          variant="secondary"
                          className="ml-2 bg-green-100 text-green-800"
                        >
                          {t("active")}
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
                        {t("association_name_label")}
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
                        placeholder={
                          t("association_name_placeholder") as string
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("membership_type")}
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
                          <SelectValue placeholder={t("select_membership")} />
                        </SelectTrigger>
                        <SelectContent>
                          {membershipTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {t(membershipLabelKey[type])}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("status")}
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
                          {t("active_membership")}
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
            {t("professional_insights")}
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

export default ProfessionalInfo;
