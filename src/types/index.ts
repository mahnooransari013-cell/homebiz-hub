export type Role = 'customer' | 'owner' | 'admin'
export interface Profile { id: string; full_name: string | null; role: Role; is_active: boolean }
export interface Category { id: string; name: string; slug: string; image_url: string | null }
export interface Business {
  id: string; owner_id: string; category_id: string | null; name: string; slug: string
  description: string | null; city: string | null; address: string | null; phone: string | null
  logo_url: string | null; cover_url: string | null; status: 'pending' | 'approved' | 'rejected'
  avg_rating?: number; categories?: { name: string } | null
}
export interface Product { id: string; business_id: string; name: string; description: string | null; price: number; stock: number; image_url: string | null; is_available: boolean }
