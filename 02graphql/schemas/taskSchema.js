const {gql} = require('apollo-server');

const typeDefs = gql`
  type Task {
    id: ID!
    name: String!
    description: String
    completed: Boolean!
  }

  type Query {
    getAllTasks: [Task!]!
  }

  type Mutation {
    createTask(name: String!, description: String): Task!
    updateTask(id: ID!, name: String, description: String): Task!
    deleteTask(id: ID!): Task!
    completeTask(id: ID!): Task!
  }
`;

module.exports = typeDefs;