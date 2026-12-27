import { app } from "./app";
import { env } from "./config/env";

const PORT = Number(process.env.PORT) || 3000;

app.listen(env.PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
