
import cursoController from "../controller/curso/controller.js";

import { Router } from "express";

const cursoRouter = Router();

cursoRouter.post("/curso", cursoController.createcursoController);

cursoRouter.get('/curso', cursoController.readcursoController);

cursoRouter.delete("/curso/:id", cursoController.deletecursoController);

cursoRouter.put("/curso/:id", cursoController.updateCursoController);

export default cursoRouter;