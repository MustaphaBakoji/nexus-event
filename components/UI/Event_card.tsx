import React from 'react'
import { EventType } from '@/.next/types/constantTypes'
import Link from 'next/link'
import Image from 'next/image'
type Props = EventType
const Event_card = ({ time, slug, image, title, location, date }: Props) => {
    return (
        <Link href={title} id='event-card'>
            <Image src={image} width={410} height={300} className='poster' alt={title} />
            <div className=' flex gap-2 '>
                <Image src={'/icons/pin.svg'} width={14} height={14} alt='location' /> <p>{location}</p>

            </div>
            <p className="title">{title}</p>

            <div className="datetime">
                <div className=' flex gap-2 '>
                    <Image src={'/icons/calendar.svg'} width={14} height={14} alt='date' /> <p>{date}</p>

                </div>
                <div className=' flex gap-2 '>
                    <Image src={'/icons/clock.svg'} width={14} height={14} alt='time' /> <p>{time}</p>

                </div>

            </div>

        </Link>
    )
}

export default Event_card