import { MapPin, Clock, Phone, Map } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { motion } from 'framer-motion'

export function Localizacao() {
  const infoCards = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: (
        <>
          Av. Saúde e Bem-Estar, 1234<br />
          Jardim Vitalidade<br />
          São Paulo - SP, 01234-567
        </>
      ),
    },
    {
      icon: Clock,
      title: 'Horários de Atendimento',
      content: (
        <>
          Segunda a Sexta: 7h às 19h<br />
          Sábado: 8h às 14h<br />
          Domingo: Fechado
        </>
      ),
    },
    {
      icon: Phone,
      title: 'Contato',
      content: (
        <>
          Telefone: (11) 3456-7890<br />
          WhatsApp: (11) 98765-4321<br />
          E-mail: contato@vidaplena.com.br
        </>
      ),
    },
  ]

  return (
    <section id="localizacao" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="gradient" className="mb-4">
            Localização
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Venha nos visitar
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            {infoCards.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-2 hover:border-primary transition-all hover:shadow-lg hover:translate-x-2">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">
                            {card.title}
                          </h4>
                          <p className="text-gray-600 leading-relaxed">
                            {card.content}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-lg overflow-hidden shadow-lg"
          >
            <div className="gradient-primary p-16 text-center text-white min-h-[400px] flex flex-col items-center justify-center">
              <Map className="h-16 w-16 mb-4 opacity-90" />
              <p className="text-xl font-semibold mb-2">Mapa Interativo</p>
              <p className="text-sm opacity-90">
                Av. Saúde e Bem-Estar, 1234 - São Paulo, SP
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

