'use client';
import Image from "next/image";
const BxploreBtn = () => {
    return (
        <button type="button" id="explore" className="mt-7 mx-auto rounded-full border-2 border-white px-8 py-3.5 w-full sm:w-auto flex justify-center" onClick={() => console.log("hello")} >
            <a href="#events" className="flex w-full items-center justify-center gap-5 text-center">Explore Events
                <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24} className="w-6 h-6" />

            </a>
        </button>
    )
}

export default BxploreBtn