import { createRouter, createWebHistory } from "vue-router";
// import CommentView from '@/components/CommentView.vue'
// import CardView from "@/components/CardView.vue";
// import ModalCard from "@/components/ModalCard.vue"
// import ListView from "@/components/ListView.vue";
// import AddListView from "@/components/AddListView.vue";
import BoardView from "@/views/BoardView.vue";
//import AddCardView from "@/components/AddCardView.vue";


const routes = [
  {
    path: "/",
    name: "board",
    component: BoardView
  },
  // {
  //   path: "/addCard",
  //   name: "addCard",
  //   component: AddCardView
  // },
  // {
  //   path: "/addList",
  //   name: "addList",
  //   component: AddListView
  // },
  // {
  //   path:"/comment",
  //   name:"comment",
  //   component: CommentView
  // },
  // {
  //   path: "/posts",
  //   name: "posts",
  //   component: CardView
  // },
  // {

  //   path: "/modal",
  //   name: "modals",
  //   component: ModalCard
  // },
  // {
  //   path: "/lists",
  //   name: "lists",
  //   component: ListView
  // }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
