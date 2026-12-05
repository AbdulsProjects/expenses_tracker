import { DetailedHTMLProps, InputHTMLAttributes } from "react";

export default function CredentialsInput (props: Omit<DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, 'className' | 'type'>) {
    return <input className="bg-gray-100 rounded-4xl h-6 w-45 px-4" type="date" {...props} />;
}
 