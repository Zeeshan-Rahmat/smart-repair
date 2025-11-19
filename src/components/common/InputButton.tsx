interface ButtonType {
    type: "submit" | "reset" | "button" | undefined,
    text: string
}

const InputButton = ({ type, text }: ButtonType) => {
    return (
        <button
            type={type}
            className="w-full bg-primary text-white text-lg font-semibold rounded-sm p-2"
        >
            {text}
        </button>
    )
}

export default InputButton