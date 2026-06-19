"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Crown, Gift } from "lucide-react"

const PurchaseModules = () => {
  const handlePurchase = () => {
    // Razorpay redirect
    window.location.href = "https://razorpay.com/payment-link/your-link-id"
  }

  return (
    <section className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-3xl font-bold text-yellow-400 mb-12">
          Choose Your Plan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Free Plan */}
          <Card className="group bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg hover:border-yellow-400 hover:shadow-yellow-400/30 transition-all duration-300">
            <CardContent className="p-8 flex flex-col items-center space-y-6">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-yellow-400/10 group-hover:bg-yellow-400/20 transition-colors">
                <Gift className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Free</h3>
              <p className="text-gray-400 text-center">
                Explore the basics of BCM with limited access.
              </p>
              <ul className="text-gray-400 text-sm space-y-1 text-left">
                <li>✔ Process & Service Mapping</li>
                <li>✔ BCM Manual (basic view)</li>
                <li>✔ BCM Policy</li>
              </ul>
              <Button
                size="lg"
                className="w-full bg-zinc-800 hover:bg-yellow-400 text-white hover:text-black font-semibold rounded-xl transition-all"
              >
                Start Free
              </Button>
            </CardContent>
          </Card>

          {/* Premium Plan */}
          <Card className="group bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg hover:border-yellow-400 hover:shadow-yellow-400/30 transition-all duration-300">
            <CardContent className="p-8 flex flex-col items-center space-y-6">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-yellow-400/10 group-hover:bg-yellow-400/20 transition-colors">
                <Crown className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Premium</h3>
              <p className="text-gray-400 text-center">
                Unlock all modules, advanced dashboards, and priority support.
              </p>
              <ul className="text-gray-400 text-sm space-y-1 text-left">
                <li>✔ Business Impact Analysis (BIA)</li>
                <li>✔ Risk Assessment & KRIs</li>
                <li>✔ Recovery Strategy</li>
                <li>✔ Crisis Management Dashboard</li>
                <li>✔ BCM Procedures & BCM Plan</li>
                <li>✔ Admin Panel + Training & Testing</li>
              </ul>
              <Button
                size="lg"
                onClick={handlePurchase}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-xl transition-all"
              >
                Purchase Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default PurchaseModules
