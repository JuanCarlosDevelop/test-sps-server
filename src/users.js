
const users = [
  { email: "admin@example.com", name: "Admin", type: "admin", password: "1234" },

];

function findByEmail(email) {
  return users.find(u => u.email === email);
}

function add(user) {
  users.push(user);
}

function remove(email) {
  const index = users.findIndex(u => u.email === email);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

function update(email, updatedUser) {
  const user = findByEmail(email);
  if (!user) return false;
  Object.assign(user, updatedUser);
  return true;
}

module.exports = { users, findByEmail, add, remove, update };
