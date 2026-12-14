<script setup lang="ts">
import { ref, onMounted, watch } from "vue"
import { usersServices } from "@/services/userServices"
import type { UserRegister } from "@/types/User"
import router from "@/router"

const props = definedProps<{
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
        EmailAadress: "",
        UserStatus: null,
        SignupDate: new Date(),
        Password: "",
        PasswordConfirmed: ""
    }
}
const form = ref<UserRegister>(emptyUser())

async function register() {
    saving.value = true,
    error.value = ""

    try {
        await userServices.register(form.value)
        router.replace("/login")
    } catch {

    }
}
</script>

<template>
    <section>
        
    </section>
</template>