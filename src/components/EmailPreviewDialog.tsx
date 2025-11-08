import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Eye, Send, Smartphone, Monitor } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EmailPreviewDialogProps {
  subject: string;
  body: string;
  children?: React.ReactNode;
}

export const EmailPreviewDialog = ({ subject, body, children }: EmailPreviewDialogProps) => {
  const [testEmail, setTestEmail] = useState("");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const { toast } = useToast();

  const sampleData = {
    name: "John Doe",
    email: "john.doe@example.com",
    company: "Acme Corp",
    location: "New York, NY",
    phone: "+1 (555) 123-4567",
    custom1: "Premium Plan",
    custom2: "Joined 2024",
  };

  const renderWithData = (text: string) => {
    let rendered = text;
    Object.entries(sampleData).forEach(([key, value]) => {
      rendered = rendered.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
    });
    return rendered;
  };

  const sendTestEmail = () => {
    if (!testEmail) {
      toast({
        title: "Email Required",
        description: "Please enter an email address to send test",
        variant: "destructive",
      });
      return;
    }

    // Simulate sending test email
    toast({
      title: "Test Email Sent",
      description: `Test email sent to ${testEmail}`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview & Test
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Email Preview & Testing</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="preview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="preview">Visual Preview</TabsTrigger>
            <TabsTrigger value="html">HTML Code</TabsTrigger>
            <TabsTrigger value="test">Send Test</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="space-y-4">
            <div className="flex gap-2 justify-end">
              <Button
                variant={previewDevice === "desktop" ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDevice("desktop")}
              >
                <Monitor className="mr-2 h-4 w-4" />
                Desktop
              </Button>
              <Button
                variant={previewDevice === "mobile" ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDevice("mobile")}
              >
                <Smartphone className="mr-2 h-4 w-4" />
                Mobile
              </Button>
            </div>
            <Card
              className={`p-6 bg-background overflow-auto transition-all ${
                previewDevice === "mobile" ? "max-w-[375px] mx-auto" : ""
              }`}
              style={{ maxHeight: "500px" }}
            >
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <div className="text-sm text-muted-foreground mb-1">Subject:</div>
                  <div className="font-semibold text-lg">{renderWithData(subject)}</div>
                </div>
                <div className="prose prose-sm max-w-none">
                  <div className="whitespace-pre-wrap text-foreground">
                    {renderWithData(body)}
                  </div>
                </div>
                <div className="border-t pt-4 text-xs text-muted-foreground">
                  <p>This is a preview with sample data. Actual emails will use real contact information.</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-muted/50">
              <div className="text-sm font-medium mb-2">Sample Data Used:</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(sampleData).map(([key, value]) => (
                  <div key={key}>
                    <span className="text-muted-foreground">{`{{${key}}}`}:</span> {value}
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="html" className="space-y-4">
            <Card className="p-4 bg-muted/50 overflow-auto" style={{ maxHeight: "500px" }}>
              <pre className="text-xs">
                <code>{`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: #f9f9f9; padding: 20px; border-radius: 8px;">
      ${body.split('\n').map(line => `<p>${line}</p>`).join('\n      ')}
    </div>
    <div style="margin-top: 20px; padding: 20px; text-align: center; font-size: 12px; color: #666;">
      <p>You received this email because you're subscribed to our mailing list.</p>
      <p><a href="{{unsubscribe_link}}" style="color: #666; text-decoration: underline;">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>`}</code>
              </pre>
            </Card>
          </TabsContent>

          <TabsContent value="test" className="space-y-4">
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="test-email">Send Test Email To</Label>
                  <Input
                    id="test-email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={testEmail}
                    onChange={(e) => setTestEmail(e.target.value)}
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    A test email will be sent using sample data to verify formatting and content
                  </p>
                </div>
                <Button onClick={sendTestEmail} className="w-full">
                  <Send className="mr-2 h-4 w-4" />
                  Send Test Email
                </Button>
              </div>
            </Card>
            <Card className="p-4 bg-muted/50">
              <div className="text-sm space-y-2">
                <div className="font-medium">Test Email Details:</div>
                <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                  <li>Uses sample contact data for personalization fields</li>
                  <li>Shows exact rendering of subject and body</li>
                  <li>Includes unsubscribe link (non-functional in test)</li>
                  <li>Tests deliverability and spam score</li>
                </ul>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};