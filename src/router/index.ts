import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import WorkArchiveView from "../views/WorkArchiveView.vue";
import ProjectDetailView from "../views/ProjectDetailView.vue";
import TeamView from "../views/TeamView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/work",
      name: "work",
      component: WorkArchiveView,
    },
    {
      path: "/work/:id",
      name: "project-detail",
      component: ProjectDetailView,
    },
    {
      path: "/team",
      name: "team",
      component: TeamView,
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: NotFoundView,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
        top: 80, // Offset for fixed header
      };
    }

    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0, behavior: "smooth" };
    }
  },
});

export default router;
