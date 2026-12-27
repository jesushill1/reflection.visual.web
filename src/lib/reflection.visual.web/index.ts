import type { App, Plugin } from 'vue'
import RvButton from './components/RvButton.vue'
import RvInput from './components/RvInput.vue'
import RvSwitch from './components/RvSwitch.vue'
import RvSlider from './components/RvSlider.vue'
import RvCheckbox from './components/RvCheckbox.vue'
import RvRadio from './components/RvRadio.vue'
import RvSelect from './components/RvSelect.vue'
import RvRating from './components/RvRating.vue'
import RvBadge from './components/RvBadge.vue'
import RvAvatar from './components/RvAvatar.vue'
import RvChip from './components/RvChip.vue'
import RvLinearProgress from './components/RvLinearProgress.vue'
import RvTabs from './components/RvTabs.vue'
import RvBreadcrumbs from './components/RvBreadcrumbs.vue'
import RvPagination from './components/RvPagination.vue'
import RvTree from './components/RvTree.vue'
import RvCard from './components/RvCard.vue'
import RvTable from './components/RvTable.vue'
import RvExpansionItem from './components/RvExpansionItem.vue'
import RvSeparator from './components/RvSeparator.vue'
import RvDialog from './components/RvDialog.vue'
import RvBanner from './components/RvBanner.vue'
import RvSpinner from './components/RvSpinner.vue'
import RvSkeleton from './components/RvSkeleton.vue'
import RvIcon from './components/RvIcon.vue'
import RvButtonGroup from './components/RvButtonGroup.vue'
import RvSplitButton from './components/RvSplitButton.vue'
import RvLink from './components/RvLink.vue'
import RvCombobox from './components/RvCombobox.vue'
import RvColor from './components/RvColor.vue'
import RvDate from './components/RvDate.vue'
import RvTime from './components/RvTime.vue'
import RvUploader from './components/RvUploader.vue'
import { defineAsyncComponent } from 'vue'
import RvMenu from './components/RvMenu.vue'
import RvPopupMenu from './components/RvPopupMenu.vue'
import RvRadialGauge from './components/RvRadialGauge.vue'
import RvCircularGauge from './components/RvCircularGauge.vue'
import RvLinearGauge from './components/RvLinearGauge.vue'
import RvVariable from './components/RvVariable.vue'
import RvParameter from './components/RvParameter.vue'
import RvProgress from './components/RvProgress.vue'
import RvStepper from './components/RvStepper.vue'
import RvRelationMap from './components/RvRelationMap.vue'
import RvTimeline from './components/RvTimeline.vue'
import RvSplit from './components/RvSplit.vue'
import RvList from './components/RvList.vue'
import RvListItem from './components/RvListItem.vue'
import RvNavbar from './components/RvNavbar.vue'
import RvToolbar from './components/RvToolbar.vue'
const RvRichTextEditor = defineAsyncComponent(() => import('./components/RvRichTextEditor.vue'))
export * from './theme'
const components = {
  RvIcon,
  RvButtonGroup,
  RvSplitButton,
  RvLink,
  RvCombobox,
  RvColor,
  RvDate,
  RvTime,
  RvUploader,
  RvRichTextEditor,
  RvMenu,
  RvPopupMenu,
  RvProgress,
  RvRadialGauge,
  RvCircularGauge,
  RvLinearGauge,
  RvVariable,
  RvParameter,
  RvStepper,
  RvRelationMap,
  RvTimeline,
  RvSplit,
  RvList,
  RvListItem,
  RvNavbar,
  RvToolbar,
  RvButton,
  RvInput,
  RvSwitch,
  RvSlider,
  RvCheckbox,
  RvRadio,
  RvSelect,
  RvRating,
  RvBadge,
  RvAvatar,
  RvChip,
  RvLinearProgress,
  RvTabs,
  RvBreadcrumbs,
  RvPagination,
  RvTree,
  RvCard,
  RvTable,
  RvExpansionItem,
  RvSeparator,
  RvDialog,
  RvBanner,
  RvSpinner,
  RvSkeleton,
}
export const ReflectionVisual: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) app.component(name, component)
  },
}
export {
  RvIcon,
  RvButtonGroup,
  RvSplitButton,
  RvLink,
  RvCombobox,
  RvColor,
  RvDate,
  RvTime,
  RvUploader,
  RvRichTextEditor,
  RvMenu,
  RvPopupMenu,
  RvProgress,
  RvRadialGauge,
  RvCircularGauge,
  RvLinearGauge,
  RvVariable,
  RvParameter,
  RvStepper,
  RvRelationMap,
  RvTimeline,
  RvSplit,
  RvList,
  RvListItem,
  RvNavbar,
  RvToolbar,
  RvButton,
  RvInput,
  RvSwitch,
  RvSlider,
  RvCheckbox,
  RvRadio,
  RvSelect,
  RvRating,
  RvBadge,
  RvAvatar,
  RvChip,
  RvLinearProgress,
  RvTabs,
  RvBreadcrumbs,
  RvPagination,
  RvTree,
  RvCard,
  RvTable,
  RvExpansionItem,
  RvSeparator,
  RvDialog,
  RvBanner,
  RvSpinner,
  RvSkeleton,
}
export type * from './types'
