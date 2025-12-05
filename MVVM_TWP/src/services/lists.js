import { api } from "./api";


export const CategoriesModel = {
    /**
     * 
     * @returns all list in wordpress API
     */
    getAllCategories(){
        const response = api.get('/categories?per_page=100&orderby=id&order=asc');
        return response;
    },

    getCategory(categoryId){
        const response = api.get(`/categories/${categoryId}`);
        return response;
    },

    postCategory(userInput){
        const response = api.post('/categories', userInput);
        return response;
    },

    putCategory(id, updatedData){
        const response = api.put(`/categories/${id}`, updatedData);
        return response;
    },

    deleteCategory(id, force='force=true'){
        const response = api.delete(`/categories/${id}?${force}`);
        return response;
    }

}
