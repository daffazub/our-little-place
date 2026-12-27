interface AvatarOption {
  name: string
  url: string
}

export const AVATAR_GROUPS: {
  id: 'male' | 'female'
  label: string
  avatars: AvatarOption[]
}[] = [
  {
    id: 'male',
    label: 'Laki-laki',
    avatars: [
      { name: 'Felix', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix&backgroundColor=0f766e' },
      { name: 'Max', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Max&backgroundColor=e11d48' },
      { name: 'Aria', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aria&backgroundColor=0f766e' },
      { name: 'Kai', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kai&backgroundColor=b45309' },
      { name: 'Finn', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Finn&backgroundColor=65a30d' },
      { name: 'Star', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Star&backgroundColor=0f766e' },
    ],
  },
  {
    id: 'female',
    label: 'Perempuan',
    avatars: [
      { name: 'Lily', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Lily&backgroundColor=b45309' },
      { name: 'Nova', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nova&backgroundColor=65a30d' },
      { name: 'Luna', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Luna&backgroundColor=57534e' },
      { name: 'Zoe', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Zoe&backgroundColor=e11d48' },
      { name: 'Sky', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sky&backgroundColor=57534e' },
      { name: 'Jade', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jade&backgroundColor=0f766e' },
    ],
  },
]

export const AVATAR_OPTIONS = AVATAR_GROUPS.flatMap((group) => group.avatars)
