"use client"

import { Textarea } from "@/components/ui/textarea"

import { Input } from "@/components/ui/input"

import { Label } from "@/components/ui/label"

import type { WebsiteSection } from "./website-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { DollarSign, Book, Heart } from "lucide-react"

interface WebsitePreviewProps {
  sections: WebsiteSection[]
}

export function WebsitePreview({ sections }: WebsitePreviewProps) {
  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case "dollar-sign":
        return <DollarSign className="h-5 w-5" />
      case "book":
        return <Book className="h-5 w-5" />
      case "heart":
        return <Heart className="h-5 w-5" />
      default:
        return null
    }
  }

  const renderSection = (section: WebsiteSection) => {
    const style = {
      backgroundColor: section.backgroundColor || "#ffffff",
      color: section.textColor || "#000000",
      textAlign: (section.alignment as any) || "left",
    }

    switch (section.type) {
      case "hero":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center gap-8">
              <div className={`flex-1 ${section.alignment === "center" ? "text-center" : ""}`}>
                <h1 className="text-4xl font-bold mb-4">{section.title}</h1>
                <p className="text-xl mb-6">{section.content}</p>
                {section.buttonText && <Button size="lg">{section.buttonText}</Button>}
              </div>
              {section.imageUrl && (
                <div className="flex-1 relative h-[300px] w-full">
                  <Image
                    src={section.imageUrl || "/placeholder.svg"}
                    alt={section.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          </section>
        )

      case "bio":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl flex flex-col md:flex-row-reverse items-center gap-8">
              <div className={`flex-1 ${section.alignment === "center" ? "text-center" : ""}`}>
                <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
                <p className="text-lg mb-6">{section.content}</p>
              </div>
              {section.imageUrl && (
                <div className="flex-1 relative h-[300px] w-full">
                  <Image
                    src={section.imageUrl || "/placeholder.svg"}
                    alt={section.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          </section>
        )

      case "issues":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl">
              <h2 className={`text-3xl font-bold mb-8 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.title}
              </h2>
              <p className={`text-lg mb-10 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.content}
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {section.items?.map((item, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center gap-2">
                      {item.icon && getIcon(item.icon)}
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )

      case "donate":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl text-center">
              <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto">{section.content}</p>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {[25, 50, 100, 250, 500].map((amount) => (
                  <Button key={amount} variant="outline" className="h-16 w-24 text-lg">
                    ${amount}
                  </Button>
                ))}
                <Button variant="outline" className="h-16 w-24 text-lg">
                  Other
                </Button>
              </div>

              {section.buttonText && (
                <Button size="lg" className="px-8">
                  {section.buttonText}
                </Button>
              )}
            </div>
          </section>
        )

      case "events":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl">
              <h2 className={`text-3xl font-bold mb-8 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.title}
              </h2>
              <p className={`text-lg mb-10 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.content}
              </p>

              <div className="space-y-4">
                {section.items?.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )

      case "testimonials":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl">
              <h2 className={`text-3xl font-bold mb-8 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.title}
              </h2>
              <p className={`text-lg mb-10 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.content}
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {section.items?.map((item, index) => (
                  <Card key={index} className="bg-background/50">
                    <CardContent className="p-6">
                      <p className="mb-4 italic">"{item.description}"</p>
                      <p className="font-bold">— {item.title}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )

      case "contact":
        return (
          <section className="py-16 px-4" style={style}>
            <div className="container mx-auto max-w-6xl">
              <h2 className={`text-3xl font-bold mb-8 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.title}
              </h2>
              <p className={`text-lg mb-10 ${section.alignment === "center" ? "text-center" : ""}`}>
                {section.content}
              </p>

              <div className="max-w-md mx-auto">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your name" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="Your email" />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="Your message" rows={4} />
                    </div>
                    <Button className="w-full">Send Message</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        )

      default:
        return (
          <section className="py-8 px-4" style={style}>
            <div className="container mx-auto">
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              <p>{section.content}</p>
            </div>
          </section>
        )
    }
  }

  return (
    <div className="border rounded-md overflow-hidden">
      <div className="bg-background min-h-[500px]">
        {sections.length === 0 ? (
          <div className="flex items-center justify-center h-[500px] text-muted-foreground">
            Add sections to preview your website
          </div>
        ) : (
          sections.map((section) => <div key={section.id}>{renderSection(section)}</div>)
        )}
      </div>
    </div>
  )
}
