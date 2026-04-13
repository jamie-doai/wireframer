# Hilton Brown Swimming - Teacher Assessment Tool — Changelog

## 2026-04-13 — Initial scaffold

**Flows created:**
- Flow 1: Teacher Assessment Review (4 steps: Dashboard, Video Prep, Assessment Session, Assessment Report)
- Flow 2: Assessor Sign-off (2 steps: Dashboard, Assessor Review)

**Nav & Layout:**
- Nav: NavA (top nav, logo left, links right)
- Layout: LayoutFull (single column, nav + main content)

**Data entities:**
- teachers (5 sample entries)
- sites (5 locations out of 8 total)
- swim_groups (4 groups: Tadpoles, Dolphins, Sharks, Adult Beginners)
- videos (5 sample videos with varying processing statuses)
- assessments (2 sample assessments: 1 pending review, 1 draft)
- notes (5 timestamped notes for assessment-1)
- lesson_plans (4 AI-generated lesson plans with activities)
- stats (4 AI-generated stats sets with comprehensive metrics)

**AI Stats tracked:**
- Time allocation: swim time %, talking time %, active instruction %, passive observation %, transition time
- Student engagement: interaction time per student, students count, individual corrections, group instructions
- Activity metrics: total laps
- Instructor positioning: time poolside %, time in water %
- Safety & technique: safety interventions, technique corrections, positive reinforcements

**Screens created:**
- `/hbs/dashboard` — DashboardPage (dual view: Manager/Assessor toggle, video list, pending assessments, stats overview)
- `/hbs/video-prep` — VideoPrepPage (video metadata, AI stats, flagged key moments, lesson plan, prep notes)
- `/hbs/assessment-session` — AssessmentSessionPage (video player with timeline, tabbed panel: Lesson Plan / Assessment Notes)
- `/hbs/assessment-report` — AssessmentReportPage (finalize 2 strengths, 2 improvements, final notes, send to assessor or mark complete)
- `/hbs/assessor-review` — AssessorReviewPage (review completed assessment, approve or request changes)

**Out-of-scope items:** None

**Key design decisions:**
- Desktop-first approach (video review requires larger screens)
- Dual dashboard with toggle (Manager/Assessor views share same entry point)
- Sequential flow navigation (users walk through Flow 1 then Flow 2)
- AI-generated lesson plans and stats (core value proposition of the tool)
- Timestamped notes with categorization (strength/improvement/neutral)
- Multiple note types supported (text/audio/video)

**Technical notes:**
- Video thumbnails use placeholder images (placehold.co)
- Avatar images use pravatar.cc
- Duration values stored in seconds, formatted as MM:SS
- Processing status tracked: processing, ready, completed
- Assessment status tracked: draft, pending_review, approved
