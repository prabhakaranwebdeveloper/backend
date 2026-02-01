const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

function simulateAsyncProcessing() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 3000); 
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/upload") {

    const filePath = path.join(
      __dirname,
      "uploads",
      `${Date.now()}-upload.bin`
    );

    const writeStream = fs.createWriteStream(filePath);

    let totalBytes = 0;

    req.on("data", (chunk) => {
      totalBytes += chunk.length;
      console.log(`Received ${totalBytes} bytes`);
    });

    // Pipe request stream to file
    req.pipe(writeStream);

    writeStream.on("finish", async () => {
      console.log("File received. Processing...");

      // async simulation
      await simulateAsyncProcessing();

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          success: true,
          message: "File uploaded successfully",
          size: totalBytes,
        })
      );
    });

    writeStream.on("error", () => {
      res.writeHead(500);
      res.end("File upload failed");
    });

  } else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
