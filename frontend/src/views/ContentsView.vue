<script setup lang="ts">

    import {ref} from "vue"
    import type {Content, ContentSummary} from "@/types/Content"
    import { contentsServices } from "@/services/contentsServices"
    import ContentList from "@/components/content/ContentList.vue"

    const selectedContentId = ref<string | null>(null)
    const editing = ref(false)
    const listVersion = ref(0)
    const detailsVersion = ref(0)
    const error = ref("")

    // function selectContent(id: string) {
    //     selectedContentId.value = id
    //     editing.value = false
    // }
    // function addContent() {
    //     selectedContentId.value = null
    //     editing.value = true
    // }

</script>

<template>
    <main>
        <h1>Content</h1>
        <!-- add button here to add content -->
         <p>
            <ContentList 
            :key = "listVersion" 
            
            />

         </p>
    </main>
</template>