export default function Container({ children, className=""}) {
    return <div className={`max-w-[375px] w-full bg-[#F7F8F9] min-h-screen mx-auto ${className} shadow-2xl`}>{children}</div>;
}