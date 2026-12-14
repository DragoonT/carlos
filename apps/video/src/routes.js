export default {
  "/": { name: "video-projects", title: "Video", view: "video-projects-page" },
  "/studio": { name: "video-projects-studio", title: "Video", view: "video-projects-page" },
  "/studio/projects": { name: "video-projects-studio-list", title: "Video", view: "video-projects-page" },
  "/project/:slug": { name: "video-project", title: "Video", view: "video-project-page" },
  "/studio/project/:slug": { name: "video-project-studio", title: "Video", view: "video-project-page" },
};
