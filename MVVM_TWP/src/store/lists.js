import { defineStore } from "pinia";
import { CategoriesModel } from "@/services/lists.js";
//import { useRouter } from 'vue-router';


//const router = useRouter()

export const useCategoryStore = defineStore('categories', {
    state: () => ({
        categories: [],
        currentCategory: null,
        loading: false,
        error: null,
        category: ''
    }),
    getters: {

    },

    actions: {
        /**
         * Call get method in 
         */


        /**
         * Fetch All Categories 
         */
        async fetchCategories() {
            this.loading = true;
            this.error = null;
            try {
                const response = await CategoriesModel.getAllCategories();
                this.categories = response.data;
                return this.categories;
            } catch (err) {
                this.error = 'error in fetching data';
                throw err
            } finally {
                this.loading = false;
            }
        },


        /**
         * Fetch One Category
         */

        async fetchCategory(categoryId) {
            this.loading = true;
            this.error = null;
            try {
                const response = await CategoriesModel.getCategory(categoryId);
                this.category = response.data;
                return response.data;
            } catch (err) {
                this.error = 'error in fetching data';
                throw err
            } finally {
                this.loading = false;
            }
        },

        /**
       * Add Category
       */

        async addCategory(userInput) {
            this.loading = true;
            this.error = null;
            try {
                await CategoriesModel.postCategory({
                    name: String(userInput),
                });
                //router.push({ name: 'home' })

            } catch (e) {
                console.error(e)
                console.log('testestestes')
                alert('*An error has occurred !!!')
            } finally {
                this.loading = false;
            }
        },

        async updateCategory(id, updatedData) {
            this.loading = true;
            this.error = null;
            try {
                await CategoriesModel.putCategory(id, {
                    name: String(updatedData),
                })


            } catch (e) {
                console.error(e)
                alert('*An error has occurred !!!')
            } finally {
                this.loading = false;
            }
        },

        async deleteCategory(id) {
            this.loading = true;
            this.error = null;
            try {
                await CategoriesModel.deleteCategory(id);
            } catch (e) {
                console.error(e)
                alert('*An error has occurred !!!')
            } finally {
                this.loading = false;
            }
            //this.fetchCategories();
        }
    },

    persist: { key: 'categoriresData', storage: localStorage }

});