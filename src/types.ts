export interface Service {
  id: string;
  title: string;
  description: string;
  duration: string; // e.g. "30-40 минут"
  price: string; // e.g. "от 800 сом"
  indications: string[];
  ageGroup: string[]; // e.g. ["0-3", "3-6", "6-12", "1+"]
}

export interface Review {
  id: string;
  parentName: string;
  babyName: string;
  babyAge: string;
  text: string;
  rating: number;
  date: string;
  type: string; // e.g. "Гипертонус", "Профилактика"
}

export interface BookingState {
  babyAge: string;
  massageType: string;
  homeVisit: boolean;
  parentName: string;
  parentPhone: string;
  parentNotes: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

