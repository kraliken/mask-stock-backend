const UserService = require("../services/UserService");
const bcrypt = require('bcrypt')

async function checkingRegistration(req, res) {
    const hashedPass = await bcrypt.hash(req.body.password, 10)
    const newUser = {
        userName: req.body.userName,
        hospitals: req.body.hospitals,
        password: hashedPass
    }
    const users = await UserService.getUsers()
    const exist = users.find(user => user.userName === newUser.userName)
    if (exist) {
        res.status(400).json({
            msg: ' Username already exists, please choose another one!',
        })
    } else {
        try {
            const user = await UserService.insertUser(newUser)
            res.status(201).json({
                msg: ' Successful registration. Log in to continue.',
            });
        } catch (error) {
            res.status(500).json({ error: error })
        }
    }
}




exports.checkingRegistration = checkingRegistration;