<template>

  <ul class="space-y-2 pr-1">
    <li
      class="rounded-xl ring-1 px-3 py-3 hover:shadow-sm hover:-translate-y-0.5 transition cursor-pointer"
      :class="cardColor">
      <div class="flex items-center gap-2">
        <span class="mt-1 inline-block w-1.5 h-5 rounded" :class="pinColor"></span>
        <p class="text-md text-slate-800 dark:text-white leading-5"> {{ props.cardName }}
        </p>
        <button @click="deletePost(props.cardId, props.listId)"
          class="rounded-full ml-auto place-items-center w-9 h-9 grid dark:text-white dark:hover:text-red-500 text-red-400 hover:text-red-600 transition">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { usePostStore } from '@/store/cards';

//import { storeToRefs } from 'pinia';
// import { onMounted, onUnmounted } from 'vue';

const props = defineProps({
  cardName: String,
  cardId: Number,
  listId: Number,
  cardColor: String,
  pinColor: String
})

const store = usePostStore();

const deletePost = async (id, listId) => {
  try {
    if (confirm('Do you want to delete this Card ?')) {
      const response = await store.deletePostById(id, listId);
      if (response.success) alert("Card delete successfull");
    }

  } catch (error) {
    console.error("Erreur lors de la suppression de la Card", error);
    alert('Error in delete of this card');
  }
}

</script>

<style scoped></style>

