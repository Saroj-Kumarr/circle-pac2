"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Loader2, Plus, Edit, Trash2, Search } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { t } from "i18next";

/* ----------------------------- Types ----------------------------- */
type Address = {
  street?: string;
  city?: string;
  state?: string;
  pincode?: string;
};

type UnderUser = {
  _id?: string;
  role_id: string; // role _id
  role: string; // role_name (duplicate for API)
  name: string;
  email: string;
  phone: string;
  address?: Address;
  createdAt?: string;
  updatedAt?: string;
};

type Role = {
  _id: string;
  role_name: string;
  role_description?: string;
  senior_id?: string | null;
};

/* ----------------------------- Helpers ----------------------------- */
const API = "https://cpac.marketsverse.com";
const headers = () => {
  const token = localStorage.getItem("cpac_auth_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

/* =============================== Page =============================== */

export default function UsersPage() {
  const [items, setItems] = useState<UnderUser[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");

  // modal state
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<UnderUser | null>(null);

  // delete confirm
  const [openDelete, setOpenDelete] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchAll() {
    try {
      setLoading(true);
      // roles
      const r = await fetch(`${API}/mla/v1/get/all/roles`, {
        headers: headers(),
      });
      const rjson = await r.json();
      const rolesList: Role[] = Array.isArray(rjson)
        ? rjson
        : rjson?.data || [];
      setRoles(rolesList);

      // users
      const u = await fetch(`${API}/mla/v1/get/all/under_users`, {
        method: "POST",
        headers: headers(),
      });
      const ujson = await u.json();
      const list: UnderUser[] = Array.isArray(ujson)
        ? ujson
        : ujson?.data || [];
      setItems(list);
    } catch (e: any) {
      toast.error(e?.message || t("users.toast.load_failed"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAll();
  }, []);

  const filtered = useMemo(() => {
    if (!q.trim()) return items;
    const tquery = q.toLowerCase();
    return items.filter((u) =>
      [
        u.name,
        u.email,
        u.phone,
        u.role,
        u.address?.city,
        u.address?.state,
        u.address?.pincode,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(tquery))
    );
  }, [items, q]);

  function openAdd() {
    setEditing(null);
    setOpenForm(true);
  }
  function openEdit(item: UnderUser) {
    setEditing(item);
    setOpenForm(true);
  }

  async function handleSave(values: UnderUserFormValues) {
    setSaving(true);
    try {
      // Find role name for API duplication
      const roleName =
        roles.find((r) => r._id === values.role_id)?.role_name || values.role;
      const payload: UnderUser = {
        ...values,
        role: roleName,
        address: {
          street: values.address?.street || "",
          city: values.address?.city || "",
          state: values.address?.state || "",
          pincode: values.address?.pincode || "",
        },
      };

      if (editing?._id) {
        const res = await fetch(
          `${API}/mla/v1/update/under_user/${editing._id}`,
          {
            method: "PATCH",
            headers: headers(),
            body: JSON.stringify(payload),
          }
        );
        if (!res.ok) throw new Error("Update failed");
        toast.success(t("users.toast.updated"));
      } else {
        const res = await fetch(`${API}/mla/v1/create/under_user`, {
          method: "POST",
          headers: headers(),
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Create failed");
        toast.success(t("users.toast.created"));
      }
      setOpenForm(false);
      setEditing(null);
      await fetchAll();
    } catch (e: any) {
      toast.error(e?.message || t("users.toast.save_failed"));
    } finally {
      setSaving(false);
    }
  }

  function confirmDelete(id: string) {
    setDeletingId(id);
    setOpenDelete(true);
  }
  async function performDelete() {
    if (!deletingId) return;
    try {
      setSaving(true);
      const res = await fetch(`${API}/mla/v1/delete/under_user/${deletingId}`, {
        method: "DELETE",
        headers: headers(),
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success(t("users.toast.deleted"));
      setOpenDelete(false);
      setDeletingId(null);
      await fetchAll();
    } catch (e: any) {
      toast.error(e?.message || t("users.toast.delete_failed"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header / Actions */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{t("users.title")}</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={fetchAll} disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {t("users.refresh")}
            </Button>
            <Button
              className="bg-primary text-white hover:bg-primary/90"
              onClick={openAdd}
            >
              <Plus className="mr-2 h-4 w-4" />
              {t("users.add_user")}
            </Button>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {t("users.summary.total_users")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">
              {items.length}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {t("users.summary.roles")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xl font-medium">
              {new Set(items.map((i) => i.role)).size}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {t("users.summary.cities")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xl font-medium">
              {new Set(items.map((i) => i.address?.city).filter(Boolean)).size}
            </CardContent>
          </Card>
        </div>

        {/* Search + Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">
              {t("users.directory.title")}
            </CardTitle>
            <div className="relative w-80">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("users.search.placeholder")}
                className="pl-8"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-14 text-muted-foreground">
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                {t("users.loading")}
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-10 text-center text-muted-foreground">
                {t("users.empty")}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("users.table.name")}</TableHead>
                    <TableHead>{t("users.table.role")}</TableHead>
                    <TableHead>{t("users.table.contact")}</TableHead>
                    <TableHead>{t("users.table.location")}</TableHead>
                    <TableHead className="text-right">
                      {t("users.table.actions")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((u) => (
                    <TableRow key={u._id || u.email}>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span>{u.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {u.email}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{u.role}</Badge>
                      </TableCell>
                      <TableCell>{u.phone}</TableCell>
                      <TableCell>
                        {[u.address?.city, u.address?.state, u.address?.pincode]
                          .filter(Boolean)
                          .join(", ")}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEdit(u)}
                          >
                            <Edit className="h-4 w-4 mr-1" />{" "}
                            {t("users.btn.edit")}
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => confirmDelete(u._id!)}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />{" "}
                            {t("users.btn.delete")}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Modal */}
        <UserFormModal
          open={openForm}
          onClose={() => {
            setOpenForm(false);
            setEditing(null);
          }}
          onSubmit={handleSave}
          initial={editing}
          roles={roles}
          loading={saving}
        />

        {/* Delete confirm */}
        <Dialog
          open={openDelete}
          onOpenChange={(v) => (!v ? setOpenDelete(false) : null)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("users.delete.title")}</DialogTitle>
              <DialogDescription>{t("users.delete.desc")}</DialogDescription>
            </DialogHeader>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setOpenDelete(false)}
                disabled={saving}
              >
                {t("users.btn.cancel")}
              </Button>
              <Button
                variant="destructive"
                onClick={performDelete}
                disabled={saving}
              >
                {saving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {t("users.btn.delete")}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}

/* =========================== Form Modal =========================== */

type UnderUserFormValues = {
  role_id: string;
  role: string; // will be overwritten by selected role's name
  name: string;
  email: string;
  phone: string;
  address?: Address;
};

function UserFormModal({
  open,
  onClose,
  onSubmit,
  initial,
  roles,
  loading,
  saving,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: UnderUserFormValues) => Promise<void>;
  initial?: UnderUser | null;
  roles: Role[];
  loading?: boolean;
  saving?: boolean;
}) {
  const [tab, setTab] = useState<"profile" | "address">("profile");
  const [form, setForm] = useState<UnderUserFormValues>({
    role_id: "",
    role: "",
    name: "",
    email: "",
    phone: "",
    address: { street: "", city: "", state: "", pincode: "" },
  });

  useEffect(() => {
    if (open) {
      if (initial?._id) {
        setForm({
          role_id: initial.role_id,
          role: initial.role,
          name: initial.name,
          email: initial.email,
          phone: initial.phone,
          address: {
            street: initial.address?.street || "",
            city: initial.address?.city || "",
            state: initial.address?.state || "",
            pincode: initial.address?.pincode || "",
          },
        });
      } else {
        setForm({
          role_id: "",
          role: "",
          name: "",
          email: "",
          phone: "",
          address: { street: "", city: "", state: "", pincode: "" },
        });
      }
      setTab("profile");
    }
  }, [open, initial]);

  function set<K extends keyof UnderUserFormValues>(
    k: K,
    v: UnderUserFormValues[K]
  ) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    // basic checks
    if (!form.name.trim()) return toast.error(t("users.form.validation.name"));
    if (!form.email.trim())
      return toast.error(t("users.form.validation.email"));
    if (!form.phone.trim())
      return toast.error(t("users.form.validation.phone"));
    if (!form.role_id) return toast.error(t("users.form.validation.role"));

    // set role name from list before submit
    const selectedName =
      roles.find((r) => r._id === form.role_id)?.role_name || "";
    await onSubmit({ ...form, role: selectedName });
  }

  return (
    <Dialog open={open} onOpenChange={(v) => (!v ? onClose() : null)}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {initial?._id
              ? t("users.form.title_edit")
              : t("users.form.title_add")}
          </DialogTitle>
          <DialogDescription>{t("users.form.desc")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
            <TabsList className="grid grid-cols-2">
              <TabsTrigger value="profile" asChild>
                <button type="button">{t("users.form.tabs.profile")}</button>
              </TabsTrigger>
              <TabsTrigger value="address" asChild>
                <button type="button">{t("users.form.tabs.address")}</button>
              </TabsTrigger>
            </TabsList>

            {/* PROFILE */}
            <TabsContent value="profile" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>{t("users.form.role")}</Label>
                  <Select
                    value={form.role_id}
                    onValueChange={(v) => set("role_id", v)}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={t("users.form.role.placeholder")}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((r) => (
                        <SelectItem key={r._id} value={r._id}>
                          {r.role_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>{t("users.form.name")}</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder={t("users.form.name.placeholder")}
                  />
                </div>
                <div>
                  <Label>{t("users.form.phone")}</Label>
                  <Input
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder={t("users.form.phone.placeholder")}
                  />
                </div>
                <div className="col-span-2">
                  <Label>{t("users.form.email")}</Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder={t("users.form.email.placeholder")}
                  />
                </div>
              </div>
            </TabsContent>

            {/* ADDRESS */}
            <TabsContent value="address" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>{t("users.form.street")}</Label>
                  <Input
                    value={form.address?.street || ""}
                    onChange={(e) =>
                      set("address", {
                        ...form.address,
                        street: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>{t("users.form.city")}</Label>
                  <Input
                    value={form.address?.city || ""}
                    onChange={(e) =>
                      set("address", { ...form.address, city: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>{t("users.form.state")}</Label>
                  <Input
                    value={form.address?.state || ""}
                    onChange={(e) =>
                      set("address", { ...form.address, state: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>{t("users.form.pincode")}</Label>
                  <Input
                    value={form.address?.pincode || ""}
                    onChange={(e) =>
                      set("address", {
                        ...form.address,
                        pincode: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading || saving}
            >
              {t("users.btn.cancel")}
            </Button>
            <Button
              className="bg-primary text-white hover:bg-primary/90"
              disabled={loading || saving}
            >
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {t("users.btn.save")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
