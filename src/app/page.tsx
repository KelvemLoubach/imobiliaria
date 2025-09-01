'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, DollarSign, Building, Calendar, Clock, Phone, Mail, Star, Quote, School, ShoppingBag, Car, TreePine, Award, Users, Home, Bath, Bed, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';

export default function RealEstateLandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [countdown, setCountdown] = useState({
    days: 15,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  // Hero typing effect
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const heroText = "Descubra Sua Casa dos Sonhos... Viva o Futuro Hoje.";

  useEffect(() => {
    if (currentIndex < heroText.length) {
      const timeout = setTimeout(() => {
        setTypedText(prev => prev + heroText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, heroText]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: '🏊', title: 'Piscina', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop' },
    { icon: '💪', title: 'Academia', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop' },
    { icon: '💼', title: 'Espaço Co-working', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop' },
    { icon: '📱', title: 'Casa Inteligente', image: 'https://images.unsplash.com/photo-1558002038-1055e2e8ecea?w=400&h=300&fit=crop' },
    { icon: '🎠', title: 'Área Infantil', image: 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?w=400&h=300&fit=crop' },
  ];

  const benefits = [
    { icon: School, title: 'Escolas de Elite Próximas', description: 'Instituições educacionais premium a poucos minutos' },
    { icon: ShoppingBag, title: 'Compras e Gastronomia', description: 'Experiências de varejo e culinárias de classe mundial' },
    { icon: Car, title: 'Excelente Conectividade', description: 'Fácil acesso às principais vias e transporte público' },
    { icon: TreePine, title: 'Áreas Verdes', description: 'Parques bonitos e áreas de recreação para vida saudável' },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'Proprietária', text: 'Qualidade excepcional e atenção aos detalhes. Verdadeiramente uma casa dos sonhos!' },
    { name: 'Michael Chen', role: 'Investidor', text: 'Oportunidade de investimento excepcional com grande potencial de ROI.' },
    { name: 'Emma Rodriguez', text: 'A combinação perfeita de luxo e conforto. Altamente recomendado!' },
  ];

  const houseTypes = [
    {
      title: 'Apartamento de Luxo',
      price: 'A partir de R$ 850.000',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
      features: ['2-3 quartos', '2 banheiros', 'Varanda gourmet', 'Vista panorâmica'],
      area: '85m² - 120m²',
      description: 'Apartamentos elegantes com acabamentos premium e vista privilegiada'
    },
    {
      title: 'Cobertura Exclusiva',
      price: 'A partir de R$ 2.500.000',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      features: ['4 quartos', '4 banheiros', 'Piscina privativa', 'Terraço gourmet'],
      area: '200m² - 300m²',
      description: 'Coberturas exclusivas com privacidade total e amenities premium'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">Luxuria Homes</div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 md:px-6 py-2 text-sm md:text-base">
            Agendar Visita
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {typedText}
            <span className="animate-pulse">|</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Espaços premium de moradia projetados para conforto, luxo e conveniência.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 md:px-8 py-3 md:py-4 text-base md:text-lg relative overflow-hidden group">
              <span className="relative z-10">Agendar Visita</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 rounded-full px-6 md:px-8 py-3 md:py-4 text-base md:text-lg">
              Fale Conosco
            </Button>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop" 
                alt="Imóvel Moderno"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-gray-800">Sobre o Projeto</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                A Luxuria Homes representa o auge da vida urbana moderna. Localizada no coração do distrito mais 
                prestigioso da cidade, nosso desenvolvimento combina arquitetura de ponta com elegância atemporal. 
                Cada residência é meticulosamente elaborada para proporcionar uma experiência de vida incomparável, 
                com materiais premium, tecnologia de casa inteligente e vistas deslumbrantes.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Com um compromisso com sustentabilidade e luxo, criamos espaços que não apenas atendem às suas 
                necessidades, mas superam suas expectativas. Desde amenities de classe mundial até detalhes de 
                design cuidadosos, cada aspecto da Luxuria Homes é projetado para elevar seu estilo de vida.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-3">
                Mais Informações
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Destaques do Projeto</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: 'Localização Prime', subtitle: 'Centro da Cidade', color: 'bg-blue-100 text-blue-600' },
              { icon: DollarSign, title: 'Faixa de Preço', subtitle: 'R$ 850K - R$ 5M', color: 'bg-green-100 text-green-600' },
              { icon: Building, title: 'Total de Unidades', subtitle: '120 Residências de Luxo', color: 'bg-purple-100 text-purple-600' },
              { icon: Calendar, title: 'Entrega', subtitle: 'Q4 2024', color: 'bg-orange-100 text-orange-600' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="space-y-4">
                    <div className={`w-16 h-16 rounded-full ${item.color} flex items-center justify-center mx-auto`}>
                      <item.icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-gray-600">{item.subtitle}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* House Types Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Conheça Nossos Imóveis</h2>
          <div className="grid lg:grid-cols-2 gap-12">
            {houseTypes.map((house, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={house.image} 
                      alt={house.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-blue-600 text-white px-3 py-1">
                        {house.price}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">{house.title}</h3>
                    <p className="text-gray-600 mb-4">{house.description}</p>
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Square size={16} />
                        <span>{house.area}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {house.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full">
                      Agendar Visita
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <Carousel className="w-full max-w-6xl mx-auto">
            <CarouselContent>
              {[
                { image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=600&fit=crop', caption: 'Relaxe na Piscina' },
                { image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&h=600&fit=crop', caption: 'Cozinhas Modernas' },
                { image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&h=600&fit=crop', caption: 'Vistas Deslumbrantes' },
                { image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=600&fit=crop', caption: 'Interiores de Luxo' },
              ].map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden">
                    <img 
                      src={slide.image} 
                      alt={slide.caption}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                      <h3 className="text-2xl font-bold text-white">{slide.caption}</h3>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Scrolling Features */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Amenities Premium</h2>
          <div className="relative">
            <div className="flex space-x-6 animate-scroll-left">
              {[...features, ...features].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="h-48 bg-gray-200 relative overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="text-4xl">{feature.icon}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800">{feature.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Timer */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Pré-Venda Exclusiva Termina Em:</h2>
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
            {Object.entries(countdown).map(([unit, value]) => (
              <motion.div
                key={unit}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-2xl md:text-4xl font-bold mb-2">{value.toString().padStart(2, '0')}</div>
                <div className="text-xs md:text-sm uppercase tracking-wide">
                  {unit === 'days' ? 'Dias' : unit === 'hours' ? 'Horas' : unit === 'minutes' ? 'Minutos' : 'Segundos'}
                </div>
              </motion.div>
            ))}
          </div>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 rounded-full px-8 py-4 text-lg font-semibold">
            Reservar Agora
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Por Que Escolher Luxuria Homes</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-lg transition-all duration-300">
                  <CardContent className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <benefit.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-gray-800">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h2 
            className="text-5xl font-bold mb-6"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Garanta Seu Futuro Hoje
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Junte-se à comunidade exclusiva de proprietários que descobriram a combinação perfeita de luxo e conveniência.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 rounded-full px-12 py-6 text-xl font-semibold shadow-2xl">
              Reserve Sua Unidade Agora
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Localização Perfeita</h2>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <p className="text-xl text-gray-600">Mapa Interativo</p>
                <p className="text-gray-500">123 Avenida da Luxúria, Centro</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4">
              <h3 className="font-semibold mb-2">Perfeitamente Localizado</h3>
              <p className="text-sm text-gray-600">No coração do centro com fácil acesso a tudo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Extra Information */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <CardContent>
                  <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
                    <Quote className="w-6 h-6 mr-2 text-blue-600" />
                    Depoimentos
                  </h3>
                  <div className="space-y-4">
                    {testimonials.map((testimonial, index) => (
                      <div key={index} className="border-l-4 border-blue-600 pl-4">
                        <p className="text-gray-600 mb-2">"{testimonial.text}"</p>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        </div>
                        <p className="text-sm font-semibold text-gray-800 mt-1">{testimonial.name}</p>
                        {testimonial.role && <p className="text-xs text-gray-500">{testimonial.role}</p>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Financing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <CardContent>
                  <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
                    <DollarSign className="w-6 h-6 mr-2 text-green-600" />
                    Opções de Financiamento
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-2">Planos de Pagamento Flexíveis</h4>
                      <p className="text-sm text-green-700">Cronogramas de pagamento personalizados para atender às suas necessidades</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-2">Parcerias Bancárias</h4>
                      <p className="text-sm text-blue-700">Taxas preferenciais com instituições financeiras líderes</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-800 mb-2">Assistência de Pré-Aprovação</h4>
                      <p className="text-sm text-purple-700">Ajuda com o processo de pré-aprovação de hipoteca</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Developer Credibility */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <CardContent>
                  <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
                    <Award className="w-6 h-6 mr-2 text-purple-600" />
                    Credibilidade do Desenvolvedor
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-8 h-8 text-blue-600" />
                      <div>
                        <h4 className="font-semibold">15+ Anos de Experiência</h4>
                        <p className="text-sm text-gray-600">Líder em desenvolvimento imobiliário de luxo</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Building className="w-8 h-8 text-green-600" />
                      <div>
                        <h4 className="font-semibold">50+ Projetos</h4>
                        <p className="text-sm text-gray-600">Desenvolvimentos concluídos com sucesso</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Award className="w-8 h-8 text-purple-600" />
                      <div>
                        <h4 className="font-semibold">Premiado</h4>
                        <p className="text-sm text-gray-600">Múltiplos reconhecimentos da indústria</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Luxuria Homes</h3>
              <p className="text-gray-400">Redefinindo a vida de luxo no coração da cidade.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Fale Conosco</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>+55 (11) 1234-5678</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>contato@luxuriahomes.com.br</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>123 Avenida da Luxúria, Centro</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Mantenha-se Conectado</h4>
              <p className="text-gray-400 mb-4">Inscreva-se para receber atualizações e ofertas exclusivas.</p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
                Inscrever-se
              </Button>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 Luxuria Homes. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}