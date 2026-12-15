import { createRouter, createWebHistory } from 'vue-router'
import RegisterView from "@/views/RegisterView.vue"
import LoginView from '@/views/LoginView.vue'
import ContentsView from "@/views/ContentsView.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      //esimene router mida laetakse indexis, vaikeväärtusena
      path: "/",
      redirect: "/contents"
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView
    },{
      path: "/login",
      name: "login",
      component: LoginView
    },{
      path: "/contents",
      name: "contents",
      component: ContentsView
    }
  ],
})

export default router
