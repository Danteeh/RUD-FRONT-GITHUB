"use client";
import { useEffect, useState } from "react";
import styles from "../../assets/page.module.css";
import { getProfesores, addReferencia } from "../../services/endpoints";
import StarRating from "../../components/StarRating/StarRating";
import Link from "next/link";

export default function Formulario() {
  const [profesores, setProfesores] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [mensajeExito, setMensajeExito] = useState("");
  const [formValues, setFormValues] = useState({
    nombre: "",
    facultad: "",
    materia: "",
    calificacion: "",
    recomendacion: "",
    year: "",
    periodo: "",
    comentario: "",
  });

  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const response = await getProfesores();
        const profesoresData = response.data;
        const uniqueProfesores = profesoresData.filter(
          (profesor, index, self) =>
            index === self.findIndex((p) => p.nombre === profesor.nombre)
        );
        setProfesores(uniqueProfesores);
        setFilteredData(uniqueProfesores);
      } catch (error) {
        console.error("Error al obtener profesores:", error);
      }
    };
    fetchProfesores();
  }, []);

  const namesList = profesores.map((profesor) => profesor.nombre);
  const facultades = [
    { nombre: "Ingeniería" },
    { nombre: "Artes - ASAB" },
    { nombre: "Ciencias Matemáticas y Naturales" },
    { nombre: "Ciencias y Educación" },
    { nombre: "Medio Ambiente y Recursos Naturales" },
    { nombre: "Tecnológica" },
  ];
  const materias = [
    { nombre: "Cálculo diferencial" },
    { nombre: "Ecuaciones diferenciales" },
    { nombre: "Programación avanzada" },
    { nombre: "Seminario de ingeniería" },
    { nombre: "Programación orientada a objetos" },
    { nombre: "Probabilidad" },
  ];
  const binaria = [{ nombre: "Sí" }, { nombre: "No" }];
  const year = [
    { nombre: "2025" },
    { nombre: "2024" },
    { nombre: "2023" },
    { nombre: "2022" },
    { nombre: "2021" },
    { nombre: "2020" },
  ];
  const periodo = [{ nombre: "1" }, { nombre: "2" }, { nombre: "3" }];

  const ListaFacultades = facultades.map((facultad) => facultad.nombre);
  const ListaMaterias = materias.map((materia) => materia.nombre);
  const ListaBinaria = binaria.map((bin) => bin.nombre);
  const ListaYear = year.map((y) => y.nombre);
  const ListaPeriodo = periodo.map((p) => p.nombre);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFormValues((prevValues) => ({
      ...prevValues,
      calificacion: rating,
    }));
  };

  const handleSubmit = async () => {
    try {
      const calificacionMultiplicada = Number(formValues.calificacion) * 10;
      // Encuentra el profesor seleccionado por nombre
      const profesorSeleccionado = profesores.find(
        (profesor) => profesor.nombre === formValues.nombre
      );
  
      if (!profesorSeleccionado) {
        alert("Por favor selecciona un nombre de profesor válido.");
        return;
      }
  
      const referencia = {
        id: 0,
        profesor: {
          id: profesorSeleccionado.id,
          nombre: formValues.nombre,
          facultad: formValues.facultad,
          promedio: calificacionMultiplicada,
          // Se conserva la lista de materias en el objeto profesor si es necesario
          materias: [formValues.materia],
        },
        texto: formValues.comentario,
        fechaHora: new Date().toISOString(),
        puntaje: calificacionMultiplicada,
        // Nuevo campo a nivel de referencia:
        materia: formValues.materia,
        likes: 0,
        dislikes: 0,
      };
  
      console.log("Referencia a enviar:", JSON.stringify(referencia, null, 2));
      const response = await addReferencia(referencia);
      console.log("Referencia añadida con éxito:", response.data);
  
      // Mostrar mensaje de éxito y limpiar el formulario
      setMensajeExito("Referencia subida con exito");
      setFormValues({
        nombre: "",
        facultad: "",
        materia: "",
        calificacion: "",
        recomendacion: "",
        year: "",
        periodo: "",
        comentario: "",
      });
  
      // Ocultar mensaje después de 3 segundos
      setTimeout(() => setMensajeExito(""), 3000);
    } catch (error) {
      console.error("Error al añadir la referencia:", error);
    }
  };

  return (
    <div className={styles.containerflex}>
      {/* Mensaje de éxito */}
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
        <h1>Ingrese los datos del docente</h1>
        {/* Nombre */}
        <div className={styles.filaformulario}>
          <h2>Nombre docente:</h2>
          <input
            type="text"
            className={styles.textinput}
            placeholder="Escribe un nombre"
            name="nombre"
            value={formValues.nombre}
            onChange={handleInputChange}
            list="professor-names"
          />
          <datalist id="professor-names">
            {namesList.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
        </div>

        {/* Facultad */}
        <div className={styles.filaformulario}>
          <h2>Facultad:</h2>
          <input
            type="text"
            className={styles.textinput}
            placeholder="Escribe la facultad"
            name="facultad"
            value={formValues.facultad}
            onChange={handleInputChange}
            list="faculties-names"
          />
          <datalist id="faculties-names">
            {ListaFacultades.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
        </div>

        {/* Materia */}
        <div className={styles.filaformulario}>
          <h2>Materia:</h2>
          <input
            type="text"
            className={styles.textinput}
            placeholder="Escribe la materia vista"
            name="materia"
            value={formValues.materia}
            onChange={handleInputChange}
            list="materias-names"
          />
          <datalist id="materias-names">
            {ListaMaterias.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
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
          <h2>¿Recomendaría ver la materia con el profesor?</h2>
          <input
            type="text"
            className={styles.textinput}
            placeholder="Sí o No"
            name="recomendacion"
            value={formValues.recomendacion}
            onChange={handleInputChange}
            list="binaria-names"
          />
          <datalist id="binaria-names">
            {ListaBinaria.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
        </div>

        {/* Periodo */}
        <div className={styles.filaforrecomendacion}>
          <h2>Periodo semestral:</h2>
          <input
            type="text"
            className={styles.textinput}
            placeholder="Ej: 2024"
            name="year"
            value={formValues.year}
            onChange={handleInputChange}
            list="year-names"
          />
          <datalist id="year-names">
            {ListaYear.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>

          <input
            type="text"
            className={styles.textinput}
            placeholder="Ej: 1,2,3"
            name="periodo"
            value={formValues.periodo}
            onChange={handleInputChange}
            list="periodo-names"
          />
          <datalist id="periodo-names">
            {ListaPeriodo.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
        </div>

        {/* Comentario */}
        <div className={styles.columnaformulario}>
          <h2>Comentario sobre el docente:</h2>
          {/* Se utiliza un textarea para permitir múltiples líneas */}
          <textarea
            className={styles.comentario}
            placeholder="Escribe un comentario"
            name="comentario"
            value={formValues.comentario}
            onChange={handleInputChange}
          ></textarea>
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
