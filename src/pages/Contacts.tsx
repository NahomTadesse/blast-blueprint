import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Search, Plus, Filter, Users } from "lucide-react";
import { CSVImportDialog } from "@/components/CSVImportDialog";
import { ContactSegmentation } from "@/components/ContactSegmentation";
import { BulkContactActions } from "@/components/BulkContactActions";
import { useToast } from "@/hooks/use-toast";

const contactsData = [
  { id: 1, name: "Sarah Johnson", email: "sarah.j@example.com", tags: ["VIP", "Active"], status: "Subscribed" },
  { id: 2, name: "Michael Chen", email: "m.chen@company.com", tags: ["Premium"], status: "Subscribed" },
  { id: 3, name: "Emma Williams", email: "emma.w@email.com", tags: ["Active"], status: "Subscribed" },
  { id: 4, name: "James Brown", email: "james.b@mail.com", tags: ["VIP", "Premium"], status: "Subscribed" },
  { id: 5, name: "Lisa Anderson", email: "lisa.a@example.com", tags: ["Active"], status: "Unsubscribed" },
];

const Contacts = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const { toast } = useToast();

  const handleImportComplete = (contacts: any[]) => {
    console.log("Imported contacts:", contacts);
    toast({
      title: "Success",
      description: `Imported ${contacts.length} contacts successfully`,
    });
  };

  const toggleContactSelection = (id: number) => {
    setSelectedContacts(prev =>
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedContacts.length === contactsData.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(contactsData.map(c => c.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Contacts</h1>
          <p className="text-muted-foreground mt-1">Manage your email subscribers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setImportDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Import CSV
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Contact
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Contacts</TabsTrigger>
          <TabsTrigger value="segments">
            <Users className="mr-2 h-4 w-4" />
            Segments
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card className="p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-sm text-muted-foreground">
                <th className="pb-3 font-medium w-12">
                  <Checkbox
                    checked={selectedContacts.length === contactsData.length}
                    onCheckedChange={toggleSelectAll}
                  />
                </th>
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Tags</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contactsData.map((contact) => (
                <tr key={contact.id} className="border-b last:border-0">
                  <td className="py-4">
                    <Checkbox
                      checked={selectedContacts.includes(contact.id)}
                      onCheckedChange={() => toggleContactSelection(contact.id)}
                    />
                  </td>
                  <td className="py-4 font-medium">{contact.name}</td>
                  <td className="py-4 text-muted-foreground">{contact.email}</td>
                  <td className="py-4">
                    <div className="flex gap-1">
                      {contact.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      contact.status === "Subscribed" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
        </TabsContent>

        <TabsContent value="segments">
          <ContactSegmentation />
        </TabsContent>
      </Tabs>

      <BulkContactActions
        selectedCount={selectedContacts.length}
        onClearSelection={() => setSelectedContacts([])}
      />

      <CSVImportDialog
        open={importDialogOpen}
        onOpenChange={setImportDialogOpen}
        onImportComplete={handleImportComplete}
      />
    </div>
  );
};

export default Contacts;
