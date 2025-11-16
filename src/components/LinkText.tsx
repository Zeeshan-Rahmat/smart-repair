import { Link } from "react-router"

interface LinkTextProps {
    to: string;
    text: string;
}

const LinkText = ({ to, text }: LinkTextProps) => {
    return (
        <Link to={to} className="underline text-primary">{text}</Link>
    )
}

export default LinkText