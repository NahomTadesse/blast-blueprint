import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { CheckSquare, Tag, Trash2, Mail, Download, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BulkContactActionsProps {
  selectedCount: number;
  onClearSelection?: () => void;
}

export const BulkContactActions = ({ selectedCount, onClearSelection }: BulkContactActionsProps) => {
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string>("");
  const { toast } = useToast();

  const actions = [
    { value: "add_tag", label: "Add Tag", icon: Tag },
    { value: "remove_tag", label: "Remove Tag", icon: Tag },
    { value: "send_email", label: "Send Email", icon: Mail },
    { value: "export", label: "Export Contacts", icon: Download },
    { value: "delete", label: "Delete Contacts", icon: Trash2 },
  ];

  const handleBulkAction = () => {
    if (!selectedAction) return;

    toast({
      title: "Action Applied",
      description: `Successfully applied ${selectedAction.replace('_', ' ')} to ${selectedCount} contacts`,
    });
    setActionDialogOpen(false);
    setSelectedAction("");
    onClearSelection?.();
  };

  if (selectedCount === 0) return null;

  return (
    <>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-card border shadow-lg rounded-lg p-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-primary" />
            <span className="font-medium">{selectedCount} selected</span>
          </div>
          <div className="flex gap-2">
            {actions.slice(0, 3).map(action => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.value}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedAction(action.value);
                    setActionDialogOpen(true);
                  }}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {action.label}
                </Button>
              );
            })}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearSelection}
            >
              Clear
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bulk Action: {actions.find(a => a.value === selectedAction)?.label}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                This action will be applied to <span className="font-semibold text-foreground">{selectedCount} contacts</span>
              </p>
            </div>

            {selectedAction === "add_tag" && (
              <div>
                <Label htmlFor="tag-select">Select Tag</Label>
                <Select>
                  <SelectTrigger id="tag-select" className="mt-2">
                    <SelectValue placeholder="Choose a tag" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vip">VIP</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {selectedAction === "send_email" && (
              <div>
                <Label htmlFor="campaign-select">Select Campaign</Label>
                <Select>
                  <SelectTrigger id="campaign-select" className="mt-2">
                    <SelectValue placeholder="Choose a campaign" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newsletter">Newsletter</SelectItem>
                    <SelectItem value="promo">Promotional</SelectItem>
                    <SelectItem value="announcement">Announcement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {selectedAction === "delete" && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive">
                  ⚠️ Warning: This action cannot be undone. All selected contacts will be permanently deleted.
                </p>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setActionDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleBulkAction}
                variant={selectedAction === "delete" ? "destructive" : "default"}
              >
                Apply Action
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};