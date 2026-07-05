import { UserInputContext } from '@/app/_context/UserInputContext'
import Categorylist from '@/app/_shared/Categorylist'
import Image from 'next/image'
import React, { useContext } from 'react'
import { HiPlusCircle } from 'react-icons/hi2'
import { Input } from '@/components/ui/input'

function SelectCategory() {
  const { userCourseInput, setUserCourseInput } = useContext(UserInputContext)
  const isOther = userCourseInput?.category === 'Other'

  const handleCategoryChange = (category) => {
    setUserCourseInput(prev => ({
      ...prev,
      category,
      ...(category !== 'Other' ? { customCategory: '' } : {}),
    }))
  }

  const handleCustomCategoryChange = (e) => {
    setUserCourseInput(prev => ({ ...prev, customCategory: e.target.value }))
  }

  return (
    <div>
      <h2 className="mb-5 text-lg font-medium text-[var(--foreground)]">Select the Course Category</h2>
      <div className="grid grid-cols-3 gap-6">
        {Categorylist.map((item, index) => (
          <div
            key={item.id || index}
            className={`flex cursor-pointer flex-col items-center rounded-xl border p-5 transition-all hover:border-[var(--primary)] hover:bg-[var(--primary)]/10 ${
              userCourseInput?.category === item.name ? "border-[var(--primary)] bg-[var(--primary)]/10" : "border-[var(--border)] bg-[var(--card)]"
            }`}
            onClick={() => handleCategoryChange(item.name)}
          >
            {item.icon ? (
              <Image src={item.icon} width={50} height={50} alt={item.name} />
            ) : (
              <HiPlusCircle className="h-12 w-12 text-[var(--primary)]" aria-hidden />
            )}
            <h2 className="mt-2 text-[var(--foreground)]">{item.name}</h2>
          </div>
        ))}
      </div>
      {isOther && (
        <div className="mt-6">
          <label className="mb-2 block text-sm text-[var(--foreground)]">Specify your category (e.g. Business, Science, Language)</label>
          <Input
            placeholder="Enter category name"
            value={userCourseInput?.customCategory ?? ""}
            onChange={handleCustomCategoryChange}
            className="max-w-md border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
          />
        </div>
      )}
    </div>
  )
}

export default SelectCategory
