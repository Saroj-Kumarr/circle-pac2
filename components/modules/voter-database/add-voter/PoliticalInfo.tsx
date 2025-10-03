// components/PoliticalInfo.tsx
import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Vote,
  Calendar,
  DollarSign,
  Badge as BadgeIcon,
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

interface VotingRecordInput {
  id: string;
  electionType: string;
  electionName: string;
  date: string;
  status: string;
}

interface EventAttendanceInput {
  id: string;
  eventName: string;
  date: string;
  description: string;
  eventType: string;
}

interface PoliticalDonationInput {
  id: string;
  recipient: string;
  amount: string;
  date: string;
  donationType: string;
}

interface PoliticalInfoData {
  politicalProfile: {
    partyAffiliation: string;
    registrationDate: string;
    votingConsistency: number;
    keyIssues: string[];
  };
  eventAttendance: {
    eventName: string;
    eventDate: string;
    details: string;
  }[];
  politicalDonations: {
    recipient: string;
    amount: number;
    date: string;
  }[];
  voter_voting_history: {
    electionName: string;
    electionDate: string;
    voted: boolean;
  }[];
  voter_event_attendance: {
    eventName: string;
    eventDate: string;
    details: string;
  }[];
  voter_political_donation: {
    recipient: string;
    amount: number;
    date: string;
  }[];
  steps_completed: number;
}

interface PoliticalInfoProps {
  onNext: () => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepNumber: number;
}

const PoliticalInfo: React.FC<PoliticalInfoProps> = ({
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep,
  stepNumber,
}) => {
  const { voterId } = useVoterContext();
  const { t } = useTranslation("common");

  const [formData, setFormData] = useState({
    partyAffiliation: "",
    registrationDate: "",
    votingConsistency: "",
    keyIssues: [] as string[],
    votingHistory: [] as VotingRecordInput[],
    eventAttendance: [] as EventAttendanceInput[],
    politicalDonations: [] as PoliticalDonationInput[],
  });

  const [newIssue, setNewIssue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Values kept in English for backend; labels translated via t()
  const partyOptions = [
    "Independent",
    "Republican",
    "Democratic",
    "Libertarian",
    "Green",
    "Other",
  ] as const;
  const electionTypes = [
    "General Election",
    "Primary Election",
    "State Election",
    "Local Election",
    "Special Election",
    "Referendum",
  ] as const;
  const votingStatuses = [
    "Voted",
    "Did Not Vote",
    "Absentee Vote",
    "Early Vote",
  ] as const;
  const eventTypes = [
    "Town Hall",
    "Policy Forum",
    "Campaign Event",
    "Campaign Rally",
    "Debate",
    "Community Meeting",
    "Fundraiser",
    "Youth Workshop",
    "Other",
  ] as const;
  const issueOptions = [
    "Education",
    "Healthcare",
    "Economy",
    "Environment",
    "Immigration",
    "Defense",
    "Infrastructure",
    "Social Issues",
  ] as const;

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voterId) {
      alert(t("no_voter_id_fill_personal_first"));
      return;
    }

    setIsLoading(true);

    const payload: PoliticalInfoData = {
      politicalProfile: {
        partyAffiliation: formData.partyAffiliation,
        registrationDate: formData.registrationDate || new Date().toISOString(),
        votingConsistency: parseInt(formData.votingConsistency) || 0,
        keyIssues: formData.keyIssues,
      },
      eventAttendance: formData.eventAttendance.map((event) => ({
        eventName: event.eventName,
        eventDate: event.date,
        details: event.description,
      })),
      politicalDonations: formData.politicalDonations.map((donation) => ({
        recipient: donation.recipient,
        amount: parseFloat(donation.amount) || 0,
        date: donation.date,
      })),
      voter_voting_history: formData.votingHistory.map((record) => ({
        electionName: record.electionName,
        electionDate: record.date,
        voted: record.status === "Voted",
      })),
      voter_event_attendance: formData.eventAttendance.map((event) => ({
        eventName: event.eventName,
        eventDate: event.date,
        details: event.description,
      })),
      voter_political_donation: formData.politicalDonations.map((donation) => ({
        recipient: donation.recipient,
        amount: parseFloat(donation.amount) || 0,
        date: donation.date,
      })),
      steps_completed: stepNumber,
    };

    try {
      const response = await fetch(
        `https://cpac.marketsverse.com/admin/v1/update/steps/${voterId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const result = await response.json();
      console.log("✅ Political info updated:", result);
      alert(t("political_saved_success"));
      onNext();
    } catch (error: any) {
      console.error("❌ Error updating political info:", error);
      alert(`${t("political_save_failed")}: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addKeyIssue = () => {
    if (newIssue.trim() && !formData.keyIssues.includes(newIssue.trim())) {
      setFormData((prev) => ({
        ...prev,
        keyIssues: [...prev.keyIssues, newIssue.trim()],
      }));
      setNewIssue("");
    }
  };
  const removeKeyIssue = (issue: string) => {
    setFormData((prev) => ({
      ...prev,
      keyIssues: prev.keyIssues.filter((i) => i !== issue),
    }));
  };

  const addVotingRecord = () => {
    const newRecord: VotingRecordInput = {
      id: Date.now().toString(),
      electionType: "",
      electionName: "",
      date: "",
      status: "",
    };
    setFormData((prev) => ({
      ...prev,
      votingHistory: [...prev.votingHistory, newRecord],
    }));
  };
  const updateVotingRecord = (
    id: string,
    field: keyof VotingRecordInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      votingHistory: prev.votingHistory.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      ),
    }));
  };
  const removeVotingRecord = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      votingHistory: prev.votingHistory.filter((r) => r.id !== id),
    }));
  };

  const addEventAttendance = () => {
    const newEvent: EventAttendanceInput = {
      id: Date.now().toString(),
      eventName: "",
      date: "",
      description: "",
      eventType: "",
    };
    setFormData((prev) => ({
      ...prev,
      eventAttendance: [...prev.eventAttendance, newEvent],
    }));
  };
  const updateEventAttendance = (
    id: string,
    field: keyof EventAttendanceInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      eventAttendance: prev.eventAttendance.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    }));
  };
  const removeEventAttendance = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      eventAttendance: prev.eventAttendance.filter((e) => e.id !== id),
    }));
  };

  const addPoliticalDonation = () => {
    const newDonation: PoliticalDonationInput = {
      id: Date.now().toString(),
      recipient: "",
      amount: "",
      date: "",
      donationType: "",
    };
    setFormData((prev) => ({
      ...prev,
      politicalDonations: [...prev.politicalDonations, newDonation],
    }));
  };
  const updatePoliticalDonation = (
    id: string,
    field: keyof PoliticalDonationInput,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      politicalDonations: prev.politicalDonations.map((d) =>
        d.id === id ? { ...d, [field]: value } : d
      ),
    }));
  };
  const removePoliticalDonation = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      politicalDonations: prev.politicalDonations.filter((d) => d.id !== id),
    }));
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Voted":
        return "bg-green-100 text-green-800 border-green-200";
      case "Did Not Vote":
        return "bg-red-100 text-red-800 border-red-200";
      case "Absentee Vote":
      case "Early Vote":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (!voterId) {
    return (
      <div className="p-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <div className="text-red-600 mb-4">
            <Vote className="w-16 h-16 mx-auto mb-4" />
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
            <Vote className="w-6 h-6 mr-3 text-[#4CAF50]" />
            {t("political_information")}
          </h2>
        </div>

        {/* Political Profile */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
            <BadgeIcon className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("political_profile")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                {t("party_affiliation")}
              </Label>
              <Select
                value={formData.partyAffiliation}
                onValueChange={(value) =>
                  handleInputChange("partyAffiliation", value)
                }
              >
                <SelectTrigger className="focus:border-[#66BB6A] hover:border-gray-400">
                  <SelectValue placeholder={t("select_party")} />
                </SelectTrigger>
                <SelectContent>
                  {partyOptions.map((party) => (
                    <SelectItem key={party} value={party}>
                      {t(`party_${party}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="registrationDate"
                className="text-sm font-medium text-gray-700"
              >
                {t("registration_date")}
              </Label>
              <Input
                id="registrationDate"
                type="date"
                value={formData.registrationDate}
                onChange={(e) =>
                  handleInputChange("registrationDate", e.target.value)
                }
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="votingConsistency"
                className="text-sm font-medium text-gray-700"
              >
                {t("voting_consistency")}
              </Label>
              <Input
                id="votingConsistency"
                type="number"
                min="0"
                max="100"
                value={formData.votingConsistency}
                onChange={(e) =>
                  handleInputChange("votingConsistency", e.target.value)
                }
                placeholder="95"
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              {t("key_issues")}
            </Label>

            <div className="flex gap-2 mb-4">
              <Input
                type="text"
                value={newIssue}
                onChange={(e) => setNewIssue(e.target.value)}
                placeholder={t("add") as string}
                className="focus:border-[#66BB6A] hover:border-gray-400"
              />
              <Button
                type="button"
                onClick={addKeyIssue}
                disabled={!newIssue.trim()}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-1 text-white" />
                {t("add")}
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {issueOptions.map((issue) => (
                <Button
                  key={issue}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (!formData.keyIssues.includes(issue)) {
                      setFormData((prev) => ({
                        ...prev,
                        keyIssues: [...prev.keyIssues, issue],
                      }));
                    }
                  }}
                  className="text-xs hover:border-orange-300"
                >
                  {t(`issue_${issue}`)}
                </Button>
              ))}
            </div>

            {formData.keyIssues.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.keyIssues.map((issue, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-orange-100 text-orange-800 border-orange-200"
                  >
                    {t(`issue_${issue}`, { defaultValue: issue })}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeKeyIssue(issue)}
                      className="ml-1 h-auto p-0 text-[#4CAF50] hover:text-orange-800 hover:bg-transparent"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Voting History */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Vote className="w-5 h-5 mr-2 text-[#4CAF50]" />
              {t("voting_history")}
            </h3>
            <Button
              type="button"
              onClick={addVotingRecord}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_voting_record")}
            </Button>
          </div>

          {formData.votingHistory.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Vote className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_voting_history_added")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_voting_records_hint")}
              </p>
              <Button
                type="button"
                onClick={addVotingRecord}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_voting_record")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.votingHistory.map((record) => (
                <div
                  key={record.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <Vote className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {record.electionName || t("election_name")}
                      </span>
                      {record.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {record.date}
                        </span>
                      )}
                      {record.status && (
                        <Badge
                          variant="secondary"
                          className={`ml-3 ${getStatusBadgeColor(
                            record.status
                          )}`}
                        >
                          {t(`vstatus_${record.status}`, {
                            defaultValue: record.status,
                          })}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeVotingRecord(record.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("election_type")}
                      </Label>
                      <Select
                        value={record.electionType}
                        onValueChange={(value) =>
                          updateVotingRecord(record.id, "electionType", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder={t("select_type")} />
                        </SelectTrigger>
                        <SelectContent>
                          {electionTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {t(`etype_${type}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("election_name")}
                      </Label>
                      <Input
                        type="text"
                        value={record.electionName}
                        onChange={(e) =>
                          updateVotingRecord(
                            record.id,
                            "electionName",
                            e.target.value
                          )
                        }
                        placeholder={t("election_name_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("date")}
                      </Label>
                      <Input
                        type="date"
                        value={record.date}
                        onChange={(e) =>
                          updateVotingRecord(record.id, "date", e.target.value)
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("status")}
                      </Label>
                      <Select
                        value={record.status}
                        onValueChange={(value) =>
                          updateVotingRecord(record.id, "status", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder={t("select_type")} />
                        </SelectTrigger>
                        <SelectContent>
                          {votingStatuses.map((status) => (
                            <SelectItem key={status} value={status}>
                              {t(`vstatus_${status}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event Attendance */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-[#4CAF50]" />
              {t("event_attendance")}
            </h3>
            <Button
              type="button"
              onClick={addEventAttendance}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_event")}
            </Button>
          </div>

          {formData.eventAttendance.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_event_attendance")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_events_hint")}
              </p>
              <Button
                type="button"
                onClick={addEventAttendance}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_event_attendance")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.eventAttendance.map((event) => (
                <div
                  key={event.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {event.eventName || t("event_name")}
                      </span>
                      {event.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {event.date}
                        </span>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEventAttendance(event.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("event_name")}
                      </Label>
                      <Input
                        type="text"
                        value={event.eventName}
                        onChange={(e) =>
                          updateEventAttendance(
                            event.id,
                            "eventName",
                            e.target.value
                          )
                        }
                        placeholder={t("event_name_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("date")}
                      </Label>
                      <Input
                        type="date"
                        value={event.date}
                        onChange={(e) =>
                          updateEventAttendance(
                            event.id,
                            "date",
                            e.target.value
                          )
                        }
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("event_type")}
                      </Label>
                      <Select
                        value={event.eventType}
                        onValueChange={(value) =>
                          updateEventAttendance(event.id, "eventType", value)
                        }
                      >
                        <SelectTrigger className="focus:border-[#66BB6A]">
                          <SelectValue placeholder={t("select_type")} />
                        </SelectTrigger>
                        <SelectContent>
                          {eventTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {t(`evtype_${type}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      {t("description_notes")}
                    </Label>
                    <Textarea
                      value={event.description}
                      onChange={(e) =>
                        updateEventAttendance(
                          event.id,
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

        {/* Political Donations */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-[#4CAF50]" />
              {t("political_donations")}
            </h3>
            <Button
              type="button"
              onClick={addPoliticalDonation}
              variant="outline"
              className="hover:border-orange-300"
            >
              <Plus className="w-4 h-4 mr-2 text-[#4CAF50]" />
              {t("add_donation")}
            </Button>
          </div>

          {formData.politicalDonations.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <DollarSign className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">{t("no_political_donations")}</p>
              <p className="text-sm text-gray-400 mb-4">
                {t("add_donations_hint")}
              </p>
              <Button
                type="button"
                onClick={addPoliticalDonation}
                className="bg-[#4CAF50] hover:bg-[#388E3C]"
              >
                <Plus className="w-4 h-4 mr-2 text-white" />
                {t("add_political_donation")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.politicalDonations.map((donation) => (
                <div
                  key={donation.id}
                  className="p-4 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2 text-[#4CAF50]" />
                      <span className="font-medium text-gray-900">
                        {donation.recipient || t("donation_recipient_fallback")}
                      </span>
                      {donation.date && (
                        <span className="ml-2 text-gray-500 text-sm">
                          {donation.date}
                        </span>
                      )}
                      {donation.amount && (
                        <Badge
                          variant="secondary"
                          className="ml-2 bg-purple-100 text-purple-800"
                        >
                          ${donation.amount}
                        </Badge>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removePoliticalDonation(donation.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("recipient")}
                      </Label>
                      <Input
                        type="text"
                        value={donation.recipient}
                        onChange={(e) =>
                          updatePoliticalDonation(
                            donation.id,
                            "recipient",
                            e.target.value
                          )
                        }
                        placeholder={t("recipient_placeholder") as string}
                        className="focus:border-[#66BB6A]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        {t("amount")}
                      </Label>
                      <Input
                        type="number"
                        value={donation.amount}
                        onChange={(e) =>
                          updatePoliticalDonation(
                            donation.id,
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
                        {t("date")}
                      </Label>
                      <Input
                        type="date"
                        value={donation.date}
                        onChange={(e) =>
                          updatePoliticalDonation(
                            donation.id,
                            "date",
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

        {/* Navigation */}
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

export default PoliticalInfo;
