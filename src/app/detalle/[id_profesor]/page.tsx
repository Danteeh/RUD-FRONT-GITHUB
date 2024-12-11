"use client";
import { useParams } from "next/navigation";
import styles from "../../../assets/page.module.css";
import Link from "next/link";

export default function DetalleProfesor() {
  const { id_profesor } = useParams();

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
        <h1>4.8/5</h1>
        <h2>Nombre Docente</h2>
        <h3># referencias</h3>
        <h3>80% lo recomienda</h3>
        <p>ID del Profesor: {id_profesor}</p>
      </div>

      <div className={styles.containerflex}>
        <Link href="/detalle/1">
            <button className={styles.button}>Califica a este docente</button>
        </Link>
      </div>

    </div>
    
  </div> 
    

  );
}
