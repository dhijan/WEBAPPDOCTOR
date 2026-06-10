const { useState, useMemo } = React;

// Sample app navigation data
const pageItems = [
  { id: 'splash', label: 'Landing', icon: '🏥' },
  { id: 'login', label: 'Login', icon: '🔑' },
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'appointments', label: 'Appointments', icon: '📅' },
  { id: 'doctor', label: 'Doctor Profile', icon: '🩺' },
  { id: 'reports', label: 'Reports', icon: '📄' },
  { id: 'prescriptions', label: 'Prescriptions', icon: '💊' },
  { id: 'medication', label: 'Medication', icon: '🌿' },
  { id: 'billing', label: 'Billing', icon: '💳' },
  { id: 'video', label: 'Video Consult', icon: '🎥' },
  { id: 'patient', label: 'Patient Profile', icon: '👤' },
  { id: 'settings', label: 'Settings', icon: '⚙️' }
];

// Sample medical data for the app
const sampleDoctors = [
  { name: 'Dr. Asha Sharma', specialty: 'General Physician', status: 'Available', rating: 4.9 },
  { name: 'Dr. Rohan Karki', specialty: 'Cardiologist', status: 'Online', rating: 4.8 },
  { name: 'Dr. Nisha Patel', specialty: 'Dermatologist', status: 'Next free 2h', rating: 4.7 }
];

const sampleAppointments = [
  { title: 'Dental Checkup', when: '10 Jun · 10:30 AM', type: 'Clinic', status: 'Confirmed' },
  { title: 'Cardiology Visit', when: '14 Jun · 2:00 PM', type: 'Online', status: 'Scheduled' },
  { title: 'Wellness Review', when: '18 Jun · 11:00 AM', type: 'Clinic', status: 'Confirmed' }
];

const sampleReports = [
  { title: 'Blood Test', date: '05 Jun', status: 'Normal' },
  { title: 'Ultrasound', date: '02 Jun', status: 'Review' },
  { title: 'Heart Scan', date: '28 May', status: 'Stable' }
];

const samplePrescriptions = [
  { name: 'Amoxicillin 500mg', dosage: '1 tablet • 3× / day', note: 'After food' },
  { name: 'Vitamin D', dosage: '1 capsule • Weekly', note: 'Morning dose' },
  { name: 'Livospirin', dosage: '1 tablet • Daily', note: 'With water' }
];

const sampleMedications = [
  { name: 'Paracetamol', info: 'Fever and mild pain relief.', dosage: '500mg every 4-6 hours.', warning: 'Do not exceed 4g per day.' },
  { name: 'Ibuprofen', info: 'Pain relief and inflammation support.', dosage: '200-400mg every 6 hours.', warning: 'Take with food.' },
  { name: 'Cetirizine', info: 'Allergy symptom relief.', dosage: '10mg once daily.', warning: 'May cause drowsiness.' }
];

const samplePayments = [
  { invoice: '1021', date: '25 May', amount: '$80', status: 'Paid' },
  { invoice: '1029', date: '08 Jun', amount: '$120', status: 'Pending' }
];

const samplePatient = {
  name: 'Bishal Khatiwada', id: 'DC+2048', age: 34, bloodGroup: 'O+', phone: '+1 555 123 0123', address: 'Sunset Avenue, Kathmandu', history: 'Hypertension, seasonal allergies', insurance: 'HealthPlus Platinum'
};

// Reusable button component with variants
function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center rounded-[16px] px-4 py-3 text-sm font-semibold transition duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-blue-400';
  const variants = {
    primary: 'bg-sky-600 text-white hover:bg-sky-700 shadow-lg shadow-sky-500/20',
    secondary: 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-50',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100'
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

// Glassmorphism card wrapper
function Card({ children, className = '' }) {
  return <div className={`glass-card ${className}`}>{children}</div>;
}

// Accessible input component with label
function Input({ label, ...props }) {
  return (
    <label className="block space-y-2 text-sm text-slate-700">
      <span className="font-medium">{label}</span>
      <input className="w-full rounded-[16px] border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition duration-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-200" {...props} />
    </label>
  );
}

// Consistent header area for screens
function Header({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-[20px] bg-white/80 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-sky-600">Dr. Care+</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Sidebar({ activePage, onSelect }) {
  return (
    <aside className="hidden lg:flex lg:w-[280px] lg:flex-col lg:gap-4">
      <div className="rounded-[32px] bg-white/85 p-6 shadow-xl shadow-slate-200/30 backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-3xl bg-sky-600 text-2xl text-white shadow-lg shadow-sky-500/20">✚</div>
          <div>
            <p className="text-sm text-slate-500">Welcome back,</p>
            <p className="text-lg font-semibold text-slate-900">Bishal</p>
          </div>
        </div>
        <nav className="grid gap-2">
          {pageItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`group flex items-center gap-4 rounded-3xl px-4 py-3 text-left transition duration-200 ${activePage === item.id ? 'bg-sky-600 text-white shadow-lg shadow-sky-400/20' : 'text-slate-700 hover:bg-slate-100'}`}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="rounded-[32px] bg-gradient-to-br from-slate-900 via-slate-800 to-sky-700 p-6 text-white shadow-xl shadow-slate-800/20">
        <p className="text-sm uppercase tracking-[0.24em] text-sky-200">Health summary</p>
        <p className="mt-4 text-3xl font-semibold">Active wellness</p>
        <p className="mt-3 text-sm leading-6 text-slate-200">Manage care, appointments, reports and consultations in one premium workspace.</p>
      </div>
    </aside>
  );
}

function BottomNav({ activePage, onSelect }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-3xl overflow-x-auto rounded-t-[24px] border-t border-slate-200 bg-white/95 px-3 py-3 shadow-2xl shadow-slate-200/40 backdrop-blur-xl lg:hidden">
      <div className="flex gap-2 whitespace-nowrap">
        {pageItems.slice(2).map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`inline-flex min-w-[64px] flex-col items-center justify-center gap-1 rounded-3xl px-3 py-2 text-xs font-semibold transition ${activePage === item.id ? 'bg-sky-600 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
            aria-label={item.label}
          >
            <span>{item.icon}</span>
            <span>{item.label.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

function DoctorCard({ doctor }) {
  return (
    <Card className="border border-white/80 px-5 py-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-600">{doctor.specialty}</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">{doctor.name}</h3>
        </div>
        <div className="grid h-16 w-16 place-items-center rounded-3xl bg-sky-100 text-2xl">🩺</div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700">{doctor.status}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">{doctor.rating} ⭐</span>
      </div>
    </Card>
  );
}

function AppointmentCard({ appointment }) {
  return (
    <Card className="border border-white/80 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-lg font-semibold text-slate-900">{appointment.title}</p>
          <p className="mt-2 text-sm text-slate-600">{appointment.when}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{appointment.type}</span>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>{appointment.status}</span>
        <Button variant="ghost" className="px-3 py-2">Details</Button>
      </div>
    </Card>
  );
}

function SplashScreen({ onNavigate }) {
  return (
    <div className="grid min-h-screen place-items-center px-6 py-10 lg:px-10">
      <div className="w-full max-w-3xl rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-2xl shadow-slate-300/30 backdrop-blur-xl lg:p-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-600 text-3xl text-white shadow-lg shadow-sky-400/30">✚</div>
            <p className="mt-6 text-sm uppercase tracking-[0.32em] text-sky-600">Dr. Care+</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900 lg:text-5xl">Premium modern healthcare. Anytime, anywhere.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">A clean medical dashboard for appointments, prescriptions, reports, billing, consultations and patient care.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => onNavigate('login')} className="sm:min-w-[180px]">Get Started</Button>
              <Button variant="secondary" onClick={() => onNavigate('dashboard')} className="sm:min-w-[180px]">Explore Demo</Button>
            </div>
          </div>
          <div className="grid gap-4 rounded-[32px] border border-slate-200 bg-slate-50 p-6 shadow-lg shadow-slate-200/40">
            <div className="rounded-[24px] bg-gradient-to-br from-sky-600 to-slate-700 px-5 py-6 text-white shadow-xl shadow-sky-500/20">
              <p className="text-sm uppercase tracking-[0.28em] text-sky-200">Care summary</p>
              <p className="mt-4 text-3xl font-semibold">Fast, safe & connected</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-[24px] bg-white px-4 py-4 shadow-sm">
                <span className="mt-1 text-2xl">📅</span>
                <div>
                  <p className="font-semibold text-slate-900">All appointments</p>
                  <p className="text-sm text-slate-500">Organized with reminders and notes.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-[24px] bg-white px-4 py-4 shadow-sm">
                <span className="mt-1 text-2xl">💊</span>
                <div>
                  <p className="font-semibold text-slate-900">Prescriptions</p>
                  <p className="text-sm text-slate-500">Medication plans and dosage tracking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginScreen({ onNavigate }) {
  const [role, setRole] = useState('staff');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [qrGenerated, setQrGenerated] = useState(false);

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-10 lg:px-10">
      <div className="w-full rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-2xl shadow-slate-300/30 backdrop-blur-xl lg:p-12">
        <Header title="Welcome Back" subtitle="Login securely with the right workflow for your role." action={null} />
        <div className="grid gap-6">
          <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">Login as</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {['staff', 'patient'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`rounded-[18px] border px-4 py-3 text-left text-sm font-medium transition ${role === item ? 'border-sky-600 bg-sky-50 text-slate-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
                >
                  <span className="block text-base font-semibold">
                    {item === 'staff' ? 'Doctor / Staff' : 'Patient'}
                  </span>
                  <span className="mt-1 block text-sm text-slate-500">
                    {item === 'staff' ? 'Phone + OTP or Google sign-in' : 'Generate QR code to sign in'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {role === 'staff' ? (
            <div className="grid gap-6">
              <Input label="Phone number" placeholder="+1 555 123 0123" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input label="Enter OTP" placeholder="123456" value={otp} onChange={(e) => setOtp(e.target.value)} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Button onClick={() => onNavigate('dashboard')}>Continue</Button>
                <Button variant="secondary">Continue with Google</Button>
              </div>
              <p className="text-sm text-slate-500">Doctor and staff can sign in with their phone number and OTP, or use Google authentication.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              <div className="rounded-[22px] border border-slate-200 bg-white p-6 text-center shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Patient QR login</p>
                <p className="mt-4 text-slate-700">Tap generate to create your secure login QR code. Then show it at the clinic or scanner to enter.</p>
              </div>
              {qrGenerated ? (
                <div className="rounded-[32px] bg-slate-950 p-6 text-white shadow-lg shadow-slate-900/30">
                  <div className="mb-6 grid place-items-center rounded-[24px] bg-white/10 p-6">
                    <p className="text-6xl">🔲</p>
                  </div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Secure QR generated</p>
                  <p className="mt-4 text-sm leading-6 text-slate-300">Show this QR code at the clinic kiosk or patient scanner to sign in instantly.</p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button onClick={() => onNavigate('dashboard')} className="w-full sm:w-auto">Use QR to log in</Button>
                    <Button variant="secondary" onClick={() => setQrGenerated(false)} className="w-full sm:w-auto">Regenerate</Button>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 rounded-[22px] border border-slate-200 bg-white p-6">
                  <p className="text-slate-700">Your QR code will appear here for quick patient login.</p>
                  <Button variant="secondary" onClick={() => setQrGenerated(true)}>Generate QR</Button>
                </div>
              )}
              <p className="text-sm text-slate-500">Patient login uses a one-time QR credential for a faster, secure workflow.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DashboardScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Patient Dashboard" subtitle="A clean hub for your medical care, specialists, and latest updates." action={<Button variant="secondary">View profile</Button>} />
      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-sky-600">Good afternoon</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">Bishal, your care is on track.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Book appointments, review reports, and join video consultations with confidence.</p>
              </div>
              <div className="grid h-28 w-28 place-items-center rounded-[26px] bg-sky-100 text-4xl text-sky-700">🩺</div>
            </div>
          </Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-600">Today’s check</p>
              <div className="mt-4 space-y-4">
                <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-700">Next appointment with Dr. Rohan Karki at 2:00 PM.</div>
                <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-700">Prescriptions ready at pharmacy for pickup.</div>
              </div>
            </Card>
            <Card className="p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-600">Health summary</p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-[24px] bg-white p-4 shadow-sm">Appointments: <strong>3</strong></div>
                <div className="rounded-[24px] bg-white p-4 shadow-sm">Reports: <strong>8</strong></div>
                <div className="rounded-[24px] bg-white p-4 shadow-sm">Pending invoices: <strong>1</strong></div>
              </div>
            </Card>
          </div>
          <div className="grid gap-6">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="p-5">
                <p className="text-sm text-slate-500">Upcoming Visit</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">Cardiology Online</p>
              </Card>
              <Card className="p-5">
                <p className="text-sm text-slate-500">Medication</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">4 active prescriptions</p>
              </Card>
              <Card className="p-5">
                <p className="text-sm text-slate-500">Billing</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">$120 due</p>
              </Card>
            </div>
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Available specialists</h2>
                <Button variant="secondary">Explore</Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {sampleDoctors.map((doctor) => <DoctorCard key={doctor.name} doctor={doctor} />)}
              </div>
            </div>
          </div>
        </div>
        <aside className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Patient</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900">{samplePatient.name}</h3>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-3xl bg-sky-100 text-2xl">BK</div>
            </div>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p>ID: <span className="font-medium text-slate-900">{samplePatient.id}</span></p>
              <p>Age: <span className="font-medium text-slate-900">{samplePatient.age}</span></p>
              <p>Blood: <span className="font-medium text-slate-900">{samplePatient.bloodGroup}</span></p>
            </div>
          </Card>
          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-600">Quick links</p>
            <div className="mt-5 grid gap-3">
              <Button variant="secondary" className="w-full">Book Appointment</Button>
              <Button variant="secondary" className="w-full">Message Doctor</Button>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function AppointmentsScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Appointments" subtitle="Review upcoming visits and manage your schedule." action={<Button variant="secondary">New appointment</Button>} />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-600">This month</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">June 2026</h2>
            </div>
            <Button variant="secondary">Filter</Button>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 7 }).map((_, index) => (
              <div key={index} className={`rounded-3xl border p-4 text-center ${[5, 12, 19].includes(index) ? 'bg-sky-600 text-white border-transparent' : 'bg-white text-slate-700 border-slate-200'}`}>
                {index + 1}
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Next visits</p>
          <div className="mt-5 space-y-4">
            {sampleAppointments.map((appointment) => (
              <AppointmentCard key={appointment.title} appointment={appointment} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function DoctorProfileScreen() {
  const doctor = sampleDoctors[1];
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Doctor Profile" subtitle="Everything you need to know about your specialist." action={<Button variant="secondary">Book now</Button>} />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Specialist</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">{doctor.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{doctor.specialty}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-700">
                <span className="rounded-full bg-slate-100 px-3 py-1">{doctor.status}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">{doctor.rating} ★ Rating</span>
              </div>
            </div>
            <div className="grid h-24 w-24 place-items-center rounded-[28px] bg-sky-100 text-4xl">🩺</div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Card className="border border-white/80 p-5">
              <p className="text-sm text-slate-500">Availability</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">Mon–Fri · 9 AM–5 PM</p>
            </Card>
            <Card className="border border-white/80 p-5">
              <p className="text-sm text-slate-500">Fees</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">$60 online · $90 clinic</p>
            </Card>
          </div>
          <Card className="border border-white/80 p-5">
            <p className="text-sm font-semibold text-slate-900">Patient Reviews</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">“Very professional, clear explanation and friendly consultation. I felt heard and supported.”</p>
          </Card>
        </Card>
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Specialty</p>
          <div className="mt-5 space-y-4 text-sm text-slate-700">
            <p>Heart wellness, hypertension care, chronic follow-ups, lifestyle counseling, and medication management.</p>
            <p>Interactive video consultations, secure patient history review, and lab result monitoring.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Reports" subtitle="Track lab results and status at a glance." action={<Button variant="secondary">Upload report</Button>} />
      <div className="grid gap-6 lg:grid-cols-2">
        {sampleReports.map((report) => (
          <Card key={report.title} className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xl font-semibold text-slate-900">{report.title}</p>
                <p className="mt-2 text-sm text-slate-600">{report.date}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{report.status}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">Review your latest medical insights and share them with your care team.</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PrescriptionsScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Prescriptions" subtitle="Your current medication plan and refill guidance." action={<Button variant="secondary">Request refill</Button>} />
      <div className="grid gap-6 lg:grid-cols-2">
        {samplePrescriptions.map((prescription) => (
          <Card key={prescription.name} className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xl font-semibold text-slate-900">{prescription.name}</p>
                <p className="mt-2 text-sm text-slate-600">{prescription.dosage}</p>
              </div>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-sm text-sky-700">Active</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">{prescription.note}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MedicationScreen() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () => sampleMedications.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Medication Information" subtitle="Search drug details, dosage guidance and warnings." />
      <Input label="Search medication" placeholder="Paracetamol, Ibuprofen..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((medicine) => (
          <Card key={medicine.name} className="p-6">
            <p className="text-lg font-semibold text-slate-900">{medicine.name}</p>
            <p className="mt-3 text-sm text-slate-600">{medicine.info}</p>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p><span className="font-semibold">Dosage:</span> {medicine.dosage}</p>
              <p><span className="font-semibold">Warnings:</span> {medicine.warning}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function BillingScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Billing" subtitle="Secure payment history and outstanding balances." action={<Button variant="secondary">Download invoice</Button>} />
      <Card className="p-6">
        <div className="flex flex-col gap-4 rounded-[24px] bg-gradient-to-r from-sky-600 to-indigo-600 p-6 text-white shadow-xl shadow-sky-500/20 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-100">Outstanding balance</p>
            <p className="mt-3 text-4xl font-semibold">$120.00</p>
          </div>
          <Button className="bg-white text-slate-900 hover:bg-slate-100">Pay Now</Button>
        </div>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        {samplePayments.map((payment) => (
          <Card key={payment.invoice} className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-slate-900">Invoice #{payment.invoice}</p>
                <p className="mt-2 text-sm text-slate-600">{payment.date}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm ${payment.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{payment.status}</span>
            </div>
            <p className="mt-4 text-xl font-semibold text-slate-900">{payment.amount}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function VideoConsultationScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Video Consultation" subtitle="Connect with your doctor for a safe online visit." action={<Button variant="secondary">Join call</Button>} />
      <Card className="overflow-hidden p-0">
        <div className="relative h-[420px] bg-gradient-to-br from-slate-900 via-sky-700 to-slate-900 px-6 py-8 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),transparent_40%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Live call</p>
              <h2 className="mt-4 text-4xl font-semibold">Dr. Asha Sharma</h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-slate-300">Your live video consultation is ready. Meet your doctor for personalized guidance.</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid h-32 w-full place-items-center rounded-[32px] bg-white/10 text-center text-slate-100 shadow-lg shadow-slate-950/10 sm:w-1/3">Your camera view</div>
              <div className="flex flex-wrap gap-3 sm:justify-end">
                <Button variant="secondary" className="text-sm">Chat</Button>
                <Button variant="secondary" className="text-sm">Mute</Button>
                <Button variant="secondary" className="text-sm">Camera</Button>
                <Button className="bg-red-500 hover:bg-red-600 text-white text-sm">Hang up</Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function PatientProfileScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Patient Profile" subtitle="Personal details, health history, and emergency information." action={<Button variant="secondary">Edit profile</Button>} />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <div className="flex flex-col gap-4 rounded-[26px] bg-sky-50 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Patient</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">{samplePatient.name}</h2>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-3xl bg-sky-600 text-xl text-white">BK</div>
            </div>
            <div className="grid gap-4 text-sm text-slate-600">
              <p><span className="font-semibold text-slate-900">ID:</span> {samplePatient.id}</p>
              <p><span className="font-semibold text-slate-900">Age:</span> {samplePatient.age}</p>
              <p><span className="font-semibold text-slate-900">Blood Group:</span> {samplePatient.bloodGroup}</p>
              <p><span className="font-semibold text-slate-900">Phone:</span> {samplePatient.phone}</p>
              <p><span className="font-semibold text-slate-900">Address:</span> {samplePatient.address}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4">
            <Card className="border border-white/80 p-5">
              <p className="text-sm font-semibold text-slate-900">Medical History</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{samplePatient.history}</p>
            </Card>
            <Card className="border border-white/80 p-5">
              <p className="text-sm font-semibold text-slate-900">Insurance</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{samplePatient.insurance}</p>
            </Card>
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Emergency contacts</p>
          <div className="mt-5 space-y-4 text-sm text-slate-700">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Anita Khatiwada</p>
              <p className="text-slate-600">Wife · +1 555 982 0012</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Dr. Asha Sharma</p>
              <p className="text-slate-600">Primary physician · +1 555 724 0078</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SettingsScreen() {
  return (
    <div className="space-y-6 pb-28 lg:pb-0">
      <Header title="Settings" subtitle="Adjust notifications, privacy, and account preferences." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {['Account Settings', 'Notifications', 'Privacy', 'Security', 'Support', 'Billing Preferences'].map((item) => (
          <Card key={item} className="p-6">
            <p className="text-lg font-semibold text-slate-900">{item}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">Update your preferences for a smoother healthcare experience.</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 max-w-xl">
        <Button variant="secondary">Logout</Button>
      </div>
    </div>
  );
}

function Content({ page, navigate }) {
  switch (page) {
    case 'splash':
      return <SplashScreen onNavigate={navigate} />;
    case 'login':
      return <LoginScreen onNavigate={navigate} />;
    case 'dashboard':
      return <DashboardScreen />;
    case 'appointments':
      return <AppointmentsScreen />;
    case 'doctor':
      return <DoctorProfileScreen />;
    case 'reports':
      return <ReportsScreen />;
    case 'prescriptions':
      return <PrescriptionsScreen />;
    case 'medication':
      return <MedicationScreen />;
    case 'billing':
      return <BillingScreen />;
    case 'video':
      return <VideoConsultationScreen />;
    case 'patient':
      return <PatientProfileScreen />;
    case 'settings':
      return <SettingsScreen />;
    default:
      return <DashboardScreen />;
  }
}

function App() {
  const [activePage, setActivePage] = useState('splash');
  const showNavigation = activePage !== 'splash';
  const showMobileNav = activePage !== 'splash' && activePage !== 'login';

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,178,255,0.14),transparent_25%),radial-gradient(circle_at_bottom_left,_rgba(56,178,255,0.12),transparent_20%),linear-gradient(180deg,#eef7ff_0%,#ffffff_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1640px] px-4 py-4 lg:px-6 lg:py-6">
        {showNavigation && <Sidebar activePage={activePage} onSelect={setActivePage} />}
        <div className="flex-1">
          <Content page={activePage} navigate={setActivePage} />
        </div>
      </div>
      {showMobileNav && <BottomNav activePage={activePage} onSelect={setActivePage} />}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
