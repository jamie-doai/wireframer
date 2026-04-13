import { useState } from 'react'
import type { JSX } from 'react'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import { SectionStats } from '../../../components/variants/section/SectionStats'
import { TableA } from '../../../components/variants/table/TableA'
import { Button } from '../../../components/ui/Button'
import { Toggle } from '../../../components/ui/Toggle'
import data from '../data/hilton-brown-swimming.json'
import type { TableColumn } from '../../../components/ui/types'

const navProps = {
  logo: 'Hilton Brown Swimming',
  links: [
    { label: 'Dashboard', href: '/hbs/dashboard' },
    { label: 'Settings', href: '/hbs/settings' },
  ],
}

type VideoRow = {
  teacher: string
  date: string
  site: string
  status: string
  action: JSX.Element
}

type AssessmentRow = {
  teacher: string
  assessor: string
  date: string
  site: string
  action: JSX.Element
}

export default function DashboardPage() {
  const [view, setView] = useState<'manager' | 'assessor'>('manager')

  const videos = (data as any).videos || []
  const teachers = (data as any).teachers || []
  const sites = (data as any).sites || []
  const assessments = (data as any).assessments || []

  const managerStats = [
    { title: 'Pending Review', value: videos.filter((v: any) => v.status === 'ready').length },
    { title: 'In Progress', value: videos.filter((v: any) => v.status === 'processing').length },
    { title: 'Completed This Month', value: videos.filter((v: any) => v.status === 'completed').length },
  ]

  const assessorStats = [
    { title: 'Pending Reviews', value: assessments.filter((a: any) => a.status === 'pending_review').length },
    { title: 'Sites Covered', value: new Set(videos.map((v: any) => v.site_id)).size },
  ]

  const videoColumns: TableColumn<VideoRow>[] = [
    { key: 'teacher', label: 'Teacher' },
    { key: 'date', label: 'Lesson Date' },
    { key: 'site', label: 'Site' },
    { key: 'status', label: 'Status' },
    { key: 'action', label: 'Action' },
  ]

  const videoRows: VideoRow[] = videos.map((video: any) => {
    const teacher = teachers.find((t: any) => t.id === video.teacher_id)
    const site = sites.find((s: any) => s.id === video.site_id)
    
    let actionButton: JSX.Element
    if (video.status === 'ready') {
      actionButton = (
        <Button size="sm" href="/hbs/video-prep">
          Start Assessment
        </Button>
      )
    } else if (video.status === 'processing') {
      actionButton = (
        <Button size="sm" disabled>
          Processing...
        </Button>
      )
    } else {
      actionButton = (
        <Button size="sm" variant="secondary" href="/hbs/assessment-report">
          View Report
        </Button>
      )
    }

    return {
      teacher: teacher?.name || 'Unknown',
      date: video.lesson_date,
      site: site?.name || 'Unknown',
      status: video.status,
      action: actionButton,
    }
  })

  const assessmentColumns: TableColumn<AssessmentRow>[] = [
    { key: 'teacher', label: 'Teacher' },
    { key: 'assessor', label: 'Assessor' },
    { key: 'date', label: 'Submitted' },
    { key: 'site', label: 'Site' },
    { key: 'action', label: 'Action' },
  ]

  const assessmentRows: AssessmentRow[] = assessments
    .filter((a: any) => a.status === 'pending_review')
    .map((assessment: any) => {
      const video = videos.find((v: any) => v.id === assessment.video_id)
      const teacher = teachers.find((t: any) => t.id === assessment.teacher_id)
      const site = sites.find((s: any) => s.id === video?.site_id)

      return {
        teacher: teacher?.name || 'Unknown',
        assessor: assessment.assessor_name,
        date: assessment.date,
        site: site?.name || 'Unknown',
        action: (
          <Button size="sm" href="/hbs/assessor-review">
            Review
          </Button>
        ),
      }
    })

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="mx-auto space-y-8 px-6" style={{ maxWidth: '1680px' }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-medium text-gray-800">Assessment Dashboard</h1>
            <p className="mt-1 text-sm text-gray-800">
              {view === 'manager' ? 'Review videos and conduct teacher assessments' : 'Review and approve completed assessments'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-800">Manager View</span>
            <Toggle
              name="view-toggle"
              label=""
              checked={view === 'assessor'}
              onChange={(checked) => setView(checked ? 'assessor' : 'manager')}
            />
            <span className="text-sm text-gray-800">Assessor View</span>
          </div>
        </div>

        {view === 'manager' ? (
          <>
            <SectionStats title="Overview" stats={managerStats} />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-medium text-gray-800">Videos</h2>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm">
                    Filter by Site
                  </Button>
                  <Button variant="secondary" size="sm">
                    Sort by Date
                  </Button>
                </div>
              </div>
              <TableA columns={videoColumns} rows={videoRows} />
            </div>
          </>
        ) : (
          <>
            <SectionStats title="Assessor Overview" stats={assessorStats} />

            <div className="space-y-4">
              <h2 className="text-xl font-medium text-gray-800">Pending Assessments</h2>
              {assessmentRows.length > 0 ? (
                <TableA columns={assessmentColumns} rows={assessmentRows} />
              ) : (
                <div className="border border-gray-400 bg-gray-100 px-6 py-12 text-center">
                  <p className="text-gray-800">No pending assessments to review</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </LayoutFull>
  )
}
