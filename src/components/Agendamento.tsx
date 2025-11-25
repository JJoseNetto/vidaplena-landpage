import { useState } from 'react'
import { Calendar, Clock, Smartphone, CalendarCheck, Send } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select } from './ui/select'
import { Textarea } from './ui/textarea'
import { Badge } from './ui/badge'
import { useToast } from '@/contexts/ToastContext'
import { motion } from 'framer-motion'

export function Agendamento() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    especialidade: '',
    mensagem: '',
  })
  const { showToast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    showToast('Solicitação de agendamento enviada com sucesso! Entraremos em contato em breve.', 'success')
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      especialidade: '',
      mensagem: '',
    })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
    } else {
      return numbers.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
    }
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setFormData({ ...formData, telefone: formatted })
  }

  const benefits = [
    { icon: Clock, text: 'Agendamento 24/7' },
    { icon: Smartphone, text: 'Confirmação Instantânea' },
    { icon: CalendarCheck, text: 'Lembrete por WhatsApp' },
  ]

  return (
    <section
      id="agendamento"
      className="py-20 md:py-32 bg-gradient-to-br from-blue-50 via-white to-green-50"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="gradient" className="mb-4">
              Agendamento
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Agende sua consulta de forma simples e rápida
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Oferecemos um sistema de agendamento online prático e seguro. Escolha
              o especialista, o horário que melhor se adequa à sua rotina e receba a
              confirmação instantaneamente. Tudo isso sem sair de casa!
            </p>
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex items-center gap-4">
                    <Icon className="h-6 w-6 text-secondary" />
                    <span className="text-gray-700 font-medium">
                      {benefit.text}
                    </span>
                  </div>
                )
              })}
            </div>
            <Button
              onClick={() => {
                const element = document.getElementById('agendamento-form')
                element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              variant="gradient"
              size="lg"
              className="text-lg px-8"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Agendar Agora
            </Button>
          </motion.div>

          <motion.div
            id="agendamento-form"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-center">Preencha seus dados</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="nome">Nome Completo</Label>
                    <Input
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      name="telefone"
                      type="tel"
                      value={formData.telefone}
                      onChange={handlePhoneChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="especialidade">Especialidade</Label>
                    <Select
                      id="especialidade"
                      name="especialidade"
                      value={formData.especialidade}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Selecione uma especialidade</option>
                      <option value="cardiologia">Cardiologia</option>
                      <option value="dermatologia">Dermatologia</option>
                      <option value="pediatria">Pediatria</option>
                      <option value="ortopedia">Ortopedia</option>
                      <option value="ginecologia">Ginecologia</option>
                      <option value="psicologia">Psicologia</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="mensagem">Mensagem (opcional)</Label>
                    <Textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                  <Button type="submit" variant="gradient" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Solicitação
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

