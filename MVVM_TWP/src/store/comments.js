import { defineStore } from 'pinia'
import { CommentModel } from '@/services/comments'

export const useCommentsStore = defineStore('comments', {
  state: () => ({
    comments: {},
    currentComments: null,
    loading: false,
    error: null,
  }),
  getters: {},
  actions: {
    _handleError(message, error) {
      this.error = message
      console.error(message, error)
      return Promise.reject(error)
    },
    async loadComments() {
      this.loading = true
      this.error = null
      try {
        const response = await CommentModel.getAllCommentsExisting()
        const allComments = response.data
        this.comments = {}
        for (const element of allComments) {
          const postId = element.post
          if (!this.comments[postId]) {
            this.comments[postId] = []
          }
          this.comments[postId].push(element)
        }

        return this.comments
      } catch (err) {
        return this._handleError('Impossible to load all comments', err)
      } finally {
        this.loading = false
      }
    },
    /**
     * Call get method in
     */
    async fetchAllComments(postId) {
      this.loading = true
      this.error = null
      try {
        const response = await CommentModel.getAllComments(postId)
        this.comments[postId] = response.data
        return response.data
      } catch (err) {
        return this._handleError(`Error in loading of ${postId} comments`, err)
      } finally {
        this.loading = false
      }
    },
    async fetchCommentById(id, postId) {
      this.loading = true
      this.error = null
      try {
        const response = await CommentModel.getCommentById(id, postId)
        this.currentComments = response.data
        return this.currentComments
      } catch (err) {
        return this._handleError(`Impossible to get this comment`, err)
      } finally {
        this.loading = false
      }
    },
    async createNewComment(postId, playload) {
      this.loading = true
      this.error = null
      if (!this.comments[postId]) {
        this.comments[postId] = []
      }
      try {
        const res = await CommentModel.create(postId, playload)
        if (res.status === 201) {
          const newComment = Array.isArray(res.data) ? res.data[0] : res.data
          this.comments[postId].push(newComment)
          return newComment
        }
      } catch (err) {
        return this._handleError(`Impossible to get this comment`, err)
      } finally {
        this.loading = false
      }
    },
    async updateComment(id, postId, playload) {
      this.loading = true
      this.error = null
      try {
        const res = await CommentModel.update(id, postId, playload)
        if (res.status === 201 || res.status === 200) {
          if(!this.comments[postId]) this.comments[postId] = [];
          const index = this.comments[postId].findIndex(comment => comment.id === id)
          if (index !== -1) {
            this.comments[postId][index] = res.data
          }else{
            alert("This comment don't exist")
          }
          return res.data
        }
      } catch (err) {
        return this._handleError(`Impossible to update this comment`, err)
      } finally {
        this.loading = false
      }
    },
    async deleteCommentById(id, postId) {
      this.loading = true
      this.error = null
      try {
        const res = await CommentModel.delete(id, postId)
        if (res.status === 200 || res.status === 201) {
          this.comments[postId] = this.comments[postId].filter(comment => comment.id !== id)
        }
        if(this.currentComments && this.currentComments.id === id){
          this.currentComments = null;
        }
        return {success:true,message:"Comment delete is success"}
      } catch (err) {
        return this._handleError(`Impossible to delete this comment`, err)
      } finally {
        this.loading = false
      }
    },
    clearError(){
      this.error = null;
    },
    clearCurrentComment(){
      this.currentComments = null
    },
    isPostsLoaded(postId){
      return !!this.comments[postId]
    }

  },
})
