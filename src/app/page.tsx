"use client";
import React, { useState } from "react";
import Link from "next/link";
import styles from "../assets/page.module.css";
import { Table, TableTr } from "../components/Table";

export default function Home() {
  const headers = [
    "Apellidos, Nombres",
    "Materia",
    "Facultad",
    "FechaRef",
    "Calificación",
    "Acción",
  ];

  const data = [
    {
      name: "Rodríguez, Juan",
      subject: "Matemáticas",
      faculty: "Facultad de Ingeniería",
      date: "2024-11-29",
      grade: 4.5,
      id: 1,
    },
    {
      name: "Pérez, Ana",
      subject: "Física",
      faculty: "Facultad de Ciencias",
      date: "2024-11-28",
      grade: 4.8,
      id: 2,
    },
  ];

  const [search, setSearch] = useState(""); // Estado para el texto de búsqueda
  const [filteredData, setFilteredData] = useState(data); // Estado para la lista filtrada

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toLowerCase();
    setSearch(value);
    setFilteredData(
      data.filter(
        (professor) =>
          professor.name.toLowerCase().includes(value) ||
          professor.subject.toLowerCase().includes(value) ||
          professor.faculty.toLowerCase().includes(value)
      )
    );
  };

  return (
    <div className={styles.containergrid}>
      <div className={styles.encabezado}>
        <h1 className={styles.title}>ReferenciasUD</h1>
        <Link href="/infopagina">
          <button className={styles.button}>Sobre la Página</button>
        </Link>
      </div>

      <main className={styles.main}>
        <h1 className={styles.subtitle1}>Referencias Profesores</h1>
        <h1 className={styles.subtitle1}>Universidad Distrital</h1>

        <div className={styles.containerflex}>
          <h1 className={styles.subtitle2}>Buscar profesor: </h1>
          <input
            type="text"
            className={styles.textinput}
            placeholder="Escribe un nombre"
            value={search}
            onChange={handleSearch} // Llama a la función al escribir
          />
        </div>
        <div className={styles.containertable}>
          <Table headers={headers}>
            {filteredData.map((professor) => (
              <TableTr key={professor.id}>
                <td>{professor.name}</td>
                <td>{professor.subject}</td>
                <td>{professor.faculty}</td>
                <td>{professor.date}</td>
                <td>{professor.grade}</td>
                <td>
                  <Link href={`/detalle/${professor.id}`}>
                    <button className={styles.button}>Ver</button>
                  </Link>
                </td>
              </TableTr>
            ))}
          </Table>
        </div>
      </main>
    </div>
  );
}
