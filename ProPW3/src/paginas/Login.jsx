import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Turnstile } from "@marsidev/react-turnstile";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function Login() {
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");
    const [captcha, setCaptcha] = useState(null);

    const navigate = useNavigate();

    const ingresar = async () => {

        if (!captcha) {
            alert("Complete el CAPTCHA");
            return;
        }

        const res = await fetch(
            "http://localhost:3001/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    usuario,
                    password,
                    captchaToken: captcha
                })
            }
        );

        const data = await res.json();

        if (data.token) {

            localStorage.setItem(
                "token",
                data.token
            );

            navigate("/");

        } else {

            alert(data.mensaje);

        }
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
                    <h4>ingresa a tu</h4>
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



                    {/* AQUÍ VA EL CAPTCHA */}
                    <div style={{ textAlign: "center" }}>
                        <Turnstile
                            siteKey="0x4AAAAAADezStYzfwZS0VDc"
                            onSuccess={(token) => {
                                setCaptcha(token);
                            }}
                        />
                    </div>
                    <div style={{ display: "flex", alignItems: "stretch" }}>
                        
                        <div style={{ flex:"1"}} >
                            <button
                                type="button"
                                className="btn y"
                                onClick={() => navigate("/registro")}
                            >
                                No tienes cuenta?, registrate
                            </button>
                        </div>
                        <div style={{  }}>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={ingresar}
                            >
                                Entrar
                            </button>
                        </div>
                    </div>
                </form>
            </div>

        </div>
    );
}