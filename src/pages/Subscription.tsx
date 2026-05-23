import Layout from "@/components/layout/Layout";
import SubscriptionPlan from "@/components/subscription/SubscriptionPlan";
import PaymentMethod from "@/components/subscription/PaymentMethod"; 
import BillingHistory from "@/components/subscription/BillingHistory";
export default function Subscription() {
  return (
    <Layout title="Subscription">
      <div className="p-6 space-y-6">
        {/* Subscription Plan Section */}
        <SubscriptionPlan />

        {/* Payment Method Section */}
        <PaymentMethod />

        {/* Billing History Section */}
        <BillingHistory />
      </div>
    </Layout>
  );
}
