import { react, useState } from "react";
import Container from "../components/Container";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";

export default function Login() {
    const [loginData,setLoginData] = useState([])
    const [input,setInput] = useState({
        emailAddress:"",
        password:""
    })
   
    
    const navigate= useNavigate();
    const handleSubmit = (e)=>{
        e.preventDefault()
        setLoginData((prev)=>[...prev,input])
        navigate("/profile");
    }
    const handleChange = (e)=>{
        const {name,value} = e.target
        setInput({...input,[name]:value})
    }
    return (
        <>
            <Container className="py-12 px-4">
                <section>
                    <h1 className="text-[2.8rem] font-[500] leading-[3.2rem]">Signin to your PopX account</h1>
                    <p className="text-[1.8rem] text-[var(--para-color)] mt-6 mb-12">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
                    <form onSubmit={handleSubmit}>
                       <Input label="Email Address" name="emailAddress" required type="email" value={input.emailAddress} handleChange={handleChange} />

                       <Input label="Password" name="password" required={true} type="password" value={input.password} handleChange={handleChange} />

                        <button className={`bg-[#CBCBCB] text-[#fff] py-4 rounded-md px-2 text-center text-[1.6rem] w-full cursor-pointer ${input.emailAddress && input.password ? "bg-[var(--btn-primary-color)] hover:bg-[var(--hover-primary-btn)] transition-all duration-200 ease-in":"" }`} type="submit">Login</button>

                    </form>

                </section>
            </Container>
        </>
    )
}