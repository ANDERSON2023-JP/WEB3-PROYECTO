function DropZone({ title, type,onDropStudent }) {

  const handleDrop = (e) => {
    const id = e.dataTransfer.getData("studentId");
    onDropStudent(id,type)
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      style={{
        height: 300,

        width: 300,
        background:
          type === "aprobado"
            ? "green"
            : type === "pensando"
            ? "gold"
            : "red",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "40px"
      }}
    >
      {title}
    </div>
  );
}

export default DropZone;