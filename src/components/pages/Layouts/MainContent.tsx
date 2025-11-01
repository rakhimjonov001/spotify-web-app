import { MixSection } from "@/components/ui/MixSection";


export default function MainContent() {
  return (
    <main className="flex-1 bg-gradient-to-b from-neutral-900 to-black p-6 overflow-y-auto">
      <div className="space-y-10">
        <MixSection title="Только для тебя, Abdullo Raximjonov" />
        <MixSection title="Твои лучшие миксы" />
      </div>
    </main>
  )
}
