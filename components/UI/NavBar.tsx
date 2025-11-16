import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const NavBar = () => {
    return (


        <header>
            <nav>
                <Link href={"/"} className='logo'>
                    <Image src={"/icons/logo.svg"} alt='logo' width={24} height={24} />
                    <p>exus</p>
                </Link>
                <ul>
                    <Link href={"/"}>Home</Link>
                    <Link href={"/events"}>events</Link>
                    <Link href={"/create"}> create events</Link>
                </ul>
            </nav>


        </header>

    )
}

export default NavBar