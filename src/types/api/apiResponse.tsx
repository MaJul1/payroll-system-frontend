export interface ApiResponse<T> {
  isSuccessful: boolean;
  error?: string;
  code?: number;
  value: T;
}
