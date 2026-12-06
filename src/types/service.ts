export type VehicleType = 'Mobil' | 'Motor';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface SparepartItem {
  id: string;
  name: string;
  category: 'Oli & Cairan' | 'Sparepart Mobil' | 'Sparepart Motor' | 'Peralatan Self-Service';
  vehicleType: VehicleType | 'Universal';
  price: number;
  stock: number;
  brand: string;
  description: string;
}

export interface ServiceRecord {
  id: string;
  type: 'Booking Service' | 'Service Darurat';
  vehicleType: VehicleType;
  vehiclePlate: string;
  vehicleModel: string;
  serviceCategory: string;
  scheduledDate: string;
  location?: string;
  notes?: string;
  status: 'Menunggu' | 'Sedang Dikerjakan' | 'Selesai';
  completedAt?: string;
  mechanicNote?: string;
  costEstimate: number;
}