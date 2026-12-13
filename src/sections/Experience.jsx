import SectionHeading from '../components/SectionHeading.jsx'
import Timeline from '../components/Timeline.jsx'
import { useContent } from '../hooks/useLanguage.js'

// Experience: entries as a timeline (see Timeline.jsx).
function Experience() {
  const { experience } = useContent()
  return (
    <Timeline
      heading={<SectionHeading>{experience.title}</SectionHeading>}
      entries={experience.entries}
    />
  )
}

export default Experience
