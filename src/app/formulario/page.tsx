"use client";
import { useEffect, useState } from "react";
import styles from "../../assets/page.module.css";
import { getProfesores, addReferencia } from "../../services/endpoints";
import StarRating from "../../components/StarRating/StarRating";
import Link from "next/link";

export default function Formulario() {
  const [profesores, setProfesores] = useState([]);
  const [mensajeExito, setMensajeExito] = useState("");

  const [formValues, setFormValues] = useState({
    nombre: "",
    facultad: "",
    materia: "",
    calificacion: 0,
    recomendacion: "",
    year: "",
    periodo: "",
    comentario: "",
  });

  const MAX_WORDS = 350;

  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const response = await getProfesores();
        const profesoresData = response.data;
        setProfesores(profesoresData);

        // Si vienes desde la página de búsqueda con profesor seleccionado:
        const savedProfesor = sessionStorage.getItem("profesorSeleccionado");
        if (savedProfesor) {
          const parsed = JSON.parse(savedProfesor);
          setFormValues((prev) => ({
            ...prev,
            nombre: parsed.nombre,
            facultad: parsed.facultad,
          }));
        }
      } catch (error) {
        console.error("Error al obtener profesores:", error);
      }
    };
    fetchProfesores();
  }, []);

  const contarPalabras = (texto) => {
    return texto.trim().split(/\s+/).filter(Boolean).length;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const handleComentarioChange = (event) => {
    const { value } = event.target;
    const numeroPalabras = contarPalabras(value);
    if (numeroPalabras <= MAX_WORDS) {
      setFormValues((prevValues) => ({
        ...prevValues,
        comentario: value,
      }));
    }
  };

  const handleRatingChange = (rating) => {
    setFormValues((prevValues) => ({
      ...prevValues,
      calificacion: rating,
    }));
  };

  const handleSubmit = async () => {
    try {
      const numeroPalabras = contarPalabras(formValues.comentario);
      if (numeroPalabras > MAX_WORDS) {
        alert(`El comentario excede las ${MAX_WORDS} palabras.`);
        return;
      }

      const profesorSeleccionado = profesores.find(
        (p) => p.nombre === formValues.nombre
      );

      if (!profesorSeleccionado) {
        alert("El profesor seleccionado no existe.");
        return;
      }

      const referencia = {
        id: 0,
        profesor: {
          id: profesorSeleccionado.id,
          nombre: formValues.nombre,
          facultad: formValues.facultad,
          promedio: formValues.calificacion * 10,
          materias: [formValues.materia],
        },
        texto: formValues.comentario,
        fechaHora: new Date().toISOString(),
        puntaje: formValues.calificacion * 10,
        materia: formValues.materia,
        likes: 0,
        dislikes: 0,
      };

      await addReferencia(referencia);
      setMensajeExito("Referencia subida con éxito");

      setFormValues({
        nombre: formValues.nombre,
        facultad: formValues.facultad,
        materia: "",
        calificacion: 0,
        recomendacion: "",
        year: "",
        periodo: "",
        comentario: "",
      });

      setTimeout(() => setMensajeExito(""), 3000);
    } catch (error) {
      console.error("Error al añadir referencia:", error);
    }
  };

  return (
    <div className={`${styles.containerflex} ${styles.containerAnimado}`}>
      {mensajeExito && (
        <div className={styles.mensajeExito}>{mensajeExito}</div>
      )}

      <div className={styles.encabezado}>
        <Link href="/">
          <h1 className={styles.title}>ReferenciasUD</h1>
        </Link>
        <Link href="/infopagina">
          <button className={styles.button}>Sobre la Página</button>
        </Link>
      </div>

      <div className={styles.containerformulario}>
        <h1>Formulario de Referencia</h1>

        {/* Nombre y Facultad en modo lectura */}
        <div className={styles.filaformulario}>
          <h2>Nombre del docente:</h2>
          <input
            className={styles.textinput}
            name="nombre"
            value={formValues.nombre}
            readOnly
          />
        </div>

        <div className={styles.filaformulario}>
          <h2>Facultad:</h2>
          <input
            className={styles.textinput}
            name="facultad"
            value={formValues.facultad}
            readOnly
          />
        </div>

        {/* Materia */}
        <div className={styles.filaformulario}>
          <h2>Materia:</h2>
          <input
            type="text"
            className={styles.textinput}
            name="materia"
            placeholder="Ej: Cálculo diferencial"
            value={formValues.materia}
            onChange={handleInputChange}
          />
        </div>

        {/* Calificación */}
        <div className={styles.filaformulario}>
          <h2>Calificación:</h2>
          <StarRating
            rating={formValues.calificacion}
            onChange={handleRatingChange}
          />
        </div>

        {/* Recomendación */}
        <div className={styles.filaforrecomendacion}>
          <h2>¿Recomendaría al docente?</h2>
          <input
            type="text"
            className={styles.textinput}
            name="recomendacion"
            placeholder="Sí o No"
            value={formValues.recomendacion}
            onChange={handleInputChange}
          />
        </div>

        {/* Periodo */}
        <div className={styles.filaforrecomendacion}>
          <h2>Periodo:</h2>
          <input
            type="text"
            className={styles.textinput}
            name="year"
            placeholder="Ej: 2024"
            value={formValues.year}
            onChange={handleInputChange}
          />
          <input
            type="text"
            className={styles.textinput}
            name="periodo"
            placeholder="Ej: 1, 2, 3"
            value={formValues.periodo}
            onChange={handleInputChange}
          />
        </div>

        {/* Comentario */}
        <div className={styles.columnaformulario}>
          <h2>Comentario:</h2>
          <textarea
            className={styles.comentarioFijo}
            name="comentario"
            placeholder="Escribe un comentario (máx 350 palabras)"
            value={formValues.comentario}
            onChange={handleComentarioChange}
          />
          <p
            style={{
              color:
                contarPalabras(formValues.comentario) >= MAX_WORDS
                  ? "red"
                  : "black",
            }}
          >
            {contarPalabras(formValues.comentario)} / {MAX_WORDS} palabras
          </p>
        </div>

        <div className={styles.filaformulario}>
          <button className={styles.button} onClick={handleSubmit}>
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
