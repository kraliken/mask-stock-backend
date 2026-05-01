const UserService = require("../services/UserService");

async function getUsers (req, res) {
    try {
        const users = await UserService.getUsers();
        if(!users){
           res.status(404).json("There are no users")
        }
        res.send(users);
      } catch (error) {
         res.status(500).json({error: error})
      }
}

async function insertUser (req, res) {
   try {
      const user = await UserService.insertUser(req.body)
      if(!user){
         res.status(404).json("There are no users")
      }
      res.send(user);
    } catch (error) {
       res.status(500).json({error: error})
    }
}

async function updateUser (req, res) {
   try {
      const user = await UserService.updateUser(req.body)
      if(!user){
         res.status(404).json("There are no users")
      }
      res.send({
         _id: user._id,
         userName: user.userName,
         hospitals: user.hospitals
     });
    } catch (error) {
       res.status(500).json({error: error})
    }
}


exports.getUsers = getUsers;
exports.insertUser = insertUser;
exports.updateUser = updateUser;