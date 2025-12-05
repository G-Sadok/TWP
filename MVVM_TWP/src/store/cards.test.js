import { setActivePinia, createPinia } from "pinia";
import { usePostStore } from "./cards";
import { describe, it, expect, beforeEach } from 'vitest'


describe ('Post Store', () =>{
  beforeEach(() =>{
    setActivePinia(createPinia())
  })

  it('add post in categories', async () =>{
    const store = usePostStore();
    const postdata = {
      title: "Test unitaire",
      content: "Le contenu du test"
    }
    await store.createPost(10,postdata);


    //console.log('posts raw:', JSON.stringify(store.posts));
    //console.log('type posts[10]:', Array.isArray(store.posts[10]), store.posts[10]);

    expect(store.posts[10]).toHaveLength(1);
    expect(store.posts[10][0].title.rendered).toBe('Test unitaire')
  })

  it('fetch all post in database', async () =>{
    const store = usePostStore();
    await store.loadPosts();
    const tab = Object.keys(store.posts);
    expect(tab).length >=1;
  })

  it('fetch all post by categories', async () =>{
    const store = usePostStore();
    store.posts = {}
    /*store.posts[1] = [
      {title: {rendered: 'First Post'}},
      {title: {rendered: 'Second Post'}}
    ]*/
    const response = await store.fetchPosts(2)
    //console.log(response)
    expect(Object.keys(response)).toHaveLength(2);
    expect(response[0].title.rendered).toBe('Nturne54')
  })

  it('fetch post by categories', async ()=>{
    const store = usePostStore();
    const response = await store.fetchPostsById(179, 2);
    expect(response.title.rendered).toBe('nouvellel');

  })

  it('update posts', async () =>{
    const store = usePostStore();
    const postdata = {
      title:  'Nturne54',
      slug: 'haaaaa-204',
    }
    const response = await store.updatePost(201, 2, postdata);
    //console.log(response)
    expect(response.status).toBe('publish');
    expect(response.slug).toBe('haaaaa-204');
    expect(response.title.rendered).toBe('Nturne54')
  })

 /* it('delete posts', async () =>{
    const store = usePostStore();
    const response = await store.deletePostById(197, 1);
    expect(response.success).toBe(true)
  })*/
})