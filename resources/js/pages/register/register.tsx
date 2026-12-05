import CredentialsInput from "@/components/CredentialsInput";
import { Head, Link, router } from "@inertiajs/react";
import { ChangeEvent, SubmitEvent, useState } from "react";

export default function Register () {
    
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => setFormData(prevState => ({...prevState, [e.target.name]: e.target.value}));

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert('Passwords must match');
            return;
        }
        
        router.post('user/register', {username: formData.username, password: formData.password});
    };

    return (
        <>
            <Head title="Register" />
            <div className="h-screen w-screen flex justify-center items-center bg-gray-100">
                <div className="flex flex-col bg-white shadow-2xl p-5 rounded-md">
                    <span className="font-bold text-2xl pb-5">Create Account</span>
                    <form className="flex flex-col" onSubmit={handleSubmit}>
                        <label htmlFor="login-username">USERNAME</label>
                        <CredentialsInput id="register-username" value={formData.username} name="username" type="text" placeholder="Username" onChange={handleChange} />
                        <label className="pt-3" htmlFor="login-password">PASSWORD</label>
                        <CredentialsInput id="register-password" value={formData.password} name="password" type="password" placeholder="Password" onChange={handleChange} />
                        <label className="pt-3" htmlFor="login-confirm-password">CONFIRM PASSWORD</label>
                        <CredentialsInput id="register-confirm-password" value={formData.confirmPassword} name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />
                        <button className="bg-blue-500 text-white rounded-4xl h-8 mt-4 hover:bg-blue-800 cursor-pointer">Register</button>
                        <span className='text-xs pt-1 text-center'>Already have an account?<Link href='/login' className='hover:underline text-blue-600 hover:text-blue-400 pl-2'>Login</Link></span>
                    </form>
                </div>
            </div>
        </>
     );
}
 