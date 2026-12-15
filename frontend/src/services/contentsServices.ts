import { apiFetch } from "@/api/client"
import type {Content, ContentSummary} from "@/types/Content"
const API_URL = import.meta.env.VITE_BACKEND_URL

export const moviesServices = {
    //read all contents by summary
    getAll(): Promise<ContentSummary[]> {
        return apiFetch<ContentSummary[]>("/movies")
    },
    // //getbyid
    // getThisContent(id: string): Promise<Content> {
    //     return apiFetch<Content>(`/contents/${id}`)
    // },
    // addNewContent(content: Content): 

}