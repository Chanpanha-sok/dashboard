import Link from "next/link";
import {
  ArrowUpRight,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const metrics = [
  {
    label: "Total revenue",
    value: "$24,780",
    change: "+12.5%",
    icon: DollarSign,
  },
  {
    label: "Orders",
    value: "1,429",
    change: "+8.2%",
    icon: ShoppingCart,
  },
  {
    label: "Customers",
    value: "892",
    change: "+6.4%",
    icon: Users,
  },
  {
    label: "Products",
    value: "248",
    change: "+3.1%",
    icon: Package,
  },
];

const recentOrders = [
  { id: "#ORD-1048", customer: "Sok Dara", product: "Wireless Headphones", amount: "$129.00", status: "Completed" },
  { id: "#ORD-1047", customer: "Srey Leak", product: "Smart Watch", amount: "$249.00", status: "Processing" },
  { id: "#ORD-1046", customer: "Piseth Heng", product: "Running Shoes", amount: "$89.00", status: "Completed" },
  { id: "#ORD-1045", customer: "Dara Kim", product: "Travel Backpack", amount: "$64.00", status: "Pending" },
];

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-2 md:p-4">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Overview</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
            Welcome back
          </h1>
        </div>
        <Button render={<Link href="/products" />}>
          View store
          <ArrowUpRight />
        </Button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.label}>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  {metric.label}
                </CardTitle>
                <CardAction>
                  <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                    <Icon className="size-4" />
                  </div>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-xs text-emerald-600">
                  {metric.change} <span className="text-muted-foreground">from last month</span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,.8fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Recent orders</CardTitle>
            <CardAction>
              <Button variant="outline" size="sm" render={<Link href="/dashboard/products" />}>
                View all
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground">
                  <tr className="border-b">
                    <th className="py-3 pr-4 font-medium">Order</th>
                    <th className="py-3 pr-4 font-medium">Customer</th>
                    <th className="py-3 pr-4 font-medium">Product</th>
                    <th className="py-3 pr-4 font-medium">Amount</th>
                    <th className="py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="py-4 pr-4 font-medium">{order.id}</td>
                      <td className="py-4 pr-4">{order.customer}</td>
                      <td className="py-4 pr-4">{order.product}</td>
                      <td className="py-4 pr-4 font-medium">{order.amount}</td>
                      <td className="py-4">
                        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-3 pt-4" aria-label="Monthly sales chart">
              {[42, 58, 45, 72, 64, 88, 76, 92, 68, 82, 74, 96].map((height, index) => (
                <div key={index} className="flex h-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-md bg-primary/80 transition-opacity hover:opacity-70"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
