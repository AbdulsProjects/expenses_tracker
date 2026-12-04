import CredentialsInput from "@/components/CredentialsInput";
import { Head } from "@inertiajs/react";

export default function Login () {
    
    return (
        <>
            <Head title="Login" />
            <div className="h-screen w-screen flex justify-center items-center bg-gray-100">
                <div className="flex flex-col bg-white shadow-2xl p-5 rounded-md">
                    <form className="flex flex-col" action="">
                        <span className="font-bold text-2xl pb-5">Sign In</span>
                        <label htmlFor="login-username">USERNAME</label>
                        <CredentialsInput id="login-username" type="text" placeholder="Username" />
                        <label className="pt-3" htmlFor="login-password">PASSWORD</label>
                        <CredentialsInput id="login-password" type="password" placeholder="Password" />
                        <button className="bg-blue-500 text-white rounded-4xl h-8 mt-4 hover:bg-blue-800 cursor-pointer">Sign In</button>
                        <span className='text-xs pt-1 text-center'>Don't have an account?<a href='/register' className='hover:underline text-blue-600 hover:text-blue-400 pl-2'>Create an account</a></span>
                    </form>
                </div>
            </div>
        </>
     );
}
 