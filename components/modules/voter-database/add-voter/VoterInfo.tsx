"use client";

import React, { useState, createContext, useContext } from "react";
import PersonalInfo from "./PersonalInfo";
import EducationInfo from "./EducationInfo";
import FamilyInfo from "./FamilyInfo";
import GeographicInfo from "./GeographicInfo";
import SocialMediaInfo from "./SocialMediaInfo";
import ProfessionalInfo from "./ProfessionalInfo";
import PoliticalInfo from "./PoliticalInfo";
import ContactInfo from "./ContactInfo";
import DonationInfo from "./DonationInfo";
import VolunteerInfo from "./VolunteerInfo";
import NotesInfo from "./NotesInfo";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

// Context for voter data
interface VoterContextType {
  voterId: string | null;
  setVoterId: (id: string) => void;
  stepsCompleted: number;
  setStepsCompleted: (step: number) => void;
  completedSteps: Set<number>;
  markStepCompleted: (step: number) => void;
}

const VoterContext = createContext<VoterContextType | undefined>(undefined);

export const useVoterContext = () => {
  const context = useContext(VoterContext);
  if (!context) {
    throw new Error("useVoterContext must be used within VoterProvider");
  }
  return context;
};

const VoterInfoApp = () => {
  const { t } = useTranslation("common");
  const [activeTab, setActiveTab] = useState("personal");
  const [voterId, setVoterId] = useState<string | null>(null);
  const [stepsCompleted, setStepsCompleted] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const router = useRouter();

  const tabs = [
    { id: "personal", label: t("personal"), step: 1 },
    { id: "education", label: t("education"), step: 2 },
    { id: "family", label: t("family"), step: 3 },
    { id: "geographic", label: t("geographic"), step: 4 },
    { id: "social-media", label: t("social_media"), step: 5 },
    { id: "professional", label: t("professional"), step: 6 },
    { id: "political", label: t("political"), step: 7 },
    { id: "contact-history", label: t("contact_history"), step: 8 },
    { id: "donations", label: t("donations"), step: 9 },
    { id: "volunteer", label: t("volunteer"), step: 10 },
    { id: "notes", label: t("notes"), step: 11 },
  ];

  const currentStepIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const currentStep = tabs[currentStepIndex]?.step || 1;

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

  const handleVoterCreated = (id: string) => {
    setVoterId(id);
    markStepCompleted(1);
  };

  const renderTabContent = () => {
    const commonProps = {
      onNext: goToNext,
      onPrevious: goToPrevious,
      isFirstStep: currentStepIndex === 0,
      isLastStep: currentStepIndex === tabs.length - 1,
    };

    switch (activeTab) {
      case "personal":
        return (
          <PersonalInfo {...commonProps} onVoterCreated={handleVoterCreated} />
        );
      case "education":
        return <EducationInfo {...commonProps} stepNumber={2} />;
      case "family":
        return <FamilyInfo {...commonProps} stepNumber={3} />;
      case "geographic":
        return <GeographicInfo {...commonProps} stepNumber={4} />;
      case "social-media":
        return <SocialMediaInfo {...commonProps} stepNumber={5} />;
      case "professional":
        return <ProfessionalInfo {...commonProps} stepNumber={6} />;
      case "political":
        return <PoliticalInfo {...commonProps} stepNumber={7} />;
      case "contact-history":
        return <ContactInfo {...commonProps} stepNumber={8} />;
      case "donations":
        return <DonationInfo {...commonProps} stepNumber={9} />;
      case "volunteer":
        return <VolunteerInfo {...commonProps} stepNumber={10} />;
      case "notes":
        return <NotesInfo {...commonProps} stepNumber={11} />;
      default:
        return (
          <PersonalInfo {...commonProps} onVoterCreated={handleVoterCreated} />
        );
    }
  };

  const getStepStatus = (stepNumber: number, isCurrentStep: boolean) => {
    if (completedSteps.has(stepNumber)) {
      return "completed";
    } else if (isCurrentStep) {
      return "current";
    } else if (
      stepNumber === 1 ||
      (voterId && stepNumber <= stepsCompleted + 1)
    ) {
      return "available";
    } else {
      return "disabled";
    }
  };

  return (
    <VoterContext.Provider
      value={{
        voterId,
        setVoterId,
        stepsCompleted,
        setStepsCompleted,
        completedSteps,
        markStepCompleted,
      }}
    >
      <div className="min-h-screen bg-gray-50 relative z-50">
        <div className="p-2">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Step Progress Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">{t("step")}</span>
                  <span className="text-lg font-semibold text-[#4CAF50]">
                    {currentStep}
                  </span>
                  <span className="text-sm text-gray-500">
                    {t("of")} {tabs.length}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#4CAF50] h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(completedSteps.size / tabs.length) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {Math.round((completedSteps.size / tabs.length) * 100)}%
                  </span>
                </div>
              </div>

              <div className="mt-2 text-xs text-gray-500">
                {t("steps_completed", {
                  completed: completedSteps.size,
                  total: tabs.length,
                })}
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => {
                const stepStatus = getStepStatus(
                  tab.step,
                  activeTab === tab.id
                );
                const isDisabled = stepStatus === "disabled";
                const isCompleted = stepStatus === "completed";
                const isCurrent = stepStatus === "current";
                const isAvailable = stepStatus === "available";

                return (
                  <React.Fragment key={tab.id}>
                    <button
                      onClick={() => !isDisabled && setActiveTab(tab.id)}
                      disabled={isDisabled}
                      className={`flex items-center px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 min-w-fit
                        ${
                          isCurrent
                            ? "border-[#4CAF50] text-[#4CAF50] bg-orange-50"
                            : isCompleted
                            ? "border-green-500 text-green-600 bg-green-50 hover:bg-green-100"
                            : isAvailable
                            ? "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                            : "border-transparent text-gray-300 cursor-not-allowed bg-gray-50"
                        }`}
                    >
                      <div
                        className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold mr-2 transition-all duration-200
                          ${
                            isCurrent
                              ? "bg-[#4CAF50] text-white shadow-md"
                              : isCompleted
                              ? "bg-green-500 text-white shadow-md"
                              : isAvailable
                              ? "bg-gray-200 text-gray-600 hover:bg-gray-300"
                              : "bg-gray-100 text-gray-400"
                          }`}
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

                      <span
                        className={`transition-colors duration-200 ${
                          isCompleted ? "font-medium" : ""
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm mt-4">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </VoterContext.Provider>
  );
};

export default VoterInfoApp;
