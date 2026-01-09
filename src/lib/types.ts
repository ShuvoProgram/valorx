
export interface Game {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
  isNew?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  role: 'Duelist' | 'Initiator' | 'Sentinel' | 'Controller';
  description: string;
  image: string;
  color: string;
}

export interface Recommendation {
  title: string;
  reason: string;
}
