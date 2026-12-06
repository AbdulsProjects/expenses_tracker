import { DetailedHTMLProps, InputHTMLAttributes } from "react";

export default function CredentialsInput (props: Omit<DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, 'className'>) {
    return <input className="bg-gray-100 rounded-4xl h-8 px-4" {...props} autoComplete="off" />;
}
 