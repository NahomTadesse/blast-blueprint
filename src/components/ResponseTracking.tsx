import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MailOpen, MousePointerClick, Reply, XCircle, TrendingUp, Clock } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ResponseTrackingProps {
  campaignId?: string;
}

export const ResponseTracking = ({ campaignId }: ResponseTrackingProps) => {
  const engagementData = [
    { date: "Mon", opens: 145, clicks: 67, replies: 23 },
    { date: "Tue", opens: 189, clicks: 89, replies: 31 },
    { date: "Wed", opens: 167, clicks: 78, replies: 28 },
    { date: "Thu", opens: 203, clicks: 95, replies: 35 },
    { date: "Fri", opens: 178, clicks: 82, replies: 29 },
    { date: "Sat", opens: 92, clicks: 41, replies: 14 },
    { date: "Sun", opens: 87, clicks: 38, replies: 12 },
  ];

  const hourlyData = [
    { hour: "12am", rate: 12 },
    { hour: "3am", rate: 8 },
    { hour: "6am", rate: 15 },
    { hour: "9am", rate: 45 },
    { hour: "12pm", rate: 62 },
    { hour: "3pm", rate: 48 },
    { hour: "6pm", rate: 35 },
    { hour: "9pm", rate: 28 },
  ];

  const recentReplies = [
    {
      id: 1,
      contact: "Sarah Johnson",
      email: "sarah.j@example.com",
      sentiment: "positive",
      preview: "Thanks for reaching out! I'm interested in learning more...",
      time: "2 hours ago",
    },
    {
      id: 2,
      contact: "Michael Chen",
      email: "m.chen@company.com",
      sentiment: "neutral",
      preview: "Can you send me more information about pricing?",
      time: "5 hours ago",
    },
    {
      id: 3,
      contact: "Emma Williams",
      email: "emma.w@email.com",
      sentiment: "negative",
      preview: "Please remove me from your mailing list.",
      time: "1 day ago",
    },
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "negative":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Response Tracking & Analytics</h2>
        <p className="text-muted-foreground">Real-time engagement and response monitoring</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <MailOpen className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold">68.5%</div>
              <div className="text-sm text-muted-foreground">Open Rate</div>
              <Progress value={68.5} className="mt-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
              <MousePointerClick className="h-6 w-6 text-secondary" />
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold">34.2%</div>
              <div className="text-sm text-muted-foreground">Click Rate</div>
              <Progress value={34.2} className="mt-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
              <Reply className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold">12.8%</div>
              <div className="text-sm text-muted-foreground">Reply Rate</div>
              <Progress value={12.8} className="mt-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900">
              <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold">2.3%</div>
              <div className="text-sm text-muted-foreground">Bounce Rate</div>
              <Progress value={2.3} className="mt-2" />
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="engagement" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="engagement">Engagement Timeline</TabsTrigger>
          <TabsTrigger value="timing">Best Send Times</TabsTrigger>
          <TabsTrigger value="replies">Recent Replies</TabsTrigger>
        </TabsList>

        <TabsContent value="engagement">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Weekly Engagement</h3>
              <p className="text-sm text-muted-foreground">Track opens, clicks, and replies over time</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="opens" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line type="monotone" dataKey="clicks" stroke="hsl(var(--secondary))" strokeWidth={2} />
                <Line type="monotone" dataKey="replies" stroke="hsl(142 76% 36%)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="timing">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Optimal Send Times</h3>
                <p className="text-sm text-muted-foreground">When your audience is most engaged</p>
              </div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                Peak: 12pm-3pm
              </Badge>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="rate" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="replies">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Recent Replies</h3>
              <p className="text-sm text-muted-foreground">AI-analyzed sentiment and responses</p>
            </div>
            <div className="space-y-4">
              {recentReplies.map((reply) => (
                <Card key={reply.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-semibold">{reply.contact}</div>
                      <div className="text-sm text-muted-foreground">{reply.email}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSentimentColor(reply.sentiment)}>
                        {reply.sentiment}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {reply.time}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mb-3 text-muted-foreground italic">"{reply.preview}"</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View Full Reply</Button>
                    <Button variant="outline" size="sm">
                      <Reply className="mr-1 h-3 w-3" />
                      Respond
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};