import Link from 'next/link';

interface ProjectProps {
  title: string;
  description: string;
  tech: string;
  image: string;
  link: string;
}

export default function ProjectCard({ title, description, tech, image, link }: ProjectProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200 flex flex-col h-full">
      <div className="h-48 w-full overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded w-fit mb-3">
          {tech}
        </span>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>
        
        <Link 
          href={link}
          className="inline-block bg-gray-900 text-white text-center py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Xem chi tiết →
        </Link>
      </div>
    </div>
  );
}