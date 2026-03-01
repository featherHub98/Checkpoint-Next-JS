'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react'

const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: 'ISSAT Sousse',
    location: 'Sousse, Tunisia',
    period: '2019 - 2022',
    description: 'Comprehensive computer science education covering software development, databases, algorithms, and system design.',
  },
  {
    degree: 'Baccalaureate in Mathematics',
    institution: 'Tunisia',
    location: 'Tunisia',
    period: '2018',
    description: 'Secondary education with focus on mathematics, providing strong analytical and problem-solving foundations.',
  },
]

const certifications = [
  {
    title: 'Full-Stack Development Certification',
    issuer: 'GoMyCode',
    year: '2025',
    description: 'Comprehensive training in modern web development technologies and practices.',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Education & <span className="text-teal-500">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-teal-500/10">
                <GraduationCap className="h-6 w-6 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu) => (
                <Card
                  key={edu.degree}
                  className="border-none shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 text-white flex-shrink-0">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">{edu.degree}</h4>
                        <p className="text-teal-500 font-medium mb-1">{edu.institution}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {edu.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{edu.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <Award className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="text-xl font-semibold">Certifications</h3>
            </div>

            <div className="space-y-6">
              {certifications.map((cert) => (
                <Card
                  key={cert.title}
                  className="border-none shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Award className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">{cert.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span className="text-teal-500 font-medium">{cert.issuer}</span>
                          <Badge variant="secondary" className="text-xs">
                            {cert.year}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{cert.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <Card className="border-none shadow-lg bg-gradient-to-br from-teal-500/10 to-emerald-500/10">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5 text-teal-500" />
                    Key Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Agile/Scrum',
                      'Team Leadership',
                      'Problem Solving',
                      'Clean Code',
                      'CI/CD Pipelines',
                      'System Design',
                    ].map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="hover:bg-teal-500/10 hover:border-teal-500/50 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
