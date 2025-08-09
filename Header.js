import { MenuIcon } from '@heroicons/react/24/outline'

export default function Header({ onToggle }) {
  return (
    <header className="flex items-center justify-between py-4 px-6 bg-white/60 backdrop-blur rounded-xl shadow-sm">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md hover:bg-gray-100" onClick={onToggle}>
          <MenuIcon className="h-6 w-6 text-gray-700"/>
        </button>
        <div>
          <div className="text-sm text-gray-500">学监委智能学治系统</div>
          <div className="font-semibold text-lg">今日学习总览 · 你的专属仪表盘</div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-500">模式：</div>
        <button className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">专注</button>
        <div className="text-sm text-gray-500">2025-08-09</div>
      </div>
    </header>
  )
}