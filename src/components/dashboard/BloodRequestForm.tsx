import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Droplets, AlertCircle, Loader2 } from "lucide-react";

interface BloodRequestFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const BloodRequestForm = ({ onSuccess, onCancel }: BloodRequestFormProps) => {
  const { hospitalId } = useAuth();
  const [loading, setLoading] = useState(false);
  const [bloodGroup, setBloodGroup] = useState("");
  const [unitsRequired, setUnitsRequired] = useState("1");
  const [urgency, setUrgency] = useState<"critical" | "high" | "medium" | "low">("medium");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hospitalId) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Hospital profile not found. Please complete your registration."
      });
      return;
    }

    if (!bloodGroup) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a blood group"
      });
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from('blood_requests')
      .insert({
        hospital_id: hospitalId,
        blood_group: bloodGroup,
        units_required: parseInt(unitsRequired),
        urgency,
        notes: notes || null,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      toast({
        variant: "destructive",
        title: "Request failed",
        description: error.message
      });
      setLoading(false);
      return;
    }

    // Create a delivery record
    const { error: deliveryError } = await supabase
      .from('deliveries')
      .insert({
        request_id: data.id,
        status: 'pending'
      });

    if (deliveryError) {
      console.error('Error creating delivery:', deliveryError);
    }

    toast({
      title: "Request submitted!",
      description: `Blood request for ${unitsRequired} unit(s) of ${bloodGroup} has been placed.`
    });

    setLoading(false);
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Urgency Selection */}
      <div className="grid grid-cols-4 gap-2">
        {(['critical', 'high', 'medium', 'low'] as const).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setUrgency(level)}
            className={`p-3 rounded-xl border-2 transition-all ${
              urgency === level
                ? level === 'critical'
                  ? 'border-primary bg-primary/10 text-primary'
                  : level === 'high'
                  ? 'border-warning bg-warning/10 text-warning'
                  : level === 'medium'
                  ? 'border-secondary bg-secondary/10 text-secondary'
                  : 'border-muted bg-muted text-muted-foreground'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <AlertCircle className={`w-5 h-5 mx-auto mb-1 ${
              urgency === level ? '' : 'text-muted-foreground'
            }`} />
            <p className="text-xs font-medium capitalize">{level}</p>
          </button>
        ))}
      </div>

      {/* Blood Group Selection */}
      <div className="space-y-2">
        <Label>Blood Group Required *</Label>
        <div className="grid grid-cols-4 gap-2">
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setBloodGroup(group)}
              className={`p-3 rounded-xl border-2 transition-all ${
                bloodGroup === group
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <Droplets className={`w-5 h-5 mx-auto mb-1 ${
                bloodGroup === group ? 'text-primary' : 'text-muted-foreground'
              }`} />
              <p className={`text-sm font-bold ${
                bloodGroup === group ? 'text-primary' : 'text-foreground'
              }`}>{group}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Units Required */}
      <div className="space-y-2">
        <Label htmlFor="units">Units Required *</Label>
        <Select value={unitsRequired} onValueChange={setUnitsRequired}>
          <SelectTrigger>
            <SelectValue placeholder="Select units" />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <SelectItem key={num} value={num.toString()}>
                {num} unit{num > 1 ? 's' : ''}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Additional Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          placeholder="Any special requirements or patient information..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        )}
        <Button 
          type="submit" 
          variant="emergency" 
          className="flex-1 gap-2"
          disabled={loading || !bloodGroup}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Droplets className="w-4 h-4" />
              Request Blood
            </>
          )}
        </Button>
      </div>

      {/* Emergency Notice */}
      {urgency === 'critical' && (
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-center">
          <p className="text-sm text-primary font-medium">
            Critical requests are prioritized and processed immediately.
            Our team will contact you within 5 minutes.
          </p>
        </div>
      )}
    </form>
  );
};

export default BloodRequestForm;
