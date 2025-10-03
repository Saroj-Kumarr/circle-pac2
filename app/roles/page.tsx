"use client";

import { useEffect, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
} from "reactflow";
import "reactflow/dist/style.css";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Plus, Edit, Trash2 } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { t } from "i18next";

type Role = {
  _id: string;
  role_name: string;
  role_description: string;
  senior_id?: string;
};

export default function RoleHierarchyPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Role | null>(null);
  const [parentId, setParentId] = useState<string | null>(null);

  async function fetchRoles() {
    setLoading(true);
    try {
      const token = localStorage.getItem("cpac_auth_token"); // or whatever key you used

      const res = await fetch(
        "https://cpac.marketsverse.com/mla/v1/get/all/roles",
        {
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );
      const data = await res.json();
      setRoles(data?.data || []);
    } catch {
      toast.error(t("rh.fetch_failed"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRoles();
  }, []);

  function buildFlowNodes() {
    if (roles.length === 0) return { nodes: [], edges: [] };

    // ---- build adjacency + roots ----
    const byId = new Map(roles.map((r) => [r._id, r]));
    const children = new Map<string, Role[]>();
    roles.forEach((r) => {
      if (r.senior_id) {
        const arr = children.get(r.senior_id) || [];
        arr.push(r);
        children.set(r.senior_id, arr);
      }
    });

    // roots: no senior OR senior not found
    let roots = roles.filter((r) => !r.senior_id || !byId.has(r.senior_id));
    if (roots.length === 0) roots = roles.slice(0); // safety

    // ---- layout constants ----
    const nodeW = 220; // assumed visual width
    const hGap = 260; // horizontal spacing between siblings
    const vGap = 160; // vertical spacing between levels
    let cursorX = 0; // leaf counter used to assign x positions

    // store positions
    const pos = new Map<string, { x: number; y: number }>();

    // DFS returns subtree width (number of leaf slots)
    function layoutDFS(node: Role, depth: number): number {
      const kids = children.get(node._id) || [];
      if (kids.length === 0) {
        // leaf: assign next slot
        const x = cursorX * hGap;
        pos.set(node._id, { x, y: depth * vGap });
        cursorX += 1;
        return 1;
      }

      // lay out children first
      let subtreeWidth = 0;
      kids.forEach((k) => (subtreeWidth += layoutDFS(k, depth + 1)));

      // center parent above its children span
      const firstChild = kids[0]._id;
      const lastChild = kids[kids.length - 1]._id;
      const leftX = pos.get(firstChild)!.x;
      const rightX = pos.get(lastChild)!.x;
      const x = (leftX + rightX) / 2;
      pos.set(node._id, { x, y: depth * vGap });

      return subtreeWidth;
    }

    // lay out each root; separate forests with extra gap
    roots.forEach((root, i) => {
      if (i > 0) cursorX += 1; // extra slot gap between forests
      layoutDFS(root, 0);
    });

    // center everything around 0 for nicer initial fitView
    const xs = [...pos.values()].map((p) => p.x);
    const minX = Math.min(...xs);
    const offsetX = -minX - nodeW / 2;

    const nodes: Node[] = roles.map((r) => ({
      id: r._id,
      data: {
        label: (
          <RoleNode
            role={r}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ),
      },
      position: {
        x: pos.get(r._id)!.x + offsetX,
        y: pos.get(r._id)!.y,
      },
      style: {
        padding: 10,
        border: "1px solid hsl(var(--border))",
        borderRadius: 8,
        background: "hsl(var(--card))",
      },
    }));

    const edges: Edge[] = roles
      .filter((r) => r.senior_id)
      .map((r) => ({
        id: `${r.senior_id}-${r._id}`,
        source: r.senior_id!,
        target: r._id,
        type: "smoothstep",
      }));

    return { nodes, edges };
  }

  function openAdd(parent?: Role) {
    setEditing(null);
    setParentId(parent?._id || "N/A");
    setModalOpen(true);
  }
  function openEdit(role: Role) {
    setEditing(role);
    setParentId(null);
    setModalOpen(true);
  }

  async function handleDelete(role: Role) {
    if (!confirm(t("rh.confirm_delete"))) return;

    const token = localStorage.getItem("cpac_auth_token"); // or whatever key you used

    await fetch(
      `https://cpac.marketsverse.com/mla/v1/delete/role/${role._id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          // Add auth header if needed
          Authorization: `Bearer ${token}`,
        },
      }
    );
    toast.success(t("rh.toast_deleted"));
    fetchRoles();
  }

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const body = {
      role_name: form.get("role_name"),
      role_description: form.get("role_description"),
      ...(parentId && parentId !== "N/A" ? { senior_id: parentId } : {}),
    };

    const token = localStorage.getItem("cpac_auth_token"); // or whatever key you used

    if (editing) {
      await fetch(
        `https://cpac.marketsverse.com/mla/v1/update/role/${editing._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            // Add auth header if needed
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );
      toast.success(t("rh.toast_updated"));
    } else {
      await fetch(`https://cpac.marketsverse.com/mla/v1/create/role`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add auth header if needed
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      toast.success(t("rh.toast_created"));
    }
    setModalOpen(false);
    fetchRoles();
  }

  const { nodes, edges } = buildFlowNodes();

  return (
    <DashboardLayout>
      <div className="h-[86vh] w-full relative">
        <div className="flex justify-between z-[100] absolute top-0 left-0 w-full">
          <h1 className="text-2xl font-bold">{t("rh.page_title")}</h1>
          <Button
            className="bg-[#66BB6A] text-white hover:bg-[#66BB6A/90]"
            onClick={() => openAdd()}
          >
            {t("rh.add_root_role")}
          </Button>{" "}
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          defaultViewport={{ x: 0, y: 0, zoom: 0.1 }} // less zoom by default
        >
          <Background />
          <MiniMap />
          <Controls />
        </ReactFlow>

        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold">
                {editing ? t("rh.dialog_title_edit") : t("rh.dialog_title_add")}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-sm font-medium">
                  {t("rh.label_role_name")}
                </label>
                <Input
                  name="role_name"
                  defaultValue={editing?.role_name}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">
                  {t("rh.label_description")}
                </label>
                <Input
                  name="role_description"
                  defaultValue={editing?.role_description}
                />
              </div>

              {/* Only show senior dropdown when adding */}
              {!editing && (
                <div>
                  <label className="text-sm font-medium">
                    {t("rh.label_senior_role")}
                  </label>
                  <Select
                    defaultValue={parentId || "N/A"}
                    onValueChange={(v) => setParentId(v || null)}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={t("rh.placeholder_no_senior")}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="N/A">
                        {t("rh.select_no_senior")}
                      </SelectItem>
                      {roles.map((r) => (
                        <SelectItem key={r._id} value={r._id}>
                          {r.role_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setModalOpen(false)}
                >
                  {t("rh.btn_cancel")}
                </Button>
                <Button className="bg-[#66BB6A] text-white hover:bg-[#66BB6A/90]">
                  {t("rh.btn_save")}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}

function RoleNode({
  role,
  onAdd,
  onEdit,
  onDelete,
}: {
  role: Role;
  onAdd: (r: Role) => void;
  onEdit: (r: Role) => void;
  onDelete: (r: Role) => void;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <strong className="text-[10px]">{role.role_name}</strong>
      <p className="text-[8px] text-muted-foreground">
        {role.role_description}
      </p>
      <div className="flex gap-1 mt-2">
        <Button
          className="h-6 w-6 p-0 rounded-full"
          variant="outline"
          onClick={() => onAdd(role)}
        >
          <Plus className="!h-3 !w-3" />
        </Button>
        <Button
          className="h-6 w-6 p-0 rounded-full"
          variant="outline"
          onClick={() => onEdit(role)}
        >
          <Edit className="!h-3 !w-3" />
        </Button>
        <Button
          className="h-6 w-6 p-0 rounded-full"
          variant="destructive"
          onClick={() => onDelete(role)}
        >
          <Trash2 className="!h-3 !w-3" />
        </Button>
      </div>
    </div>
  );
}
