import CredentialsInput from "@/components/CredentialsInput";
import { Head } from "@inertiajs/react";

export default function Register () {
    
    return (
        <>
            <Head title="Register" />
            <div className="h-screen w-screen flex justify-center items-center bg-gray-100">
                <div className="flex flex-col bg-white shadow-2xl p-5 rounded-md">
                    <span className="font-bold text-2xl pb-5">Create Account</span>
                    <form className="flex flex-col" action="">
                        <label htmlFor="login-username">USERNAME</label>
                        <CredentialsInput id="register-username" type="text" placeholder="Username" />
                        <label className="pt-3" htmlFor="login-password">PASSWORD</label>
                        <CredentialsInput id="register-password" type="password" placeholder="Password" />
                        <label className="pt-3" htmlFor="login-confirm-password">CONFIRM PASSWORD</label>
                        <CredentialsInput id="register-confirm-password" type="password" placeholder="Confirm Password" />
                        <button className="bg-blue-500 text-white rounded-4xl h-8 mt-4 hover:bg-blue-800 cursor-pointer">Register</button>
                        <span className='text-xs pt-1 text-center'>Already have an account?<a href='/login' className='hover:underline text-blue-600 hover:text-blue-400 pl-2'>Login</a></span>
                    </form>
                </div>
            </div>
        </>
     );
}
 