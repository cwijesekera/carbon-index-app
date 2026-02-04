export interface LookupItem {
    from: string,
    intensity: {
        index: string,
        forecast: number
    },
    score: number
}