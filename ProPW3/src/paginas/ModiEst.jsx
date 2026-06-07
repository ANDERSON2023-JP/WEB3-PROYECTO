import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ModiEst() {
const eliminarEstudiante = async (id) => {
  const confirmar = window.confirm(
    "¿Eliminar este estudiante?"
  );

  if (!confirmar) return;

  try {
    await fetch(
      `http://localhost:3001/students/${id}`,
      {
        method: "DELETE"
      }
    );

    setStudents(
      students.filter(
        student => student.id !== id
      )
    );

  } catch (error) {
    console.error(error);
  }
};

    const agregarEstudiante = async () => {
  try {
    const nuevo = {
      nombre: "Nuevo estudiante",
      nota1: 0,
      nota2: 0,
      nota3: 0,
      nota4: 0,
      nota5: 0,
      nota6: 0,
      nota7: 0,
      nota8: 0,
      nota9: 0,
      nota10: 0
    };

    const response = await fetch(
      "http://localhost:3001/students",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevo)
      }
    );

    const data = await response.json();

    setStudents([
      ...students,
      {
        ...nuevo,
        id: data.id
      }
    ]);

  } catch (error) {
    console.error(error);
  }
};

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/students")
      .then((res) => res.json())
      .then((data) => {
        const estudiantesFormateados = data.map((s) => ({
          id: s.id,
          nombre: s.nombre,
          nota1: s.nota1,
          nota2: s.nota2,
          nota3: s.nota3,
          nota4: s.nota4,
          nota5: s.nota5,
          nota6: s.nota6,
          nota7: s.nota7,
          nota8: s.nota8,
          nota9: s.nota9,
          nota10: s.nota10,
          mecaebien: s.mecaebien,
        }));

        setStudents(estudiantesFormateados);
      })
      .catch((error) => console.error(error));
  }, []);

  const handleChange = (id, campo, valor) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, [campo]: valor }
          : student
      )
    );
  };

  const guardarCambios = async (student) => {
    try {
      const response = await fetch(
        `http://localhost:3001/students/${student.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(student),
        }
      );

      if (response.ok) {
        alert(`Cambios guardados para ${student.nombre}`);
      } else {
        alert("Error al guardar");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    }
  };

  return (
    <div className="container-fluid mt-4">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>EDITA TUS ESTUDIANTES</h1>

        <Link
          to="/"
          style={{
            fontSize: "30px",
            textDecoration: "none",
            color: "gray",
          }}
        >
          VOLVER A KARDEX
        </Link>
      </header>

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th className="pe-10">N.Lista</th>
              <th>Nombre</th>

              <th>N1</th>
              <th>N2</th>
              <th>N3</th>
              <th>N4</th>
              <th>N5</th>
              <th>N6</th>
              <th>N7</th>
              <th>N8</th>
              <th>N9</th>
              <th>N10</th>

              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>

                <td>
                  <input
                    className="form-control"
                    value={student.nombre}
                    onChange={(e) =>
                      handleChange(
                        student.id,
                        "nombre",
                        e.target.value
                      )
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota1}
                    onChange={(e) =>
                      handleChange(student.id, "nota1", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota2}
                    onChange={(e) =>
                      handleChange(student.id, "nota2", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota3}
                    onChange={(e) =>
                      handleChange(student.id, "nota3", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota4}
                    onChange={(e) =>
                      handleChange(student.id, "nota4", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota5}
                    onChange={(e) =>
                      handleChange(student.id, "nota5", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota6}
                    onChange={(e) =>
                      handleChange(student.id, "nota6", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota7}
                    onChange={(e) =>
                      handleChange(student.id, "nota7", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota8}
                    onChange={(e) =>
                      handleChange(student.id, "nota8", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota9}
                    onChange={(e) =>
                      handleChange(student.id, "nota9", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={student.nota10}
                    onChange={(e) =>
                      handleChange(student.id, "nota10", e.target.value)
                    }
                  />
                </td>

                <td>
                    <div className="d-flex gap-2">
                        <button
                        className="btn btn-success btn-sm"
                        onClick={() => guardarCambios(student)}
                        >
                        Guardar
                        </button>

                        <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                            eliminarEstudiante(student.id)
                        }
                        >
                        Eliminar
                        </button>
                    </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>


        <div class="d-grid gap-2">
            <button class="btn btn-primary" type="button" onClick={agregarEstudiante}>Nuevo estudiante</button>
        </div>
      </div>
    </div>
  );
}

export default ModiEst;