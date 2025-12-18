import Image from 'next/image';
import img from "@/public/projectImages/DandG.png";

interface ProjectProp{
    projectId: number;
    projectName: string;
    projectTitle: string;
    projectDescription: string;
    projectDetails: string;
    projectTools: string[];
    keyFeatures: string[];
    projectThumbnail: string;
    projectLink: string;
    projectGithub: string;
}
interface ProCardProps {
    data: ProjectProp;
}

export default function Card({data}: ProCardProps) {
    return <div className="flex flex-col items-start justify-start gap-1 w-45 bg-purple-400 rounded-sm pb-1.5">
                    <Image src={`/projectImages/${data.projectThumbnail}`} width={150} height={200} alt="stack images" className="object-cover w-50 h-40 rounded-t-sm"/>
                    <div className='px-1 flex flex-col items-start justify-start gap-2'>
                        <p className='text-sm font-semibold'>{data.projectName}</p>
                        <p className='text-[0.5rem] text-wrap text-start'>{data.projectDetails}</p>
                        <div className='flex items-center justify-start gap-3'>
                            <p className='text-[0.6rem] font-semibold border border-neutral-800 px-0.5'>Link</p>
                            <p className='text-[0.6rem] font-semibold border border-neutral-800 px-0.5'>Github</p>
                        </div>
                    </div>
                </div>
};
