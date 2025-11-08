import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Mail, Calendar, Users, Zap } from "lucide-react";
import { EmailComposer, EmailTemplate } from "@/components/EmailComposer";
import { AutomationWorkflow } from "@/components/AutomationWorkflow";
import { useToast } from "@/hooks/use-toast";

const templatesData = [
  { id: 1, name: "Newsletter Template", category: "Newsletter", preview: "Modern newsletter layout" },
  { id: 2, name: "Product Launch", category: "Promotional", preview: "Product showcase design" },
  { id: 3, name: "Welcome Series", category: "Onboarding", preview: "Welcome email template" },
];

const Campaigns = () => {
  const [showComposer, setShowComposer] = useState(false);
  const { toast } = useToast();

  const handleSaveTemplate = (template: EmailTemplate) => {
    console.log("Saving template:", template);
  };

  const handleSendCampaign = (template: EmailTemplate) => {
    console.log("Sending campaign:", template);
    toast({
      title: "Campaign Ready",
      description: "Your campaign is ready to send. Connect to contacts to proceed.",
    });
  };

  if (showComposer) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => setShowComposer(false)}>
            Back to Campaigns
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Create Email Campaign</h1>
            <p className="text-muted-foreground mt-1">Design your email with dynamic fields</p>
          </div>
        </div>
        <EmailComposer onSave={handleSaveTemplate} onSend={handleSendCampaign} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Campaigns & Automation</h1>
          <p className="text-muted-foreground mt-1">Create campaigns and automated workflows</p>
        </div>
        <Button onClick={() => setShowComposer(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Campaign
        </Button>
      </div>

      <Tabs defaultValue="campaigns" className="w-full">
        <TabsList>
          <TabsTrigger value="campaigns">Email Campaigns</TabsTrigger>
          <TabsTrigger value="automation">
            <Zap className="mr-2 h-4 w-4" />
            Automation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-6">

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setShowComposer(true)}>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent mb-4">
            <Mail className="h-6 w-6 text-accent-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Start from Scratch</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Design your email with dynamic fields and personalization
          </p>
          <Button variant="outline" className="w-full">Create</Button>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent mb-4">
            <Calendar className="h-6 w-6 text-accent-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Schedule Campaign</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Plan and schedule your email sends
          </p>
          <Button variant="outline" className="w-full">Schedule</Button>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent mb-4">
            <Users className="h-6 w-6 text-accent-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Segment & Send</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Target specific contact segments
          </p>
          <Button variant="outline" className="w-full">Segment</Button>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Email Templates</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templatesData.map((template) => (
            <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-accent to-muted flex items-center justify-center">
                <Mail className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-1">{template.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{template.preview}</p>
                <Button variant="outline" size="sm" className="w-full">Use Template</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
        </TabsContent>

        <TabsContent value="automation">
          <AutomationWorkflow />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Campaigns;
