import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, MoreHorizontal, Plus } from "lucide-react";

export default function PaymentMethod() {
  const [selected, setSelected] = useState("credit");

  const paymentMethods = [
    {
      id: "credit",
      type: "Credit Card",
      logo: "/images/mastercard.png",
      number: "**** **** **** 5647",
    },
    {
      id: "debit",
      type: "Debit Card",
      logo: "/images/visa.png",
      number: "**** **** **** 5647",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Payment Method</h2>

      {/* Horizontal Scroll Container for 3 columns */}
      <div className="overflow-x-auto">
        <div className="grid grid-cols-3 gap-6 w-[1024px]">
          {paymentMethods.map((method) => (
            <Card
              key={method.id}
              onClick={() => setSelected(method.id)}
              className={`relative w-full max-w-[320px] p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                selected === method.id ? "border-[#E7FF6E] shadow-lg" : "border-gray-300"
              }`}
            >
              {/* Selected Indicator (Repositioned to avoid being cut off) */}
              {selected === method.id && (
                <div className="absolute top-2 right-2 bg-[#E7FF6E] text-white rounded-full p-1 w-8 h-8 flex items-center justify-center shadow-md">
                  <CheckCircle className="w-5 h-5 text-black" />
                </div>
              )}

              {/* Card Details */}
              <CardContent className="space-y-4">
                <h3 className="text-lg font-semibold">{method.type}</h3>
                <div className="flex items-center space-x-3">
                  <img src={method.logo} alt={method.type} className="w-12 h-auto" />
                  <span className="text-gray-600 text-lg">{method.number}</span>
                </div>
                {/* More Options */}
                <Button variant="ghost" size="icon" className="absolute bottom-3 right-3">
                  <MoreHorizontal className="w-6 h-6 text-gray-500" />
                </Button>
              </CardContent>
            </Card>
          ))}

          {/* Add New Card */}
          <Card
            onClick={() => alert("Add new payment method")}
            className="w-full max-w-[320px] p-6 flex flex-col items-center justify-center border-2 border-gray-300 cursor-pointer hover:bg-gray-100 transition-all duration-300 rounded-lg"
          >
            <div className="flex flex-col items-center text-gray-500">
              <Plus className="w-10 h-10" />
              <span className="text-lg font-semibold mt-2">Add Card</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
