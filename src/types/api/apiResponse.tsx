export interface ApiResponse<T> {
  isSuccessful: boolean;
  error?: string;
  value: T;
}
