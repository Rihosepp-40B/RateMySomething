<script setup lang="ts">
import { ref, onMounted, watch } from "vue"
import { usersServices } from "@/services/userServices"
import type { UserRegister } from "@/types/User"
import router from "@/router"

const props = defineProps<{
    userId?: string | null
}>()

const emit = defineEmits<{
    saved:[]
}>()

const error = ref("")
const saving = ref(false)

function emptyUser(): UserRegister {
    return {
        UserName: "",
        EmailAddress: "",
        UserStatus: null,
        SignupDate: new Date(),
        DateOfBirth: new Date(),
        Password: "",
        PasswordConfirmation: ""
    }
}
const form = ref<UserRegister>(emptyUser())

async function register() {
    saving.value = true,
    error.value = ""

    try {
        await usersServices.register(form.value)
        router.replace("/login")
    } catch (err) {
        error.value = "Saving has failed"
        if (err instanceof Error) {
            console.error(err.message)
        } else {
            console.error("An unknown error has occurred: ", err)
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
            <p>
                <h2>Input your personal and very very pricate data:</h2><br/><br/>
                <form @submit.prevent="register">
                    <div class="group" style="width: 400px">
                        <label for="EmailAddress">Email address:</label><br/>
                        <input id="EmailAddress" type="text"v-model="form.EmailAddress" required/><br/><br/>
                    </div>
                    
                    <div class="group" style="width: 400px">
                        <label for="UserName">User name:</label><br/>
                        <input id="UserName" type="text" v-model="form.UserName" required/><br/><br/>
                    </div>
                    <div class="group" style="width: 400px">
                        <label for="DateOfBirth">Date of birth:</label><br/>
                        <input id="DateOfBirth" type="date" v-model="form.DateOfBirth" required/><br/><br/>
                    </div>
                    <div class="group" style="width: 400px">
                        <label for="Password">Input new password:</label><br/>
                        <input id="Password" type="password" v-model="form.Password" required/><br/><br/>
                    </div>
                    <div class="group" style="width: 400px">
                        <label for="PasswordConfirmation">Confirm password:</label><br/>
                        <input id="PasswordConfirmation" type="password" v-model="form.PasswordConfirmation" 
                    required/><br/><br/></div>
                    <button type="submit" :disabled="saving">{{ saving ? "Registering user, please hold":"Register" }}</button><br/><br/>
                </form>
            </p>
            </div>
        </div>
        </div>
    </section>
</template>