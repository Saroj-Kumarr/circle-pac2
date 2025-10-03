// components/NotesInfoEdit.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Target,
  PartyPopper,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// FIXED: Import from the correct edit page path
import { useVoterContext } from "@/app/voter-database/edit-voter/[id]/page";

interface RiskFactorInput {
  id: string;
  factor: string;
  type: "risk" | "opportunity";
}

interface RecommendedActionInput {
  id: string;
  action: string;
  reason: string;
  priority: "high" | "medium" | "low";
}

// API structure mapping
interface NotesInfoData {
  voter_notes: string;
  riskAssessment: {
    supportScore: number;
    riskFactors: string[];
    opportunities: string[];
  };
  recommendedActions: string[];
  steps_completed: number;
}

interface NotesInfoEditProps {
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

const NotesInfoEdit: React.FC<NotesInfoEditProps> = ({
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
    voterNotes: "",
    supportScore: "",
    riskFactors: [] as RiskFactorInput[],
    opportunities: [] as RiskFactorInput[],
    recommendedActions: [] as RecommendedActionInput[],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);

  // Priority options
  const priorityOptions = ["high", "medium", "low"];

  // Helper function to transform risk factors from API to UI format
  const transformRiskFactors = (apiFactors: string[]): RiskFactorInput[] => {
    if (!apiFactors || !Array.isArray(apiFactors)) return [];
    
    return apiFactors.map((factor, index) => ({
      id: `risk-${Date.now()}-${index}`,
      factor: factor,
      type: "risk" as const,
    }));
  };

  // Helper function to transform opportunities from API to UI format
  const transformOpportunities = (apiOpportunities: string[]): RiskFactorInput[] => {
    if (!apiOpportunities || !Array.isArray(apiOpportunities)) return [];
    
    return apiOpportunities.map((opportunity, index) => ({
      id: `opp-${Date.now()}-${index}`,
      factor: opportunity,
      type: "opportunity" as const,
    }));
  };

  // Helper function to transform recommended actions from API to UI format
  const transformRecommendedActions = (apiActions: string[]): RecommendedActionInput[] => {
    if (!apiActions || !Array.isArray(apiActions)) return [];
    
    return apiActions.map((action, index) => ({
      id: `action-${Date.now()}-${index}`,
      action: action,
      reason: "", // API doesn't store reason, default empty for UI
      priority: "medium" as const, // API doesn't store priority, default medium
    }));
  };

  // Prefill form data in edit mode
  useEffect(() => {
    if (isDataLoaded && existingData) {
      console.log("✏️ Edit Mode: Prefilling NotesInfo with data:", existingData);
      
      try {
        const transformedData = {
          voterNotes: existingData.voter_notes || "",
          supportScore: existingData.riskAssessment?.supportScore?.toString() || "",
          riskFactors: transformRiskFactors(existingData.riskAssessment?.riskFactors || []),
          opportunities: transformOpportunities(existingData.riskAssessment?.opportunities || []),
          recommendedActions: transformRecommendedActions(existingData.recommendedActions || []),
        };

        setFormData(transformedData);
        setIsFormReady(true);
        
        console.log("✅ NotesInfoEdit form prefilled successfully:", {
          voterNotes: transformedData.voterNotes ? "Present" : "Empty",
          supportScore: transformedData.supportScore,
          riskFactorsCount: transformedData.riskFactors.length,
          opportunitiesCount: transformedData.opportunities.length,
          recommendedActionsCount: transformedData.recommendedActions.length,
        });
      } catch (error) {
        console.error("❌ Error prefilling NotesInfo:", error);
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
      alert("No voter ID found. Cannot update notes information.");
      return;
    }

    setIsLoading(true);

    // Transform data to match API structure
    const payload: NotesInfoData = {
      voter_notes: formData.voterNotes,
      riskAssessment: {
        supportScore: parseInt(formData.supportScore) || 0,
        riskFactors: formData.riskFactors
          .map((risk) => risk.factor)
          .filter((f) => f.trim() !== ""),
        opportunities: formData.opportunities
          .map((opp) => opp.factor)
          .filter((f) => f.trim() !== ""),
      },
      recommendedActions: formData.recommendedActions
        .map((action) => action.action)
        .filter((a) => a.trim() !== ""),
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
      console.log("✅ Notes info updated:", result);

      // Show completion state
      setIsCompleted(true);

      // Auto redirect after 3 seconds
      setTimeout(() => {
        onNext();
      }, 3000);
    } catch (error: any) {
      console.error("❌ Error updating notes info:", error);
      alert(`Failed to update notes information: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Risk Factors Functions
  const addRiskFactor = () => {
    const newRisk: RiskFactorInput = {
      id: Date.now().toString(),
      factor: "",
      type: "risk",
    };
    setFormData((prev) => ({
      ...prev,
      riskFactors: [...prev.riskFactors, newRisk],
    }));
  };

  const updateRiskFactor = (id: string, factor: string) => {
    setFormData((prev) => ({
      ...prev,
      riskFactors: prev.riskFactors.map((risk) =>
        risk.id === id ? { ...risk, factor } : risk
      ),
    }));
  };

  const removeRiskFactor = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      riskFactors: prev.riskFactors.filter((risk) => risk.id !== id),
    }));
  };

  // Opportunities Functions
  const addOpportunity = () => {
    const newOpportunity: RiskFactorInput = {
      id: Date.now().toString(),
      factor: "",
      type: "opportunity",
    };
    setFormData((prev) => ({
      ...prev,
      opportunities: [...prev.opportunities, newOpportunity],
    }));
  };

  const updateOpportunity = (id: string, factor: string) => {
    setFormData((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((opportunity) =>
        opportunity.id === id ? { ...opportunity, factor } : opportunity
      ),
    }));
  };

  const removeOpportunity = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      opportunities: prev.opportunities.filter(
        (opportunity) => opportunity.id !== id
      ),
    }));
  };

  // Recommended Actions Functions
  const addRecommendedAction = () => {
    const newAction: RecommendedActionInput = {
      id: Date.now().toString(),
      action: "",
      reason: "",
      priority: "medium",
    };
    setFormData((prev) => ({
      ...prev,
      recommendedActions: [...prev.recommendedActions, newAction],
    }));
  };

  const updateRecommendedAction = (
    id: string,
    field: keyof RecommendedActionInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      recommendedActions: prev.recommendedActions.map((action) =>
        action.id === id ? { ...action, [field]: value } : action
      ),
    }));
  };

  const removeRecommendedAction = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      recommendedActions: prev.recommendedActions.filter(
        (action) => action.id !== id
      ),
    }));
  };

  // Show loading state while data is loading
  if (!isFormReady) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-[#4CAF50] mr-3" />
          <span className="text-lg text-gray-600">Loading notes information...</span>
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
            <FileText className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Voter ID Required</h3>
            <p className="text-sm mt-2">
              No voter ID found. Cannot update notes information.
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

  // Show completion message
  if (isCompleted) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-green-50 rounded-lg border border-green-200">
          <div className="text-green-600 mb-6">
            <PartyPopper className="w-20 h-20 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">🎉 Congratulations!</h3>
            <h4 className="text-lg font-medium mb-4">
              Voter Profile Updated Successfully!
            </h4>
            <div className="text-sm space-y-2 max-w-md mx-auto">
              <p>✅ All changes have been saved</p>
              <p>✅ Voter data has been updated in the database</p>
              <p>✅ Profile is ready for campaign use</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 max-w-lg mx-auto border border-green-200 mb-6">
            <h5 className="font-medium text-gray-900 mb-2">What's Next?</h5>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Updated voter profile is now available in your dashboard</li>
              <li>• You can continue editing other voter profiles</li>
              <li>• Use the updated insights for targeted outreach</li>
              <li>• Review the changes in the voter database</li>
            </ul>
          </div>

          <div className="flex gap-3 justify-center">
            <Button
              onClick={onPrevious}
              variant="outline"
              className="hover:bg-gray-50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Review Changes
            </Button>
            <Button
              onClick={onNext}
              className="bg-green-600 hover:bg-green-700"
            >
              Return to Database
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Redirecting automatically in 3 seconds...
          </p>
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
            <FileText className="w-6 h-6 mr-3 text-[#4CAF50]" />
            Notes & Assessment
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              ✏️ Edit Mode
            </span>
          </h2>
        </div>

        {/* Voter Notes Section */}
        <div className="mb-8">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Voter Notes
            </Label>
            <Textarea
              value={formData.voterNotes}
              onChange={(e) => handleInputChange("voterNotes", e.target.value)}
              placeholder="Active supporter, regularly attends campaigns"
              rows={4}
              className="focus:border-[#66BB6A] resize-none hover:border-gray-400"
            />
          </div>
        </div>

        {/* Risk Assessment Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-[#4CAF50]" />
            Risk Assessment
          </h3>

          {/* Support Score */}
          <div className="mb-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Support Score (%)
              </Label>
              <Input
                type="number"
                value={formData.supportScore}
                onChange={(e) =>
                  handleInputChange("supportScore", e.target.value)
                }
                placeholder="85"
                min="0"
                max="100"
                className="focus:border-[#66BB6A] hover:border-gray-400 w-32"
              />
            </div>
          </div>

          {/* Risk Factors and Opportunities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk Factors */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-medium text-gray-700 flex items-center">
                  <XCircle className="w-4 h-4 mr-2 text-red-500" />
                  Risk Factors
                </h4>
                <Button
                  type="button"
                  onClick={addRiskFactor}
                  variant="outline"
                  size="sm"
                  className="hover:border-orange-300"
                >
                  <Plus className="w-3 h-3 mr-1 text-[#4CAF50]" />
                  Add Risk
                </Button>
              </div>

              {formData.riskFactors.length === 0 ? (
                <div className="text-center py-6 bg-red-50 rounded-lg border-2 border-dashed border-red-200">
                  <XCircle className="w-8 h-8 mx-auto text-red-400 mb-2" />
                  <p className="text-sm text-red-600">No risk factors added</p>
                  <Button
                    type="button"
                    onClick={addRiskFactor}
                    size="sm"
                    className="mt-2 bg-red-600 hover:bg-red-700"
                  >
                    <Plus className="w-3 h-3 mr-1 text-white" />
                    Add Risk Factor
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {formData.riskFactors.map((risk) => (
                    <div key={risk.id} className="flex items-start space-x-2">
                      <Input
                        type="text"
                        value={risk.factor}
                        onChange={(e) =>
                          updateRiskFactor(risk.id, e.target.value)
                        }
                        placeholder="High mobility"
                        className="focus:border-[#66BB6A] text-sm"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRiskFactor(risk.id)}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Opportunities */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-medium text-gray-700 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  Opportunities
                </h4>
                <Button
                  type="button"
                  onClick={addOpportunity}
                  variant="outline"
                  size="sm"
                  className="hover:border-orange-300"
                >
                  <Plus className="w-3 h-3 mr-1 text-[#4CAF50]" />
                  Add Opportunity
                </Button>
              </div>

              {formData.opportunities.length === 0 ? (
                <div className="text-center py-6 bg-green-50 rounded-lg border-2 border-dashed border-green-200">
                  <CheckCircle className="w-8 h-8 mx-auto text-green-400 mb-2" />
                  <p className="text-sm text-green-600">
                    No opportunities added
                  </p>
                  <Button
                    type="button"
                    onClick={addOpportunity}
                    size="sm"
                    className="mt-2 bg-green-600 hover:bg-green-700"
                  >
                    <Plus className="w-3 h-3 mr-1 text-white" />
                    Add Opportunity
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {formData.opportunities.map((opportunity) => (
                    <div
                      key={opportunity.id}
                      className="flex items-start space-x-2"
                    >
                      <Input
                        type="text"
                        value={opportunity.factor}
                        onChange={(e) =>
                          updateOpportunity(opportunity.id, e.target.value)
                        }
                        placeholder="Youth campaign"
                        className="focus:border-[#66BB6A] text-sm"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeOpportunity(opportunity.id)}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recommended Actions Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Target className="w-5 h-5 mr-2 text-[#4CAF50]" />
              Recommended Actions
            </h3>
            <Button
              type="button"
              onClick={addRecommendedAction}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              Add Action
            </Button>
          </div>

          {formData.recommendedActions.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Target className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No recommended actions added</p>
              <p className="text-sm text-gray-400 mb-4">
                Add actions to plan voter engagement
              </p>
              <Button
                type="button"
                onClick={addRecommendedAction}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                Add First Action
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.recommendedActions.map((action) => (
                <div
                  key={action.id}
                  className="p-4 bg-white border border-gray-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 mr-4">
                      <Label className="text-sm font-medium text-gray-700 mb-2 block">
                        Action
                      </Label>
                      <Input
                        type="text"
                        value={action.action}
                        onChange={(e) =>
                          updateRecommendedAction(
                            action.id,
                            "action",
                            e.target.value
                          )
                        }
                        placeholder="Contact monthly"
                        className="focus:border-[#66BB6A] mb-3"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Select
                        value={action.priority}
                        onValueChange={(value) =>
                          updateRecommendedAction(action.id, "priority", value)
                        }
                      >
                        <SelectTrigger className="w-28 focus:border-[#66BB6A]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {priorityOptions.map((priority) => (
                            <SelectItem key={priority} value={priority}>
                              <span className="capitalize">{priority}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRecommendedAction(action.id)}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Reason
                    </Label>
                    <Textarea
                      value={action.reason}
                      onChange={(e) =>
                        updateRecommendedAction(
                          action.id,
                          "reason",
                          e.target.value
                        )
                      }
                      placeholder="Based on high support score and engagement history"
                      rows={2}
                      className="focus:border-[#66BB6A] resize-none"
                    />
                  </div>
                </div>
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
              {isLoading ? "Updating..." : "Update Profile"}
              <PartyPopper className="w-4 h-4 ml-2 text-white" />
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default NotesInfoEdit;
