import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

import { useNavigate } from "react-router-dom";

export default function Registro() {
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");
      const navigate = useNavigate();

    const registrar = async () => {

        const res = await fetch(
            "http://localhost:3001/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    usuario,
                    password
                })
            }
        );

        const data = await res.json();

        alert(
            `Contraseña ${data.fuerza}`
        );
    };

    return (


        <div>

            <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "100vh" }}
            >

                <form
                    className="border p-4 rounded shadow"
                    style={{ width: "500px" }}
                >
                    <h4>registrate y usa</h4>
                    <h1>KARDEX </h1>
                    <div className="row mb-3">
                        <label className="col-sm-2 col-form-label">
                            Usuario
                        </label>

                        <div className="col-sm-10">
                            <input
                                className="form-control"
                                value={usuario}
                                onChange={(e) =>
                                    setUsuario(e.target.value)
                                }
                            />
                        </div>
                    </div>

                    <div className="row mb-3">
                        <label className="col-sm-2 col-form-label">
                            Password
                        </label>

                        <div className="col-sm-10">
                            <div className="position-relative">

                                <input
                                    className="form-control pe-5"
                                    type={mostrarPassword ? "text" : "password"}
                                    placeholder="Contraseña"
                                    value={password}


                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />

                                <span
                                    onClick={() =>
                                        setMostrarPassword(!mostrarPassword)
                                    }
                                    style={{
                                        position: "absolute",
                                        right: "15px",
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        cursor: "pointer"
                                    }}
                                >
                                    {
                                        mostrarPassword
                                            ? <FiEyeOff size={20} />
                                            : <FiEye size={20} />
                                    }
                                </span>

                            </div>
                        </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "stretch" }}>
                        <div style={{ flex: "1" }}>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => navigate("/Login")}
                            >
                                Volver
                            </button>
                        </div>
                        <div style={{}} >
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={registrar}
                            >
                                Registrar
                            </button>
                        </div>
                    </div>
                </form>
            </div>

        </div>


    );
}