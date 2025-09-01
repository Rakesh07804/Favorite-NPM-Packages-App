import app from "./app";
import { sequelize } from "./models";

const PORT = process.env.PORT || 3001;

async function start() {
  // sync models with DB (migrations already created/ran). safe to call.
  await sequelize.sync();
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start", err);
  process.exit(1);
});
