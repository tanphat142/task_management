import express from "express";
const router = express.Router();

import * as controller from "../../controllers/client/task.controller";

router.get("/", controller.index);

router.get("/detail/:id", controller.detail);

router.patch("/change-status/:id", controller.changeStatus);

router.patch("/change-multi", controller.changeMultiPatch);

router.post("/create", controller.createPost);

router.patch("/edit/:id", controller.edit);

router.delete("/delete/:id", controller.deleted);

router.patch("/delete-multi", controller.deleteMulti);

export const tasksRoute = router;