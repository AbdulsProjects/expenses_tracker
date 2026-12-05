import CredentialsInput from "@/components/CredentialsInput";
import { Head, Link, router } from "@inertiajs/react";
import { ChangeEvent, SubmitEvent, useState } from "react";

export default function Login () {
    
    const [formData, setFormData] = useState({username: '', password: ''});

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => setFormData(prevState => ({...prevState, [e.target.name]: e.target.value}));

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        router.post('user/login', formData);
    }

    return (
        <>
            <Head title="Login" />
            <div className="h-screen w-screen flex justify-center items-center bg-gray-100">
                <div className="flex flex-col bg-white shadow-2xl p-5 rounded-md">
                    <form className="flex flex-col" onSubmit={handleSubmit}>
                        <span className="font-bold text-2xl pb-5">Sign In</span>
                        <label htmlFor="login-username">USERNAME</label>
                        <CredentialsInput id="login-username" value={formData.username} name="username" type="text" placeholder="Username" onChange={handleChange} />
                        <label className="pt-3" htmlFor="login-password">PASSWORD</label>
                        <CredentialsInput id="login-password" value={formData.password} name="password" type="password" placeholder="Password" onChange={handleChange} />
                        <button className="bg-blue-500 text-white rounded-4xl h-8 mt-4 hover:bg-blue-800 cursor-pointer">Sign In</button>
                        <span className='text-xs pt-1 text-center'>Don't have an account?<Link href='/register' className='hover:underline text-blue-600 hover:text-blue-400 pl-2'>Create an account</Link></span>
                    </form>
                </div>
            </div>
        </>
     );
}
 