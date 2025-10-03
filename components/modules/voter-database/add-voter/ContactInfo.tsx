// components/ContactInfo.tsx
import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Phone,
  Mail,
  MessageSquare,
  Home,
  Calendar,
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
import { useVoterContext } from "./VoterInfo";
import { useTranslation } from "react-i18next";

interface ContactRecordInput {
  id: string;
  contactMethod: string;
  date: string;
  subject: string;
  description: string;
  outcome: string;
  contactedBy: string;
}

interface ContactInfoData {
  voter_contact_history: {
    method: string;
    date: string;
    outcome: string;
  }[];
  steps_completed: number;
}

interface ContactInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const ContactInfo: React.FC<ContactInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { voterId } = useVoterContext();
  const { t } = useTranslation("common");

  const [formData, setFormData] = useState({
    contactHistory: [] as ContactRecordInput[],
  });

  const [isLoading, setIsLoading] = useState(false);

  // Values remain English for backend; labels are translated with t()
  const contactMethods = [
    { value: "Email", labelKey: "method_Email", icon: Mail },
    { value: "Phone", labelKey: "method_Phone", icon: Phone },
    { value: "SMS", labelKey: "method_SMS", icon: MessageSquare },
    { value: "Door", labelKey: "method_Door", icon: Home },
    { value: "Event", labelKey: "method_Event", icon: Calendar },
  ];

  const responseOutcomes = ["Positive", "Neutral", "Negative", "No Contact"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert(t("no_voter_id_fill_personal_first"));
      return;
    }

    setIsLoading(true);

    const payload: ContactInfoData = {
      voter_contact_history: formData.contactHistory.map((record) => ({
        method: record.contactMethod,
        date: record.date,
        outcome: record.outcome,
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
      console.log("✅ Contact info updated:", result);
      alert(t("contact_information_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating contact info:", error);
      alert(`${t("contact_information_save_failed")}: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addContactRecord = () => {
    const newRecord: ContactRecordInput = {
      id: Date.now().toString(),
      contactMethod: "",
      date: new Date().toISOString().split("T")[0],
      subject: "",
      description: "",
      outcome: "",
      contactedBy: "",
    };
    setFormData((prev) => ({
      ...prev,
      contactHistory: [...prev.contactHistory, newRecord],
    }));
  };

  const updateContactRecord = (
    id: string,
    field: keyof ContactRecordInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      contactHistory: prev.contactHistory.map((record) =>
        record.id === id ? { ...record, [field]: value } : record
      ),
    }));
  };

  const removeContactRecord = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      contactHistory: prev.contactHistory.filter((record) => record.id !== id),
    }));
  };

  const getContactMethodIcon = (method: string) => {
    const methodData = contactMethods.find((m) => m.value === method);
    if (methodData) {
      const IconComponent = methodData.icon;
      return <IconComponent className="w-4 h-4 text-[#4CAF50]" />;
    }
    return <Mail className="w-4 h-4 text-[#4CAF50]" />;
  };

  const getOutcomeBadgeColor = (outcome: string) => {
    switch (outcome.toLowerCase()) {
      case "positive":
        return "bg-green-100 text-green-800 border-green-200";
      case "neutral":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "negative":
        return "bg-red-100 text-red-800 border-red-200";
      case "no contact":
        return "bg-gray-100 text-gray-800 border-gray-200";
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
            <Phone className="w-16 h-16 mx-auto mb-4" />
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
            <Phone className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("contact_history")}
          </h2>
          <Button
            type="button"
            onClick={addContactRecord}
            className="bg-[#4CAF50] hover:bg-[#388E3C]"
          >
            <Plus className="w-4 h-4 mr-2 text-white" />
            {t("add_contact")}
          </Button>
        </div>

        {/* Contact History Section */}
        <div className="mb-8">
          {formData.contactHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Phone className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">
                {t("no_contact_history_recorded")}
              </p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_contact_records_hint")}
              </p>
              <Button
                type="button"
                onClick={addContactRecord}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_first_contact")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.contactHistory.map((record) => (
                <div
                  key={record.id}
                  className="p-4 border border-gray-200 rounded-lg bg-white"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      {getContactMethodIcon(record.contactMethod)}
                      <span className="ml-2 font-medium text-gray-900">
                        {record.contactMethod
                          ? t(`method_${record.contactMethod}`, {
                              defaultValue: record.contactMethod,
                            })
                          : t("contact_method")}
                      </span>
                      {record.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {record.date}
                        </span>
                      )}
                      {record.outcome && (
                        <Badge
                          variant="secondary"
                          className={`ml-3 ${getOutcomeBadgeColor(
                            record.outcome
                          )}`}
                        >
                          {t(`outcome_${record.outcome}`, {
                            defaultValue: record.outcome,
                          })}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeContactRecord(record.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("contact_method")}{" "}
                        <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Select
                        value={record.contactMethod}
                        onValueChange={(value) =>
                          updateContactRecord(record.id, "contactMethod", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder={t("select_method")} />
                        </SelectTrigger>
                        <SelectContent>
                          {contactMethods.map((method) => (
                            <SelectItem key={method.value} value={method.value}>
                              <div className="flex items-center">
                                <method.icon className="w-4 h-4 mr-2" />
                                {t(method.labelKey)}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("date")} <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Input
                        type="date"
                        value={record.date}
                        onChange={(e) =>
                          updateContactRecord(record.id, "date", e.target.value)
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("outcome")} <span className="text-[#66BB6A]">*</span>
                      </Label>
                      <Select
                        value={record.outcome}
                        onValueChange={(value) =>
                          updateContactRecord(record.id, "outcome", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder={t("select_outcome")} />
                        </SelectTrigger>
                        <SelectContent>
                          {responseOutcomes.map((outcome) => (
                            <SelectItem key={outcome} value={outcome}>
                              {t(`outcome_${outcome}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md-grid-cols-2 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("subject")}
                      </Label>
                      <Input
                        type="text"
                        value={record.subject}
                        onChange={(e) =>
                          updateContactRecord(
                            record.id,
                            "subject",
                            e.target.value
                          )
                        }
                        placeholder="Campaign outreach"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("contacted_by")}
                      </Label>
                      <Input
                        type="text"
                        value={record.contactedBy}
                        onChange={(e) =>
                          updateContactRecord(
                            record.id,
                            "contactedBy",
                            e.target.value
                          )
                        }
                        placeholder="Campaign Team"
                        className="focus:border-[#66BB6A]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      {t("description_notes")}
                    </Label>
                    <Textarea
                      value={record.description}
                      onChange={(e) =>
                        updateContactRecord(
                          record.id,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder={t("description_notes_placeholder") as string}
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

export default ContactInfo;
