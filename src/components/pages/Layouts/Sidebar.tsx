import { Plus } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="w-64 bg-black text-gray-200 p-4 flex flex-col gap-6 h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Моя медиатека</h1>
        <Plus size={18} className="cursor-pointer hover:text-white" />
      </div>

      <div className="space-y-3 overflow-y-auto flex-1">
        {["Taylor Swift", "Jah Khalib", "Xcho", "HammAli & Navai", "Navai", "MACAN", "Баста", "Гио Пика"].map(
          (artist, i) => (
            <div
              key={i}
              className="flex items-center gap-3 hover:bg-neutral-800 p-2 rounded-lg cursor-pointer transition"
            >
              <img
                src={`https://api.dicebear.com/9.x/personas/svg?seed=${artist}`}
                alt={artist}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold text-white">{artist}</p>
                <p className="text-xs text-gray-400">Исполнитель</p>
              </div>
            </div>
          )
        )}
      </div>
    </aside>
  )
}
