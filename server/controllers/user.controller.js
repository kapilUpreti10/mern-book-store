import User from "../models/user.model.js";
import catchAsync from "../utils/catchAsync.js";

// creating an user
export const createUser = catchAsync(async (req, res) => {
  const user = await User.create(req.body);
  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

// gettting all the users

export const getAllUsers = catchAsync(async (req, res) => {
  const users = await User.find();
  res.status(200).json({
    status: "success",
    users: {
      users,
    },
  });
});
