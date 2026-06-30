import { createRef, useState } from "react";
import { Link } from "react-router-dom";
import Alerta from "../components/Alerta";
import { useAuth } from "../hooks/useAuth";

export default function Registro() {

    const nameRef = createRef()
    const emailRef = createRef()
    const passwordRef = createRef()
    const passwordConfirmationRef = createRef()

    const [errores, setErrores] = useState([])
    const { register } = useAuth({middleware: 'guest', url: '/'})

    const handleSubmit = async (e) => {
        e.preventDefault()
        const datos = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: passwordConfirmationRef.current.value
        }
        await register(datos, setErrores)
    }

    return (
        <>
        <h1 className="text-4xl font-black">Crear tu cuenta</h1>
        <p>Crea tu cuenta llenando el formulario</p>

        <div className="bg-white shadow-md rounded-md mt-10 px-5 py-10">
          <form
            onSubmit={handleSubmit}
            noValidate
          >
              {errores ? errores.map((error, index) => (
                <Alerta key={index}>{error}</Alerta>
              )) : null}

            <div className="mb-4">
              <label
                className="text-slate-800"
                htmlFor="name"
              >Nombre:</label>
              <input
                type="text"
                id="name"
                className="mt-2 w-full p-3 bg-gray-50"
                name="name"
                placeholder="Tu Nombre"
                ref={nameRef}
              />
            </div>
            <div className="mb-4">
              <label
                className="text-slate-800"
                htmlFor="email"
              >Email:</label>
              <input
                type="email"
                id="email"
                className="mt-2 w-full p-3 bg-gray-50"
                name="email"
                placeholder="Tu Email"
                ref={emailRef}
              />
            </div>
            <div className="mb-4">
              <label
                className="text-slate-800"
                htmlFor="password"
              >Password:</label>
              <input
                type="password"
                id="password"
                className="mt-2 w-full p-3 bg-gray-50"
                name="password"
                placeholder="Tu Password"
                ref={passwordRef}
              />
            </div>
            <div className="mb-4">
              <label
                className="text-slate-800"
                htmlFor="password_confirmation"
              >Repetir Password:</label>
              <input
                type="password"
                id="password_confirmation"
                className="mt-2 w-full p-3 bg-gray-50"
                name="password_confirmation"
                placeholder="Repite tu Password"
                ref={passwordConfirmationRef}
              />
            </div>

            <input
              type="submit"
              value="Crear Cuenta"
              className="bg-indigo-600 hover:bg-indigo-800 transition-colors cursor-pointer uppercase font-bold w-full p-3 mt-5 text-white rounded"
            />
          </form>
        </div>

        <nav className="mt-5">
          <Link to="/auth/login" className="text-sm text-slate-500 hover:text-slate-700">
            ¿Ya tienes una cuenta? Inicia sesión
          </Link>
        </nav>
        </>
    )
}
