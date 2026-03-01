'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react'

const experiences = [
  {
    title: 'Xeather Freelance',
    role: 'Freelance Developer',
    description: 'E-commerce website for leather handbags featuring product catalog, shopping cart, and secure checkout.',
    period: 'Freelance Project',
    technologies: ['Next.js', 'Stripe API', 'Tailwind CSS'],
    icon: '🛍️',
  },
  {
    title: 'STEG Internship',
    role: 'Software Developer Intern',
    description: 'Admin Dashboard for battery storage monitoring system with real-time data visualization and reporting.',
    period: 'Internship',
    technologies: ['React.js', 'Node.js', 'Dashboard Development'],
    icon: '⚡',
  },
  {
    title: 'DeviT Project',
    role: 'Full-Stack Developer',
    description: 'Hotel booking service system with room management, reservation handling, and customer management features.',
    period: 'Project',
    technologies: ['React.js', 'Node.js', 'Express', 'PostgreSQL'],
    icon: '🏨',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience & <span className="text-teal-500">Training</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Professional experience, internships, and freelance projects that shaped my expertise.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500 via-emerald-500 to-teal-500 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.title}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-teal-500 rounded-full border-4 border-background hidden md:block" />

                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <Card className="border-none shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{exp.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h3 className="text-lg font-semibold">{exp.title}</h3>
                              <p className="text-teal-500 font-medium">{exp.role}</p>
                            </div>
                            <Badge variant="secondary" className="flex-shrink-0">
                              {exp.period}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground text-sm mb-4">
                            {exp.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className="text-xs hover:bg-teal-500/10 hover:border-teal-500/50 transition-colors"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block border-none shadow-lg bg-gradient-to-r from-teal-500/10 to-emerald-500/10">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-teal-500" />
                <span className="text-muted-foreground">
                  Open to new opportunities and challenging projects
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
