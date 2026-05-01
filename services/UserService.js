const User = require("../models/User");
const Session = require("../models/Session");

async function getUsers() {
    try {
        const allUsers = await User.find()
        return allUsers;
    } catch (error) {
        console.error(`Could not fetch users ${error}`)
    }
}

async function getUser(userId) {
    try {
        const user = await User.findOne({ _id: userId })
        return user;
    } catch (error) {
        console.error(`Could not fetch users ${error}`)
    }
}

async function insertUser(user) {
    try {
        const newUser = new User(user)
        const res = await newUser.save();
        return res
    } catch (error) {
        console.error(`Could not insert user ${error}`)
    }
}

async function updateUser(user) {
    try {
        const filter = { _id: user._id }
        const update = {hospitals: user.hospitals}
        let res = await User.updateOne(filter, update);
        const updatedUser = await User.findOne({_id: user._id})
        return updatedUser
    } catch (error) {
        console.error(`Could not update user ${error}`)
    }
}

async function insertSession(session) {
    try {
        const newSession = new Session(session)
        const res = await newSession.save();
        return res
    } catch (error) {
        console.error(`Could not save session ${error}`)
    }
}



exports.getUsers = getUsers;
exports.getUser = getUser;
exports.insertUser = insertUser;
exports.updateUser = updateUser;
exports.insertSession = insertSession;
