const { User } = require("../models");

const users = [
	
	{
		firstname: "Ifeanyi",
		lastname: "Ozoemena",
		email: "ozeddissystems@gmail.com",
		password: "",
	},
];

const userData = () => User.bulkCreate(users);

module.exports = userData;
