import axios from "axios";
import { Profesor } from "./profesor";
import { Referencia } from "./referencia";
const API_BASE = "http://localhost:8080";

// GET
export async function getProfesores(): Promise<any> {
  return axios.get(`${API_BASE}/apirud/v1/profesor`);
}

export async function getProfesor(profesorId: string): Promise<any> {
  return axios.get(`${API_BASE}/apirud/v1/profesor/${profesorId}`);
}

export async function getReferencias(): Promise<any> {
  return axios.get(`${API_BASE}/api/v1/referencia`);
}

export async function getRefDocente(profesorId: string): Promise<any> {
  return axios.get(`${API_BASE}/api/v1/referencia/profesor/${profesorId}`);
}

// POST
export async function addProfesor(profesor: Profesor): Promise<any> {
  return axios.post(`${API_BASE}/apirud/v1/profesor`, profesor, {
    headers: { "Content-Type": "application/json" },
  });
}

export async function addReferencia(referencia: Referencia): Promise<any> {
  return axios.post(`${API_BASE}/api/v1/referencia`, referencia, {
    headers: { "Content-Type": "application/json" },
  });
}

// PUT para like
export async function putLikeReferencia(id: string) {
  return axios.put(`${API_BASE}/api/v1/referencia/${id}/like`);
}

// PUT para dislike
export async function putDislikeReferencia(id: string) {
  return axios.put(`${API_BASE}/api/v1/referencia/${id}/dislike`);
}

// DELETE
export async function deleteProfesor(profesorId: string): Promise<any> {
  const response = await fetch(`${API_BASE}/apirud/v1/profesor/${profesorId}`, {
    method: "DELETE",
  });
  return response.json();
}

export async function deleteReferencia(referenciaId: string): Promise<any> {
  const response = await fetch(
    `${API_BASE}/api/v1/referencia/${referenciaId}`,
    {
      method: "DELETE",
    }
  );
  return response.json();
}
