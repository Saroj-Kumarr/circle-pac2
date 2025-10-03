"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  Download,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Tag,
  Trash2,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { t } from "i18next";

interface ActionToolbarProps {
  selectedCount: number;
  totalCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onClearSelection: () => void;
  onManageTags: () => void;
}

export function ActionToolbar({
  selectedCount,
  totalCount,
  searchQuery,
  setSearchQuery,
  onClearSelection,
  onManageTags,
}: ActionToolbarProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-4">
      <div className="relative w-full md:w-96">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder={t('search_voters_placeholder')}
          className="pl-8 w-full"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {selectedCount > 0 && (
          <>
            <span className="text-sm text-muted-foreground">
              {selectedCount} of {totalCount} selected
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8">
                  Bulk Actions
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onManageTags}>
                  <Tag className="mr-2 h-4 w-4" />
                  Apply tags
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Mail className="mr-2 h-4 w-4" />
                  Send email
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Send SMS
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Phone className="mr-2 h-4 w-4" />
                  Add to call list
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Export selected
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="sm"
              className="h-8"
              onClick={onClearSelection}
            >
              Clear selection
            </Button>
          </>
        )}

        <Link href="/voter-database/add-voter">
          <Button
            variant="default"
            size="sm"
            className="h-8 ml-auto md:ml-0 bg-[#4CAF50] hover:bg-[#45A049] text-white"
          >
            <UserPlus className="mr-2 h-4 w-4" />
            {t('add_voter')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
