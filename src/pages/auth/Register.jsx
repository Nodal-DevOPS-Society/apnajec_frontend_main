import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthShell, Field, PwdField, SelectField, PersonIcon, MailIcon, UploadIcon, s } from './authShared';

/* ─────────────────────────────────────────────
   Register — Create Account page
   Route: /register
   Renders the sign-up form inside the shared AuthShell.
───────────────────────────────────────────── */
export default function Register() {
  const navigate = useNavigate();
  const [regType, setRegType] = useState('withId');

  /* register with ID */
  const [rName, setRName] = useState('');
  const [rSem, setRSem] = useState('');
  const [rId, setRId] = useState('');
  const [rPhone, setRPhone] = useState('');
  const [rEmail, setREmail] = useState('');
  const [rPass, setRPass] = useState('');

  /* register without ID */
  const [nName, setNName] = useState('');
  const [nSem, setNSem] = useState('');
  const [nPhone, setNPhone] = useState('');
  const [nEmail, setNEmail] = useState('');
  const [nAdm, setNAdm] = useState('');
  const [nSlip, setNSlip] = useState(null);
  const fileRef = useRef();

  return (
    <AuthShell active="register">
    <div style={s.panel} key="register-panel">
      {/* sub-toggle */}
      <div style={s.subBar}>
        <button type="button" onClick={() => setRegType('withId')}
          style={{ ...s.subBtn, ...(regType === 'withId' ? s.subBtnActive : {}) }}>
          I have a Student ID
        </button>
        <button type="button" onClick={() => setRegType('withoutId')}
          style={{ ...s.subBtn, ...(regType === 'withoutId' ? s.subBtnActive : {}) }}>
          I don't have a Student ID
        </button>
      </div>

      {/* with Student ID */}
      {regType === 'withId' && (
        <>
          <h2 style={s.h2}>Quick Registration</h2>
          <p style={s.sub}>Sign up directly using your assigned Student ID credentials.</p>
          <form style={s.form} onSubmit={e => e.preventDefault()}>
            <div style={s.grid2}>
              <Field label="FULL NAME" id="r-name" placeholder="John Doe" value={rName} onChange={e => setRName(e.target.value)} />
              <SelectField label="SEMESTER" id="r-sem" value={rSem} onChange={e => setRSem(e.target.value)} />
            </div>
            <div style={s.grid2}>
              <Field label="STUDENT ID" id="r-id" placeholder="JS24018" value={rId} onChange={e => setRId(e.target.value)} icon={<PersonIcon />} />
              <Field label="PHONE NUMBER" id="r-ph" placeholder="9876543210" value={rPhone} onChange={e => setRPhone(e.target.value)} />
            </div>
            <Field label="EMAIL ADDRESS" id="r-email" type="email" placeholder="john.doe@university.edu" value={rEmail} onChange={e => setREmail(e.target.value)} icon={<MailIcon />} />
            <PwdField label="CREATE PASSWORD" id="r-pass" placeholder="Min. 8 characters" value={rPass} onChange={e => setRPass(e.target.value)} />
            <button type="submit" style={s.cta}>Create Account &nbsp;✦</button>
            <p style={s.switchText}>
              Already have an account?&nbsp;
              <a href="#" style={s.switchLink} onClick={e => { e.preventDefault(); navigate('/login'); }}>Sign In</a>
            </p>
          </form>
        </>
      )}

      {/* without Student ID */}
      {regType === 'withoutId' && (
        <>
          <h2 style={s.h2}>Admission Verification</h2>
          <p style={s.sub}>Upload your admission slip — password is set after admin verification.</p>
          <form style={s.form} onSubmit={e => e.preventDefault()}>
            <div style={s.grid2}>
              <Field label="FULL NAME" id="n-name" placeholder="John Doe" value={nName} onChange={e => setNName(e.target.value)} />
              <SelectField label="SEMESTER" id="n-sem" value={nSem} onChange={e => setNSem(e.target.value)} />
            </div>
            <div style={s.grid2}>
              <Field label="PHONE NUMBER" id="n-ph" placeholder="9876543210" value={nPhone} onChange={e => setNPhone(e.target.value)} />
              <Field label="ADMISSION NUMBER" id="n-adm" placeholder="ADM2024001" value={nAdm} onChange={e => setNAdm(e.target.value)} />
            </div>
            <Field label="EMAIL ADDRESS" id="n-email" type="email" placeholder="john.doe@university.edu" value={nEmail} onChange={e => setNEmail(e.target.value)} icon={<MailIcon />} />

            {/* Upload */}
            <div>
              <label style={s.label}>ADMISSION SLIP</label>
              <div
                onClick={() => fileRef.current.click()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setNSlip(f); }}
                style={{
                  marginTop: 5,
                  border: nSlip ? '2px solid #184A3D' : '2px dashed rgba(0,0,0,0.12)',
                  borderRadius: 10, padding: '18px 12px',
                  textAlign: 'center', cursor: 'pointer',
                  background: nSlip ? 'rgba(24,74,61,0.04)' : 'rgba(0,0,0,0.02)',
                  transition: 'all 0.2s ease',
                }}>
                <input ref={fileRef} type="file" accept="image/*,application/pdf"
                  style={{ display: 'none' }} onChange={e => { const f = e.target.files[0]; if (f) setNSlip(f); }} />
                {nSlip ? (
                  <>
                    <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(24,74,61,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px', color: '#184A3D', fontWeight: 700 }}>✓</div>
                    <p style={{ margin: 0, fontSize: 13, color: '#184A3D', fontWeight: 500 }}>{nSlip.name}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 11, color: '#8A9E97' }}>Click to replace</p>
                  </>
                ) : (
                  <>
                    <UploadIcon />
                    <p style={{ margin: '6px 0 2px', fontSize: 13, color: '#4A4A4A', fontWeight: 500 }}>Drag & drop or click to upload</p>
                    <p style={{ margin: 0, fontSize: 11, color: '#8A9E97' }}>JPG, PNG or PDF — max 5 MB</p>
                  </>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(24,74,61,0.06)', borderRadius: 8, borderLeft: '3px solid #184A3D' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#184A3D', flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: '#5A7A70' }}>After verification, you'll receive an email to set your password.</span>
            </div>

            <button type="submit" style={s.cta}>Submit for Verification &nbsp;↑</button>
            <p style={s.switchText}>
              Already have an account?&nbsp;
              <a href="#" style={s.switchLink} onClick={e => { e.preventDefault(); navigate('/login'); }}>Sign In</a>
            </p>
          </form>
        </>
      )}
    </div>
    </AuthShell>
  );
}

