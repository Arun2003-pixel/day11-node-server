const http = require("http");
const moment = require("moment");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Hello Server Running");
    }

    else if (req.url === "/time") {
        const time = moment().format("YYYY-MM-DD HH:mm:ss");
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Current Date and Time: " + time);
    }

    else if (req.url === "/api") {
        const data = {
            name: "Arun",
            message: "API Working",
            time: moment().format("YYYY-MM-DD HH:mm:ss")
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
    }

    else {
        res.writeHead(404);
        res.end("Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});