import { cn } from "@/lib/utils"

interface TextLogoProps {
  className?: string
  collapsed?: boolean
}

export function TextLogo({ className, collapsed = false }: TextLogoProps) {
  if (collapsed) {
    return <div className={cn("font-bold text-xl text-[#E8500A]", className)}>N</div>
  }

  return (
    <div className={cn("font-bold text-xl", className)}>
      <span className="text-black">Near</span>
      <span className="text-[#E8500A]">Nay</span>
    </div>
  )
}
