import type { MenuItem } from '@/app/lib/menuData'

interface MenuSectionProps {
  title: string
  titleIt?: string
  items: MenuItem[]
}

const TAG_STYLES: Record<string, string> = {
  GF: 'bg-green-100 text-green-800',
  V:  'bg-emerald-100 text-emerald-800',
  VG: 'bg-teal-100 text-teal-800',
}

export default function MenuSection({ title, titleIt, items }: MenuSectionProps) {
  return (
    <div className="mb-10">
      <div className="border-b-2 border-accent-gold pb-2 mb-5">
        {titleIt && (
          <p className="font-playfair text-xl font-bold italic text-text-dark leading-tight">{titleIt}</p>
        )}
        <p className="font-lato text-xs text-text-muted font-semibold tracking-widest uppercase mt-0.5">{title}</p>
      </div>

      <div>
        {items.map((item) => (
          <div key={item.name} className="flex items-start justify-between gap-4 py-3.5 border-b border-gray-100 last:border-0">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <p className="font-playfair font-semibold text-text-dark">{item.name}</p>
                {item.tags?.map((tag) => (
                  <span key={tag} className={`font-lato text-[10px] font-bold px-1.5 py-0.5 rounded ${TAG_STYLES[tag]}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="font-lato text-xs text-text-muted leading-relaxed">{item.description}</p>
            </div>
            <span className="font-lato font-bold text-accent-gold text-sm shrink-0 tabular-nums pt-0.5">
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
