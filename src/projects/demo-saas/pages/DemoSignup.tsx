import { useState } from 'react'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'
import { FormD } from '../../../components/variants/form/FormD'
import demoData from '../data/demo-saas.json'

export default function DemoSignup() {
  const [currentStep, setCurrentStep] = useState(0)

  const nav = (
    <NavA
      links={[
        { label: 'Home', href: '/demo/landing' },
        { label: 'Features', href: '/demo/features' },
        { label: 'Help', href: '/demo/help' },
      ]}
      logo={demoData.company}
    />
  )

  const steps = [
    {
      label: 'Account',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="mt-1 w-full border border-gray-400 px-3 py-2 text-sm text-gray-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-1 w-full border border-gray-400 px-3 py-2 text-sm text-gray-800"
            />
          </div>
        </div>
      ),
    },
    {
      label: 'Profile',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600">Full Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="mt-1 w-full border border-gray-400 px-3 py-2 text-sm text-gray-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600">Company</label>
            <input
              type="text"
              placeholder="Company Name"
              className="mt-1 w-full border border-gray-400 px-3 py-2 text-sm text-gray-800"
            />
          </div>
        </div>
      ),
    },
    {
      label: 'Review',
      content: (
        <div className="space-y-4">
          <div className="rounded border border-gray-400 bg-gray-100 p-4">
            <p className="text-xs font-medium text-gray-600">Review your information before creating your account</p>
            <div className="mt-3 space-y-2 text-sm text-gray-800">
              <p>Email: your@email.com</p>
              <p>Name: Your Name</p>
              <p>Company: Company Name</p>
            </div>
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="border border-gray-400" />
            <span className="text-xs text-gray-800">I agree to the terms and conditions</span>
          </label>
        </div>
      ),
    },
  ]

  return (
    <LayoutFull nav={nav}>
      <div className="px-6 py-12">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-medium text-gray-800">Create Your Account</h1>
          <p className="mt-2 text-gray-600">Join thousands of teams building better prototypes</p>
          <div className="mt-8">
            <FormD
              steps={steps}
              currentStep={currentStep}
              onStepChange={setCurrentStep}
            />
          </div>
        </div>
      </div>
    </LayoutFull>
  )
}
