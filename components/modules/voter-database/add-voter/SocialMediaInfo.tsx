// components/SocialMediaInfo.tsx
import React, { useState } from "react";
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
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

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

interface SocialMediaInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const SocialMediaInfo: React.FC<SocialMediaInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { t } = useTranslation("common");
  const { voterId } = useVoterContext();

  const [formData, setFormData] = useState({
    socialMediaAccounts: [] as SocialMediaAccountRecord[],
    politicalPosts: "",
    sentimentAnalysis: "",
    contentAnalysis: "",
    campaignImplications: [] as string[],
  });

  const [isLoading, setIsLoading] = useState(false);

  // Platform options with icons (values kept in English for backend)
  const platformOptions = [
    { value: "Facebook", label: "platform_facebook", icon: Facebook },
    { value: "Twitter", label: "platform_twitter", icon: Twitter },
    { value: "LinkedIn", label: "platform_linkedin", icon: Linkedin },
    { value: "Instagram", label: "platform_instagram", icon: Instagram },
    { value: "YouTube", label: "platform_youtube", icon: Youtube },
    { value: "TikTok", label: "platform_tiktok", icon: MessageSquare },
    { value: "Other", label: "other", icon: Share2 },
  ];

  // Engagement levels (values kept in English; labels translated)
  const engagementLevels = ["Low", "Medium", "High", "Very High"];
  const engagementLabelKey: Record<string, string> = {
    Low: "eng_low",
    Medium: "eng_medium",
    High: "eng_high",
    "Very High": "eng_very_high",
  };

  // Sentiment options (values kept in English; labels translated)
  const sentimentOptions = [
    "Very Positive",
    "Positive",
    "Neutral",
    "Negative",
    "Very Negative",
    "Mixed",
  ];
  const sentimentLabelKey: Record<string, string> = {
    "Very Positive": "sent_very_positive",
    Positive: "sent_positive",
    Neutral: "sent_neutral",
    Negative: "sent_negative",
    "Very Negative": "sent_very_negative",
    Mixed: "sent_mixed",
  };

  // Pre-defined campaign implications (UI labels translated)
  const campaignImplications = [
    { id: "twitter-targeting", label: t("smi_twitter_targeting") },
    { id: "environmental-content", label: t("smi_environmental_content") },
    { id: "social-amplifier", label: t("smi_social_amplifier") },
    { id: "policy-discussions", label: t("smi_policy_discussions") },
    { id: "community-influencer", label: t("smi_community_influencer") },
    { id: "influential-youth", label: t("smi_influential_youth") },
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
      alert(t("social_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating social media info:", error);
      alert(`${t("social_save_failed")}: ${error.message}`);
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

  // Show error if no voter ID
  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <Share2 className="w-16 h-16 mx-auto mb-4" />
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
            <Share2 className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("social_media_information")}
          </h2>
        </div>

        {/* Social Media Presence Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Share2 className="w-5 h-5 mr-2 text-[#4CAF50]" />
              {t("social_media_presence")}
            </h3>
            <Button
              type="button"
              onClick={addSocialMediaAccount}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_account")}
            </Button>
          </div>

          {formData.socialMediaAccounts.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Share2 className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_social_accounts")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_accounts_hint")}
              </p>
              <Button
                type="button"
                onClick={addSocialMediaAccount}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_first_account")}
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
                        {account.platform || t("social_media_account")}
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
                          {t(
                            engagementLabelKey[account.engagement] ||
                              account.engagement
                          )}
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
                        {t("platform")}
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
                          <SelectValue placeholder={t("select_platform")} />
                        </SelectTrigger>
                        <SelectContent>
                          {platformOptions.map((platform) => (
                            <SelectItem
                              key={platform.value}
                              value={platform.value}
                            >
                              <div className="flex items-center">
                                <platform.icon className="w-4 h-4 mr-2" />
                                {t(platform.label)}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("username")}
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
                        placeholder={t("username_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("engagement")}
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
                          <SelectValue placeholder={t("select_engagement")} />
                        </SelectTrigger>
                        <SelectContent>
                          {engagementLevels.map((level) => (
                            <SelectItem key={level} value={level}>
                              {t(engagementLabelKey[level])}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("last_checked")}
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
            {t("social_media_analysis")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Political Posts */}
            <div className="space-y-2">
              <Label
                htmlFor="politicalPosts"
                className="text-sm font-medium text-gray-700"
              >
                {t("political_posts_number")}
              </Label>
              <Input
                id="politicalPosts"
                type="number"
                min="0"
                value={formData.politicalPosts}
                onChange={(e) =>
                  handleInputChange("politicalPosts", e.target.value)
                }
                placeholder={t("political_posts_placeholder") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            {/* Sentiment Analysis */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("sentiment_analysis")}
              </Label>
              <Select
                value={formData.sentimentAnalysis}
                onValueChange={(value) =>
                  handleInputChange("sentimentAnalysis", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_sentiment")} />
                </SelectTrigger>
                <SelectContent>
                  {sentimentOptions.map((sentiment) => (
                    <SelectItem key={sentiment} value={sentiment}>
                      {t(sentimentLabelKey[sentiment])}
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
              {t("content_analysis")}
            </Label>
            <Textarea
              id="contentAnalysis"
              value={formData.contentAnalysis}
              onChange={(e) =>
                handleInputChange("contentAnalysis", e.target.value)
              }
              placeholder={t("content_analysis_placeholder") as string}
              rows={3}
              className="focus:border-[#66BB6A] hover:border-gray-400 resize-none"
            />
          </div>
        </div>

        {/* Social Media Insights Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("social_media_insights")}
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

export default SocialMediaInfo;
