import ProjectCard from '@/components/ProjectCard';

const projects = [
  { 
    title: 'Web Quiz Tiếng Anh',   
    description: 'Ứng dụng làm flashcard TA, trả lời các câu hỏi trắc nghiệm sinh động.', 
    tech: 'HTML, CSS, JS',
    image: 'https://raw.githubusercontent.com/Thaodinhcode/Kho--nh-trang-web/refs/heads/main/%E1%BA%A2nh%20quiz%20TA.png',
    link: 'https://thaodinhcode.github.io/web-quiz-TA/' 
  },
  { 
    title: 'Web bán đồ ăn vặt',  
    description: 'Trang bán đồ ăn vặt giá rẻ với đầy đủ giỏ hàng và thanh toán.', 
    tech: 'HTML, CSS, JS',
    image: 'https://raw.githubusercontent.com/Thaodinhcode/Kho--nh-trang-web/refs/heads/main/%E1%BA%A2nh%20minh%20ch%E1%BB%A9ng%20web%20%C4%91%E1%BB%93%20%C4%83n%20v%E1%BA%B7t.png',
    link: 'https://thaodinhcode.github.io/ThaoFood_web/'
  },
  { 
    title: 'Thiết kế Zing MP3', 
    description: 'Sử dụng Figma để thiết kế giao diện nghe nhạc hiện đại, tối ưu UI/UX.', 
    tech: 'Figma',
    image: 'https://raw.githubusercontent.com/Thaodinhcode/Kho--nh-trang-web/refs/heads/main/%E1%BA%A2nh%20figma.png',
    link: 'https://www.figma.com/design/VA4KQYEyzH0NjE2eR9j5XT/Web-nh%E1%BA%A1c-gi%E1%BB%91ng-zing.mp3?node-id=0-1&p=f&t=O1D7DsCaGPer8CIR-0'
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 border-l-4 border-blue-600 pl-4">
        Dự án của mình
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((item, index) => (
          <ProjectCard 
            key={index} 
            title={item.title}
            description={item.description}
            tech={item.tech}
            image={item.image}
            link={item.link}
          />
        ))}
      </div>
    </div>
  );
}