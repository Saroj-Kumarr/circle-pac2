"use client";

import { Building2, Users, UserCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

type Role = "sarpanch" | "mptc-zptc" | "mla" | null;

interface RoleSelectorProps {
  onRoleSelect: (role: Role) => void;
}

export function RoleSelector({ onRoleSelect }: RoleSelectorProps) {
  const { t } = useTranslation("common");

  const roles = [
    {
      id: "sarpanch",
      title: t("sarpanch"),
      description: t("sarpanch_desc"),
      icon: UserCircle,
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: "mptc-zptc",
      title: t("mptc_zptc"),
      description: t("mptc_zptc_desc"),
      icon: Users,
      color: "bg-green-100 text-green-700",
    },
    {
      id: "mla",
      title: t("mla"),
      description: t("mla_desc"),
      icon: Building2,
      color: "bg-orange-100 text-[#388E3C]",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          {t("welcome_to_cpac")}
        </h1>
        <p className="text-muted-foreground mt-2">
          {t("select_role_continue")}
        </p>
      </div>

      <div className="space-y-3">
        {roles.map((role) => (
          <Card
            key={role.id}
            className="cursor-pointer hover:bg-accent transition-colors"
            onClick={() => onRoleSelect(role.id as Role)}
          >
            <CardContent className="p-4 flex items-center">
              <div className={`p-2 rounded-full mr-4 ${role.color}`}>
                <role.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">{role.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {role.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
