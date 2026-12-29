import asyncHandler from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/fileUpload.js";

const options = {
    httpOnly: true,
    secure: true,
}

const generateAccessTokenAndRefreshToken = async (userId) => {

    try {

        const user = await User.findOne(userId)

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })

        return { accessToken, refreshToken }
    }
    catch (error) {
        throw new ApiError(500, "something went wrong while generating refresh and access token")
    }
}

const registerUser = asyncHandler(async (req, res) => {

    // get user details from front-end

    const { username, fullName, email, password } = req.body //req.body return object
    // console.log(username, fullName, email, password)
    //validation

    if (
        [username, fullName, email, password].some((field) => field?.trim() === "")
    ) {
        throw new ApiError(400, "All fields are required")
    }

    //User.findOne({email}) or we can check multiple using or
    const userExisted = await User.findOne({
        $or: [{ username }, { email }]
    })

    if (userExisted) {
        throw new ApiError(409, "username or email is already registered")
    }

    //upload avatar and image 

    let avatarLocalPath;

    if (req.file && req.file.path) {
        avatarLocalPath = req.file.path
    }

    if (!avatarLocalPath) {
        throw new ApiError(409, "avatar is required")
    }

    const avatar = await uploadOnCloudinary(avatarLocalPath)

    if (!avatar) {
        throw new ApiError(409, "Avatar is required")
    }

    // create user in database

    const user = await User.create({
        fullName,
        avatar: avatar.url,
        username: username.toLowerCase(),
        email,
        password
    })

    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    if (!createdUser) {
        throw new ApiError(500, "something went wrong while registering user")
    }

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User Registered succesfully")
    )

})

const loginUser = asyncHandler(async (req, res) => {

    const { email, password } = req.body

    if (!email) {
        throw new ApiError(400, "email is required")
    }

    const user = await User.findOne({ email })

    if (!user) {
        throw new ApiError(404, "user doesnot exist")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials")
    }

    const { accessToken, refreshToken } = await generateAccessTokenAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200,
                {
                    user: loggedInUser, accessToken, refreshToken
                },
                "user logged in succesfully"
            )
        )

})

const logoutUser = asyncHandler(async (req, res) => {

    const userId = req.user._id

    await User.findOneAndUpdate(
        userId,
        {
            $unset: {
                refreshToken: 1
            }
        }
    )

    return res.status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(
            new ApiResponse(
                200,
                {},
                "user logged out successfully"
            )
        )

})

const getUser = asyncHandler(async (req, res) => {

    const user = req.user
    console.log(user)

    return res.status(200)
    .json(
        new ApiResponse(
            200,
            user,
            "user fetched successfully."
        )
    )

})

export { registerUser, loginUser, logoutUser, getUser }