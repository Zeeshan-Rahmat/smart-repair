interface DetailsCardProps {
    text: string;
    numbers: number;
}

const DetailsCard = ({ text, numbers }: DetailsCardProps) => {
    const num = numbers < 10 ? "0" + numbers : numbers;
    return (
        <div className="p-5 text-center flex flex-col gap-1 items-center justify-center bg-card rounded-sm shadow-md">
            <p className="text-4xl font-bold">{num}</p>
            <p className="text-lg">{text}</p>
        </div>
    )
}

export default DetailsCard