import { HeroCard } from "./HeroCard";
import img from "@/assets/prayer_person.png";
import { Button } from "@/components/ui/button"

export default function HeroSection() {
    return (
        <section className="w-full bg-blue-50  py-12">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3  items-center">
                {/* Left: Content */}
                <div className="flex flex-col md:col-span-2 justify-end items-center md:items-start max-w-full md:max-w-[600px] w-full mx-auto">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 capitalize text-center md:text-left"> 
                        "We indeed belong to Allah and indeed to Him we will return"
                    </h1>
                    <p className="break-words text-base md:text-lg text-gray-700 mb-4 text-center md:text-left">
                        Each Rak'at that the believer performs in Jama'at is better than offering one hundred thousand dinars in charity to the poor.
                    </p>
                    <Button className="mt-2 w-full md:w-auto rounded-sm bg-blue-500 hover:bg-blue-600">
                        discover more
                    </Button>
                </div>
                {/* Right: Image */}
                <div className="flex justify-center items-center">
                    <img src={img} alt="Prayer person" className="w-[300px] h-auto" />
                </div>
            </div>
        </section>
    );
}
