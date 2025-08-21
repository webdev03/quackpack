export default defineContentScript({
  matches: ["*://*.slack.com/*"],
  main() {
    console.log("Hello content.");
  },
});
