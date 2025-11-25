import { CheckCircle2, Hospital } from 'lucide-react'
import { Badge } from './ui/badge'
import { motion } from 'framer-motion'

export function Tecnologia() {
  const features = [
    {
      title: 'Equipamentos Modernos',
      description:
        'Aparelhos de última geração para exames precisos e diagnósticos confiáveis.',
    },
    {
      title: 'Segurança e Precisão',
      description:
        'Protocolos rigorosos de segurança e controle de qualidade em todos os procedimentos.',
    },
    {
      title: 'Equipe Qualificada',
      description:
        'Profissionais especializados e em constante atualização para oferecer o melhor cuidado.',
    },
    {
      title: 'Ambiente Acolhedor',
      description:
        'Instalações modernas e confortáveis que promovem bem-estar durante o atendimento.',
    },
  ]

  return (
    <section id="tecnologia" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="gradient" className="mb-4">
              Estrutura e Tecnologia
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Ambiente moderno e equipamentos de ponta
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Na Clínica VidaPlena, investimos constantemente em tecnologia e
              infraestrutura para oferecer o melhor em diagnóstico e tratamento.
              Nossas instalações foram projetadas pensando no conforto e bem-estar
              dos pacientes.
            </p>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="gradient-primary rounded-2xl p-16 text-center text-white shadow-2xl min-h-[400px] flex flex-col items-center justify-center">
              <Hospital className="h-20 w-20 mb-6 opacity-90" />
              <p className="text-2xl font-semibold">Ambiente Moderno e Tecnológico</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

