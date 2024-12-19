"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../assets/page.module.css";
import { getProfesor, getRefDocente } from "../../../services/endpoints";

export default function DetalleProfesor() {
  const { id_profesor } = useParams();
  const [profesor, setProfesor] = useState(null); // Estado para almacenar los datos del profesor
  const [referencias, setReferencias] = useState([]); // Estado para almacenar referencias
  const [loading, setLoading] = useState(true); // Estado para manejar el loading

  useEffect(() => {
    const profesorId = Array.isArray(id_profesor) ? id_profesor[0] : id_profesor;

    const fetchData = async () => {
      try {
        const [profesorResponse, referenciasResponse] = await Promise.all([
          getProfesor(profesorId),
          getRefDocente(profesorId),
        ]);

        setProfesor(profesorResponse.data);
        setReferencias(referenciasResponse.data); // No se ordenan por puntaje
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [id_profesor]);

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
          <h3>{profesor.numeroReferencias || "0"} referencias</h3>
          <h3>{profesor.recomendacion || "0%"} lo recomienda</h3>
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
                <strong>¿Lo recomienda?:</strong>{" "}
                {referencia.puntaje > 25 ? "Sí" : "No"}
              </p>
              <button className={styles.button}>Like 👍</button>
              <button className={styles.button}>Dislike 👎</button>
            </div>
            <div className={styles.columna2}>
              <p>
                <strong>Fecha:</strong> {new Date(referencia.fechaHora).toLocaleString()}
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
