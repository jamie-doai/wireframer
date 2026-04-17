import { createBrowserRouter } from 'react-router-dom'
import { App } from './App'
import HomePage from './pages/HomePage'
import ExamplePage from './projects/example/pages/ExamplePage'
import ProductPage from './projects/example/pages/ProductPage'
import CartPage from './projects/example/pages/CartPage'
import ConfirmationPage from './projects/example/pages/ConfirmationPage'
import DemoLanding from './projects/demo-saas/pages/DemoLanding'
import DemoFeatures from './projects/demo-saas/pages/DemoFeatures'
import DemoPricing from './projects/demo-saas/pages/DemoPricing'
import DemoTestimonials from './projects/demo-saas/pages/DemoTestimonials'
import DemoSignup from './projects/demo-saas/pages/DemoSignup'
import DemoDashboard from './projects/demo-saas/pages/DemoDashboard'
import DemoHelp from './projects/demo-saas/pages/DemoHelp'
import DashboardPage from './projects/task-management/pages/DashboardPage'
import TaskListPage from './projects/task-management/pages/TaskListPage'
import TaskDetailPage from './projects/task-management/pages/TaskDetailPage'
import SettingsPage from './projects/task-management/pages/SettingsPage'
import SwimDashboardPage from './projects/swimming-lessons/pages/DashboardPage'
import BrowseLessonsPage from './projects/swimming-lessons/pages/BrowseLessonsPage'
import LessonDetailPage from './projects/swimming-lessons/pages/LessonDetailPage'
import ConfirmBookingPage from './projects/swimming-lessons/pages/ConfirmBookingPage'
import BookingConfirmationPage from './projects/swimming-lessons/pages/BookingConfirmationPage'
import HBSDashboardPage from './projects/hilton-brown-swimming/pages/DashboardPage'
import VideoPrepPage from './projects/hilton-brown-swimming/pages/VideoPrepPage'
import AssessmentSessionPage from './projects/hilton-brown-swimming/pages/AssessmentSessionPage'
import AssessmentReportPage from './projects/hilton-brown-swimming/pages/AssessmentReportPage'
import AssessorReviewPage from './projects/hilton-brown-swimming/pages/AssessorReviewPage'
import PMDashboardPage from './projects/prescription-manager/pages/DashboardPage'
import PrescriptionsPage from './projects/prescription-manager/pages/PrescriptionsPage'
import PrescriptionDetailPage from './projects/prescription-manager/pages/PrescriptionDetailPage'
import RequestPage from './projects/prescription-manager/pages/RequestPage'
import ConfirmationPMPage from './projects/prescription-manager/pages/ConfirmationPage'
import SuccessPage from './projects/prescription-manager/pages/SuccessPage'
import HistoryPage from './projects/prescription-manager/pages/HistoryPage'
import SettingsPMPage from './projects/prescription-manager/pages/SettingsPage'
import DocumentSelectionPage from './projects/property-valuation/pages/DocumentSelectionPage'
import LoadingPage from './projects/property-valuation/pages/LoadingPage'
import ReportOverviewPage from './projects/property-valuation/pages/ReportOverviewPage'
import SectionDetailPage from './projects/property-valuation/pages/SectionDetailPage'
import OnsiteSectionPage from './projects/property-valuation/pages/OnsiteSectionPage'
import OnsiteOverviewPage from './projects/property-valuation/pages/OnsiteOverviewPage'
import OnsiteCompletePage from './projects/property-valuation/pages/OnsiteCompletePage'
import ReportWritingPage from './projects/property-valuation/pages/ReportWritingPage'
import ReportWriteOverviewPage from './projects/property-valuation/pages/ReportWriteOverviewPage'
import SubmitReportPage from './projects/property-valuation/pages/SubmitReportPage'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/example',
        element: <ExamplePage />,
      },
      {
        path: '/product',
        element: <ProductPage />,
      },
      {
        path: '/cart',
        element: <CartPage />,
      },
      {
        path: '/confirmation',
        element: <ConfirmationPage />,
      },
      {
        path: '/demo/landing',
        element: <DemoLanding />,
      },
      {
        path: '/demo/features',
        element: <DemoFeatures />,
      },
      {
        path: '/demo/pricing',
        element: <DemoPricing />,
      },
      {
        path: '/demo/testimonials',
        element: <DemoTestimonials />,
      },
      {
        path: '/demo/signup',
        element: <DemoSignup />,
      },
      {
        path: '/demo/dashboard',
        element: <DemoDashboard />,
      },
      {
        path: '/demo/help',
        element: <DemoHelp />,
      },
      {
        path: '/tm/dashboard',
        element: <DashboardPage />,
      },
      {
        path: '/tm/tasks',
        element: <TaskListPage />,
      },
      {
        path: '/tm/task-detail',
        element: <TaskDetailPage />,
      },
      {
        path: '/tm/settings',
        element: <SettingsPage />,
      },
      {
        path: '/swim/dashboard',
        element: <SwimDashboardPage />,
      },
      {
        path: '/swim/lessons',
        element: <BrowseLessonsPage />,
      },
      {
        path: '/swim/lesson-detail',
        element: <LessonDetailPage />,
      },
      {
        path: '/swim/confirm',
        element: <ConfirmBookingPage />,
      },
      {
        path: '/swim/confirmation',
        element: <BookingConfirmationPage />,
      },
      {
        path: '/hbs/dashboard',
        element: <HBSDashboardPage />,
      },
      {
        path: '/hbs/video-prep',
        element: <VideoPrepPage />,
      },
      {
        path: '/hbs/assessment-session',
        element: <AssessmentSessionPage />,
      },
      {
        path: '/hbs/assessment-report',
        element: <AssessmentReportPage />,
      },
      {
        path: '/hbs/assessor-review',
        element: <AssessorReviewPage />,
      },
      {
        path: '/pm/dashboard',
        element: <PMDashboardPage />,
      },
      {
        path: '/pm/prescriptions',
        element: <PrescriptionsPage />,
      },
      {
        path: '/pm/prescription-detail',
        element: <PrescriptionDetailPage />,
      },
      {
        path: '/pm/request',
        element: <RequestPage />,
      },
      {
        path: '/pm/confirmation',
        element: <ConfirmationPMPage />,
      },
      {
        path: '/pm/success',
        element: <SuccessPage />,
      },
      {
        path: '/pm/history',
        element: <HistoryPage />,
      },
      {
        path: '/pm/settings',
        element: <SettingsPMPage />,
      },
      {
        path: '/val/documents',
        element: <DocumentSelectionPage />,
      },
      {
        path: '/val/loading',
        element: <LoadingPage />,
      },
      {
        path: '/val/report',
        element: <ReportOverviewPage />,
      },
      {
        path: '/val/section/:sectionKey',
        element: <SectionDetailPage />,
      },
      {
        path: '/val/onsite',
        element: <OnsiteOverviewPage />,
      },
      {
        path: '/val/onsite/:sectionKey',
        element: <OnsiteSectionPage />,
      },
      {
        path: '/val/onsite-complete',
        element: <OnsiteCompletePage />,
      },
      {
        path: '/val/report-write',
        element: <ReportWriteOverviewPage />,
      },
      {
        path: '/val/report-write/:sectionKey',
        element: <ReportWritingPage />,
      },
      {
        path: '/val/submit',
        element: <SubmitReportPage />,
      },
    ],
  },
])
