import type React from "react"

interface SectionLabelProps {
  title: string
  subtitle?: React.ReactNode
  className?: string
}

export function SectionLabel({ title, subtitle, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex items-center gap-2 text-[#111111] dark:text-[#F4F4F5] font-medium text-base md:text-lg tracking-tight">
        <span className="font-light text-xl leading-none select-none">+</span>
        <span>{title}</span>
      </div>
      {subtitle && (
        <p className="text-[#737373] dark:text-[#8E8E93] font-normal text-sm md:text-base mt-1 pl-5 leading-snug">
          {subtitle}
        </p>
      )}
    </div>
  )
}

interface TwoToneLeadProps {
  primary: React.ReactNode
  secondary: React.ReactNode
  className?: string
  as?: "h2" | "p"
}

export function TwoToneLead({
  primary,
  secondary,
  className = "",
  as: Tag = "h2",
}: TwoToneLeadProps) {
  return (
    <Tag
      className={`text-2xl sm:text-3xl md:text-4xl lg:text-[42px] tracking-[-0.025em] leading-[1.16] ${className}`}
    >
      <span className="text-[#111111] dark:text-[#F4F4F5] font-medium">
        {primary}{" "}
      </span>
      <span className="text-[#737373] dark:text-[#8E8E93] font-normal">
        {secondary}
      </span>
    </Tag>
  )
}
