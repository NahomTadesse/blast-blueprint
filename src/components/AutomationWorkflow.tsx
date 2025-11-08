import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Zap, Clock, Mail, ArrowRight, Play, Pause } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Workflow {
  id: string;
  name: string;
  trigger: string;
  steps: WorkflowStep[];
  status: "active" | "paused" | "draft";
  stats: { sent: number; opens: number; clicks: number };
}

interface WorkflowStep {
  id: string;
  type: "email" | "wait" | "condition";
  data: any;
  delay?: string;
}

export const AutomationWorkflow = () => {
  const [workflows, setWorkflows] = useState<Workflow[]>([
    {
      id: "1",
      name: "Welcome Series",
      trigger: "New Subscriber",
      steps: [
        { id: "1", type: "email", data: { subject: "Welcome!" } },
        { id: "2", type: "wait", data: { duration: "2 days" } },
        { id: "3", type: "email", data: { subject: "Getting Started Guide" } },
      ],
      status: "active",
      stats: { sent: 234, opens: 189, clicks: 67 },
    },
    {
      id: "2",
      name: "Re-engagement Campaign",
      trigger: "No Opens in 30 Days",
      steps: [
        { id: "1", type: "email", data: { subject: "We miss you!" } },
        { id: "2", type: "wait", data: { duration: "3 days" } },
        { id: "3", type: "condition", data: { check: "opened" } },
      ],
      status: "active",
      stats: { sent: 156, opens: 92, clicks: 34 },
    },
  ]);
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  const triggers = [
    { value: "new_subscriber", label: "New Subscriber" },
    { value: "tag_added", label: "Tag Added" },
    { value: "no_activity", label: "No Activity (X days)" },
    { value: "clicked_link", label: "Clicked Link" },
    { value: "opened_email", label: "Opened Email" },
    { value: "date_based", label: "Date/Anniversary" },
  ];

  const toggleWorkflowStatus = (id: string) => {
    setWorkflows(workflows.map(wf => 
      wf.id === id 
        ? { ...wf, status: wf.status === "active" ? "paused" : "active" }
        : wf
    ));
    toast({
      title: "Workflow Updated",
      description: "Workflow status has been changed",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Automation Workflows</h2>
          <p className="text-muted-foreground">Create automated email sequences and drip campaigns</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Workflow
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Automation Workflow</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="workflow-name">Workflow Name</Label>
                <Input
                  id="workflow-name"
                  placeholder="e.g., Onboarding Series"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="trigger">Trigger</Label>
                <Select>
                  <SelectTrigger id="trigger" className="mt-2">
                    <SelectValue placeholder="Select a trigger" />
                  </SelectTrigger>
                  <SelectContent>
                    {triggers.map(trigger => (
                      <SelectItem key={trigger.value} value={trigger.value}>
                        {trigger.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="border rounded-lg p-4 bg-muted/50">
                <div className="text-sm font-medium mb-3">Workflow Steps</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>Step 1: Send Email</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Step 2: Wait (2 days)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>Step 3: Send Follow-up</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Step
                </Button>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsCreating(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  setIsCreating(false);
                  toast({
                    title: "Workflow Created",
                    description: "Your automation workflow has been created",
                  });
                }}>
                  Create Workflow
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {workflows.map(workflow => (
          <Card key={workflow.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{workflow.name}</h3>
                    <Badge variant={workflow.status === "active" ? "default" : "secondary"}>
                      {workflow.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Trigger: {workflow.trigger}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleWorkflowStatus(workflow.id)}
              >
                {workflow.status === "active" ? (
                  <>
                    <Pause className="mr-2 h-4 w-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Activate
                  </>
                )}
              </Button>
            </div>

            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
              {workflow.steps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-2 flex-shrink-0">
                  <Card className="p-3 min-w-[140px]">
                    <div className="flex items-center gap-2">
                      {step.type === "email" && <Mail className="h-4 w-4 text-primary" />}
                      {step.type === "wait" && <Clock className="h-4 w-4 text-muted-foreground" />}
                      <div className="text-xs">
                        <div className="font-medium capitalize">{step.type}</div>
                        {step.type === "email" && (
                          <div className="text-muted-foreground">{step.data.subject}</div>
                        )}
                        {step.type === "wait" && (
                          <div className="text-muted-foreground">{step.data.duration}</div>
                        )}
                      </div>
                    </div>
                  </Card>
                  {index < workflow.steps.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <div className="text-2xl font-bold">{workflow.stats.sent}</div>
                <div className="text-sm text-muted-foreground">Emails Sent</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{workflow.stats.opens}</div>
                <div className="text-sm text-muted-foreground">Total Opens</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{workflow.stats.clicks}</div>
                <div className="text-sm text-muted-foreground">Total Clicks</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};