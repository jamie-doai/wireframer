import { useState } from 'react'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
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

export default function AssessmentReportPage() {
  const [activeTab, setActiveTab] = useState('assessment')

  const video = (data as any).videos[0]
  const teacher = (data as any).teachers.find((t: any) => t.id === video.teacher_id)
  const site = (data as any).sites.find((s: any) => s.id === video.site_id)
  const swimGroup = (data as any).swim_groups.find((g: any) => g.id === video.swim_group_id)
  const stats = (data as any).stats.find((s: any) => s.video_id === video.id)
  const notes = (data as any).notes.filter((n: any) => n.assessment_id === 'assessment-1')

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const strengthNotes = notes.filter((n: any) => n.category === 'strength')
  const improvementNotes = notes.filter((n: any) => n.category === 'improvement')

  const tabs = [
    { label: 'Assessment', value: 'assessment' },
    { label: 'Details', value: 'details' },
  ]

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="mx-auto space-y-8 px-6" style={{ maxWidth: '1680px' }}>
        <div className="flex items-center justify-between">
          <div>
            <Button variant="ghost" size="sm" href="/hbs/assessment-session">
              ← Back to Session
            </Button>
            <h1 className="mt-2 text-2xl font-medium text-gray-800">Assessment Report</h1>
            <p className="mt-1 text-sm text-gray-800">Finalize and submit the assessment for {teacher?.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm" href="/hbs/assessment-session">
              Back to Edit
            </Button>
            <Button variant="secondary" size="sm" href="/hbs/dashboard">
              Mark as Complete
            </Button>
            <Button href="/hbs/dashboard">Send to Assessor</Button>
          </div>
        </div>

        <Tabs items={tabs} active={activeTab} onChange={setActiveTab} />

        {activeTab === 'assessment' && (
          <div className="space-y-6">
            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">2 Strengths</h2>
              <p className="text-xs text-gray-800 mt-1">Review and edit the top 2 strengths from the session</p>
              <div className="mt-4 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-sm font-medium text-gray-800">Strength 1</label>
                    <span className="text-xs text-gray-800">(Edit)</span>
                  </div>
                  <input
                    name="strength_1"
                    type="text"
                    defaultValue={
                      strengthNotes[0]
                        ? `${strengthNotes[0].content} (${formatDuration(strengthNotes[0].timestamp)})`
                        : ''
                    }
                    placeholder="e.g., Excellent use of clear, concise instructions (2:25)"
                    className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-sm font-medium text-gray-800">Strength 2</label>
                    <span className="text-xs text-gray-800">(Edit)</span>
                  </div>
                  <input
                    name="strength_2"
                    type="text"
                    defaultValue={
                      strengthNotes[1]
                        ? `${strengthNotes[1].content} (${formatDuration(strengthNotes[1].timestamp)})`
                        : ''
                    }
                    placeholder="e.g., Strong individual attention (14:16)"
                    className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>

              <details className="mt-4 border-t border-gray-400 pt-4">
                <summary className="cursor-pointer text-sm font-medium text-gray-800">
                  View notes marked as strengths ({strengthNotes.length})
                </summary>
                <ul className="mt-3 space-y-2">
                  {strengthNotes.map((note: any) => (
                    <li key={note.id} className="flex gap-2 text-sm">
                      <Badge variant="outline">{formatDuration(note.timestamp)}</Badge>
                      <span className="text-gray-800">{note.content}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">2 Areas for Improvement</h2>
              <p className="text-xs text-gray-800 mt-1">Review and edit the top 2 areas for improvement</p>
              <div className="mt-4 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-sm font-medium text-gray-800">Improvement 1</label>
                    <span className="text-xs text-gray-800">(Edit)</span>
                  </div>
                  <input
                    name="improvement_1"
                    type="text"
                    defaultValue={
                      improvementNotes[0]
                        ? `${improvementNotes[0].content} (${formatDuration(improvementNotes[0].timestamp)})`
                        : ''
                    }
                    placeholder="e.g., Extended transition time (7:12)"
                    className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-sm font-medium text-gray-800">Improvement 2</label>
                    <span className="text-xs text-gray-800">(Edit)</span>
                  </div>
                  <input
                    name="improvement_2"
                    type="text"
                    defaultValue={
                      improvementNotes[1]
                        ? `${improvementNotes[1].content} (${formatDuration(improvementNotes[1].timestamp)})`
                        : ''
                    }
                    placeholder="e.g., Backstroke positioning could be improved (31:16)"
                    className="w-full border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>

              <details className="mt-4 border-t border-gray-400 pt-4">
                <summary className="cursor-pointer text-sm font-medium text-gray-800">
                  View notes marked as improvements ({improvementNotes.length})
                </summary>
                <ul className="mt-3 space-y-2">
                  {improvementNotes.map((note: any) => (
                    <li key={note.id} className="flex gap-2 text-sm">
                      <Badge variant="outline">{formatDuration(note.timestamp)}</Badge>
                      <span className="text-gray-800">{note.content}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-xl font-medium text-gray-800">Final Notes</h2>
              <p className="text-xs text-gray-800 mt-1">Add any overall summary or context</p>
              <div className="mt-4">
                <Textarea
                  name="final_notes"
                  label=""
                  placeholder="e.g., Overall strong session. Main focus for next assessment: work on maximizing active swim time..."
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="grid gap-8 xl:grid-cols-3">
            <div className="xl:col-span-2 space-y-6">
              <div className="border border-gray-400 bg-white p-6">
                <h2 className="text-xl font-medium text-gray-800">Teacher Information</h2>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-gray-800">Teacher</dt>
                    <dd className="mt-1 font-medium text-gray-800">{teacher?.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Lesson Date</dt>
                    <dd className="mt-1 font-medium text-gray-800">{video.lesson_date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-800">Site</dt>
                    <dd className="mt-1 font-medium text-gray-800">{site?.name}</dd>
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
                <h2 className="text-xl font-medium text-gray-800">Video Summary</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="aspect-video border border-gray-400 bg-gray-100">
                    <img src={video.thumbnail_url} alt="Video thumbnail" className="h-full w-full object-cover grayscale" />
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-800">Duration:</span>{' '}
                      <span className="font-medium text-gray-800">{formatDuration(video.duration)}</span>
                    </div>
                    <div>
                      <span className="text-gray-800">Swim Time:</span>{' '}
                      <span className="font-medium text-gray-800">{stats?.swim_time_percent}%</span>
                    </div>
                    <div>
                      <span className="text-gray-800">Total Laps:</span>{' '}
                      <span className="font-medium text-gray-800">{stats?.laps_total}</span>
                    </div>
                    <div>
                      <span className="text-gray-800">Students:</span>{' '}
                      <span className="font-medium text-gray-800">{stats?.students_count}</span>
                    </div>
                    <div>
                      <span className="text-gray-800">Technique Corrections:</span>{' '}
                      <span className="font-medium text-gray-800">{stats?.technique_corrections}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
            <div className="border border-gray-400 bg-gray-100 p-6">
              <h2 className="text-lg font-medium text-gray-800">AI-Generated Stats</h2>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Swim Time:</span>
                  <span className="font-medium text-gray-800">{stats?.swim_time_percent}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Talking Time:</span>
                  <span className="font-medium text-gray-800">{stats?.talking_time_percent}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Total Laps:</span>
                  <span className="font-medium text-gray-800">{stats?.laps_total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Avg Interaction:</span>
                  <span className="font-medium text-gray-800">{stats?.interaction_time_avg}s</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Students:</span>
                  <span className="font-medium text-gray-800">{stats?.students_count}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Corrections:</span>
                  <span className="font-medium text-gray-800">{stats?.technique_corrections}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-800">Positive Reinforcements:</span>
                  <span className="font-medium text-gray-800">{stats?.positive_reinforcements}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-lg font-medium text-gray-800">All Session Notes</h2>
              <p className="text-xs text-gray-800 mt-1">{notes.length} total notes captured</p>
              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-medium text-gray-800">View all notes</summary>
                <ul className="mt-3 space-y-2 max-h-64 overflow-y-auto">
                  {notes.map((note: any) => (
                    <li key={note.id} className="border-b border-gray-400 pb-2 last:border-b-0">
                      <div className="flex gap-2">
                        <Badge variant="outline">{formatDuration(note.timestamp)}</Badge>
                        <span className="text-xs text-gray-800">{note.content}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </details>
            </div>

            <div className="border border-gray-400 bg-white p-6">
              <h2 className="text-lg font-medium text-gray-800">Session Recordings</h2>
              <p className="text-xs text-gray-800 mt-1">Audio/video captured during session</p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between border border-gray-400 bg-gray-100 p-2">
                  <span className="text-xs text-gray-800">Audio note - 20:40</span>
                  <Button variant="secondary" size="sm">
                    Play
                  </Button>
                </div>
              </div>
            </div>
          </div>
          </div>
        )}

      </div>
    </LayoutFull>
  )
}
