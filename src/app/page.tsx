"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import styles from "../assets/page.module.css";
import { Table, TableTr } from "../components/Table";
import { getProfesores } from "../services/endpoints";

export default function Home() {
  const headers = [
    "Apellidos, Nombres",
    "Facultad",
    "FechaRef",
    "Calificación",
    "Acción",
  ];

  const [search, setSearch] = useState(""); // Texto de búsqueda
  const [profesores, setProfesores] = useState([]); // Lista de profesores desde el backend
  const [filteredData, setFilteredData] = useState([]); // Lista filtrada
  const [showTable, setShowTable] = useState(false); // Mostrar/ocultar tabla
  const [currentPage, setCurrentPage] = useState(1); // Página actual
  const recordsPerPage = 20; // Número de registros por página

  // Carga inicial de datos
  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const response = await getProfesores();
        const profesoresData = response.data; // Asegúrate de que esto coincida con el formato de tu API
        setProfesores(profesoresData);
        setFilteredData(profesoresData); // Mostrar todos inicialmente
      } catch (error) {
        console.error("Error al obtener profesores:", error);
      }
    };
    fetchProfesores();
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const handleSearch = () => {
    const results = profesores.filter((profesor: any) =>
      profesor.nombre.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredData(results);
    setShowTable(true);
    setCurrentPage(1); // Reinicia la página al buscar
  };

  const handleNextPage = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const paginatedData = filteredData.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  const namesList = profesores.map((profesor: any) => profesor.nombre); // Lista para autocompletado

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
        <div className={styles.containerflex}>
          <h1 className={styles.subtitle1}>
            Referencias Profesores Universidad Distrital
          </h1>
        </div>

        <div className={styles.containerbuscar}>
          <div className={styles.containerflex}>
            <h1 className={styles.subtitle2}>Buscar profesor: </h1>
            <input
              type="text"
              className={styles.textinput}
              placeholder="Escribe un nombre"
              value={search}
              onChange={handleInputChange}
              list="professor-names"
            />
            <datalist id="professor-names">
              {namesList.map((name, index) => (
                <option key={index} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <button className={styles.button} onClick={handleSearch}>
              Buscar
            </button>
          </div>
        </div>

        {showTable && (
          <div className={styles.containertable}>
            {paginatedData.length > 0 ? (
              <Table headers={headers}>
                {paginatedData.map((profesor: any) => (
                  <TableTr key={profesor.id}>
                    <td>{profesor.nombre}</td>
                    <td>{profesor.facultad}</td>
                    <td>{profesor.date || "N/A"}</td>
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
                <Link href="/formulario">
                  <button className={styles.button}>Llenar Formulario</button>
                </Link>
              </div>
            )}

            {/* Paginación */}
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
