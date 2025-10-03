"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { StatusIndicator } from "@/components/status-indicator";
import type { Voter } from "./types";
import { Edit, Mail, MessageSquare, Phone } from "lucide-react";

interface VoterDetailDrawerProps {
  voter: Voter | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VoterDetailDrawer({
  voter,
  open,
  onOpenChange,
}: VoterDetailDrawerProps) {
  const router = useRouter();

  if (!voter) return null;

  const handleViewFullProfile = () => {
    // Close the drawer
    onOpenChange(false);

    // Navigate to the full profile page
    router.push(`/voter/${voter.id}`);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-[600px] overflow-y-auto">
        <SheetHeader className="space-y-1">
          <div className="flex justify-between items-start">
            <SheetTitle className="text-xl">{voter.name}</SheetTitle>
            <Button variant="outline" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
          </div>
          <SheetDescription className="flex items-center">
            <span className="text-sm font-medium">{voter.id}</span>
            <StatusIndicator
              status={voter.status === "active" ? "success" : "warning"}
              text={voter.status === "active" ? "Active" : "Inactive"}
              className="ml-2"
            />
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-wrap gap-1 mt-4">
          {voter.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className={
                tag === "Supporter"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : tag === "Volunteer"
                  ? "bg-orange-50 text-[#388E3C] border-orange-200"
                  : tag === "Undecided"
                  ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                  : tag === "Opponent"
                  ? "bg-red-50 text-red-700 border-red-200"
                  : tag === "Donor"
                  ? "bg-purple-50 text-purple-700 border-purple-200"
                  : "bg-gray-50 text-gray-700 border-gray-200"
              }
            >
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2 mt-6">
          <Button variant="outline" size="sm" className="flex-1">
            <Phone className="h-4 w-4 mr-2" />
            Call
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Mail className="h-4 w-4 mr-2" />
            Email
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <MessageSquare className="h-4 w-4 mr-2" />
            SMS
          </Button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            View the comprehensive voter profile for complete details and
            analysis
          </p>
          <Button onClick={handleViewFullProfile}>View Full Profile</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
