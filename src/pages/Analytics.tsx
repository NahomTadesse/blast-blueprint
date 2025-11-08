import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/StatCard";
import { ResponseTracking } from "@/components/ResponseTracking";
import { TrendingUp, MousePointer, Mail, UserMinus, Activity } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const performanceData = [
  { name: "Opened", value: 4523, color: "hsl(var(--primary))" },
  { name: "Clicked", value: 1876, color: "hsl(var(--secondary))" },
  { name: "Unopened", value: 2341, color: "hsl(var(--muted))" },
];

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics & Response Tracking</h1>
        <p className="text-muted-foreground mt-1">Comprehensive campaign performance and engagement monitoring</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Campaign Overview</TabsTrigger>
          <TabsTrigger value="responses">
            <Activity className="mr-2 h-4 w-4" />
            Response Tracking
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Opens"
              value="4,523"
              change="+18.2%"
              trend="up"
              icon={Mail}
            />
            <StatCard
              title="Click-through Rate"
              value="23.5%"
              change="+5.4%"
              trend="up"
              icon={MousePointer}
            />
            <StatCard
              title="Engagement Rate"
              value="41.2%"
              change="+12.1%"
              trend="up"
              icon={TrendingUp}
            />
            <StatCard
              title="Unsubscribes"
              value="48"
              change="-3.2%"
              trend="up"
              icon={UserMinus}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Campaign Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={performanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "6px"
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Top Performing Campaigns</h3>
              <div className="space-y-4">
                {[
                  { name: "Summer Sale 2025", rate: "48.3%", sends: 5432 },
                  { name: "Product Launch", rate: "43.7%", sends: 3210 },
                  { name: "Weekly Newsletter", rate: "39.8%", sends: 8765 },
                  { name: "Welcome Series", rate: "52.1%", sends: 2103 },
                ].map((campaign, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div>
                      <p className="font-medium">{campaign.name}</p>
                      <p className="text-sm text-muted-foreground">{campaign.sends.toLocaleString()} sends</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{campaign.rate}</p>
                      <p className="text-xs text-muted-foreground">Open rate</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="responses">
          <ResponseTracking />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;
