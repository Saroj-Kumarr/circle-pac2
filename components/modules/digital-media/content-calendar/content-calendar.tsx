"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  CalendarIcon,
  Clock,
} from "lucide-react";
import { contentData, type ContentEvent } from "./content-data";
import {
  format,
  addDays,
  startOfWeek,
  addWeeks,
  subWeeks,
  isSameDay,
} from "date-fns";

export function ContentCalendar() {
  const [view, setView] = useState<"week" | "month">("week");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [events, setEvents] = useState<ContentEvent[]>(contentData.events);
  const [newEvent, setNewEvent] = useState<Partial<ContentEvent>>({
    title: "",
    description: "",
    type: "social",
    platform: "facebook",
    date: new Date().toISOString(),
    time: "12:00",
    status: "draft",
  });
  const [showNewEventDialog, setShowNewEventDialog] = useState(false);

  const handlePrevious = () => {
    if (view === "week") {
      setCurrentDate(subWeeks(currentDate, 1));
    } else {
      setCurrentDate(
        new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
      );
    }
  };

  const handleNext = () => {
    if (view === "week") {
      setCurrentDate(addWeeks(currentDate, 1));
    } else {
      setCurrentDate(
        new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
      );
    }
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const getWeekDays = () => {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 }); // Week starts on Monday
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800";
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      case "draft":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string, platform: string) => {
    switch (type) {
      case "social":
        return (
          <div className="h-5 w-5 rounded-full flex items-center justify-center">
            {platform === "facebook" && (
              <div className="h-3 w-3 bg-blue-500 rounded-full" />
            )}
            {platform === "twitter" && (
              <div className="h-3 w-3 bg-sky-400 rounded-full" />
            )}
            {platform === "instagram" && (
              <div className="h-3 w-3 bg-pink-500 rounded-full" />
            )}
            {platform === "linkedin" && (
              <div className="h-3 w-3 bg-blue-700 rounded-full" />
            )}
          </div>
        );
      case "blog":
        return <div className="h-3 w-3 bg-purple-500 rounded-full" />;
      case "email":
        return <div className="h-3 w-3 bg-[#4CAF50] rounded-full" />;
      case "press":
        return <div className="h-3 w-3 bg-red-500 rounded-full" />;
      default:
        return <div className="h-3 w-3 bg-gray-500 rounded-full" />;
    }
  };

  const createEvent = () => {
    const newEventComplete = {
      id: `event-${Date.now()}`,
      ...newEvent,
      date: selectedDate?.toISOString() || new Date().toISOString(),
    } as ContentEvent;

    setEvents([...events, newEventComplete]);
    setShowNewEventDialog(false);
    resetNewEvent();
  };

  const resetNewEvent = () => {
    setNewEvent({
      title: "",
      description: "",
      type: "social",
      platform: "facebook",
      date: new Date().toISOString(),
      time: "12:00",
      status: "draft",
    });
  };

  const getEventsForDate = (date: Date) => {
    return events.filter((event) => isSameDay(new Date(event.date), date));
  };

  const weekDays = getWeekDays();

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)]">
      <div className="p-4 border-b flex justify-between items-center bg-card">
        <div className="flex items-center gap-2">
          <h3 className="font-medium">Content Calendar</h3>
          <Badge variant="outline">{format(currentDate, "MMMM yyyy")}</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleToday}>
            Today
          </Button>
          <div className="flex">
            <Button
              variant="outline"
              size="icon"
              className="rounded-r-none"
              onClick={handlePrevious}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-l-none"
              onClick={handleNext}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Select
            value={view}
            onValueChange={(value) => setView(value as "week" | "month")}
          >
            <SelectTrigger className="w-[110px]">
              <SelectValue placeholder="View" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Week</SelectItem>
              <SelectItem value="month">Month</SelectItem>
            </SelectContent>
          </Select>
          <Dialog
            open={showNewEventDialog}
            onOpenChange={setShowNewEventDialog}
          >
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-1" />
                New Event
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Content</DialogTitle>
                <DialogDescription>
                  Create a new content event for your campaign.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={newEvent.title}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, title: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newEvent.description}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, description: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="type">Content Type</Label>
                    <Select
                      value={newEvent.type}
                      onValueChange={(value) =>
                        setNewEvent({ ...newEvent, type: value })
                      }
                    >
                      <SelectTrigger id="type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="social">
                          Social Media Post
                        </SelectItem>
                        <SelectItem value="blog">Blog Post</SelectItem>
                        <SelectItem value="email">Email Campaign</SelectItem>
                        <SelectItem value="press">Press Release</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {newEvent.type === "social" && (
                    <div className="grid gap-2">
                      <Label htmlFor="platform">Platform</Label>
                      <Select
                        value={newEvent.platform}
                        onValueChange={(value) =>
                          setNewEvent({ ...newEvent, platform: value })
                        }
                      >
                        <SelectTrigger id="platform">
                          <SelectValue placeholder="Select platform" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="facebook">Facebook</SelectItem>
                          <SelectItem value="twitter">Twitter</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                          <SelectItem value="linkedin">LinkedIn</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate
                            ? format(selectedDate, "PPP")
                            : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time">Time</Label>
                    <div className="flex">
                      <Button
                        variant="outline"
                        className="rounded-r-none"
                        size="icon"
                      >
                        <Clock className="h-4 w-4" />
                      </Button>
                      <Select
                        value={newEvent.time}
                        onValueChange={(value) =>
                          setNewEvent({ ...newEvent, time: value })
                        }
                      >
                        <SelectTrigger className="rounded-l-none w-full">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 24 }).map((_, hour) => (
                            <React.Fragment key={hour}>
                              <SelectItem
                                value={`${hour.toString().padStart(2, "0")}:00`}
                              >
                                {hour.toString().padStart(2, "0")}:00
                              </SelectItem>
                              <SelectItem
                                value={`${hour.toString().padStart(2, "0")}:30`}
                              >
                                {hour.toString().padStart(2, "0")}:30
                              </SelectItem>
                            </React.Fragment>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={newEvent.status}
                    onValueChange={(value) =>
                      setNewEvent({ ...newEvent, status: value })
                    }
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setShowNewEventDialog(false)}
                >
                  Cancel
                </Button>
                <Button onClick={createEvent}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="p-4 border-b bg-muted/30">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge className="flex items-center gap-1.5 bg-blue-100 text-blue-800">
              <div className="h-2 w-2 rounded-full bg-blue-500"></div>
              Social Media
            </Badge>
            <Badge className="flex items-center gap-1.5 bg-purple-100 text-purple-800">
              <div className="h-2 w-2 rounded-full bg-purple-500"></div>
              Blog Posts
            </Badge>
            <Badge className="flex items-center gap-1.5 bg-amber-100 text-[#4CAF50]">
              <div className="h-2 w-2 rounded-full bg-[#4CAF50]"></div>
              Email Campaigns
            </Badge>
            <Badge className="flex items-center gap-1.5 bg-red-100 text-red-800">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              Press Releases
            </Badge>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-1" />
            Filter
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {view === "week" && (
          <div className="flex h-full">
            <div className="grid grid-cols-7 w-full border-b">
              {weekDays.map((day, i) => (
                <div
                  key={i}
                  className={`border-r last:border-r-0 min-h-full flex flex-col ${
                    isSameDay(day, new Date()) ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="p-2 text-center border-b sticky top-0 bg-card z-10">
                    <div className="text-sm font-medium">
                      {format(day, "EEE")}
                    </div>
                    <div
                      className={`text-sm ${
                        isSameDay(day, new Date())
                          ? "bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center mx-auto"
                          : ""
                      }`}
                    >
                      {format(day, "d")}
                    </div>
                  </div>
                  <div className="flex-1 p-1">
                    {getEventsForDate(day).map((event) => (
                      <div
                        key={event.id}
                        className={`mb-1 p-1.5 rounded text-xs cursor-pointer hover:opacity-80 ${
                          event.type === "social"
                            ? "bg-blue-100"
                            : event.type === "blog"
                            ? "bg-purple-100"
                            : event.type === "email"
                            ? "bg-amber-100"
                            : "bg-red-100"
                        }`}
                      >
                        <div className="flex items-start gap-1">
                          {getTypeIcon(event.type, event.platform || "")}
                          <div className="flex-1 truncate font-medium">
                            {event.title}
                          </div>
                        </div>
                        <div className="mt-1 flex justify-between items-center">
                          <span>{event.time}</span>
                          <Badge
                            variant="outline"
                            className={`text-[10px] px-1 ${getStatusColor(
                              event.status
                            )}`}
                          >
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "month" && (
          <div className="grid grid-cols-7 gap-1 p-2">
            {Array.from({ length: 35 }, (_, i) => {
              const date = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                i - 15 + 1
              );
              return (
                <div
                  key={i}
                  className={`border rounded-md p-2 h-32 overflow-y-auto ${
                    date.getMonth() !== currentDate.getMonth()
                      ? "bg-muted/20 opacity-50"
                      : isSameDay(date, new Date())
                      ? "bg-blue-50"
                      : ""
                  }`}
                >
                  <div className="text-sm font-medium mb-1">
                    {format(date, "d")}
                  </div>
                  {getEventsForDate(date).map((event) => (
                    <div
                      key={event.id}
                      className={`mb-1 p-1 rounded text-xs cursor-pointer hover:opacity-80 ${
                        event.type === "social"
                          ? "bg-blue-100"
                          : event.type === "blog"
                          ? "bg-purple-100"
                          : event.type === "email"
                          ? "bg-amber-100"
                          : "bg-red-100"
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        {getTypeIcon(event.type, event.platform || "")}
                        <div className="truncate">{event.title}</div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
