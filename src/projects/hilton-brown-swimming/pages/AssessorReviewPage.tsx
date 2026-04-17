import { useState } from 'react'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import { Button } from '../../../components/ui/Button'
import { Badge } from '../../../components/ui/Badge'
import { Tabs } from '../../../components/ui/Tabs'
import { Textarea } from '../../../components/ui/Textarea'
import data from '../data/hilton-brown-swimming.json'

const navProps = {
  logo: 'Hilton Brown Swimming',
  links: [
    { label: 'Dashboard', href: '/hbs/dashboard' },
    { label: 'Settings', href: '/hbs/settings' },
  ],
}

export default function AssessorReviewPage() {
  const [activeTab, setActiveTab] = useState('assessment')

  const assessment = (data as any).assessments[0]
  const video = (data as any).videos.find((v: any) => v.id === assessment.video_id)
  const teacher = (data as any).teachers.find((t: any) => t.id === assessment.teacher_id)
  const site = (data as any).sites.find((s: any) => s.id === video?.site_id)
  const swimGroup = (data as any).swim_groups.find((g: any) => g.id === video?.swim_group_id)
  const stats = (data as any).stats.find((s: any) => s.video_id === video?.id)
  const notes = (data as any).notes.filter((n: any) => n.assessment_id === assessment.id)

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const tabs = [
    { label: 'Assessment', value: 'assessment' },
    { label: 'Details', value: 'details' },
  ]

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="mx-auto space-y-8 px-6" style={{ maxWidth: '1680px' }}>
        <div className="flex items-center justify-between">
          <div>
            <Button variant="ghost" size="sm" href="/hbs/dashboard">
              ← Back to Dashboard
            </Button>
            <h1 className="mt-2 text-2xl font-medium text-gray-800">Review Assessment</h1>
            <p className="mt-1 text-sm text-gray-800">
              Assessment by {assessment.assessor_name} for {teacher?.name}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm">Request Changes</Button>
            <Button href="/hbs/dashboard">Approve Assessment</Button>
          </div>
        </div>

        <Tabs items={tabs} active={activeTab} onChange={setActiveTab} />

        {activeTab === 'assessment' && (
          <div className="space-y-6">
            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">2 Strengths</h2>
              <ul className="mt-4 space-y-3">
                {assessment.strengths.map((strength: string, idx: number) => (
                  <li key={idx} className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gray-400 bg-gray-100 text-xs font-medium text-gray-800">
                      {idx + 1}
                    </div>
                    <p className="text-sm text-gray-800">{strength}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">2 Areas for Improvement</h2>
              <ul className="mt-4 space-y-3">
                {assessment.improvements.map((improvement: string, idx: number) => (
                  <li key={idx} className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gray-400 bg-gray-100 text-xs font-medium text-gray-800">
                      {idx + 1}
                    </div>
                    <p className="text-sm text-gray-800">{improvement}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">Final Notes</h2>
              <p className="mt-4 text-sm text-gray-800">{assessment.final_notes}</p>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">Assessor Feedback</h2>
              <p className="text-xs text-gray-800 mt-1">Add your comments or approval notes</p>
              <div className="mt-4">
                <Textarea
                  name="assessor_notes"
                  label=""
                  placeholder="Add your feedback here... (optional if approving, required if requesting changes)"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="grid gap-8 xl:grid-cols-3">
            <div className="xl:col-span-2 space-y-6">
              <div className="border border-gray-400 bg-white p-6">
                <h2 className="text-xl font-medium text-gray-800">Assessment Metadata</h2>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-gray-800">Teacher</dt>
                    <dd className="mt-1 font-medium text-gray-800">{teacher?.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Assessor</dt>
                    <dd className="mt-1 font-medium text-gray-800">{assessment.assessor_name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Date Submitted</dt>
                    <dd className="mt-1 font-medium text-gray-800">{assessment.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Site</dt>
                    <dd className="mt-1 font-medium text-gray-800">{site?.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Lesson Date</dt>
                    <dd className="mt-1 font-medium text-gray-800">{video?.lesson_date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Group</dt>
                    <dd className="mt-1 font-medium text-gray-800">
                      {swimGroup?.name} ({swimGroup?.level})
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-gray-400 bg-white p-6">
                <h2 className="text-xl font-medium text-gray-800">Video & Stats</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="aspect-video border border-gray-400 bg-gray-100">
                    <img src={video?.thumbnail_url} alt="Video thumbnail" className="h-full w-full object-cover grayscale" />
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="border border-gray-400 bg-gray-100 p-3">
                        <div className="font-medium text-gray-800">{stats?.swim_time_percent}%</div>
                        <div className="text-xs text-gray-800">Swim Time</div>
                      </div>
                      <div className="border border-gray-400 bg-gray-100 p-3">
                        <div className="font-medium text-gray-800">{stats?.talking_time_percent}%</div>
                        <div className="text-xs text-gray-800">Talking Time</div>
                      </div>
                      <div className="border border-gray-400 bg-gray-100 p-3">
                        <div className="font-medium text-gray-800">{stats?.laps_total}</div>
                        <div className="text-xs text-gray-800">Total Laps</div>
                      </div>
                      <div className="border border-gray-400 bg-gray-100 p-3">
                        <div className="font-medium text-gray-800">{stats?.students_count}</div>
                        <div className="text-xs text-gray-800">Students</div>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" href="/hbs/assessment-session">
                      Watch Video with Notes
                    </Button>
                  </div>
                </div>
              </div>

              <div className="border border-gray-400 bg-white p-6">
                <h2 className="text-xl font-medium text-gray-800">All Session Notes</h2>
                <p className="text-xs text-gray-800 mt-1">{notes.length} timestamped notes from the assessment session</p>
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium text-gray-800">View all notes</summary>
                  <ul className="mt-3 space-y-2 max-h-64 overflow-y-auto">
                    {notes.map((note: any) => (
                      <li key={note.id} className="border-b border-gray-400 pb-3 last:border-b-0">
                        <div className="flex gap-2">
                          <Badge variant="outline">{formatDuration(note.timestamp)}</Badge>
                          <div className="flex-1">
                            <p className="text-xs text-gray-800">{note.content}</p>
                            {note.category !== 'neutral' && (
                              <Badge variant="pill">
                                {note.category}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>

            <div className="space-y-6">
            <div className="border border-gray-400 bg-gray-100 p-6">
              <h2 className="text-lg font-medium text-gray-800">Quick Stats Reference</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-800">Swim Time:</span>
                  <span className="font-medium text-gray-800">{stats?.swim_time_percent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Talking Time:</span>
                  <span className="font-medium text-gray-800">{stats?.talking_time_percent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Total Laps:</span>
                  <span className="font-medium text-gray-800">{stats?.laps_total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Interaction Time:</span>
                  <span className="font-medium text-gray-800">{stats?.interaction_time_avg}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Students:</span>
                  <span className="font-medium text-gray-800">{stats?.students_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Corrections:</span>
                  <span className="font-medium text-gray-800">{stats?.technique_corrections}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Reinforcements:</span>
                  <span className="font-medium text-gray-800">{stats?.positive_reinforcements}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-800">Safety Interventions:</span>
                  <span className="font-medium text-gray-800">{stats?.safety_interventions}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-lg font-medium text-gray-800">Assessment Quality</h2>
              <p className="text-xs text-gray-800 mt-1">Internal review checklist</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span className="text-gray-800">2 specific strengths identified</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span className="text-gray-800">2 actionable improvements noted</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span className="text-gray-800">Final notes provide context</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span className="text-gray-800">Session notes support conclusions</span>
                </li>
              </ul>
            </div>
          </div>
          </div>
        )}

      </div>
    </LayoutFull>
  )
}
