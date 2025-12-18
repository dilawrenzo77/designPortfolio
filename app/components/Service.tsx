import { IoCodeSlash } from "react-icons/io5";
import { IoIosSettings } from "react-icons/io";

export default function Service() {
    return <div className="px-6 flex flex-col items-center justify-center gap-2">
        <p className="text-sm">My services</p>
        <p className="text-2xl font-bold">What I'M <br />Offering</p>

        <div>
            <div className="flex items-center justify-center gap-7 w-full bg-teal-500">
                    <div className="w-fit p-7 bg-black/60 backdrop-blur-lg rounded-sm">
                        <div className="flex flex-col items-center justify-center gap-1">
                            <IoCodeSlash size={30}/>
                            <p className="text-md font-semibold">FrontEnd</p>
                            <p className="text-sm">Lorem ipsum dolor sit amet consectetur <br />adipisicing elit. Odit, ad.</p>
                        </div>
                    </div>
                    <div className="w-fit p-7 bg-black/60 backdrop-blur-lg rounded-sm">
                        <div className="flex flex-col items-center justify-center gap-1">
                            <IoIosSettings size={30}/>
                            <p className="text-md font-semibold">BackEnd</p>
                            <p className="text-sm">Lorem ipsum dolor sit amet consectetur <br />adipisicing elit. Odit, ad.</p>
                        </div>
                    </div>
            </div>
        </div>
    </div>
};
