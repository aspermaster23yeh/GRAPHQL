require('dotenv').config();
const {ApolloServer} = require('apollo-server');
const typeDefs = require('./taskSchema');
const resolvers = require('../controllers/taskController');

const server = new ApolloServer({
  typeDefs,
  resolvers,
}); 

server.listen().then(({url}) => {
  console.log(`🚀  Server ready at ${url}`);
});

module.exports = server;