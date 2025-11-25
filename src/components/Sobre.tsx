import { Shield, Microscope, HeartHandshake } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { motion } from 'framer-motion'

export function Sobre() {
    const highlights = [
        {
            icon: Shield,
            title: 'Confiança',
            description:
                'Mais de 15 anos de experiência e milhares de pacientes satisfeitos comprovam nossa credibilidade.',
        },
        {
            icon: Microscope,
            title: 'Tecnologia',
            description:
                'Equipamentos de última geração e sistemas digitais para diagnósticos precisos e tratamentos eficazes.',
        },
        {
            icon: HeartHandshake,
            title: 'Humanização',
            description:
                'Atendimento personalizado, acolhedor e respeitoso, colocando o paciente no centro de tudo que fazemos.',
        },
    ]

    const sobreItems = [
        {
            title: 'Nossa Missão',
            description:
                'Proporcionar cuidados de saúde de excelência, com foco na prevenção, tratamento humanizado e bem-estar integral de nossos pacientes, utilizando tecnologia de ponta e uma equipe multidisciplinar altamente qualificada.',
        },
        {
            title: 'Nossa Visão',
            description:
                'Ser referência em saúde integrada, reconhecida pela qualidade do atendimento, inovação tecnológica e pelo compromisso genuíno com a humanização do cuidado médico.',
        },
        {
            title: 'Nossos Valores',
            description:
                'Ética, respeito, empatia, excelência técnica, inovação constante e compromisso com o bem-estar de cada paciente que confia em nossos cuidados.',
        },
    ]

    return (
        <section id="sobre" className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <Badge variant="gradient" className="mb-4">
                        Sobre Nós
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
                        Mais que uma clínica, um compromisso com sua saúde
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-8">
                        {sobreItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <h3 className="text-2xl font-display font-semibold text-gray-900 mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="space-y-6">
                        {highlights.map((highlight, index) => {
                            const Icon = highlight.icon
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                >
                                    <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
                                        <CardContent className="p-6">
                                            <div className="w-16 h-16 gradient-primary rounded-lg flex items-center justify-center mb-4">
                                                <Icon className="h-8 w-8 text-white" />
                                            </div>
                                            <h4 className="text-xl font-semibold text-gray-900 mb-2">
                                                {highlight.title}
                                            </h4>
                                            <p className="text-gray-600 leading-relaxed">
                                                {highlight.description}
                                            </p>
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

