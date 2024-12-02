"use client";
import { useParams } from "next/navigation";
import styles from "../../../assets/page.module.css";

export default function DetalleProfesor() {
  const { id_profesor } = useParams();

  return (
    <div className={styles.containergrid}>
      <h1>Detalle del Profesor</h1>
      <p>ID del Profesor: {id_profesor}</p>
    </div>
  );
}
