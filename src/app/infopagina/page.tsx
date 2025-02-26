"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "../../assets/page.module.css";
import QRNequi from "../../assets/QRNequi.png";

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

        <p>Somos un grupo de desarrolladores que creamos este espacio pensando en ayudarte 
          a tomar mejores decisiones al momento de inscribir materias. <br/><br/>
          Aquí puedes encontrar referencias de docentes de la Universidad Distrital Francisco José de Caldas, 
          compartir las tuyas de forma anónima llenando un formulario, y votar las existentes con likes o 
          dislikes. <br/><br/>   
        Para mantener el sitio en línea y cubrir gastos como el servidor y la base de datos, incluremos anuncios en próximas entregas.<br/><br/> 
        A continuación encontraras un tutorial de como usar la página:
        </p>

        <div className={styles.videoContainer}>
          <iframe 
            width="560" 
            height="315" 
            src="https://www.youtube.com/embed/JVVOf7f5wPY" 
            title="Tutorial de Uso" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
        <p>Contacto: ovocorporation53@gmail.com <br/><br/> 
        Si gustas puedes invitarnos un café (QR Nequi): <br/><br/></p>
        <Image src={QRNequi} alt="QR Nequi" width={225} height={250} />
      
      </div>

  </div>
  );
}
