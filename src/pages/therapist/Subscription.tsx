import Layout from "@/components/therapist/layout/Layout";
import SubscriptionPlan from "@/components/therapist/subscription/SubscriptionPlan";
import PaymentMethod from "@/components/therapist/subscription/PaymentMethod";
import BillingHistory from "@/components/therapist/subscription/BillingHistory";

export default function Subscription() {
  return (
    <Layout title="Subscription">
      <div className="p-4 space-y-8">
        {/* Subscription Plan Card */}
        <SubscriptionPlan />

        {/* Payment Method Section */}
        <PaymentMethod />

        {/* Billing History Section */}
        <BillingHistory />
      </div>
    </Layout>
  );
}
