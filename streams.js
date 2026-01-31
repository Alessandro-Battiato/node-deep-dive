const fs = require("fs");
const server = require("http").createServer();

server.on("request", (req, res) => {
  // Solution 1, not ideal for production ready applications as the data would be sent only when consumed entirely, potentially causing freezes or crashes
  // fs.readFile("test-file.txt", (err, data) => {
  //   if (err) console.log(err);
  //   res.end(data);
  // });

  // Solution 2: Streams, chunks of data to be sent to the client, though it has a back-pressure problem, because readable stream is much faster than writable stream, thus the response cannot send the data nearly as fast as it is receiving it from the file
  // const readable = fs.createReadStream("test-file.txt");
  // readable.on("data", (chunk) => {
  //   res.write(chunk);
  // });

  // readable.on("end", () => {
  //   res.end();
  // });
  // readable.on("error", (err) => {
  //   console.log(err);
  //   res.statusCode = 500;
  //   res.end("File not found!");
  // });

  // Solution 3, basically solution 2 with back pressure problem solved thanks to the pipe operator, it allows us to pipe the output of a readable stream right in the output of a writable stream
  const readable = fs.createReadStream("test-file.txt");
  readable.pipe(res); // All of the events you handled in solution 2 are automatically managed here
});

server.listen(8000, "127.0.0.1", () => {
  console.log("Listening...");
});
