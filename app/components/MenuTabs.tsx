'use client'

import { useState } from 'react'
import MenuSection from '@/app/components/MenuSection'
import {
  LUNCH_ANTIPASTI,
  LUNCH_PRIMI,
  LUNCH_SECONDI,
  DINNER_ANTIPASTI_EXTRA,
  DINNER_SECONDI_EXTRA,
  DOLCI,
  IL_CAFFE,
  VINI,
  CANADIAN_CLASSICS,
} from '@/app/lib/menuData'

type Tab = 'pranzo' | 'cena'

export default function MenuTabs() {
  const [activeTab, setActiveTab] = useState<Tab>('pranzo')

  return (
    <div>
      {/* Tab toggle */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl max-w-xs mx-auto mb-12">
        {(['pranzo', 'cena'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold font-lato transition-all duration-200 ${
              activeTab === tab
                ? 'bg-primary-green text-white shadow-sm'
                : 'text-text-muted hover:text-text-dark'
            }`}
          >
            {tab === 'pranzo' ? 'Pranzo / Lunch' : 'Cena / Dinner'}
          </button>
        ))}
      </div>

      {/* Menu content */}
      {activeTab === 'pranzo' ? (
        <div>
          <MenuSection titleIt="Antipasti" title="Starters" items={LUNCH_ANTIPASTI} />
          <MenuSection titleIt="Primi Piatti" title="Pasta & Risotto" items={LUNCH_PRIMI} />
          <MenuSection titleIt="Secondi" title="Mains" items={LUNCH_SECONDI} />
          <MenuSection titleIt="Classici Canadesi" title="Canadian Classics" items={CANADIAN_CLASSICS} />
        </div>
      ) : (
        <div>
          <p className="font-lato text-xs text-text-muted italic mb-6">
            The dinner menu includes everything from our lunch menu plus the following additions:
          </p>
          <MenuSection titleIt="Antipasti Aggiuntivi" title="Additional Starters" items={DINNER_ANTIPASTI_EXTRA} />
          <MenuSection titleIt="Primi Piatti" title="Pasta & Risotto" items={LUNCH_PRIMI} />
          <MenuSection titleIt="Secondi" title="Mains" items={[...LUNCH_SECONDI, ...DINNER_SECONDI_EXTRA]} />
          <MenuSection titleIt="Dolci" title="Desserts" items={DOLCI} />
          <MenuSection titleIt="Il Caffè" title="Coffee" items={IL_CAFFE} />
          <MenuSection titleIt="Vini" title="Wines" items={VINI} />
          <MenuSection titleIt="Classici Canadesi" title="Canadian Classics" items={CANADIAN_CLASSICS} />
        </div>
      )}
    </div>
  )
}
