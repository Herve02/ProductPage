import React from "react";

interface BtnProps{
    label: string;
    onClick?:()=>void;
    type?: "submit" | "button" | "reset";
    className: string
}
const Button: React.FC<BtnProps> = (
    {
        label, 
        onClick, 
        type = "button", 
        className= "btn"
    }
) => {

  return (
  <button type={type} onClick={onClick} className={`${className}`}>
    {label}
  </button>
  )
};

export default Button;
