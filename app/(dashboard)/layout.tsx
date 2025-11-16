import { error } from "console"


function layout({ children }: { children: React.ReactNode }) {
    throw error(
        'á horrific errror generated  by me to scare me '
    )
    return (
        <div className=' text-green-400'>
            <h1 className=" text-5xl ">layout for dashboard  users only</h1>
            {children}
        </div>
    )
}

export default layout