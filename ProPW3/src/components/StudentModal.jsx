import { useState } from "react";

function StudentModal({ student, onClose }) {

  const [likes, setLikes] = useState(true);     {/*NO  SIRVE SEGUN CHAT*/}

  const promedio =
    student.grades.reduce((a, b) => a + b, 0) /
    student.grades.length;

  return (
    <div style={{
      position: "fixed",
      top: 50,
      left: "30%",
      background: "white",
      padding: 20,
      border: "2px solid black",
      borderRadius: "30px"
    }}>

      <h2>{student.name}</h2>
<p>----------------------------</p>
      <h3>Notas:</h3>
      {student.grades.map((g, i) => (
        <p key={i}>Nota {i + 1}: {g}</p>
      ))}
      <p>----------------------------</p>
            <h3>Promedio:</h3>
      <p>Promedio: {promedio.toFixed(2)}</p>


      <div style={{ marginTop: 10 }}>
        <p>----------------------------</p>

      </div>


      <button  style={{fontSize: "15px"}} onClick={onClose}type="button" className="btn btn-info">Cerrar</button>
    </div>
  );
}

export default StudentModal;