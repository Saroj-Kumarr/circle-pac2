// components/PersonalInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  User,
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
import { Country, State, City } from "country-state-city";
import type { ICountry, IState, ICity } from "country-state-city";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface Address {
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  ward: string;
  booth: string;
}

interface PersonalInfoData {
  voter_fullName: string;
  voter_voterId: string;
  voter_status: string;
  voter_age: string;
  voter_gender: string;
  voter_phone: string;
  voter_email: string;
  voter_address: Address;
  voter_tags: string[];
  steps_completed: number;
}

interface PersonalInfoEditProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  onVoterCreated: (voterId: string) => void;
  stepNumber: number;
  // Edit mode props (always true for edit components)
  editMode: boolean;
  existingData?: any;
  isDataLoaded: boolean;
}

const PersonalInfoEdit: React.FC<PersonalInfoEditProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  onVoterCreated,
  stepNumber,
  editMode,
  existingData,
  isDataLoaded,
}) => {
  const { voterId } = useVoterContext();

  const [formData, setFormData] = useState<PersonalInfoData>({
    voter_fullName: "",
    voter_voterId: "",
    voter_status: "active",
    voter_age: "",
    voter_gender: "",
    voter_phone: "",
    voter_email: "",
    voter_address: {
      address_line1: "",
      address_line2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      ward: "",
      booth: "",
    },
    voter_tags: [],
    steps_completed: stepNumber,
  });

  const [newTag, setNewTag] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const [selectedState, setSelectedState] = useState<IState | null>(null);
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Load all countries on component mount
  useEffect(() => {
    try {
      const allCountries = Country.getAllCountries();
      setCountries(allCountries);
      console.log("📍 Countries loaded:", allCountries.length);
    } catch (error) {
      console.error("❌ Error loading countries:", error);
    }
  }, []);

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData && countries.length > 0) {
      console.log("✏️ Edit Mode: Prefilling PersonalInfo with data:", existingData);
      
      try {
        // Transform API data to form format
        const transformedData: PersonalInfoData = {
          voter_fullName: existingData.voter_fullName || "",
          voter_voterId: existingData.voter_voterId || "",
          voter_status: existingData.voter_status || "active",
          voter_age: existingData.voter_age?.toString() || "",
          voter_gender: existingData.voter_gender || "",
          voter_phone: existingData.voter_phone || "",
          voter_email: existingData.voter_email || "",
          voter_address: {
            address_line1: existingData.voter_address?.address_line1 || existingData.houseNo || "",
            address_line2: existingData.voter_address?.address_line2 || existingData.street || "",
            city: existingData.voter_address?.city || existingData.hcName || "",
            state: existingData.voter_address?.state || "",
            postalCode: existingData.voter_address?.postalCode || existingData.postalCode || "",
            country: existingData.voter_address?.country || "India", // Default to India if not set
            ward: existingData.voter_address?.ward || existingData.vwName || "",
            booth: existingData.voter_address?.booth || existingData.voter_wardBooth || "",
          },
          voter_tags: existingData.voter_tags || [],
          steps_completed: stepNumber,
        };

        setFormData(transformedData);

        // Find and set country (default to India if not found)
        let foundCountry = null;
        if (transformedData.voter_address.country) {
          foundCountry = countries.find(
            (country) => 
              country.name.toLowerCase() === transformedData.voter_address.country.toLowerCase() ||
              country.name.toLowerCase().includes(transformedData.voter_address.country.toLowerCase())
          );
        }
        
        // Default to India if no country found
        if (!foundCountry) {
          foundCountry = countries.find(country => country.name === "India");
        }
        
        if (foundCountry) {
          setSelectedCountry(foundCountry);
          console.log("🌍 Found/Set country:", foundCountry.name);
        }

        setIsFormReady(true);
        console.log("✅ PersonalInfoEdit form prefilled successfully");
      } catch (error) {
        console.error("❌ Error prefilling PersonalInfo:", error);
        setIsFormReady(true); // Allow form to work even if prefill fails
      }
    }
  }, [isDataLoaded, existingData, countries, stepNumber]);

  // Load states when country changes
  useEffect(() => {
    if (selectedCountry) {
      try {
        const countryStates = State.getStatesOfCountry(selectedCountry.isoCode);
        setStates(countryStates);
        setCities([]);

        // Try to find and set the existing state
        if (formData.voter_address.state) {
          const foundState = countryStates.find(
            (state) => 
              state.name.toLowerCase() === formData.voter_address.state.toLowerCase() ||
              state.name.toLowerCase().includes(formData.voter_address.state.toLowerCase())
          );
          if (foundState) {
            setSelectedState(foundState);
            console.log("🏛️ Found state:", foundState.name);
          }
        }
      } catch (error) {
        console.error("❌ Error loading states:", error);
        setStates([]);
      }
    } else {
      setStates([]);
      setCities([]);
    }
  }, [selectedCountry, formData.voter_address.state]);

  // Load cities when state changes
  useEffect(() => {
    if (selectedCountry && selectedState) {
      try {
        const stateCities = City.getCitiesOfState(
          selectedCountry.isoCode,
          selectedState.isoCode
        );
        setCities(stateCities);
      } catch (error) {
        console.error("❌ Error loading cities:", error);
        setCities([]);
      }
    } else {
      setCities([]);
    }
  }, [selectedCountry, selectedState]);

  const handleInputChange = (field: keyof PersonalInfoData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddressChange = (field: keyof Address, value: string) => {
    setFormData((prev) => ({
      ...prev,
      voter_address: {
        ...prev.voter_address,
        [field]: value,
      },
    }));
  };

  const handleCountryChange = (countryIsoCode: string) => {
    const country = countries.find((c) => c.isoCode === countryIsoCode);
    setSelectedCountry(country || null);
    handleAddressChange("country", country?.name || "");
  };

  const handleStateChange = (stateIsoCode: string) => {
    const state = states.find((s) => s.isoCode === stateIsoCode);
    setSelectedState(state || null);
    handleAddressChange("state", state?.name || "");
  };

  const handleCityChange = (cityName: string) => {
    handleAddressChange("city", cityName);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!voterId) {
      alert("No voter ID found. Cannot update voter information.");
      return;
    }

    setIsLoading(true);

    try {
      // Always use UPDATE API in edit mode
      const response = await fetch(
        `https://cpac.marketsverse.com/admin/v1/update/steps/${voterId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ Voter updated:", result);

      alert("Personal information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating voter:", error);
      alert(`Failed to update voter: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.voter_tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        voter_tags: [...prev.voter_tags, newTag.trim()],
      }));
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      voter_tags: prev.voter_tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading personal information...</span>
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
            <User className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Personal Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Basic Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Full Name */}
            <div className="md:col-span-2 space-y-2">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-gray-700"
              >
                Full Name <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="fullName"
                type="text"
                value={formData.voter_fullName}
                onChange={(e) =>
                  handleInputChange("voter_fullName", e.target.value)
                }
                placeholder="Enter full name"
                required
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Voter ID */}
            <div className="space-y-2">
              <Label
                htmlFor="voterId"
                className="text-sm font-medium text-gray-700"
              >
                Voter ID <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="voterId"
                type="text"
                value={formData.voter_voterId}
                onChange={(e) =>
                  handleInputChange("voter_voterId", e.target.value)
                }
                placeholder="e.g., VOT-1013"
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Status <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                required
                value={formData.voter_status}
                onValueChange={(value) =>
                  handleInputChange("voter_status", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label
                htmlFor="age"
                className="text-sm font-medium text-gray-700"
              >
                Age <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="age"
                type="number"
                min="18"
                max="120"
                required
                value={formData.voter_age}
                onChange={(e) => handleInputChange("voter_age", e.target.value)}
                placeholder="Enter age"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Gender <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={formData.voter_gender}
                onValueChange={(value) =>
                  handleInputChange("voter_gender", value)
                }
                required
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer_not_to_say">
                    Prefer not to say
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Ward */}
            <div className="space-y-2">
              <Label
                htmlFor="ward"
                className="text-sm font-medium text-gray-700"
              >
                Ward <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="ward"
                type="text"
                value={formData.voter_address.ward}
                onChange={(e) => handleAddressChange("ward", e.target.value)}
                placeholder="Ward 1"
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>

            {/* Booth */}
            <div className="space-y-2">
              <Label
                htmlFor="booth"
                className="text-sm font-medium text-gray-700"
              >
                Booth <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="booth"
                type="text"
                value={formData.voter_address.booth}
                onChange={(e) => handleAddressChange("booth", e.target.value)}
                placeholder="Booth 1"
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone Number */}
            <div className="space-y-2">
              <Label
                htmlFor="phone"
                className="flex items-center text-sm font-medium text-gray-700"
              >
                <Phone className="w-4 h-4 mr-2 text-[#4CAF50]" />
                Phone Number <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.voter_phone}
                onChange={(e) =>
                  handleInputChange("voter_phone", e.target.value)
                }
                placeholder="9876543210"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="flex items-center text-sm font-medium text-gray-700"
              >
                <Mail className="w-4 h-4 mr-2 text-[#4CAF50]" />
                Email Address <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.voter_email}
                onChange={(e) =>
                  handleInputChange("voter_email", e.target.value)
                }
                placeholder="ramesh.kumar@example.com"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Address Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Address Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Country */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Country <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={selectedCountry?.isoCode || ""}
                onValueChange={handleCountryChange}
                required
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.isoCode} value={country.isoCode}>
                      <div className="flex items-center">
                        <span className="mr-2">{country.flag}</span>
                        <span>{country.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* State */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                State <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={selectedState?.isoCode || ""}
                onValueChange={handleStateChange}
                disabled={!selectedCountry}
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue
                    placeholder={
                      selectedCountry ? "Select state" : "Select country first"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state.isoCode} value={state.isoCode}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                City <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={formData.voter_address.city}
                onValueChange={handleCityChange}
                disabled={!selectedState}
                required
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue
                    placeholder={
                      selectedState ? "Select city" : "Select state first"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city.name} value={city.name}>
                      {city.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Postal Code */}
            <div className="space-y-2">
              <Label
                htmlFor="postalCode"
                className="text-sm font-medium text-gray-700"
              >
                Postal Code <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="postalCode"
                type="text"
                value={formData.voter_address.postalCode}
                onChange={(e) =>
                  handleAddressChange("postalCode", e.target.value)
                }
                placeholder="600001"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Address Line 1 */}
            <div className="space-y-2">
              <Label
                htmlFor="addressLine1"
                className="text-sm font-medium text-gray-700"
              >
                Address Line 1 <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="addressLine1"
                type="text"
                value={formData.voter_address.address_line1}
                onChange={(e) =>
                  handleAddressChange("address_line1", e.target.value)
                }
                placeholder="12, Gandhi Nagar"
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>

            {/* Address Line 2 */}
            <div className="space-y-2">
              <Label
                htmlFor="addressLine2"
                className="text-sm font-medium text-gray-700"
              >
                Address Line 2 <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="addressLine2"
                type="text"
                value={formData.voter_address.address_line2}
                onChange={(e) =>
                  handleAddressChange("address_line2", e.target.value)
                }
                placeholder="Near City Park"
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>
          </div>
        </div>

        {/* Tags Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Tags</h3>

          {/* Add Tag Input */}
          <div className="flex gap-2 mb-4">
            <Input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a tag (e.g., Undecided, Supporter)"
              className="flex-1 focus:border-[#66BB6A] hover:border-gray-400"
            />
            <Button
              type="button"
              onClick={handleAddTag}
              disabled={!newTag.trim()}
              className="bg-[#4CAF50] hover:bg-[#388E3C] disabled:bg-gray-300"
            >
              Add Tag
            </Button>
          </div>

          {/* Display Tags */}
          {formData.voter_tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.voter_tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200"
                >
                  {tag}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTag(tag)}
                    className="ml-1 h-auto p-0 text-[#4CAF50] hover:text-orange-800 hover:bg-transparent"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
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
            disabled={isFirstStep}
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

export default PersonalInfoEdit;
