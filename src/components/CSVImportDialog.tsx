import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CSVImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImportComplete?: (contacts: any[]) => void;
}

export const CSVImportDialog = ({ open, onOpenChange, onImportComplete }: CSVImportDialogProps) => {
  const [step, setStep] = useState<"upload" | "mapping" | "preview">("upload");
  const [csvData, setCsvData] = useState<string[][]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [fieldMapping, setFieldMapping] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const requiredFields = ["email", "name"];
  const optionalFields = ["company", "phone", "location", "custom1", "custom2"];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split("\n").map(row => row.split(",").map(cell => cell.trim()));
      
      if (rows.length > 0) {
        setHeaders(rows[0]);
        setCsvData(rows.slice(1).filter(row => row.some(cell => cell)));
        setStep("mapping");
      }
    };
    reader.readAsText(file);
  };

  const handleMapping = (csvColumn: string, targetField: string) => {
    setFieldMapping(prev => ({ ...prev, [targetField]: csvColumn }));
  };

  const handleImport = () => {
    const missingRequired = requiredFields.filter(field => !fieldMapping[field]);
    
    if (missingRequired.length > 0) {
      toast({
        title: "Missing Required Fields",
        description: `Please map: ${missingRequired.join(", ")}`,
        variant: "destructive",
      });
      return;
    }

    const contacts = csvData.map(row => {
      const contact: any = {};
      Object.entries(fieldMapping).forEach(([targetField, csvColumn]) => {
        const columnIndex = headers.indexOf(csvColumn);
        if (columnIndex !== -1) {
          contact[targetField] = row[columnIndex];
        }
      });
      return contact;
    });

    onImportComplete?.(contacts);
    toast({
      title: "Import Successful",
      description: `Imported ${contacts.length} contacts`,
    });
    
    // Reset and close
    setStep("upload");
    setCsvData([]);
    setHeaders([]);
    setFieldMapping({});
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Import Contacts from CSV</DialogTitle>
          <DialogDescription>
            Upload your CSV file and map the columns to contact fields
          </DialogDescription>
        </DialogHeader>

        {step === "upload" && (
          <div className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <Label htmlFor="csv-upload" className="cursor-pointer">
                <div className="text-lg font-medium mb-2">Click to upload CSV file</div>
                <div className="text-sm text-muted-foreground">
                  File should include email, name, and other contact information
                </div>
              </Label>
              <Input
                id="csv-upload"
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>
          </div>
        )}

        {step === "mapping" && (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              Map your CSV columns to contact fields. Required fields are marked with *
            </div>
            
            <div className="space-y-3">
              {requiredFields.map(field => (
                <div key={field} className="grid grid-cols-2 gap-4 items-center">
                  <Label className="capitalize">
                    {field} <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={fieldMapping[field]}
                    onValueChange={(value) => handleMapping(value, field)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select column" />
                    </SelectTrigger>
                    <SelectContent>
                      {headers.map(header => (
                        <SelectItem key={header} value={header}>
                          {header}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}

              <div className="border-t pt-3 mt-3">
                <div className="text-sm font-medium mb-3">Optional Fields</div>
                {optionalFields.map(field => (
                  <div key={field} className="grid grid-cols-2 gap-4 items-center mb-3">
                    <Label className="capitalize">{field}</Label>
                    <Select
                      value={fieldMapping[field]}
                      onValueChange={(value) => handleMapping(value, field)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select column (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">None</SelectItem>
                        {headers.map(header => (
                          <SelectItem key={header} value={header}>
                            {header}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <div className="text-sm font-medium mb-2">Preview (first 3 rows)</div>
              <div className="text-xs space-y-1">
                {csvData.slice(0, 3).map((row, idx) => (
                  <div key={idx} className="text-muted-foreground">
                    {fieldMapping.email && `Email: ${row[headers.indexOf(fieldMapping.email)]}`}
                    {fieldMapping.name && ` | Name: ${row[headers.indexOf(fieldMapping.name)]}`}
                  </div>
                ))}
              </div>
              <div className="text-sm mt-2 text-muted-foreground">
                Total rows: {csvData.length}
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setStep("upload")}>
                Back
              </Button>
              <Button onClick={handleImport}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Import {csvData.length} Contacts
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
