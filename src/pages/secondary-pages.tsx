import FeedbackPage from './FeedbackPage'
import MorePage from './MorePage'
import type { FeedbackContext } from '../../shared/feedback'
import type { Page } from '../types/Page'

type Props = {
  page: 'more' | 'feedback'
  context: FeedbackContext
  onBack: () => void
  onNavigate: (page: Page) => void
  onFeedback: () => void
}
export default function SecondaryPages(props: Props) {
  return props.page === 'feedback'
    ? <FeedbackPage context={props.context} onBack={props.onBack} />
    : <MorePage onBack={props.onBack} onNavigate={props.onNavigate} onFeedback={props.onFeedback} />
}
