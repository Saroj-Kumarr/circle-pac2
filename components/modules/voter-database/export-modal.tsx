"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Download,
  FileSpreadsheet,
  Filter,
  RefreshCw,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";

interface ExportModalProps {
  trigger?: React.ReactNode;
  totalVoters?: number;
  defaultDistrict?: string;
}

interface ExportField {
  key: string;
  labelKey: string;
  descriptionKey?: string;
}

const ExportModal: React.FC<ExportModalProps> = ({
  trigger,
  totalVoters = 0,
  defaultDistrict = "",
}) => {
  const { t } = useTranslation("common");

  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedFields, setSelectedFields] = useState<string[]>([
    "voter_Id",
    "voter_email",
    "voter_fullName",
    "voter_status",
    "voter_phone",
  ]);
  const [exportFormat, setExportFormat] = useState("csv");
  const [filterStatus, setFilterStatus] = useState("Active");
  const [district, setDistrict] = useState(defaultDistrict || "all");

  const availableFields: ExportField[] = [
    { key: "voter_Id", labelKey: "voter_id", descriptionKey: "unique_voter_id" },
    { key: "voter_email", labelKey: "email", descriptionKey: "email_address" },
    { key: "voter_fullName", labelKey: "full_name", descriptionKey: "complete_name" },
    { key: "voter_status", labelKey: "status_label", descriptionKey: "active_inactive_status" },
    { key: "voter_phone", labelKey: "phone", descriptionKey: "contact_number" },
    { key: "voter_address", labelKey: "address", descriptionKey: "complete_address" },
    { key: "voter_wardBooth", labelKey: "ward_booth", descriptionKey: "ward_booth_info" },
    { key: "voter_tags", labelKey: "tags", descriptionKey: "associated_tags" },
    { key: "voter_notes", labelKey: "notes", descriptionKey: "additional_notes" },
    { key: "voter_lastContactedAt", labelKey: "last_contacted", descriptionKey: "last_contact_date" },
    { key: "voter_age", labelKey: "age", descriptionKey: "voter_age" },
    { key: "voter_gender", labelKey: "gender", descriptionKey: "gender_info" },
    { key: "voter_education", labelKey: "education", descriptionKey: "education_details" },
    { key: "voter_profession", labelKey: "profession", descriptionKey: "profession_info" },
  ];

  const statusOptions = ["All", "Active", "Inactive", "Pending"];

  const districtOptions = [
    { value: "all", label: t("all_districts") },
    { value: "bangalore", label: "Bangalore" },
    { value: "chikkamagaluru", label: "Chikkamagaluru" },
    { value: "chitradurga", label: "Chitradurga" },
    { value: "dakshina kannada", label: "Dakshina Kannada" },
    { value: "hassan", label: "Hassan" },
    { value: "kodagu", label: "Kodagu" },
    { value: "kolara", label: "Kolara" },
    { value: "mandya", label: "Mandya" },
    { value: "mysore", label: "Mysore" },
    { value: "shimoga", label: "Shimoga" },
    { value: "tumkuru", label: "Tumkuru" },
  ];

  const handleFieldToggle = (fieldKey: string) => {
    setSelectedFields((prev) =>
      prev.includes(fieldKey)
        ? prev.filter((f) => f !== fieldKey)
        : [...prev, fieldKey]
    );
  };

  const selectAllFields = () => {
    setSelectedFields(availableFields.map((f) => f.key));
  };

  const deselectAllFields = () => {
    setSelectedFields([]);
  };

  const handleExport = async () => {
    if (selectedFields.length === 0) {
      setErrorMessage(t("please_select_field"));
      setExportStatus("error");
      return;
    }

    setIsExporting(true);
    setExportStatus("idle");
    setErrorMessage("");

    try {
      const payload: any = {
        fields: selectedFields,
        format: exportFormat,
        filter: filterStatus === "All" ? {} : { voter_status: filterStatus },
      };

      if (district && district !== "all") {
        payload.district = district;
      }

      const response = await fetch(
        "https://cpac.marketsverse.com/admin/v1/export/voters",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok)
        throw new Error(`Export failed: ${response.status} ${response.statusText}`);

      const result = await response.json();

      if (result.status && result.s3Url) {
        const link = document.createElement("a");
        link.href = result.s3Url;
        link.download =
          result.fileKey?.split("/").pop() || `export_${Date.now()}.csv`;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setExportStatus("success");
        setTimeout(() => {
          setIsOpen(false);
          setExportStatus("idle");
        }, 2000);
      } else {
        throw new Error(result.message || t("export_error"));
      }
    } catch (error: any) {
      setErrorMessage(error.message || t("export_error"));
      setExportStatus("error");
    } finally {
      setIsExporting(false);
    }
  };

  const resetForm = () => {
    setSelectedFields([
      "voter_Id",
      "voter_email",
      "voter_fullName",
      "voter_status",
      "voter_phone",
    ]);
    setExportFormat("csv");
    setFilterStatus("Active");
    setDistrict(defaultDistrict || "all");
    setExportStatus("idle");
    setErrorMessage("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-[#4CAF50] hover:bg-[#388E3C] text-white">
            <Download className="w-4 h-4 mr-2" />
            {t("export_data")}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-xl">
            <FileSpreadsheet className="w-5 h-5 mr-2 text-[#4CAF50]" />
            {t("export_voter_data_karnataka")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Export Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">{t("export_format")}</Label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">{t("csv_format")}</SelectItem>
                  <SelectItem value="excel">{t("excel_format")}</SelectItem>
                  <SelectItem value="json">{t("json_format")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">{t("status_filter")}</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">{t("district_selection")}</Label>
              <Select value={district} onValueChange={setDistrict}>
                <SelectTrigger>
                  <SelectValue placeholder={t("select_district")} />
                </SelectTrigger>
                <SelectContent>
                  {districtOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{t("select_all_districts")}</p>
            </div>
          </div>

          {/* Field Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-[#4CAF50]" />
                <Label className="text-sm font-medium">
                  {t("select_fields_export")}
                </Label>
                <span className="text-xs text-gray-500">
                  ({selectedFields.length} {t("selected_count")})
                </span>
              </div>
              <div className="space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={selectAllFields}
                  className="text-xs"
                >
                  {t("select_all")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={deselectAllFields}
                  className="text-xs"
                >
                  {t("clear_all")}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-64 overflow-y-auto border rounded-lg p-4">
              {availableFields.map((field) => (
                <div key={field.key} className="flex items-start space-x-2">
                  <Checkbox
                    id={field.key}
                    checked={selectedFields.includes(field.key)}
                    onCheckedChange={() => handleFieldToggle(field.key)}
                    className="mt-0.5"
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor={field.key} className="text-sm font-medium cursor-pointer">
                      {t(field.labelKey)}
                    </Label>
                    {field.descriptionKey && (
                      <span className="text-xs text-gray-500">
                        {t(field.descriptionKey)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="space-x-2">
              <Button variant="outline" onClick={resetForm} disabled={isExporting}>
                {t("reset")}
              </Button>
              <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isExporting}>
                {t("cancel")}
              </Button>
            </div>

            <Button
              onClick={handleExport}
              disabled={isExporting || selectedFields.length === 0}
              className="bg-[#4CAF50] hover:bg-[#388E3C] text-white min-w-[120px]"
            >
              {isExporting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  {t("exporting")}
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  {t("export_data")}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExportModal;
