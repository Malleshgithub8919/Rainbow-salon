import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Check, ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { formatServicePrice, getServicePriceRange, serviceCategories } from '../data/services'
import { toDateInputValue, formatDate } from '../utils/dateUtils'
import { isValidIndianMobile } from '../utils/validation'
import { whatsappUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from '../components/common/BrandIcons'
import contactBanner from '../assets/contact-banner.webp'
import '../styles/booking.css'

const formatINR = amount => `₹${amount.toLocaleString('en-IN')}`

export default function Booking() {
  const [params] = useSearchParams()
  const preCategory = params.get('category') === 'gents' ? 'gents' : 'women'
  const preService = params.get('service')
  const [step, setStep] = useState(1)
  const [category, setCategory] = useState(preCategory)
  const [priceType, setPriceType] = useState('regular')
  const [selected, setSelected] = useState(preService ? [preService] : [])
  const [date, setDate] = useState('')
  const [period, setPeriod] = useState('')
  const [customer, setCustomer] = useState({ name: '', phone: '', notes: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const today = toDateInputValue(new Date())
  const services = serviceCategories[category]
  const chosen = services.filter(service => selected.includes(service.id))
  const totalRange = useMemo(() => chosen.reduce((total, service) => {
    const price = getServicePriceRange(service, priceType)
    return { min: total.min + price.min, max: total.max + price.max }
  }, { min: 0, max: 0 }), [chosen, priceType])
  const totalLabel = totalRange.min === totalRange.max
    ? formatINR(totalRange.min)
    : `${formatINR(totalRange.min)}–${formatINR(totalRange.max)}`

  const next = () => {
    setError('')
    if (step === 2 && !chosen.length) return setError('Please select at least one service.')
    if (step === 4 && !date) return setError('Please select an appointment date.')
    if (step === 5 && !period) return setError('Please select a preferred time period.')
    if (step === 6) {
      if (!customer.name.trim()) return setError('Please enter your name.')
      if (!isValidIndianMobile(customer.phone)) return setError('Please enter a valid 10-digit Indian mobile number.')
    }
    setStep(current => current + 1)
  }
  const back = () => { setError(''); setStep(current => Math.max(1, current - 1)) }
  const toggleService = id => setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id])
  const confirm = () => {
    const selectedRate = priceType === 'member' ? 'Member rate where available; regular-only rates otherwise' : 'Regular rate'
    const text = `Hello, I would like to request an appointment.\n\nCustomer name: ${customer.name}\nPhone: ${customer.phone}\nCategory: ${category === 'women' ? 'Women' : 'Gents'}\nPrice type: ${selectedRate}\nSelected services: ${chosen.map(service => `${service.name} (${formatServicePrice(service, priceType)})`).join(', ')}\nEstimated total: ${totalLabel}\nAppointment date: ${formatDate(date)}\nPreferred time period: ${period} (exact time to be confirmed)\nAdditional notes: ${customer.notes || 'None'}\n\nThis is an appointment request, not a confirmed booking.`
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  if (sent) return <section className="section booking-success"><div className="container success-card">
    <div className="success-icon"><Check/></div><span className="eyebrow">Request sent</span><h1>Your request is with WhatsApp.</h1>
    <p>The salon team can confirm the exact appointment time and service duration through WhatsApp.</p>
    <div className="confirmation-warning">Your slot is confirmed only after the salon replies on WhatsApp.</div>
    <p><strong>Appointment requests are manually confirmed by the salon.</strong> No slot has been reserved automatically.</p>
    <Link className="button" to="/">Return home</Link>
  </div></section>

  return <section className="section booking-section"><div className="container">
    <div className="booking-heading">
      <span className="eyebrow">Appointment request</span>
      <h1>Plan your visit</h1>
      <img className="booking-banner-image" src={contactBanner} alt="Rainbow Luxury Unisex Salon & Spa services and brand banner" loading="eager" fetchPriority="high" decoding="async"/>
    </div>
    <div className="booking-layout">
      <aside className="booking-progress">{['Category', 'Services', 'Summary', 'Date', 'Time', 'Details', 'Review'].map((label, index) =>
        <div key={label} className={step === index + 1 ? 'active' : step > index + 1 ? 'done' : ''}><span>{step > index + 1 ? <Check size={14}/> : index + 1}</span><b>{label}</b></div>)}
      </aside>
      <div className="booking-panel-main">
        {step === 1 && <>
          <span className="step-label">Step 1 of 7</span><h2>Who is this visit for?</h2>
          <div className="choice-grid">{['women', 'gents'].map(value =>
            <button key={value} className={category === value ? 'choice active' : 'choice'} onClick={() => { setCategory(value); setSelected([]) }}>
              <strong>{value === 'women' ? 'Women' : 'Gents'}</strong><small>{value === 'women' ? 'Hair, beauty & spa' : 'Hair, beard & grooming'}</small>
            </button>)}
          </div>
          <h3 className="booking-subheading">Choose a price type</h3>
          <div className="choice-grid price-choice-grid">
            <button className={priceType === 'regular' ? 'choice active' : 'choice'} onClick={() => setPriceType('regular')}><strong>Regular</strong><small>Standard salon rates</small></button>
            <button className={priceType === 'member' ? 'choice active' : 'choice'} onClick={() => setPriceType('member')}><strong>Member</strong><small>Member rates where offered</small></button>
          </div>
          <p className="field-help">Make-up and mehandi, along with some gents' grooming services, are regular-price only. The salon will confirm membership and final pricing.</p>
        </>}
        {step === 2 && <>
          <span className="step-label">Step 2 of 7</span><h2>Select one or more services</h2>
          <div className="service-select-list">{services.map(service =>
            <label key={service.id} className={selected.includes(service.id) ? 'selected' : ''}>
              <input type="checkbox" checked={selected.includes(service.id)} onChange={() => toggleService(service.id)}/>
              <span><strong>{service.name}</strong><small>{service.category}</small></span>
              <b>{formatServicePrice(service, priceType)}{priceType === 'member' && service.memberPrice === null ? ' · Regular only' : ''}</b>
            </label>)}
          </div>
        </>}
        {step === 3 && <>
          <span className="step-label">Step 3 of 7</span><h2>Your selection</h2>
          <div className="selection-summary">{chosen.map(service =>
            <div key={service.id}><span><strong>{service.name}</strong><small>{service.category}{priceType === 'member' && service.memberPrice === null ? ' · Regular price only' : ''}</small></span><b>{formatServicePrice(service, priceType)}</b></div>)}
          </div>
          <div className="total-row"><span>Estimated total · {priceType === 'member' ? 'Member' : 'Regular'}</span><strong>{totalLabel}<small>Final price confirmed by salon</small></strong></div>
        </>}
        {step === 4 && <>
          <span className="step-label">Step 4 of 7</span><h2>Choose an appointment date</h2>
          <label className="date-field"><CalendarDays/><input type="date" min={today} value={date} onChange={event => setDate(event.target.value)}/></label>
          <p className="field-help">Past dates cannot be selected.</p>
        </>}
        {step === 5 && <>
          <span className="step-label">Step 5 of 7</span><h2>Preferred time period</h2>
          <div className="period-grid">{['Morning', 'Afternoon', 'Evening'].map(value =>
            <button key={value} className={period === value ? 'active' : ''} onClick={() => setPeriod(value)}>{value}</button>)}
          </div>
          <p className="field-help">Choose a preferred period only. Exact appointment time and service duration are confirmed by the salon; no live slots are reserved.</p>
        </>}
        {step === 6 && <>
          <span className="step-label">Step 6 of 7</span><h2>Your details</h2>
          <div className="booking-form">
            <label>Customer name<input value={customer.name} onChange={event => setCustomer({ ...customer, name: event.target.value })} autoComplete="name" placeholder="Full name"/></label>
            <label>Indian mobile number<input value={customer.phone} onChange={event => setCustomer({ ...customer, phone: event.target.value.replace(/\D/g, '').slice(0, 10) })} inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number"/></label>
            <label>Additional notes (optional)<textarea rows="4" value={customer.notes} onChange={event => setCustomer({ ...customer, notes: event.target.value })} placeholder="Preferred stylist, occasion or special request"/></label>
          </div>
        </>}
        {step === 7 && <>
          <span className="step-label">Step 7 of 7</span><h2>Review appointment request</h2>
          <div className="review-grid">
            <div><small>Category</small><strong>{category === 'women' ? 'Women' : 'Gents'}</strong></div>
            <div><small>Price type</small><strong>{priceType === 'member' ? 'Member rates where available' : 'Regular'}</strong></div>
            <div><small>Date</small><strong>{formatDate(date)}</strong></div><div><small>Preferred time</small><strong>{period} · exact time to be confirmed</strong></div>
            <div><small>Customer</small><strong>{customer.name}</strong></div><div><small>Phone</small><strong>{customer.phone}</strong></div>
            <div><small>Notes</small><strong>{customer.notes || 'None'}</strong></div>
          </div>
          <div className="review-services"><strong>{chosen.map(service => service.name).join(', ')}</strong><span>{totalLabel} · {priceType === 'member' ? 'Member' : 'Regular'} pricing</span></div>
          <div className="confirmation-warning">Your preferred period and estimated prices are requests only. The salon will confirm exact timing, duration and final pricing.</div>
        </>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="booking-actions">
          {step > 1 && <button className="button button-outline" onClick={back}><ArrowLeft size={17}/> Back</button>}
          <button className="button" onClick={step === 7 ? confirm : next}>{step === 7 ? <><WhatsAppIcon size={17} className="whatsapp-brand-icon" />Confirm on WhatsApp</> : <>Continue <ArrowRight size={17}/></>}</button>
        </div>
      </div>
    </div>
  </div></section>
}
