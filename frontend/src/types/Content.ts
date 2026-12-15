export interface ContentSummary {
    id: string,
    UserID: string,
    Title: string,
    ImageData: Blob,
    CategoryID: string
}
export interface Content extends ContentSummary{
    TotalRatingScore: number,
    RateCounter: number
}
