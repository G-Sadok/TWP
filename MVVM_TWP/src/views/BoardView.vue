<script setup>
import ListView from '@/components/ListView.vue';
import AddListView from '@/components/AddListView.vue';
import { useCategoryStore } from '@/store/lists';
import { onMounted } from 'vue';
import { ref, nextTick } from 'vue';
import { Sortable } from 'sortablejs-vue3';


const store = useCategoryStore();
const categories = ref([]);
const showForm = ref(false);



const colorsPalette = [
    {
        parent: 'bg-red-500 ring-red-500 dark:bg-red-100 dark:ring-red-100',
        child: 'bg-red-200 ring-red-200 dark:bg-red-400 dark:ring-red-400 hover:bg-red-400 hover:ring-red-400 hover:dark:bg-red-600 hover:dark:ring-red-600',
        pin: 'bg-green-500 dark:bg-green-500 hover:bg-green-600 hover:dark:bg-green-600'
    },
    {
        parent: 'bg-blue-500 ring-blue-500 dark:bg-blue-100 dark:ring-blue-100',
        child: 'bg-blue-200 ring-blue-200 dark:bg-blue-400 dark:ring-blue-400 hover:bg-blue-400 hover:ring-blue-400 hover:dark:bg-blue-600 hover:dark:ring-blue-600',
        pin: 'bg-orange-500 dark:bg-orange-500 hover:bg-orange-600 hover:dark:bg-orange-600'
    },
    {
        parent: 'bg-green-500 ring-green-500 dark:bg-green-100 dark:ring-green-100',
        child: 'bg-green-200 ring-green-200 dark:bg-green-400 dark:ring-green-400 hover:bg-green-400 hover:ring-green-400 hover:dark:bg-green-600 hover:dark:ring-green-600',
        pin: 'bg-red-500 dark:bg-red-800 hover:bg-red-600 hover:dark:bg-red-600'
    },
    {
        parent: 'bg-yellow-500 ring-yellow-500 dark:bg-yellow-100 dark:ring-yellow-100',
        child: 'bg-yellow-200 ring-yellow-200 dark:bg-yellow-400 dark:ring-yellow-400 hover:bg-yellow-400 hover:ring-yellow-400 hover:dark:bg-yellow-600 hover:dark:ring-yellow-600',
        pin: 'bg-purple-500 dark:bg-purple-500 hover:bg-purple-600 hover:dark:bg-purple-600'
    },
    {
        parent: 'bg-purple-500 ring-purple-500 dark:bg-purple-100 dark:ring-purple-100',
        child: 'bg-purple-200 ring-purple-200 dark:bg-purple-400 dark:ring-purple-400 hover:bg-purple-400 hover:ring-purple-400 hover:dark:bg-purple-600 hover:dark:ring-purple-600',
        pin: 'bg-yellow-500 dark:bg-yellow-500 hover:bg-yellow-600 hover:dark:bg-yellow-600'
    },
    {
        parent: 'bg-orange-500 ring-orange-500 dark:bg-orange-100 dark:ring-orange-100',
        child: 'bg-orange-200 ring-orange-200 dark:bg-orange-400 dark:ring-orange-400 hover:bg-orange-400 hover:ring-orange-400 hover:dark:bg-orange-600 hover:dark:ring-orange-600',
        pin: 'bg-blue-500 dark:bg-blue-800 hover:bg-blue-600 hover:dark:bg-blue-600'
    }
]


const toggleForm = () => {
    showForm.value = !showForm.value
}

onMounted(async () => {
    try {
        let data = await store.fetchCategories();

        const saved = localStorage.getItem('categoriesOrder')
        if (saved) {
            const order = JSON.parse(saved)
            data.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
        }

        categories.value = data
        await nextTick()
    } catch (err) {
        console.error('Erreur lors du chargement des listes:', err);
    }
});

const onEnd = (e) => {
    const { oldIndex, newIndex } = e
    if (oldIndex === newIndex || oldIndex == null || newIndex == null) return

    const moved = categories.value.splice(oldIndex, 1)[0]
    categories.value.splice(newIndex, 0, moved)

    const order = categories.value.map(c => c.id)
    localStorage.setItem('categoriesOrder', JSON.stringify(order))
}



</script>

<template>

    <section class="w-full h-screen px-4 py-6 overflow-hidden">
        <div class="h-full flex gap-4 overflow-x-auto overflow-y-hidden pr-2 custom-scroll">
            <Sortable :list="categories" item-key="id" tag="div"
                class="flex gap-4"
                :options="{ animation: 200, handle: '.drag-handle' }" @end="onEnd">
                <template #item="{ element }">
                    <div :key="element.id" class="shrink-0 w-80">
                        <ListView :title="element.name" :listId="element.id"
                            :color="colorsPalette[element.id % colorsPalette.length]" />
                    </div>
                </template>
            </Sortable>
            <button v-if="!showForm" @click="toggleForm"
                class="w-80 h-30 shrink-0 rounded-2xl border-2 border-dashed border-slate-300/70 dark:border-slate-700/70 text-slate-500 dark:text-slate-400 hover:border-slate-400 hover:text-slate-600 dark:hover:border-slate-600 dark:hover:text-slate-300 grid place-items-center">
                <i class="fa-solid fa-plus"></i> Add list
            </button>
            <div v-else class="w-80 shrink-0">
                <AddListView />
            </div>
        </div>

        <!-- conteneur horizontal -->
        <!-- <div class="h-full flex gap-4 overflow-x-auto overflow-y-hidden pr-2 custom-scroll">

            <div v-for="list in categories" :key="list.id" class="col shrink-0">
                <ListView :title="list.name" :listId="list.id" :color="colorsPalette[list.id % colorsPalette.length]" />
            </div> -->
        <!-- Ajouter colonne -->
        <!--<button v-if="!showForm" @click="toggleForm"
            class="w-80 h-30 shrink-0 rounded-2xl border-2 border-dashed border-slate-300/70 dark:border-slate-700/70 text-slate-500 dark:text-slate-400 hover:border-slate-400 hover:text-slate-600 dark:hover:border-slate-600 dark:hover:text-slate-300 grid place-items-center">
            <i class="fa-solid fa-plus"></i> Add list
        </button>

        <div v-else>
            <AddListView />
        </div>
        </div> -->
    </section>



</template>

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