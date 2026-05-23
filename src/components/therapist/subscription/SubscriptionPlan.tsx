import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

export default function SubscriptionPlan() {
  // Local state for controlling the popup (plan selection dialog).
  const [openChangePlan, setOpenChangePlan] = useState(false)
  const [openUpgrade, setOpenUpgrade] = useState(false)

  return (
    <Card className="rounded-2xl shadow-lg p-6 space-y-4">
      {/* Top Section: Plan, Payment, and Action Buttons */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
        {/* Left: Plan */}
        <div className="md:basis-1/3 text-center md:text-left space-y-1">
          <h2 className="text-sm font-medium text-gray-500">Plan</h2>
          <h3 className="text-xl font-bold">Premium Plan</h3>
        </div>

        {/* Center: Payment */}
        <div className="md:basis-1/3 text-center space-y-1">
          <h2 className="text-sm font-medium text-gray-500">Payment</h2>
          <h3 className="text-2xl font-bold">
            799<span className="text-lg">$</span>{" "}
            <span className="text-sm text-gray-500">per month</span>
          </h3>
        </div>

        {/* Right: Action Buttons */}
        <div className="md:basis-1/3 flex justify-center md:justify-end space-x-4">
          <Button variant="ghost" className="text-sm text-gray-500 hover:text-black">
            Cancel Subscription
          </Button>

          {/* Change Plan Dialog */}
          <Dialog open={openChangePlan} onOpenChange={setOpenChangePlan}>
            <DialogTrigger asChild>
              <Button variant="link" className="text-blue-500 text-sm">
                Change Plan
              </Button>
            </DialogTrigger>
            <PlanSelectionDialog onClose={() => setOpenChangePlan(false)} />
          </Dialog>
        </div>
      </div>

      {/* Subscriber Used Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-700">Subscriber Used</h3>
      </div>

      {/* Progress Bar & Stats */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Progress Bar & Percentage */}
        <div className="w-full md:w-1/3">
          <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-[#E7FF6E] rounded-full transition-all duration-300"
              style={{ width: "75%" }}
            ></div>
          </div>
          <div className="flex justify-between text-gray-500 text-sm mt-1">
            <span>👤 1216 (75% patients)</span>
            <span>2000 patients</span>
          </div>
        </div>

        {/* Upgrade Button (Center on mobile, Right on desktop) */}
        <Dialog open={openUpgrade} onOpenChange={setOpenUpgrade}>
          <DialogTrigger asChild>
            <Button variant="link" className="text-blue-500 text-sm">
              Upgrade
            </Button>
          </DialogTrigger>
          <PlanSelectionDialog onClose={() => setOpenUpgrade(false)} />
        </Dialog>
      </div>
    </Card>
  )
}

/**
 * PlanSelectionDialog:
 * Renders the "Select a Plan" popup with Basic, Premium, and Enterprise plans.
 * The same dialog is used for both "Change Plan" and "Upgrade" triggers.
 */
function PlanSelectionDialog({ onClose }: { onClose: () => void }) {
  return (
    <DialogContent
      className="
        w-full
        max-w-[95vw]
        sm:max-w-3xl
        max-h-[90vh]
        overflow-y-auto
        rounded-xl
        p-6
        shadow-lg
      "
    >
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold text-gray-800">
          Select a Plan
        </DialogTitle>
        <DialogDescription className="text-gray-500">
          Choose the plan that suits your needs.
        </DialogDescription>
      </DialogHeader>


      {/* Plan Options Grid */}
      <div className="mt-4 grid gap-6 sm:grid-cols-3">
        {/* Basic Plan */}
        <PlanCard
          title="Basic Plan"
          price="799"
          features={[
            "Up to 10 users",
            "Advanced permissions",
            "Slack notif. features",
            "SAML SSO",
          ]}
          label="Most Popular"
          labelColor="#E7FF6E"
          buttonText="Current Plan"
          disabled // Example: if it's the current plan
        />

        {/* Premium Plan */}
        <PlanCard
          title="Premium Plan"
          price="999"
          features={["Up to 20 users", "User roles", "Audit logs", "Priority support"]}
          label="Recommended"
          labelColor="#E7FF6E"
          buttonText="Select Plan"
        />

        {/* Enterprise Plan */}
        <PlanCard
          title="Enterprise Plan"
          price="1999"
          features={[
            "Unlimited users",
            "Dedicated account manager",
            "Custom contract terms",
            "24/7 support",
          ]}
          label="Recommended"
          labelColor="#E7FF6E"
          buttonText="Select Plan"
        />
      </div>
    </DialogContent>
  )
}

/**
 * PlanCard:
 * Renders an individual plan card with title, price, features, optional label, and a button.
 */
function PlanCard({
  title,
  price,
  features,
  label,
  labelColor,
  buttonText,
  disabled = false,
}: {
  title: string
  price: string
  features: string[]
  label?: string
  labelColor?: string
  buttonText: string
  disabled?: boolean
}) {
  return (
    <Card className="border border-gray-200 rounded-xl p-4 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800">{title}</h3>
          {label && (
            <Badge
              className="text-black font-semibold px-2 py-1"
              style={{ backgroundColor: labelColor }}
            >
              {label}
            </Badge>
          )}
        </div>
        <p className="text-3xl font-extrabold">
          ${price}
          <span className="text-lg font-medium text-gray-600">/month</span>
        </p>
      </div>

      {/* Features */}
      <ul className="space-y-1 text-sm text-gray-600 mb-4">
        {features.map((feat, i) => (
          <li key={i}>• {feat}</li>
        ))}
      </ul>

      {/* Action Button */}
      <Button
        disabled={disabled}
        className={`
          mt-auto
          bg-[#E7FF6E]
          text-black
          hover:bg-black
          hover:text-[#E7FF6E]
          font-semibold
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        `}
      >
        {buttonText}
      </Button>
    </Card>
  )
}
