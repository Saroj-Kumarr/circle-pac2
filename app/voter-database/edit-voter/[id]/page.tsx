"use client";

import React, { useState, createContext, useContext, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

import { DashboardLayout } from "@/components/dashboard-layout";
import PersonalInfoEdit from "@/components/modules/voter-database/edit-voter/ProfileInfoEdit";
import EducationInfoEdit from "@/components/modules/voter-database/edit-voter/EducationInfoEdit";
import { AlertCircle, RefreshCw } from "lucide-react";
import FamilyInfoEdit from "@/components/modules/voter-database/edit-voter/FamilyInfoEdit";
import GeographicInfoEdit from "@/components/modules/voter-database/edit-voter/GeographicInfoEdit";
import SocialMediaInfoEdit from "@/components/modules/voter-database/edit-voter/SocialMediaInfoEdit";
import ProfessionalInfoEdit from "@/components/modules/voter-database/edit-voter/ProfessionalInfoEdit";
import PoliticalInfoEdit from "@/components/modules/voter-database/edit-voter/PoliticalInfoEdit";
import ContactInfoEdit from "@/components/modules/voter-database/edit-voter/ContactInfoEdit";
import DonationInfoEdit from "@/components/modules/voter-database/edit-voter/DonationInfoEdit";
import VolunteerInfoEdit from "@/components/modules/voter-database/edit-voter/VolunteerInfoEdit";
import NotesInfoEdit from "@/components/modules/voter-database/edit-voter/NotesInfoEdit";
import { t } from "i18next";

// Updated Context for edit mode
interface VoterContextType {
  voterId: string | null;
  setVoterId: (id: string) => void;
  stepsCompleted: number;
  setStepsCompleted: (step: number) => void;
  completedSteps: Set<number>;
  markStepCompleted: (step: number) => void;
  // Edit mode properties
  editMode: boolean;
  existingData: any;
  isDataLoaded: boolean;
  setExistingData: (data: any) => void;
}

const VoterContext = createContext<VoterContextType | undefined>(undefined);

export const useVoterContext = () => {
  const context = useContext(VoterContext);
  if (!context) {
    throw new Error("useVoterContext must be used within VoterProvider");
  }
  return context;
};

// API Response interface
interface VotersResponse {
  status: boolean;
  total: number;
  page: number;
  limit: number;
  data: any[];
  message: string;
}

const VoterInfoApp = () => {
  const [activeTab, setActiveTab] = useState("personal");
  const [voterId, setVoterId] = useState<string | null>(null);
  const [stepsCompleted, setStepsCompleted] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  // Edit mode state (always true in edit flow)
  const [editMode] = useState(true);
  const [existingData, setExistingData] = useState<any>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const params = useParams();

  // Get voter ID from params
  const editVoterId = params.id as string;

  const tabs = [
    { id: "personal", label: t("voter_edit_tab_personal"), step: 1 },
    { id: "education", label: t("voter_edit_tab_education"), step: 2 },
    { id: "family", label: t("voter_edit_tab_family"), step: 3 },
    { id: "geographic", label: t("voter_edit_tab_geographic"), step: 4 },
    { id: "social-media", label: t("voter_edit_tab_social_media"), step: 5 },
    { id: "professional", label: t("voter_edit_tab_professional"), step: 6 },
    { id: "political", label: t("voter_edit_tab_political"), step: 7 },
    {
      id: "contact-history",
      label: t("voter_edit_tab_contact_history"),
      step: 8,
    },
    { id: "donations", label: t("voter_edit_tab_donations"), step: 9 },
    { id: "volunteer", label: t("voter_edit_tab_volunteer"), step: 10 },
    { id: "notes", label: t("voter_edit_tab_notes"), step: 11 },
  ];

  const currentStepIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const currentStep = tabs[currentStepIndex]?.step || 1;

  // Fetch existing voter data
  const fetchVoterData = async (voterIdToFetch: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://cpac.marketsverse.com/admin/v1/get/all/voters",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: VotersResponse = await response.json();

      if (result.status && result.data) {
        const foundVoter = result.data.find((v) => v._id === voterIdToFetch);
        if (foundVoter) {
          setExistingData(foundVoter);
          setVoterId(foundVoter._id);

          const completedStepNumber = foundVoter.steps_completed || 0;
          setStepsCompleted(completedStepNumber);

          const completedStepsSet = new Set<number>();
          for (let i = 1; i <= completedStepNumber; i++) {
            completedStepsSet.add(i);
          }
          setCompletedSteps(completedStepsSet);

          setIsDataLoaded(true);
        } else {
          throw new Error("Voter not found");
        }
      } else {
        throw new Error(result.message || "Failed to fetch voter data");
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    if (editVoterId) {
      fetchVoterData(editVoterId);
    } else {
      setError("No voter ID provided");
      setIsLoading(false);
    }
  }, [editVoterId]);

  const markStepCompleted = (stepNumber: number) => {
    setCompletedSteps((prev) => {
      const newCompleted = new Set(prev);
      newCompleted.add(stepNumber);
      return newCompleted;
    });
    setStepsCompleted(Math.max(stepsCompleted, stepNumber));
  };

  const goToNext = () => {
    markStepCompleted(currentStep);

    if (currentStepIndex < tabs.length - 1) {
      setActiveTab(tabs[currentStepIndex + 1].id);
    } else {
      markStepCompleted(currentStep);
      router.push("/voter-database");
    }
  };

  const goToPrevious = () => {
    if (currentStepIndex > 0) {
      setActiveTab(tabs[currentStepIndex - 1].id);
    }
  };

  const handleVoterUpdated = (_id: string) => {
    markStepCompleted(currentStep);
  };

  const renderTabContent = () => {
    const commonProps = {
      onNext: goToNext,
      onPrevious: goToPrevious,
      isFirstStep: currentStepIndex === 0,
      isLastStep: currentStepIndex === tabs.length - 1,
      editMode,
      existingData,
      isDataLoaded,
    };

    switch (activeTab) {
      case "personal":
        return (
          <PersonalInfoEdit
            {...commonProps}
            onVoterCreated={handleVoterUpdated}
            stepNumber={1}
          />
        );
      case "education":
        return <EducationInfoEdit {...commonProps} stepNumber={2} />;
      case "family":
        return <FamilyInfoEdit {...commonProps} stepNumber={3} />;
      case "geographic":
        return <GeographicInfoEdit {...commonProps} stepNumber={4} />;
      case "social-media":
        return <SocialMediaInfoEdit {...commonProps} stepNumber={5} />;
      case "professional":
        return <ProfessionalInfoEdit {...commonProps} stepNumber={6} />;
      case "political":
        return <PoliticalInfoEdit {...commonProps} stepNumber={7} />;
      case "contact-history":
        return <ContactInfoEdit {...commonProps} stepNumber={8} />;
      case "donations":
        return <DonationInfoEdit {...commonProps} stepNumber={9} />;
      case "volunteer":
        return <VolunteerInfoEdit {...commonProps} stepNumber={10} />;
      case "notes":
        return <NotesInfoEdit {...commonProps} stepNumber={11} />;
      default:
        return (
          <PersonalInfoEdit
            {...commonProps}
            onVoterCreated={handleVoterUpdated}
            stepNumber={1}
          />
        );
    }
  };

  // FIXED: Helper function to determine step status (modified for edit mode)
  const getStepStatus = (stepNumber: number, isCurrentStep: boolean) => {
    if (isCurrentStep) return "current";
    if (completedSteps.has(stepNumber)) return "completed";
    return "available";
  };

  // Loading state
  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="h-12 w-12 animate-spin text-[#4CAF50] mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t("voter_edit_loading_title")}
            </h3>
            <p className="text-gray-600">{t("voter_edit_loading_subtitle")}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Error state
  if (error) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center ">
          <div className="text-center max-w-md">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t("voter_edit_error_title")}
            </h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <div className="space-x-3">
              <button
                onClick={() => fetchVoterData(editVoterId)}
                className="px-4 py-2 bg-[#4CAF50] text-white rounded-md hover:bg-[#388E3C]"
              >
                {t("voter_edit_error_retry")}
              </button>
              <button
                onClick={() => router.push("/voter-database")}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                {t("voter_edit_error_back")}
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <VoterContext.Provider
        value={{
          voterId,
          setVoterId,
          stepsCompleted,
          setStepsCompleted,
          completedSteps,
          markStepCompleted,
          editMode,
          existingData,
          isDataLoaded,
          setExistingData,
        }}
      >
        <div className="min-h-screen bg-gray-50 relative z-50">
          <div className="p-2">
            {/* Integrated Tab Navigation */}
            <div className="bg-white rounded-lg shadow-sm">
              {/* Step Progress Header - Enhanced for edit mode */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {/* Back Button */}
                    <button
                      onClick={() => router.push("/voter-database")}
                      className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors duration-200 mr-4"
                    >
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                      {t("voter_edit_back")}
                    </button>

                    <span className="text-sm text-gray-500">
                      {t("voter_edit_step")}
                    </span>
                    <span className="text-lg font-semibold text-[#4CAF50]">
                      {currentStep}
                    </span>
                    <span className="text-sm text-gray-500">
                      {t("voter_edit_of")} {tabs.length}
                    </span>
                    {/* Edit Mode Indicator */}
                    <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                      {t("voter_edit_edit_mode")}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#4CAF50] h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            (completedSteps.size / tabs.length) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">
                      {Math.round((completedSteps.size / tabs.length) * 100)}%
                    </span>
                  </div>
                </div>

                {/* Completed Steps Counter */}
                <div className="mt-2 text-xs text-gray-500">
                  {t("voter_edit_progress_completed_prefix")}
                  {completedSteps.size}{" "}
                  {t("voter_edit_progress_completed_middle")} {tabs.length}{" "}
                  {t("voter_edit_progress_completed_suffix")}
                  {existingData && (
                    <span className="ml-2 text-blue-600">
                      {t("voter_edit_editing_prefix")}{" "}
                      {existingData.voter_fullName || "Unknown Name"}
                    </span>
                  )}
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => {
                  const stepStatus = getStepStatus(
                    tab.step,
                    activeTab === tab.id
                  );
                  const isCompleted = stepStatus === "completed";
                  const isCurrent = stepStatus === "current";

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`
                        flex items-center px-4 py-4 text-sm font-medium whitespace-nowrap transition-all duration-200 min-w-fit
                        border-b-2
                        ${
                          isCurrent
                            ? "bg-[#E8F5E9] text-[#2E7D32] border-[#4CAF50]" /* ACTIVE: green bg + green border */
                            : isCompleted
                            ? "bg-green-50 text-green-600 border-green-500 hover:bg-green-100"
                            : "bg-transparent text-gray-600 border-transparent hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300"
                        }
                      `}
                    >
                      {/* Step Number / Check */}
                      <div
                        className={`
                          flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold mr-2 transition-all duration-200
                          ${
                            isCurrent
                              ? "bg-[#4CAF50] text-white shadow-md"
                              : isCompleted
                              ? "bg-green-500 text-white shadow-md"
                              : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                          }
                        `}
                      >
                        {isCompleted ? (
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          tab.step
                        )}
                      </div>

                      <span className={`${isCompleted ? "font-medium" : ""}`}>
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-lg shadow-sm mt-4">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </VoterContext.Provider>
    </DashboardLayout>
  );
};

export default VoterInfoApp;
