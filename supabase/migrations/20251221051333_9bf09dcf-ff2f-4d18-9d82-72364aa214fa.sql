-- Create role enum
CREATE TYPE public.app_role AS ENUM ('hospital', 'delivery_personnel', 'admin', 'blood_bank');

-- Create profiles table for user information
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user_roles table for role-based access
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Create hospitals table
CREATE TABLE public.hospitals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT,
    pincode TEXT,
    phone TEXT NOT NULL,
    email TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create blood_banks table
CREATE TABLE public.blood_banks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT,
    pincode TEXT,
    phone TEXT NOT NULL,
    email TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create blood_inventory table
CREATE TABLE public.blood_inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blood_bank_id UUID REFERENCES public.blood_banks(id) ON DELETE CASCADE NOT NULL,
    blood_group TEXT NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    units_available INTEGER NOT NULL DEFAULT 0,
    units_reserved INTEGER NOT NULL DEFAULT 0,
    last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (blood_bank_id, blood_group)
);

-- Create delivery_personnel table
CREATE TABLE public.delivery_personnel (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    vehicle_type TEXT CHECK (vehicle_type IN ('bike', 'ambulance', 'car', 'van')),
    vehicle_number TEXT,
    is_available BOOLEAN DEFAULT true,
    current_latitude DOUBLE PRECISION,
    current_longitude DOUBLE PRECISION,
    last_location_update TIMESTAMP WITH TIME ZONE,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create blood_requests table
CREATE TABLE public.blood_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hospital_id UUID REFERENCES public.hospitals(id) ON DELETE CASCADE NOT NULL,
    blood_group TEXT NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    units_required INTEGER NOT NULL,
    urgency TEXT NOT NULL CHECK (urgency IN ('critical', 'high', 'medium', 'low')) DEFAULT 'medium',
    status TEXT NOT NULL CHECK (status IN ('pending', 'assigned', 'picked_up', 'in_transit', 'delivered', 'cancelled')) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create deliveries table
CREATE TABLE public.deliveries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES public.blood_requests(id) ON DELETE CASCADE NOT NULL,
    blood_bank_id UUID REFERENCES public.blood_banks(id),
    delivery_personnel_id UUID REFERENCES public.delivery_personnel(id),
    transport_mode TEXT CHECK (transport_mode IN ('bike', 'ambulance', 'car', 'van', 'train', 'air')),
    pickup_latitude DOUBLE PRECISION,
    pickup_longitude DOUBLE PRECISION,
    destination_latitude DOUBLE PRECISION,
    destination_longitude DOUBLE PRECISION,
    current_latitude DOUBLE PRECISION,
    current_longitude DOUBLE PRECISION,
    estimated_arrival TIMESTAMP WITH TIME ZONE,
    actual_pickup_time TIMESTAMP WITH TIME ZONE,
    actual_delivery_time TIMESTAMP WITH TIME ZONE,
    distance_km DOUBLE PRECISION,
    status TEXT NOT NULL CHECK (status IN ('pending', 'picked_up', 'in_transit', 'delivered', 'cancelled')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create delivery_tracking table for real-time location updates
CREATE TABLE public.delivery_tracking (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    delivery_id UUID REFERENCES public.deliveries(id) ON DELETE CASCADE NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    speed DOUBLE PRECISION,
    heading DOUBLE PRECISION,
    recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_banks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_personnel ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_tracking ENABLE ROW LEVEL SECURITY;

-- Create security definer function for role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = _user_id
          AND role = _role
    )
$$;

-- Create function to get user's hospital id
CREATE OR REPLACE FUNCTION public.get_user_hospital_id(_user_id UUID)
RETURNS UUID
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT id FROM public.hospitals WHERE user_id = _user_id LIMIT 1
$$;

-- Create function to get user's delivery personnel id
CREATE OR REPLACE FUNCTION public.get_user_delivery_personnel_id(_user_id UUID)
RETURNS UUID
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT id FROM public.delivery_personnel WHERE user_id = _user_id LIMIT 1
$$;

-- Profiles RLS policies
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- User roles RLS policies
CREATE POLICY "Users can view their own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Hospitals RLS policies
CREATE POLICY "Hospitals can view their own data" ON public.hospitals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Hospitals can update their own data" ON public.hospitals FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Anyone authenticated can insert hospital" ON public.hospitals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "All authenticated can view hospitals" ON public.hospitals FOR SELECT TO authenticated USING (true);

-- Blood banks RLS policies
CREATE POLICY "Blood banks can manage their own data" ON public.blood_banks FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "All authenticated can view blood banks" ON public.blood_banks FOR SELECT TO authenticated USING (true);

-- Blood inventory RLS policies
CREATE POLICY "All authenticated can view blood inventory" ON public.blood_inventory FOR SELECT TO authenticated USING (true);
CREATE POLICY "Blood banks can manage their inventory" ON public.blood_inventory FOR ALL USING (
    EXISTS (SELECT 1 FROM public.blood_banks WHERE id = blood_bank_id AND user_id = auth.uid())
);

-- Delivery personnel RLS policies
CREATE POLICY "Delivery personnel can view their own data" ON public.delivery_personnel FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Delivery personnel can update their own data" ON public.delivery_personnel FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Anyone authenticated can insert delivery personnel" ON public.delivery_personnel FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "All authenticated can view available delivery personnel" ON public.delivery_personnel FOR SELECT TO authenticated USING (true);

-- Blood requests RLS policies
CREATE POLICY "Hospitals can view their own requests" ON public.blood_requests FOR SELECT USING (
    hospital_id = public.get_user_hospital_id(auth.uid())
);
CREATE POLICY "Hospitals can create requests" ON public.blood_requests FOR INSERT WITH CHECK (
    hospital_id = public.get_user_hospital_id(auth.uid())
);
CREATE POLICY "Hospitals can update their own requests" ON public.blood_requests FOR UPDATE USING (
    hospital_id = public.get_user_hospital_id(auth.uid())
);
CREATE POLICY "Delivery personnel can view assigned requests" ON public.blood_requests FOR SELECT TO authenticated USING (true);

-- Deliveries RLS policies
CREATE POLICY "All authenticated can view deliveries" ON public.deliveries FOR SELECT TO authenticated USING (true);
CREATE POLICY "Delivery personnel can update assigned deliveries" ON public.deliveries FOR UPDATE USING (
    delivery_personnel_id = public.get_user_delivery_personnel_id(auth.uid())
);

-- Delivery tracking RLS policies
CREATE POLICY "All authenticated can view delivery tracking" ON public.delivery_tracking FOR SELECT TO authenticated USING (true);
CREATE POLICY "Delivery personnel can insert tracking data" ON public.delivery_tracking FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.deliveries WHERE id = delivery_id AND delivery_personnel_id = public.get_user_delivery_personnel_id(auth.uid()))
);

-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (user_id, full_name, email)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'full_name', 'User'), NEW.email);
    RETURN NEW;
END;
$$;

-- Create trigger for auto-creating profiles
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for updating timestamps
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_hospitals_updated_at BEFORE UPDATE ON public.hospitals FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_blood_banks_updated_at BEFORE UPDATE ON public.blood_banks FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_delivery_personnel_updated_at BEFORE UPDATE ON public.delivery_personnel FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_blood_requests_updated_at BEFORE UPDATE ON public.blood_requests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_deliveries_updated_at BEFORE UPDATE ON public.deliveries FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for key tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.deliveries;
ALTER PUBLICATION supabase_realtime ADD TABLE public.delivery_tracking;
ALTER PUBLICATION supabase_realtime ADD TABLE public.blood_requests;
ALTER PUBLICATION supabase_realtime ADD TABLE public.blood_inventory;

-- Insert some default blood banks with inventory
INSERT INTO public.blood_banks (name, address, city, state, phone, latitude, longitude, is_verified)
VALUES 
    ('Central Blood Bank', '123 Medical Center Road', 'Mumbai', 'Maharashtra', '+91-22-12345678', 19.0760, 72.8777, true),
    ('City Blood Bank', '456 Health Street', 'Delhi', 'Delhi', '+91-11-87654321', 28.6139, 77.2090, true),
    ('Regional Blood Center', '789 Life Avenue', 'Bangalore', 'Karnataka', '+91-80-11223344', 12.9716, 77.5946, true);

-- Insert blood inventory for the banks
INSERT INTO public.blood_inventory (blood_bank_id, blood_group, units_available)
SELECT bb.id, bg.blood_group, floor(random() * 50 + 10)::integer
FROM public.blood_banks bb
CROSS JOIN (VALUES ('A+'), ('A-'), ('B+'), ('B-'), ('AB+'), ('AB-'), ('O+'), ('O-')) AS bg(blood_group);