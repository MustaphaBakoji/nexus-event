"use client"

import { useEffect } from "react"


function Error({ error, reset }: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.log(error)
    }, [error])
    return (
        <div>
            someehting occurred
        </div>
    )
}

export default Error