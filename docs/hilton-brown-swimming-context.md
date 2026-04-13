# Hilton Brown Swimming - Teacher Assessment Tool — Context

## Dashboard

**User story:** Emma (senior swim instructor) needs to see all uploaded videos and their processing status so she can start assessments. Senior assessors need to see pending assessments waiting for approval.

**Design rationale:** Dual-view dashboard with toggle between Manager and Assessor perspectives. Manager view shows video list with processing status, Assessor view shows pending approvals. Stats overview provides quick context for workload.

**Content notes:**
- Video list shows: teacher name, lesson date, site, processing status (processing/ready/completed)
- Action buttons adapt to status: "Start Assessment" (ready), "Processing..." (processing), "View Report" (completed)
- Toggle between Manager View and Assessor View using Toggle component
- Stats cards show: pending reviews, in progress, completed this month (manager), pending reviews + sites covered (assessor)

**Open questions:**
- [ ] Should there be filtering by site, date range, or teacher?
- [ ] Should completed assessments show in the main list or in a separate archive view?

---

## Video Prep

**User story:** Before sitting down with the teacher, Emma needs to review the AI-generated analysis, stats, and key moments to prepare for the assessment session.

**Design rationale:** Two-column layout - left shows video details and preview, right shows AI analysis. This allows Emma to review everything before the formal session.

**Content notes:**
- Video metadata: teacher name, lesson date, site, swim group (level), duration
- Video preview player with scrubbing capability
- AI stats displayed as metric cards: swim time %, talking time %, total laps, avg interaction time, student count, technique corrections
- AI-flagged key moments shown as timestamped list with descriptions
- Generated lesson plan shows activities with start/end times
- Prep notes field allows Emma to jot down observations before the session

**Open questions:**
- [ ] Should prep notes be saved and visible during the assessment session?
- [ ] Should there be a print/export option for the prep materials?

---

## Assessment Session

**User story:** Emma watches the video with the teacher, navigating to key moments, discussing observations, and capturing timestamped feedback (text, audio, or video notes).

**Design rationale:** Split-screen layout - video player on left (2/3 width), tabbed panel on right (1/3 width). Tabs switch between Lesson Plan reference and Assessment Notes capture. Timeline shows markers for flagged moments and user-added notes.

**Content notes:**
- Video player with play/pause controls and scrubbing timeline
- Timeline markers show AI-flagged moments and user-added notes as dots
- Progress indicator shows current time / total time
- Tab 1 (Lesson Plan): AI stats summary + clickable activity list (jump to timestamp)
- Tab 2 (Assessment Notes): Form to add notes at current timestamp, options for text/audio/video, mark as strength/improvement/neutral, filterable list of all notes
- Quick stats bar below video for reference

**Open questions:**
- [ ] Should there be keyboard shortcuts for common actions (pause, add note)?
- [ ] Should the session auto-save notes periodically?
- [ ] Can notes be edited or deleted after creation?

---

## Assessment Report

**User story:** Emma finalizes the assessment by selecting/writing 2 strengths and 2 improvements, adding final summary notes, and deciding whether to send to assessor or mark complete.

**Design rationale:** Form-based layout with pre-populated suggestions from session notes. Left column shows main form fields, right column shows reference data (stats, all notes, recordings). Expandable sections let Emma review notes marked as strengths/improvements.

**Content notes:**
- Teacher info recap: name, lesson date, site, group
- Video summary with thumbnail and key metrics
- Input fields for 2 strengths (with expandable list of notes marked as strengths for reference)
- Input fields for 2 improvements (with expandable list of notes marked as improvements)
- Final notes textarea for overall summary
- Right sidebar shows: AI stats recap, expandable list of all session notes, session recordings (audio/video captured during session)
- Action buttons: "Back to Edit" (return to session), "Mark as Complete" (bypass assessor), "Send to Assessor" (submit for approval)

**Open questions:**
- [ ] Should there be validation requiring 2 strengths and 2 improvements before submission?
- [ ] Should "Mark as Complete" require confirmation dialog?
- [ ] Can the teacher see this report, or is it internal only?

---

## Assessor Review

**User story:** Senior assessor reviews a completed assessment report, watches the video with notes if needed, and decides whether to approve or request changes.

**Design rationale:** Read-only view of the completed assessment with all context available. Layout mirrors Assessment Report but without edit capability. Assessor adds feedback and approves or requests changes.

**Content notes:**
- Assessment metadata: teacher, assessor who created it, date submitted, site, lesson date, group
- Video thumbnail with "Watch Video with Notes" button (opens video player with all timestamped notes)
- AI-generated stats displayed for reference
- 2 strengths shown as numbered list
- 2 improvements shown as numbered list
- Final notes from the manager
- Expandable section showing all session notes (timestamped)
- Assessor feedback textarea (optional if approving, required if requesting changes)
- Quality checklist: internal review items (2 strengths identified, 2 improvements noted, final notes provide context, session notes support conclusions)
- Action buttons: "Back to Dashboard", "Request Changes", "Approve Assessment"

**Open questions:**
- [ ] What happens when assessor requests changes? Does it go back to Assessment Report or Assessment Session?
- [ ] Should there be version history if an assessment is revised?
- [ ] Can assessors edit the assessment directly, or only send feedback?
