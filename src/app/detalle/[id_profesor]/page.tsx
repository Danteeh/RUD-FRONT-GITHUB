"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../assets/page.module.css";
import { 
  getProfesor, 
  getRefDocente, 
  putLikeReferencia, 
  putDislikeReferencia 
} from "../../../services/endpoints";

export default function DetalleProfesor() {
  const { id_profesor } = useParams();
  const [profesor, setProfesor] = useState(null);
  const [referencias, setReferencias] = useState([]);
  const [loading, setLoading] = useState(true);
  // userVotes guardará para cada referencia el voto del usuario: "like" o "dislike"
  const [userVotes, setUserVotes] = useState({});

  useEffect(() => {
    const profesorId = Array.isArray(id_profesor) ? id_profesor[0] : id_profesor;

    const fetchData = async () => {
      try {
        const [profesorResponse, referenciasResponse] = await Promise.all([
          getProfesor(profesorId),
          getRefDocente(profesorId),
        ]);

        setProfesor(profesorResponse.data);
        // Ordenar referencias por la suma de likes y dislikes de mayor a menor
        const refsOrdenadas = [...referenciasResponse.data].sort(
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

  const handleLike = async (refId) => {
    const currentVote = userVotes[refId]; // puede ser "like", "dislike" o undefined
    if (currentVote === "like") {
      // Si ya dio like, quitar el voto (lógica de "desvoto")
      // Aquí podrías llamar a un endpoint para quitar el voto, si lo tienes,
      // o simplemente actualizar el estado
      try {
        // Simulamos quitar el like (actualizando localmente)
        setReferencias((prev) =>
          prev.map((ref) =>
            ref.id === refId ? { ...ref, likes: ref.likes - 1 } : ref
          )
        );
        setUserVotes((prev) => {
          const newVotes = { ...prev };
          delete newVotes[refId];
          return newVotes;
        });
      } catch (error) {
        console.error("Error al quitar like:", error);
      }
    } else if (currentVote === "dislike") {
      // Si ya había dado dislike, cambiar a like:
      try {
        // Primero, simulamos quitar el dislike y luego sumar el like
        setReferencias((prev) =>
          prev.map((ref) =>
            ref.id === refId
              ? { ...ref, dislikes: ref.dislikes - 1, likes: ref.likes + 1 }
              : ref
          )
        );
        // Actualizamos el estado para reflejar que ahora el voto es "like"
        setUserVotes((prev) => ({ ...prev, [refId]: "like" }));
        // Aquí podrías llamar a un endpoint de "cambio de voto" si lo tuvieras,
        // o primero quitar el voto anterior y luego dar el nuevo.
      } catch (error) {
        console.error("Error al cambiar voto de dislike a like:", error);
      }
    } else {
      // Si no ha votado, dar like:
      try {
        await putLikeReferencia(refId);
        setReferencias((prev) =>
          prev.map((ref) =>
            ref.id === refId ? { ...ref, likes: ref.likes + 1 } : ref
          )
        );
        setUserVotes((prev) => ({ ...prev, [refId]: "like" }));
      } catch (error) {
        console.error("Error al dar like:", error);
      }
    }
    // Ordenamos las referencias nuevamente (opcional)
    setReferencias((prev) =>
      [...prev].sort((a, b) => (b.likes + b.dislikes) - (a.likes + a.dislikes))
    );
  };

  const handleDislike = async (refId) => {
    const currentVote = userVotes[refId];
    if (currentVote === "dislike") {
      // Quitar voto de dislike
      try {
        setReferencias((prev) =>
          prev.map((ref) =>
            ref.id === refId ? { ...ref, dislikes: ref.dislikes - 1 } : ref
          )
        );
        setUserVotes((prev) => {
          const newVotes = { ...prev };
          delete newVotes[refId];
          return newVotes;
        });
      } catch (error) {
        console.error("Error al quitar dislike:", error);
      }
    } else if (currentVote === "like") {
      // Cambiar de like a dislike:
      try {
        setReferencias((prev) =>
          prev.map((ref) =>
            ref.id === refId
              ? { ...ref, likes: ref.likes - 1, dislikes: ref.dislikes + 1 }
              : ref
          )
        );
        setUserVotes((prev) => ({ ...prev, [refId]: "dislike" }));
      } catch (error) {
        console.error("Error al cambiar voto de like a dislike:", error);
      }
    } else {
      // Si no ha votado, dar dislike:
      try {
        await putDislikeReferencia(refId);
        setReferencias((prev) =>
          prev.map((ref) =>
            ref.id === refId ? { ...ref, dislikes: ref.dislikes + 1 } : ref
          )
        );
        setUserVotes((prev) => ({ ...prev, [refId]: "dislike" }));
      } catch (error) {
        console.error("Error al dar dislike:", error);
      }
    }
    setReferencias((prev) =>
      [...prev].sort((a, b) => (b.likes + b.dislikes) - (a.likes + a.dislikes))
    );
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
          <h1>{profesor.promedio}/50</h1>
          <h2>{profesor.nombre}</h2>
          <h3>{referencias.length} referencias</h3>
          <p>ID del Profesor: {id_profesor}</p>
        </div>

        <div className={styles.containerflex}>
          <Link href="/formulario">
            <button className={styles.button}>Califica a este docente</button>
          </Link>
        </div>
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
                {referencia.puntaje > 25 ? "Sí" : "No"}
              </p>
              <button
                className={styles.button}
                onClick={() => handleLike(referencia.id)}
              >
                {referencia.likes} 👍
              </button>
              <button
                className={styles.button}
                onClick={() => handleDislike(referencia.id)}
              >
                {referencia.dislikes} 👎
              </button>
            </div>
            <div className={styles.columna2}>
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(referencia.fechaHora).toLocaleDateString("es-ES")}
              </p>
              <p>
                <strong>Materia:</strong> {referencia.materia}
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
