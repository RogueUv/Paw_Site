import type { VisualId } from '../../data/products'
import { DuoBundleView, StationAngleView, StationTopView } from './StationVisuals'
import {
  PawRotateVisual,
  ScentHuntVisual,
  SlideSolveVisual,
  SnackPouchVisual,
  SpareTrayVisual,
  TreatEscapeVisual,
} from './SceneVisuals'

interface ProductVisualProps {
  id: VisualId
  className?: string
  title?: string
}

export function ProductVisual({ id, className, title }: ProductVisualProps) {
  switch (id) {
    case 'station-top':
      return <StationTopView className={className} title={title} />
    case 'station-angle':
      return <StationAngleView className={className} title={title} />
    case 'activity-scent':
      return <ScentHuntVisual className={className} title={title} />
    case 'activity-rotate':
      return <PawRotateVisual className={className} title={title} />
    case 'activity-slide':
      return <SlideSolveVisual className={className} title={title} />
    case 'activity-treat':
      return <TreatEscapeVisual className={className} title={title} />
    case 'snack-pouch':
      return <SnackPouchVisual className={className} title={title} />
    case 'spare-tray':
      return <SpareTrayVisual className={className} title={title} />
    case 'duo-bundle':
      return <DuoBundleView className={className} title={title} />
    default:
      return <StationTopView className={className} title={title} />
  }
}
