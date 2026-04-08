// Types for Travel Planning Application

export type DestinationType = 'beach' | 'mountain' | 'city' | 'rural' | 'historical';

export interface Destination {
  id: string;
  name: string;
  type: DestinationType;
  description: string;
  image: string;
  rating: number; // 0-5
  reviewCount: number;
  location: string;
  viewingTime: number; // in hours
  costs: {
    food: number; // per person
    accommodation: number; // per night
    transport: number; // average cost
  };
  bestMonths: string[]; // months to visit
  attractions: string[];
}

export interface ItineraryItem {
  id: string;
  destinationId: string;
  dayNumber: number;
  duration: number; // in days
  notes: string;
  activities: string[];
}

export interface TravelPlan {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  budget: number;
  items: ItineraryItem[];
  createdAt: string;
  updatedAt: string;
}

export interface BudgetCategory {
  id: string;
  name: string;
  estimated: number;
  actual: number;
  color: string;
}

export interface BudgetSummary {
  planId: string;
  categories: BudgetCategory[];
  totalEstimated: number;
  totalActual: number;
}

export interface TravelStatistic {
  month: string;
  planCount: number;
  totalBudget: number;
  populateDestinations: string[];
  costs: {
    food: number;
    accommodation: number;
    transport: number;
  };
}

export const defaultDestinations: Destination[] = [
  {
    id: '1',
    name: 'Phú Quốc',
    type: 'beach',
    description: 'Hòn đảo xinh đẹp nổi tiếng với bãi biển trắng, nước biển xanh trong và các resort cao cấp.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
    rating: 4.8,
    reviewCount: 2541,
    location: 'Kiên Giang, Việt Nam',
    viewingTime: 48,
    costs: {
      food: 150000,
      accommodation: 500000,
      transport: 200000,
    },
    bestMonths: ['11', '12', '01', '02', '03'],
    attractions: ['Bãi sao', 'Rừng Cà Mau', 'Chợ nổi Cái Bè', 'Vinpearl Safari'],
  },
  {
    id: '2',
    name: 'Hạ Long',
    type: 'beach',
    description: 'Di sản thế giới với dãy núi đá vôi hùng vĩ nổi lên từ vịnh.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    rating: 4.7,
    reviewCount: 3214,
    location: 'Quảng Ninh, Việt Nam',
    viewingTime: 24,
    costs: {
      food: 120000,
      accommodation: 300000,
      transport: 150000,
    },
    bestMonths: ['09', '10', '11', '04', '05'],
    attractions: ['Vịnh Hạ Long', 'Hòn Gái', 'Hang Sung Sót', 'Cát Bà'],
  },
  {
    id: '3',
    name: 'Sapa',
    type: 'mountain',
    description: 'Thị trấn núi tuyệt đẹp với ruộng bậc thang, mây mù và khí hậu mát mẻ.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    rating: 4.6,
    reviewCount: 1892,
    location: 'Lào Cai, Việt Nam',
    viewingTime: 36,
    costs: {
      food: 100000,
      accommodation: 200000,
      transport: 100000,
    },
    bestMonths: ['09', '10', '11', '12', '03', '04'],
    attractions: ['Fansipan', 'Ruộng bậc thang', 'Chợ Sapa', 'Thác Bạc'],
  },
  {
    id: '4',
    name: 'Hà Nội',
    type: 'city',
    description: 'Thủ đô lâu đời với lịch sử phong phú, kiến trúc cổ kính và ẩm thực đặc sắc.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop',
    rating: 4.5,
    reviewCount: 4521,
    location: 'Hà Nội, Việt Nam',
    viewingTime: 48,
    costs: {
      food: 100000,
      accommodation: 300000,
      transport: 50000,
    },
    bestMonths: ['09', '10', '11', '03', '04', '05'],
    attractions: ['Hồ Hoàn Kiếm', 'Phố Cổ', 'Lăng Hồ Chí Minh', 'Chùa Một Cột'],
  },
  {
    id: '5',
    name: 'TP. Hồ Chí Minh',
    type: 'city',
    description: 'Thành phố sôi động, hiện đại với kiến trúc Pháp cổ kính, chợ truyền thống và ẩm thực thượng hạng.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop',
    rating: 4.4,
    reviewCount: 3652,
    location: 'TP. Hồ Chí Minh, Việt Nam',
    viewingTime: 48,
    costs: {
      food: 120000,
      accommodation: 350000,
      transport: 50000,
    },
    bestMonths: ['11', '12', '01', '02', '03'],
    attractions: ['Nhà Thờ Đức Bà', 'Dinh Độc Lập', 'Bến Nhân', 'Chợ Bến Thành'],
  },
  {
    id: '6',
    name: 'Huế',
    type: 'historical',
    description: 'Cố đô với văn hóa phong phú, kiến trúc vương triều Nguyễn và cảnh sắc tuyệt đẹp.',
    image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=300&fit=crop',
    rating: 4.5,
    reviewCount: 2341,
    location: 'Thừa Thiên Huế, Việt Nam',
    viewingTime: 36,
    costs: {
      food: 100000,
      accommodation: 250000,
      transport: 100000,
    },
    bestMonths: ['08', '09', '10', '11', '03', '04'],
    attractions: ['Thành Hoàng Thành', 'Lăng Tự Đức', 'Lăng Khải Định', 'Sông Hương'],
  },
  {
    id: '7',
    name: 'Đà Nẵng',
    type: 'beach',
    description: 'Thành phố ven biển với những bãi biển đẹp, ẩm thực phong phú và điểm du lịch hấp dẫn.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
    rating: 4.6,
    reviewCount: 2987,
    location: 'Đà Nẵng, Việt Nam',
    viewingTime: 36,
    costs: {
      food: 120000,
      accommodation: 350000,
      transport: 100000,
    },
    bestMonths: ['05', '06', '07', '08', '09'],
    attractions: ['Bãi Mỹ Khê', 'Bàn Tay Phật', 'Cẩm Thanh', 'Bà Nà Hills'],
  },
  {
    id: '8',
    name: 'Mộc Châu',
    type: 'rural',
    description: 'Cao nguyên xinh đẹp nổi tiếng với trà thơm, thác nước và thị trấn cổ.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    rating: 4.5,
    reviewCount: 1654,
    location: 'Sơn La, Việt Nam',
    viewingTime: 24,
    costs: {
      food: 80000,
      accommodation: 150000,
      transport: 80000,
    },
    bestMonths: ['09', '10', '11', '12', '01'],
    attractions: ['Vườn chè', 'Thác Dơi', 'Hồ Dầu Tiếng', 'Tây Bắc'],
  },
];
