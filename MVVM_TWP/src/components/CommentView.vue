<template>
  <h1>moiaaa</h1>
</template>
<script setup>
import { useCommentsStore } from '@/store/comments';
import { storeToRefs } from 'pinia';
import { onMounted, onUnmounted } from 'vue';
const store = useCommentsStore()
const { comments, loading, error } = storeToRefs(store)
onMounted(async () => {
  try {
    await store.loadComments();
    console.log(comments.value)
  }catch(err){
    console.error("erreur lors du chargement : ",err)
  }
})
const commentsData = {
  content:"valence"
}
</script>
