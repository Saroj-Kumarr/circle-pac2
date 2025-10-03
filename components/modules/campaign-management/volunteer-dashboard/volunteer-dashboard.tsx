"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  Calendar,
  Check,
  Clock,
  UserPlus,
  Download,
  Filter,
  Mail,
  MapPin,
  Phone,
  Search,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";

import { t } from "i18next";

// Volunteer type interface
interface Volunteer {
  _id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  status: string;
  tasks: string[];
  task_assigned: boolean;
  mla_id: string;
  createdAt: string;
  updatedAt: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  tasks: string[];
  task_assigned: boolean;
}

export function VolunteerDashboard() {
  const { toast } = useToast();
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isAddVolunteerOpen, setIsAddVolunteerOpen] = useState(false);
  const [isEditVolunteerOpen, setIsEditVolunteerOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(
    null
  );
  const [deleteVolunteerId, setDeleteVolunteerId] = useState<string | null>(
    null
  );
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    status: "active",
    tasks: [],
    task_assigned: false,
  });
  const [taskInput, setTaskInput] = useState("");

  // Get mla_id from localStorage
  const getMlaId = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("user_id") || "";
    }
    return "";
  };

  // Fetch volunteers
  const fetchVolunteers = async () => {
    setIsLoading(true);
    try {
      const mlaId = getMlaId();
      const response = await fetch(
        `https://cpac.marketsverse.com/mla/v1/get/volunteers?mla_id=${mlaId}`
      );
      const data = await response.json();

      if (data.success) {
        setVolunteers(data.data);
        toast({
          title: t("vd.toast_success"),
          description: t("vd.toast_loaded", { count: data.count }),
        });
      } else {
        throw new Error("Failed to fetch volunteers");
      }
    } catch (error) {
      toast({
        title: t("vd.toast_error"),
        description: t("vd.toast_fetch_failed"),
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Create volunteer
  const createVolunteer = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: t("vd.toast_validation_title"),
        description: t("vd.toast_validation_desc"),
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const mlaId = getMlaId();
      const response = await fetch(
        "https://cpac.marketsverse.com/mla/v1/create/volunteer",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, mla_id: mlaId }),
        }
      );
      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: t("vd.toast_success"),
          description: t("vd.toast_created"),
        });
        setIsAddVolunteerOpen(false);
        resetForm();
        fetchVolunteers();
      } else {
        throw new Error(data.message || t("vd.toast_create_failed"));
      }
    } catch (error) {
      toast({
        title: t("vd.toast_error"),
        description:
          error instanceof Error ? error.message : t("vd.toast_add_failed"),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update volunteer
  const updateVolunteer = async () => {
    if (
      !selectedVolunteer ||
      !formData.name ||
      !formData.email ||
      !formData.phone
    ) {
      toast({
        title: t("vd.toast_validation_title"),
        description: t("vd.toast_validation_desc"),
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://cpac.marketsverse.com/mla/v1/update/volunteer/${selectedVolunteer._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: t("vd.toast_success"),
          description: t("vd.toast_updated"),
        });
        setIsEditVolunteerOpen(false);
        setSelectedVolunteer(null);
        resetForm();
        fetchVolunteers();
      } else {
        throw new Error(data.message || t("vd.toast_update_failed"));
      }
    } catch (error) {
      toast({
        title: t("vd.toast_error"),
        description:
          error instanceof Error ? error.message : t("vd.toast_update_failed"),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete volunteer
  const deleteVolunteer = async () => {
    if (!deleteVolunteerId) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://cpac.marketsverse.com/mla/v1/delete/volunteer/${deleteVolunteerId}`,
        { method: "DELETE" }
      );
      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: t("vd.toast_success"),
          description: t("vd.toast_deleted"),
        });
        setIsDeleteDialogOpen(false);
        setDeleteVolunteerId(null);
        fetchVolunteers();
      } else {
        throw new Error(data.message || t("vd.toast_delete_failed"));
      }
    } catch (error) {
      toast({
        title: t("vd.toast_error"),
        description:
          error instanceof Error ? error.message : t("vd.toast_delete_failed"),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle edit click
  const handleEditClick = (volunteer: Volunteer) => {
    setSelectedVolunteer(volunteer);
    setFormData({
      name: volunteer.name,
      email: volunteer.email,
      phone: volunteer.phone,
      address: volunteer.address,
      status: volunteer.status,
      tasks: volunteer.tasks,
      task_assigned: volunteer.task_assigned,
    });
    setIsEditVolunteerOpen(true);
  };

  // Handle delete click
  const handleDeleteClick = (volunteerId: string) => {
    setDeleteVolunteerId(volunteerId);
    setIsDeleteDialogOpen(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      status: "active",
      tasks: [],
      task_assigned: false,
    });
    setTaskInput("");
  };

  // Handle form input change
  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Add task to form
  const addTask = () => {
    if (taskInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        tasks: [...prev.tasks, taskInput.trim()],
        task_assigned: true,
      }));
      setTaskInput("");
    }
  };

  // Remove task from form
  const removeTask = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((_, i) => i !== index),
      task_assigned: prev.tasks.length > 1,
    }));
  };

  // Filter volunteers
  const filteredVolunteers = volunteers.filter((volunteer) => {
    const matchesSearch =
      volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      volunteer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      volunteer.phone.includes(searchTerm);

    const matchesStatus =
      selectedStatus === "all" || volunteer.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Fetch volunteers on mount
  useEffect(() => {
    fetchVolunteers();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            {t("vd.header_title")}
          </h2>
          <p className="text-muted-foreground">{t("vd.header_subtitle")}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={fetchVolunteers}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Download className="mr-2 h-4 w-4" />
            )}
            {t("vd.refresh")}
          </Button>
          <Dialog
            open={isAddVolunteerOpen}
            onOpenChange={(open) => {
              setIsAddVolunteerOpen(open);
              if (!open) resetForm();
            }}
          >
            <DialogTrigger asChild>
              <Button className="bg-[#4CAF50] hover:bg-[#45A049] text-white">
                <UserPlus className="mr-2 h-4 w-4" />
                {t("vd.add_volunteer_btn")}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t("vd.dialog_add_title")}</DialogTitle>
                <DialogDescription>{t("vd.dialog_add_desc")}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    {t("vd.label_full_name")}{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="name"
                    placeholder={t("vd.ph_full_name")}
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {t("vd.label_email")}{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t("vd.ph_email")}
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    {t("vd.label_phone")}{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="phone"
                    placeholder={t("vd.ph_phone")}
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="address" className="text-sm font-medium">
                    {t("vd.label_address")}
                  </label>
                  <Input
                    id="address"
                    placeholder={t("vd.ph_address")}
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="status" className="text-sm font-medium">
                    {t("vd.label_status")}
                  </label>
                  <select
                    id="status"
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={formData.status}
                    onChange={(e) =>
                      handleInputChange("status", e.target.value)
                    }
                  >
                    <option value="active">{t("vd.status_active")}</option>
                    <option value="inactive">{t("vd.status_inactive")}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="tasks" className="text-sm font-medium">
                    {t("vd.label_tasks")}
                  </label>
                  <div className="flex gap-2">
                    <Input
                      id="tasks"
                      placeholder={t("vd.ph_tasks")}
                      value={taskInput}
                      onChange={(e) => setTaskInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addTask()}
                    />
                    <Button type="button" onClick={addTask} variant="outline">
                      {t("vd.add")}
                    </Button>
                  </div>
                  {formData.tasks.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.tasks.map((task, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer"
                          onClick={() => removeTask(index)}
                        >
                          {task} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsAddVolunteerOpen(false)}
                  disabled={isSubmitting}
                >
                  {t("vd.cancel")}
                </Button>
                <Button
                  className="bg-[#4CAF50] hover:bg-[#45A049] text-white"
                  onClick={createVolunteer}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("vd.adding")}
                    </>
                  ) : (
                    t("vd.add_volunteer_submit")
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid grid-cols-4 w-full md:w-auto">
          <TabsTrigger value="all" onClick={() => setSelectedStatus("all")}>
            {t("vd.tab_all", { count: volunteers.length })}
          </TabsTrigger>
          <TabsTrigger
            value="active"
            onClick={() => setSelectedStatus("active")}
          >
            {t("vd.tab_active", {
              count: volunteers.filter((v) => v.status === "active").length,
            })}
          </TabsTrigger>
          <TabsTrigger
            value="inactive"
            onClick={() => setSelectedStatus("inactive")}
          >
            {t("vd.tab_inactive", {
              count: volunteers.filter((v) => v.status === "inactive").length,
            })}
          </TabsTrigger>
          <TabsTrigger value="tasks">{t("vd.tab_tasks")}</TabsTrigger>
        </TabsList>

        {/* Search */}
        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("vd.search_ph")}
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* All Volunteers Tab */}
        <TabsContent value="all" className="mt-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{t("vd.all_title")}</CardTitle>
              <CardDescription>{t("vd.all_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : filteredVolunteers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {t("vd.no_volunteers")}
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("vd.table_name")}</TableHead>
                        <TableHead>{t("vd.table_contact")}</TableHead>
                        <TableHead>{t("vd.table_address")}</TableHead>
                        <TableHead>{t("vd.table_status")}</TableHead>
                        <TableHead>{t("vd.table_tasks")}</TableHead>
                        <TableHead className="text-right">
                          {t("vd.table_actions")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVolunteers.map((volunteer) => (
                        <TableRow key={volunteer._id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  {volunteer.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{volunteer.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {t("vd.since_date", {
                                    date: new Date(
                                      volunteer.createdAt
                                    ).toLocaleDateString(),
                                  })}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">
                                  {volunteer.email}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">
                                  {volunteer.phone}
                                </span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>{volunteer.address}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                volunteer.status === "active"
                                  ? "default"
                                  : "secondary"
                              }
                              className={
                                volunteer.status === "active"
                                  ? "bg-green-500"
                                  : ""
                              }
                            >
                              {volunteer.status === "active"
                                ? t("vd.status_active")
                                : t("vd.status_inactive")}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                              {volunteer.tasks.length > 0 ? (
                                volunteer.tasks.map((task, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {task}
                                  </Badge>
                                ))
                              ) : (
                                <span className="text-sm text-muted-foreground">
                                  {t("vd.no_tasks")}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditClick(volunteer)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteClick(volunteer._id)}
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Active Volunteers Tab */}
        <TabsContent value="active" className="mt-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{t("vd.active_title")}</CardTitle>
              <CardDescription>{t("vd.active_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : filteredVolunteers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {t("vd.no_active")}
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("vd.table_name")}</TableHead>
                        <TableHead>{t("vd.table_contact")}</TableHead>
                        <TableHead>{t("vd.table_address")}</TableHead>
                        <TableHead>{t("vd.table_tasks")}</TableHead>
                        <TableHead className="text-right">
                          {t("vd.table_actions")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVolunteers.map((volunteer) => (
                        <TableRow key={volunteer._id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  {volunteer.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{volunteer.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {t("vd.since_date", {
                                    date: new Date(
                                      volunteer.createdAt
                                    ).toLocaleDateString(),
                                  })}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">
                                  {volunteer.email}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">
                                  {volunteer.phone}
                                </span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>{volunteer.address}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                              {volunteer.tasks.length > 0 ? (
                                volunteer.tasks.map((task, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {task}
                                  </Badge>
                                ))
                              ) : (
                                <span className="text-sm text-muted-foreground">
                                  {t("vd.no_tasks")}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditClick(volunteer)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteClick(volunteer._id)}
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Inactive Volunteers Tab */}
        <TabsContent value="inactive" className="mt-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{t("vd.inactive_title")}</CardTitle>
              <CardDescription>{t("vd.inactive_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : filteredVolunteers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {t("vd.no_inactive")}
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("vd.table_name")}</TableHead>
                        <TableHead>{t("vd.table_contact")}</TableHead>
                        <TableHead>{t("vd.table_address")}</TableHead>
                        <TableHead>{t("vd.table_tasks")}</TableHead>
                        <TableHead className="text-right">
                          {t("vd.table_actions")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVolunteers.map((volunteer) => (
                        <TableRow key={volunteer._id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  {volunteer.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{volunteer.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {t("vd.since_date", {
                                    date: new Date(
                                      volunteer.createdAt
                                    ).toLocaleDateString(),
                                  })}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">
                                  {volunteer.email}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm">
                                  {volunteer.phone}
                                </span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>{volunteer.address}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                              {volunteer.tasks.length > 0 ? (
                                volunteer.tasks.map((task, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {task}
                                  </Badge>
                                ))
                              ) : (
                                <span className="text-sm text-muted-foreground">
                                  {t("vd.no_tasks")}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditClick(volunteer)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteClick(volunteer._id)}
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tasks Tab */}
        <TabsContent value="tasks" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t("vd.tasks_title")}</CardTitle>
              <CardDescription>{t("vd.tasks_desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {volunteers
                  .filter((v) => v.tasks.length > 0)
                  .map((volunteer) => (
                    <div key={volunteer._id} className="rounded-md border p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>
                                {volunteer.name.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-medium">{volunteer.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {t("vd.tasks_count", {
                                  count: volunteer.tasks.length,
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {volunteer.tasks.map((task, index) => (
                              <Badge key={index} variant="secondary">
                                {task}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                {volunteers.filter((v) => v.tasks.length > 0).length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    {t("vd.no_tasks_assigned")}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Volunteer Dialog */}
      <Dialog
        open={isEditVolunteerOpen}
        onOpenChange={(open) => {
          setIsEditVolunteerOpen(open);
          if (!open) {
            setSelectedVolunteer(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("vd.dialog_edit_title")}</DialogTitle>
            <DialogDescription>{t("vd.dialog_edit_desc")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <label htmlFor="edit-name" className="text-sm font-medium">
                {t("vd.label_full_name")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <Input
                id="edit-name"
                placeholder={t("vd.ph_full_name")}
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-email" className="text-sm font-medium">
                {t("vd.label_email")} <span className="text-red-500">*</span>
              </label>
              <Input
                id="edit-email"
                type="email"
                placeholder={t("vd.ph_email")}
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-phone" className="text-sm font-medium">
                {t("vd.label_phone")} <span className="text-red-500">*</span>
              </label>
              <Input
                id="edit-phone"
                placeholder={t("vd.ph_phone")}
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-address" className="text-sm font-medium">
                {t("vd.label_address")}
              </label>
              <Input
                id="edit-address"
                placeholder={t("vd.ph_address")}
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-status" className="text-sm font-medium">
                {t("vd.label_status")}
              </label>
              <select
                id="edit-status"
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                value={formData.status}
                onChange={(e) => handleInputChange("status", e.target.value)}
              >
                <option value="active">{t("vd.status_active")}</option>
                <option value="inactive">{t("vd.status_inactive")}</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-tasks" className="text-sm font-medium">
                {t("vd.label_tasks")}
              </label>
              <div className="flex gap-2">
                <Input
                  id="edit-tasks"
                  placeholder={t("vd.ph_tasks")}
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addTask()}
                />
                <Button type="button" onClick={addTask} variant="outline">
                  {t("vd.add")}
                </Button>
              </div>
              {formData.tasks.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tasks.map((task, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer"
                      onClick={() => removeTask(index)}
                    >
                      {task} ×
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setIsEditVolunteerOpen(false)}
              disabled={isSubmitting}
            >
              {t("vd.cancel")}
            </Button>
            <Button
              className="bg-[#66BB6A] hover:bg-[#57A05A] text-white"
              onClick={updateVolunteer}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("vd.updating")}
                </>
              ) : (
                t("vd.update_volunteer")
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("vd.delete_confirm_title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("vd.delete_confirm_desc")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>
              {t("vd.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteVolunteer}
              disabled={isSubmitting}
              className="bg-red-500 hover:bg-red-600"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("vd.deleting")}
                </>
              ) : (
                t("vd.delete")
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
