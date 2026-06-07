function StudentCard({ student, onClick }) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("studentId", student.id);
      }}
      style={{
        border: "1px solid gray",
        padding: 10,
        margin: 10,
        borderRadius: 10
      }}
    >
        <div style={{textAlign: "center"}}>
      <img src={student.foto} alt="foto" style={{height:100}} />
      <p>{student.name}</p>
      <button onClick={onClick} type="button" className="btn btn-info">Detalles</button>
      
      </div>
    </div>
  );
}

export default StudentCard;