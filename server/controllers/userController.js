 async function getUser(req,res) {
    const user = req.user;
    if(!user) {
        return res.status(400).json({success : false, message : "User not Found"})
    }
    return res.status(200).json({success : true, user : user})
}

async function logoutUser(req, res){
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true, // true in production (HTTPS)
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};

export const user = {getUser, logoutUser}