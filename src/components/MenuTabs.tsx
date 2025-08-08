'use client'

import { useState } from 'react'
import { foodMenu, wineMenu } from '@/data/menu'
import { MenuItem, WineItem } from '@/types'

type MenuTab = 'food' | 'wine'

interface MenuTabsProps {
  className?: string
}

export default function MenuTabs({ className = '' }: MenuTabsProps) {
  const [activeTab, setActiveTab] = useState<MenuTab>('food')

  const renderFoodMenu = () => {
    const groupedItems = foodMenu.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    }, {} as Record<string, MenuItem[]>)

    const categoryTitles = {
      'small-plates': 'Small Plates',
      'big-plates': 'Big Plates',
      'sweets': 'Sweets'
    }

    return (
      <div className="space-y-12">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-2xl font-bold mb-6">
              {categoryTitles[category as keyof typeof categoryTitles]}
            </h3>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      {item.dietary && item.dietary.includes('v') && (
                        <span className="text-green-600 text-sm">(v)</span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                  <div className="ml-4 font-bold">
                    {item.price}
                    {item.category === 'small-plates' && item.price <= 100 && (
                      <span className="text-sm font-normal"> ea</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        <div className="text-sm text-gray-600 border-t pt-4">
          <p>All prices are quoted in &#39;000 VND, and are subject to 5% service charge and 8% VAT.</p>
          <p>Please inform the team of any dietaries or allergies before ordering.</p>
        </div>
      </div>
    )
  }

  const renderWineMenu = () => {
    const groupedWines = wineMenu.reduce((acc, wine) => {
      if (!acc[wine.category]) {
        acc[wine.category] = []
      }
      acc[wine.category].push(wine)
      return acc
    }, {} as Record<string, WineItem[]>)

    const categoryTitles = {
      'by-glass': 'By the Glass',
      'bubbles': 'Bubbles',
      'white': 'White',
      'red': 'Red',
      'skin-contact': 'Skin Contact'
    }

    return (
      <div className="space-y-12">
        {Object.entries(groupedWines).map(([category, wines]) => (
          <div key={category}>
            <h3 className="text-2xl font-bold mb-6">
              {categoryTitles[category as keyof typeof categoryTitles]}
            </h3>
            <div className="space-y-4">
              {wines.map((wine) => (
                <div key={wine.id} className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{wine.name}</h4>
                    <p className="text-gray-600 text-sm">
                      {wine.grape} {wine.vintage}
                    </p>
                  </div>
                  <div className="ml-4 text-right">
                    {wine.glassPrice && (
                      <div className="font-bold">{wine.glassPrice}</div>
                    )}
                    <div className="font-bold">{wine.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        <div className="text-sm text-gray-600 border-t pt-4">
          <p>All prices are quoted in &#39;000 VND, and are subject to 5% service charge and 8% VAT.</p>
          <p>Please inform the team of any dietaries or allergies before ordering.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      {/* Tab Navigation */}
      <div className="flex space-x-8 border-b border-gray-200 mb-8">
        <button
          className={`pb-4 px-2 font-semibold transition-colors ${
            activeTab === 'food'
              ? 'border-b-2 border-primary-green text-primary-green'
              : 'text-gray-600 hover:text-gray-900'
          }`}
          onClick={() => setActiveTab('food')}
          aria-selected={activeTab === 'food'}
          role="tab"
        >
          Food
        </button>
        <button
          className={`pb-4 px-2 font-semibold transition-colors ${
            activeTab === 'wine'
              ? 'border-b-2 border-primary-green text-primary-green'
              : 'text-gray-600 hover:text-gray-900'
          }`}
          onClick={() => setActiveTab('wine')}
          aria-selected={activeTab === 'wine'}
          role="tab"
        >
          Wine
        </button>
      </div>

      {/* Tab Content */}
      <div role="tabpanel">
        {activeTab === 'food' ? renderFoodMenu() : renderWineMenu()}
      </div>
    </div>
  )
}