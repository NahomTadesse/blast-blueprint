import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Users, Filter, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Segment {
  id: string;
  name: string;
  description: string;
  criteria: SegmentCriteria[];
  contactCount: number;
}

interface SegmentCriteria {
  field: string;
  operator: string;
  value: string;
}

export const ContactSegmentation = () => {
  const [segments, setSegments] = useState<Segment[]>([
    { id: "1", name: "VIP Customers", description: "High-value contacts", criteria: [], contactCount: 45 },
    { id: "2", name: "Active Subscribers", description: "Recently engaged", criteria: [], contactCount: 234 },
    { id: "3", name: "New Contacts", description: "Added in last 30 days", criteria: [], contactCount: 78 },
  ]);
  const [isCreating, setIsCreating] = useState(false);
  const [newSegment, setNewSegment] = useState({ name: "", description: "" });
  const [criteria, setCriteria] = useState<SegmentCriteria[]>([{ field: "status", operator: "equals", value: "" }]);
  const { toast } = useToast();

  const availableFields = [
    { value: "status", label: "Status" },
    { value: "tags", label: "Tags" },
    { value: "email", label: "Email" },
    { value: "name", label: "Name" },
    { value: "company", label: "Company" },
    { value: "location", label: "Location" },
    { value: "created_date", label: "Created Date" },
    { value: "last_email_sent", label: "Last Email Sent" },
    { value: "open_rate", label: "Open Rate" },
    { value: "click_rate", label: "Click Rate" },
  ];

  const operators = [
    { value: "equals", label: "Equals" },
    { value: "not_equals", label: "Not Equals" },
    { value: "contains", label: "Contains" },
    { value: "greater_than", label: "Greater Than" },
    { value: "less_than", label: "Less Than" },
    { value: "in_last", label: "In Last" },
  ];

  const addCriteria = () => {
    setCriteria([...criteria, { field: "status", operator: "equals", value: "" }]);
  };

  const removeCriteria = (index: number) => {
    setCriteria(criteria.filter((_, i) => i !== index));
  };

  const updateCriteria = (index: number, field: keyof SegmentCriteria, value: string) => {
    const updated = [...criteria];
    updated[index][field] = value;
    setCriteria(updated);
  };

  const createSegment = () => {
    if (!newSegment.name) {
      toast({
        title: "Missing Information",
        description: "Please provide a segment name",
        variant: "destructive",
      });
      return;
    }

    const segment: Segment = {
      id: Date.now().toString(),
      name: newSegment.name,
      description: newSegment.description,
      criteria: criteria,
      contactCount: Math.floor(Math.random() * 200), // Placeholder
    };

    setSegments([...segments, segment]);
    setIsCreating(false);
    setNewSegment({ name: "", description: "" });
    setCriteria([{ field: "status", operator: "equals", value: "" }]);
    
    toast({
      title: "Segment Created",
      description: `${segment.name} has been created successfully`,
    });
  };

  const deleteSegment = (id: string) => {
    setSegments(segments.filter(s => s.id !== id));
    toast({
      title: "Segment Deleted",
      description: "Segment has been removed",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Contact Segments</h2>
          <p className="text-muted-foreground">Create targeted groups based on criteria</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Segment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Segment</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="segment-name">Segment Name</Label>
                <Input
                  id="segment-name"
                  placeholder="e.g., High Engagement Subscribers"
                  value={newSegment.name}
                  onChange={(e) => setNewSegment({ ...newSegment, name: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="segment-desc">Description</Label>
                <Input
                  id="segment-desc"
                  placeholder="Brief description of this segment"
                  value={newSegment.description}
                  onChange={(e) => setNewSegment({ ...newSegment, description: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Segment Criteria</Label>
                  <Button variant="outline" size="sm" onClick={addCriteria}>
                    <Plus className="mr-1 h-3 w-3" />
                    Add Rule
                  </Button>
                </div>
                <div className="space-y-3">
                  {criteria.map((criterion, index) => (
                    <Card key={index} className="p-3">
                      <div className="grid grid-cols-12 gap-2 items-end">
                        <div className="col-span-4">
                          <Label className="text-xs">Field</Label>
                          <Select
                            value={criterion.field}
                            onValueChange={(value) => updateCriteria(index, "field", value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {availableFields.map(field => (
                                <SelectItem key={field.value} value={field.value}>
                                  {field.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="col-span-3">
                          <Label className="text-xs">Operator</Label>
                          <Select
                            value={criterion.operator}
                            onValueChange={(value) => updateCriteria(index, "operator", value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {operators.map(op => (
                                <SelectItem key={op.value} value={op.value}>
                                  {op.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="col-span-4">
                          <Label className="text-xs">Value</Label>
                          <Input
                            value={criterion.value}
                            onChange={(e) => updateCriteria(index, "value", e.target.value)}
                            placeholder="Enter value"
                            className="mt-1"
                          />
                        </div>
                        <div className="col-span-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeCriteria(index)}
                            disabled={criteria.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsCreating(false)}>
                  Cancel
                </Button>
                <Button onClick={createSegment}>Create Segment</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {segments.map(segment => (
          <Card key={segment.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteSegment(segment.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <h3 className="text-lg font-semibold mb-1">{segment.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{segment.description}</p>
            <div className="flex items-center justify-between">
              <Badge variant="secondary">
                <Filter className="mr-1 h-3 w-3" />
                {segment.criteria.length} rules
              </Badge>
              <span className="text-sm font-medium">{segment.contactCount} contacts</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};