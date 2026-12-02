import * as loginModel from "../models/loginModel.js";
import { createCrudController } from "./crudControllerFactory.js";

export default createCrudController({
  resourceName: "Login User",
  listFn: loginModel.listUsers,
  createFn: loginModel.createUser,
  updateFn: loginModel.updateUser,
  deleteFn: loginModel.deleteUser,
  requiredFields: ["name", "email", "password"],
  beforeCreate(body) {
    if (String(body.password).length < 6) {
      return "Password must be at least 6 characters.";
    }
    return null;
  },
  beforeDelete(id, req) {
    if (req.adminUser && Number(req.adminUser.id) === Number(id)) {
      return "You cannot delete your own currently signed-in account.";
    }
    return null;
  },
});
