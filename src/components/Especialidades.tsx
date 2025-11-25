import {
  Heart,
  User,
  Baby,
  Bone,
  UserCircle,
  Brain,
} from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { motion } from 'framer-motion'

export function Especialidades() {
  const especialidades = [
    {
      icon: Heart,
      title: 'Cardiologia',
      description:
        'Prevenção, diagnóstico e tratamento de doenças cardiovasculares com tecnologia avançada.',
    },
    {
      icon: User,
      title: 'Dermatologia',
      description:
        'Cuidados com a pele, cabelos e unhas, incluindo tratamentos estéticos e clínicos.',
    },
    {
      icon: Baby,
      title: 'Pediatria',
      description:
        'Atendimento especializado para crianças e adolescentes com ambiente acolhedor.',
    },
    {
      icon: Bone,
      title: 'Ortopedia',
      description:
        'Tratamento de lesões e doenças do sistema musculoesquelético com técnicas modernas.',
    },
    {
      icon: UserCircle,
      title: 'Ginecologia',
      description:
        'Cuidados completos para a saúde da mulher em todas as fases da vida.',
    },
    {
      icon: Brain,
      title: 'Psicologia',
      description:
        'Acompanhamento psicológico e psicoterapia para bem-estar mental e emocional.',
    },
  ]

  return (
    <section
      id="especialidades"
      className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="gradient" className="mb-4">
            Especialidades
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Cuidado completo para toda a família
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma ampla gama de especialidades médicas com profissionais
            altamente qualificados
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {especialidades.map((especialidade, index) => {
            const Icon = especialidade.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="border-2 hover:border-primary transition-all hover:shadow-xl hover:-translate-y-2 text-center h-full">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 transition-transform hover:scale-110">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {especialidade.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {especialidade.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

