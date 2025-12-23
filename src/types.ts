export interface CustomerEvent {
  id: string;
  customerId: string;
  eventType: 'page_view' | 'click' | 'purchase' | 'signup';
  timestamp: number;
  metadata: Record<string, any>;
}

export interface ProcessedMetrics {
  customerId: string;
  totalEvents: number;
  eventsByType: Record<string, number>;
  firstEventTime: number;
  lastEventTime: number;
}

export interface BatchResult {
  processed: number;
  failed: number;
  metrics: ProcessedMetrics[];
}
