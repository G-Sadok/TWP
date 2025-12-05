<template>
  <TransitionRoot as="template" :show="isOpen">
    <Dialog class="relative z-50" @close="emit('close', false)">
      <TransitionChild as="template" enter="ease-out duration-500" enter-from="opacity-0" enter-to="opacity-100"
        leave="ease-in duration-500" leave-from="opacity-80" leave-to="opacity-0">
        <DialogOverlay
          class="fixed inset-0 bg-gray-900/30 dark:bg-slate-600/40 backdrop-blur-sm bg-opacity-75 transition-opacity" />

      </TransitionChild>

      <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4 bg-transparent">
          <TransitionChild as="template" enter="ease-out duration-500" enter-from="opacity-0 scale-80"
            enter-to="opacity-100 scale-100" leave="ease-in duration-150" leave-from="opacity-100 scale-50"
            leave-to="opacity-0 scale-95">
            <DialogPanel
              class="relative dark:bg-slate-900 dark:text-white-100 dark:shadow-white/30 transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all w-full max-w-6xl max-h-[90vh]">

              <!-- Header avec titre et bouton fermer -->

              <div
                class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/70">
                <DialogTitle class="text-2xl font-bold text-gray-900 dark:text-slate-100 flex items-center">
                  <svg
                    class="text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:text-slate-300 dark:hover:text-slate-100 dark:hover:bg-slate-700 transition-colors p-2 rounded-full"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {{ post?.title?.rendered || 'Détails du post' }}
                </DialogTitle>
                <button @close="emit('close', false)"
                  class="text-gray-400 hover:text-red-100 transition-colors p-2 hover:bg-red-500 rounded-full outline-none"
                  type="button" @click="closeModal">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <!-- Contenu principal -->
              <div class="flex h-[70vh]">

                <!-- Section gauche - Détails du post -->

                <div
                  class="w-1/2 bg-gray-50 dark:bg-slate-900/40 p-6 border-r border-gray-200 dark:border-slate-700 max-h-[calc(100vh-220px)] overflow-y-auto pb-12">
                  <form @submit.prevent.stop="updateCard" class="space-y-6">
                    <!-- <form @submit.prevent.stop="updateList"
                class="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/70 backdrop-blur w-full rounded-xl px-3 py-2 mb-2 flex items-center justify-between cursor-pointer">
                <input v-model="dataName"
                  class="font-semibold text-slate-800 dark:text-slate-100 outline-none truncate">
              </form> -->
                    <!-- Métadonnées du post -->
                    <div class="space-y-4">
                      <!-- Titre -->
                      <div class="bg-white dark:bg-slate-800/60 p-4 rounded-lg shadow shadow-gray-200/50">
                        <label class="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                          Title</label>
                        <input type="text" v-model="postName"
                          class="w-full inline-block text-blue-800 dark:text-slate-100 px-3 py-2 text-lg font-medium"
                          required>

                      </div>

                      <!-- Catégorie -->
                      <div class="bg-white dark:bg-slate-800/60 p-4 rounded-lg shadow shadow-gray-200/50">
                        <label class="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                          Liste</label>
                        <span :class="color"
                          class="inline-block text-white dark:text-slate-100 px-3 py-2 rounded-full text-sm font-medium">
                          {{ categories.name }}
                        </span>
                      </div>

                      <!-- Dates -->
                      <div class="grid grid-cols-2 gap-4">
                        <div class="bg-white dark:bg-slate-800/60 p-4 rounded-lg shadow shadow-gray-200/50">
                          <label class="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2"> Date de
                            création</label>
                          <p class="text-gray-900 dark:text-slate-100 text-sm">{{ formatDate(post?.date) }}</p>
                        </div>
                        <div class="bg-white dark:bg-slate-800/60 dark:text-slate-300 p-4 rounded-lg shadow-sm">
                          <label class="block text-sm dark:text-slate-300 font-semibold text-gray-700 mb-2"> Dernière
                            modification</label>
                          <p class="text-gray-900 dark:text-slate-100 text-sm">{{ formatDate(post?.modified) }}</p>
                        </div>
                      </div>
                    </div>

                    <!-- Contenu du post -->
                    <div class="bg-white dark:bg-slate-800/60 p-4 rounded-lg shadow shadow-gray-200/50">
                      <label class="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-3">Contenu du
                        post</label>
                      <textarea v-model="postDescription" required
                        class="w-full text-gray-700 dark:text-slate-100 max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-4"
                        v-html="post?.content?.rendered || 'Aucun contenu disponible'"></textarea>
                    </div>
                    <div class="flex justify-end mt-3">
                      <button @click="handleSubmit" :disabled="addingComment" :class="color"
                        class="cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium flex items-center transition-colors">
                        Update Card
                      </button>
                    </div>

                  </form>


                </div>


                <!-- Section droite - Commentaires -->
                <div class="w-1/2 bg-white dark:bg-slate-900 flex flex-col">

                  <!-- Header des commentaires -->
                  <div class="p-6 pb-4 border-b border-gray-200 dark:border-slate-700">
                    <div class="flex items-center justify-between mb-4">
                      <h3 class="text-lg font-semibold text-gray-900 dark:text-slate-300 flex items-center">
                        <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        Commentaires ({{ store.comments[props.post?.id] ? store.comments[props.post?.id].length : '' }})
                      </h3>
                      <button @click="refreshComments" :disabled="loading"
                        class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm disabled:opacity-50 flex items-center">
                        {{ loading ? 'Chargement...' : 'Actualiser' }}
                      </button>
                    </div>

                    <!-- Formulaire d'ajout de commentaire -->
                    <div class="bg-gray-50 dark:bg-slate-800/60 p-4 rounded-lg shadow shadow-gray-200/50">
                      <h4 class="font-medium text-gray-900 dark:text-slate-100 mb-3 flex items-center">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Ajouter un commentaire
                      </h4>
                      <textarea v-model="currentComments" placeholder="Écrivez votre commentaire..."
                        class="w-full h-10 p-3 border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400 focus:ring-blue-300 focus:border-blue-300 focus:dark:ring-blue-400 focus:dark:border-blue-400 rounded-lg"
                        rows="3"></textarea>
                      <div class="flex justify-end mt-3">
                        <button @click="handleSubmit" :disabled="addingComment" :class="color"
                          class="cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium flex items-center transition-colors">
                          {{ addingComment ? 'Publication...' : 'Publier' }}
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Liste des commentaires -->
                  <div class="flex-1 overflow-y-auto p-6">
                    <!-- Loading des commentaires -->
                    <div v-if="loading" class="flex items-center justify-center py-8">
                      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>

                    <!-- Aucun commentaire -->
                    <div v-else-if="!store.comments[props.post?.id] || store.comments[props.post?.id]?.length === 0"
                      class="text-center py-8">
                      <p class="text-gray-500 dark:text-gray-100"> Aucun commentaire pour le moment</p>
                    </div>

                    <!-- Liste des commentaires -->
                    <div v-else class="space-y-4">
                      <div v-for="comment in store.comments[props.post?.id]" :key="comment.id"
                        class="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">

                        <div class="flex items-start justify-between">
                          <div class="flex-1">
                            <div class="flex items-center gap-3 mb-2">
                              <div
                                class="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {{ getInitials(comment.author_name) }}
                              </div>
                              <div>
                                <span class="font-medium text-gray-900 dark:text-slate-300">
                                  {{ comment.author_name || 'Anonyme' }}
                                </span>
                                <div class="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-100/50">
                                  <span>{{ formatDate(comment.date) }}</span>
                                </div>
                              </div>
                            </div>
                            <div class="text-gray-700 dark:text-slate-100 text-sm leading-relaxed"
                              v-html="comment.content?.rendered || comment.content"></div>
                          </div>
                        </div>
                        <div class="flex justify-end space-x-3">
                          <button class="bg-blue-400 rounded-lg p-2"
                            @click="editComment(comment.id, (comment.content?.rendered || comment.content))">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                              stroke="currentColor" class="size-5 brightness-0 invert">
                              <path stroke-linecap="round" stroke-linejoin="round"
                                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                          </button>
                          <button class="bg-red-500 rounded-lg p-2 " @click="deleteComment(comment.id)">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                              stroke="currentColor" class="size-5 brightness-0 invert">
                              <path stroke-linecap="round" stroke-linejoin="round"
                                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>

                          </button>


                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </div>

              <!-- Footer avec actions -->
              <div
                class="bg-gray-50 dark:bg-slate-800/70 px-6 py-4 flex justify-end gap-3 border-t border-gray-200 dark:border-slate-700">
                <button @click="closeModal"
                  class="px-4 py-2 text-gray-700 dark:text-slate-100 bg-red-400 dark:bg-red-300 rounded-lg hover:bg-red-600 dark:hover:bg-red-500 border border-gray-300 dark:border-slate-600 font-medium transition-colors">
                  Fermer
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>

</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { useCommentsStore } from '@/store/comments'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { DialogOverlay } from '@headlessui/vue'
import { usePostStore } from '@/store/cards'




const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  post: {
    type: Object,
    default: null
  },
  categories: {
    type: Object,
    default: () => {}
  },
  color: String
})


const emit = defineEmits(['close', 'comment-added', 'refresh-comments'])


const store = useCommentsStore();
const {/*comments ,*/ currentComments, loading, error } = storeToRefs(store);
/*const comments = ref([])
const newComment = ref('')
const loadingComments = ref(false)

*/
const addingComment = ref(false)
const isEdit = ref(false)
const idCommentUpdating = ref(null)

const postCategory = computed(() => {
  if (!props.post?.categories || !props.categories.length) return null
  const categoryId = props.post.categories[0]
  return props.categories.find(cat => cat.id === categoryId)
})

// Méthodes
/*const closeModal = () => {
  emit('close', false)
  //isOpen = false;
  currentComments.value = ''
  store.comments.value = []
}*/

onMounted(async () => {
  await store.loadComments();
});

const formatDate = (dateString) => {
  if (!dateString) return 'Non disponible'
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getInitials = (name) => {
  if (!name) return '?'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

const loadComments = async () => {
  // if (!props.post?.id) return

  loading.value = true
  try {
    console.log("PROPS CONTENU :", props.post)
    console.log("LIste de la card mise à jour :", props.post.id)
    console.log("TITLE :", props.post.title.rendered)
    console.log("TITLE :", postName.value)
    console.log("CONTENT:", props.post.content.rendered)
    console.log("CONTENT:", postDescription.value)
    await store.fetchAllComments(props.post?.id)
    
  } catch (error) {
    console.error('Erreur lors du chargement des commentaires:', error)
  } finally {
    loading.value = false
  }
}


const closeModal = () => {
  emit('close', false)
}


const refreshComments = () => {
  emit('refresh-comments', props.post?.id)
  loadComments()
}

const handleSubmit = () => {
  if (isEdit.value) {
    updateComment(idCommentUpdating.value)
  } else {
    console.log('fonction')
    addComment()
  }
}

const updateComment = async (id) => {
  const text = (currentComments.value ?? '').toString().trim()
  if (!text) return

  const newCommentObj = {
    date: new Date().toISOString(),
    content: text, //{ rendered: currentComments.value },
    status: 'approved'
  }
  try {
    const response = await store.updateComment(id, props.post?.id, newCommentObj)
    if (response) {
      currentComments.value = '';
      //alert ("update is success");

    } else {
      alert("Error in update of this comment");
    }
  } catch (error) {
    console.error("Erreur lors de la modification du commentaire", error);
    alert('Impossible to update this comment');
  }
}
const addComment = async () => {
  console.log('hello');
  const text = (currentComments.value ?? '').toString().trim()
  if (!text) return
  console.log('hey')
  addingComment.value = true
  try {

    const newCommentObj = {
      date: new Date().toISOString(),
      content: text, //{ rendered: currentComments.value },
      status: 'approved'
    }

    await store.createNewComment(props.post?.id, newCommentObj)
    console.log(store.comments);
    emit('comment-added', newCommentObj)
    currentComments.value = '';
  } catch (error) {
    console.error('Erreur lors de l\'ajout du commentaire:', error)
    alert('Erreur lors de l\'ajout du commentaire')
  } finally {
    addingComment.value = false
  }
}

const editComment = (idComment, content) => {
  isEdit.value = true;
  idCommentUpdating.value = idComment
  currentComments.value = content.replace(/<[^>]*>?/gm, "");
}

const deleteComment = async (commentId) => {
  try {
    if (confirm('Do you want to delete this comment?')) {
      const response = await store.deleteCommentById(commentId, props.post?.id);
      if (response.success) alert("Comment delete successfull");
    }

  } catch (error) {
    console.error("Erreur lors de la suppression du commentaire", error);
    alert('Error in delete of this comment');
  }

}

//CARD

const storeCard = usePostStore();
const postName = ref('');
const postDescription = ref('');
watch(() => props.post, (p) => {
  postName.value = p?.title?.rendered || ''
  postDescription.value = (p?.content?.rendered || '').replace(/<[^>]*>?/gm, '')
}, { immediate: true })

const updateCard = async () => {
  console.log("LIste de la card mise à jour :", props.post.id)
  try {

    const title = postName.value.trim()
    const content = postDescription.value.trim()
    if (!title || !content) return
    await storeCard.updatePost(props.post.id, props.post.categories[0], { title, content });
    console.log("voici la card update : ", { title, content });

  } catch (e) {
    console.error(e)
    alert('Une erreur est survenue dans la mise à jour du post.')
  }
}


// Watchers
watch(() => props.isOpen, (newVal) => {
  if (newVal && props.post) {
    loadComments()
  }
})

watch(() => props.post, (newPost) => {
  if (newPost && props.isOpen) {
    loadComments()
  }
})
</script>


<style scoped>
</style>

