const SessionService = require("../services/SessionService");
const UserService = require("../services/UserService");

async function checkingSession(req, res) {
    const sessionId = req.header('authentication')
    try {
        const sessionExist = await SessionService.checkingSession(sessionId)
        if (!sessionExist) {
           res.status(404).json("Incorrect sessionId")
        } else {
            const user = await UserService.getUser(sessionExist.userId)
            res.send({
                _id: user._id,
                userName: user.userName,
                hospitals: user.hospitals
            });
        }
     } catch (error) {
        res.status(500).json({ error: error })
     }
}

async function deleteSession(req, res) {

    const sessionId = req.header('authentication')

    try {
        const deletedSession = await SessionService.deleteSession(sessionId)
        if (!deletedSession) {
           res.status(404).json("unsuccessful exit")
        }
        res.send({msg: "successful logout"})
     } catch (error) {
        res.status(500).json({ error: error })
     }
}



exports.checkingSession = checkingSession;
exports.deleteSession = deleteSession;