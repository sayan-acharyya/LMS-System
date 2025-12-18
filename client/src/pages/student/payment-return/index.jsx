import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { captureAndFinalizePaymentService } from "@/services";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function PaypalPaymentReturnPage() {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const paymentId = params.get("paymentId");
    const payerId = params.get("PayerID");

    useEffect(() => {
        if (paymentId && payerId) {
            async function capturePayment() {
                const orderId = JSON.parse(sessionStorage.getItem("currentOrderId"));

                const response = await captureAndFinalizePaymentService(
                    paymentId,
                    payerId,
                    orderId
                );

                if (response?.success) {
                    sessionStorage.removeItem("currentOrderId");
                    window.location.href = "/student-courses";
                }
            }

            capturePayment();
        }
    }, [payerId, paymentId]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md shadow-lg border rounded-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-xl font-semibold text-gray-800">
                        Processing Your Payment
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4 py-6">
                    {/* ✅ Animated Loader */}
                    <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />

                    {/* ✅ Message */}
                    <p className="text-gray-600 text-center text-sm">
                        Please wait while we confirm your payment.<br />
                        This may take a few seconds...
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

export default PaypalPaymentReturnPage;