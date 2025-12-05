import { api } from "./api";


export const CommentModel = {
    /**
     *
     * @returns all comment in wordpress API
     */
    getAllCommentsExisting(){
      const response = api.get("/comments");
      return response;
    },
    getAllComments(postId){
        const response = api.get(`/comments/?post=${postId}`);
        return response;
    },
    getCommentById(id,postId){
      const response = api.get(`/comments/${id}/?post=${postId}`);
      return response;
    },
    create(postId,comment){
      const response = api.post(`/comments/?post=${postId}`,comment);
      return response;
    },
    update(id,postId,comment){
      const response = api.put(`/comments/${id}/?post=${postId}`,comment);
      return response;
    },
    delete(id,postId,force = "force=true"){
      const response = api.delete(`/comments/${id}?post=${postId}?${force}`);
      return response;
    }


}
