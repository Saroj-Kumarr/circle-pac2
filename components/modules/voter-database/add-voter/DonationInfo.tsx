// components/DonationInfo.tsx
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  DollarSign,
  TrendingUp,
  Calendar,
  CreditCard,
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
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

interface DonationRecordInput {
  id: string;
  amount: string;
  date: string;
  campaign: string;
  paymentMethod: string;
  isRecurring: boolean;
  recurringFrequency?: string;
  notes: string;
}

interface DonationSummary {
  totalDonations: number;
  recurringMonthly: number;
  numberOfDonations: number;
}

interface DonationInfoData {
  donations: {
    totalAmount: number;
    recurringMonthly: number;
    numberOfDonations: number;
  };
  voter_donation_history: {
    amount: number;
    description: string;
    date: string;
    type: string;
    method: string;
  }[];
  steps_completed: number;
}

interface DonationInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const DonationInfo: React.FC<DonationInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { voterId } = useVoterContext();
  const { t } = useTranslation("common");

  const [formData, setFormData] = useState({
    donationHistory: [] as DonationRecordInput[],
    summary: {
      totalDonations: 0,
      recurringMonthly: 0,
      numberOfDonations: 0,
    } as DonationSummary,
  });

  const [isLoading, setIsLoading] = useState(false);

  // Values (for backend) remain English; labels are translated with t()
  const paymentMethods = [
    "Credit Card",
    "Bank Transfer",
    "PayPal",
    "Check",
    "Cash",
    "Other",
  ];

  const recurringFrequencies = ["Monthly", "Quarterly", "Annually"];

  const donationTypes = [
    "One-time",
    "Recurring",
    "Campaign Fund",
    "Event Donation",
    "Emergency Fund",
    "Other",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert(t("no_voter_id_fill_personal_first"));
      return;
    }

    setIsLoading(true);

    const payload: DonationInfoData = {
      donations: {
        totalAmount: formData.summary.totalDonations,
        recurringMonthly: formData.summary.recurringMonthly,
        numberOfDonations: formData.summary.numberOfDonations,
      },
      voter_donation_history: formData.donationHistory.map((record) => ({
        amount: parseFloat(record.amount) || 0,
        description: record.campaign || record.notes || "Campaign Fund",
        date: record.date,
        type: record.isRecurring ? "Recurring" : "One-time",
        method: record.paymentMethod,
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
      console.log("✅ Donation info updated:", result);
      alert(t("donation_information_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating donation info:", error);
      alert(`${t("donation_information_save_failed")}: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addDonationRecord = () => {
    const newRecord: DonationRecordInput = {
      id: Date.now().toString(),
      amount: "",
      date: new Date().toISOString().split("T")[0],
      campaign: "",
      paymentMethod: "",
      isRecurring: false,
      recurringFrequency: "",
      notes: "",
    };
    setFormData((prev) => ({
      ...prev,
      donationHistory: [...prev.donationHistory, newRecord],
    }));
  };

  const updateDonationRecord = (
    id: string,
    field: keyof DonationRecordInput,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      donationHistory: prev.donationHistory.map((record) =>
        record.id === id ? { ...record, [field]: value } : record
      ),
    }));
  };

  const removeDonationRecord = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      donationHistory: prev.donationHistory.filter(
        (record) => record.id !== id
      ),
    }));
  };

  // Update summary whenever donation history changes
  useEffect(() => {
    const calculateSummary = () => {
      let totalDonations = 0;
      let recurringMonthly = 0;
      let numberOfDonations = formData.donationHistory.length;

      formData.donationHistory.forEach((record) => {
        const amount = parseFloat(record.amount) || 0;
        totalDonations += amount;

        if (record.isRecurring && record.recurringFrequency === "Monthly") {
          recurringMonthly += amount;
        }
      });

      setFormData((prev) => ({
        ...prev,
        summary: {
          totalDonations,
          recurringMonthly,
          numberOfDonations,
        },
      }));
    };

    calculateSummary();
  }, [formData.donationHistory]);

  const getPaymentMethodIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case "credit card":
        return <CreditCard className="w-4 h-4 text-[#4CAF50]" />;
      case "bank transfer":
        return <TrendingUp className="w-4 h-4 text-[#4CAF50]" />;
      case "paypal":
        return <DollarSign className="w-4 h-4 text-[#4CAF50]" />;
      default:
        return <DollarSign className="w-4 h-4 text-[#4CAF50]" />;
    }
  };

  // Show error if no voter ID
  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <DollarSign className="w-16 h-16 mx-auto mb-4" />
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
            <DollarSign className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("donation_summary")}
          </h2>
          <Button
            type="button"
            onClick={addDonationRecord}
            className="bg-[#4CAF50] hover:bg-[#388E3C]"
          >
            <Plus className="w-4 h-4 mr-2 text-white" />
            {t("record_donation")}
          </Button>
        </div>

        {/* Donation Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">
              {t("total_donations")}
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ${formData.summary.totalDonations.toFixed(0)}
            </div>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">
              {t("recurring_monthly")}
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ${formData.summary.recurringMonthly.toFixed(0)}
            </div>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">
              {t("number_of_donations")}
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {formData.summary.numberOfDonations}
            </div>
          </div>
        </div>

        {/* Donation History Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("donation_history")}
          </h3>

          {formData.donationHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <DollarSign className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_donations_recorded")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_donation_records_hint")}
              </p>
              <Button
                type="button"
                onClick={addDonationRecord}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("record_first_donation")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.donationHistory.map((record) => (
                <div
                  key={record.id}
                  className="p-4 border border-gray-200 rounded-lg bg-white"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        ${record.amount || "0"}
                      </span>
                      {record.campaign && (
                        <span className="ml-2 text-gray-500">
                          {record.campaign}
                        </span>
                      )}
                      {record.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {record.date}
                        </span>
                      )}
                      {record.isRecurring && (
                        <Badge
                          variant="secondary"
                          className="ml-2 bg-blue-100 text-blue-800"
                        >
                          {t("recurring")}
                        </Badge>
                      )}
                      {record.paymentMethod && (
                        <div className="ml-2 flex items-center text-sm text-gray-600">
                          {getPaymentMethodIcon(record.paymentMethod)}
                          <span className="ml-1">
                            {t(`payment_${record.paymentMethod}`, {
                              defaultValue: record.paymentMethod,
                            })}
                          </span>
                        </div>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDonationRecord(record.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("amount")} <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Input
                        type="number"
                        value={record.amount}
                        onChange={(e) =>
                          updateDonationRecord(
                            record.id,
                            "amount",
                            e.target.value
                          )
                        }
                        placeholder="1000"
                        min="0"
                        step="0.01"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("date")} <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Input
                        type="date"
                        value={record.date}
                        onChange={(e) =>
                          updateDonationRecord(
                            record.id,
                            "date",
                            e.target.value
                          )
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("campaign_description")}{" "}
                        <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Input
                        type="text"
                        value={record.campaign}
                        onChange={(e) =>
                          updateDonationRecord(
                            record.id,
                            "campaign",
                            e.target.value
                          )
                        }
                        placeholder="Campaign Fund"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("payment_method")}{" "}
                        <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Select
                        value={record.paymentMethod}
                        onValueChange={(value) =>
                          updateDonationRecord(
                            record.id,
                            "paymentMethod",
                            value
                          )
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder={t("select_method")} />
                        </SelectTrigger>
                        <SelectContent>
                          {paymentMethods.map((method) => (
                            <SelectItem key={method} value={method}>
                              {t(`payment_${method}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`recurring-${record.id}`}
                        checked={record.isRecurring}
                        onCheckedChange={(checked) =>
                          updateDonationRecord(
                            record.id,
                            "isRecurring",
                            checked
                          )
                        }
                        className="data-[state=checked]:bg-[#4CAF50] data-[state=checked]:border-[#4CAF50]"
                      />
                      <Label
                        htmlFor={`recurring-${record.id}`}
                        className="text-sm text-gray-700 cursor-pointer"
                      >
                        {t("recurring_donation")}
                      </Label>
                    </div>

                    {record.isRecurring && (
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          {t("frequency")}
                        </Label>
                        <Select
                          value={record.recurringFrequency}
                          onValueChange={(value) =>
                            updateDonationRecord(
                              record.id,
                              "recurringFrequency",
                              value
                            )
                          }
                        >
                          <SelectTrigger className="focus:border-[#66BB6A]">
                            <SelectValue placeholder={t("select_frequency")} />
                          </SelectTrigger>
                          <SelectContent>
                            {recurringFrequencies.map((freq) => (
                              <SelectItem key={freq} value={freq}>
                                {t(`freq_${freq}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      {t("notes")}
                    </Label>
                    <Textarea
                      value={record.notes}
                      onChange={(e) =>
                        updateDonationRecord(record.id, "notes", e.target.value)
                      }
                      placeholder={t("notes_placeholder") as string}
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

export default DonationInfo;
