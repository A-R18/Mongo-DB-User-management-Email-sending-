import User from "../models/user.js";
import bcrypt from "bcrypt";
import sendVerificationEmail from "../services/mailService.js";
const insertUserData = async (req, res) => {
    try {
        const { u_name, u_mail, u_pass, u_dob, u_addr, u_contact, email_token, city } = req?.body;

        const userDataMatch = {
            name: u_name,
            email: u_mail,
            password: u_pass,
            DOB: u_dob,
            address: u_addr,
            ph_no: u_contact,
            email_ver_token: email_token,
            city_ID: city
        }

        const user = new User(userDataMatch);
        const { rawToken, hashedToken, tokenExpiry } = await user.generateEmailTokens(20);
        const subject = "EMAIL VERIFICATION!";
        const message = "Please verify your email for account verification.";
        const link = `http://localhost:8080/app/users/verify-email/?`;
        user.email_ver_token = hashedToken;
        user.email_ver_token_expiry = tokenExpiry;
        await sendVerificationEmail(user.email, rawToken, link, user.name, subject, message);
        await user.save();

        return res.status(201).json({ message: "User created!" });

    } catch (error) {
        return res.status(400).json({ message: error.message, stackTrace: error.stack });
    }
}

const showAllUsers = async (req, res) => {
    try {
        console.log(isNaN(parseInt(req.query.page)));
        let page;
        const limit = 10;
        const firstPage = 1;
        const totalCount = await User.countDocuments();
        const lastPage = Math.ceil(totalCount / limit);
        if (!req.query.page && !req.query.last) {
            page = parseInt(firstPage);
        } else if (parseInt(req.query.page) <= 0 || parseInt(req.query.page) > lastPage) {
            return res.status(404).json({ message: "invalid page specified" });
        } else if (req.query.last) {
            page = lastPage;
        } else if (isNaN(parseInt(req.query.page))) {
            return res.status(404).json({ message: "invalid page input" });
        } else if (parseInt(req.query.page)) {
            page = parseInt(req.query.page);
        }
        const offset = (page - 1) * limit;
        const usersFetched = await User.find().skip(offset).limit(limit);
        if (usersFetched) {
            return res.status(200).json(
                {
                    message: "Users fetched!",
                    page_no: page,
                    currentOffset: offset,
                    totalUsers: totalCount,
                    users: usersFetched,
                });
        }
    } catch (error) {
        return res.status(400).json({ message: error.message, stackTrace: error.stack });
    }
}

const deleteUser = async (req, res) => {
    try {
        const userID = req.params.userId;
        const userDeleted = await User.deleteOne({ _id: userID });
        if (userDeleted.deletedCount > 0) {
            return res.status(200).json({ message: "User deleted!" });
        }
    } catch (error) {
        return res.status(400).json({ message: error.message, stackTrace: error.stack });
    }
}

const updateUser = async (req, res) => {
    try {
        const userID = req.body._id;
        const { u_name, u_mail, u_pass, u_dob, u_addr, u_contact } = req?.body;
        const userFetched = await User.findOne({ _id: userID });
        // console.log(userFetched.name);
        if (!userFetched) {
            return res.status(404).json({ message: "user doesn't exist" });
        }
        const userUpdateDataMatch = {
            name: req?.body?.u_name ? u_name : userFetched.name,
            email: req?.body?.u_mail ? u_mail : userFetched.email,
            password: req?.body?.u_pass ? u_pass : userFetched.password,
            DOB: req?.body?.u_dob ? u_dob : userFetched.DOB,
            address: req?.body?.u_addr ? u_addr : userFetched.address,
            ph_no: req?.body?.u_contact ? u_contact : userFetched.ph_no
        }

        const userUpdated = await User.updateOne({ _id: userID }, { $set: userUpdateDataMatch });
        if (userUpdated) {
            return res.status(200).json({ message: "User updated!" });
        }

    } catch (error) {
        return res.status(400).json({ message: error.message, stackTrace: error.stack });
    }
}

const showAllUsersWithCities = async (req, res) => {
    try {
        const usersWithCities = await User.find().populate("city_ID", "city_name");
        if (usersWithCities) {
            return res.status(200).json({ message: "users with respective cities fetched!", data: usersWithCities });
        }
    } catch (error) {
        return res.status(400).json({ message: error.message, stackTrace: error.stack });
    }
}


export {
    insertUserData,
    showAllUsers,
    deleteUser,
    updateUser,
    showAllUsersWithCities,
}