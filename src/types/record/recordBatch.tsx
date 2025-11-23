export interface RecordBatch {
  id: string;
  name: string;
  status: 'processing' | 'added'
  recordCount: number;
  startDate: Date;
  endDate: Date;
  dateCreated: Date;
}
