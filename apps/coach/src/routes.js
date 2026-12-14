export default {
  "/": { name: "home", title: "Coach", view: "coach-home" },
  "/drill/:id": { name: "drill", title: "Drill", view: "coach-drill" },
  "/take/:id": { name: "take", title: "Take", view: "coach-take" },
  "/scripts": { name: "scripts", title: "Scripts", view: "coach-scripts" },
  "/script/new": { name: "script-new", title: "New script", view: "coach-script" },
  "/script/:id": { name: "script", title: "Script", view: "coach-script" },
  "/progress": { name: "progress", title: "Progress", view: "coach-progress" },
  "/lab": { name: "lab", title: "Mic check", view: "coach-lab" },
};
