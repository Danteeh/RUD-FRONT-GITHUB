"use client";
import Link from "next/link";
import styles from "../../assets/page.module.css";

export default function InfoPagina() {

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

      <div className={styles.containerinfopagina}>

        <h1>Hola</h1>
        <p>Somos un grupo de desarrolladores que creamos este espacio pensando en ayudarte 
          a tomar mejores decisiones al momento de inscribir materias. Aquí puedes encontrar referencias de docentes de la Universidad Distrital Francisco José de Caldas, 
          compartir las tuyas de forma anónima llenando un formulario, y votar las existentes con likes o 
          dislikes.
        </p>

        <p>
        Para mantener el sitio en línea y cubrir gastos como el servidor y la base de datos, incluimos
        algunos anuncios. A continuación encontraras un tutorial de como usar la página.
        </p>
      </div>

  </div>
  );
}
