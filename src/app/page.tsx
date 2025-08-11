"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "../assets/page.module.css";
import { Hero } from "../components/Hero";
import { Table, TableTr } from "../components/Table";
import { getProfesores } from "../services/endpoints";

export default function Home() {
  const headers = [
    "Apellidos, Nombres",
    "Facultad",
    "Calificación",
    "Acción",
  ];

  const [search, setSearch] = useState("");
  const [profesores, setProfesores] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 20;
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedProfesor, setSelectedProfesor] = useState(null);

  const inputRef = useRef(null);
  const blurTimeoutRef = useRef(null);

  useEffect(() => {
    getProfesores()
      .then((data) => {
        // Filtrar profesores con nombre válido
        const validData = data.filter(p => p.nombre && p.nombre !== null);
        setProfesores(validData);
        setFilteredData(validData);
      })
      .catch((err) => {
        console.error("Error al cargar profesores:", err);
      });
  }, []);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearch(value);
    setShowSuggestions(value.trim() !== "");
    setSelectedProfesor(null);

    if (value.trim() === "") {
      setFilteredData(profesores);
    } else {
      const filtered = profesores.filter((profesor) =>
        profesor.nombre &&
        profesor.nombre.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredData(filtered);
      setCurrentPage(1);
    }
  };

  const handleSuggestionClick = (profesor) => {
    setSearch(profesor.nombre);
    setShowSuggestions(false);
    setSelectedProfesor(profesor);
    setFilteredData([profesor]);
  };

  const handleFocus = () => {
    if (search.trim() !== "") {
      setShowSuggestions(true);
    }
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }
  };

  const handleBlur = () => {
    blurTimeoutRef.current = setTimeout(() => {
      setShowSuggestions(false);
    }, 200);
  };

  const suggestions =
    search.trim() === ""
      ? []
      : profesores
          .filter(
            (p) =>
              p.nombre &&
              p.nombre.toLowerCase().includes(search.toLowerCase())
          )
          .slice(0, 5);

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
          <label className={styles.labelbuscar}>
            <b>Buscar profesor:</b>
          </label>
          <div
            className={styles.autocompleteWrapper}
            style={{ position: "relative" }}
          >
            <input
              ref={inputRef}
              type="text"
              className={styles.textinput}
              placeholder="Escribe un nombre"
              value={search}
              onChange={handleInputChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              autoComplete="off"
            />
            {showSuggestions && suggestions.length > 0 && (
              <ul className={styles.autocompleteList}>
                {suggestions.map((p) => (
                  <li
                    key={p.id}
                    className={styles.autocompleteItem}
                    onMouseDown={() => handleSuggestionClick(p)}
                    style={{ cursor: "pointer", padding: "6px 10px" }}
                  >
                    {p.nombre}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className={styles.containertable}>
          {filteredData.length > 0 ? (
            <Table headers={headers}>
              {paginatedData.map((profesor) => (
                <TableTr key={profesor.id}>
                  <td>{profesor.nombre}</td>
                  <td>{profesor.facultad}</td>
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
        </div>
      </main>
    </div>
  );
}
