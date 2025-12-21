import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  userRole: string | null;
  hospitalId: string | null;
  deliveryPersonnelId: string | null;
  signUp: (email: string, password: string, fullName: string, role: 'hospital' | 'delivery_personnel', additionalData?: Record<string, unknown>) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [hospitalId, setHospitalId] = useState<string | null>(null);
  const [deliveryPersonnelId, setDeliveryPersonnelId] = useState<string | null>(null);

  const fetchUserRole = async (userId: string) => {
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (data) {
      setUserRole(data.role);
    }
  };

  const fetchHospitalId = async (userId: string) => {
    const { data } = await supabase
      .from('hospitals')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (data) {
      setHospitalId(data.id);
    }
  };

  const fetchDeliveryPersonnelId = async (userId: string) => {
    const { data } = await supabase
      .from('delivery_personnel')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (data) {
      setDeliveryPersonnelId(data.id);
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Defer Supabase calls with setTimeout
          setTimeout(() => {
            fetchUserRole(session.user.id);
            fetchHospitalId(session.user.id);
            fetchDeliveryPersonnelId(session.user.id);
          }, 0);
        } else {
          setUserRole(null);
          setHospitalId(null);
          setDeliveryPersonnelId(null);
        }
        
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchUserRole(session.user.id);
        fetchHospitalId(session.user.id);
        fetchDeliveryPersonnelId(session.user.id);
      }
      
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (
    email: string, 
    password: string, 
    fullName: string, 
    role: 'hospital' | 'delivery_personnel',
    additionalData?: Record<string, unknown>
  ) => {
    try {
      const redirectUrl = `${window.location.origin}/`;
      
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            full_name: fullName
          }
        }
      });

      if (signUpError) throw signUpError;
      if (!authData.user) throw new Error('User creation failed');

      // Insert user role
      const { error: roleError } = await supabase
        .from('user_roles')
        .insert({ user_id: authData.user.id, role });

      if (roleError) throw roleError;

      // Insert role-specific data
      if (role === 'hospital' && additionalData) {
        const { error: hospitalError } = await supabase
          .from('hospitals')
          .insert({
            user_id: authData.user.id,
            name: additionalData.hospitalName as string,
            address: additionalData.address as string,
            city: additionalData.city as string,
            state: additionalData.state as string,
            pincode: additionalData.pincode as string,
            phone: additionalData.phone as string,
            email: email,
            latitude: additionalData.latitude as number,
            longitude: additionalData.longitude as number,
          });

        if (hospitalError) throw hospitalError;
      } else if (role === 'delivery_personnel' && additionalData) {
        const { error: personnelError } = await supabase
          .from('delivery_personnel')
          .insert({
            user_id: authData.user.id,
            full_name: fullName,
            phone: additionalData.phone as string,
            vehicle_type: additionalData.vehicleType as string,
            vehicle_number: additionalData.vehicleNumber as string,
          });

        if (personnelError) throw personnelError;
      }

      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setUserRole(null);
    setHospitalId(null);
    setDeliveryPersonnelId(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      session,
      loading,
      userRole,
      hospitalId,
      deliveryPersonnelId,
      signUp,
      signIn,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
