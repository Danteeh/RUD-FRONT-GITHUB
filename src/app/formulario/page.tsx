"use client";
import { useEffect, useState } from "react";
import styles from "../../assets/page.module.css";
import { getProfesores } from "../../services/endpoints";
import StarRating from "../../components/StarRating/StarRating";

export default function Formulario() {
  const [profesores, setProfesores] = useState([]); // Lista de profesores desde el backend
  const [filteredData, setFilteredData] = useState([]); // Lista filtrada
  const [formValues, setFormValues] = useState({
    nombre: "",
    facultad: "",
    materia: "",
    calificacion: "",
    recomendacion: "",
    year: "",
    periodo: "",
    fecha: "",
  }); // Estado para manejar los valores de cada input

  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const response = await getProfesores();
        const profesoresData = response.data;

        // Eliminar duplicados basados en el nombre
        const uniqueProfesores = profesoresData.filter(
          (profesor: any, index: number, self: any[]) =>
            index === self.findIndex((p) => p.nombre === profesor.nombre)
        );

        setProfesores(uniqueProfesores);
        setFilteredData(uniqueProfesores); // Mostrar todos inicialmente
      } catch (error) {
        console.error("Error al obtener profesores:", error);
      }
    };
    fetchProfesores();
  }, []);

  const namesList = profesores.map((profesor: any) => profesor.nombre); // Lista para autocompletado
  const facultades = [
    { nombre: "Ingeniería" },
    { nombre: "Artes - ASAB" },
    { nombre: "Ciencias Matemáticas y Naturales" },
    { nombre: "Ciencias y Educación" },
    { nombre: "Medio Ambiente y Recursos Naturales" },
    { nombre: "Tecnológica" },
  ];

  const materias = [
    { nombre: "Calculo diferencial" },
    { nombre: "Ecuaciones diferenciales" },
    { nombre: "Programación avanzada" },
    { nombre: "Seminario de ingeniería" },
    { nombre: "Programación orientada a objetos" },
    { nombre: "Probabilidad" },
  ];

  const binaria = [
    { nombre: "Sí" },
    { nombre: "No" },
  ];

  const year = [
    { nombre: "2025" },
    { nombre: "2024" },
    { nombre: "2023" },
    { nombre: "2022" },
    { nombre: "2021" },
    { nombre: "2020" },
  ];

  const periodo = [
    { nombre: "1" },
    { nombre: "2" },
    { nombre: "3" },
  ];

  const ListaFacultades = facultades.map((facultad: any) => facultad.nombre);
  const ListaMaterias = materias.map((materia: any) => materia.nombre);
  const ListaBinaria = binaria.map((binaria: any) => binaria.nombre);
  const ListaYear = year.map((year: any) => year.nombre);
  const ListaPeriodo = periodo.map((periodo: any) => periodo.nombre);

  // Manejar cambios en los campos de formulario
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const handleRatingChange = (rating: string) => {
    setFormValues((prevValues) => ({
      ...prevValues,
      calificacion: rating,
    }));
  };

  return (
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
      <div className={styles.filaformulario}>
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
      <div className={styles.filaformulario}>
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

      {/* Fecha */}
      <div className={styles.filaformulario}>
        <h2>Fecha de referencia:</h2>
        <input
          type="date"
          className={styles.textinput}
          placeholder="Escribe una fecha"
          name="fecha"
          value={formValues.fecha}
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
}
