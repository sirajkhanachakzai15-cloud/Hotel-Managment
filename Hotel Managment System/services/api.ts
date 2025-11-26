import { Room, RoomStatus, RoomType, MenuItem, Order, DashboardStats, Staff, Guest, InventoryItem } from '../types';
import { GoogleGenAI } from "@google/genai";

// --- Gemini API Setup ---
const getGenAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables. AI features will not work.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateExecutiveSummary = async (stats: DashboardStats, rooms: Room[]): Promise<string> => {
  const ai = getGenAI();
  if (!ai) return "AI Service Unavailable. Please configure API_KEY.";

  try {
    const occupiedCount = rooms.filter(r => r.status === RoomStatus.OCCUPIED).length;
    const maintenanceCount = rooms.filter(r => r.status === RoomStatus.MAINTENANCE).length;
    
    const prompt = `
      Act as a Hotel Manager Assistant. Write a brief, professional daily executive summary (max 100 words) based on these stats:
      - Total Revenue Today: $${stats.revenue}
      - Occupancy Rate: ${stats.occupancyRate}%
      - Rooms Occupied: ${occupiedCount}
      - Rooms in Maintenance: ${maintenanceCount}
      - Pending Restaurant Orders: ${stats.pendingOrders}
      
      Highlight any critical areas needing attention or celebrate success.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating AI summary. Please check system logs.";
  }
};

export const generateRoomDescription = async (roomType: string, amenities: string[]): Promise<string> => {
    const ai = getGenAI();
    if (!ai) return "AI Service Unavailable.";
  
    try {
      const prompt = `Write a luxurious and inviting 1-sentence description for a hotel ${roomType} featuring: ${amenities.join(', ')}.`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || "No description generated.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error generating description.";
    }
  };

// --- Mock Data ---

export const INITIAL_ROOMS: Room[] = [
  { id: '101', number: '101', type: RoomType.STANDARD, price: 150, status: RoomStatus.OCCUPIED, guestName: 'John Doe', checkInDate: '2023-10-25', imageUrl: 'https://picsum.photos/400/300?random=1' },
  { id: '102', number: '102', type: RoomType.STANDARD, price: 150, status: RoomStatus.AVAILABLE, imageUrl: 'https://picsum.photos/400/300?random=2' },
  { id: '103', number: '103', type: RoomType.DELUXE, price: 250, status: RoomStatus.CLEANING, imageUrl: 'https://picsum.photos/400/300?random=3' },
  { id: '201', number: '201', type: RoomType.SUITE, price: 450, status: RoomStatus.AVAILABLE, imageUrl: 'https://picsum.photos/400/300?random=4' },
  { id: '202', number: '202', type: RoomType.SUITE, price: 450, status: RoomStatus.OCCUPIED, guestName: 'Sarah Smith', checkInDate: '2023-10-24', imageUrl: 'https://picsum.photos/400/300?random=5' },
  { id: '301', number: '301', type: RoomType.PENTHOUSE, price: 1200, status: RoomStatus.MAINTENANCE, imageUrl: 'https://picsum.photos/400/300?random=6' },
];

export const INITIAL_MENU: MenuItem[] = [
  { id: 'm1', name: 'Truffle Mushroom Risotto', category: 'Main', price: 28, available: true, image: 'https://picsum.photos/200/200?random=10' },
  { id: 'm2', name: 'Wagyu Beef Burger', category: 'Main', price: 35, available: true, image: 'https://picsum.photos/200/200?random=11' },
  { id: 'm3', name: 'Caesar Salad', category: 'Starter', price: 18, available: true, image: 'https://picsum.photos/200/200?random=12' },
  { id: 'm4', name: 'Tiramisu', category: 'Dessert', price: 14, available: true, image: 'https://picsum.photos/200/200?random=13' },
  { id: 'm5', name: 'Signature Cocktail', category: 'Drink', price: 22, available: true, image: 'https://picsum.photos/200/200?random=14' },
];

export const INITIAL_ORDERS: Order[] = [
    { id: 'o1', tableId: 4, items: [INITIAL_MENU[0], INITIAL_MENU[4]], total: 50, status: 'Served', timestamp: new Date() },
    { id: 'o2', tableId: 2, items: [INITIAL_MENU[2]], total: 18, status: 'Preparing', timestamp: new Date() },
];

export const REVENUE_DATA = [
  { name: 'Mon', hotel: 4000, restaurant: 2400 },
  { name: 'Tue', hotel: 3000, restaurant: 1398 },
  { name: 'Wed', hotel: 2000, restaurant: 9800 },
  { name: 'Thu', hotel: 2780, restaurant: 3908 },
  { name: 'Fri', hotel: 1890, restaurant: 4800 },
  { name: 'Sat', hotel: 2390, restaurant: 3800 },
  { name: 'Sun', hotel: 3490, restaurant: 4300 },
];

export const INITIAL_STAFF: Staff[] = [
  { id: 's1', name: 'Alice Johnson', role: 'Concierge', schedule: 'Morning Shift', status: 'Active', avatar: 'https://picsum.photos/100/100?random=20' },
  { id: 's2', name: 'Michael Chen', role: 'Head Chef', schedule: 'Evening Shift', status: 'Active', avatar: 'https://picsum.photos/100/100?random=21' },
  { id: 's3', name: 'Emma Davis', role: 'Housekeeping', schedule: 'Day Shift', status: 'On Leave', avatar: 'https://picsum.photos/100/100?random=22' },
];

export const INITIAL_GUESTS: Guest[] = [
  { id: 'g1', name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', totalSpent: 1250, loyaltyPoints: 450, status: 'Checked In', lastVisit: '2023-10-25' },
  { id: 'g2', name: 'Sarah Smith', email: 'sarah@example.com', phone: '+1 987 654 321', totalSpent: 3400, loyaltyPoints: 1200, status: 'Checked In', lastVisit: '2023-10-24' },
  { id: 'g3', name: 'Robert Wilson', email: 'rob@example.com', phone: '+1 456 789 012', totalSpent: 850, loyaltyPoints: 150, status: 'Checked Out', lastVisit: '2023-09-15' },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'i1', name: 'Tomatoes', category: 'Vegetables', stock: 12, unit: 'kg', threshold: 10, pricePerUnit: 2.50, supplier: 'Fresh Farms Ltd', lastRestocked: '2023-10-20' },
  { id: 'i2', name: 'Premium Wagyu Beef', category: 'Meat', stock: 5, unit: 'kg', threshold: 8, pricePerUnit: 120.00, supplier: 'Luxury Meats', lastRestocked: '2023-10-22' },
  { id: 'i3', name: 'Whole Milk', category: 'Dairy', stock: 45, unit: 'L', threshold: 20, pricePerUnit: 1.20, supplier: 'Local Dairy', lastRestocked: '2023-10-25' },
  { id: 'i4', name: 'Basmati Rice', category: 'Dry Goods', stock: 150, unit: 'kg', threshold: 50, pricePerUnit: 3.00, supplier: 'Global Grains', lastRestocked: '2023-09-15' },
  { id: 'i5', name: 'House Red Wine', category: 'Beverages', stock: 8, unit: 'bottles', threshold: 12, pricePerUnit: 15.00, supplier: 'Vineyard Direct', lastRestocked: '2023-10-01' },
  { id: 'i6', name: 'Avocados', category: 'Vegetables', stock: 4, unit: 'kg', threshold: 5, pricePerUnit: 6.50, supplier: 'Fresh Farms Ltd', lastRestocked: '2023-10-23' },
  { id: 'i7', name: 'Cheddar Cheese', category: 'Dairy', stock: 12, unit: 'kg', threshold: 5, pricePerUnit: 14.00, supplier: 'Local Dairy', lastRestocked: '2023-10-18' },
];