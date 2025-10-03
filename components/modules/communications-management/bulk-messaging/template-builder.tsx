"use client";

import { useState } from "react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Copy, Save } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { t } from "i18next";

const TEMPLATE_TYPES = ["Email", "SMS"];

const SAMPLE_TEMPLATES = [
  {
    id: "1",
    name: "Welcome Message",
    type: "SMS",
    content:
      "Hello {first_name}, thank you for your interest in our campaign. Reply STOP to opt out.",
    lastModified: "Apr 28, 2023",
  },
  {
    id: "2",
    name: "Donation Request",
    type: "Email",
    content:
      "Dear {first_name}, our campaign needs your support. Any contribution helps us reach more voters.",
    lastModified: "Apr 25, 2023",
  },
  {
    id: "3",
    name: "Event Reminder",
    type: "SMS",
    content:
      "Reminder: Join us tomorrow at 7PM for our town hall at City Center. We look forward to seeing you!",
    lastModified: "Apr 22, 2023",
  },
  {
    id: "4",
    name: "Volunteer Thank You",
    type: "Email",
    content:
      "Dear {first_name}, thank you for volunteering with our campaign. Your support makes a difference!",
    lastModified: "Apr 20, 2023",
  },
];

export default function TemplateBuilder() {
  const [templates, setTemplates] = useState(SAMPLE_TEMPLATES);
  const [templateName, setTemplateName] = useState("");
  const [templateType, setTemplateType] = useState("SMS");
  const [templateContent, setTemplateContent] = useState("");
  const [editingTemplate, setEditingTemplate] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const handleSaveTemplate = () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    if (editingTemplate) {
      setTemplates(
        templates.map((template) =>
          template.id === editingTemplate
            ? {
                ...template,
                name: templateName,
                type: templateType,
                content: templateContent,
                lastModified: formattedDate,
              }
            : template
        )
      );
      setEditingTemplate(null);
    } else {
      const newTemplate = {
        id: Date.now().toString(),
        name: templateName,
        type: templateType,
        content: templateContent,
        lastModified: formattedDate,
      };
      setTemplates([newTemplate, ...templates]);
    }

    // Reset form
    setTemplateName("");
    setTemplateType("SMS");
    setTemplateContent("");
  };

  const handleEditTemplate = (id: string) => {
    const template = templates.find((t) => t.id === id);
    if (template) {
      setTemplateName(template.name);
      setTemplateType(template.type);
      setTemplateContent(template.content);
      setEditingTemplate(id);
    }
  };

  const handleDeleteTemplate = (id: string) => {
    setTemplates(templates.filter((template) => template.id !== id));
    if (editingTemplate === id) {
      setEditingTemplate(null);
      setTemplateName("");
      setTemplateType("SMS");
      setTemplateContent("");
    }
  };

  const handleDuplicateTemplate = (id: string) => {
    const template = templates.find((t) => t.id === id);
    if (template) {
      const now = new Date();
      const formattedDate = now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const newTemplate = {
        id: Date.now().toString(),
        name: `${template.name} (Copy)`,
        type: template.type,
        content: template.content,
        lastModified: formattedDate,
      };
      setTemplates([newTemplate, ...templates]);
    }
  };

  const previewContent = templateContent
    .replace(/{first_name}/g, "John")
    .replace(/{last_name}/g, "Smith");

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label htmlFor="template-name">{t("tpl_name_label")}</Label>
            <Input
              id="template-name"
              placeholder={t("tpl_name_placeholder")}
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="template-type">{t("tpl_type_label")}</Label>
            <Select value={templateType} onValueChange={setTemplateType}>
              <SelectTrigger id="template-type" className="mt-1">
                <SelectValue placeholder={t("tpl_type_placeholder")} />
              </SelectTrigger>
              <SelectContent>
                {TEMPLATE_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="template-content">{t("tpl_content_label")}</Label>
            <Textarea
              id="template-content"
              placeholder={t("tpl_content_placeholder")}
              value={templateContent}
              onChange={(e) => setTemplateContent(e.target.value)}
              className="min-h-[200px] mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {t("tpl_personalization_hint")}
            </p>
          </div>

          <div className="flex justify-end gap-2">
            {editingTemplate && (
              <Button
                variant="outline"
                onClick={() => {
                  setEditingTemplate(null);
                  setTemplateName("");
                  setTemplateType("SMS");
                  setTemplateContent("");
                }}
              >
                {t("tpl_btn_cancel")}
              </Button>
            )}
            <Button
              onClick={handleSaveTemplate}
              disabled={!templateName || !templateContent}
            >
              <Save className="h-4 w-4 mr-2" />
              {editingTemplate ? t("tpl_btn_update") : t("tpl_btn_save")}
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">{t("tpl_preview_title")}</h3>
            <div className="flex items-center space-x-2">
              <Switch
                id="preview-mode"
                checked={previewMode}
                onCheckedChange={setPreviewMode}
              />
              <Label htmlFor="preview-mode" className="text-sm">
                {t("tpl_preview_toggle")}
              </Label>
            </div>
          </div>

          <div
            className={`border rounded-md p-4 ${
              templateType === "Email" ? "min-h-[300px]" : "min-h-[100px]"
            }`}
          >
            {templateType === "Email" ? (
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <div className="text-sm">
                    <strong>{t("tpl_email_subject")}</strong> {templateName}
                  </div>
                  <div className="text-sm">
                    <strong>{t("tpl_email_to")}</strong>{" "}
                    {previewMode ? "john.smith@example.com" : "{email}"}
                  </div>
                </div>
                <div className="text-sm whitespace-pre-line">
                  {previewMode ? previewContent : templateContent}
                </div>
              </div>
            ) : (
              <div className="bg-gray-100 rounded-lg p-3 text-sm max-w-[80%] whitespace-pre-line">
                {previewMode ? previewContent : templateContent}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-medium">{t("tpl_char_count_title")}</h3>
            <div className="flex items-center justify-between text-sm">
              <span>
                {t("tpl_characters")} {templateContent.length}
              </span>
              {templateType === "SMS" && (
                <span
                  className={
                    templateContent.length > 160
                      ? "text-[#66BB6A]"
                      : "text-green-500"
                  }
                >
                  {templateContent.length > 160
                    ? `${Math.ceil(templateContent.length / 160)} ${t(
                        "tpl_sms_segments_multi"
                      )}`
                    : t("tpl_sms_segments_single")}
                </span>
              )}
            </div>
            {templateType === "SMS" && (
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className={`h-2 rounded-full ${
                    templateContent.length > 320
                      ? "bg-[#66BB6A]"
                      : templateContent.length > 160
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                  style={{
                    width: `${Math.min(100, templateContent.length / 3.2)}%`,
                  }}
                ></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium">{t("tpl_saved_title")}</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setEditingTemplate(null);
              setTemplateName("");
              setTemplateType("SMS");
              setTemplateContent("");
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            {t("tpl_btn_new")}
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("tpl_table_col_name")}</TableHead>
              <TableHead>{t("tpl_table_col_type")}</TableHead>
              <TableHead className="hidden md:table-cell">
                {t("tpl_table_col_preview")}
              </TableHead>
              <TableHead>{t("tpl_table_col_modified")}</TableHead>
              <TableHead>{t("tpl_table_col_actions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates.map((template) => (
              <TableRow key={template.id}>
                <TableCell className="font-medium">{template.name}</TableCell>
                <TableCell>
                  <Badge
                    variant={template.type === "SMS" ? "secondary" : "outline"}
                  >
                    {template.type}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell max-w-[200px] truncate">
                  {template.content}
                </TableCell>
                <TableCell>{template.lastModified}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditTemplate(template.id)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDuplicateTemplate(template.id)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteTemplate(template.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
