<template>
    <form @submit.prevent="addCard"
        class="relative ">
        <div class="flex flex-col max-h-[calc(100vh-220px)] overflow-y-auto pb-2 pt-3">
            <input type="text" v-model="postName" id="title" name="title" placeholder="Enter the title..." required
                class="sticky top-0 z-10 bg-white/80 backdrop-blur rounded-xl px-3 py-2 mb-2 flex items-center justify-between focus:outline-none">

        </div>
        <div class="flex flex-col max-h-[calc(100vh-220px)] overflow-y-auto pb-2">
            <textarea type="text" v-model="postDescription" id="content" name="content" placeholder="Enter the description..." required
                class="sticky top-0 z-10 bg-white/80 bg-slate-400 backdrop-blur rounded-xl px-3 py-2 mb-2 flex items-center justify-between focus:outline-none"></textarea>

        </div>
        <button type="submit"
            class="rounded-full w-full mb-2 h-7 place-items-center bg-white text-green-600 ring-1 ring-green-600 shadow-sm hover:bg-green-600 hover:text-white transition">
            <i class="fa-solid fa-plus"></i> Add Card
        </button>
        <button @click="cancelCard"
            class="rounded-full w-full h-7 mb-4 place-items-center bg-white text-red-600 ring-1 ring-red-600 shadow-sm hover:bg-red-600 hover:text-white transition">
            <i class="fa-solid fa-ban"></i>Cancel
        </button>

    </form>
</template>

<script setup>

const props = defineProps({
    categoryID: Number,
    showFormValue: Boolean
})

const emit = defineEmits(['created', 'closeForm'])

import { usePostStore } from '@/store/cards';
import { ref } from 'vue';
//import { useRouter } from 'vue-router'
import { defineEmits } from 'vue';

//const router = useRouter()
const store = usePostStore();

//const postData = ref({});
const categoryId = ref(props.categoryID);
const postName = ref('');
const postDescription = ref('');


const addCard = async () => {


    try {

        const title = postName.value.trim()
        const content = postDescription.value.trim()
        if (!title || !content) return


        const created = await store.createPost(categoryId.value, { title, content });
        console.log("voici le titre de la card créé : ", { title, content });
        postName.value = ''
        postDescription.value = ''
        emit('created', created)
        emit('closeForm')
        location.reload()

    } catch (e) {
        console.error(e)
        alert('Une erreur est survenue dans la création du post.')
    }
}

const cancelCard = () => {
    emit('closeForm');
}
</script>

<style scoped>
.custom-scroll::-webkit-scrollbar {
    height: 10px;
}

.custom-scroll::-webkit-scrollbar-thumb {
    background: rgba(148, 163, 184, .4);
    border-radius: 9999px;
}

.custom-scroll::-webkit-scrollbar-track {
    background: transparent;
}
</style>