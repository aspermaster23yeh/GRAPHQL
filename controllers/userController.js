const userModel = require('../models/userModel');

const resolvers = {
    Query: {
        GetAllUsers: () => 
         userModel.getAll(),
        getById: (_, {id}) => userModel.getById(id)
        
    },
    Mutation : {
        createUser: (_, {name, age, email}) => userModel.create(name, age, email)
    }

};
module.exports = resolvers;

