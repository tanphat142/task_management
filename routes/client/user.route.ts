import express from "express";
const router = express.Router();

import * as controller from "../../controllers/client/user.controller";

import * as authMiddleware from "../../middlewares/client/user.middleware";

router.post("/register", controller.register);

router.post("/login", controller.login);

router.get("/profile", authMiddleware.requireAuth, controller.profile);

export const usersRoute = router;