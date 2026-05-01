const UserService = require("../services/UserService");
const bcrypt = require('bcrypt')
const uuid = require('uuid')

async function checkingLogin(req, res) {
    const loginUser = req.body
    const users = await UserService.getUsers()
    const foundUser = users.find((user) => user.userName === loginUser.userName)

    if (foundUser) {
        bcrypt
            .compare(loginUser.password, foundUser.password)
            .then(async (validPass) => {
                if (validPass) {
                    const newSession = {
                        sessionId: uuid.v4(),
                        userId: foundUser._id,
                    }
                    const session = await UserService.insertSession(newSession)
                    res.json(session.sessionId)
                } else {
                    res.status(404).json({
                        msg: 'Password incorrect!',
                    })
                }
            })
            .catch((err) => console.error('error: ' + err))
    } else {
        res.status(404).json({
            msg: 'User not found!',
        })
    }
}



exports.checkingLogin = checkingLogin;