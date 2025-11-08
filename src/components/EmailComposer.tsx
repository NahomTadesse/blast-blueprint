import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, Save, Plus, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { EmailPreviewDialog } from "./EmailPreviewDialog";

interface EmailComposerProps {
  onSave?: (template: EmailTemplate) => void;
  onSend?: (template: EmailTemplate) => void;
}

export interface EmailTemplate {
  subject: string;
  body: string;
  dynamicFields: string[];
}

export const EmailComposer = ({ onSave, onSend }: EmailComposerProps) => {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sendOption, setSendOption] = useState<"now" | "schedule">("now");
  const [scheduleDate, setScheduleDate] = useState("");
  const { toast } = useToast();

  const availableDynamicFields = [
    { key: "{{name}}", label: "Recipient Name" },
    { key: "{{email}}", label: "Recipient Email" },
    { key: "{{company}}", label: "Company" },
    { key: "{{location}}", label: "Location" },
    { key: "{{phone}}", label: "Phone" },
    { key: "{{custom1}}", label: "Custom Field 1" },
    { key: "{{custom2}}", label: "Custom Field 2" },
  ];

  const insertDynamicField = (field: string) => {
    setBody(prev => prev + field);
  };

  const getDynamicFieldsUsed = () => {
    const fields = availableDynamicFields
      .map(f => f.key)
      .filter(key => subject.includes(key) || body.includes(key));
    return fields;
  };

  const handleSave = () => {
    if (!subject || !body) {
      toast({
        title: "Missing Information",
        description: "Please fill in subject and body",
        variant: "destructive",
      });
      return;
    }

    const template: EmailTemplate = {
      subject,
      body,
      dynamicFields: getDynamicFieldsUsed(),
    };

    onSave?.(template);
    toast({
      title: "Template Saved",
      description: "Your email template has been saved successfully",
    });
  };

  const handleSend = () => {
    if (!subject || !body) {
      toast({
        title: "Missing Information",
        description: "Please fill in subject and body",
        variant: "destructive",
      });
      return;
    }

    const template: EmailTemplate = {
      subject,
      body,
      dynamicFields: getDynamicFieldsUsed(),
    };

    onSend?.(template);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="subject">Email Subject</Label>
            <Input
              id="subject"
              placeholder="e.g., Hi {{name}}, we have an exciting opportunity..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="body">Email Body</Label>
            <Textarea
              id="body"
              placeholder="Write your email content here... Use dynamic fields like {{name}}, {{company}}, etc."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="mt-2 min-h-[300px]"
            />
          </div>

          <div>
            <Label className="mb-2 block">Insert Dynamic Fields</Label>
            <div className="flex flex-wrap gap-2">
              {availableDynamicFields.map(field => (
                <Button
                  key={field.key}
                  variant="outline"
                  size="sm"
                  onClick={() => insertDynamicField(field.key)}
                >
                  <Plus className="mr-1 h-3 w-3" />
                  {field.label}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Click to insert dynamic fields that will be replaced with actual contact data
            </p>
          </div>

          <Separator />

          <div>
            <Label className="mb-2 block">Dynamic Fields Used</Label>
            <div className="flex flex-wrap gap-2">
              {getDynamicFieldsUsed().length > 0 ? (
                getDynamicFieldsUsed().map(field => (
                  <Badge key={field} variant="secondary">
                    {field}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">
                  No dynamic fields used yet
                </span>
              )}
            </div>
          </div>

          <Separator />

          <div>
            <Label className="mb-2 block">Send Options</Label>
            <div className="space-y-3">
              <Select value={sendOption} onValueChange={(value: "now" | "schedule") => setSendOption(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="now">Send Immediately</SelectItem>
                  <SelectItem value="schedule">Schedule for Later</SelectItem>
                </SelectContent>
              </Select>

              {sendOption === "schedule" && (
                <div>
                  <Label htmlFor="schedule-date">Schedule Date & Time</Label>
                  <Input
                    id="schedule-date"
                    type="datetime-local"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="mt-2"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2 justify-end flex-wrap">
            <Button variant="outline" onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <EmailPreviewDialog subject={subject} body={body}>
              <Button variant="outline">Preview & Test</Button>
            </EmailPreviewDialog>
            <Button onClick={handleSend}>
              {sendOption === "schedule" ? (
                <>
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Send
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send Campaign
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
