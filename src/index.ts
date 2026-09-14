import app from "@src/app";
import http from "http";

const port = Number(process.env.PORT ?? 3000);

const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
