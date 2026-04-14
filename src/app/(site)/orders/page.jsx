import { getAllOrdersService } from "@services/orderService";
import { Card, CardContent } from "@/components/ui/card";

export default async function Page() {
    const orders = await getAllOrdersService();

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-5xl mx-auto px-6 py-14">
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                        Ordered products
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm">
                        {orders.length} order{orders.length !== 1 ? "s" : ""} from your account.
                    </p>
                </div>

                {orders.length === 0 ? (
                    <div className="border border-gray-200 rounded-2xl py-24 text-center text-gray-400 text-sm">
                        You have no orders yet.
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <OrderCard key={order.orderId} order={order} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function OrderCard({ order }) {
    const formattedDate = order.orderDate
        ? new Date(order.orderDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        })
        : "—";

    const lineItems = order.orderDetailsResponse?.length ?? 0;

    return (
        <Card className="border border-gray-200 rounded-2xl shadow-none">
            <CardContent className="p-0">
                {/* Top Row */}
                <div className="px-7 pt-6 pb-5 flex items-start justify-between">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                            Order
                        </p>
                        <p className="text-lg font-semibold text-gray-900 tracking-tight">
                            #{order.orderId}
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                            Total
                        </p>
                        <p className="text-lg font-semibold text-gray-900">
                            ${Number(order.totalAmount ?? 0).toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* Meta */}
                <div className="px-7 pb-5 grid grid-cols-2 gap-y-4 gap-x-8">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-0.5">
                            User ID
                        </p>
                        <p className="text-sm text-gray-700">{order.appUserId}</p>
                    </div>

                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-0.5">
                            Order date
                        </p>
                        <p className="text-sm text-gray-700">{formattedDate}</p>
                    </div>

                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-0.5">
                            Line items
                        </p>
                        <p className="text-sm text-gray-700">{lineItems}</p>
                    </div>
                </div>

                {/* Order Details */}
                {order.orderDetailsResponse?.length > 0 && (
                    <div className="mx-7 mb-6 border border-gray-100 rounded-xl overflow-hidden">
                        <div className="px-5 py-3 bg-gray-50">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                                Order Details
                            </p>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {order.orderDetailsResponse.map((detail, i) => (
                                <div
                                    key={i}
                                    className="px-5 py-3 flex items-center justify-between text-sm"
                                >
                  <span className="text-gray-500">
                    Product{" "}
                      <span className="font-semibold text-gray-900">
                      {detail.productName}
                    </span>
                  </span>

                                    <div className="flex items-center gap-10">
                    <span className="text-gray-500">
                      Qty {detail.orderQty}
                    </span>

                                        <span className="text-gray-900 font-medium w-16 text-right">
                      ${Number(detail.orderTotal ?? 0).toFixed(2)}
                    </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}