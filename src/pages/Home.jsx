import Container from "../components/Container";
// import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";

export default function Home(){
   
    return (
        <div>
        <Container className="flex flex-col justify-end px-4 py-12">
            <main>
                <section>
                    <div>
                        <h1 className="text-[2.8rem] text-[var(--main-heading-color)] font-[500]">Welcome to PopX</h1>
                        <p className="text-[1.8rem] text-[var(--para-color)]">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
                    </div>
                    <div className="flex flex-col gap-4 mt-6">
                        <Link to="/register" className="bg-[var(--btn-primary-color)] text-[var(--white-color)] py-4 rounded-md px-2 text-center text-[1.6rem] hover:bg-[var(--hover-primary-btn)] transition-all duration-200 ease-in">Create Account</Link>
                        <Link to="/Login" className="bg-[var(--btn-secondary-color)] text-[var(--main-heading-color)] py-4 rounded-md px-2 text-center text-[1.6rem] hover:bg-[var(--hover-secondary-btn)] transition-all duration-200 ease-in">Already Registered? Login</Link>
                    </div>
                </section>
            </main>

        </Container>
        </div>
    )
  }