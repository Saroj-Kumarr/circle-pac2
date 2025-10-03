// components/GeographicInfoEdit.tsx
import React, { useState, useEffect } from "react";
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

interface GeographicInfoEditProps {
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

const GeographicInfoEdit: React.FC<GeographicInfoEditProps> = ({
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
  const [isFormReady, setIsFormReady] = useState(false);

  // Pre-defined options
  const residenceTypes = [
    "Single-family home",
    "Apartment",
    "Condominium",
    "Townhouse",
    "Mobile home",
    "Other",
  ];

  const ownershipStatuses = [
    "Owner",
    "Renter",
    "Living with family/friends",
    "Other",
  ];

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

  // Pre-defined campaign implications
  const campaignImplications = [
    {
      id: "property-taxes",
      label:
        "Homeowner likely concerned with property taxes and local development",
    },
    {
      id: "community-ties",
      label: "Long-term resident suggests strong community ties",
    },
    {
      id: "moderate-views",
      label: "Neighborhood demographics indicate moderate political views",
    },
    {
      id: "local-issues",
      label: "May be interested in local infrastructure and services",
    },
    {
      id: "economic-concerns",
      label: "Income level suggests concern about economic policies",
    },
    {
      id: "urban-area",
      label: "Urban area",
    },
    {
      id: "close-main-road",
      label: "Close to main road",
    },
  ];

  // Helper function to reverse map campaign implications (labels → IDs)
  const reverseMapCampaignImplications = (labels: string[]): string[] => {
    return campaignImplications
      .filter(implication => labels.includes(implication.label))
      .map(implication => implication.id);
  };

  // Helper function to transform address history from API to UI format
  const transformAddressHistory = (apiHistory: any[]): AddressHistoryRecord[] => {
    if (!apiHistory || !Array.isArray(apiHistory)) return [];
    
    return apiHistory.map((history, index) => {
      // Parse years string like "2015-2018" or handle single year
      const yearsStr = history.years || "";
      const yearsParts = yearsStr.split("-");
      const startYear = yearsParts[0] || "";
      const endYear = yearsParts[1] || yearsParts[0] || "";

      return {
        id: `${Date.now()}-${index}`, // Generate unique ID for UI
        address: history.address || "",
        ward: history.ward || "",
        startYear: startYear,
        endYear: endYear,
      };
    });
  };

  // Helper function to format income with commas
  const formatIncome = (income: number): string => {
    if (!income) return "";
    return income.toLocaleString();
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling GeographicInfo with data:", existingData);
      
      try {
        const transformedData = {
          residenceType: existingData.residenceInfo?.residenceType || "",
          ownershipStatus: existingData.residenceInfo?.ownershipStatus || "",
          yearsAtCurrentAddress: existingData.residenceInfo?.yearsAtCurrentAddress?.toString() || "",
          medianIncome: formatIncome(existingData.neighborhoodDemographics?.medianIncome || 0),
          medianAge: existingData.neighborhoodDemographics?.medianAge?.toString() || "",
          politicalLeaning: existingData.neighborhoodDemographics?.politicalLeaning || "",
          addressHistory: transformAddressHistory(existingData.voter_address_history || []),
          campaignImplications: reverseMapCampaignImplications(existingData.geographicInsights || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ GeographicInfoEdit form prefilled successfully:", {
          residenceType: transformedData.residenceType,
          ownershipStatus: transformedData.ownershipStatus,
          yearsAtCurrentAddress: transformedData.yearsAtCurrentAddress,
          medianIncome: transformedData.medianIncome,
          medianAge: transformedData.medianAge,
          politicalLeaning: transformedData.politicalLeaning,
          addressHistoryCount: transformedData.addressHistory.length,
          campaignImplicationsCount: transformedData.campaignImplications.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling GeographicInfo:", error);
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
      alert("No voter ID found. Cannot update geographic information.");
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
      alert("Geographic information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating geographic info:", error);
      alert(`Failed to update geographic information: ${error.message}`);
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

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading geographic information...</span>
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
            <MapPin className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update geographic information.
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
            <MapPin className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Geographic Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Residence Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Home className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Residence Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Residence Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Residence Type <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.residenceType}
                onValueChange={(value) =>
                  handleInputChange("residenceType", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select residence type" />
                </SelectTrigger>
                <SelectContent>
                  {residenceTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Ownership Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Ownership Status <span className="text-[#66BB6A]">*</span>
              </Label>
              <Select
                value={formData.ownershipStatus}
                onValueChange={(value) =>
                  handleInputChange("ownershipStatus", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select ownership status" />
                </SelectTrigger>
                <SelectContent>
                  {ownershipStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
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
                Years at Current Address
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
                placeholder="5"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Neighborhood Demographics Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Neighborhood Demographics
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Median Income */}
            <div className="space-y-2">
              <Label
                htmlFor="medianIncome"
                className="text-sm font-medium text-gray-700"
              >
                Median Income
              </Label>
              <Input
                id="medianIncome"
                type="text"
                value={formData.medianIncome}
                onChange={(e) =>
                  handleInputChange("medianIncome", e.target.value)
                }
                placeholder="50,000"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Median Age */}
            <div className="space-y-2">
              <Label
                htmlFor="medianAge"
                className="text-sm font-medium text-gray-700"
              >
                Median Age
              </Label>
              <Input
                id="medianAge"
                type="number"
                min="0"
                max="120"
                value={formData.medianAge}
                onChange={(e) => handleInputChange("medianAge", e.target.value)}
                placeholder="35"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Political Leaning */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Political Leaning
              </Label>
              <Select
                value={formData.politicalLeaning}
                onValueChange={(value) =>
                  handleInputChange("politicalLeaning", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select political leaning" />
                </SelectTrigger>
                <SelectContent>
                  {politicalLeanings.map((leaning) => (
                    <SelectItem key={leaning} value={leaning}>
                      {leaning}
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
              Address History
            </h3>
            <Button
              type="button"
              onClick={addAddressHistory}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Previous Address
            </Button>
          </div>

          {formData.addressHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <MapPin className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No previous addresses added</p>
              <p className="text-sm text-gray-400 mb-4">
                Add previous addresses to track residential history
              </p>
              <Button
                type="button"
                onClick={addAddressHistory}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add Previous Address
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">Previous Addresses</p>
              {formData.addressHistory.map((address) => (
                <div
                  key={address.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        Previous Address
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
                        Address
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
                        placeholder="12, Gandhi Nagar"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Ward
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
                        placeholder="Ward-15"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Years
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
            Geographic Insights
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

export default GeographicInfoEdit;
