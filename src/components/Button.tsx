interface ButtonType {
    type: "submit" | "reset" | "button" | undefined,
    text: string
}

const Button = ({ type, text }: ButtonType) => {
    return (
        <button
            type={type}
            className="w-full bg-blue-400 text-white text-lg font-semibold rounded-sm p-1"
        >
            {text}
        </button>
    )
}

export default Button