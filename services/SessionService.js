const Session = require("../models/Session");

async function checkingSession(sessionId) {
    try {
        const allUsers = await Session.findOne({ sessionId: sessionId })
        return allUsers;
    } catch (error) {
        console.error(`Could not fetch sessions ${error}`)
    }
}

async function deleteSession(sessionId) {
    try {
        const response = await Session.findOneAndDelete({ sessionId: sessionId })
        return response;
    } catch (error) {
        console.error(`Could not delete session ${error}`)
    }
}

exports.checkingSession = checkingSession;
exports.deleteSession = deleteSession;
