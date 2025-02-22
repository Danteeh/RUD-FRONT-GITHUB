import axios from "axios";
import {Profesor} from "./profesor";
import {Referencia} from "./referencia";

//GET
  export async function getProfesores(): Promise<any> {
    const response = await axios.get("https://app-rud-web-2c904861bbeb.herokuapp.com/apirud/v1/profesor");
    return response;
  }

  export async function getProfesor(profesorId: String): Promise<any> {
    const response = await axios.get(`https://app-rud-web-2c904861bbeb.herokuapp.com/apirud/v1/profesor/${profesorId}`);
    return response;
  }

  export async function getReferencias(): Promise<any> {
    const response = await axios.get("https://app-rud-web-2c904861bbeb.herokuapp.com/api/v1/referencia");
    return response;
  }

  export async function getRefDocente(profesorId: String): Promise<any> {
    const response = await axios.get(`https://app-rud-web-2c904861bbeb.herokuapp.com/api/v1/referencia/profesor/${profesorId}`);
    return response;
  }

//POST
  export async function addProfesor(profesor: Profesor): Promise<any> {
    const response = await axios({
      method: 'post',
      url: 'https://app-rud-web-2c904861bbeb.herokuapp.com/apirud/v1/profesor',
      headers: { 'Content-Type': 'application/json' },
      data: profesor
    });
    return response;
  }

  export async function addReferencia(referencia: Referencia): Promise<any> {
    const response = await axios({
      method: 'post',
      url: 'https://app-rud-web-2c904861bbeb.herokuapp.com/api/v1/referencia',
      headers: { 'Content-Type': 'application/json' },
      data: referencia
    });
    return response;
  }

// PUT para like
export async function putLikeReferencia(id: String) {
  const response = await axios.put(`https://app-rud-web-2c904861bbeb.herokuapp.com/api/v1/referencia/${id}/like`);
  return response;
}

// PUT para dislike
export async function putDislikeReferencia(id: String) {
  const response = await axios.put(`https://app-rud-web-2c904861bbeb.herokuapp.com/api/v1/referencia/${id}/dislike`);
  return response;
}

//DELETE

  export async function deleteProfesor(profesorId: String): Promise<any> {
    const response = await fetch(`http://localhost:8080/apirud/v1/profesor/${profesorId}`, {
      method: 'DELETE',
    });
    return response.json();
  }

  export async function deleteReferencia(referenciaId: String): Promise<any> {
    const response = await fetch(`http://localhost:8080/api/v1/referencia/${referenciaId}`, {
      method: 'DELETE',
    });
    return response.json();
  }

