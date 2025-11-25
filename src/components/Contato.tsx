import { useState } from 'react'
import { Phone, MessageCircle, Mail, MapPin, Send } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select } from './ui/select'
import { Textarea } from './ui/textarea'
import { Badge } from './ui/badge'
import { useToast } from '@/contexts/ToastContext'
import { motion } from 'framer-motion'

export function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: '',
  })
  const { showToast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    showToast('Mensagem enviada com sucesso! Responderemos em breve.', 'success')
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      assunto: '',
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

  const contatoItems = [
    {
      icon: Phone,
      title: 'Telefone',
      content: '(11) 3456-7890',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: '(11) 98765-4321',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'contato@vidaplena.com.br',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      content: (
        <>
          Av. Saúde e Bem-Estar, 1234<br />
          Jardim Vitalidade - São Paulo, SP
        </>
      ),
    },
  ]

  return (
    <section
      id="contato"
      className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="gradient" className="mb-4">
            Contato
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Entre em contato conosco
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estamos prontos para responder suas dúvidas e ajudar no que precisar
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contatoNome">Nome Completo</Label>
                      <Input
                        id="contatoNome"
                        name="nome"
                        value={formData.nome}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="contatoEmail">E-mail</Label>
                      <Input
                        id="contatoEmail"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contatoTelefone">Telefone</Label>
                      <Input
                        id="contatoTelefone"
                        name="telefone"
                        type="tel"
                        value={formData.telefone}
                        onChange={handlePhoneChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="assunto">Assunto</Label>
                      <Select
                        id="assunto"
                        name="assunto"
                        value={formData.assunto}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Selecione um assunto</option>
                        <option value="agendamento">Agendamento</option>
                        <option value="duvidas">Dúvidas</option>
                        <option value="exames">Exames</option>
                        <option value="outros">Outros</option>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="contatoMensagem">Mensagem</Label>
                    <Textarea
                      id="contatoMensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleChange}
                      rows={6}
                      required
                    />
                  </div>
                  <Button type="submit" variant="gradient" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <div className="space-y-6">
            {contatoItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">
                            {item.title}
                          </h4>
                          <p className="text-gray-600 leading-relaxed">
                            {item.content}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

