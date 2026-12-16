export default {
  offline: {
    title: "You're offline",
    body: "{host} needs the internet. Connect to Wi-Fi or mobile data and try again.",
  },
  unreachable: {
    title: "{host} can't be reached",
    body: "The site didn't answer. It may be down, or the address may be wrong.",
  },
  certificate: {
    title: "This isn't the real {host}",
    body: "The site's certificate isn't valid for this address, so someone between you and it could read what you send. Nothing was sent.",
  },
  blocked: {
    title: "carlOS blocked {host}",
    body: "It's on the blocklist of trackers and ads. Nothing was loaded.",
  },
  actions: {
    retry: "Try again",
    wifi: "Wi-Fi settings",
    back: "Go back",
    details: "Details",
  },
};
