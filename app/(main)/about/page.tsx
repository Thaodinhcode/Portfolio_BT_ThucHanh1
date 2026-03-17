export default function AboutPage() {
  const skills = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Git"];
  
  return (
    <div className="py-10">
      <h2 className="text-3xl font-bold mb-6">Giới thiệu bản thân mình</h2>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Mình có 2 năm kinh nghiệm lập trình. Thích tìm tòi công nghệ mới và giải quyết các vấn đề logic phức tạp.
      </p>
      
      <h3 className="text-2xl font-semibold mb-4">Kỹ năng</h3>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span key={skill} className="px-4 py-2 bg-gray-200 rounded-lg text-gray-800 font-medium">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}