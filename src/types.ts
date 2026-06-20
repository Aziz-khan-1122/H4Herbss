export interface LabReport {
  batchNumber: string;
  purity: string;
  heavyMetals: string;
  microbiology: string;
  testDate: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: "immunity" | "vitality" | "cellular" | "teas" | "bundled";
  tags: string[];
  description: string;
  benefits: string[];
  ingredients: string[];
  suggestedUse: string;
  warnings?: string;
  sizes: string[];
  labReport: LabReport;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    value: string;
    categoryWeights: { [key: string]: number };
  }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  text: string;
  timestamp: string;
}
