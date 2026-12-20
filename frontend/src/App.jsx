
import React, { useState, useEffect } from 'react';
import {
    Routes,
    Route,
    NavLink,
    Navigate,
    Link,
    useNavigate
} from 'react-router-dom';

import {
    BriefcaseBusiness,
    LayoutDashboard,
    FileSearch,
    Code2,
    Timer,
    UserRound,
    LogOut,
    Menu,
    X,
    Search,
    ArrowRight,
    Plus,
    Upload,
    CheckCircle2,
    Clock3,
    Sparkles,
    Building2,
    MapPin,
    ChevronRight
} from 'lucide-react';

import { AuthProvider, useAuth } from './AuthContext';
import api from './api';

// ==================== MAIN APPLICATION ====================

function Shell() {
    const { user, logout, loading } = useAuth();
    const [open, setOpen] = useState(false);

    if (loading) {
        return <div className="loading">Loading HireReady AI…</div>;
    }

    return (
        <div className="app-shell">

            <header className="topbar">
                <Link to="/" className="brand">
                    <span className="brand-mark">
                        <BriefcaseBusiness size={20} />
                    </span>
                    HireReady<span>AI</span>
                </Link>

                <button
                    className="mobile-menu"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X /> : <Menu />}
                </button>

                <nav className={open ? 'nav open' : 'nav'}>
                    {user ? (
                        <>
                            <NavLink to="/dashboard">Dashboard</NavLink>
                            <NavLink to="/jobs">Find jobs</NavLink>
                            <NavLink to="/resume">Resume AI</NavLink>
                            <NavLink to="/code">Code AI</NavLink>
                            <NavLink to="/assessment">Assessments</NavLink>

                            <span className="nav-user">
                                {user.name.split(' ')[0]} · {user.role}
                            </span>

                            <button
                                className="btn btn-ghost btn-small"
                                onClick={logout}
                            >
                                <LogOut size={15} /> Sign out
                            </button>
                        </>
                    ) : (
                        <>
                            <a href="#features">Features</a>
                            <Link to="/login">Sign in</Link>
                            <Link className="btn btn-primary btn-small" to="/register">
                                Get started <ArrowRight size={15} />
                            </Link>
                        </>
                    )}
                </nav>
            </header>

            <Routes>
                <Route
                    path="/"
                    element={user ? <Navigate to="/dashboard" /> : <Landing />}
                />

                <Route
                    path="/login"
                    element={user ? <Navigate to="/dashboard" /> : <AuthPage />}
                />

                <Route
                    path="/register"
                    element={user ? <Navigate to="/dashboard" /> : <AuthPage register />}
                />

                <Route
                    path="*"
                    element={!user ? <Navigate to="/login" /> : <ProtectedRoutes />}
                />
            </Routes>

            <footer className="footer">
                © {new Date().getFullYear()} HireReady AI · Build skills. Find opportunities.
            </footer>

        </div>
    );
}

// ==================== PROTECTED ROUTES ====================

function ProtectedRoutes() {
    return (
        <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/code" element={<CodeAnalyzer />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
    );
}

// ==================== LANDING PAGE ====================

function Landing() {
    return (
        <>
            <section className="hero">

                <div className="hero-copy">
                    <div className="eyebrow">
                        <Sparkles size={15} /> YOUR CAREER, UPGRADED
                    </div>

                    <h1>
                        Get job-ready.<br />
                        <em>Get noticed.</em>
                    </h1>

                    <p>
                        One place to sharpen your skills, improve your resume and discover
                        opportunities that move your career forward.
                    </p>

                    <div className="hero-actions">
                        <Link className="btn btn-primary" to="/register">
                            Create free account <ArrowRight size={17} />
                        </Link>

                        <Link className="btn btn-outline" to="/login">
                            Explore dashboard
                        </Link>
                    </div>

                    <div className="hero-proof">
                        <span><CheckCircle2 /> Resume feedback</span>
                        <span><CheckCircle2 /> Skill assessments</span>
                        <span><CheckCircle2 /> Job tracking</span>
                    </div>
                </div>

                <div className="hero-art">
                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>

                    <div className="hero-card main-card">
                        <div className="mini-label">YOUR CAREER SNAPSHOT</div>

                        <div className="score-ring">
                            <strong>86</strong>
                            <small>/100</small>
                        </div>

                        <b>Resume readiness</b>
                        <p className="muted">You're making great progress.</p>

                        <div className="progress">
                            <i style={{ width: '86%' }} />
                        </div>

                        <div className="mini-row">
                            <span>Skills match</span>
                            <b>Strong</b>
                        </div>

                        <div className="mini-row">
                            <span>Profile strength</span>
                            <b>86%</b>
                        </div>
                    </div>

                    <div className="float-card float-top">
                        <span className="float-icon purple"><Sparkles /></span>
                        <div>
                            <b>AI insights</b>
                            <small>Personalized feedback</small>
                        </div>
                    </div>

                    <div className="float-card float-bottom">
                        <span className="float-icon green"><CheckCircle2 /></span>
                        <div>
                            <b>Application sent</b>
                            <small>Frontend Developer</small>
                        </div>
                    </div>
                </div>

            </section>

            <section className="feature-section" id="features">

                <div className="section-heading">
                    <div className="eyebrow">TOOLS THAT MOVE YOU FORWARD</div>
                    <h2>Your career toolkit</h2>
                    <p>From your first resume draft to your next opportunity.</p>
                </div>

                <div className="feature-grid">

                    <Feature
                        to="/resume"
                        icon={<FileSearch />}
                        title="AI Resume Analyzer"
                        desc="Get an ATS-style score, keyword gaps and practical suggestions for your target role."
                    />

                    <Feature
                        to="/code"
                        icon={<Code2 />}
                        title="AI Code Analyzer"
                        desc="Understand potential bugs, improve readability and get clear explanations."
                    />

                    <Feature
                        to="/assessment"
                        icon={<Timer />}
                        title="5-Minute Assessments"
                        desc="Test your technical and aptitude knowledge with quick timed quizzes."
                    />

                    <Feature
                        to="/jobs"
                        icon={<BriefcaseBusiness />}
                        title="Job Discovery"
                        desc="Explore relevant openings, apply and track your application status."
                    />

                </div>
            </section>
        </>
    );
}

// ==================== FEATURE CARD ====================

function Feature({ to, icon, title, desc }) {
    return (
        <Link to={to} className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
            <span className="feature-arrow">
                <ArrowRight size={17} />
            </span>
        </Link>
    );
}

// ==================== LOGIN AND REGISTER ====================

function AuthPage({ register = false }) {
    const { login, register: signup } = useAuth();
    const nav = useNavigate();

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        role: 'candidate'
    });

    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const change = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setBusy(true);

        try {
            if (register) {
                await signup(form);
            } else {
                await login({
                    email: form.email,
                    password: form.password
                });
            }

            nav('/dashboard');

        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="auth-wrap">
            <form className="auth-card" onSubmit={submit}>

                <div className="eyebrow">
                    {register ? 'START YOUR JOURNEY' : 'WELCOME BACK'}
                </div>

                <h1>{register ? 'Create your account' : 'Sign in'}</h1>

                <p className="muted">
                    {register
                        ? 'Join a smarter way to prepare for your next role.'
                        : 'Continue building your career with HireReady AI.'}
                </p>

                {error && <div className="alert">{error}</div>}

                {register && (
                    <>
                        <label>
                            Full name
                            <input
                                name="name"
                                value={form.name}
                                onChange={change}
                                required
                                placeholder="Your name"
                            />
                        </label>

                        <label>
                            Account type
                            <select
                                name="role"
                                value={form.role}
                                onChange={change}
                            >
                                <option value="candidate">Candidate</option>
                                <option value="recruiter">Recruiter</option>
                            </select>
                        </label>
                    </>
                )}

                <label>
                    Email address
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={change}
                        required
                        placeholder="you@example.com"
                    />
                </label>

                <label>
                    Password
                    <input
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={change}
                        minLength="8"
                        required
                        placeholder="At least 8 characters"
                    />
                </label>

                <button className="btn btn-primary full" disabled={busy}>
                    {busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}
                    <ArrowRight size={16} />
                </button>

                <p className="auth-switch">
                    {register ? 'Already have an account?' : 'New to HireReady AI?'}
                    {' '}
                    <Link to={register ? '/login' : '/register'}>
                        {register ? 'Sign in' : 'Create an account'}
                    </Link>
                </p>

            </form>
        </div>
    );
}

// ==================== COMMON PAGE COMPONENTS ====================

function PageHead({ eyebrow, title, desc, action }) {
    return (
        <div className="page-head">
            <div>
                <div className="eyebrow">{eyebrow}</div>
                <h1>{title}</h1>
                <p>{desc}</p>
            </div>
            {action}
        </div>
    );
}

function Empty({ text }) {
    return <div className="empty">{text}</div>;
}

function Stat({ icon, value, label }) {
    return (
        <div className="stat-card">
            <span>{icon}</span>
            <strong>{value}</strong>
            <small>{label}</small>
        </div>
    );
}

function ToolLink({ to, icon, title, desc, tag }) {
    return (
        <Link className="tool-row" to={to}>
            <span className="tool-icon">{icon}</span>
            <span className="tool-copy">
                <b>{title}</b>
                <small>{desc}</small>
            </span>
            <span className="tool-tag">{tag}</span>
            <ChevronRight size={17} />
        </Link>
    );
}

function JobMini({ job }) {
    return (
        <div className="job-mini">
            <span className="company-icon"><Building2 /></span>
            <div>
                <b>{job.title}</b>
                <small>{job.company} · {job.location}</small>
            </div>
        </div>
    );
}

function Status({ value }) {
    return (
        <span className={'status ' + value.toLowerCase().replace(' ', '-')}>
            {value}
        </span>
    );
}

// ==================== DASHBOARD ====================

function Dashboard() {
    const { user } = useAuth();

    const [jobs, setJobs] = useState([]);
    const [apps, setApps] = useState([]);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        api.get('/jobs')
            .then(r => setJobs(r.data.jobs.slice(0, 3)))
            .catch(() => { });

        if (user.role === 'candidate') {
            api.get('/jobs/mine/applications')
                .then(r => setApps(r.data.applications))
                .catch(() => { });

            api.get('/ai/history')
                .then(r => setHistory(r.data.reports))
                .catch(() => { });
        }
    }, []);

    return (
        <main className="container">

            <PageHead
                eyebrow="YOUR WORKSPACE"
                title={`Good to see you, ${user.name.split(' ')[0]}.`}
                desc={
                    user.role === 'candidate'
                        ? 'A little progress every day gets you closer to your next opportunity.'
                        : 'Manage your openings and keep track of candidates.'
                }
            />

            {user.role === 'recruiter' ? (
                <RecruiterPanel />
            ) : (
                <>
                    <div className="stats-grid">
                        <Stat icon={<BriefcaseBusiness />} value={apps.length} label="Applications" />
                        <Stat icon={<FileSearch />} value={history.filter(x => x.kind === 'resume').length} label="Resume reviews" />
                        <Stat icon={<Code2 />} value={history.filter(x => x.kind === 'code').length} label="Code reviews" />
                    </div>

                    <div className="dashboard-grid">

                        <section className="panel">
                            <div className="panel-head">
                                <div>
                                    <h2>Career toolkit</h2>
                                    <p>Keep your skills sharp and your profile ready.</p>
                                </div>
                            </div>

                            <div className="tool-list">
                                <ToolLink to="/resume" icon={<FileSearch />} title="Analyze your resume" desc="Find keyword gaps and improve your profile" tag="AI TOOL" />
                                <ToolLink to="/code" icon={<Code2 />} title="Review your code" desc="Get feedback in simple language" tag="AI TOOL" />
                                <ToolLink to="/assessment" icon={<Timer />} title="Take a quick assessment" desc="10 questions · 5 minutes" tag="PRACTICE" />
                            </div>
                        </section>

                        <section className="panel">
                            <div className="panel-head">
                                <div>
                                    <h2>Recommended openings</h2>
                                    <p>Explore the latest opportunities.</p>
                                </div>
                                <Link to="/jobs" className="text-link">
                                    View all <ArrowRight size={14} />
                                </Link>
                            </div>

                            {jobs.length
                                ? jobs.map(j => <JobMini key={j._id} job={j} />)
                                : <Empty text="No jobs posted yet. Check back soon." />}
                        </section>

                    </div>

                    <section className="panel recent-panel">
                        <div className="panel-head">
                            <div>
                                <h2>Recent applications</h2>
                                <p>Follow your progress.</p>
                            </div>
                            <Link to="/jobs" className="text-link">
                                Find jobs <ArrowRight size={14} />
                            </Link>
                        </div>

                        {apps.length
                            ? apps.slice(0, 5).map(a => (
                                <div className="application-row" key={a._id}>
                                    <div>
                                        <b>{a.job?.title || 'Job'}</b>
                                        <small>{a.job?.company || 'Company'}</small>
                                    </div>
                                    <Status value={a.status} />
                                </div>
                            ))
                            : <Empty text="You haven't applied to any jobs yet." />}
                    </section>
                </>
            )}

        </main>
    );
}

// ==================== JOB DISCOVERY ====================

function Jobs() {
    const { user } = useAuth();

    const [jobs, setJobs] = useState([]);
    const [q, setQ] = useState('');
    const [type, setType] = useState('');
    const [error, setError] = useState('');
    const [modal, setModal] = useState(false);

    const load = () => {
        api.get('/jobs', { params: { q, type } })
            .then(r => setJobs(r.data.jobs))
            .catch(e => setError(e.response?.data?.message || 'Could not load jobs.'));
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <main className="container">

            <PageHead
                eyebrow="OPPORTUNITIES"
                title="Find your next role."
                desc="Explore openings and take the next step in your career."
                action={
                    user.role === 'recruiter'
                        ? <button className="btn btn-primary" onClick={() => setModal(true)}>
                            <Plus size={16} /> Post a job
                        </button>
                        : null
                }
            />

            <div className="search-bar">
                <Search />

                <input
                    placeholder="Search role, company or skill…"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && load()}
                />

                <select
                    value={type}
                    onChange={e => {
                        setType(e.target.value);
                        setTimeout(load, 0);
                    }}
                >
                    <option value="">All job types</option>
                    {['Full-time', 'Part-time', 'Internship', 'Contract'].map(x => (
                        <option key={x}>{x}</option>
                    ))}
                </select>

                <button className="btn btn-primary" onClick={load}>
                    Search
                </button>
            </div>

            {error && <div className="alert">{error}</div>}

            <div className="jobs-list">
                {jobs.map(j => <JobCard key={j._id} job={j} role={user.role} />)}
            </div>

            {!jobs.length && (
                <div className="panel">
                    <Empty text="No matching jobs found. Try another search." />
                </div>
            )}

            {modal && (
                <PostJob
                    close={() => {
                        setModal(false);
                        load();
                    }}
                />
            )}

        </main>
    );
}

function JobCard({ job, role }) {
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');

    const apply = async () => {
        setBusy(true);
        setMessage('');

        try {
            await api.post(`/jobs/${job._id}/apply`, {});
            setMessage('Application submitted!');
        } catch (e) {
            setMessage(e.response?.data?.message || 'Could not apply.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <article className="job-card">

            <div className="job-card-top">
                <span className="company-icon large"><Building2 /></span>

                <div className="job-main">
                    <h3>{job.title}</h3>
                    <b>{job.company}</b>

                    <div className="job-meta">
                        <span><MapPin size={14} />{job.location}</span>
                        <span><Clock3 size={14} />{job.type}</span>
                    </div>
                </div>

                <span className="job-salary">{job.salary}</span>
            </div>

            <p>{job.description}</p>

            <div className="job-bottom">
                <div className="chips">
                    {(job.skills || []).slice(0, 5).map(s => (
                        <span className="chip" key={s}>{s}</span>
                    ))}
                </div>

                {role === 'candidate' && (
                    <button
                        className="btn btn-primary btn-small"
                        onClick={apply}
                        disabled={busy}
                    >
                        {busy ? 'Sending…' : 'Apply now'}
                        <ArrowRight size={14} />
                    </button>
                )}
            </div>

            {message && <div className="inline-message">{message}</div>}

        </article>
    );
}

// ==================== POST JOB ====================

function PostJob({ close }) {
    const [form, setForm] = useState({
        title: '',
        company: '',
        location: 'Remote',
        type: 'Full-time',
        salary: '',
        description: '',
        skills: ''
    });

    const [error, setError] = useState('');

    const change = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async e => {
        e.preventDefault();

        try {
            await api.post('/jobs', {
                ...form,
                skills: form.skills.split(',').map(s => s.trim()).filter(Boolean)
            });

            close();

        } catch (err) {
            setError(err.response?.data?.message || 'Could not post job.');
        }
    };

    return (
        <Modal title="Post a new opening" close={close}>
            <form className="form-grid" onSubmit={submit}>

                <label>
                    Job title
                    <input name="title" value={form.title} onChange={change} required />
                </label>

                <label>
                    Company
                    <input name="company" value={form.company} onChange={change} required />
                </label>

                <label>
                    Location
                    <input name="location" value={form.location} onChange={change} />
                </label>

                <label>
                    Job type
                    <select name="type" value={form.type} onChange={change}>
                        {['Full-time', 'Part-time', 'Internship', 'Contract'].map(x => (
                            <option key={x}>{x}</option>
                        ))}
                    </select>
                </label>

                <label>
                    Salary range
                    <input name="salary" value={form.salary} onChange={change} placeholder="e.g. ₹4–6 LPA" />
                </label>

                <label>
                    Skills (comma separated)
                    <input name="skills" value={form.skills} onChange={change} placeholder="React, Node.js, MongoDB" />
                </label>

                <label className="span-2">
                    Description
                    <textarea name="description" value={form.description} onChange={change} required rows="4" />
                </label>

                {error && <div className="alert span-2">{error}</div>}

                <button className="btn btn-primary span-2">
                    Publish job
                </button>

            </form>
        </Modal>
    );
}

// ==================== MODAL ====================

function Modal({ title, close, children }) {
    return (
        <div
            className="modal-backdrop"
            onMouseDown={e => e.target === e.currentTarget && close()}
        >
            <div className="modal">

                <div className="modal-head">
                    <h2>{title}</h2>
                    <button className="icon-btn" onClick={close}>
                        <X />
                    </button>
                </div>

                {children}

            </div>
        </div>
    );
}

// ==================== AI RESUME ANALYZER ====================

function Resume() {
    const [file, setFile] = useState(null);
    const [jd, setJd] = useState('');
    const [report, setReport] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const submit = async e => {
        e.preventDefault();

        if (!file) {
            return setError('Choose a PDF or DOCX file.');
        }

        const data = new FormData();
        data.append('resume', file);
        data.append('jobDescription', jd);

        setBusy(true);
        setError('');

        try {
            const r = await api.post('/ai/resume', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setReport(r.data.report);

        } catch (err) {
            setError(err.response?.data?.message || 'Analysis failed.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <main className="container narrow">

            <PageHead
                eyebrow="AI CAREER COACH"
                title="Make your resume work harder."
                desc="Upload your resume to get an estimated ATS-style score, keyword gaps and practical suggestions."
            />

            <div className="panel analyzer-panel">
                <form onSubmit={submit}>

                    <label className="upload-zone">
                        <Upload size={26} />
                        <b>{file ? file.name : 'Choose your resume'}</b>
                        <span>PDF or DOCX · Maximum 5 MB</span>
                        <input
                            type="file"
                            accept=".pdf,.docx"
                            onChange={e => setFile(e.target.files[0])}
                        />
                    </label>

                    <label>
                        Target job description
                        <span className="optional">
                            (optional, improves keyword matching)
                        </span>

                        <textarea
                            rows="5"
                            value={jd}
                            onChange={e => setJd(e.target.value)}
                            placeholder="Paste the job description here…"
                        />
                    </label>

                    {error && <div className="alert">{error}</div>}

                    <button className="btn btn-primary full" disabled={busy}>
                        {busy ? 'Analyzing resume…' : 'Analyze my resume'}
                        <Sparkles size={16} />
                    </button>

                </form>
            </div>

            {report && (
                <div className="panel result-panel">

                    <div className="result-head">
                        <div>
                            <div className="eyebrow">YOUR ANALYSIS</div>
                            <h2>Resume insights</h2>
                            <p className="muted">
                                {report.fileName} · {report.result.mode}
                            </p>
                        </div>

                        <div className="result-score">
                            <strong>{report.score}</strong>
                            <small>/100</small>
                        </div>
                    </div>

                    <div className="progress">
                        <i style={{ width: `${report.score}%` }} />
                    </div>

                    <h3>Matched keywords</h3>

                    <div className="chips">
                        {report.result.matchedKeywords?.length
                            ? report.result.matchedKeywords.map(x => (
                                <span className="chip good" key={x}>{x}</span>
                            ))
                            : <span className="muted">No job keywords to compare.</span>}
                    </div>

                    <h3>Potential keyword gaps</h3>

                    <div className="chips">
                        {report.result.missingKeywords?.length
                            ? report.result.missingKeywords.map(x => (
                                <span className="chip warn" key={x}>{x}</span>
                            ))
                            : <span className="muted">No major gaps identified.</span>}
                    </div>

                    <h3>Suggestions</h3>

                    <ul className="suggestions">
                        {report.result.suggestions?.map((x, i) => (
                            <li key={i}>{x}</li>
                        ))}
                    </ul>

                    {report.result.aiFeedback && (
                        <>
                            <h3>AI coach feedback</h3>
                            <pre className="feedback">{report.result.aiFeedback}</pre>
                        </>
                    )}

                </div>
            )}

        </main>
    );
}

// ==================== AI CODE ANALYZER ====================

function CodeAnalyzer() {
    const [language, setLanguage] = useState('Java');

    const [code, setCode] = useState(
        `public class Main {
  public static void main(String[] args) {
    int[] nums = {2, 4, 6, 8};
    for (int i = 0; i <= nums.length; i++) {
      System.out.println(nums[i]);
    }
  }
}`
    );

    const [result, setResult] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const submit = async () => {
        setBusy(true);
        setError('');

        try {
            const r = await api.post('/ai/code', { language, code });
            setResult(r.data.report.result);

        } catch (e) {
            setError(e.response?.data?.message || 'Review failed.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <main className="container">

            <PageHead
                eyebrow="AI CODE COACH"
                title="Write better code."
                desc="Paste your code and get beginner-friendly feedback on possible issues, readability and improvements."
            />

            <div className="code-layout">

                <section className="panel code-panel">

                    <div className="code-toolbar">
                        <select
                            value={language}
                            onChange={e => setLanguage(e.target.value)}
                        >
                            {['Java', 'Python', 'C', 'C++', 'JavaScript'].map(x => (
                                <option key={x}>{x}</option>
                            ))}
                        </select>

                        <span>Code is reviewed as text; it is not executed.</span>
                    </div>

                    <textarea
                        className="code-editor"
                        spellCheck="false"
                        value={code}
                        onChange={e => setCode(e.target.value)}
                    />

                    <button
                        className="btn btn-primary"
                        onClick={submit}
                        disabled={busy || !code.trim()}
                    >
                        {busy ? 'Reviewing…' : 'Analyze code'}
                        <Sparkles size={16} />
                    </button>

                    {error && <div className="alert">{error}</div>}

                </section>

                <section className="panel feedback-panel">
                    <div className="eyebrow">REVIEW RESULTS</div>
                    <h2>Code feedback</h2>

                    {result ? (
                        <>
                            <span className="status">{result.mode}</span>
                            <pre className="feedback">{result.feedback}</pre>
                        </>
                    ) : (
                        <div className="empty tall">
                            Your code review will appear here. Paste a snippet and select Analyze code to get started.
                        </div>
                    )}
                </section>

            </div>

        </main>
    );
}

// ==================== 5-MINUTE ASSESSMENT ====================

function Assessment() {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [remaining, setRemaining] = useState(300);
    const [started, setStarted] = useState(false);
    const [result, setResult] = useState(null);
    const [busy, setBusy] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        api.get('/assessments/questions')
            .then(r => setQuestions(r.data.questions));

        api.get('/assessments/history')
            .then(r => setHistory(r.data.results));
    }, []);

    useEffect(() => {
        if (!started || result) return;

        const timer = setInterval(() => {
            setRemaining(s => {
                if (s <= 1) {
                    clearInterval(timer);
                    submit();
                    return 0;
                }

                return s - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [started, result, answers]);

    const submit = async () => {
        if (busy || result) return;

        setBusy(true);

        try {
            const r = await api.post('/assessments/submit', {
                answers: Object.entries(answers).map(([questionId, selected]) => ({
                    questionId,
                    selected
                }))
            });

            setResult(r.data.result);
            setStarted(false);

        } catch (e) {
            alert(e.response?.data?.message || 'Could not submit assessment.');
        } finally {
            setBusy(false);
        }
    };

    const start = () => {
        setAnswers({});
        setResult(null);
        setRemaining(300);
        setStarted(true);
    };

    const fmt = s =>
        `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

    return (
        <main className="container narrow">

            <PageHead
                eyebrow="SKILL CHECK"
                title="Five minutes. Ten questions."
                desc="A quick mixed technical assessment to check your fundamentals."
                action={
                    started
                        ? <div className="timer-pill"><Timer size={17} />{fmt(remaining)}</div>
                        : null
                }
            />

            {!started && !result && (
                <div className="panel start-test">
                    <div className="test-illustration">
                        <Timer size={34} />
                    </div>

                    <h2>Ready for a quick challenge?</h2>

                    <p className="muted">
                        10 multiple-choice questions across Java, Python, SQL, web basics and DSA.
                        You have five minutes. Your answers are scored on the server.
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={start}
                        disabled={!questions.length}
                    >
                        Start assessment <ArrowRight size={16} />
                    </button>
                </div>
            )}

            {started && (
                <div className="assessment-list">

                    {questions.map((q, i) => (
                        <div className="panel question-card" key={q.id}>

                            <div className="question-meta">
                                <span>QUESTION {i + 1} OF {questions.length}</span>
                                <span className="chip">{q.topic}</span>
                            </div>

                            <h3>{q.q}</h3>

                            <div className="options">
                                {q.options.map((o, j) => (
                                    <button
                                        key={j}
                                        className={answers[q.id] === j ? 'option selected' : 'option'}
                                        onClick={() => setAnswers({ ...answers, [q.id]: j })}
                                    >
                                        <span>{String.fromCharCode(65 + j)}</span>
                                        {o}
                                    </button>
                                ))}
                            </div>

                        </div>
                    ))}

                    <button
                        className="btn btn-primary full"
                        onClick={submit}
                        disabled={busy}
                    >
                        {busy ? 'Submitting…' : 'Submit assessment'}
                    </button>

                </div>
            )}

            {result && (
                <div className="panel result-panel">

                    <div className="result-head">
                        <div>
                            <div className="eyebrow">ASSESSMENT COMPLETE</div>
                            <h2>Your result</h2>
                        </div>

                        <div className="result-score">
                            <strong>{result.score}/{result.total}</strong>
                        </div>
                    </div>

                    <p className="muted">
                        {result.score >= 8
                            ? 'Excellent work!'
                            : result.score >= 5
                                ? 'Good effort. Review the explanations below.'
                                : 'Keep practising. Every attempt helps you improve.'}
                    </p>

                    {result.answers.map((a, i) => (
                        <div className="answer-review" key={i}>
                            <b>{i + 1}. {a.question}</b>

                            <p className={a.selected === a.correct ? 'correct' : 'incorrect'}>
                                {a.selected === a.correct ? 'Correct' : 'Incorrect'}
                                {' · '}Correct answer: {a.options[a.correct]}
                            </p>

                            <small>{a.explanation}</small>
                        </div>
                    ))}

                    <button className="btn btn-primary" onClick={start}>
                        Try again
                    </button>

                </div>
            )}

        </main>
    );
}

// ==================== RECRUITER DASHBOARD ====================

function RecruiterPanel() {
    const [apps, setApps] = useState([]);
    const [jobs, setJobs] = useState([]);

    const load = () => {
        api.get('/recruiter/applications')
            .then(r => setApps(r.data.applications));

        api.get('/recruiter/jobs')
            .then(r => setJobs(r.data.jobs));
    };

    useEffect(load, []);

    const update = async (id, status) => {
        await api.patch(`/recruiter/applications/${id}`, { status });
        load();
    };

    return (
        <>
            <div className="stats-grid">
                <Stat icon={<BriefcaseBusiness />} value={jobs.length} label="Your job posts" />
                <Stat icon={<UserRound />} value={apps.length} label="Applications" />
                <Stat icon={<CheckCircle2 />} value={apps.filter(a => a.status === 'Shortlisted').length} label="Shortlisted" />
            </div>

            <div className="panel">

                <div className="panel-head">
                    <div>
                        <h2>Candidate applications</h2>
                        <p>Review applicants and update their status.</p>
                    </div>

                    <Link to="/jobs" className="btn btn-primary btn-small">
                        Manage jobs
                    </Link>
                </div>

                {apps.length ? (
                    apps.map(a => (
                        <div className="recruiter-app" key={a._id}>
                            <div>
                                <b>{a.candidate?.name}</b>
                                <small>{a.candidate?.email} · {a.job?.title}</small>
                            </div>

                            <select
                                value={a.status}
                                onChange={e => update(a._id, e.target.value)}
                            >
                                {['Submitted', 'Under Review', 'Shortlisted', 'Rejected'].map(s => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    ))
                ) : (
                    <Empty text="No applications received yet. Post a job to get started." />
                )}

            </div>
        </>
    );
}

// ==================== PROFILE ====================

function Profile() {
    const { user, setUser } = useAuth();

    const [name, setName] = useState(user.name);
    const [headline, setHeadline] = useState(user.headline || '');
    const [skills, setSkills] = useState((user.skills || []).join(', '));
    const [message, setMessage] = useState('');

    const save = async e => {
        e.preventDefault();

        try {
            const r = await api.patch('/auth/profile', {
                name,
                headline,
                skills: skills.split(',').map(x => x.trim()).filter(Boolean)
            });

            setUser(r.data.user);
            setMessage('Profile saved.');

        } catch (e) {
            setMessage(e.response?.data?.message || 'Could not save.');
        }
    };

    return (
        <main className="container narrow">

            <PageHead
                eyebrow="YOUR ACCOUNT"
                title="Profile settings"
                desc="Keep your professional details up to date."
            />

            <form className="panel profile-form" onSubmit={save}>

                <label>
                    Full name
                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Email
                    <input value={user.email} disabled />
                </label>

                <label>
                    Professional headline
                    <input
                        value={headline}
                        onChange={e => setHeadline(e.target.value)}
                        placeholder="e.g. Aspiring Java Developer"
                    />
                </label>

                <label>
                    Skills (comma separated)
                    <input
                        value={skills}
                        onChange={e => setSkills(e.target.value)}
                        placeholder="Java, SQL, React"
                    />
                </label>

                {message && <div className="inline-message">{message}</div>}

                <button className="btn btn-primary">
                    Save profile
                </button>

            </form>

        </main>
    );
}

// ==================== APP EXPORT ====================

function App() {
    return (
        <AuthProvider>
            <Shell />
        </AuthProvider>
    );
}

export default App;
