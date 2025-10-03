"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

import type { Mla } from "@/lib/nirnayAdminApi";

/* ------------------------ Validation Schemas ------------------------ */

const currentYear = new Date().getFullYear();

const AddressSchema = z.object({
  address_line1: z.string().min(1, "Address line 1 is required"),
  address_line2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z
    .string()
    .min(4, "Pincode must be at least 4 characters")
    .max(10, "Pincode seems too long"),
  country: z.string().min(1, "Country is required"),
  ward: z.string().optional(),
  booth: z.string().optional(),
});

const EducationSchema = z
  .object({
    institution: z.string().min(1, "Institution is required"),
    degree: z.string().min(1, "Degree is required"),
    fieldOfStudy: z.string().min(1, "Field of study is required"),
    startYear: z.coerce
      .number()
      .int()
      .min(1900)
      .max(currentYear, "Start year cannot be in the future"),
    endYear: z.coerce
      .number()
      .int()
      .min(1900)
      .max(currentYear, "End year cannot be in the future"),
  })
  .refine((v) => v.endYear >= v.startYear, {
    message: "End year must be ≥ start year",
    path: ["endYear"],
  });

const CareerSchema = z
  .object({
    position: z.string().min(1, "Position is required"),
    constituency: z.string().min(1, "Constituency is required"),
    startYear: z.coerce.number().int().min(1900).max(currentYear),
    endYear: z.coerce.number().int().min(1900).max(currentYear).optional(),
  })
  .refine((v) => !v.endYear || v.endYear >= v.startYear, {
    message: "End year must be ≥ start year",
    path: ["endYear"],
  });

const SocialSchema = z.object({
  platform: z.string().min(1, "Platform is required"),
  url: z.string().url("Enter a valid URL"),
});

const CurrentPosSchema = z.object({
  constituency: z.string().min(1, "Current constituency is required"),
  state: z.string().min(1, "Current state is required"),
  electedYear: z.coerce
    .number()
    .int()
    .min(1900)
    .max(currentYear, "Elected year cannot be in the future"),
  isIncumbent: z.boolean(),
});

const PhoneRegex = /^[0-9+\-\s()]{8,20}$/;

const schema = z.object({
  mla_name: z.string().min(2, "Name is required"),
  mla_email: z.string().email("Valid email is required"),
  mla_phone: z.string().regex(PhoneRegex, "Enter a valid phone number"),
  mla_age: z.coerce.number().int().min(18).max(100).optional(),
  mla_gender: z.enum(["Male", "Female", "Other"]).optional(),
  mla_partyAffiliation: z.string().optional(),
  mla_maritalStatus: z.string().optional(),
  mla_bio: z.string().max(2000, "Bio is too long").optional(),

  mla_address: AddressSchema,
  mla_address_history: z.array(AddressSchema).optional(),
  mla_education_history: z.array(EducationSchema).optional(),
  mla_current_position: CurrentPosSchema.optional(),
  mla_political_career: z.array(CareerSchema).optional(),
  mla_social_links: z.array(SocialSchema).optional(),

  mla_status: z.enum(["active", "inactive"]).optional(),
});

export type MlaFormValues = z.infer<typeof schema>;

/* ----------------------------- Component ---------------------------- */

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: MlaFormValues) => Promise<void>;
  initial?: Mla | null;
  loading?: boolean;
};

export default function MlaFormModal({
  open,
  onClose,
  onSubmit,
  initial,
  loading,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<MlaFormValues>({
    resolver: zodResolver(schema),
    defaultValues: initial || {
      mla_name: "",
      mla_email: "",
      mla_phone: "",
      mla_age: undefined,
      mla_gender: "Male",
      mla_partyAffiliation: "",
      mla_maritalStatus: "",
      mla_bio: "",
      mla_status: "active",
      mla_address: {
        address_line1: "",
        address_line2: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
        ward: "",
        booth: "",
      },
      mla_address_history: [],
      mla_education_history: [],
      mla_current_position: {
        constituency: "",
        state: "",
        electedYear: currentYear,
        isIncumbent: true,
      },
      mla_political_career: [],
      mla_social_links: [],
    },
  });

  // Controlled selects
  const gender = watch("mla_gender") ?? "Male";
  const partyAff = watch("mla_partyAffiliation") ?? "Independent";
  const marital = watch("mla_maritalStatus") ?? "Single";
  const status = watch("mla_status") ?? "active";
  const isIncumbent = watch("mla_current_position.isIncumbent");
  const incumbentStr = String(isIncumbent ?? true); // "true" | "false"

  // Dynamic lists
  const addressHist = useFieldArray({ control, name: "mla_address_history" });
  const eduHist = useFieldArray({ control, name: "mla_education_history" });
  const career = useFieldArray({ control, name: "mla_political_career" });
  const socials = useFieldArray({ control, name: "mla_social_links" });

  // Controlled tabs (keeps clicks from submitting form)
  const [tab, setTab] = useState<
    "profile" | "address" | "education" | "career" | "social"
  >("profile");

  useEffect(() => {
    if (open) {
      reset(
        initial || {
          mla_name: "",
          mla_email: "",
          mla_phone: "",
          mla_gender: "Male",
          mla_status: "active",
          mla_address: {
            address_line1: "",
            address_line2: "",
            city: "",
            state: "",
            pincode: "",
            country: "India",
            ward: "",
            booth: "",
          },
          mla_address_history: [],
          mla_education_history: [],
          mla_current_position: {
            constituency: "",
            state: "",
            electedYear: currentYear,
            isIncumbent: true,
          },
          mla_political_career: [],
          mla_social_links: [],
        }
      );
      setTab("profile");
    }
  }, [open, initial, reset]);

  async function submit(values: MlaFormValues) {
    await onSubmit(values);
    toast.success("Saved successfully");
  }

  function onInvalid() {
    const first = findFirstError(errors);
    if (first) toast.error(first);
  }

  const title = initial?._id ? "Edit MLA" : "Add MLA";

  return (
    <Dialog open={open} onOpenChange={(v) => (!v ? onClose() : null)}>
      <DialogContent className="max-w-5xl p-0">
        <DialogHeader className="px-4 pt-4">
          <DialogTitle className="text-base">{title}</DialogTitle>
          <DialogDescription className="text-xs">
            Manage MLA profile, address and history.
          </DialogDescription>
        </DialogHeader>

        <Separator className="" />

        {/* Tabs header */}
        <div className="px-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
            <TabsList className="grid grid-cols-5">
              <TabsTrigger value="profile" asChild>
                <button type="button">Profile</button>
              </TabsTrigger>
              <TabsTrigger value="address" asChild>
                <button type="button">Address</button>
              </TabsTrigger>
              <TabsTrigger value="education" asChild>
                <button type="button">Education</button>
              </TabsTrigger>
              <TabsTrigger value="career" asChild>
                <button type="button">Career</button>
              </TabsTrigger>
              <TabsTrigger value="social" asChild>
                <button type="button">Social</button>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <form
          onSubmit={handleSubmit(submit, onInvalid)}
          className="space-y-6 px-6 pb-6 pt-4"
        >
          <ScrollArea className="max-h-[50vh] overflow-y-auto">
            <>
              {/* PROFILE */}
              {tab === "profile" && (
                <Card className="p-6 space-y-6">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 md:col-span-6">
                      <Field
                        label="Name *"
                        reg="mla_name"
                        register={register}
                        err={errors.mla_name?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Label>Marital Status</Label>
                      <Select
                        value={marital}
                        onValueChange={(v) =>
                          setValue("mla_maritalStatus", v as any)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Single">Single</SelectItem>
                          <SelectItem value="Married">Married</SelectItem>
                          <SelectItem value="Widowed">Widowed</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormErr msg={errors.mla_maritalStatus?.message} />
                    </div>

                    <div className="col-span-12 md:col-span-6">
                      <Field
                        label="Email *"
                        reg="mla_email"
                        register={register}
                        err={errors.mla_email?.message}
                        type="email"
                      />
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Field
                        label="Phone *"
                        reg="mla_phone"
                        register={register}
                        err={errors.mla_phone?.message}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-3">
                      <Field
                        label="Age"
                        reg="mla_age"
                        register={register}
                        type="number"
                        err={errors.mla_age?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <Label>Gender</Label>
                      <Select
                        value={gender}
                        onValueChange={(v) => setValue("mla_gender", v as any)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormErr msg={errors.mla_gender?.message} />
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Label>Party Affiliation</Label>
                      <Select
                        value={partyAff}
                        onValueChange={(v) =>
                          setValue("mla_partyAffiliation", v as any)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Independent">
                            Independent
                          </SelectItem>
                          <SelectItem value="Democratic">Democratic</SelectItem>
                          <SelectItem value="Republican">Republican</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormErr msg={errors.mla_partyAffiliation?.message} />
                    </div>

                    <div className="col-span-12">
                      <Label>Bio</Label>
                      <Textarea rows={4} {...register("mla_bio")} />
                      <FormErr msg={errors.mla_bio?.message} />
                    </div>

                    <div className="col-span-12">
                      <Label>Status</Label>
                      <Select
                        value={status}
                        onValueChange={(v) => setValue("mla_status", v as any)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 font-medium">
                      Current Position
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Field
                        label="Constituency"
                        reg="mla_current_position.constituency"
                        register={register}
                        err={errors.mla_current_position?.constituency?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Field
                        label="State"
                        reg="mla_current_position.state"
                        register={register}
                        err={errors.mla_current_position?.state?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-2">
                      <Field
                        label="Elected Year"
                        type="number"
                        reg="mla_current_position.electedYear"
                        register={register}
                        err={errors.mla_current_position?.electedYear?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-2">
                      <Label>Incumbent</Label>
                      <Select
                        value={incumbentStr}
                        onValueChange={(v) =>
                          setValue(
                            "mla_current_position.isIncumbent",
                            v === "true"
                          )
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Yes</SelectItem>
                          <SelectItem value="false">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Card>
              )}

              {/* ADDRESS */}
              {tab === "address" && (
                <Card className="p-6 space-y-6">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 font-medium">
                      Primary Address
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Field
                        label="Address 1 *"
                        reg="mla_address.address_line1"
                        register={register}
                        err={errors.mla_address?.address_line1?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Field
                        label="Address 2"
                        reg="mla_address.address_line2"
                        register={register}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Field
                        label="City *"
                        reg="mla_address.city"
                        register={register}
                        err={errors.mla_address?.city?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Field
                        label="State *"
                        reg="mla_address.state"
                        register={register}
                        err={errors.mla_address?.state?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Field
                        label="Pincode *"
                        reg="mla_address.pincode"
                        register={register}
                        err={errors.mla_address?.pincode?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Field
                        label="Country *"
                        reg="mla_address.country"
                        register={register}
                        err={errors.mla_address?.country?.message}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <Field
                        label="Ward"
                        reg="mla_address.ward"
                        register={register}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <Field
                        label="Booth"
                        reg="mla_address.booth"
                        register={register}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="font-medium">Address History</div>
                    <IconButton
                      label="Add Address"
                      icon={<Plus className="h-4 w-4" />}
                      onClick={() =>
                        addressHist.append({
                          address_line1: "",
                          address_line2: "",
                          city: "",
                          state: "",
                          pincode: "",
                          country: "India",
                          ward: "",
                          booth: "",
                        })
                      }
                    />
                  </div>

                  <div className="space-y-3">
                    {addressHist.fields.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        No previous addresses.
                      </p>
                    )}
                    {addressHist.fields.map((f, idx) => (
                      <Card key={f.id} className="p-4">
                        <div className="grid grid-cols-12 gap-3">
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              placeholder="Address 1"
                              {...register(
                                `mla_address_history.${idx}.address_line1` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              placeholder="Address 2"
                              {...register(
                                `mla_address_history.${idx}.address_line2` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="City"
                              {...register(
                                `mla_address_history.${idx}.city` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="State"
                              {...register(
                                `mla_address_history.${idx}.state` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="Pincode"
                              {...register(
                                `mla_address_history.${idx}.pincode` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="Country"
                              {...register(
                                `mla_address_history.${idx}.country` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="Ward"
                              {...register(
                                `mla_address_history.${idx}.ward` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="Booth"
                              {...register(
                                `mla_address_history.${idx}.booth` as const
                              )}
                            />
                          </div>

                          <div className="col-span-12 flex justify-end">
                            <IconButton
                              tone="destructive"
                              label=""
                              icon={<Trash2 className="h-4 w-4" />}
                              onClick={() => addressHist.remove(idx)}
                            />
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              )}

              {/* EDUCATION */}
              {tab === "education" && (
                <Card className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">Education History</div>
                    <IconButton
                      label="Add Education"
                      icon={<Plus className="h-4 w-4" />}
                      onClick={() =>
                        eduHist.append({
                          institution: "",
                          degree: "",
                          fieldOfStudy: "",
                          startYear: 2000,
                          endYear: 2004,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-3">
                    {eduHist.fields.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        No entries.
                      </p>
                    )}
                    {eduHist.fields.map((f, idx) => (
                      <Card key={f.id} className="p-4">
                        <div className="grid grid-cols-12 gap-3">
                          <div className="col-span-12 md:col-span-4">
                            <Input
                              placeholder="Institution"
                              {...register(
                                `mla_education_history.${idx}.institution` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="Degree"
                              {...register(
                                `mla_education_history.${idx}.degree` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-3">
                            <Input
                              placeholder="Field of Study"
                              {...register(
                                `mla_education_history.${idx}.fieldOfStudy` as const
                              )}
                            />
                          </div>
                          <div className="col-span-6 md:col-span-1">
                            <Input
                              type="number"
                              placeholder="Start"
                              {...register(
                                `mla_education_history.${idx}.startYear` as const
                              )}
                            />
                          </div>
                          <div className="col-span-6 md:col-span-1">
                            <Input
                              type="number"
                              placeholder="End"
                              {...register(
                                `mla_education_history.${idx}.endYear` as const
                              )}
                            />
                          </div>

                          <div className="col-span-12 flex justify-end">
                            <IconButton
                              tone="destructive"
                              label=""
                              icon={<Trash2 className="h-4 w-4" />}
                              onClick={() => eduHist.remove(idx)}
                            />
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              )}

              {/* CAREER */}
              {tab === "career" && (
                <Card className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">Political Career</div>
                    <IconButton
                      label="Add Position"
                      icon={<Plus className="h-4 w-4" />}
                      onClick={() =>
                        career.append({
                          position: "",
                          constituency: "",
                          startYear: 2005,
                          endYear: undefined,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-3">
                    {career.fields.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        No entries.
                      </p>
                    )}
                    {career.fields.map((f, idx) => (
                      <Card key={f.id} className="p-4">
                        <div className="grid grid-cols-12 gap-3">
                          <div className="col-span-12 md:col-span-4">
                            <Input
                              placeholder="Position"
                              {...register(
                                `mla_political_career.${idx}.position` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-4">
                            <Input
                              placeholder="Constituency"
                              {...register(
                                `mla_political_career.${idx}.constituency` as const
                              )}
                            />
                          </div>
                          <div className="col-span-6 md:col-span-2">
                            <Input
                              type="number"
                              placeholder="Start"
                              {...register(
                                `mla_political_career.${idx}.startYear` as const
                              )}
                            />
                          </div>
                          <div className="col-span-6 md:col-span-2">
                            <Input
                              type="number"
                              placeholder="End (optional)"
                              {...register(
                                `mla_political_career.${idx}.endYear` as const
                              )}
                            />
                          </div>

                          <div className="col-span-12 flex justify-end">
                            <IconButton
                              tone="destructive"
                              label=""
                              icon={<Trash2 className="h-4 w-4" />}
                              onClick={() => career.remove(idx)}
                            />
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              )}

              {/* SOCIAL */}
              {tab === "social" && (
                <Card className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">Social Links</div>
                    <IconButton
                      label="Add Link"
                      icon={<Plus className="h-4 w-4" />}
                      onClick={() => socials.append({ platform: "", url: "" })}
                    />
                  </div>

                  <div className="space-y-3">
                    {socials.fields.length === 0 && (
                      <p className="text-sm text-muted-foreground">No links.</p>
                    )}
                    {socials.fields.map((f, idx) => (
                      <Card key={f.id} className="p-4">
                        <div className="grid grid-cols-12 gap-3">
                          <div className="col-span-12 md:col-span-4">
                            <Input
                              placeholder="Platform"
                              {...register(
                                `mla_social_links.${idx}.platform` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-7">
                            <Input
                              placeholder="https://..."
                              {...register(
                                `mla_social_links.${idx}.url` as const
                              )}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-1 flex justify-end md:justify-center">
                            <IconButton
                              tone="destructive"
                              label=""
                              icon={<Trash2 className="h-4 w-4" />}
                              onClick={() => socials.remove(idx)}
                            />
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              )}
            </>
          </ScrollArea>
          {/* Footer: Back / Next / Save */}
          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setTab(prevTabLeft(tab))}
              disabled={tab === "profile"}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Back
            </Button>

            {tab !== "social" ? (
              <Button
                type="button"
                variant="secondary"
                onClick={() => setTab(prevTabRight(tab))}
              >
                Next
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                className="bg-[#4CAF50] hover:bg-[#45A049]"
                disabled={isSubmitting || loading}
              >
                {isSubmitting || loading ? "Saving..." : "Save"}
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ----------------------------- UI helpers --------------------------- */

function FormErr({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-xs text-red-500 mt-1">{msg}</p>;
}

function Field({
  label,
  reg,
  register,
  err,
  type = "text",
}: {
  label: string;
  reg: any;
  register: any;
  err?: string;
  type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Input type={type} {...register(reg)} />
      <FormErr msg={err} />
    </div>
  );
}

function IconButton({
  label,
  icon,
  onClick,
  tone = "default",
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  tone?: "default" | "destructive";
}) {
  return (
    <Button
      type="button"
      variant={tone === "destructive" ? "destructive" : "outline"}
      size="sm"
      className="h-8"
      onClick={onClick}
      title={label}
    >
      {icon}
      {label && <span className="ml-2 hidden sm:inline">{label}</span>}
    </Button>
  );
}

function findFirstError(errors: any): string | undefined {
  const stack = [errors];
  while (stack.length) {
    const cur = stack.shift();
    if (!cur) continue;
    if (cur.message) return cur.message as string;
    for (const k of Object.keys(cur)) {
      if (typeof cur[k] === "object") stack.push(cur[k]);
    }
  }
  return undefined;
}

function prevTabRight(tab: string) {
  const order = [
    "profile",
    "address",
    "education",
    "career",
    "social",
  ] as const;
  const i = order.indexOf(tab as any);
  return order[Math.min(order.length - 1, i + 1)] as any;
}
function prevTabLeft(tab: string) {
  const order = [
    "profile",
    "address",
    "education",
    "career",
    "social",
  ] as const;
  const i = order.indexOf(tab as any);
  return order[Math.max(0, i - 1)] as any;
}
