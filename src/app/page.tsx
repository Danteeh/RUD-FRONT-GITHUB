"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import LogoReferenciasUDRecortado from "../assets/LogoReferenciasUDRecortado.png";
import styles from "../assets/page.module.css";
import { Table, TableTr } from "../components/Table";
import { getProfesores, getRefDocente } from "../services/endpoints";

// Función para obtener la fecha más reciente de un arreglo de referencias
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
  const [profesores, setProfesores] = useState([]); // Lista completa de docentes (sin fechaRef aún)
  const [filteredData, setFilteredData] = useState([]); // Lista filtrada para la tabla
  const [showTable, setShowTable] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 20;

  // Cargar la lista de docentes (básica) de forma inmediata para el autocompletado
  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const response = await getProfesores();
        const profesoresData = response.data;
        setProfesores(profesoresData);
        setFilteredData(profesoresData);
      } catch (error) {
        console.error("Error al obtener profesores:", error);
      }
    };
    fetchProfesores();
  }, []);

  // Cada vez que cambie la página visible, se obtienen las referencias solo para esos docentes
  useEffect(() => {
    const fetchReferencesForPage = async () => {
      const updatedTeachers = await Promise.all(
        paginatedData.map(async (teacher) => {
          // Si ya se cargó la fecha, se omite la llamada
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
      // Actualizamos los docentes filtrados con la fecha obtenida
      setFilteredData((prevTeachers) =>
        prevTeachers.map((teacher) => {
          const updated = updatedTeachers.find((t) => t.id === teacher.id);
          return updated || teacher;
        })
      );
    };

    // Si se muestra la tabla y hay docentes en la página, se hace la llamada
    if (showTable && paginatedData.length > 0) {
      fetchReferencesForPage();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, showTable]);

  const handleInputChange = (event) => {
    setSearch(event.target.value);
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

  const paginatedData = filteredData.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  const namesList = profesores.map((profesor) => profesor.nombre);

  return (
    <div className={styles.containerflex}>
      <div className={styles.encabezado}>
        <Link href="/">
          <h1 className={styles.title}>ReferenciasUD</h1>
        </Link>
        <meta name="google-site-verification" content="0yLiNTX9zRBgVAohpSro_PHTHxWb6GjESKYiv-z1fKc" />
        <meta name="robots" content="index, follow" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4151042232233150"
     crossOrigin="anonymous"></script>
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
                <Link href="/formulario">
                  <button className={styles.button}>Llenar Formulario</button>
                </Link>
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
