import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-32 h-32 bg-gray-300 rounded-full mb-6 overflow-hidden">
        <img src="https://avatars.githubusercontent.com/u/187254390?v=4" alt="Avatar" className="w-full h-full object-cover" />
      </div>
      <h1 className="text-5xl font-extrabold mb-4">Xin chào, Mình Là Đình Thảo</h1>
      <p className="text-xl text-gray-600 max-w-2xl mb-8">
        LÀM BÀI TẬP THỰC HÀNH Next.js - Portfolio cá nhân
      </p>
      <div className="flex gap-4">
        <Link href="/projects" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
          Xem dự án
        </Link>
        <Link href="/contact" className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition">
          Liên hệ
        </Link>
      </div>
    </div>
  );
}