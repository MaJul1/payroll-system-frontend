export interface RecordBatch {
  id: string;
  name: string;
  status: 'processing' | 'added'
  recordCount: number;
  startDate: string;
  endDate: string;
  dateCreated: string;
}
