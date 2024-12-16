"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../assets/page.module.css";
import { getProfesor } from "../../../services/endpoints";

export default function DetalleProfesor() {
  const { id_profesor } = useParams();
  const [profesor, setProfesor] = useState(null); // Estado para almacenar los datos del profesor
  const [loading, setLoading] = useState(true); // Estado para manejar el loading

  useEffect(() => {
    // Asegurarse de que id_profesor sea un string
    const profesorId = Array.isArray(id_profesor) ? id_profesor[0] : id_profesor;

    const fetchProfesor = async () => {
      try {
        const response = await getProfesor(profesorId);
        setProfesor(response.data); // Asumiendo que el API devuelve un objeto con los datos del profesor
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener el detalle del profesor:", error);
        setLoading(false);
      }
    };
    fetchProfesor();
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
        <h1 className={styles.title}>ReferenciasUD</h1>
        <Link href="/infopagina">
          <button className={styles.button}>Sobre la Página</button>
        </Link>
      </div>

      <div className={styles.containerdetalle}>
        <div className={styles.containerflex}>
          <h1>{profesor.promedio || "N/A"}/50</h1>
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
    </div>
  );
}
