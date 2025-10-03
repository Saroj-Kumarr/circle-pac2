/**
 * Data validation and error handling utilities
 */

// Type guard to check if a value is not null or undefined
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined
}

// Safely access object properties with a default value
export function safeGet<T, K extends keyof T>(obj: T | null | undefined, key: K, defaultValue: T[K]): T[K] {
  if (!isDefined(obj)) return defaultValue
  return isDefined(obj[key]) ? obj[key] : defaultValue
}

// Safely access array elements with a default value
export function safeArray<T>(arr: T[] | null | undefined): T[] {
  return isDefined(arr) ? arr : []
}

// Safely perform reduce operation on an array
export function safeReduce<T, U>(
  arr: T[] | null | undefined,
  callback: (accumulator: U, currentValue: T) => U,
  initialValue: U,
): U {
  return safeArray(arr).reduce(callback, initialValue)
}

// Safely perform map operation on an array
export function safeMap<T, U>(arr: T[] | null | undefined, callback: (value: T, index: number, array: T[]) => U): U[] {
  return safeArray(arr).map(callback)
}

// Safely perform filter operation on an array
export function safeFilter<T>(
  arr: T[] | null | undefined,
  callback: (value: T, index: number, array: T[]) => boolean,
): T[] {
  return safeArray(arr).filter(callback)
}

// Log errors with context
export function logError(error: unknown, context: string): void {
  console.error(`Error in ${context}:`, error)

  // In a production app, you might want to send this to a logging service
  // sendToErrorLoggingService({ error, context });
}

// Format number with commas
export function formatNumber(num: number | null | undefined): string {
  if (!isDefined(num)) return "0"
  return num.toLocaleString()
}

// Format percentage
export function formatPercentage(num: number | null | undefined): string {
  if (!isDefined(num)) return "0%"
  return `${num}%`
}

// Validate data structure
export function validateDataStructure<T>(data: unknown, validator: (data: unknown) => data is T): data is T {
  return validator(data)
}
