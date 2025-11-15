import { MdEmail } from "react-icons/md";
import { useState, type JSX } from "react"
import { RiInputMethodFill, RiLockPasswordFill } from "react-icons/ri";
import { IoLocation, IoPerson } from "react-icons/io5";
import { FaShop } from "react-icons/fa6";

interface InputBoxType {
    icon: string,
    placeholder: string,
    value: string,
    type: string,
    id: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function iconReturner(icon: string, isFocused: boolean): JSX.Element {

    const sizeClass = "size-5";

    switch (icon) {
        case "email":
            return <MdEmail className={`${sizeClass} ${isFocused ? "text-blue-400" : "text-gray-400 "}`} />;

        case "password":
            return <RiLockPasswordFill className={`${sizeClass} ${isFocused ? "text-blue-400" : "text-gray-400 "}`} />

        case "person":
            return <IoPerson className={`${sizeClass} ${isFocused ? "text-blue-400" : "text-gray-400 "}`} />

        case "shop":
            return <FaShop className={`${sizeClass} ${isFocused ? "text-blue-400" : "text-gray-400 "}`} />

        case "address":
            return <IoLocation className={`${sizeClass} ${isFocused ? "text-blue-400" : "text-gray-400 "}`} />

        default:
            return <RiInputMethodFill className={`${sizeClass} ${isFocused ? "text-blue-400" : "text-gray-400 "}`} />;
    }
}

const InputBox = ({ icon, placeholder, value, type, id, onChange }: InputBoxType) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className={`flex items-center gap-2 w-full border rounded-sm px-2 py-2 ${isFocused ? "border-blue-400" : "border-gray-400 "}`}>
            {iconReturner(icon, isFocused)}
            <input
                id={id}
                placeholder={placeholder}
                type={type}
                value={value}
                onChange={onChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full outline-none ml-2"
                required
            />
        </div>
    )
}

export default InputBox