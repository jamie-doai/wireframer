import { useState } from 'react'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Tabs } from '../../../components/ui/Tabs'
import { Textarea } from '../../../components/ui/Textarea'
import { Select } from '../../../components/ui/Select'
import data from '../data/hilton-brown-swimming.json'

const navProps = {
  logo: 'Hilton Brown Swimming',
  links: [
    { label: 'Dashboard', href: '/hbs/dashboard' },
    { label: 'Settings', href: '/hbs/settings' },
  ],
}

export default function AssessmentSessionPage() {
  const [activeTab, setActiveTab] = useState('stats')

  const video = (data as any).videos[0]
  const teacher = (data as any).teachers.find((t: any) => t.id === video.teacher_id)
  const lessonPlan = (data as any).lesson_plans.find((p: any) => p.video_id === video.id)
  const stats = (data as any).stats.find((s: any) => s.video_id === video.id)
  const notes = (data as any).notes.filter((n: any) => n.assessment_id === 'assessment-1')

  const tabs = [
    { label: 'Stats', value: 'stats' },
    { label: 'Lesson Plan', value: 'lesson-plan' },
    { label: 'Assessment Notes', value: 'notes' },
  ]

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const currentTime = 856
  const totalTime = video.duration

  const filteredNotes = notes

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="mx-auto space-y-6 px-6" style={{ maxWidth: '1680px' }}>
        <div className="flex items-center justify-between">
          <div>
            <Button variant="ghost" size="sm" href="/hbs/video-prep">
              ← Back to Prep
            </Button>
            <h1 className="mt-2 text-2xl font-medium text-gray-800">Assessment Session - {teacher?.name}</h1>
          </div>
          <Button href="/hbs/assessment-report">Finalize Assessment</Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="border border-gray-400 bg-white p-6">
              <div className="aspect-video border border-gray-400 bg-gray-100">
                <img src={video.thumbnail_url} alt="Video player" className="h-full w-full object-cover grayscale" />
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-4">
                  <Button variant="secondary" size="sm">
                    Play
                  </Button>
                  <Button variant="secondary" size="sm">
                    Pause
                  </Button>
                  <div className="flex-1 border-t-2 border-gray-400 relative">
                    <div
                      className="absolute top-0 left-0 h-full border-t-2 border-gray-800"
                      style={{ width: `${(currentTime / totalTime) * 100}%` }}
                    />
                    {notes.map((note: any) => (
                      <div
                        key={note.id}
                        className="absolute top-0 h-2 w-2 -mt-1 rounded-full bg-gray-800"
                        style={{ left: `${(note.timestamp / totalTime) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-800">
                  <span>
                    {formatDuration(currentTime)} / {formatDuration(totalTime)}
                  </span>
                  <Badge variant="outline">Session in progress</Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-gray-400 bg-white">
            <Tabs items={tabs} active={activeTab} onChange={setActiveTab} />

            <div className="p-6">
              {activeTab === 'stats' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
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
                      <div className="font-medium text-gray-800">{stats?.technique_corrections}</div>
                      <div className="text-xs text-gray-800">Corrections</div>
                    </div>
                    <div className="border border-gray-400 bg-gray-100 p-3">
                      <div className="font-medium text-gray-800">{stats?.interaction_time_avg}s</div>
                      <div className="text-xs text-gray-800">Avg Interaction</div>
                    </div>
                    <div className="border border-gray-400 bg-gray-100 p-3">
                      <div className="font-medium text-gray-800">{stats?.students_count}</div>
                      <div className="text-xs text-gray-800">Students</div>
                    </div>
                    <div className="border border-gray-400 bg-gray-100 p-3">
                      <div className="font-medium text-gray-800">{stats?.positive_reinforcements}</div>
                      <div className="text-xs text-gray-800">Positive Reinforcements</div>
                    </div>
                    <div className="border border-gray-400 bg-gray-100 p-3">
                      <div className="font-medium text-gray-800">{stats?.safety_interventions}</div>
                      <div className="text-xs text-gray-800">Safety Interventions</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'lesson-plan' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-800">Activities</h3>
                  <ul className="space-y-3">
                    {lessonPlan?.activities.map((activity: any, idx: number) => (
                      <li
                        key={idx}
                        className="cursor-pointer border border-gray-400 bg-gray-100 p-3 hover:bg-white transition"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-800">{activity.name}</div>
                            <div className="mt-1 text-xs text-gray-800">{activity.description}</div>
                          </div>
                          <Badge variant="pill">
                            {formatDuration(activity.start_time)}
                          </Badge>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-800 mb-1 block">Add Note at Current Timestamp</label>
                      <Textarea name="new_note" label="" placeholder="Enter your observation..." />
                    </div>

                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm">
                        Add Text Note
                      </Button>
                      <Button variant="secondary" size="sm">
                        Record Audio
                      </Button>
                      <Button variant="secondary" size="sm">
                        Record Video
                      </Button>
                    </div>

                    <Select
                      name="note_category"
                      label="Mark as"
                      options={[
                        { label: 'Strength', value: 'strength' },
                        { label: 'Needs Improvement', value: 'improvement' },
                        { label: 'Neutral', value: 'neutral' },
                      ]}
                    />
                  </div>

                  <div className="border-t border-gray-400 pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-gray-800">Session Notes</h3>
                      <Select
                        name="filter"
                        label=""
                        options={[
                          { label: 'All', value: 'all' },
                          { label: 'Strengths', value: 'strength' },
                          { label: 'Improvements', value: 'improvement' },
                        ]}
                      />
                    </div>

                    <ul className="space-y-3">
                      {filteredNotes.map((note: any) => (
                        <li key={note.id} className="border border-gray-400 bg-gray-100 p-3">
                          <div className="flex items-start gap-2">
                            <Badge variant="outline">{formatDuration(note.timestamp)}</Badge>
                            <div className="flex-1">
                              <div className="text-sm text-gray-800">{note.content}</div>
                              <div className="mt-2 flex gap-2">
                                {note.category === 'strength' && (
                                  <Badge variant="pill">
                                    Strength
                                  </Badge>
                                )}
                                {note.category === 'improvement' && (
                                  <Badge variant="pill">
                                    Improvement
                                  </Badge>
                                )}
                                {note.type === 'audio' && <Badge variant="outline">Audio</Badge>}
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </LayoutFull>
  )
}
