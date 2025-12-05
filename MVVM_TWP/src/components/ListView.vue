<template>

    <!-- Colonne -->
    <div class="relative w-80 shrink-0 rounded-2xl p-3 overflow-visible" :class="color.parent">
        <span class="flex mb-2 justify-end text-slate-400 text-[22px]"><i
                class="fa-solid fa-grip-lines drag-handle hover:text-slate-600 hover:text-[25px] duration-100 cursor-grab active:cursor-grabbing"></i></span>
        <!-- SCROLL INTERNE -->
        <div class="flex flex-col max-h-[calc(100vh-220px)] overflow-y-auto pb-12">
            <form @submit.prevent.stop="updateList"
                class="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/70 backdrop-blur w-full rounded-xl px-3 py-2 mb-2 flex items-center justify-between cursor-pointer">
                <input v-model="dataName"
                    class="font-semibold text-slate-800 dark:text-slate-100 outline-none truncate">
            </form>
            <button v-if="!showForm" @click="toggleForm"
                class="rounded-full w-full h-9 aspect-square grid place-items-center bg-white text-green-600 ring-1 ring-green-600 shadow-sm hover:bg-green-600 hover:text-white transition">
                <i class="fa-solid fa-plus"></i>
            </button>
            <div v-else>
                <AddCardView :categoryID="props.listId" @created="onCardCreated" @closeForm="showForm = false" />
            </div>
            <!-- Cartes -->
            <!-- <div v-for="post in posts" :key="post.id" class="py-2">
                <CardView :cardName="post.title.rendered" :cardId="post.id" :listId="props.listId"
                    :cardColor="color.child" :pinColor="color.pin" @click="openPostModal(post)" />
            </div> -->

            <Sortable :list="posts" item-key="id" tag="div"
                class="flex flex-col max-h-[calc(100vh-220px)] overflow-y-auto pb-12" @end="onCardsEnd" :options="{
                    animation: 150,
                    filter: 'button, a, input, textarea, .no-drag',
                    preventOnFilter: false
                }">
                <template #item="{ element }">
                    <div class="py-2">
                        <CardView :cardName="element.title.rendered" :cardId="element.id" :listId="props.listId"
                            :cardColor="color.child" :pinColor="color.pin" @click="openPostModal(element)" />
                    </div>
                </template>
            </Sortable>

            <div></div>

            <!-- <button v-if="!showForm" @click="toggleForm"
                class="rounded-full w-9 h-9 aspect-square grid place-items-center bg-white text-green-600 ring-1 ring-green-600 shadow-sm hover:bg-green-600 hover:text-white transition">
                <i class="fa-solid fa-plus"></i>
            </button>
            <div v-else>
                <AddCardView :categoryID="props.listId" @created="onCardCreated" @closeForm="showForm = false" />
            </div> -->
        </div>

        <!-- BOUTONS FLOTTANTS: fixés sur la colonne -->
        <div class="absolute right-3 bottom-0 translate-y-1/2 z-20 /* CHANGÉ: ancrage colonne, dépassement visuel */">
            <div class="inline-flex gap-2">

                <button @click="deleteList(listId)"
                    class="rounded-full w-9 h-9 grid place-items-center bg-white text-red-600 ring-1 ring-red-600 shadow-sm hover:bg-red-600 hover:text-white transition">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    </div>


    <ModalCard v-model:isOpen="modalOpen" :post="selectedPost" :categories="allCategories" @close="closeModal"
        @comment-added="onCommentAdded" @refresh-comments="onRefreshComments" :color="color.pin" />

</template>

<script setup>
import { useCategoryStore } from '@/store/lists';
import { ref } from 'vue';
import { usePostStore } from '@/store/cards';
import { onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import CardView from './CardView.vue';
import ModalCard from './ModalCard.vue';
import AddCardView from './AddCardView.vue';
import { Sortable } from 'sortablejs-vue3'


const storePost = usePostStore();

const props = defineProps({
    title: String,
    listId: Number,
    color: Object,


})

console.log(props.color);

const store = useCategoryStore();
const dataName = ref(props.title);
const router = useRouter();
const posts = ref([]);
const showForm = ref(false);

//const storePost = usePostStore();
//const { posts, loading, error } = storeToRefs(store);

const toggleForm = () => {
    showForm.value = !showForm.value
}

function onCardCreated(created) {
    posts.value.unshift(created)
}

//LIST
const updateList = async () => {
    try {
        console.log('Post mis à jour:', dataName.value);
        await store.updateCategory(props.listId, dataName.value);
        router.push({ name: 'board' });
        location.reload();
        store.fetchCategories();
    } catch (err) {
        console.error('*Erreur mise à jour:', err);
    }
};


const deleteList = async (id) => {

    try {
        if (confirm('Do you want to delete this List?')) {
            await store.deleteCategory(id);
            location.reload();
        }

    } catch (error) {
        console.error("Erreur lors de la suppression de la liste", error);
        alert('Error in delete of this list');
    }
}


//CARD
// onMounted(async () => {
//     try {
//         posts.value = await storePost.fetchPosts(props.listId);
//         console.log('Posts chargés:', posts.value);
//     } catch (err) {
//         console.error('Erreur lors du chargement initial:', err);
//     }
// });

const cardStorageKey = `cardsOrder:${props.listId}`

onMounted(async () => {
    const fetched = await storePost.fetchPosts(props.listId)
    const saved = JSON.parse(localStorage.getItem(cardStorageKey) || '[]')
    if (Array.isArray(saved) && saved.length) {
        const map = new Map(fetched.map(p => [p.id, p]))
        posts.value = saved.map(id => map.get(id)).filter(Boolean)
        for (const p of fetched) if (!saved.includes(p.id)) posts.value.push(p)
    } else {
        posts.value = fetched
    }
    await nextTick()
})


const onCardsEnd = (e) => {
    const { oldIndex, newIndex } = e
    if (oldIndex == null || newIndex == null || oldIndex === newIndex) return
    const moved = posts.value.splice(oldIndex, 1)[0]
    posts.value.splice(newIndex, 0, moved)
    const order = posts.value.map(p => p.id)
    localStorage.setItem(cardStorageKey, JSON.stringify(order))
}




//Etats de la modal

const modalOpen = ref(false);
const selectedPost = ref(null);
const allCategories = ref({
    id: props.listId,
    name: props.title
})

//Méthodes d'intégration

const openPostModal = (post, focusComments = false) => {
    selectedPost.value = post;
    modalOpen.value = true;
    console.log("ouverture de la modal pour :", post.title.rendered)
    if (focusComments) {
        console.log('focus sur les commentaires');
    }
}

const closeModal = () => {
    modalOpen.value = false;
    selectedPost.value = null
}


const onCommentAdded = (comments) => {
    console.log('Nouveau commentaire ajouté', comments)
}
const onRefreshComments = (postID) => {
    console.log('Actualisation du commentaire pour le', postID)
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