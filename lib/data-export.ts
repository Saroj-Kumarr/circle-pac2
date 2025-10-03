/**
 * Data export utilities
 */

// Convert data to CSV format
export function convertToCSV<T extends Record<string, any>>(data: T[], options?: { headers?: string[] }): string {
  if (!data || data.length === 0) return ""

  const headers = options?.headers || Object.keys(data[0])
  const csvRows = []

  // Add headers
  csvRows.push(headers.join(","))

  // Add rows
  for (const row of data) {
    const values = headers.map((header) => {
      const value = row[header]
      // Handle strings with commas by wrapping in quotes
      return typeof value === "string" && value.includes(",") ? `"${value}"` : String(value ?? "")
    })
    csvRows.push(values.join(","))
  }

  return csvRows.join("\n")
}

// Download data as CSV
export function downloadCSV(data: string, filename: string): void {
  const blob = new Blob([data], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")

  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Export data to CSV
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string,
  options?: { headers?: string[] },
): void {
  const csv = convertToCSV(data, options)
  downloadCSV(csv, filename)
}

// Convert data to JSON
export function exportToJSON<T>(data: T, filename: string): void {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")

  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Generate PDF report (simplified version)
export function generatePDFReport(elementId: string, filename: string): void {
  // In a real app, you would use a library like jsPDF or html2pdf
  // This is a placeholder for demonstration purposes
  alert(`PDF report "${filename}" would be generated from element "${elementId}" in a real application.`)
}
