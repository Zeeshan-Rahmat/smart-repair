import type { JSX } from "react";

interface CategoryListProps {
    title: string;
    children: JSX.Element | JSX.Element[];
}

const CategoryList = ({ title, children }: CategoryListProps) => {
    return (
        <div className="space-y-2">
            <p className="px-2 text-sm text-gray-500 font-semibold">{title}</p>
            <ul className="flex flex-col gap-1">
                {children}
            </ul>
        </div>
    )
}

export default CategoryList;