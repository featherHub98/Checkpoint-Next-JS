'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ExternalLink, Calendar, Layers, Server, Monitor, Container } from 'lucide-react'

const projects = [
  {
    title: 'Devera',
    description: 'Complete SaaS platform for service management with quote management, task assignment, and real-time tracking.',
    period: 'January 2026 — Present',
    status: 'Active',
    architecture: 'Microservices (Service Discovery, Config Server, API Gateway, User Management Service)',
    features: [
      'RESTful APIs with Node.js/Express, Supabase PostgreSQL',
      'Quote Management System',
      'Next.js App Router with Admin Dashboard',
      'Real-time synchronization',
      'Docker containerization with CI/CD Jenkins',
      'Prometheus/Grafana monitoring',
    ],
    technologies: ['Next.js 14', 'React 18', 'Node.js 20', 'Express 4', 'Supabase', 'Docker', 'Jenkins', 'Prometheus', 'Grafana'],
    color: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'Library Management System',
    description: 'Web application for managing books, borrowings, and members with interactive dashboards.',
    period: 'January 2025 — December 2025',
    status: 'Completed',
    architecture: 'Microservices (Service Discovery, API Gateway, Book/User/Borrowing Services)',
    features: [
      'Node.js/Express REST API with CRUD operations',
      'React.js with Context API',
      'Interactive dashboards',
      'MongoDB database integration',
      'Microservices architecture',
    ],
    technologies: ['React 18', 'Node.js 20', 'Express 4', 'MongoDB 6'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'SGIT - Ticket Management System',
    description: 'Internal ticket management for technical support with incident tracking and role-based dashboards.',
    period: 'January 2024 — December 2024',
    status: 'Completed',
    architecture: 'Monolithic (Layered Architecture)',
    features: [
      'Ticket creation/assignment API',
      'Status lifecycle management',
      'Role-based dashboards',
      'Ticket tracking interface',
      'Incident tracking system',
    ],
    technologies: ['React 18', 'Node.js 20', 'Express 4', 'MongoDB 6'],
    color: 'from-purple-500 to-pink-500',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-teal-500">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A showcase of my professional work and personal projects demonstrating full-stack development capabilities.
          </p>
        </div>
        <div className="space-y-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="group border-none shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`h-1 bg-gradient-to-r ${project.color}`} />
              
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-2xl">{project.title}</CardTitle>
                      <Badge
                        variant={project.status === 'Active' ? 'default' : 'secondary'}
                        className={`${project.status === 'Active' ? 'bg-green-500/10 text-green-500 border-green-500/30' : ''}`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm whitespace-nowrap">
                    <Calendar className="h-4 w-4" />
                    {project.period}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                  <Layers className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Architecture</h4>
                    <p className="text-sm text-muted-foreground">{project.architecture}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="px-3 py-1 text-xs hover:bg-teal-500/10 hover:border-teal-500/50 hover:text-teal-500 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
