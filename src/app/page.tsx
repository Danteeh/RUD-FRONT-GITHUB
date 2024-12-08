  "use client";
  import React, { useEffect, useState } from "react";
  import Link from "next/link";
  import styles from "../assets/page.module.css";
  import { Table, TableTr } from "../components/Table";

  export default function Home() {
    const headers = [
      "Apellidos, Nombres",
      "Facultad",
      "FechaRef",
      "Calificación",
      "Acción",
    ];

    const data = [
      {
        name: "Rodríguez, Juan",
        faculty: "Facultad de Ingeniería",
        date: "2024-11-29",
        grade: 4.5,
        id: 1,
      },
      {
        name: "Pérez, Ana",
        faculty: "Facultad de Ciencias",
        date: "2024-11-28",
        grade: 4.8,
        id: 2,
      },
    ];

    const [search, setSearch] = useState(""); // Texto de búsqueda
    const [filteredData, setFilteredData] = useState(data); // Lista filtrada
    const [showTable, setShowTable] = useState(false); // Mostrar/ocultar tabla
    const [isMobile, setIsMobile] = useState(false);


    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= 768);
      };
  
      handleResize(); // Detectar el tamaño inicial
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);
    
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value);
    };

    const handleSearch = () => {
      const results = data.filter((professor) =>
        professor.name.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredData(results);
      setShowTable(true);
    };

    const namesList = data.map((professor) => professor.name); // Lista para autocompletado

    return (
      <div className={styles.containerflex}>
        <div className={styles.encabezado}>
          <h1 className={styles.title}>ReferenciasUD</h1>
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
              {filteredData.length > 0 ? (
                <Table headers={headers}>
                  {filteredData.map((professor) => (
                    <TableTr key={professor.id}>
                      <td>{professor.name}</td>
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
              ) : (
              <div className={styles.noResults}>
                <p>No se encontró el profesor.</p>
                <Link href="/detalle/1">
                  <button className={styles.button}>Llenar Formulario</button>
                </Link>
              </div>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }
