"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "../assets/page.module.css";
import { Hero } from "../components/Hero";
import { Table, TableTr } from "../components/Table";
import { getProfesores, getRefDocente } from "../services/endpoints";

const obtenerFechaMasReciente = (referencias) => {
  if (!referencias || referencias.length === 0) return "N/A";
  const fechas = referencias.map((ref) => new Date(ref.fechaHora).getTime());
  const maxTimestamp = Math.max(...fechas);
  const fechaMasReciente = new Date(maxTimestamp);
  return fechaMasReciente.toLocaleDateString("es-ES");
};

export default function Home() {
  const headers = [
    "Apellidos, Nombres",
    "Facultad",
    "FechaRef",
    "Calificación",
    "Acción",
  ];

  const [search, setSearch] = useState("");
  const [profesores, setProfesores] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 20;
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedProfesor, setSelectedProfesor] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const response = await getProfesores();
        setProfesores(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error("Error al obtener profesores:", error);
      }
    };
    fetchProfesores();
  }, []);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  useEffect(() => {
    const fetchReferencesForPage = async () => {
      const updatedTeachers = await Promise.all(
        paginatedData.map(async (teacher) => {
          if (teacher.fechaRef) return teacher;
          try {
            const refResponse = await getRefDocente(teacher.id);
            const fechaRef = obtenerFechaMasReciente(refResponse.data);
            return { ...teacher, fechaRef };
          } catch (error) {
            console.error("Error al obtener referencias para el profesor", teacher.id, error);
            return { ...teacher, fechaRef: "N/A" };
          }
        })
      );

      setFilteredData((prev) =>
        prev.map((teacher) => {
          const updated = updatedTeachers.find((t) => t.id === teacher.id);
          return updated || teacher;
        })
      );
    };

    if (showTable && paginatedData.length > 0) {
      fetchReferencesForPage();
    }
  }, [currentPage, showTable]);

  const handleInputChange = (event) => {
    setSearch(event.target.value);
    setShowSuggestions(true);
    setSelectedProfesor(null); // Limpiar selección al escribir

    if (inputRef.current) {
      setTimeout(() => {
        inputRef.current.focus();
      }, 0);
    }
  };

  const handleSuggestionClick = (name) => {
    setSearch(name);
    setShowSuggestions(false);

    // Buscar el profesor seleccionado y guardarlo en el estado
    const selected = profesores.find(
      (p) => p.nombre.toLowerCase() === name.toLowerCase()
    );
    setSelectedProfesor(selected);

    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleSearch = () => {
    const results = profesores.filter((profesor) =>
      profesor.nombre.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredData(results);
    setShowTable(true);
    setCurrentPage(1);
  };

  const handleNextPage = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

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

      <main className={styles.main}>
        <Hero />

        <div className={styles.containerbuscar}>
          <label className={styles.labelbuscar}><b>Buscar profesor:</b></label>

          <div className={styles.autocompleteWrapper}>
            <input
              ref={inputRef}
              type="text"
              className={styles.textinput}
              placeholder="Escribe un nombre"
              value={search}
              onChange={handleInputChange}
              onFocus={() => setShowSuggestions(true)}
            />

            {showSuggestions && search.trim() !== "" && (
              <ul className={styles.autocompleteList}>
                {profesores
                  .filter((p) =>
                    p.nombre.toLowerCase().includes(search.toLowerCase())
                  )
                  .slice(0, 5)
                  .map((p) => (
                    <li
                      key={p.id}
                      className={styles.autocompleteItem}
                      onClick={() => handleSuggestionClick(p.nombre)}
                    >
                      {p.nombre}
                    </li>
                  ))}
              </ul>
            )}
          </div>

          <button className={styles.button} onClick={handleSearch}>
            Buscar
          </button>
        </div>

        {showTable && (
          <div className={styles.containertable}>
            {paginatedData.length > 0 ? (
              <Table headers={headers}>
                {paginatedData.map((profesor) => (
                  <TableTr key={profesor.id}>
                    <td>{profesor.nombre}</td>
                    <td>{profesor.facultad}</td>
                    <td>{profesor.fechaRef || "Cargando..."}</td>
                    <td>{profesor.promedio}</td>
                    <td>
                      <Link href={`/detalle/${profesor.id}`}>
                        <button className={styles.button}>Ver</button>
                      </Link>
                    </td>
                  </TableTr>
                ))}
              </Table>
            ) : (
              <div className={styles.noResults}>
                <p>No se encontró el profesor.</p>
                {/* Solo mostrar el botón si se seleccionó un profesor de la lista */}
                {selectedProfesor && (
                      <Link
                        href={{
                          pathname: "/formulario",
                          query: {
                            nombre: selectedProfesor.nombre,
                            facultad: selectedProfesor.facultad,
                          },
                        }}
                      >
                        <button className={styles.button}>Llenar Formulario</button>
                      </Link>
                    )}
             </div>
              )}
            {filteredData.length > recordsPerPage && (
              <div className={styles.pagination}>
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className={styles.button}
                >
                  Anterior
                </button>
                <span>
                  Página {currentPage} de {totalPages}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className={styles.button}
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
