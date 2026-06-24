//const http = require("http");
//const fs = require("fs");
//const path = require("path");

//const port = Number(process.env.PORT) || 5173;
//const root = __dirname;

//const types = {
  //".html": "text/html; charset=utf-8",
  //".css": "text/css; charset=utf-8",
  //".js": "text/javascript; charset=utf-8",
  //".svg": "image/svg+xml; charset=utf-8",
  //".json": "application/json; charset=utf-8",
//};

//const server = http.createServer((request, response) => {
  //const urlPath = decodeURIComponent(request.url.split("?")[0]);
  //const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  //const filePath = path.join(root, safePath === "/" ? "index.html" : safePath);

  //if (!filePath.startsWith(root)) {
    //response.writeHead(403);
    //response.end("Forbidden");
    //return;
  //}

  //fs.readFile(filePath, (error, content) => {
    //if (error) {
      //response.writeHead(404);
      //response.end("Not found");
      //return;
    //}

    //response.writeHead(200, {
      //"Content-Type": types[path.extname(filePath)] || "application/octet-stream",
    //});
    //response.end(content);
  //});
//});

//server.listen(port, () => {
  //console.log(`SoundStage Supply UX Lab running at http://localhost:${port}`);
//});

const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT) || 5175;
const root = __dirname;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = http.createServer((req, res) => {
  let filePath = req.url === "/" ? "/index.html" : req.url;
  filePath = path.join(root, filePath.split("?")[0]);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found: " + filePath);
      return;
    }

    res.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "text/plain",
    });
    res.end(content);
  });
});

server.listen(port, () => {
  console.log(`Running at http://localhost:${port}`);
});