import { Express } from "express";
import { tasksRoute } from "./task.route";
import { usersRoute } from './user.route';
import * as authMiddleware from "../../middlewares/client/user.middleware";

export const routesClient = (app: Express) => {

  app.use("/tasks", authMiddleware.requireAuth, tasksRoute);

  app.use("/users", usersRoute);

}