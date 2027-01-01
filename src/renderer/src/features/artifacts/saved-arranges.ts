// How the Artifacts page and its folders are arranged, as the last run saved it.

import { ARRANGEMENTS, type ArtifactArrange } from './model'

export interface SavedArtifactsDisplay {
  arrange?: string
  folders?: unknown
  /** An earlier run's grouping and sort. */
  group?: string
  sort?: string
}

const isArrange = (value: unknown): value is ArtifactArrange =>
  ARRANGEMENTS.includes(value as ArtifactArrange)

/** The arrangements saved, or the one an earlier run's grouping and sort come closest to. */
export function savedArranges(saved: SavedArtifactsDisplay | undefined): {
  arrange: ArtifactArrange
  folders: Record<string, ArtifactArrange>
} {
  const { arrange, folders, group, sort } = saved ?? {}
  return {
    arrange: isArrange(arrange)
      ? arrange
      : group === 'project-session'
        ? 'project'
        : sort === 'name'
          ? 'name'
          : 'recent',
    folders:
      typeof folders === 'object' && folders !== null && !Array.isArray(folders)
        ? Object.fromEntries(
            Object.entries(folders).filter((entry): entry is [string, ArtifactArrange] =>
              isArrange(entry[1]),
            ),
          )
        : {},
  }
}
