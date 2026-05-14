import "dotenv/config";
import { getConfig } from "./src/config.js";
import { createApp } from "./src/app.js";

let config;
try {
  config = getConfig();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

const app = createApp(config);

app.listen(config.PORT, () => {
  console.log(`OTP auth API listening on http://localhost:${config.PORT}`);
});
