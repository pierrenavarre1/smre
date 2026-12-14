import { initBotId } from "botid/client/core";

// All public lead forms submit through this endpoint. Other website requests
// remain untouched, so browsing and property searches are unaffected.
initBotId({
  protect: [
    { path: "/api/leads", method: "POST" },
    { path: "/api/botid-check", method: "POST" },
  ],
});
