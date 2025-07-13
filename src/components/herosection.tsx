import bgImage from "@/assets/bg-test.jpeg";
import img from "@/assets/prayer_person.png";
import { Button } from "@/components/ui/button"
import bgImage2 from "@/assets/bg-test-2.jpeg";
import bgImage3 from "@/assets/bg-test-3.png";
import bgImage4 from "@/assets/27600.jpg";

export default function HeroSection() {
    return (
        <section
            className="relative w-full bg-blue-50 py-36 min-h-[70vh] flex items-center justify-center "
            style={{
                backgroundImage: `url(${bgImage4})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-60 pointer-events-none" />
            {/* <div className="absolute inset-0 top-0">
                <img src={bgImage3} alt="" className="w-full h-full object-cover " />
            </div> */}
            <div className="relative container mx-auto items-center ">
                {/* Left: Content */}
                <div className="flex flex-col  justify-center items-center w-full mx-auto max-w-[600px] text-center ">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 capitalize text-center text-white">
                    "Indeed, prayer prohibits immorality and wrongdoing."
                    </h1>
                    <p className="break-words text-base md:text-lg text-gray-200 mb-4 text-center md:text-left">
                    — Quran 29:45
                    </p>
                    {/* <Button className="mt-2 w-full md:w-auto rounded-sm bg-blue-500 hover:bg-blue-600">
                        discover more
                    </Button> */}
                </div>
                {/* Right: Image */}
                {/* <div className="flex justify-center items-center">
                    <img src={img} alt="Prayer person" className="w-[300px] h-auto" />
                </div> */}
            </div>
        </section>
    );
}

