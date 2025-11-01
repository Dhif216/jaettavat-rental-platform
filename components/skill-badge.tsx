interface SkillBadgeProps {
  name: string
  level?: number
}

export function SkillBadge({ name, level }: SkillBadgeProps) {
  return (
    <div className="group relative">
      <div className="px-6 py-3 rounded-xl bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 border border-zinc-200 dark:border-zinc-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-700">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {name}
        </span>
      </div>
      {level && (
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${
                  i < level ? 'bg-purple-500' : 'bg-zinc-300 dark:bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
