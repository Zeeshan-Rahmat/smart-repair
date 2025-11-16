import { type JSX } from 'react'

interface LoadingProps {
    children?: JSX.Element;
    isLoading?: boolean;
}

const Loading = ({ children, isLoading = false }: LoadingProps) => {
    return (
        <div className="bg-card w-full max-w-md overflow-hidden rounded-sm">
            <div className="relative h-1 bg-primary overflow-hidden">
                {isLoading && (
                    <span className="absolute inset-y-0 left-0 w-1/2 bg-primary-light animate-slideIn"></span>
                )}
            </div>

            {children ? children : <div className="text-xl">No Children</div>}
        </div>
    )
}

export default Loading