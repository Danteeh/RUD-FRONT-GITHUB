"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import styles from "../../assets/page.module.css";
import { getProfesores, addReferencia } from "../../services/endpoints";
import StarRating from "../../components/StarRating/StarRating";
import Link from "next/link";

function FormularioContent() {
  const searchParams = useSearchParams();
  const nombreQuery = searchParams.get("nombre") || "";
  const facultadQuery = searchParams.get("facultad") || "";
  const idProfesorQuery = searchParams.get("id") || "";

  const [profesores, setProfesores] = useState([]);
  const [mensajeExito, setMensajeExito] = useState("");

  const [formValues, setFormValues] = useState({
    id: idProfesorQuery,
    nombre: nombreQuery,
    facultad: facultadQuery,
    materia: "",
    calificacion: 3,
    recomendacion: "Sí",
    comentario: "",
  });

  const MAX_WORDS = 350;
  const MAX_CHARS = 1000;

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      id: idProfesorQuery,
      nombre: nombreQuery,
      facultad: facultadQuery,
      calificacion: 3,
      recomendacion: "Sí",
    }));
  }, [idProfesorQuery, nombreQuery, facultadQuery]);

  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const profesoresData = await getProfesores();
        setProfesores(profesoresData);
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
    if (value.length <= MAX_CHARS && numeroPalabras <= MAX_WORDS) {
      setFormValues((prevValues) => ({
        ...prevValues,
        comentario: value,
      }));
    }
  };

  const handleRatingChange = (rating) => {
    const ratingSeguro = rating < 3 ? 3 : rating;
    setFormValues((prevValues) => ({
      ...prevValues,
      calificacion: ratingSeguro,
    }));
  };

  const handleSubmit = async () => {
    try {
      const numeroPalabras = contarPalabras(formValues.comentario);
      if (numeroPalabras > MAX_WORDS) {
        alert(`El comentario excede las ${MAX_WORDS} palabras.`);
        return;
      }
      if (formValues.comentario.length > MAX_CHARS) {
        alert(`El comentario excede el límite de ${MAX_CHARS} caracteres.`);
        return;
      }

      const profesorSeleccionado = profesores.find(
        (p) => p.id.toString() === formValues.id.toString()
      );

      if (!profesorSeleccionado) {
        alert("El profesor seleccionado no existe.");
        return;
      }

      const referencia = {
        id: 0,
        profesor: {
          id: profesorSeleccionado.id,
          nombre: formValues.nombre || "string",
          facultad: formValues.facultad || "string",
          promedio: formValues.calificacion * 10,
          materiasJson: JSON.stringify([formValues.materia || "string"]),
          materias: [formValues.materia || "string"],
        },
        texto: formValues.comentario || "string",
        fechaHora: new Date().toISOString(),
        puntaje: formValues.calificacion * 10,
        likes: 0,
        dislikes: 0,
        materia: formValues.materia || "string",
        recomendacion: formValues.recomendacion || "Sí",
      };

      console.log("Referencia a enviar:", JSON.stringify(referencia, null, 2));

      await addReferencia(referencia);
      setMensajeExito("Referencia subida con éxito");

      setFormValues({
        id: formValues.id,
        nombre: formValues.nombre,
        facultad: formValues.facultad,
        materia: "",
        calificacion: 3,
        recomendacion: "Sí",
        comentario: "",
      });

      setTimeout(() => setMensajeExito(""), 3000);
    } catch (error) {
      console.error("Error al añadir referencia:", error);
      alert("Error al enviar la referencia. Intenta de nuevo más tarde.");
    }
  };

  return (
    <div className={`${styles.containerflex} ${styles.containerAnimado}`}>
      {mensajeExito && <div className={styles.mensajeExito}>{mensajeExito}</div>}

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

        <div className={styles.filaformulario}>
          <h2>Calificación:</h2>
          <StarRating
            rating={formValues.calificacion}
            onChange={handleRatingChange}
          />
        </div>

        <div className={styles.filaforrecomendacion}>
          <h2>¿Recomendaría al docente?</h2>
          <select
            name="recomendacion"
            className={styles.textinput}
            value={formValues.recomendacion}
            onChange={handleInputChange}
          >
            <option value="Sí">Sí</option>
            <option value="No">No</option>
          </select>
        </div>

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
                contarPalabras(formValues.comentario) >= MAX_WORDS ||
                formValues.comentario.length >= MAX_CHARS
                  ? "red"
                  : "black",
            }}
          >
            {contarPalabras(formValues.comentario)} / {MAX_WORDS} palabras -{" "}
            {formValues.comentario.length} / {MAX_CHARS} caracteres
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

export default function Formulario() {
  return (
    <Suspense fallback={<div>Cargando formulario...</div>}>
      <FormularioContent />
    </Suspense>
  );
}
