import { createRouter, createMemoryHistory } from "vue-router";

const router = createRouter({
    history: createMemoryHistory(import.meta.env.BASE_URL),
    routes : [
        {
        path : "/",
        name : "quizes",
        component : () => import("../views/Quizes.vue")
    },
        {
        path : "/quiz/:id",
        name : "quiz",
        component : () => import("../views/Quiz.vue")
    }
]
});

export default router;