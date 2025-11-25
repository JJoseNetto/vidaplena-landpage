import { Star, User } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { motion } from 'framer-motion'

export function Depoimentos() {
  const depoimentos = [
    {
      text: 'Atendimento excepcional desde o primeiro contato. A equipe é muito acolhedora e os médicos são extremamente competentes. Me sinto muito bem cuidada na Clínica VidaPlena.',
      author: 'Maria Silva',
      role: 'Paciente há 3 anos',
    },
    {
      text: 'A tecnologia e a estrutura da clínica são impressionantes. Mas o que mais me chamou atenção foi o cuidado humano. Os profissionais realmente se importam com cada paciente.',
      author: 'João Santos',
      role: 'Paciente há 2 anos',
    },
    {
      text: 'Levo meus filhos na pediatria da VidaPlena há anos. A atenção e o carinho com que tratam as crianças é incomparável. Recomendo de olhos fechados!',
      author: 'Ana Costa',
      role: 'Mãe de pacientes',
    },
    {
      text: 'Profissionais extremamente qualificados e atualizados. O agendamento online é muito prático e o atendimento sempre pontual. Excelente experiência!',
      author: 'Carlos Oliveira',
      role: 'Paciente há 1 ano',
    },
  ]

  return (
    <section
      id="depoimentos"
      className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="gradient" className="mb-4">
            Depoimentos
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            O que nossos pacientes dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A satisfação e confiança dos nossos pacientes é nossa maior conquista
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {depoimentos.map((depoimento, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="border-2 hover:border-primary transition-all hover:shadow-xl h-full">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic leading-relaxed mb-6">
                    "{depoimento.text}"
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t">
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {depoimento.author}
                      </h4>
                      <p className="text-sm text-gray-600">{depoimento.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

