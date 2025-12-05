import { api } from "./api";


export const PostModel = {


    getAllPostExisting(){
        const response = api.get('/posts');
        return response;
    },
    /**
     * 
     * @param {Number} categoryId Id of category that contain the post
     * @returns all post in wordpress API
     */
    getAllPost(categoryId){
        const response = api.get(`/posts?categories=${categoryId}`);
        return response;
    },

    /**
     * 
     * @param {Number} id unique Id of post you want to get
     * @param {Number} categoryId Id of category that contain the post
     * @returns promise that contain data who is  post searched
     */
    getPostById(id, categoryId){
        const response = api.get(`/posts/${id}?categories=${categoryId}`);
        return response;
    },
    /**
     * 
     * @param {Number} categoryId Id of category that contain the post
     * @param {Object} postdata new post you want to add in API 
     * @returns promise that contain data
     */
    create(categoryId, postdata){
        const response = api.post(`/posts?categories=${categoryId}`, postdata);
        return response;
        
    },
    /**
     * 
     * @param {Number} id unique id of post you want to update
     * @param {Number} categoryId Id of category that contain the post
     * @param {Object} postdata new post
     * @returns promise
     */
    update(id, categoryId, postdata){
        const response = api.put(`/posts/${id}?categories=${categoryId}`, postdata);
        return response;
    },
    /**
     * 
     * @param {Number} id unique id of post you want to delete
     * @param {Number} categoryId Id of category that contain the post
     * @returns 
     */
    delete(id, categoryId){
        const response = api.delete(`/posts/${id}?categories=${categoryId}?force=true`);
        return response;
    }
}
