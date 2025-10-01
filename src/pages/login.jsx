import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login({onLogin}) {
    let {register, handleSubmit, formState: {errors}} = useForm();
    let navigate = useNavigate();
    let onSubmited = async(data) =>{
        console.log ("datos del formulario");
        console.log (data);
        try{
            let respuesta = await axios.post("http://localhost/loginApi/login", data)
            alert("bienvenido " +respuesta.data.nombre )
            onLogin(respuesta.data.nombre);
            navigate("/Dashboard");
            console.log("respuesta del servidor");
            console.log(respuesta);
        }catch(error){
                console.log (error);
                alert("usuario o contraseña incorrecta" + error.response.data.message)
        }
    }
return (
<>
    <div className="container">
        <div className="row justify-content-center">
            <div className="col-sm-8">
                <h1 className='text-center text-primary my-4'>formulario de ingreso</h1>
            </div>
            <div className="col-sm-8">
                <form onSubmit={handleSubmit(onSubmited)} className='bg-success p-3 rounded-5'> 
                <div className="mb-3">
                    <label  className="form-label">Email address</label>
                    <input type="email" {...register("correo",{required:true})} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                    {errors.correo && <p>debes escribir un correo</p>}
                </div>
                <div className="mb-3">
                    <label  className="form-label">Password</label>
                    <input type="password" {...register("contrasena",{required:true})} className="form-control" id="exampleInputPassword1"/>
                    {errors.contrasena && <p className='text-danger'>la contraseña es obligatoria</p>}
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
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
