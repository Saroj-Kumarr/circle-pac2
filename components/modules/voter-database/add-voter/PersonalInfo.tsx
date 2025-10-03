// components/PersonalInfo.tsx
import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  User,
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
import { useTranslation } from "react-i18next";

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

interface PersonalInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  onVoterCreated: (voterId: string) => void;
}

const PersonalInfo: React.FC<PersonalInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  onVoterCreated,
}) => {
  const { t } = useTranslation("common");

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
    steps_completed: 1,
  });

  const [newTag, setNewTag] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const [selectedState, setSelectedState] = useState<IState | null>(null);
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load all countries on component mount
  useEffect(() => {
    try {
      const allCountries = Country.getAllCountries();
      setCountries(allCountries);
    } catch (error) {
      console.error("Error loading countries:", error);
    }
  }, []);

  // Load states when country changes
  useEffect(() => {
    if (selectedCountry) {
      try {
        const countryStates = State.getStatesOfCountry(selectedCountry.isoCode);
        setStates(countryStates);
        setCities([]);
        setSelectedState(null);

        setFormData((prev) => ({
          ...prev,
          voter_address: {
            ...prev.voter_address,
            state: "",
            city: "",
          },
        }));
      } catch (error) {
        console.error("Error loading states:", error);
        setStates([]);
      }
    } else {
      setStates([]);
      setCities([]);
    }
  }, [selectedCountry]);

  // Load cities when state changes
  useEffect(() => {
    if (selectedCountry && selectedState) {
      try {
        const stateCities = City.getCitiesOfState(
          selectedCountry.isoCode,
          selectedState.isoCode
        );
        setCities(stateCities);

        setFormData((prev) => ({
          ...prev,
          voter_address: {
            ...prev.voter_address,
            city: "",
          },
        }));
      } catch (error) {
        console.error("Error loading cities:", error);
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
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://cpac.marketsverse.com/admin/v1/create/voters",
        {
          method: "POST",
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

      const voterId =
        result.data?._id || result.data?.id || result._id || result.id;

      if (voterId) {
        onVoterCreated(voterId);
        alert(t("voter_created_success"));
        onNext();
      } else {
        throw new Error("No voter ID returned from API");
      }
    } catch (error: any) {
      console.error("❌ Error creating voter:", error);
      alert(`${t("failed_create_voter")}: ${error.message}`);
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

  return (
    <div className="p-8">
      <form onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 flex items-center">
            <User className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("personal_information")}
          </h2>
        </div>

        {/* Basic Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            {t("basic_information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Full Name */}
            <div className="md:col-span-2 space-y-2">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-gray-700"
              >
                {t("full_name")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="fullName"
                type="text"
                value={formData.voter_fullName}
                onChange={(e) =>
                  handleInputChange("voter_fullName", e.target.value)
                }
                placeholder={t("enter_full_name") as string}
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
                {t("voter_id")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="voterId"
                type="text"
                value={formData.voter_voterId}
                onChange={(e) =>
                  handleInputChange("voter_voterId", e.target.value)
                }
                placeholder={t("voter_id_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("status")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                required
                value={formData.voter_status}
                onValueChange={(value) =>
                  handleInputChange("voter_status", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_status")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">{t("active")}</SelectItem>
                  <SelectItem value="inactive">{t("inactive")}</SelectItem>
                  <SelectItem value="pending">{t("pending")}</SelectItem>
                  <SelectItem value="suspended">{t("suspended")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label
                htmlFor="age"
                className="text-sm font-medium text-gray-700"
              >
                {t("age")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="age"
                type="number"
                min="18"
                max="120"
                required
                value={formData.voter_age}
                onChange={(e) => handleInputChange("voter_age", e.target.value)}
                placeholder={t("enter_age") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("gender")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={formData.voter_gender}
                onValueChange={(value) =>
                  handleInputChange("voter_gender", value)
                }
                required
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_gender")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">{t("male")}</SelectItem>
                  <SelectItem value="female">{t("female")}</SelectItem>
                  <SelectItem value="other">{t("other")}</SelectItem>
                  <SelectItem value="prefer_not_to_say">
                    {t("prefer_not_to_say")}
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
                {t("ward")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="ward"
                type="text"
                value={formData.voter_address.ward}
                onChange={(e) => handleAddressChange("ward", e.target.value)}
                placeholder={t("ward_placeholder") as string}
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
                {t("booth")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="booth"
                type="text"
                value={formData.voter_address.booth}
                onChange={(e) => handleAddressChange("booth", e.target.value)}
                placeholder={t("booth_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            {t("contact_information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone Number */}
            <div className="space-y-2">
              <Label
                htmlFor="phone"
                className="flex items-center text-sm font-medium text-gray-700"
              >
                <Phone className="w-4 h-4 mr-2 text-[#4CAF50]" />
                {t("phone_number")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.voter_phone}
                onChange={(e) =>
                  handleInputChange("voter_phone", e.target.value)
                }
                placeholder={t("phone_placeholder") as string}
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
                {t("email_address")}{" "}
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.voter_email}
                onChange={(e) =>
                  handleInputChange("voter_email", e.target.value)
                }
                placeholder={t("email_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Address Information Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("address_information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Country */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("country")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={selectedCountry?.isoCode || ""}
                onValueChange={handleCountryChange}
                required
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_country")} />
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
                {t("state")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Select
                value={selectedState?.isoCode || ""}
                onValueChange={handleStateChange}
                disabled={!selectedCountry}
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue
                    placeholder={
                      selectedCountry
                        ? t("select_state")
                        : t("select_country_first")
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
                {t("city")} <span className="text-red-500 ml-1">*</span>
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
                      selectedState ? t("select_city") : t("select_state_first")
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
                {t("postal_code")} <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="postalCode"
                type="text"
                value={formData.voter_address.postalCode}
                onChange={(e) =>
                  handleAddressChange("postalCode", e.target.value)
                }
                placeholder={t("postal_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Address Line 1 */}
            <div className="space-y-2">
              <Label
                htmlFor="addressLine1"
                className="text-sm font-medium text-gray-700"
              >
                {t("address_line1")}{" "}
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="addressLine1"
                type="text"
                value={formData.voter_address.address_line1}
                onChange={(e) =>
                  handleAddressChange("address_line1", e.target.value)
                }
                placeholder={t("address1_placeholder") as string}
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
                {t("address_line2")}{" "}
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                id="addressLine2"
                type="text"
                value={formData.voter_address.address_line2}
                onChange={(e) =>
                  handleAddressChange("address_line2", e.target.value)
                }
                placeholder={t("address2_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
                required
              />
            </div>
          </div>
        </div>

        {/* Tags Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t("tags")}
          </h3>

          {/* Add Tag Input */}
          <div className="flex gap-2 mb-4">
            <Input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t("add_tag_placeholder") as string}
              className="flex-1 focus:border-[#66BB6A] hover:border-gray-400"
            />
            <Button
              type="button"
              onClick={handleAddTag}
              disabled={!newTag.trim()}
              className="bg-[#4CAF50] hover:bg-[#388E3C] disabled:bg-gray-300"
            >
              {t("add_tag")}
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
            {t("previous")}
          </Button>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="hover:bg-gray-50"
            >
              {t("save_draft")}
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#4CAF50] hover:bg-[#388E3C] disabled:bg-gray-400"
            >
              {isLoading
                ? t("creating")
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

export default PersonalInfo;
