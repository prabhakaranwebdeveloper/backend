const http = require("http");
const fs = require("fs");

const PORT = 3000;
const FILE_PATH = "./data.txt";

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // READ FILE API
  if (method === "GET" && url === "/read") {
    fs.readFile(FILE_PATH, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading file");
        return;
      }

      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(data);
    });
  }

  // WRITE FILE API
  else if (method === "POST" && url === "/write") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      fs.writeFile(FILE_PATH, body, (err) => {
        if (err) {
          res.writeHead(500);
          res.end("Error writing file");
          return;
        }

        res.writeHead(200);
        res.end("File written successfully");
      });
    });
  }

  // NOT FOUND
  else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
