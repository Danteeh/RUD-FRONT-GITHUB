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

        <div className={styles.containercuerpoinfo}>
          <h1 className={styles.titleinfo}>GRATUITO Y SIN PUBLICIDAD</h1>

          <p className={styles.textoinfo}>
            Somos un grupo de desarrolladores que creamos este espacio pensando en ayudarte 
            a tomar mejores decisiones al momento de inscribir materias. <br/><br/>
            Aquí puedes encontrar referencias de docentes de la Universidad Distrital Francisco José de Caldas, 
            compartir las tuyas de forma anónima llenando un formulario, y votar las existentes con likes o 
            dislikes. <br/><br/>   
            Desde el inicio, el objetivo de RUD ha sido ofrecer un espacio que apoye a la comunidad estudiantil. 
            Por eso, el sitio se mantiene <strong>gratuito</strong> y <strong>sin publicidad</strong>, 
            ya que la rentabilidad económica que podría generar es prácticamente 
            nula y preferimos garantizar la integridad de la razón por la que se creó el sitio. 
            No se realizan adiciones de anuncios ni se obtiene 
            ningún tipo de beneficio extraño, asegurando que el propósito original se conserve intacto. <br/><br/>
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
          <p className={styles.textoinfo}><br/><br/> 
          Contacto y soporte: ovocorporation53@gmail.com <br/><br/> 
          Si gustas puedes ayudarnos compartiendo la página con tus amigos.<br/><br/></p>
      
        </div>
  </div>
  );
}
