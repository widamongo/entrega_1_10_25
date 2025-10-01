import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import React from 'react'

export default function Register() {
        let {register, handleSubmit, watch,formState: {errors}} = useForm({ mode: "onChange" });
        let contra = watch("contrasena");
        let navigate = useNavigate()
        let onSubmited = async(data) =>{
        console.log ("datos del formulario");
        console.log (data);
        try{
            let respuesta = await axios.post("http://localhost/loginApi/register", {
                nombre: data.nombre,
                correo: data.correo,
                contrasena: data.contrasena
            })
            alert(respuesta.data.message);
            navigate("/Login");
            console.log("respuesta del servidor");
            console.log(respuesta);
        }catch(error){
                console.log (error);
        }
    }
return (
<>
    <div className="container">
        <div className="row justify-content-center">
            <div className="col-sm-8">
                <h1 className='text-center text-primary my'>formulario de REGISTRO</h1>
            </div>
            <div className="col-sm-8">
                <form onSubmit={handleSubmit(onSubmited)} className='bg-success p-3 rounded-5'> 
                <div className="mb-3">
                    <label className="form-label">nombre de usuario</label>
                    <input type="text" {...register("nombre",{required:true})} className="form-control" />
                    {errors.nombre && <p className='text-danger'>debes escribir un nombre de usuario</p>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input type="email" {...register("correo",{required:true})} className="form-control" />
                    {errors.correo && <p className='text-danger'>debes escribir un correo</p>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" {...register("contrasena",{required:true})} className="form-control" />
                    {errors.contrasena && <p className='text-danger'>la contraseña es obligatoria</p>}
                </div>
                <div className="mb-3">
                    <label className="form-label">confirmar Password</label>
                    <input type="password"
                    {...register("confirmar_contrasena",
                        {required:"por favor digita contraseña",
                            validate: (value) => value == contra || "las contraseñas no coinciden"
                        })
                    
                    } className="form-control"/>
                    {errors.confirmar_contrasena && <p className='text-danger'>{errors.confirmar_contrasena.message}</p>}
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" />
                    <label className="form-check-label" >Check me out</label>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
        </div>
    </div>
</>
  )
}
