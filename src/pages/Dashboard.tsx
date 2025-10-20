import { StatCard } from "@/components/StatCard";
import { Users, Send, MailOpen, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import heroImage from "@/assets/hero-email.jpg";

const campaignData = [
  { name: "Mon", sent: 1200, opened: 850 },
  { name: "Tue", sent: 1500, opened: 1100 },
  { name: "Wed", sent: 1800, opened: 1300 },
  { name: "Thu", sent: 2200, opened: 1650 },
  { name: "Fri", sent: 2600, opened: 1950 },
  { name: "Sat", sent: 1400, opened: 980 },
  { name: "Sun", sent: 1100, opened: 770 },
];

const recentCampaigns = [
  { name: "Summer Sale 2025", sent: 5432, opened: 3821, clicks: 1245, status: "Completed" },
  { name: "Product Launch", sent: 3210, opened: 2103, clicks: 892, status: "Completed" },
  { name: "Weekly Newsletter", sent: 8765, opened: 5234, clicks: 2103, status: "Sending" },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl">
        <img src={heroImage} alt="Email Marketing" className="h-64 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80 flex items-center">
          <div className="px-8 text-primary-foreground">
            <h1 className="text-4xl font-bold mb-2">Welcome to MailFlow</h1>
            <p className="text-lg mb-4 opacity-90">Your powerful email marketing platform</p>
            <Button size="lg" variant="secondary">Create Campaign</Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Contacts"
          value="24,532"
          change="+12.5%"
          trend="up"
          icon={Users}
        />
        <StatCard
          title="Campaigns Sent"
          value="156"
          change="+8.2%"
          trend="up"
          icon={Send}
        />
        <StatCard
          title="Avg. Open Rate"
          value="42.3%"
          change="+3.1%"
          trend="up"
          icon={MailOpen}
        />
        <StatCard
          title="Click Rate"
          value="18.7%"
          change="-1.4%"
          trend="down"
          icon={TrendingUp}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Campaign Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px"
                }}
              />
              <Bar dataKey="sent" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="opened" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Weekly Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px"
                }}
              />
              <Line 
                type="monotone" 
                dataKey="opened" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Campaigns */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Campaigns</h3>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-sm text-muted-foreground">
                <th className="pb-3 font-medium">Campaign</th>
                <th className="pb-3 font-medium">Sent</th>
                <th className="pb-3 font-medium">Opened</th>
                <th className="pb-3 font-medium">Clicks</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((campaign, idx) => (
                <tr key={idx} className="border-b last:border-0">
                  <td className="py-3 font-medium">{campaign.name}</td>
                  <td className="py-3 text-muted-foreground">{campaign.sent.toLocaleString()}</td>
                  <td className="py-3 text-muted-foreground">{campaign.opened.toLocaleString()}</td>
                  <td className="py-3 text-muted-foreground">{campaign.clicks.toLocaleString()}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      campaign.status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-blue-100 text-blue-800"
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
