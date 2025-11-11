const users = [
    {id: '1', name: 'Alice', age:30, email: 'i@a.com'},
   { id: '2', name: 'Bob', age:25, email: 'b@b.com'},
    
];

function getAll() {
    return users;
}

function getById(id) {
    return users.find(users => users.id === id) || null;
}

function create(name, email) {
    const newUser = {
        id: (user.lengh + 1).toString(),
        name:name,
        age:age,
        email:email,
           
}
}

module.exports = {
    getAll,
    getById,
    create
};
