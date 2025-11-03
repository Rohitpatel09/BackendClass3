# If we have to use data of .env files we first load the data in process object

npm i dotenv

Then we use require('dotenv')


# Controller: Routes ko schema se mapping ke liye use karte h





\\ Types of export and importing
# Method 1:
1️⃣ Your current code
exports.createTodo = async (req, res) => {
  // your logic here
}
✅So when you import it in another file:(using curly braces)
const { createTodo } = require('../controllers/createTodo');

2️⃣ Single Export using module.exports

👉 Example:
const createTodo=(req, res)=> {
  // logic
  res.send("Todo created!");
}
// Export one function
module.exports = createTodo;

👉 Import it:
const createTodo = require('../controller/todoController');


3️⃣Multiple Exports using module.exports = { ... }
👉 Example:

function createTodo(req, res) { res.send("Todo created"); }
function getTodos(req, res) { res.send("All todos"); }

// Export multiple functions as an object
module.exports = { createTodo, getTodos };


👉 Import it:
const { createTodo, getTodos } = require('../controller/todoController');

