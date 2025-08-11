"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../assets/page.module.css";
import {
  getProfesor,
  getRefDocente,
  putLikeReferencia,
  putDislikeReferencia,
} from "../../../services/endpoints";

const STORAGE_KEY = "userVotes";

export default function DetalleProfesor() {
  const { id_profesor } = useParams();
  const [profesor, setProfesor] = useState(null);
  const [referencias, setReferencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userVotes, setUserVotes] = useState({});

  // Cargar votos guardados en localStorage al iniciar
  useEffect(() => {
    const votesStored = localStorage.getItem(STORAGE_KEY);
    if (votesStored) {
      try {
        setUserVotes(JSON.parse(votesStored));
      } catch {
        setUserVotes({});
      }
    }
  }, []);

  // Cargar datos profesor y referencias
  useEffect(() => {
    const profesorId = Array.isArray(id_profesor) ? id_profesor[0] : id_profesor;

    const fetchData = async () => {
      try {
        const profesorResponse = await getProfesor(profesorId);
        const referenciasResponse = await getRefDocente(profesorId);

        // Como los endpoints devuelven ya el JSON, no .data
        setProfesor(profesorResponse);

        // Aseguramos que referenciasResponse sea array
        const refs = Array.isArray(referenciasResponse) ? referenciasResponse : [];
        
        // Ordenar por suma likes+dislikes desc
        const refsOrdenadas = [...refs].sort(
          (a, b) => (b.likes + b.dislikes) - (a.likes + a.dislikes)
        );
        setReferencias(refsOrdenadas);
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [id_profesor]);

  // Guardar voto localmente y en localStorage
  const saveVote = (refId, vote) => {
    setUserVotes((prev) => {
      const newVotes = { ...prev, [refId]: vote };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newVotes));
      return newVotes;
    });
  };

  const handleLike = async (refId) => {
    if (userVotes[refId]) {
      return; // ya votó
    }

    try {
      await putLikeReferencia(refId);
      setReferencias((prev) =>
        prev.map((ref) =>
          ref.id === refId ? { ...ref, likes: (ref.likes || 0) + 1 } : ref
        )
      );
      saveVote(refId, "like");

      setReferencias((prev) =>
        [...prev].sort((a, b) => (b.likes + b.dislikes) - (a.likes + a.dislikes))
      );
    } catch (error) {
      console.error("Error al dar like:", error);
    }
  };

  const handleDislike = async (refId) => {
    if (userVotes[refId]) {
      return; // ya votó
    }

    try {
      await putDislikeReferencia(refId);
      setReferencias((prev) =>
        prev.map((ref) =>
          ref.id === refId ? { ...ref, dislikes: (ref.dislikes || 0) + 1 } : ref
        )
      );
      saveVote(refId, "dislike");

      setReferencias((prev) =>
        [...prev].sort((a, b) => (b.likes + b.dislikes) - (a.likes + a.dislikes))
      );
    } catch (error) {
      console.error("Error al dar dislike:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles.containerflex}>
        <p>Cargando...</p>
      </div>
    );
  }

  if (!profesor) {
    return (
      <div className={styles.containerflex}>
        <p>Error al cargar los datos del profesor.</p>
      </div>
    );
  }

  return (
    <div className={styles.containerflex}>
      <div className={styles.encabezado}>
        <Link href="/">
          <h1 className={styles.title}>ReferenciasUD</h1>
        </Link>
        <Link href="/infopagina">
          <button className={styles.button}>Sobre la Página</button>
        </Link>
      </div>

      <div className={styles.containerdetalle}>
        <div className={styles.containerflex}>
          <div className={styles.infoCard}>
            <h1 className={styles.promedio}>{profesor.promedio}/50</h1>
            <h2 className={styles.nombre}>{profesor.nombre}</h2>
            <h3 className={styles.referencias}>{referencias.length} referencias</h3>
            <span className={styles.badge}>ID: {id_profesor}</span>
          </div>
        </div>
      </div>

      <div className={styles.containerflex}>
        <Link
          href={{
            pathname: "/formulario",
            query: {
              id: profesor.id,
              nombre: profesor.nombre,
              facultad: profesor.facultad,
            },
          }}
        >
          <button className={styles.button}>Califica a este docente</button>
        </Link>
      </div>

      <div className={styles.containerreferencias}>
        {referencias.map((referencia) => (
          <div key={referencia.id} className={styles.referencia}>
            <div className={styles.columna1}>
              <p>
                <strong>Calificación:</strong> {referencia.puntaje}
              </p>
              <p>
                <strong>¿Recomendaría ver la materia con el profesor?:</strong>{" "}
                {referencia.recomendacion === "Sí" ? "Sí" : "No"}
              </p>
              <button
                className={styles.button}
                onClick={() => handleLike(referencia.id)}
                disabled={Boolean(userVotes[referencia.id])}
                style={{
                  opacity: userVotes[referencia.id] === "like" ? 0.6 : 1,
                  cursor: Boolean(userVotes[referencia.id])
                    ? "not-allowed"
                    : "pointer",
                }}
                aria-label="Dar like a referencia"
              >
                {referencia.likes || 0} 👍
              </button>
              <button
                className={styles.button}
                onClick={() => handleDislike(referencia.id)}
                disabled={Boolean(userVotes[referencia.id])}
                style={{
                  opacity: userVotes[referencia.id] === "dislike" ? 0.6 : 1,
                  cursor: Boolean(userVotes[referencia.id])
                    ? "not-allowed"
                    : "pointer",
                }}
                aria-label="Dar dislike a referencia"
              >
                {referencia.dislikes || 0} 👎
              </button>
            </div>
            <div className={styles.columna2}>
              <p>
                <strong>Fecha:</strong>{" "}
                {referencia.fechaHora
                  ? new Date(referencia.fechaHora).toLocaleDateString("es-ES")
                  : "No disponible"}
              </p>
              <p>
                <strong>Materia:</strong> {referencia.materia || "No especificada"}
              </p>
              <p>
                <strong>Comentario:</strong> {referencia.texto}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
