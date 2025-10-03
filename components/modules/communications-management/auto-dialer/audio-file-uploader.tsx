"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, Play, Pause, Trash2, Edit, Volume2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { audioFiles } from "./dialer-data"
import { Slider } from "@/components/ui/slider"

export default function AudioFileUploader() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [playingFile, setPlayingFile] = useState<string | null>(null)
  const [volume, setVolume] = useState(75)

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

  const togglePlayPause = (id: string) => {
    if (playingFile === id) {
      setPlayingFile(null)
    } else {
      setPlayingFile(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="audio-file">Upload Audio File</Label>
            <div className="mt-2 flex">
              <Input id="audio-file" type="file" accept="audio/*" className="flex-1" />
              <Button onClick={handleUpload} disabled={uploading} className="ml-2">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
            {uploading && (
              <div className="mt-2">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">Uploading and processing audio file...</p>
              </div>
            )}
          </div>

          <div>
            <Label>Audio Settings</Label>
            <div className="mt-2 p-4 border rounded-md bg-muted/30">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Playback Volume</span>
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-muted-foreground" />
                  <Slider
                    value={[volume]}
                    onValueChange={(value) => setVolume(value[0])}
                    max={100}
                    step={1}
                    className="w-24"
                  />
                  <span className="text-xs w-8">{volume}%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Default Format</span>
                <Badge variant="outline">MP3 (128kbps)</Badge>
              </div>
            </div>
          </div>
        </div>

        {showSuccess && (
          <Alert className="bg-green-50 border-green-200">
            <Play className="h-4 w-4 text-green-600" />
            <AlertTitle>Upload Successful</AlertTitle>
            <AlertDescription>
              Your audio file has been uploaded and processed. It is now ready to use in IVR campaigns.
            </AlertDescription>
          </Alert>
        )}
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">Audio File Library</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File Name</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Format</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {audioFiles.map((file) => (
              <TableRow key={file.id}>
                <TableCell className="font-medium">{file.name}</TableCell>
                <TableCell>{file.duration}</TableCell>
                <TableCell>{file.format}</TableCell>
                <TableCell>{file.created}</TableCell>
                <TableCell>
                  <Badge variant={file.status === "Ready" ? "success" : "secondary"}>{file.status}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" onClick={() => togglePlayPause(file.id)}>
                      {playingFile === file.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
