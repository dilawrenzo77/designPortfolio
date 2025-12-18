import Card from '../components/Card';
import Project from '../../lib/web2Projects';

export default function Projects() {
    return <>
        <div className='px-4 flex flex-col items-center justify-start gap-10'>
            <p className='text-2xl font-semibold'>My Projects</p>
            <div className='grid grid-cols-3 gap-15'>
                {Project.map((project, i) => (
                    <Card  key={i} data={project}/>
                ))}
            </div>
        </div>
    </>
};
