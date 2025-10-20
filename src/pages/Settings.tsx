import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Email Configuration</h3>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="sender-name">Sender Name</Label>
              <Input id="sender-name" placeholder="Your Company" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sender-email">Sender Email</Label>
              <Input id="sender-email" type="email" placeholder="hello@company.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reply-to">Reply-To Email</Label>
              <Input id="reply-to" type="email" placeholder="support@company.com" />
            </div>
            <Button>Save Changes</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Compliance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Include Unsubscribe Link</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically add unsubscribe links to all emails
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Validation</Label>
                <p className="text-sm text-muted-foreground">
                  Validate email addresses before sending
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Double Opt-in</Label>
                <p className="text-sm text-muted-foreground">
                  Require email confirmation for new subscribers
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">API Access</h3>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="api-key">API Key</Label>
              <div className="flex gap-2">
                <Input id="api-key" type="password" value="sk_test_••••••••••••••••" readOnly />
                <Button variant="outline">Regenerate</Button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Use this API key to integrate with external services
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
