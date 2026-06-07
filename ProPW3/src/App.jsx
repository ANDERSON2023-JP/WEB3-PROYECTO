
import StudentCard from "./components/StudentCard";
import DropZone from "./components/DropZone";
import StudentModal from "./components/StudentModal";
import foto1 from "./assets/11789135.png";
import { useState, useEffect } from "react";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ModiEst from "./paginas/ModiEst";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { FaGithub } from "react-icons/fa"; //iconos

import {                  //GRAFICOS
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";  //GRAFICA CIRCULAR



import Login from "./paginas/Login";          
import { Navigate } from "react-router-dom";

import Registro from "./paginas/Registro";

import { useNavigate } from "react-router-dom";       //LOGOUT

import { FiEye, FiEyeOff } from "react-icons/fi"; //ojito


ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);


function RutaPrivada({children}){     //login

  const token =
    localStorage.getItem("token");

  return token
    ? children
    : <Navigate to="/login"/>;
}



function Home() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [reportes, setReportes] = useState([]);
const [estadisticas, setEstadisticas] = useState([]);   // CREANDO FETCH EXCLUSIVO PARA EL GRAFICO

const aprobados = estadisticas.filter(              // CREANDO FETCH EXCLUSIVO PARA EL GRAFICO
  s => s.estado === "aprobado"
).length;

const reprobados = estadisticas.filter(
  s => s.estado === "reprobado"
).length;

const sinNada = estadisticas.filter(
  s => !s.estado
).length;

const pieData = {
  labels: [
    "Aprobados",
    "Reprobados",
    "Sin estado"
  ],
  datasets: [
    {
      data: [
        aprobados,
        reprobados,
        sinNada
      ],
      backgroundColor: [
        "#28a745",
        "#dc3545",
        "#ffc107"
      ]
    }
  ]
};

const navigate = useNavigate();     //LOGOUT

  const salir = ()=>{

    localStorage.removeItem("token");

    navigate("/login");

  };



useEffect(() => {
  fetch("http://localhost:3001/students")         //FECTH EXCLUSIVO GRAFICA
    .then(res => res.json())
    .then(data => setEstadisticas(data));
}, []);


  useEffect(() => {
    fetch("http://localhost:3001/students")
      .then(res => res.json())
      .then(data => {
        const estudiantesFormateados = data.map(s => ({
          id: s.id,
          foto: foto1,
          name: s.nombre,
          grades: [
            s.nota1,
            s.nota2,
            s.nota3,
            s.nota4,
            s.nota5,
            s.nota6,
            s.nota7,
            s.nota8,
            s.nota9,
            s.nota10
          ],
          mecaebien: s.mecaebien,
          estado: s.estado,
          status: null
        }));

        setStudents(estudiantesFormateados);
      });
  }, []);


  useEffect(() => {           //REPORTES
    fetch("http://localhost:3001/reporte")
      .then(res => res.json())
      .then(data => setReportes(data));
  }, []);



  const moveStudent = async (id, newStatus) => {
    const student = students.find(s => s.id == id);

    if (!student) return;
    fetch("http://localhost:3001/reporte", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        estudiante_id: student.id,
        nombre: student.name,
        accion: newStatus
      })
    })
      .then(() =>
        fetch("http://localhost:3001/reporte")
      )
      .then(res => res.json())
      .then(data => setReportes(data));

    // Solo actualizar la BD si es aprobado o reprobado
if (newStatus === "aprobado" || newStatus === "reprobado") {
  fetch(`http://localhost:3001/students/${id}/estado`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      estado: newStatus
    })
  })
    .then(() => fetch("http://localhost:3001/students"))
    .then(res => res.json())
    .then(data => setEstadisticas(data));
}

    setStudents(prev => prev.filter(s => s.id != id));

    let texto = "";

    if (newStatus === "aprobado") {
      texto = `Aprobaste a ${student.name}`;
    } else if (newStatus === "reprobado") {
      texto = `Reprobaste a ${student.name}`;
    } else {
      texto = `Dejaste en duda a ${student.name}`;
    }

    setMessage(texto);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div style={{ display: "flex"}}>          {/* EMPIEZO DE TODO */}
      {message && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "black",
            color: "white",
            padding: "20px 40px",
            borderRadius: "15px",
            fontSize: "23px",
            fontWeight: "bold",
            zIndex: 999999,
            boxShadow: "0 4px 10px rgba(0,0,0,0.4)"
          }}
        >
          {message}
        </div>
      )}
{/*<h1 style={{ borderBottom: "4px solid gray", margin: "0px", position: "sticky" }}  >  {/* EMPIEZO DEL NAVBAR */}
      <div style={{ flex: 5, border: "4px solid black"}}>   {/* EMPIEZO DEL Negro */}           
        <div style={{position:"sticky", top: "0", boxShadow: "0 20px 30px rgba(0, 0, 0, 0.08)"}}>
          <nav className="navbar navbar-expand-lg bg-body-tertiary p-0 ">
            <div className="container-fluid p-0">
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>

              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
                  <li className="nav-item">
                    <a
                      className="nav-link active fs-1 fw-medium"
                      aria-current="page"
                      href="#"
                    >
                      📚KARDEX📚
                    </a>
                  </li>

                  <li className="nav-item m-2">
                    <a className="nav-link fs-3 fw-medium" href="/modificar" >
                      EDITAR ESTUDIANTES
                    </a>
                  </li>
                  <li className="nav-item m-2">
                    <a
                      className="nav-link fs-4 text-danger fw-medium"
                      href="http://localhost:3001/pdf/estudiantes"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Descargar PDF
                    </a>
                  </li>


                </ul>
                <ul className="m-0 list-unstyled">

                  <li className="nav-item dropstart">
                    <a
                      className="nav-link dropdown-toggle fs-3 ps-3 pe-1 fw-medium"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      AYUDA
                    </a>

                    <ul className="dropdown-menu">
                      <li>
                        <a className="dropdown-item" href="https://wa.me/61224314">
                          Soporte Whatsapp
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="mailto:wwwduke000@gmail.com">
                          Soporte Gmail
                        </a>
                      </li>

                    </ul>
                    
                  </li>

                  
                </ul>
                <div style={{paddingRight:"10px"}}>
                <button type="button" className="btn fs-5 fw-semibold ps-3  text-secondary" onClick={salir}>CERRAR SESION</button>
                </div>
              </div>
            </div>
          </nav>
        </div>





        <div style={{ display: "flex", gap: 70, marginTop: 200, margin: 100 }}>
          <DropZone
            title="Aprobar"
            type="aprobado"
            onDropStudent={moveStudent}
          />

          <DropZone
            title="Seguir pensando"
            type="pensando"
            onDropStudent={moveStudent}
          />

          <DropZone
            title="Reprobar"
            type="reprobado"
            onDropStudent={moveStudent}   //PONER ABAJO LA TABLAA
          />
        </div>


          <h2 style={{textAlign:"center"}}>Reportes</h2>

        <div style={{ display: "flex", paddingLeft: "300px", paddingRight: "100px", paddingTop: "0px" }}>
          <div className="container m-0 p-1" style={{ flex: "4" , height: "300px", overflow: "auto"}}>
            <table className="table table-bordered table-striped">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>N.Lista</th>
                  <th>Estudiante</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                </tr>
              </thead>

              <tbody>
                {reportes.map(r => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.estudiante_id}</td>
                    <td>{r.nombre}</td>
                    <td>
                      {r.accion === "aprobado" && "Aprobado"}
                      {r.accion === "reprobado" && "Reprobado"}
                      {r.accion === "pensando" && ""}
                    </td>
                    <td>
                      {new Date(r.fecha).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>


          <div style={{ flex: "1", paddingLeft: "0px", paddingTop: "0px"  }}>
            <div>
              <button
                className="btn btn-danger"
                onClick={() =>
                  window.open(
                    "http://localhost:3001/pdf/reportes",
                    "_blank"
                  )
                }
              >
                Descargar PDF de reportes
              </button>
            </div>
          </div>
        </div>

<div
  style={{
    width: "500px",
    height: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "#fff"
  }}
>
  <h2
    style={{
      textAlign: "center",
      marginBottom: "20px"
    }}
  >
    Estado de estudiantes
  </h2>

  <Pie
    data={pieData}
    options={{
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }}
  />
</div>

  <footer
      style={{
        width: "100%",
        height:"150px",
        background: "#f3f4f6",
        borderTop: "1px solid #d1d5db",
        padding: "18px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "#4b5563",
        fontSize: "14px",
      }}
    >
      <div>
        <strong>Sistema Kardex Académico</strong>
        <div style={{ fontSize: "20px", color: "#6b7280" }}>
          Gestión y seguimiento de estudiantes
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div><a
      href="https://github.com/YamilDil"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        color: "#000",
        textDecoration: "none",
        fontWeight: 600,
      }}
    >
      <FaGithub size={20} />
      GitHub
    </a></div>
        <div style={{ fontSize: "20px", color: "#6b7280" }}>
          Desarrollado por Yamil Dilan Arroba Berna & Anderson Manuel Apaza Huanca, 
        </div>
      </div>
    </footer>
      </div>


      <div style={{ flex: 1, border: "4px solid red" ,backgroundColor:"#F7F5F5", height:"1580px", overflow:"auto"}}>  {/* EMPIEZO DE ESTUDIANTES O ROJO */}
        <div style={{boxShadow: "0 20px 30px rgba(0, 0, 0, 0.08)", padding:"5px" , paddingBottom:"15px", paddingTop:"15px"}}>
        <h1
          style={{

            fontSize: "30px",
            margin: "0px",

            textAlign: "center",

          }}
        >
          ESTUDIANTES
        </h1>
        </div>

        {students.map(s => (
          <StudentCard
            key={s.id}
            student={s}
            onClick={() => setSelected(s)}
          />
        ))}
      </div>

      {selected && (
        <StudentModal
          student={selected}
          onClose={() => setSelected(null)}
        />
      )}

    </div>
    
  );
}

function App() {        //rutas
  return (
    <BrowserRouter>
<Routes>

  <Route
    path="/login"
    element={<Login />}         //PARA QUE EL LOGIN SEA EL PRIMERO, SOLO ROUTE
  />
<Route
  path="/registro"
  element={<Registro />}
/>
  <Route
    path="/"
    element={
      <RutaPrivada>        
        <Home />
      </RutaPrivada>
    }
  />

  <Route
    path="/modificar"
    element={
      <RutaPrivada>
        <ModiEst />
      </RutaPrivada>
    }
  />

</Routes>
    </BrowserRouter>
  );
}

export default App;