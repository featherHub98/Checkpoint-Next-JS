'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Code2, Database, Server, Shield, Cloud, Layers } from 'lucide-react'

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['Next.js 14', 'React 18', 'Tailwind CSS', 'TypeScript'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js 20', 'Express 4', 'NestJS', 'REST APIs'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['PostgreSQL 15', 'MongoDB 6', 'Supabase', 'Redis'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'DevOps',
    icon: Cloud,
    skills: ['Docker', 'Jenkins', 'Prometheus', 'Grafana'],
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Architecture',
    icon: Layers,
    skills: ['Microservices', 'RESTful APIs', 'Server-Side Rendering', 'API Gateway'],
    color: 'from-teal-500 to-cyan-500',
  },
  {
    title: 'Security',
    icon: Shield,
    skills: ['JWT Authentication', 'Role-based Authorization', 'Supabase Auth', 'OAuth'],
    color: 'from-amber-500 to-yellow-500',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-teal-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <Card className="border-none shadow-lg bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Full-Stack Developer holding a <span className="text-foreground font-medium">Bachelor&apos;s degree in Computer Science</span> with strong expertise in building distributed web applications using{' '}
                <span className="text-teal-500 font-medium">Next.js</span>,{' '}
                <span className="text-teal-500 font-medium">React</span>,{' '}
                <span className="text-teal-500 font-medium">Node.js</span>,{' '}
                <span className="text-teal-500 font-medium">NestJS</span>,{' '}
                <span className="text-teal-500 font-medium">Express</span>,{' '}
                <span className="text-teal-500 font-medium">Supabase</span>,{' '}
                <span className="text-teal-500 font-medium">MongoDB</span>, and{' '}
                <span className="text-teal-500 font-medium">PostgreSQL</span>.
                <br /><br />
                Experienced in <span className="text-foreground font-medium">RESTful API design</span>, secure authentication systems (Supabase Auth & JWT), role-based authorization, structured modular architecture, and scalable SaaS platform development. Comfortable working in Agile Scrum environments.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className="group border-none shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                    <category.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 text-sm hover:bg-teal-500/10 hover:text-teal-500 transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-6">Languages</h3>
          <div className="flex items-center justify-center gap-6">
            {['Arabic', 'French', 'English'].map((lang) => (
              <Badge
                key={lang}
                variant="outline"
                className="px-4 py-2 text-base border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 transition-colors"
              >
                {lang}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
