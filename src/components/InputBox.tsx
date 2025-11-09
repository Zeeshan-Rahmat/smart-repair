interface InputBoxType {
    placeholder: string,
    value: string,
    type: string,
    id: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const InputBox = ({ placeholder, value, type, id, onChange }: InputBoxType) => {
    return (
        <input
            id={id}
            placeholder={placeholder}
            type={type}
            value={value}
            onChange={onChange}
            className="w-full border rounded-sm px-2 py-2"
            required
        />
    )
}

export default InputBox