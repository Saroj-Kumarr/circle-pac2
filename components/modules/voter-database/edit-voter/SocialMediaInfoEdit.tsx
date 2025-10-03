// components/SocialMediaInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Share2,
  BarChart3,
  Target,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  MessageSquare,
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
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface SocialMediaAccountRecord {
  id: string;
  platform: string;
  username: string;
  engagement: string;
  lastChecked: string;
}

// API structure mapping
interface SocialMediaInfoData {
  socialMediaPresence: {
    platform: string;
    account: string;
    engagement: string;
    lastChecked: string;
  }[];
  socialMediaAnalysis: {
    politicalPosts: number;
    contentAnalysis: string;
    sentimentAnalysis: string;
  };
  socialMediaInsights: string[];
  steps_completed: number;
}

interface SocialMediaInfoEditProps {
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

const SocialMediaInfoEdit: React.FC<SocialMediaInfoEditProps> = ({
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
    socialMediaAccounts: [] as SocialMediaAccountRecord[],
    politicalPosts: "",
    sentimentAnalysis: "",
    contentAnalysis: "",
    campaignImplications: [] as string[],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Platform options with icons
  const platformOptions = [
    { value: "Facebook", label: "Facebook", icon: Facebook },
    { value: "Twitter", label: "Twitter", icon: Twitter },
    { value: "LinkedIn", label: "LinkedIn", icon: Linkedin },
    { value: "Instagram", label: "Instagram", icon: Instagram },
    { value: "YouTube", label: "YouTube", icon: Youtube },
    { value: "TikTok", label: "TikTok", icon: MessageSquare },
    { value: "Other", label: "Other", icon: Share2 },
  ];

  // Engagement levels
  const engagementLevels = ["Low", "Medium", "High", "Very High"];

  // Sentiment options
  const sentimentOptions = [
    "Very Positive",
    "Positive",
    "Neutral",
    "Negative",
    "Very Negative",
    "Mixed",
  ];

  // Pre-defined campaign implications
  const campaignImplications = [
    {
      id: "twitter-targeting",
      label: "Active on Twitter - consider targeted messaging",
    },
    {
      id: "environmental-content",
      label: "Responds positively to environmental content",
    },
    {
      id: "social-amplifier",
      label: "Potential social media amplifier for campaign messages",
    },
    {
      id: "policy-discussions",
      label: "Engages in policy discussions online",
    },
    {
      id: "community-influencer",
      label: "May have influence in online community discussions",
    },
    {
      id: "influential-youth",
      label: "Influential in youth community",
    },
  ];

  // Helper function to reverse map campaign implications (labels → IDs)
  const reverseMapCampaignImplications = (labels: string[]): string[] => {
    return campaignImplications
      .filter(implication => labels.includes(implication.label))
      .map(implication => implication.id);
  };

  // Helper function to transform social media presence from API to UI format
  const transformSocialMediaPresence = (apiPresence: any[]): SocialMediaAccountRecord[] => {
    if (!apiPresence || !Array.isArray(apiPresence)) return [];
    
    return apiPresence.map((presence, index) => ({
      id: `${Date.now()}-${index}`, // Generate unique ID for UI
      platform: presence.platform || "",
      username: presence.account || "",
      engagement: presence.engagement || "",
      lastChecked: presence.lastChecked || new Date().toISOString().split("T")[0],
    }));
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling SocialMediaInfo with data:", existingData);
      
      try {
        const transformedData = {
          socialMediaAccounts: transformSocialMediaPresence(existingData.socialMediaPresence || []),
          politicalPosts: existingData.socialMediaAnalysis?.politicalPosts?.toString() || "",
          sentimentAnalysis: existingData.socialMediaAnalysis?.sentimentAnalysis || "",
          contentAnalysis: existingData.socialMediaAnalysis?.contentAnalysis || "",
          campaignImplications: reverseMapCampaignImplications(existingData.socialMediaInsights || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ SocialMediaInfoEdit form prefilled successfully:", {
          socialMediaAccountsCount: transformedData.socialMediaAccounts.length,
          politicalPosts: transformedData.politicalPosts,
          sentimentAnalysis: transformedData.sentimentAnalysis,
          contentAnalysis: transformedData.contentAnalysis ? "Present" : "Empty",
          campaignImplicationsCount: transformedData.campaignImplications.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling SocialMediaInfo:", error);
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
      alert("No voter ID found. Cannot update social media information.");
      return;
    }

    setIsLoading(true);

    // Transform data to match API structure
    const payload: SocialMediaInfoData = {
      socialMediaPresence: formData.socialMediaAccounts.map((account) => ({
        platform: account.platform,
        account: account.username,
        engagement: account.engagement,
        lastChecked: account.lastChecked,
      })),
      socialMediaAnalysis: {
        politicalPosts: parseInt(formData.politicalPosts) || 0,
        contentAnalysis: formData.contentAnalysis,
        sentimentAnalysis: formData.sentimentAnalysis,
      },
      socialMediaInsights: formData.campaignImplications.map(
        (implicationId) => {
          const implication = campaignImplications.find(
            (i) => i.id === implicationId
          );
          return implication?.label || implicationId;
        }
      ),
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
      console.log("✅ Social media info updated:", result);
      alert("Social media information updated successfully!");
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating social media info:", error);
      alert(`Failed to update social media information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addSocialMediaAccount = () => {
    const newAccount: SocialMediaAccountRecord = {
      id: Date.now().toString(),
      platform: "",
      username: "",
      engagement: "",
      lastChecked: new Date().toISOString().split("T")[0],
    };
    setFormData((prev) => ({
      ...prev,
      socialMediaAccounts: [...prev.socialMediaAccounts, newAccount],
    }));
  };

  const updateSocialMediaAccount = (
    id: string,
    field: keyof SocialMediaAccountRecord,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      socialMediaAccounts: prev.socialMediaAccounts.map((account) =>
        account.id === id ? { ...account, [field]: value } : account
      ),
    }));
  };

  const removeSocialMediaAccount = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      socialMediaAccounts: prev.socialMediaAccounts.filter(
        (account) => account.id !== id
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

  const getPlatformIcon = (platform: string) => {
    const platformData = platformOptions.find((p) => p.value === platform);
    if (platformData) {
      const IconComponent = platformData.icon;
      return <IconComponent className="w-4 h-4 text-[#4CAF50]" />;
    }
    return <Share2 className="w-4 h-4 text-[#4CAF50]" />;
  };

  const getEngagementBadgeColor = (engagement: string) => {
    switch (engagement) {
      case "High":
      case "Very High":
        return "bg-green-100 text-green-800 border-green-200";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading social media information...</span>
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
            <Share2 className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update social media information.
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
            <Share2 className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Social Media Information
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Social Media Presence Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Share2 className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Social Media Presence
            </h3>
            <Button
              type="button"
              onClick={addSocialMediaAccount}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Account
            </Button>
          </div>

          {formData.socialMediaAccounts.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Share2 className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No social media accounts added</p>
              <p className="text-sm text-gray-400 mb-4">
                Add social media accounts to track engagement
              </p>
              <Button
                type="button"
                onClick={addSocialMediaAccount}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add First Account
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.socialMediaAccounts.map((account) => (
                <div
                  key={account.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      {getPlatformIcon(account.platform)}
                      <span className="ml-2 font-medium text-gray-900">
                        {account.platform || "Social Media Account"}
                      </span>
                      {account.username && (
                        <span className="ml-2 text-gray-500">
                          @{account.username}
                        </span>
                      )}
                      {account.engagement && (
                        <Badge
                          variant="secondary"
                          className={`ml-3 ${getEngagementBadgeColor(
                            account.engagement
                          )}`}
                        >
                          {account.engagement}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSocialMediaAccount(account.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Platform
                      </Label>
                      <Select
                        value={account.platform}
                        onValueChange={(value) =>
                          updateSocialMediaAccount(
                            account.id,
                            "platform",
                            value
                          )
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select platform" />
                        </SelectTrigger>
                        <SelectContent>
                          {platformOptions.map((platform) => (
                            <SelectItem
                              key={platform.value}
                              value={platform.value}
                            >
                              <div className="flex items-center">
                                <platform.icon className="w-4 h-4 mr-2" />
                                {platform.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Username
                      </Label>
                      <Input
                        type="text"
                        value={account.username}
                        onChange={(e) =>
                          updateSocialMediaAccount(
                            account.id,
                            "username",
                            e.target.value
                          )
                        }
                        placeholder="@suresh_yadav"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Engagement
                      </Label>
                      <Select
                        value={account.engagement}
                        onValueChange={(value) =>
                          updateSocialMediaAccount(
                            account.id,
                            "engagement",
                            value
                          )
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder="Select engagement" />
                        </SelectTrigger>
                        <SelectContent>
                          {engagementLevels.map((level) => (
                            <SelectItem key={level} value={level}>
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Last Checked
                      </Label>
                      <Input
                        type="date"
                        value={account.lastChecked}
                        onChange={(e) =>
                          updateSocialMediaAccount(
                            account.id,
                            "lastChecked",
                            e.target.value
                          )
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Social Media Analysis Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Social Media Analysis
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Political Posts */}
            <div className="space-y-2">
              <Label
                htmlFor="politicalPosts"
                className="text-sm font-medium text-gray-700"
              >
                Political Posts (Number)
              </Label>
              <Input
                id="politicalPosts"
                type="number"
                min="0"
                value={formData.politicalPosts}
                onChange={(e) =>
                  handleInputChange("politicalPosts", e.target.value)
                }
                placeholder="10"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Sentiment Analysis */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Sentiment Analysis
              </Label>
              <Select
                value={formData.sentimentAnalysis}
                onValueChange={(value) =>
                  handleInputChange("sentimentAnalysis", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder="Select sentiment" />
                </SelectTrigger>
                <SelectContent>
                  {sentimentOptions.map((sentiment) => (
                    <SelectItem key={sentiment} value={sentiment}>
                      {sentiment}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Content Analysis */}
          <div className="space-y-2">
            <Label
              htmlFor="contentAnalysis"
              className="text-sm font-medium text-gray-700"
            >
              Content Analysis
            </Label>
            <Textarea
              id="contentAnalysis"
              value={formData.contentAnalysis}
              onChange={(e) =>
                handleInputChange("contentAnalysis", e.target.value)
              }
              placeholder="Pro-community"
              rows={3}
              className="focus:border-[#66BB6A] hover:border-gray-400 resize-none"
            />
          </div>
        </div>

        {/* Social Media Insights Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Social Media Insights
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
                  <Share2 className="w-4 h-4 mr-2 text-[#4CAF50]" />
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

export default SocialMediaInfoEdit;
