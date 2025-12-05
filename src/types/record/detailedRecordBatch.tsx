import type { Record } from "./record";
import type { RecordBatch } from "./recordBatch";

export interface DetailedRecordBatch extends RecordBatch {
  records: Record[];
}