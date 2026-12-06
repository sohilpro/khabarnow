import { runMigrations } from "../src/db/migrate";

runMigrations()
  .then(() => {
    console.log("✔ migrations applied");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });