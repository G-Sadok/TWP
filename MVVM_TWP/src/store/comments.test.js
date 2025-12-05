import { setActivePinia, createPinia } from "pinia";
import { useCommentsStore } from "./comments";
import { describe, it, expect, beforeEach } from "vitest";



describe('Comment test', () =>{
    beforeEach(() =>{
        setActivePinia(createPinia())
    })

    it('load all commments', async () =>{
        const store = useCommentsStore();
       await store.loadComments();
       // console.log(response);
        const KeysTab = Object.keys(store.comments);
        expect(KeysTab).toHaveLength(1)
        expect(store.comments[201].length).toBeGreaterThan(7)
    })

    it('get comment by posts', async () =>{
        const store =  useCommentsStore();
        await store.fetchAllComments(201);
        expect(store.comments[201].length).toBeGreaterThan(0);
    })

    it('get comments by posts', async () =>{
        const store = useCommentsStore();
        await store.fetchCommentById(2,201)
        expect(store.currentComments.author_name).toBe('sukuna');
    })
    
    /*it('create comment', async () =>{
        const store = useCommentsStore();
        const postdata = {
            content: 'sama test2035'
        }
         await store.createNewComment(201, postdata)
        expect(store.comments[201].length).toBeGreaterThan(0);
        //const size = store.comments[201].length;
       // expect(store.comments[201][size-1].content).toBe('sama test2');
    })*/ //renvoie un 409 conflict


   it('update comment', async () =>{
    const store = useCommentsStore();
    const playload = {
        author_name: 'sukuna2'
    }
    const response = await store.updateComment(8, 201, playload);
    console.log(response)
    await store.fetchCommentById(8,201);
    expect(store.currentComments.author_name).toBe('sukuna2');
   })

   /*it('delete comments', async () =>{
    const store = useCommentsStore();
    const response = await store.deleteCommentById(25,201);

    expect(response.message).toBe('Comment delete is success');

   })*/ // renvoie un 410 gone 


})