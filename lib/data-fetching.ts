interface FetchOptions {
  retries?: number
  retryDelay?: number
  timeout?: number
}

const defaultOptions: FetchOptions = {
  retries: 3,
  retryDelay: 1000,
  timeout: 10000,
}

export async function fetchWithRetry<T>(url: string, options: RequestInit & FetchOptions = {}): Promise<T> {
  const {
    retries = defaultOptions.retries,
    retryDelay = defaultOptions.retryDelay,
    timeout = defaultOptions.timeout,
    ...fetchOptions
  } = options

  // Create abort controller for timeout
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    let lastError: Error | null = null

    for (let attempt = 0; attempt <= retries!; attempt++) {
      try {
        const response = await fetch(url, {
          ...fetchOptions,
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}: ${response.statusText}`)
        }

        const data = await response.json()
        return data as T
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error))

        if (attempt < retries!) {
          console.warn(`Fetch attempt ${attempt + 1} failed, retrying in ${retryDelay}ms...`)
          await new Promise((resolve) => setTimeout(resolve, retryDelay))
        }
      }
    }

    throw lastError || new Error("Unknown fetch error")
  } finally {
    clearTimeout(timeoutId)
  }
}

// Simulate fetching data (for demo purposes)
export async function simulateFetch<T>(data: T, options: { delay?: number; shouldFail?: boolean } = {}): Promise<T> {
  const { delay = 1000, shouldFail = false } = options

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Simulated fetch failure"))
      } else {
        resolve(data)
      }
    }, delay)
  })
}
