<script setup lang="ts">

import router from "@/router"
import { authenticationsServices } from "@/services/authenticationsServices"
import { ref } from "vue"
import { useRoute } from "vue-router";
import { useAuth } from "@/composables/useAuth"

const error = ref("")
const email = ref("")
const password = ref("")
const saving = ref(false)
const route = useRoute()
const {setUser} = useAuth()

const handleLogin = async () => {
    try {
        saving.value = true
        const user = await authenticationsServices.login(email.value, password.value)
        const redirectPath = (route.query.redirect as string) || "/"
        setUser(user)
        router.push(redirectPath)
    } catch (err) {
        if (err instanceof Error) {
            error.value = "Invalid user data"
            console.error(err.message)
        } else {
            console.error("An unknown error has occurred:",err)
        }
    } finally {
        saving.value = false
    }
}

</script>

<template>
    <section>
         <div class="background">
        <div class="window glass active" style="max-width: 100%">
            <div class="title-bar">
                <div class="title-bar-text">Please Register!</div>
                    <div class="title-bar-controls">
                        <button aria-label="Minimize"></button>
                        <button aria-label="Close"></button>
                    </div>
                </div>
            <div class="window-body has-space">
                <h2>Log in</h2>
                Input your info to access the platform
                <form @submit.prevent="handleLogin">
                    <div class="group" style="width: 400px">
                        <label for="EmailAddress">Email Address:</label><br/>
                        <input id="EmailAddress" type="text" v-model="email" required/><br/><br/>
                    </div>
                    <div class="group" style="width: 400px">
                        <label for="Password">Password:</label><br/>
                        <input id="Password" type="password" v-model="password" required/><br/><br/>
                    </div>
            <p v-if="error" style="color: red; font-weight: bold;">{{ error }}</p>
            <button type="submit" :disabled="saving">{{ saving ? "Logging in, ples hold" : "Log In" }}</button>
                </form>
            </div>
        </div>
        </div>
    </section>
</template>