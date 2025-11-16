"use client"

import Image from "next/image"

const ExploreBtn = () => {
    return (

        <button type="button" className=" mt-7 mx-auto " id="explore-btn">
            <a href="#events">  explore events
                <Image src={"icons/arrow-down.svg"} alt="down" width={24} height={24} /></a>


        </button>

    )
}

export default ExploreBtn