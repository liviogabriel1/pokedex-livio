export const padId = (id: number) => `#${String(id).padStart(4, '0')}`

export const extractIdFromUrl = (url: string): number => {
  const m = url.match(/\/(\d+)\/?$/)
  return m ? Number(m[1]) : 0
}

export const officialArtwork = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

export const formatName = (name: string) => name.replace(/-/g, ' ')

export const formatHeight = (dm: number) => `${(dm / 10).toFixed(1)} m`
export const formatWeight = (hg: number) => `${(hg / 10).toFixed(1)} kg`

export const cleanFlavorText = (text: string) => text.replace(/\f|\n/g, ' ')
