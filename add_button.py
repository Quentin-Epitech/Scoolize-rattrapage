import sys
with open('/Users/florianchicheportiche/Downloads/Scoolize-rattrapage/src/components/GradeForm.tsx', 'r') as f:
    lines = f.readlines()

button_code = '''                    <button
                        type="button"
                        onClick={downloadTemplate}
                        className="btn-secondary"
                        style={{
                            padding: '0.75rem 1.5rem',
                            fontSize: '0.9375rem',
                            fontWeight: '600',
                            background: 'var(--bg-secondary)',
                            border: '1.5px solid var(--border)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--primary)'
                            e.currentTarget.style.borderColor = 'var(--primary)'
                            e.currentTarget.style.color = 'white'
                            e.currentTarget.style.transform = 'translateY(-2px)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'var(--bg-secondary)'
                            e.currentTarget.style.borderColor = 'var(--border)'
                            e.currentTarget.style.color = 'var(--text-primary)'
                            e.currentTarget.style.transform = 'translateY(0)'
                        }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Télécharger le template
                    </button>
'''
lines.insert(246, button_code)
with open('/Users/florianchicheportiche/Downloads/Scoolize-rattrapage/src/components/GradeForm.tsx', 'w') as f:
    f.writelines(lines)

print("Button added successfully!")
