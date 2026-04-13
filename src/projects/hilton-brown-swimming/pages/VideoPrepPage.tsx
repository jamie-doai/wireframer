import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Textarea } from '../../../components/ui/Textarea'
import data from '../data/hilton-brown-swimming.json'

const navProps = {
  logo: 'Hilton Brown Swimming',
  links: [
    { label: 'Dashboard', href: '/hbs/dashboard' },
    { label: 'Settings', href: '/hbs/settings' },
  ],
}

export default function VideoPrepPage() {
  const video = (data as any).videos[0]
  const teacher = (data as any).teachers.find((t: any) => t.id === video.teacher_id)
  const site = (data as any).sites.find((s: any) => s.id === video.site_id)
  const swimGroup = (data as any).swim_groups.find((g: any) => g.id === video.swim_group_id)
  const lessonPlan = (data as any).lesson_plans.find((p: any) => p.video_id === video.id)
  const stats = (data as any).stats.find((s: any) => s.video_id === video.id)

  const keyMoments = [
    { time: '2:25', description: 'Excellent breathing technique demonstration' },
    { time: '7:12', description: 'Extended transition time - students waiting' },
    { time: '14:16', description: 'Strong individual feedback to student' },
    { time: '20:45', description: 'Safety intervention - good positioning' },
    { time: '31:16', description: 'Backstroke positioning could be improved' },
  ]

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="mx-auto space-y-8 px-6" style={{ maxWidth: '1680px' }}>
        <div className="flex items-center justify-between">
          <div>
            <Button variant="ghost" size="sm" href="/hbs/dashboard">
              ← Back to Dashboard
            </Button>
            <h1 className="mt-2 text-2xl font-medium text-gray-800">Video Prep - {teacher?.name}</h1>
            <p className="mt-1 text-sm text-gray-800">Review AI analysis before conducting the assessment session</p>
          </div>
          <Button href="/hbs/assessment-session">Start Assessment Session</Button>
        </div>

        <div className="flex flex-wrap gap-3">
          <Badge variant="pill">Teacher: {teacher?.name}</Badge>
          <Badge variant="pill">Date: {video.lesson_date}</Badge>
          <Badge variant="pill">Site: {site?.name}</Badge>
          <Badge variant="pill">
            Group: {swimGroup?.name} ({swimGroup?.level})
          </Badge>
          <Badge variant="pill">Duration: {formatDuration(video.duration)}</Badge>
        </div>

        <div className="space-y-6">
          <div className="border border-gray-400 bg-white p-6">
            <h2 className="text-xl font-medium text-gray-800">Prep Notes</h2>
            <p className="mt-1 text-xs text-gray-800">Add any notes before the assessment session</p>
            <div className="mt-4">
              <Textarea name="prep_notes" label="" placeholder="Add your prep notes here..." />
            </div>
          </div>

          <div className="border border-gray-400 bg-white p-6">
            <h2 className="text-xl font-medium text-gray-800">AI-Generated Stats</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.swim_time_percent}%</div>
                <div className="mt-1 text-xs text-gray-800">Swim Time</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.talking_time_percent}%</div>
                <div className="mt-1 text-xs text-gray-800">Talking Time</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.laps_total}</div>
                <div className="mt-1 text-xs text-gray-800">Total Laps</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.interaction_time_avg}s</div>
                <div className="mt-1 text-xs text-gray-800">Avg Interaction Time</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.students_count}</div>
                <div className="mt-1 text-xs text-gray-800">Students</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.technique_corrections}</div>
                <div className="mt-1 text-xs text-gray-800">Technique Corrections</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.positive_reinforcements}</div>
                <div className="mt-1 text-xs text-gray-800">Positive Reinforcements</div>
              </div>
              <div className="border border-gray-400 bg-gray-100 p-4">
                <div className="text-2xl font-medium text-gray-800">{stats?.safety_interventions}</div>
                <div className="mt-1 text-xs text-gray-800">Safety Interventions</div>
              </div>
            </div>
          </div>

          <div className="border border-gray-400 bg-white p-6">
            <h2 className="text-xl font-medium text-gray-800">AI-Flagged Key Moments</h2>
            <ul className="mt-4 space-y-3">
              {keyMoments.map((moment, idx) => (
                <li key={idx} className="flex gap-3 border-b border-gray-400 pb-3 last:border-b-0">
                  <Badge variant="outline">{moment.time}</Badge>
                  <span className="text-sm text-gray-800">{moment.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-400 bg-white p-6">
            <h2 className="text-xl font-medium text-gray-800">Generated Lesson Plan</h2>
            <ul className="mt-4 space-y-4">
              {lessonPlan?.activities.map((activity: any, idx: number) => (
                <li key={idx} className="border-b border-gray-400 pb-4 last:border-b-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium text-gray-800">{activity.name}</div>
                      <div className="mt-1 text-xs text-gray-800">{activity.description}</div>
                    </div>
                    <Badge variant="pill">
                      {formatDuration(activity.start_time)} - {formatDuration(activity.end_time)}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </LayoutFull>
  )
}
