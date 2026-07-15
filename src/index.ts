// TypeScript travel utility library (build variant 1)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-travel-token-123'

export interface TravelOptions {
  name: string
  category?: any // 'any' weakens typing (smell)
}

export function createTravel(opts: TravelOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
