"use client"

import { create } from "zustand"
import { devtools } from "zustand/middleware"
import { simulateFetch } from "@/lib/data-fetching"
import { safeArray } from "@/lib/data-validation"
import * as analyticsData from "./analytics-data"

// Define types for our analytics data
export interface EngagementDataPoint {
  date: string
  email: number
  whatsapp: number
  sms: number
  calls: number
}

export interface LeadGenDataPoint {
  source: string
  leads: number
  conversions: number
}

export interface VolunteerStatusDataPoint {
  ward: string
  name: string
  coverage: number
  active: number
  total: number
}

export interface CampaignMetricsDataPoint {
  date: string
  impressions: number
  engagement: number
  conversion: number
}

export interface DemographicEngagementDataPoint {
  age: string
  engagement: number
  conversion: number
}

export interface ChannelPerformanceDataPoint {
  channel: string
  reach: number
  engagement: number
  conversion: number
  cost: number
}

export interface BudgetAllocationDataPoint {
  category: string
  amount: number
  percentage: number
}

export interface RegionalPerformanceDataPoint {
  region: string
  awareness: number
  engagement: number
  support: number
  turnout: number
}

// Define filter types
export type TimeRange = "24h" | "7d" | "30d" | "90d" | "all"
export type DataGranularity = "daily" | "weekly" | "monthly"
export type ChannelFilter = "all" | "email" | "whatsapp" | "sms" | "calls"
export type RegionFilter = "all" | "north" | "south" | "east" | "west" | "central"

// Define the store state
interface AnalyticsState {
  // Data
  engagementData: EngagementDataPoint[]
  leadGenData: LeadGenDataPoint[]
  volunteerStatusData: VolunteerStatusDataPoint[]
  campaignMetricsData: CampaignMetricsDataPoint[]
  demographicEngagementData: DemographicEngagementDataPoint[]
  channelPerformanceData: ChannelPerformanceDataPoint[]
  budgetAllocationData: BudgetAllocationDataPoint[]
  regionalPerformanceData: RegionalPerformanceDataPoint[]

  // Filters
  timeRange: TimeRange
  dataGranularity: DataGranularity
  channelFilter: ChannelFilter
  regionFilter: RegionFilter

  // Loading states
  isLoading: boolean
  error: string | null
  lastUpdated: Date | null

  // Actions
  fetchData: () => Promise<void>
  setTimeRange: (range: TimeRange) => void
  setDataGranularity: (granularity: DataGranularity) => void
  setChannelFilter: (channel: ChannelFilter) => void
  setRegionFilter: (region: RegionFilter) => void

  // Derived data
  getFilteredEngagementData: () => EngagementDataPoint[]
  getFilteredLeadGenData: () => LeadGenDataPoint[]
  getFilteredVolunteerStatusData: () => VolunteerStatusDataPoint[]
  getFilteredCampaignMetricsData: () => CampaignMetricsDataPoint[]

  // Export functions
  exportEngagementData: () => void
  exportLeadGenData: () => void
  exportVolunteerStatusData: () => void
  exportAllData: () => void
}

// Create the store
export const useAnalyticsStore = create<AnalyticsState>()(
  devtools(
    (set, get) => ({
      // Initial data
      engagementData: safeArray(analyticsData.engagementData),
      leadGenData: safeArray(analyticsData.leadGenData),
      volunteerStatusData: safeArray(analyticsData.volunteerStatusData),
      campaignMetricsData: safeArray(analyticsData.campaignMetricsData),
      demographicEngagementData: safeArray(analyticsData.demographicEngagementData),
      channelPerformanceData: safeArray(analyticsData.channelPerformanceData),
      budgetAllocationData: safeArray(analyticsData.budgetAllocationData),
      regionalPerformanceData: safeArray(analyticsData.regionalPerformanceData),

      // Initial filters
      timeRange: "7d",
      dataGranularity: "daily",
      channelFilter: "all",
      regionFilter: "all",

      // Initial loading state
      isLoading: false,
      error: null,
      lastUpdated: null,

      // Actions
      fetchData: async () => {
        set({ isLoading: true, error: null })

        try {
          // Simulate fetching data from an API
          const [
            engagementData,
            leadGenData,
            volunteerStatusData,
            campaignMetricsData,
            demographicEngagementData,
            channelPerformanceData,
            budgetAllocationData,
            regionalPerformanceData,
          ] = await Promise.all([
            simulateFetch(analyticsData.engagementData, { delay: 800 }),
            simulateFetch(analyticsData.leadGenData, { delay: 600 }),
            simulateFetch(analyticsData.volunteerStatusData, { delay: 700 }),
            simulateFetch(analyticsData.campaignMetricsData, { delay: 900 }),
            simulateFetch(analyticsData.demographicEngagementData, { delay: 500 }),
            simulateFetch(analyticsData.channelPerformanceData, { delay: 750 }),
            simulateFetch(analyticsData.budgetAllocationData, { delay: 550 }),
            simulateFetch(analyticsData.regionalPerformanceData, { delay: 650 }),
          ])

          set({
            engagementData,
            leadGenData,
            volunteerStatusData,
            campaignMetricsData,
            demographicEngagementData,
            channelPerformanceData,
            budgetAllocationData,
            regionalPerformanceData,
            isLoading: false,
            lastUpdated: new Date(),
          })
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Unknown error occurred",
          })
        }
      },

      setTimeRange: (range) => set({ timeRange: range }),
      setDataGranularity: (granularity) => set({ dataGranularity: granularity }),
      setChannelFilter: (channel) => set({ channelFilter: channel }),
      setRegionFilter: (region) => set({ regionFilter: region }),

      // Derived data
      getFilteredEngagementData: () => {
        const { engagementData, timeRange, channelFilter } = get()

        // Filter by time range
        let filtered = [...engagementData]
        if (timeRange !== "all") {
          const dataPoints = timeRange === "24h" ? 1 : timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90
          filtered = filtered.slice(-dataPoints)
        }

        // Filter by channel
        if (channelFilter !== "all") {
          filtered = filtered.map(
            (item) =>
              ({
                date: item.date,
                [channelFilter]: item[channelFilter as keyof typeof item],
              }) as EngagementDataPoint,
          )
        }

        return filtered
      },

      getFilteredLeadGenData: () => {
        const { leadGenData } = get()
        return leadGenData
      },

      getFilteredVolunteerStatusData: () => {
        const { volunteerStatusData, regionFilter } = get()

        if (regionFilter === "all") {
          return volunteerStatusData
        }

        // This is a simplified example - in a real app, you'd have region data for each ward
        return volunteerStatusData.filter((ward) => ward.name.toLowerCase().includes(regionFilter))
      },

      getFilteredCampaignMetricsData: () => {
        const { campaignMetricsData, timeRange } = get()

        // Filter by time range
        if (timeRange === "all") {
          return campaignMetricsData
        }

        const dataPoints = timeRange === "24h" ? 1 : timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90
        return campaignMetricsData.slice(-dataPoints)
      },

      // Export functions
      exportEngagementData: () => {
        const { getFilteredEngagementData } = get()
        const data = getFilteredEngagementData()
        const { exportToCSV } = require("@/lib/data-export")
        exportToCSV(data, "engagement-data.csv")
      },

      exportLeadGenData: () => {
        const { getFilteredLeadGenData } = get()
        const data = getFilteredLeadGenData()
        const { exportToCSV } = require("@/lib/data-export")
        exportToCSV(data, "lead-generation-data.csv")
      },

      exportVolunteerStatusData: () => {
        const { getFilteredVolunteerStatusData } = get()
        const data = getFilteredVolunteerStatusData()
        const { exportToCSV } = require("@/lib/data-export")
        exportToCSV(data, "volunteer-status-data.csv")
      },

      exportAllData: () => {
        const { exportToJSON } = require("@/lib/data-export")
        const {
          engagementData,
          leadGenData,
          volunteerStatusData,
          campaignMetricsData,
          demographicEngagementData,
          channelPerformanceData,
          budgetAllocationData,
          regionalPerformanceData,
        } = get()

        exportToJSON(
          {
            engagementData,
            leadGenData,
            volunteerStatusData,
            campaignMetricsData,
            demographicEngagementData,
            channelPerformanceData,
            budgetAllocationData,
            regionalPerformanceData,
          },
          "all-analytics-data.json",
        )
      },
    }),
    { name: "analytics-store" },
  ),
)
