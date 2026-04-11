import { ProtoImage } from '../../ui/ProtoImage'

export const meta = {
  category: 'section',
  label: 'Blog post preview cards',
}

type BlogPost = {
  title: string
  excerpt: string
  date: string
  author: string
  imageSeed: string
}

type SectionBlogProps = {
  title: string
  posts: BlogPost[]
}

export function SectionBlog({ title, posts }: SectionBlogProps) {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {posts.map((post, idx) => (
            <div key={idx} className="border border-gray-400 bg-white">
              <div className="overflow-hidden">
                <ProtoImage seed={post.imageSeed} width={400} height={240} alt={post.title} />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-gray-600">{post.date}</p>
                <h3 className="mt-2 text-lg font-medium text-gray-800">{post.title}</h3>
                <p className="mt-2 text-sm text-gray-800">{post.excerpt}</p>
                <p className="mt-4 text-xs text-gray-600">{post.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionBlog
