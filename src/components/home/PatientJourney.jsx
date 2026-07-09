import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './PatientJourney.css';

const MessageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>);
const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>);
const CarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>);
const HospitalIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v4"/><path d="M14 8h-4"/><path d="M16 22h4a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/><path d="M2 22h4"/><path d="M22 22H2"/><path d="M4 9h4v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2Z"/></svg>);
const SmileIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>);

const steps = [
  {
    num: 1,
    icon: <MessageIcon />,
    title: 'Free Consultation',
    desc: 'Send us your X-ray or photos via WhatsApp. Our doctors will evaluate and create a personalized treatment plan with a price quote.',
    color: '#00C9DB'
  },
  {
    num: 2,
    icon: <CalendarIcon />,
    title: 'Plan Your Trip',
    desc: 'Once you approve the plan, we help you schedule your flights. We take care of the hotel booking and VIP airport transfer.',
    color: '#007B8A'
  },
  {
    num: 3,
    icon: <CarIcon />,
    title: 'Arrival in Istanbul',
    desc: 'Our VIP vehicle will pick you up from the airport and take you to your hotel. Rest and get ready for your clinic visit.',
    color: '#0A1F44'
  },
  {
    num: 4,
    icon: <HospitalIcon />,
    title: 'Treatment Begins',
    desc: 'We transfer you to the clinic. Our specialists begin your treatment using state-of-the-art equipment.',
    color: '#007B8A'
  },
  {
    num: 5,
    icon: <SmileIcon />,
    title: 'Your Perfect Smile',
    desc: 'Treatment completed! Enjoy your new smile and explore beautiful Istanbul before heading home with confidence.',
    color: '#00C9DB'
  }
];

const PatientJourney = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="journey-sec" ref={ref}>
      <SectionHeading 
        cursive="Simple & Stress-Free"
        title="Your Journey to a Perfect Smile"
        highlight="Journey"
        subtitle="We've streamlined the entire process so you can focus on your recovery and enjoying your new smile."
      />

      {/* Desktop: Horizontal timeline */}
      <div className="journey__horizontal">
        {/* Connecting line */}
        <div className="journey__line"></div>

        <div className="journey__steps-row">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className={`journey__step-h animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              {/* Step number circle on the line */}
              <div className="journey__num-circle">
                <span className="journey__num">{step.num}</span>
              </div>

              {/* Card below */}
              <div className="journey__card-h">
                <div className="journey__card-icon">
                  {step.icon}
                </div>
                <h3 className="journey__card-title">{step.title}</h3>
                <p className="journey__card-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: Vertical timeline */}
      <div className="journey__vertical">
        <div className="journey__v-line"></div>
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`journey__step-v animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${idx * 0.15}s` }}
          >
            <div className="journey__v-num-circle">
              <span>{step.num}</span>
            </div>
            <div className="journey__v-card">
              <div className="journey__card-icon">{step.icon}</div>
              <h3 className="journey__card-title">{step.title}</h3>
              <p className="journey__card-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PatientJourney;
