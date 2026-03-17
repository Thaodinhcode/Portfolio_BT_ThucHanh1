import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-6xl font-bold text-red-500">404</h2>
      <p className="text-xl mt-4">Trang bạn đang lỗi rồi.</p>
      <Link href="/" className="mt-6 text-blue-600 hover:underline">Quay lại trang chủ</Link>
    </div>
  );
}