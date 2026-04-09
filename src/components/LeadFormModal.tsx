import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

interface Props {
    isOpen: boolean
    onClose: () => void
}

const cargos = [
    { valor: 'Corretor', emoji: '🏠', label: 'Corretor' },
    { valor: 'Corretor Autônomo', emoji: '🧑‍💼', label: 'Corretor Autônomo' },
    { valor: 'Gerente de Vendas', emoji: '📊', label: 'Gerente de Vendas' },
    { valor: 'Dono de Imobiliária', emoji: '🏢', label: 'Dono de Imobiliária' },
]

export default function LeadFormModal({ isOpen, onClose }: Props) {
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [form, setForm] = useState({
        nome: '', whatsapp: '', email: '', cargo: ''
    })

    if (!isOpen) return null

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleClose = () => {
        setStep(1)
        setSuccess(false)
        setForm({ nome: '', whatsapp: '', email: '', cargo: '' })
        onClose()
    }

    const handleSubmit = async () => {
        setLoading(true)
        const { error } = await supabase.from('leads').insert([form])
        setLoading(false)
        if (!error) setSuccess(true)
    }

    return (
        <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem',
        }}
            onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
            <div style={{
                background: '#fff', borderRadius: 20, padding: '2rem',
                width: '100%', maxWidth: 420, position: 'relative',
            }}>
                <button onClick={handleClose} style={{
                    position: 'absolute', top: 16, right: 16,
                    background: '#f1f1f1', border: 'none', borderRadius: '50%',
                    width: 32, height: 32, fontSize: 18, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666',
                }}>×</button>

                {/* Indicador de passos */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
                    {[1, 2, 3].map(n => (
                        <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                                width: 32, height: 32, borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 14, fontWeight: 600,
                                background: step >= n ? '#6C63FF' : '#eee',
                                color: step >= n ? '#fff' : '#999',
                                transition: 'all 0.2s',
                            }}>{n}</div>
                            {n < 3 && (
                                <div style={{
                                    width: 24, height: 2,
                                    background: step > n ? '#6C63FF' : '#eee',
                                    transition: 'all 0.2s',
                                }} />
                            )}
                        </div>
                    ))}
                </div>

                {success ? (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
                        <p style={{ fontSize: 22, fontWeight: 700, color: '#111', marginBottom: 8 }}>Agendado!</p>
                        <p style={{ color: '#666', marginBottom: 24 }}>Entraremos em contato em breve.</p>
                        <button onClick={handleClose} style={btnStyle}>Fechar</button>
                    </div>
                ) : (
                    <>
                        <p style={{ textAlign: 'center', color: '#999', fontSize: 13, marginBottom: 4 }}>
                            Passo {step} de 3 — {step === 1 ? 'Dados' : step === 2 ? 'Contato' : 'Confirmação'}
                        </p>
                        <h2 style={{ textAlign: 'center', fontSize: 22, fontWeight: 700, marginBottom: 4, color: '#111' }}>
                            Preencha seus dados
                        </h2>
                        <p style={{ textAlign: 'center', color: '#888', fontSize: 14, marginBottom: 24 }}>
                            Para garantir sua vaga na demonstração
                        </p>

                        {/* Passo 1 — Nome e WhatsApp */}
                        {step === 1 && (
                            <>
                                <label style={labelStyle}>Nome completo</label>
                                <input name="nome" placeholder="Ex: João Silva" value={form.nome}
                                    onChange={handleChange} style={inputStyle} />

                                <label style={labelStyle}>WhatsApp</label>
                                <input name="whatsapp" placeholder="(64) 99999-9999" value={form.whatsapp}
                                    onChange={handleChange} style={inputStyle} />

                                <button
                                    onClick={() => form.nome && form.whatsapp && setStep(2)}
                                    style={{ ...btnStyle, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}
                                >
                                    Continuar →
                                </button>
                            </>
                        )}

                        {/* Passo 2 — Email e Cargo */}
                        {step === 2 && (
                            <>
                                <label style={labelStyle}>Email</label>
                                <input name="email" placeholder="seuemail@gmail.com" value={form.email}
                                    onChange={handleChange} style={inputStyle} />

                                <label style={labelStyle}>Qual cargo você ocupa?</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                                    {cargos.map(({ valor, emoji, label }) => (
                                        <button
                                            key={valor}
                                            onClick={() => setForm({ ...form, cargo: valor })}
                                            style={{
                                                padding: '12px 8px',
                                                border: form.cargo === valor ? '2px solid #6C63FF' : '2px solid #eee',
                                                borderRadius: 12,
                                                background: form.cargo === valor ? '#f0effe' : '#fafafa',
                                                cursor: 'pointer',
                                                textAlign: 'center',
                                                transition: 'all 0.15s',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                gap: 6,
                                            }}
                                        >
                                            <span style={{ fontSize: 24 }}>{emoji}</span>
                                            <span style={{
                                                fontSize: 12, fontWeight: 600,
                                                color: form.cargo === valor ? '#6C63FF' : '#555',
                                                lineHeight: 1.3,
                                            }}>
                                                {label}
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => form.email && form.cargo && setStep(3)}
                                    style={{ ...btnStyle, opacity: form.email && form.cargo ? 1 : 0.5 }}
                                >
                                    Continuar →
                                </button>
                                <button onClick={() => setStep(1)} style={backBtnStyle}>← Voltar</button>
                            </>
                        )}

                        {/* Passo 3 — Confirmação */}
                        {step === 3 && (
                            <>
                                <div style={{ background: '#f9f9f9', borderRadius: 12, padding: '1rem', marginBottom: 16, fontSize: 14 }}>
                                    {[
                                        { label: 'Nome', value: form.nome },
                                        { label: 'WhatsApp', value: form.whatsapp },
                                        { label: 'Email', value: form.email },
                                        { label: 'Cargo', value: form.cargo },
                                    ].map(({ label, value }) => (
                                        <div key={label} style={{
                                            display: 'flex', justifyContent: 'space-between',
                                            padding: '6px 0', borderBottom: '1px solid #eee',
                                        }}>
                                            <span style={{ color: '#888' }}>{label}</span>
                                            <span style={{ color: '#111', fontWeight: 500 }}>{value}</span>
                                        </div>
                                    ))}
                                </div>

                                <button onClick={handleSubmit} disabled={loading} style={btnStyle}>
                                    {loading ? 'Enviando...' : '✓ Confirmar agendamento'}
                                </button>
                                <button onClick={() => setStep(2)} style={backBtnStyle}>← Voltar</button>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px', marginBottom: 16,
    border: '1.5px solid #e5e5e5', borderRadius: 10,
    fontSize: 15, boxSizing: 'border-box', outline: 'none', color: '#111',
}

const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 13, fontWeight: 500, color: '#444', marginBottom: 8,
}

const btnStyle: React.CSSProperties = {
    width: '100%', padding: '14px',
    background: 'linear-gradient(to right, #6C63FF, #8B5CF6)',
    color: '#fff', border: 'none', borderRadius: 10, fontSize: 15,
    fontWeight: 600, cursor: 'pointer', marginBottom: 8,
}

const backBtnStyle: React.CSSProperties = {
    width: '100%', padding: '10px', background: 'transparent',
    color: '#888', border: 'none', borderRadius: 10, fontSize: 14, cursor: 'pointer',
}