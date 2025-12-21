import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Droplets, RefreshCw, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InventoryItem {
  blood_group: string;
  units_available: number;
  units_reserved: number;
  blood_bank_name: string;
  blood_bank_id: string;
}

interface BloodInventoryProps {
  compact?: boolean;
  showBloodBankFilter?: boolean;
}

const BloodInventory = ({ compact = false, showBloodBankFilter = false }: BloodInventoryProps) => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBloodBank, setSelectedBloodBank] = useState<string | null>(null);
  const [bloodBanks, setBloodBanks] = useState<{ id: string; name: string }[]>([]);

  const fetchInventory = async () => {
    setLoading(true);
    
    let query = supabase
      .from('blood_inventory')
      .select(`
        blood_group,
        units_available,
        units_reserved,
        blood_bank_id,
        blood_banks (
          id,
          name
        )
      `);

    if (selectedBloodBank) {
      query = query.eq('blood_bank_id', selectedBloodBank);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching inventory:', error);
      setLoading(false);
      return;
    }

    const formattedData: InventoryItem[] = (data || []).map((item: any) => ({
      blood_group: item.blood_group,
      units_available: item.units_available,
      units_reserved: item.units_reserved,
      blood_bank_name: item.blood_banks?.name || 'Unknown',
      blood_bank_id: item.blood_bank_id
    }));

    // Aggregate by blood group if not filtering by blood bank
    if (!selectedBloodBank) {
      const aggregated = formattedData.reduce((acc: Record<string, InventoryItem>, item) => {
        if (acc[item.blood_group]) {
          acc[item.blood_group].units_available += item.units_available;
          acc[item.blood_group].units_reserved += item.units_reserved;
        } else {
          acc[item.blood_group] = { ...item, blood_bank_name: 'All Banks' };
        }
        return acc;
      }, {});
      setInventory(Object.values(aggregated));
    } else {
      setInventory(formattedData);
    }

    setLoading(false);
  };

  const fetchBloodBanks = async () => {
    const { data } = await supabase
      .from('blood_banks')
      .select('id, name');
    
    if (data) {
      setBloodBanks(data);
    }
  };

  useEffect(() => {
    fetchInventory();
    fetchBloodBanks();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('blood-inventory-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'blood_inventory'
        },
        () => {
          fetchInventory();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedBloodBank]);

  const getStatusColor = (units: number) => {
    if (units <= 5) return { bg: 'bg-primary/10', text: 'text-primary', status: 'critical' };
    if (units <= 15) return { bg: 'bg-warning/10', text: 'text-warning', status: 'low' };
    return { bg: 'bg-success/10', text: 'text-success', status: 'good' };
  };

  const getTotalUnits = () => inventory.reduce((sum, item) => sum + item.units_available, 0);
  const getCriticalCount = () => inventory.filter(item => item.units_available <= 5).length;
  const getLowCount = () => inventory.filter(item => item.units_available > 5 && item.units_available <= 15).length;

  const bloodGroupOrder = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const sortedInventory = [...inventory].sort((a, b) => 
    bloodGroupOrder.indexOf(a.blood_group) - bloodGroupOrder.indexOf(b.blood_group)
  );

  if (compact) {
    return (
      <div className="glass-card p-4 bg-card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Droplets className="w-4 h-4 text-primary" />
            Blood Availability
          </h3>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={fetchInventory}
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          {sortedInventory.map((item) => {
            const status = getStatusColor(item.units_available);
            return (
              <div
                key={item.blood_group}
                className={`p-2 rounded-lg text-center ${status.bg}`}
              >
                <div className="font-bold text-foreground text-sm">{item.blood_group}</div>
                <div className={`text-xs ${status.text}`}>
                  {item.units_available}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-success rounded-full" /> Good
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-warning rounded-full" /> Low
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-primary rounded-full" /> Critical
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 bg-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Droplets className="w-5 h-5 text-primary" />
            Blood Inventory
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time blood availability across all banks
          </p>
        </div>
        <Button 
          variant="outline" 
          size="sm"
          onClick={fetchInventory}
          disabled={loading}
          className="gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-muted/50 rounded-xl p-4 text-center">
          <TrendingUp className="w-5 h-5 text-success mx-auto mb-2" />
          <div className="text-2xl font-bold text-foreground">{getTotalUnits()}</div>
          <div className="text-xs text-muted-foreground">Total Units</div>
        </div>
        <div className="bg-warning/10 rounded-xl p-4 text-center">
          <TrendingDown className="w-5 h-5 text-warning mx-auto mb-2" />
          <div className="text-2xl font-bold text-warning">{getLowCount()}</div>
          <div className="text-xs text-muted-foreground">Low Stock</div>
        </div>
        <div className="bg-primary/10 rounded-xl p-4 text-center">
          <AlertTriangle className="w-5 h-5 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-primary">{getCriticalCount()}</div>
          <div className="text-xs text-muted-foreground">Critical</div>
        </div>
      </div>

      {/* Blood Bank Filter */}
      {showBloodBankFilter && bloodBanks.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedBloodBank === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedBloodBank(null)}
            >
              All Banks
            </Button>
            {bloodBanks.map((bank) => (
              <Button
                key={bank.id}
                variant={selectedBloodBank === bank.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedBloodBank(bank.id)}
              >
                {bank.name}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Inventory Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
        {sortedInventory.map((item) => {
          const status = getStatusColor(item.units_available);
          return (
            <div
              key={item.blood_group}
              className={`p-4 rounded-xl text-center transition-all hover:scale-105 cursor-pointer ${status.bg}`}
            >
              <div className="text-xl font-bold text-foreground">{item.blood_group}</div>
              <div className={`text-lg font-semibold ${status.text}`}>
                {item.units_available}
              </div>
              <div className="text-xs text-muted-foreground mt-1">units</div>
              {item.units_reserved > 0 && (
                <div className="text-xs text-muted-foreground mt-1">
                  ({item.units_reserved} reserved)
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-border flex items-center justify-center gap-6 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <div className="w-3 h-3 bg-success rounded-full" />
          Good (15+ units)
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <div className="w-3 h-3 bg-warning rounded-full" />
          Low (6-15 units)
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <div className="w-3 h-3 bg-primary rounded-full" />
          Critical (0-5 units)
        </span>
      </div>
    </div>
  );
};

export default BloodInventory;
