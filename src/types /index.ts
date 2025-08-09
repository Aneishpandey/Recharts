export interface LineChartData {
    name: string;
    users: number;
    revenue: number;
    

}


export interface AreaChartData {
  month: string;
  sales: number;
  profit: number;
}

export interface BarChartData {
  category: string;
  productA: number;
  productB: number;
  productC: number;
}

export interface ComposedChartData {
  month: string;
  revenue: number;
  profit: number;
  newCustomers: number;
  expenses: number;
}

export interface PieChartData {
  name: string;
  value: number;
  color?: string; // Optional color property
  
  
}

export interface RadarChartData {
  subject: string;
  A: number;
  B: number;
  fullMark?: number; // Optional reference value
}

export interface ScatterChartData {
  x: number;
  y: number;
  z?: number; // Optional third dimension
}

