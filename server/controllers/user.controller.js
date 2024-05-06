import User from "../models/user.model.js";
import catchAsync from "../utils/catchAsync.js";
import customeErr from "../utils/customErr.js";
import jwt from "jsonwebtoken";

// creating a jwt token
const cookieOptions = {
  httpOnly: true,
  expires: new Date(
    Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
  ),
};

const createToken = catchAsync((email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
});

// seding jwt tokent via cookie

const sendToken = catchAsync(async (user, statusCode, res) => {
  const jwtToken = await createToken(user.email);
  const { password, ...rest } = user._doc;
  res.status(statusCode).cookie("jwt", jwtToken, cookieOptions).json({
    status: "success",
    token: jwtToken,
    data: {
      rest,
    },
  });
});

// gettting all the users

const getAllUsers = catchAsync(async (req, res) => {
  const users = await User.find();
  res.status(200).json({
    status: "success",
    users: {
      users,
    },
  });
});

// creating an user
const signUp = catchAsync(async (req, res, next) => {
  if (
    !req.body.username ||
    !req.body.email ||
    !req.body.password ||
    !req.body.confirmPassword
  ) {
    return next(customeErr(400, "Please provide all the required fields"));
  }
  if (req.body.email.split("@")[1] !== "gmail.com") {
    return next(customeErr(400, "only gmail formatted email is allowed"));
  }
  const user = await User.create(req.body);
  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

// login user
const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(customeErr(400, "Please provide email and password"));
  }

  const user = await User.findOne({ email });

  console.log(user._doc);

  if (!user || !(await user.checkPassword(password, user._doc.password))) {
    return next(customeErr(401, "Incorrect email or password"));
  }
  sendToken(user, 200, res);
});

export { getAllUsers, signUp, login };
