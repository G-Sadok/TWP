<template>
    <form @submit.prevent="addList"
        class="relative w-80 shrink-0 ring-1 ring-red-200 bg-red-200 rounded-2xl bg-red p-3 overflow-visible">

        <label for="title" class="font-semibold text-black truncate">Title</label>
        <div class="flex flex-col max-h-[calc(100vh-220px)] overflow-y-auto pb-6 pt-3">
            <input type="text" v-model="name" id="title" name="title" placeholder="Enter the title..." required
                class="sticky top-0 z-10 bg-white/80 bg-slate-400 backdrop-blur rounded-xl px-3 py-2 mb-2 flex items-center justify-between focus:outline-none">
            <button type="submit"
                class="rounded-full w-full mb-2 h-7 place-items-center bg-white text-green-600 ring-1 ring-green-600 shadow-sm hover:bg-green-600 hover:text-white transition">
                <i class="fa-solid fa-plus"></i> Add List
            </button>

        </div>

        <!-- BOUTONS FLOTTANTS: fixés sur la colonne, dépassent de moitié -->
        <div class="absolute right-3 bottom-0 translate-y-1/2 z-20 /* CHANGÉ: ancrage colonne, dépassement visuel */">
            <div class="inline-flex gap-2">
                <button @click="cancelList"
                    class="rounded-full w-9 h-9 grid place-items-center bg-white text-red-600 ring-1 ring-red-600 shadow-sm hover:bg-red-600 hover:text-white transition">
                    <i class="fa-solid fa-ban"></i>
                </button>
            </div>
        </div>
    </form>
</template>

<script setup>

defineProps({
    //: Function,
    //cancel: Function
})

import { useCategoryStore } from '@/store/lists';
import { ref } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter()
const store = useCategoryStore();

const name = ref('');


const addList = async () => {

    try {
        await store.addCategory(name.value);
        console.log(name.value);
        router.push({ name: 'board' });
        location.reload();
        store.fetchCategories();
    } catch (e) {
        console.error(e)
        alert('Une erreur est survenue dans la création de la liste.')
    }
}

const cancelList = () => {
    location.reload();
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