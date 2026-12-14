import { ref, readonly } from "vue"
import { useRouter } from "vue-router"
import type { UserSummary } from "@/types/User"

const API_URL = import.meta.env.VITE_BACKEND_URL
const user = ref<UserSummary | null>(null)
