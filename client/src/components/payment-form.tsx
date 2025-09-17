import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, CreditCard } from "lucide-react";
import { FaCcVisa, FaCcMastercard, FaCcPaypal } from "react-icons/fa";

const paymentSchema = z.object({
  cardNumber: z.string().min(16, "Card number is required"),
  expiryDate: z.string().min(5, "Expiry date is required"),
  cvv: z.string().min(3, "CVV is required"),
  cardholderName: z.string().min(1, "Cardholder name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
});

type PaymentForm = z.infer<typeof paymentSchema>;

interface PaymentFormProps {
  totalAmount: number;
  currency: string;
  onBack: () => void;
  onPayment: (paymentData: PaymentForm) => void;
}

export default function PaymentForm({ 
  totalAmount, 
  currency, 
  onBack, 
  onPayment 
}: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  const form = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: "4532 1234 5678 9012",
      expiryDate: "12/25",
      cvv: "123",
      cardholderName: "John Doe",
      address: "123 Main Street",
      city: "New York",
      zipCode: "10001",
    },
  });

  const onSubmit = async (data: PaymentForm) => {
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      onPayment(data);
      setProcessing(false);
    }, 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div>
            <div className="mb-6">
              <h4 className="font-medium mb-4">Payment Method</h4>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <button 
                  type="button"
                  className={`p-3 border rounded-lg transition-colors flex items-center justify-center ${
                    paymentMethod === "visa" ? "border-primary bg-primary/5" : "border-input hover:bg-accent"
                  }`}
                  onClick={() => setPaymentMethod("visa")}
                  data-testid="button-payment-visa"
                >
                  <FaCcVisa className="text-2xl text-blue-600" />
                </button>
                <button 
                  type="button"
                  className={`p-3 border rounded-lg transition-colors flex items-center justify-center ${
                    paymentMethod === "card" ? "border-primary bg-primary/5" : "border-input hover:bg-accent"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                  data-testid="button-payment-mastercard"
                >
                  <FaCcMastercard className="text-2xl text-red-600" />
                </button>
                <button 
                  type="button"
                  className={`p-3 border rounded-lg transition-colors flex items-center justify-center ${
                    paymentMethod === "paypal" ? "border-primary bg-primary/5" : "border-input hover:bg-accent"
                  }`}
                  onClick={() => setPaymentMethod("paypal")}
                  data-testid="button-payment-paypal"
                >
                  <FaCcPaypal className="text-2xl text-blue-500" />
                </button>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="cardNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Card Number</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="1234 5678 9012 3456" 
                          data-testid="input-card-number"
                          {...field} 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="expiryDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Expiry Date</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="MM/YY" 
                            data-testid="input-expiry-date"
                            {...field} 
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="cvv"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>CVV</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="123" 
                            data-testid="input-cvv"
                            {...field} 
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="cardholderName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cardholder Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter cardholder name" 
                          data-testid="input-cardholder-name"
                          {...field} 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="mt-6">
                  <h4 className="font-medium mb-4">Billing Address</h4>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input 
                              placeholder="Street Address" 
                              data-testid="input-address"
                              {...field} 
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                placeholder="City" 
                                data-testid="input-city"
                                {...field} 
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="zipCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                placeholder="ZIP Code" 
                                data-testid="input-zip-code"
                                {...field} 
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </Form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-muted/30 rounded-lg p-6">
              <h4 className="font-medium mb-4">Order Summary</h4>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span>Flight (2 passengers)</span>
                  <span data-testid="text-flight-price">$840.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Extra Legroom (2 seats)</span>
                  <span data-testid="text-extra-legroom">$60.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Fees</span>
                  <span data-testid="text-taxes">$120.00</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span data-testid="text-total">{currency}{totalAmount}</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h5 className="font-medium mb-2">Flight Details</h5>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <div data-testid="text-route">New York (NYC) → Los Angeles (LAX)</div>
                  <div data-testid="text-date">March 15, 2024 - March 22, 2024</div>
                  <div data-testid="text-passengers">2 Adults</div>
                  <div data-testid="text-seats">Seats: 10C, 10D</div>
                </div>
              </div>

              <Button 
                onClick={form.handleSubmit(onSubmit)}
                disabled={processing}
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
                data-testid="button-complete-booking"
              >
                <Lock className="mr-2 h-5 w-5" />
                {processing ? "Processing..." : "Complete Booking"}
              </Button>
              
              <p className="text-xs text-muted-foreground mt-4 text-center">
                Your payment information is secure and encrypted
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <Button 
            variant="outline" 
            onClick={onBack}
            data-testid="button-payment-back"
          >
            Back
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
