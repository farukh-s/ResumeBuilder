//  json server
const jsonServer = require("json-server");

// Return an Express server. to perform CRUD operation
const server = jsonServer.create();

// Return middlewares used by Json server
const middlewares = jsonServer.defaults();
// middlewares - json parsing, cors

const route = jsonServer.router("db.json");

server.use(middlewares);
server.use(route);

// port

const PORT = 3000 || process.env.PORT;

server.listen(PORT, () => {
  console.log(`Server is listening to ${PORT}`);
});
