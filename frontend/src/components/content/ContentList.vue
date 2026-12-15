<script setup lang="ts">

    import {ref, onMounted} from "vue"
    import { contentsServices } from "@/services/contentsServices";
    import type { ContentSummary } from "@/types/Content";

    const contents = ref<ContentSummary[]>([])
    const isLoading = ref(false)
    const error = ref("")
    const emit = defineEmits<{
        select: [id:string]
        }>()

    async function loadContents() {
        isLoading.value = true
        error.value = ""

        try {
            contents.value = await contentsServices.getAll()
        } catch (err) {
            error.value = "Cannot load contents!"
            console.log(err)
        } finally {
            isLoading.value = false
        }
    }
onMounted(loadContents)

</script>

<template>
    <section>
        <h2>Contents</h2>
        <button @click="loadContents">Reload list</button>
        <p v-if="isLoading">Please wait...</p>
        <p v-else-if="error">{{ error }}</p>
        <p v-else-if="contents.length === 0">No contents found at all :c</p>
        <ul v-else>
            <li v-for="content in contents" :key="content.id">
                {{ content.Title }}
                {{ content.UserID }}
                {{ content.ImageData }}
                {{ content.CategoryID }}
            </li>
        </ul>
    </section>
</template>