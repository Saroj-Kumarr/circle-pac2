"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  listMlas,
  createMla,
  updateMla,
  deleteMla,
  type Mla,
} from "@/lib/nirnayAdminApi";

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
import { Loader2, Plus, Edit, Trash2, Search } from "lucide-react";

// ✅ correct modal path (was "@/components/MlaFormModal")
import MlaFormModal, { type MlaFormValues } from "@/components/MlaFormModal";
import { DashboardLayout } from "@/components/dashboard-layout";

export default function MlaPage() {
  const [items, setItems] = useState<Mla[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  // modal state
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Mla | null>(null);

  // delete confirm
  const [openDelete, setOpenDelete] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function fetchData() {
    try {
      setLoading(true);
      const res = await listMlas();
      setItems(
        Array.isArray(res as any) ? (res as any) : (res as any).data || []
      );
    } catch (e: any) {
      toast.error(e?.message || "Failed to load MLAs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    if (!q.trim()) return items;
    const t = q.toLowerCase();
    return items.filter((m) =>
      [
        m.mla_name,
        m.mla_partyAffiliation,
        m.mla_current_position?.constituency,
        m.mla_email,
        m.mla_phone,
        m.mla_address?.city,
        m.mla_address?.state,
        m.mla_address?.pincode,
        m.mla_status,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(t))
    );
  }, [items, q]);

  function openAdd() {
    setEditing(null);
    setOpenForm(true);
  }
  function openEdit(item: Mla) {
    setEditing(item);
    setOpenForm(true);
  }

  async function handleSave(values: MlaFormValues) {
    setSaving(true);
    try {
      if (editing?._id) {
        await updateMla(editing._id, values);
        toast.success("MLA updated");
      } else {
        await createMla(values as Mla);
        toast.success("MLA created");
      }
      setOpenForm(false);
      setEditing(null);
      await fetchData();
    } catch (e: any) {
      toast.error(e?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  function confirmDelete(id?: string) {
    if (!id) {
      toast.error("Missing record id");
      return;
    }
    setDeletingId(id);
    setOpenDelete(true);
  }

  async function performDelete() {
    if (!deletingId) return;
    try {
      setSaving(true);
      await deleteMla(deletingId);
      toast.success("MLA deleted");
      setOpenDelete(false);
      setDeletingId(null);
      await fetchData();
    } catch (e: any) {
      toast.error(e?.message || "Delete failed");
    } finally {
      setSaving(false);
    }
  }

  // Distinct counts with fallbacks for empty fields
  const partyCount = useMemo(
    () => new Set(items.map((i) => i.mla_partyAffiliation || "—")).size,
    [items]
  );
  const constituencyCount = useMemo(
    () =>
      new Set(items.map((i) => i.mla_current_position?.constituency || "—"))
        .size,
    [items]
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header / Actions */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">MLA</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={fetchData} disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Refresh
            </Button>
            <Button
              className="bg-[#4CAF50] hover:bg-[#45A049] text-white"
              onClick={openAdd}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add MLA
            </Button>
          </div>
        </div>

        {/* Summary bar */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                Total MLAs
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">
              {items.length}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                Parties
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xl font-medium">
              {partyCount}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                Constituencies
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xl font-medium">
              {constituencyCount}
            </CardContent>
          </Card>
        </div>

        {/* Search + Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Directory</CardTitle>
            <div className="relative w-80">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, party, email, phone..."
                className="pl-8"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-16 text-muted-foreground">
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Loading...
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-10 text-center text-muted-foreground">
                No records found.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Party</TableHead>
                    <TableHead>Constituency</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((m) => (
                    <TableRow key={m._id || m.mla_email}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <span>{m.mla_name}</span>
                          <Badge variant="secondary">
                            {m.mla_status || "active"}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {m.mla_email}
                        </div>
                      </TableCell>

                      <TableCell>{m.mla_partyAffiliation || "—"}</TableCell>

                      <TableCell>
                        {m.mla_current_position?.constituency || "—"}
                      </TableCell>

                      <TableCell>
                        <div className="flex flex-col">
                          <span>{m.mla_phone}</span>
                          <span className="text-xs text-muted-foreground">
                            {m.mla_current_position?.state || ""}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        {[
                          m.mla_address?.city,
                          m.mla_address?.state,
                          m.mla_address?.pincode,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEdit(m)}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => confirmDelete(m._id)}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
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
        <MlaFormModal
          open={openForm}
          onClose={() => {
            setOpenForm(false);
            setEditing(null);
          }}
          onSubmit={handleSave}
          initial={editing}
          loading={saving}
        />

        {/* Delete Confirm */}
        <Dialog
          open={openDelete}
          onOpenChange={(v) => (!v ? setOpenDelete(false) : null)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete MLA</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this MLA? This action cannot be
                undone.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setOpenDelete(false)}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={performDelete}
                disabled={saving}
              >
                {saving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                Delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
