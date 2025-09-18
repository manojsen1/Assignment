import { useState } from "react";
import Container from "../components/Container";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [formData, setFormData] = useState({
        fullName: "",
        number: "",
        email: "",
        password: "",
        companyName: "",
        agency: ""
    })



    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })

    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("form submitted:", formData);

        navigate("/profile", { state: formData })
    }



    return (
        <Container className="px-4">
            <section>
                <form onSubmit={handleSubmit} className="min-h-screen flex flex-col justify-between py-8">
                    <div>
                        <h1 className="text-[2.8rem] mb-8 leading-[3.2rem]">Create your PopX account</h1>
                        <Input required={true} label="Full Name" type="text" name="fullName" value={formData.fullName} handleChange={handleChange}></Input>
                        <Input required={true} label="Phone number" type="number" name="number" value={formData.number} handleChange={handleChange}></Input>
                        <Input required={true} label="Email address" type="email" name="email" value={formData.email} handleChange={handleChange}></Input>
                        <Input required={true} label="Password" type="password" name="password" value={formData.password} handleChange={handleChange}></Input>
                        <Input required={false} label="Company name" type="text" name="companyName" value={formData.companyName} handleChange={handleChange}></Input>
                        <div>
                            <label className="text-[1.3rem]" htmlFor="">Are you an Agency?<span className="text-[red]">*</span></label>
                            <div className="flex gap-5 text-[1.4rem]">
                                {["Yes", "No"].map((opt, id) =>
                                    <label className="flex gap-2" key={opt} htmlFor={id}>
                                        <input id={id} type="radio" name="agency" value={opt} checked={formData.agency === opt} onChange={handleChange} required />{opt}
                                    </label>
                                )}
                            </div>
                        </div>
                    </div>
                    <button className="bg-[var(--btn-primary-color)] cursor-pointer text-[var(--white-color)] py-4 rounded-md px-2 text-center text-[1.6rem] hover:bg-[var(--hover-primary-btn)] transition-all duration-200 ease-in">
                        Create Account
                    </button>
                </form>
            </section>
        </Container>
    )
}