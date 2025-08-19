import React from "react";

interface InputProps{
    name?: string;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type: "text" | "number" | "email" ;
    value: string | number;
}
const Input: React.FC<InputProps> = ({
    name, className, onChange, type, value
}) => {
  return <div>
    <input type={type} name= {name} className={`px-2 py-1 ${className}`} onChange={onChange} value={value}/>
  </div>;
};

export default Input;
