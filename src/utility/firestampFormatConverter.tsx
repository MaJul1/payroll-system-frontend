import type { FirestoreTimestamp } from "../services/integration/types/firestoreTimestamp";

export function firestoreTimestampToDate(timestamp: FirestoreTimestamp): Date {
  return new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1_000_000);
}