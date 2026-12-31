import { affiliateDisclosure, affiliateLinkProps } from "@/lib/affiliate"

type Variant = "primary" | "secondary" | "light"

const variantClass: Record<Variant, string> = {
  primary: "bg-rose-500 hover:bg-rose-600 text-white",
  secondary: "border border-rose-500 text-rose-500 hover:bg-rose-50",
  light: "bg-white/15 hover:bg-white/25 border border-white/60 text-white",
}

export default function AffiliateCta({
  label = "Check prices on Trip.com",
  variant = "primary",
  showDisclosure = false,
  className = "",
}: {
  label?: string
  variant?: Variant
  showDisclosure?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <a {...affiliateLinkProps} className={`inline-block py-2.5 px-6 rounded transition-colors ${variantClass[variant]}`}>
        {label}
      </a>
      {showDisclosure && <p className="mt-2 text-xs text-gray-500 max-w-md">{affiliateDisclosure}</p>}
    </div>
  )
}
