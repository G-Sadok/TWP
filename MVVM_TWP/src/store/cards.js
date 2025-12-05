import { defineStore } from "pinia";
import { PostModel } from "@/services/cards";
//import { _handleError } from "@/helper/error";

export const usePostStore = defineStore('posts', {
  state: () => ({
    posts: {},
    currentPost: null,
    loading: false,
    error: null
  }),
   getters: {
    getPostsByCategory: (state) =>(categoryId) =>{
        return state.posts[categoryId] || [];
    },

    hasPostsInCategory: (state) => (categoryId) =>{
        return !!(state.posts[categoryId] && state.posts[categoryId].length > 0);
    }
  },

  actions: {

    // Méthode utilitaire pour gérer les erreurs
    _handleError(message, error) {
      this.error = message;
      console.error(message, error);
      return Promise.reject(error);
    },

    async loadPosts(){
        this.loading = true;
        this.error = null;
        
        try{
            const response = await PostModel.getAllPostExisting();
            const AllPosts = response.data;
            this.posts = {};
            for (const element of AllPosts) {
                const categoryId = element.categories[0];
                if(!this.posts[categoryId]) {
                    this.posts[categoryId] = []
                };
                this.posts[categoryId].push(element);
            }
            return this.posts;
            
        }catch(err){
            return this._handleError("Impossible to load all posts", err);
        }finally{
            this.loading = false;
        }

    },
    /**
     * 
     * @param {Number} categoryId Id of category that contain posts
     * @returns data for example
     */
    async fetchPosts(categoryId) {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await PostModel.getAllPost(categoryId);
        //console.log(response.data)
        this.posts[categoryId] = response.data;
        //console.log(this.posts[categoryId])
        return response.data;
      } catch (err) {
        return this._handleError(`Error in loading of ${categoryId} posts`, err);
      } finally {
        this.loading = false;
      }
    },

    /**
     * 
     * @param {Number} id unique Id of post you want to get
     * @param {Number} categoryId Id of category that contain posts
     * @returns data searched
     */
    async fetchPostsById(id, categoryId) {
        this.loading = true;
        this.error = null;
        try{
            const response = await PostModel.getPostById(id, categoryId);
            this.currentPost = response.data;
            return this.currentPost;
        }catch(err){
            return this._handleError('Impossible to get this posts', err);
        }finally{
            this.loading = false;
        }
    },
    /**
     * 
     * @param {Number} categoryId Id of category that contain posts
     * @param {Object} postdata add in wordpress API this post with create method in store
     * @returns new Post
     */
    async createPost(categoryId, postdata){
        this.loading = true;
        this.error = null;
        console.log(this.posts);
        if(!this.posts[categoryId]){
            this.posts[categoryId] = [];
        } 
        try{
            
            const finalPostData = {
                ...postdata,
                status: 'publish',
                categories: [Number(categoryId)]
            };
            const response = await PostModel.create(categoryId, finalPostData);
            if(response.status === 201){
                const newPost = Array.isArray(response.data) ? response.data[0] : response.data;
                this.posts[categoryId].unshift(newPost);
                return newPost;
            }
        }catch(err){
            return this._handleError("Error in post creation", err);
        }finally{
            this.loading = false;
        }
    },
    /**
     * 
     * @param {Number} id Unique id of post you want to update 
     * @param {Number} categoryId Id of category that contain posts
     * @param {Object} postdata new post 
     * @returns data
     */
    async updatePost(id, categoryId, postdata) {
        this.loading = true;
        this.error = null;
    
            //this.posts[categoryId] = this.fetchPosts(categoryId);
        
       
        try{
            const response = await PostModel.update(id, categoryId, postdata);
           // console.log(response.data);
            
            if(response.status === 200){
               if(!this.posts[categoryId]){
                this.posts[categoryId] = [];
               }

                const index = this.posts[categoryId].findIndex(post => post.id === id);
                
                if(index !== -1){
                    this.posts[categoryId][index] = response.data;
                }else{
                     alert ("this posts don't exist");
                }
                return response.data
            }
        }catch(err){
            return this._handleError("Impossible to update this post", err);
        }finally{
            this.loading = false;
        }
    },

    async deletePostById(id, categoryId){
        this.loading = true;
        this.error = null;

        try{
            const response = await PostModel.delete(id, categoryId);
            if(response.status === 200){
             this.posts[categoryId] =  this.posts[categoryId].filter(post => post.id !== id);

            }
            if (this.currentPost && this.currentPost.id === id) {
                this.currentPost = null;
            }
            return {success: true, message: "post delete is success"};
        }catch(err){
            return this._handleError("Impossible to delete this post", err);
        }finally{
            this.loading = false;
        }
    },

    clearError(){
        this.error = null;
    },

    clearCurrentPost(){
        this.currentPost = null;
    },

    isCategoryLoaded(categoryId){
        return !!this.posts[categoryId];
    }
  }

});