import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Send, Eye, Save, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
  const [showPreview, setShowPreview] = useState(false);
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

  const renderPreview = (text: string) => {
    return text.replace(/\{\{(\w+)\}\}/g, '<span class="bg-accent px-1 rounded">[$1]</span>');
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
            <div className="flex items-center justify-between mb-2">
              <Label>Dynamic Fields Used</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
              >
                <Eye className="mr-2 h-4 w-4" />
                {showPreview ? "Hide" : "Show"} Preview
              </Button>
            </div>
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

          {showPreview && (
            <Card className="p-4 bg-muted/50">
              <div className="text-sm font-medium mb-2">Preview Example</div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Subject: </span>
                  <span dangerouslySetInnerHTML={{ __html: renderPreview(subject) }} />
                </div>
                <div className="whitespace-pre-wrap">
                  <span className="text-muted-foreground">Body: </span>
                  <div dangerouslySetInnerHTML={{ __html: renderPreview(body) }} />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Fields in brackets will be replaced with actual contact data when sending
              </p>
            </Card>
          )}

          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save Template
            </Button>
            <Button onClick={handleSend}>
              <Send className="mr-2 h-4 w-4" />
              Continue to Send
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
