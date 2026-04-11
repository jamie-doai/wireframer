import { ProtoImage } from '../../ui/ProtoImage'

export const meta = {
  category: 'section',
  label: 'Team member grid',
}

type TeamMember = {
  name: string
  role: string
  imageSeed: string
}

type SectionTeamProps = {
  title: string
  members: TeamMember[]
}

export function SectionTeam({ title, members }: SectionTeamProps) {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {members.map((member, idx) => (
            <div key={idx} className="text-center">
              <div className="mb-4 flex justify-center">
                <ProtoImage seed={member.imageSeed} width={80} height={80} alt={member.name} className="rounded-full" />
              </div>
              <h3 className="font-medium text-gray-800">{member.name}</h3>
              <p className="mt-1 text-sm text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionTeam
