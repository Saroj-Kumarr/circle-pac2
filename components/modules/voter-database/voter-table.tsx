"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { StatusIndicator } from "@/components/status-indicator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  MoreHorizontal,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";
import type { Voter } from "./types";
import { t } from "i18next";

interface VoterTableProps {
  voters: Voter[];
  selectedVoters: string[];
  onSelectVoter: (voterId: string, selected: boolean) => void;
  onSelectAll: (selected: boolean) => void;
  onViewVoter: (voter: Voter) => void;
  onEditVoter: (voter: Voter) => void;
}

type SortField = "name" | "age" | "ward" | "lastContact";
type SortDirection = "asc" | "desc";

export function VoterTable({
  voters,
  selectedVoters,
  onSelectVoter,
  onSelectAll,
  onViewVoter,
  onEditVoter,
}: VoterTableProps) {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (field !== sortField) return <ArrowUpDown className="ml-2 h-4 w-4" />;
    return sortDirection === "asc" ? (
      <ArrowUp className="ml-2 h-4 w-4" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4" />
    );
  };

  // Sort voters based on current sort field and direction
  // const sortedVoters = [...voters].sort((a, b) => {
  //   if (sortField === "name") {
  //     return sortDirection === "asc"
  //       ? a.name.localeCompare(b.name)
  //       : b.name.localeCompare(a.name);
  //   } else if (sortField === "age") {
  //     return sortDirection === "asc" ? a.age - b.age : b.age - a.age;
  //   } else if (sortField === "ward") {
  //     return sortDirection === "asc"
  //       ? a.ward.localeCompare(b.ward)
  //       : b.ward.localeCompare(a.ward);
  //   } else if (sortField === "lastContact") {
  //     return sortDirection === "asc"
  //       ? a.lastContact.localeCompare(b.lastContact)
  //       : b.lastContact.localeCompare(a.lastContact);
  //   }
  //   return 0;
  // });

  const allSelected =
    voters.length > 0 && selectedVoters.length === voters.length;
  const someSelected =
    selectedVoters.length > 0 && selectedVoters.length < voters.length;

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox
                checked={allSelected}
                ref={(el) => {
                  if (el) {
                    el.indeterminate = someSelected && !allSelected;
                  }
                }}
                onCheckedChange={(checked) => onSelectAll(!!checked)}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead
              className="cursor-pointer"
              onClick={() => handleSort("name")}
            >
              <div className="flex items-center">
                {t("name")} {getSortIcon("name")}
              </div>
            </TableHead>
            <TableHead
              className="cursor-pointer"
              onClick={() => handleSort("age")}
            >
              <div className="flex items-center">Age {getSortIcon("age")}</div>
            </TableHead>
            <TableHead>{t("contact")}</TableHead>
            <TableHead
              className="cursor-pointer"
              onClick={() => handleSort("ward")}
            >
              <div className="flex items-center">
                {t("ward_booth")} {getSortIcon("ward")}
              </div>
            </TableHead>
            <TableHead>{t("tags")}</TableHead>
            <TableHead
              className="cursor-pointer"
              onClick={() => handleSort("lastContact")}
            >
              <div className="flex items-center">
                {t("last_contact")} {getSortIcon("lastContact")}
              </div>
            </TableHead>
            <TableHead>{t("status")}</TableHead>
            <TableHead className="text-right">{t("actions")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {voters?.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="h-24 text-center">
                No voters match your current filters
              </TableCell>
            </TableRow>
          ) : (
            voters?.map((voter) => (
              <TableRow key={voter.id} className="group">
                <TableCell>
                  <Checkbox
                    checked={selectedVoters.includes(voter.id)}
                    onCheckedChange={(checked) =>
                      onSelectVoter(voter.id, !!checked)
                    }
                    aria-label={`Select ${voter.name}`}
                  />
                </TableCell>
                <TableCell className="font-medium">
                  <div>{voter.name}</div>
                  {/* <div className="text-xs text-muted-foreground">
                    {voter.id}
                  </div> */}
                </TableCell>
                <TableCell>{voter.age === 0 ? "N/A" : voter.age}</TableCell>
                <TableCell>
                  <div className="flex flex-col space-y-1">
                    {voter.phone && (
                      <div className="flex items-center text-xs">
                        <Phone className="h-3 w-3 mr-1 text-muted-foreground" />
                        {voter.phone}
                      </div>
                    )}
                    {voter.email && (
                      <div className="flex items-center text-xs">
                        <Mail className="h-3 w-3 mr-1 text-muted-foreground" />
                        {voter.email}
                      </div>
                    )}
                    {!voter.phone && !voter.email && (
                      <div className="text-xs text-muted-foreground italic">
                        No contact info
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    {voter.voter_wardBooth == null
                      ? "NULL"
                      : voter.voter_wardBooth}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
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
                    {voter.tags.length === 0 && (
                      <span className="text-xs text-muted-foreground italic">
                        No tags
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  {voter.voter_lastContactedAt == null
                    ? "NULL"
                    : new Date(
                        voter.voter_lastContactedAt
                      ).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {voter?.status?.toLowerCase() === "active"
                    ? "Active"
                    : "Inactive"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => onViewVoter(voter)}>
                          View details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEditVoter(voter)}>
                          Edit voter
                        </DropdownMenuItem>
                        <DropdownMenuItem>Add tags</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Phone className="h-4 w-4 mr-2" />
                          Call voter
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="h-4 w-4 mr-2" />
                          Send email
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Send SMS
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          Delete record
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
