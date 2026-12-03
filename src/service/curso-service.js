
import cursoRepository from "../repository/curso-repository.js";

async function createcursoService(novocurso) {
  const cursoSalvo = await cursoRepository.createcursoRepository(novocurso);
  if (!cursoSalvo) {
    throw new Error("Erro ao criar um novo curso");
  }

  return cursoSalvo;
}

async function readcursoService() {
  const cursos = await cursoRepository.readcursoRepository();
  return cursos;
}

async function deletecursoServices(id) {
    
    const mensagemRetorno = await cursoRepository.deletecursoRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar curso!");
    }

    return mensagemRetorno; 
}

async function updateCursoService(id, cursoAlterado) {

    const cursoRetorno = await cursoRepository.updateCursoRepository(id, cursoAlterado);

    if (!cursoRetorno) {
        throw new Error("Erro ao atualizar o curso!");
    }

    return cursoRetorno;
}

export default {
  createcursoService,
  readcursoService,
  deletecursoServices,
  updateCursoService
};
