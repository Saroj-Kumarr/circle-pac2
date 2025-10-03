"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, FileText, CheckCircle } from "lucide-react"
import { verifiedLists } from "./whatsapp-data"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function VerifiedListUploader() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleUpload = () => {
    setUploading(true)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setUploading(false)
          setShowSuccess(true)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="list-file">Upload Verified Contact List</Label>
            <div className="mt-2 flex">
              <Input id="list-file" type="file" className="flex-1" />
              <Button onClick={handleUpload} disabled={uploading} className="ml-2">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
            {uploading && (
              <div className="mt-2">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">Uploading and verifying contacts...</p>
              </div>
            )}
          </div>

          <div>
            <Label>WhatsApp Business API Status</Label>
            <div className="mt-2 p-4 border rounded-md bg-muted/30">
              <div className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                <span className="text-sm font-medium">Connected</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Your WhatsApp Business API is active and ready to use
              </p>
            </div>
          </div>
        </div>

        {showSuccess && (
          <Alert className="bg-green-50 border-green-200">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle>Upload Successful</AlertTitle>
            <AlertDescription>
              Your contact list has been uploaded and verified. 245 contacts are ready for messaging.
            </AlertDescription>
          </Alert>
        )}
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">Verified Contact Lists</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>List Name</TableHead>
              <TableHead>Contacts</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {verifiedLists.map((list) => (
              <TableRow key={list.id}>
                <TableCell className="font-medium">{list.name}</TableCell>
                <TableCell>{list.contacts}</TableCell>
                <TableCell>{list.verified}</TableCell>
                <TableCell>
                  <Badge variant={list.status === "Active" ? "success" : "secondary"}>{list.status}</Badge>
                </TableCell>
                <TableCell>{list.created}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <FileText className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
