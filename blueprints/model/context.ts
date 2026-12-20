import { part } from "@lightstart/blueprint";

export default part({
  nodes: {
    person: {
      kind: "person",
      name: "Person",
      summary: "Owns the phone or desktop, unlocks it, opens apps, answers permission prompts and chooses settings.",
    },
    carlos: {
      kind: "system",
      name: "carlOS",
      tech: "Alpine Linux · postmarketOS · OpenRC",
      summary: "A web-first phone OS on Linux: the session, the backend, Chromium, the shell page and its apps.",
    },
    "catalogue-host": {
      kind: "external",
      name: "Catalogue host",
      tech: "GitHub main · apps/catalogue.json",
      summary: "Serves the signed app catalogue, the app records, adapters and installed bundles from the repository's main branch.",
    },
    "package-repo": {
      kind: "external",
      name: "Package repository",
      tech: "packages.trycarlos.dev",
      summary: "Publishes the signed Alpine and postmarketOS packages that carlOS and its images are built from.",
    },
    "web-sites": {
      kind: "external",
      name: "Websites and PWAs",
      summary: "External websites and progressive web apps opened in Browser tabs and controlled frames.",
    },
    "paired-computer": {
      kind: "external",
      name: "Paired computer",
      tech: "AI host · lightcode hub",
      summary: "An optional computer on the home network that runs the AI host and answers sealed task requests.",
    },
    "ai-providers": {
      kind: "external",
      name: "AI providers",
      tech: "Claude · opencode · compatible endpoints",
      summary: "Model providers reached by the AI host on the person's subscription or through a chat endpoint.",
    },
    "device-hardware": {
      kind: "external",
      name: "Device hardware",
      summary: "The screen, touch, modem and SIM, cameras, microphone, speakers, radios, sensors, battery and storage the kernel drives.",
    },
    "devices-repo": {
      kind: "external",
      name: "Devices repository",
      tech: "trycarlos/devices",
      summary: "One folder per phone and its device APK packages, published to the package repository under the same signing key.",
    },
  },
  links: [
    { id: "person-uses-carlos", from: "person", to: "carlos", kind: "uses", label: "uses" },
    { id: "carlos-reads-catalogue", from: "carlos", to: "catalogue-host", kind: "reads", label: "catalogue and app bundles", via: "HTTPS" },
    { id: "carlos-reads-packages", from: "carlos", to: "package-repo", kind: "reads", label: "signed packages and updates", via: "HTTPS" },
    { id: "carlos-loads-sites", from: "carlos", to: "web-sites", kind: "uses", label: "websites and PWAs in frames", via: "HTTPS" },
    { id: "carlos-calls-paired", from: "carlos", to: "paired-computer", kind: "calls", label: "sealed tasks and AI requests", via: "HTTPS" },
    { id: "paired-calls-ai", from: "paired-computer", to: "ai-providers", kind: "calls", label: "model requests", via: "provider API" },
    { id: "carlos-runs-on-hardware", from: "carlos", to: "device-hardware", kind: "uses", label: "runs on", via: "Linux kernel" },
    { id: "devices-publishes", from: "devices-repo", to: "package-repo", kind: "sends", label: "device apk packages", via: "HTTPS" },
  ],
});
