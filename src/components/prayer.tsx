import LiveClock from "./ui/realtime";
// import bg from "../assets/bg-test-5.jpg";
import bg from "../assets/bg-remove-1.png";
import bg2 from "../assets/bg-remove-2.png";
import bg3 from "../assets/prayer_person.png";


export default function Prayer({ data, nextPrayer }: { data: any, nextPrayer: any }) {
    const date = new Date();
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    return (
        <div className=" bg-[#FAF7F3] min-h-[70vh] flex items-center justify-center" id="prayer-times relative" >
            {/* <div className="absolute right-0 md:right-10  overflow-hidden">
                <img src={bg3} alt="" className=" " />
            </div> */}
            <div className="absolute left-0 md:left-10 overflow-hidden">
                <img src={bg2} alt="" className="" />
            </div>
            <div className="container mx-auto px-2">
                <div className="relative rounded-2xl md:p-12 p-4">
                    <div className="">
                        <div className="text-center my-6">
                            <h1 className="text-3xl font-bold text-[#4A9782]">
                                {/* BaitulMukarram */} Prayer Times
                            </h1>
                            {/* <div className="flex flex-col md:flex-row gap-2 justify-center items-center ">
                                <span className="text-2xl font-mono text-black">
                                    <LiveClock />
                                </span>
                            </div> */}
                            <p className="text-black text-lg font-semibold">
                                {date.getDate()} {months[date.getMonth()]} {date.getFullYear()}
                            </p>
                        </div>

                        {/* Prayer Cards */}
                        <div className="flex flex-wrap gap-8 justify-center">
                            {data.map((prayer: any) => (
                                <div
                                    key={prayer.name}
                                    className="flex flex-col gap-2 rounded-2xl p-6 min-w-[150px] bg-slate-800/90 shadow-xl border border-white/10 items-center"
                                    style={{
                                        backgroundColor: prayer.name === nextPrayer ? "#DCC5B2" : "#D9A299",
                                    }}
                                >
                                    <h2 className="text-lg font-bold text-black tracking-wide">{prayer.name}</h2>
                                    <div className="w-full h-[2px] rounded-full bg-black " />
                                    <span className="text-2xl font-bold text-black">{prayer.adhan}</span>
                                    <span className="font-medium text-sm text-black">
                                        Iqamah: <span className="font-semibold">{prayer.iqamah}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
