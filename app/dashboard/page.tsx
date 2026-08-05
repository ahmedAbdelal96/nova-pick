import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  MessageSquare,
  Eye,
  TrendingUp,
  Clock,
  Settings,
  ImageIcon,
} from "lucide-react";

const stats = [
  {
    label: "Unread Messages",
    value: "12",
    change: "+8 this week",
    icon: MessageSquare,
    trend: "up",
  },
  {
    label: "Monthly Views",
    value: "4,521",
    change: "+22% vs last month",
    icon: Eye,
    trend: "up",
  },
  {
    label: "Active Leads",
    value: "34",
    change: "+4 this week",
    icon: TrendingUp,
    trend: "up",
  },
  {
    label: "System Uptime",
    value: "99.98%",
    change: "Stable",
    icon: Clock,
    trend: "neutral",
  },
];

const recentActivity = [
  {
    type: "contact",
    message: "New contact from John Doe",
    time: "2 minutes ago",
  },
  {
    type: "system",
    message: "Scheduled maintenance completed",
    time: "1 hour ago",
  },
  {
    type: "contact",
    message: "Message from Tech Corp replied",
    time: "5 hours ago",
  },
  {
    type: "contact",
    message: "New lead submission from Global Inc.",
    time: "Yesterday",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your website.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {stat.trend === "up" && (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                )}
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-1">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates from your website</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div
                    className={`h-2 w-2 mt-2 rounded-full ${
                      activity.type === "contact"
                        ? "bg-blue-500"
                        : "bg-green-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks you might want to perform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/dashboard/contacts">
                <MessageSquare className="mr-2 h-4 w-4" />
                View Messages
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/banners">
                <ImageIcon className="mr-2 h-4 w-4" />
                Manage Banners
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/settings">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/" target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                View Website
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
