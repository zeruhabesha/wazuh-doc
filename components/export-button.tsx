"use client"

import { Download, FileText, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ExportButtonProps {
  pageTitle: string
  pageContent?: string
}

export function ExportButton({ pageTitle }: ExportButtonProps) {
  const handlePrint = () => {
    window.print()
  }

  const handleExportMarkdown = () => {
    // Get the main content
    const mainContent = document.querySelector("main")
    if (!mainContent) return

    // Extract text content
    let markdown = `# ${pageTitle}\n\n`

    // Get all headings and paragraphs
    const elements = mainContent.querySelectorAll("h1, h2, h3, h4, p, ul, ol, table, pre")
    elements.forEach((el) => {
      const tagName = el.tagName.toLowerCase()

      if (tagName === "h1") markdown += `# ${el.textContent}\n\n`
      else if (tagName === "h2") markdown += `## ${el.textContent}\n\n`
      else if (tagName === "h3") markdown += `### ${el.textContent}\n\n`
      else if (tagName === "h4") markdown += `#### ${el.textContent}\n\n`
      else if (tagName === "p") markdown += `${el.textContent}\n\n`
      else if (tagName === "ul" || tagName === "ol") {
        const items = el.querySelectorAll("li")
        items.forEach((item) => {
          markdown += `- ${item.textContent}\n`
        })
        markdown += "\n"
      } else if (tagName === "pre") {
        markdown += `\`\`\`\n${el.textContent}\n\`\`\`\n\n`
      }
    })

    // Create and download file
    const blob = new Blob([markdown], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${pageTitle.toLowerCase().replace(/\s+/g, "-")}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExportMarkdown}>
          <FileText className="w-4 h-4 mr-2" />
          Export as Markdown
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handlePrint}>
          <Printer className="w-4 h-4 mr-2" />
          Print / Save as PDF
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
