import { Profesor } from "./profesor";
import { Referencia } from "./referencia";

const API_BASE = "https://forty-geese-argue.loca.lt/";

async function handleResponse(response: Response) {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP error! status: ${response.status}, message: ${text}`);
  }
  return response.json();
}

// GET
export async function getProfesores(): Promise<any> {
  const res = await fetch(`${API_BASE}/apirud/v1/profesor`, {
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

export async function getProfesor(profesorId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/apirud/v1/profesor/${profesorId}`, {
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

export async function getReferencias(): Promise<any> {
  const res = await fetch(`${API_BASE}/api/v1/referencia`, {
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

export async function getRefDocente(profesorId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/v1/referencia/profesor/${profesorId}`, {
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

// POST
export async function addProfesor(profesor: Profesor): Promise<any> {
  const res = await fetch(`${API_BASE}/apirud/v1/profesor`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "bypass-tunnel-reminder": "true"
    },
    body: JSON.stringify(profesor),
  });
  return handleResponse(res);
}

export async function addReferencia(referencia: any): Promise<any> {
  const res = await fetch(`${API_BASE}/api/v1/referencia`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "bypass-tunnel-reminder": "true",
    },
    body: JSON.stringify(referencia),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status} - ${errorText}`);
  }

  // Intentamos parsear JSON solo si hay contenido
  const contentType = res.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return res.json();
  } else {
    // Respuesta vacía o no JSON, devolver null o algo adecuado
    return null;
  }
}


// PUT para like
export async function putLikeReferencia(id: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/v1/referencia/${id}/like`, {
    method: "PUT",
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

// PUT para dislike
export async function putDislikeReferencia(id: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/v1/referencia/${id}/dislike`, {
    method: "PUT",
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

// DELETE
export async function deleteProfesor(profesorId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/apirud/v1/profesor/${profesorId}`, {
    method: "DELETE",
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}

export async function deleteReferencia(referenciaId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/v1/referencia/${referenciaId}`, {
    method: "DELETE",
    headers: { "bypass-tunnel-reminder": "true" }
  });
  return handleResponse(res);
}
