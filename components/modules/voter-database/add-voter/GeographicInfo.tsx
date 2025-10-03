// components/GeographicInfo.tsx
import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  MapPin,
  Home,
  BarChart3,
  Clock,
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
import { Checkbox } from "@/components/ui/checkbox";
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

interface AddressHistoryRecord {
  id: string;
  address: string;
  ward: string;
  startYear: string;
  endYear: string;
}

// API structure mapping
interface GeographicInfoData {
  residenceInfo: {
    residenceType: string;
    ownershipStatus: string;
    yearsAtCurrentAddress: number;
  };
  neighborhoodDemographics: {
    medianIncome: number;
    medianAge: number;
    politicalLeaning: string;
  };
  geographicInsights: string[];
  voter_address_history: {
    address: string;
    ward: string;
    years: string;
  }[];
  steps_completed: number;
}

interface GeographicInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const GeographicInfo: React.FC<GeographicInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { t } = useTranslation("common");
  const { voterId } = useVoterContext();

  const [formData, setFormData] = useState({
    residenceType: "",
    ownershipStatus: "",
    yearsAtCurrentAddress: "",
    medianIncome: "",
    medianAge: "",
    politicalLeaning: "",
    addressHistory: [] as AddressHistoryRecord[],
    campaignImplications: [] as string[],
  });

  const [isLoading, setIsLoading] = useState(false);

  // Pre-defined options (values kept in English for backend)
  const residenceTypes = [
    "Single-family home",
    "Apartment",
    "Condominium",
    "Townhouse",
    "Mobile home",
    "Other",
  ];
  const residenceTypeLabelKey: Record<string, string> = {
    "Single-family home": "res_single_family",
    Apartment: "res_apartment",
    Condominium: "res_condominium",
    Townhouse: "res_townhouse",
    "Mobile home": "res_mobile_home",
    Other: "other",
  };

  const ownershipStatuses = [
    "Owner",
    "Renter",
    "Living with family/friends",
    "Other",
  ];
  const ownershipStatusLabelKey: Record<string, string> = {
    Owner: "own_owner",
    Renter: "own_renter",
    "Living with family/friends": "own_living_with_family",
    Other: "other",
  };

  const politicalLeanings = [
    "Strongly Democratic",
    "Democratic leaning",
    "Mixed, slight Democratic advantage",
    "Mixed/Balanced",
    "Neutral",
    "Mixed, slight Republican advantage",
    "Republican leaning",
    "Strongly Republican",
  ];
  const politicalLeaningLabelKey: Record<string, string> = {
    "Strongly Democratic": "pl_strongly_dem",
    "Democratic leaning": "pl_dem_lean",
    "Mixed, slight Democratic advantage": "pl_mixed_slight_dem",
    "Mixed/Balanced": "pl_mixed_balanced",
    Neutral: "pl_neutral",
    "Mixed, slight Republican advantage": "pl_mixed_slight_rep",
    "Republican leaning": "pl_rep_lean",
    "Strongly Republican": "pl_strongly_rep",
  };

  // Pre-defined campaign implications (labels translated for UI)
  const campaignImplications = [
    {
      id: "property-taxes",
      label: t("imp_property_taxes"),
    },
    {
      id: "community-ties",
      label: t("imp_community_ties"),
    },
    {
      id: "moderate-views",
      label: t("imp_moderate_views"),
    },
    {
      id: "local-issues",
      label: t("imp_local_issues"),
    },
    {
      id: "economic-concerns",
      label: t("imp_economic_concerns"),
    },
    {
      id: "urban-area",
      label: t("imp_urban_area"),
    },
    {
      id: "close-main-road",
      label: t("imp_close_main_road"),
    },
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
    const payload: GeographicInfoData = {
      residenceInfo: {
        residenceType: formData.residenceType,
        ownershipStatus: formData.ownershipStatus,
        yearsAtCurrentAddress: parseInt(formData.yearsAtCurrentAddress) || 0,
      },
      neighborhoodDemographics: {
        medianIncome: parseInt(formData.medianIncome.replace(/[,$]/g, "")) || 0,
        medianAge: parseInt(formData.medianAge) || 0,
        politicalLeaning: formData.politicalLeaning,
      },
      geographicInsights: formData.campaignImplications.map((implicationId) => {
        const implication = campaignImplications.find(
          (i) => i.id === implicationId
        );
        return implication?.label || implicationId;
      }),
      voter_address_history: formData.addressHistory.map((addr) => ({
        address: addr.address,
        ward: addr.ward,
        years:
          addr.startYear && addr.endYear
            ? `${addr.startYear}-${addr.endYear}`
            : "",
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
      console.log("✅ Geographic info updated:", result);
      alert(t("geographic_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating geographic info:", error);
      alert(`${t("geographic_save_failed")}: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addAddressHistory = () => {
    const newAddress: AddressHistoryRecord = {
      id: Date.now().toString(),
      address: "",
      ward: "",
      startYear: "",
      endYear: "",
    };
    setFormData((prev) => ({
      ...prev,
      addressHistory: [...prev.addressHistory, newAddress],
    }));
  };

  const updateAddressHistory = (
    id: string,
    field: keyof AddressHistoryRecord,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      addressHistory: prev.addressHistory.map((addr) =>
        addr.id === id ? { ...addr, [field]: value } : addr
      ),
    }));
  };

  const removeAddressHistory = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      addressHistory: prev.addressHistory.filter((addr) => addr.id !== id),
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
            <MapPin className="w-16 h-16 mx-auto mb-4" />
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
            <MapPin className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("geographic_information")}
          </h2>
        </div>

        {/* Residence Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Home className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("residence_information")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Residence Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("residence_type")} <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.residenceType}
                onValueChange={(value) =>
                  handleInputChange("residenceType", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_residence_type")} />
                </SelectTrigger>
                <SelectContent>
                  {residenceTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {t(residenceTypeLabelKey[type])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Ownership Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("ownership_status")}{" "}
                <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.ownershipStatus}
                onValueChange={(value) =>
                  handleInputChange("ownershipStatus", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_ownership_status")} />
                </SelectTrigger>
                <SelectContent>
                  {ownershipStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {t(ownershipStatusLabelKey[status])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Years at Current Address */}
            <div className="space-y-2">
              <Label
                htmlFor="yearsAtCurrentAddress"
                className="text-sm font-medium text-gray-700"
              >
                {t("years_at_current_address")}
              </Label>
              <Input
                id="yearsAtCurrentAddress"
                type="number"
                min="0"
                max="100"
                value={formData.yearsAtCurrentAddress}
                onChange={(e) =>
                  handleInputChange("yearsAtCurrentAddress", e.target.value)
                }
                placeholder={
                  t("years_at_current_address_placeholder") as string
                }
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Neighborhood Demographics Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("neighborhood_demographics")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Median Income */}
            <div className="space-y-2">
              <Label
                htmlFor="medianIncome"
                className="text-sm font-medium text-gray-700"
              >
                {t("median_income")}
              </Label>
              <Input
                id="medianIncome"
                type="text"
                value={formData.medianIncome}
                onChange={(e) =>
                  handleInputChange("medianIncome", e.target.value)
                }
                placeholder={t("median_income_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Median Age */}
            <div className="space-y-2">
              <Label
                htmlFor="medianAge"
                className="text-sm font-medium text-gray-700"
              >
                {t("median_age")}
              </Label>
              <Input
                id="medianAge"
                type="number"
                min="0"
                max="120"
                value={formData.medianAge}
                onChange={(e) => handleInputChange("medianAge", e.target.value)}
                placeholder={t("median_age_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Political Leaning */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("political_leaning")}
              </Label>
              <Select
                value={formData.politicalLeaning}
                onValueChange={(value) =>
                  handleInputChange("politicalLeaning", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_political_leaning")} />
                </SelectTrigger>
                <SelectContent>
                  {politicalLeanings.map((leaning) => (
                    <SelectItem key={leaning} value={leaning}>
                      {t(politicalLeaningLabelKey[leaning])}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Address History Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-[#4CAF50]" />
              {t("address_history")}
            </h3>
            <Button
              type="button"
              onClick={addAddressHistory}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_previous_address")}
            </Button>
          </div>

          {formData.addressHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <MapPin className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_previous_addresses")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_previous_addresses_hint")}
              </p>
              <Button
                type="button"
                onClick={addAddressHistory}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_previous_address")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                {t("previous_addresses")}
              </p>
              {formData.addressHistory.map((address) => (
                <div
                  key={address.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {t("previous_address")}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAddressHistory(address.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2 space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("address")}
                      </Label>
                      <Input
                        type="text"
                        value={address.address}
                        onChange={(e) =>
                          updateAddressHistory(
                            address.id,
                            "address",
                            e.target.value
                          )
                        }
                        placeholder={t("address_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("ward")}
                      </Label>
                      <Input
                        type="text"
                        value={address.ward}
                        onChange={(e) =>
                          updateAddressHistory(
                            address.id,
                            "ward",
                            e.target.value
                          )
                        }
                        placeholder={t("ward_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("years")}
                      </Label>
                      <div className="flex gap-1 items-center">
                        <Input
                          type="number"
                          value={address.startYear}
                          onChange={(e) =>
                            updateAddressHistory(
                              address.id,
                              "startYear",
                              e.target.value
                            )
                          }
                          placeholder="2015"
                          min="1950"
                          max="2030"
                          className="focus:border-[#66BB6A] text-sm"
                        />
                        <span className="text-gray-400">-</span>
                        <Input
                          type="number"
                          value={address.endYear}
                          onChange={(e) =>
                            updateAddressHistory(
                              address.id,
                              "endYear",
                              e.target.value
                            )
                          }
                          placeholder="2018"
                          min="1950"
                          max="2030"
                          className="focus:border-[#66BB6A] text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Geographic Insights Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("geographic_insights")}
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
                  <Home className="w-4 h-4 mr-2 text-[#4CAF50]" />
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

export default GeographicInfo;
