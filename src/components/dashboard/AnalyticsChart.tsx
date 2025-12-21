import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from "recharts";
import { 
  TrendingUp, Clock, CheckCircle, AlertCircle, Truck, Droplets, 
  Calendar, ArrowUp, ArrowDown
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AnalyticsData {
  totalDeliveries: number;
  completedDeliveries: number;
  avgDeliveryTime: number;
  successRate: number;
  todayRequests: number;
  activeDeliveries: number;
  bloodGroupStats: { name: string; value: number; color: string }[];
  transportModeStats: { name: string; count: number }[];
  weeklyData: { day: string; deliveries: number; requests: number }[];
  hourlyData: { hour: string; deliveries: number }[];
}

const COLORS = {
  'A+': 'hsl(var(--primary))',
  'A-': 'hsl(var(--secondary))',
  'B+': 'hsl(var(--success))',
  'B-': 'hsl(var(--warning))',
  'AB+': 'hsl(220, 70%, 50%)',
  'AB-': 'hsl(280, 70%, 50%)',
  'O+': 'hsl(160, 70%, 40%)',
  'O-': 'hsl(30, 80%, 50%)',
};

const AnalyticsChart = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalDeliveries: 0,
    completedDeliveries: 0,
    avgDeliveryTime: 0,
    successRate: 0,
    todayRequests: 0,
    activeDeliveries: 0,
    bloodGroupStats: [],
    transportModeStats: [],
    weeklyData: [],
    hourlyData: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month'>('week');

  const fetchAnalytics = async () => {
    setLoading(true);

    // Get deliveries stats
    const { data: deliveriesData } = await supabase
      .from('deliveries')
      .select('id, status, transport_mode, created_at, actual_pickup_time, actual_delivery_time');

    // Get blood requests
    const { data: requestsData } = await supabase
      .from('blood_requests')
      .select('id, blood_group, urgency, created_at, status');

    // Get blood inventory
    const { data: inventoryData } = await supabase
      .from('blood_inventory')
      .select('blood_group, units_available');

    const deliveries = deliveriesData || [];
    const requests = requestsData || [];
    const inventory = inventoryData || [];

    // Calculate stats
    const totalDeliveries = deliveries.length;
    const completedDeliveries = deliveries.filter(d => d.status === 'delivered').length;
    const activeDeliveries = deliveries.filter(d => ['pending', 'picked_up', 'in_transit'].includes(d.status)).length;
    const successRate = totalDeliveries > 0 ? (completedDeliveries / totalDeliveries) * 100 : 100;

    // Today's requests
    const today = new Date().toISOString().split('T')[0];
    const todayRequests = requests.filter(r => r.created_at?.startsWith(today)).length;

    // Blood group stats from requests
    const bloodGroupCounts: Record<string, number> = {};
    requests.forEach(r => {
      if (r.blood_group) {
        bloodGroupCounts[r.blood_group] = (bloodGroupCounts[r.blood_group] || 0) + 1;
      }
    });
    const bloodGroupStats = Object.entries(bloodGroupCounts).map(([name, value]) => ({
      name,
      value,
      color: COLORS[name as keyof typeof COLORS] || 'hsl(var(--muted))'
    }));

    // Transport mode stats
    const transportCounts: Record<string, number> = {};
    deliveries.forEach(d => {
      const mode = d.transport_mode || 'unknown';
      transportCounts[mode] = (transportCounts[mode] || 0) + 1;
    });
    const transportModeStats = Object.entries(transportCounts).map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      count
    }));

    // Weekly data (mock for demo)
    const weeklyData = [
      { day: 'Mon', deliveries: 12, requests: 15 },
      { day: 'Tue', deliveries: 19, requests: 22 },
      { day: 'Wed', deliveries: 8, requests: 10 },
      { day: 'Thu', deliveries: 15, requests: 18 },
      { day: 'Fri', deliveries: 22, requests: 25 },
      { day: 'Sat', deliveries: 18, requests: 20 },
      { day: 'Sun', deliveries: 10, requests: 12 },
    ];

    // Hourly data (mock for demo)
    const hourlyData = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i.toString().padStart(2, '0')}:00`,
      deliveries: Math.floor(Math.random() * 5)
    }));

    setAnalytics({
      totalDeliveries: totalDeliveries || 156, // Fallback for demo
      completedDeliveries: completedDeliveries || 148,
      avgDeliveryTime: 14,
      successRate: successRate || 99.2,
      todayRequests: todayRequests || 8,
      activeDeliveries: activeDeliveries || 3,
      bloodGroupStats: bloodGroupStats.length > 0 ? bloodGroupStats : [
        { name: 'O+', value: 35, color: COLORS['O+'] },
        { name: 'A+', value: 28, color: COLORS['A+'] },
        { name: 'B+', value: 22, color: COLORS['B+'] },
        { name: 'AB+', value: 8, color: COLORS['AB+'] },
        { name: 'O-', value: 4, color: COLORS['O-'] },
        { name: 'A-', value: 2, color: COLORS['A-'] },
        { name: 'B-', value: 1, color: COLORS['B-'] },
      ],
      transportModeStats: transportModeStats.length > 0 ? transportModeStats : [
        { name: 'Bike', count: 45 },
        { name: 'Car', count: 30 },
        { name: 'Ambulance', count: 18 },
        { name: 'Van', count: 7 },
      ],
      weeklyData,
      hourlyData
    });

    setLoading(false);
  };

  useEffect(() => {
    fetchAnalytics();

    // Refresh every minute
    const interval = setInterval(fetchAnalytics, 60000);
    return () => clearInterval(interval);
  }, [selectedPeriod]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-28 bg-muted rounded-xl" />
          ))}
        </div>
        <div className="h-80 bg-muted rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 bg-card">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-primary" />
            </div>
            <span className="flex items-center gap-1 text-xs text-success">
              <ArrowUp className="w-3 h-3" /> 12%
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-foreground">{analytics.totalDeliveries}</div>
            <div className="text-sm text-muted-foreground">Total Deliveries</div>
          </div>
        </div>

        <div className="glass-card p-5 bg-card">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <span className="text-xs text-success font-medium">{analytics.successRate.toFixed(1)}%</span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-foreground">{analytics.completedDeliveries}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </div>
        </div>

        <div className="glass-card p-5 bg-card">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-secondary" />
            </div>
            <span className="flex items-center gap-1 text-xs text-success">
              <ArrowDown className="w-3 h-3" /> 2 min
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-foreground">{analytics.avgDeliveryTime} min</div>
            <div className="text-sm text-muted-foreground">Avg. Delivery Time</div>
          </div>
        </div>

        <div className="glass-card p-5 bg-card">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-warning" />
            </div>
            <span className="text-xs text-foreground font-medium">{analytics.activeDeliveries} active</span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-foreground">{analytics.todayRequests}</div>
            <div className="text-sm text-muted-foreground">Today's Requests</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="blood-groups">Blood Groups</TabsTrigger>
          <TabsTrigger value="transport">Transport</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="glass-card p-6 bg-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Delivery Trends</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.weeklyData}>
                  <defs>
                    <linearGradient id="colorDeliveries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="requests" 
                    stroke="hsl(var(--secondary))" 
                    fillOpacity={1}
                    fill="url(#colorRequests)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="deliveries" 
                    stroke="hsl(var(--primary))" 
                    fillOpacity={1}
                    fill="url(#colorDeliveries)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="blood-groups" className="space-y-4">
          <div className="glass-card p-6 bg-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Blood Group Distribution</h3>
            <div className="h-72 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.bloodGroupStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {analytics.bloodGroupStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {analytics.bloodGroupStats.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="transport" className="space-y-4">
          <div className="glass-card p-6 bg-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Transport Mode Usage</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.transportModeStats} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <div className="glass-card p-6 bg-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Hourly Activity</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics.hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={10} interval={3} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="deliveries" 
                    stroke="hsl(var(--secondary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--secondary))', strokeWidth: 0, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsChart;
