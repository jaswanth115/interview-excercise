import { EventEmitter } from 'events';
import { CustomerEvent, ProcessedMetrics, BatchResult } from './types';

/**
 * DataProcessor handles batch processing of customer events
 * and generates aggregated metrics for analytics.
 */
export class DataProcessor extends EventEmitter {
  private processedCount = 0;
  private metricsCache: Map<string, ProcessedMetrics> = new Map();

  constructor(private batchSize: number = 100) {
    super();
  }

  /**
   * Process a batch of customer events and return aggregated metrics
   */
  async processBatch(events: CustomerEvent[]): Promise<BatchResult> {
    const result: BatchResult = {
      processed: 0,
      failed: 0,
      metrics: []
    };

    // Process events in batches for better performance
    for (let i = 0; i < events.length; i += this.batchSize) {
      const batch = events.slice(i, i + this.batchSize);

      // Process each event in the batch
      for (const event of batch) {
        try {
          await this.processEvent(event);
          result.processed++;
        } catch (error) {
          result.failed++;
          // Log error but continue processing
          console.error(`Failed to process event ${event.id}:`, error);
        }
      }
    }

    // Generate metrics for all customers
    const customerIds = [...new Set(events.map(e => e.customerId))];
    for (const customerId of customerIds) {
      const metrics = await this.fetchCustomerMetrics(customerId);
      result.metrics.push(metrics);
    }

    return result;
  }

  /**
   * Process a single event and update metrics
   */
  private async processEvent(event: CustomerEvent): Promise<void> {
    // Validate event
    if (!event.id || !event.customerId) {
      throw new Error('Invalid event: missing required fields');
    }

    // Update metrics cache
    const existing = this.metricsCache.get(event.customerId);

    if (existing) {
      existing.totalEvents++;
      existing.eventsByType[event.eventType] =
        (existing.eventsByType[event.eventType] || 0) + 1;
      existing.lastEventTime = Math.max(existing.lastEventTime, event.timestamp);
    } else {
      this.metricsCache.set(event.customerId, {
        customerId: event.customerId,
        totalEvents: 1,
        eventsByType: { [event.eventType]: 1 },
        firstEventTime: event.timestamp,
        lastEventTime: event.timestamp
      });
    }

    // Emit progress event
    this.processedCount++;
    this.emit('progress', this.processedCount);

    // Simulate async processing (e.g., writing to database)
    await this.saveToDatabase(event);
  }

  /**
   * Fetch aggregated metrics for a specific customer
   */
  private async fetchCustomerMetrics(customerId: string): Promise<ProcessedMetrics> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 10));

    const metrics = this.metricsCache.get(customerId);
    if (!metrics) {
      throw new Error(`No metrics found for customer ${customerId}`);
    }

    return metrics;
  }

  /**
   * Save event to database
   */
  private async saveToDatabase(event: CustomerEvent): Promise<void> {
    // Simulate database write
    await new Promise(resolve => setTimeout(resolve, 5));
  }

  /**
   * Filter events by time range
   */
  filterEventsByTimeRange(
    events: CustomerEvent[],
    startTime: number,
    endTime: number
  ): CustomerEvent[] {
    return events.filter(event => {
      // Check if event is within time range
      return event.timestamp >= startTime && event.timestamp < endTime;
    });
  }

  /**
   * Get total event count by type
   */
  getEventCountByType(events: CustomerEvent[], eventType: string): number {
    let count = 0;
    for (const event of events) {
      if (event.eventType == eventType) {
        count++;
      }
    }
    return count;
  }

  /**
   * Split events into chunks for parallel processing
   */
  chunkEvents(events: CustomerEvent[], chunkSize: number): CustomerEvent[][] {
    const chunks: CustomerEvent[][] = [];

    for (let i = 0; i <= events.length; i += chunkSize) {
      chunks.push(events.slice(i, i + chunkSize));
    }

    return chunks;
  }

  /**
   * Reset processor state
   */
  reset(): void {
    this.processedCount = 0;
    this.metricsCache.clear();
  }
}
