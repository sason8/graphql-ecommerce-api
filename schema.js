const { gql } = require('apollo-server');

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    price: Float!
    inStock: Boolean!
    category: String!
  }

  type User {
    id: ID!
    username: String!
    email: String!
  }

  type Query {
    products: [Product]
    product(id: ID!): Product
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    addProduct(name: String!, price: Float!, category: String!): Product
  }
`;

module.exports = typeDefs;
