const { ApolloServer, gql } = require('apollo-server');
const typeDefs = require('./schema');

// Mock data
const products = [
  { id: '1', name: 'Laptop Pro', price: 1299.99, inStock: true, category: 'Electronics' },
  { id: '2', name: 'Wireless Mouse', price: 49.99, inStock: true, category: 'Accessories' },
  { id: '3', name: 'Mechanical Keyboard', price: 159.99, inStock: false, category: 'Accessories' },
];

const users = [
  { id: '101', username: 'johndoe', email: 'john@example.com' },
  { id: '102', username: 'janedoe', email: 'jane@example.com' },
];

// Resolvers
const resolvers = {
  Query: {
    products: () => products,
    product: (_, { id }) => products.find(p => p.id === id),
    users: () => users,
    user: (_, { id }) => users.find(u => u.id === id),
  },
  Mutation: {
    addProduct: (_, { name, price, category }) => {
      const newProduct = {
        id: String(products.length + 1),
        name,
        price,
        category,
        inStock: true
      };
      products.push(newProduct);
      return newProduct;
    }
  }
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀  Server ready at ${url}`);
});
