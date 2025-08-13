import { Request, Response, NextFunction } from "express";
import { User } from "../../models/user.model";

export const requireAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  // console.log(req.headers)

  if(!req.headers.authorization) {
    res.json({
      code: "error",
      message: "Vui lòng gửi kèm theo token!"
    });
    return;
  }

  const token: string = req.headers.authorization.split(" ")[1];

  const existUser = await User.findOne({
    token: token,
    deleted: false
  }).select("-password -token");

  if(!existUser) {
    res.json({
      code: "error",
      message: "Token không hợp lệ!"
    });
    return;
  }

  req["user"] = existUser;

  next();
}

