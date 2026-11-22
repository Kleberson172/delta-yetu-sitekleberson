import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Clock3,
  DraftingCompass,
  Gem,
  Handshake,
  House,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Send,
  Users,
} from 'lucide-react';
import {
  ConsultationBand,
  Eyebrow,
  SectionTitle,
} from '@/components/site-content';
import {
  email,
  phone,
  phoneLink,
  whatsappLink,
} from '@/data/site';

export default function ContactPage() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const tel = String(form.get('telephone') || '').trim();
    const mail = String(form.get('email') || '').trim();
    const service = String(form.get('service') || '').trim();
    const text = String(form.get('message') || '').trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = 'Introduza o seu nome completo.';
    if (tel.length < 6) next.telephone = 'Introduza um telefone válido.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) next.email = 'Introduza um email válido.';
    if (!service) next.service = 'Seleccione o tipo de serviço.';
    if (text.length < 10) next.message = 'A mensagem deve ter pelo menos 10 caracteres.';
    if (text.length > 500) next.message = 'A mensagem não pode exceder 500 caracteres.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus('Verifique os campos assinalados antes de continuar.');
      return;
    }
    const subject = encodeURIComponent(`Pedido de consulta — ${service}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nTelefone: ${tel}\nEmail: ${mail}\nServiço: ${service}\n\nMensagem:\n${text}`,
    );
    setStatus('O seu programa de email será aberto para enviar o pedido.');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  const contactCards = [
    { icon: <Phone />, title: 'Telefone', main: phone, note: 'Disponível para chamadas e WhatsApp.', href: `tel:${phoneLink}` },
    { icon: <Mail />, title: 'Email', main: email, note: 'Respondemos em até 24 horas.', href: `mailto:${email}` },
    { icon: <MapPin />, title: 'Localização', main: <>Morada: House A7, 3º Andar,<br />Bairro São Paulo — Luanda,<br />Angola — 0000</>, note: 'Ver no Google Maps', href: 'https://maps.google.com/?q=Bairro+Sao+Paulo+Luanda+Angola' },
    { icon: <Clock3 />, title: 'Horário de Atendimento', main: <>Segunda – Sexta<br />08:00 – 18:00<br />Sábado 08:00 – 13:00</>, note: 'Domingo Encerrado', href: null },
  ];

  return (
    <>
      <section
        className="contact-hero hero-image"
        style={{ backgroundImage: "url('/images/portfolio/moradia-villa-entardecer.webp')" }}
      >
        <div className="hero-scrim" />
        <div className="contact-copy">
          <Eyebrow>Contacto</Eyebrow>
          <h1>Vamos<br />construir o seu<br /><b>próximo capítulo.</b></h1>
          <p>Fale connosco. A nossa equipa está pronta para ouvir as suas ideias e transformar o seu espaço em algo extraordinário.</p>
          <div className="contact-promises">
            <span><Handshake />Atendimento<br />Personalizado<small>Do primeiro contacto à entrega do projecto.</small></span>
            <span><Gem />Soluções à Medida<small>Arquitectura que se adapta ao seu estilo de vida.</small></span>
            <span><DraftingCompass />Resultados Reais<small>Projectos que inspiram e valorizam.</small></span>
          </div>
          <span className="contact-caption">MAIS DO QUE PROJECTOS, CRIAMOS LARES.</span>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <Eyebrow>Marcar Consulta</Eyebrow>
          <h2>Solicite uma Consulta</h2>
          <p>Preencha o formulário e a nossa equipa entrará em contacto o mais breve possível.</p>
          <div className="form-row">
            <label>
              Nome completo *
              <input name="name" placeholder="O seu nome" autoComplete="name" data-testid="input-name" />
              {errors.name && <small className="field-error">{errors.name}</small>}
            </label>
            <label>
              Telefone *
              <input name="telephone" placeholder="+244 ..." autoComplete="tel" data-testid="input-telephone" />
              {errors.telephone && <small className="field-error">{errors.telephone}</small>}
            </label>
          </div>
          <label>
            Email *
            <input name="email" type="email" placeholder="nome@email.com" autoComplete="email" data-testid="input-email" />
            {errors.email && <small className="field-error">{errors.email}</small>}
          </label>
          <label>
            Tipo de serviço
            <select name="service" defaultValue="" data-testid="select-service">
              <option value="" disabled>Seleccione um serviço</option>
              <option>Arquitectura</option>
              <option>Design de Interiores</option>
              <option>Projecto Residencial</option>
              <option>Projecto Comercial</option>
              <option>Projecto Industrial</option>
              <option>Planeamento &amp; Consultoria</option>
              <option>Outro</option>
            </select>
            {errors.service && <small className="field-error">{errors.service}</small>}
          </label>
          <label>
            Mensagem *
            <textarea
              name="message"
              rows={4}
              maxLength={500}
              placeholder="Conte-nos um pouco sobre o seu projecto..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              data-testid="input-message"
            />
            <span className={`message-count ${message.length > 470 ? 'count-warn' : ''}`}>{message.length}/500</span>
            {errors.message && <small className="field-error">{errors.message}</small>}
          </label>
          <button className="submit-button" type="submit" data-testid="button-send-message">
            Enviar Mensagem <Send size={16} />
          </button>
          {status && <p className="form-status" role="status" data-testid="status-contact">{status}</p>}
          <span className="privacy-note"><ShieldCheck size={13} /> Os seus dados estão seguros connosco.</span>
        </form>
      </section>
      <section className="contact-details section-frame">
        <SectionTitle
          eyebrow="Os nossos contactos"
          title="Estamos sempre por perto."
          copy="Visite-nos, ligue ou envie um email. Será um prazer recebê-lo."
        />
        <div className="contact-info-grid">
          {contactCards.map((item) => (
            <article className="contact-info" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith('https') ? '_blank' : undefined}
                  rel={item.href.startsWith('https') ? 'noreferrer' : undefined}
                >
                  {item.main}
                </a>
              ) : <p>{item.main}</p>}
              {item.title === 'Telefone' && (
                <a className="whatsapp-action" href={whatsappLink} target="_blank" rel="noreferrer" data-testid="link-whatsapp">
                  Contactar via WhatsApp <ArrowUpRight size={12} />
                </a>
              )}
              <small>{item.note}</small>
            </article>
          ))}
        </div>
        <div className="office-panel">
          <div className="map-illustration">
            <span className="map-label map-ilha">ILHA DE<br />LUANDA</span>
            <span className="map-label map-marginal">MARGINAL</span>
            <span className="map-label map-maculusso">MACULUSSO</span>
            <span className="map-label map-saopaulo">SÃO PAULO</span>
            <span className="map-label map-maianga">MAIANGA</span>
            <div className="map-pin">
              <MapPin size={26} fill="currentColor" />
              <span>Delta Yetu<br /><small>House A7, 3º Andar<br />Bairro São Paulo — Luanda</small></span>
            </div>
          </div>
          <div className="office-visit">
            <img
              src="/images/portfolio/comercial-cafe-tijolo-madeira.webp"
              alt="Interior de café acolhedor com tijolo aparente e mobiliário de madeira."
              loading="lazy"
            />
            <div>
              <h3>Visite o nosso escritório</h3>
              <p>Um espaço pensado para recebê-lo com conforto, mostrar as nossas soluções e discutir o seu projecto com a nossa equipa de especialistas.</p>
              <a href="https://maps.google.com/?q=Bairro+Sao+Paulo+Luanda+Angola" target="_blank" rel="noreferrer" data-testid="link-directions">
                Obter Direcções <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="why-contact section-frame">
        <div><Eyebrow>Porquê falar connosco?</Eyebrow><h2>Cada grande projecto começa com uma conversa.</h2></div>
        <div className="why-items">
          {[
            ['Resposta Rápida', 'Atendimento em até 24 horas.', <MessageCircle />],
            ['Equipa Especializada', 'Profissionais experientes ao seu lado.', <Users />],
            ['Soluções Personalizadas', 'Projectos feitos para a sua realidade.', <DraftingCompass />],
            ['Compromisso com Resultados', 'Do conceito à construção.', <House />],
          ].map(([title, text, icon]) => (
            <article key={String(title)}>{icon}<b>{title}</b><p>{text}</p></article>
          ))}
        </div>
      </section>
      <ConsultationBand />
    </>
  );
}
