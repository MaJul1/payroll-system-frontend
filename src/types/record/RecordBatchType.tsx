export interface RecordBatchTypes {
  id: string;
  name: string;
  status: 'processing' | 'added'
  startDate: string;
  endDate: string;
}
