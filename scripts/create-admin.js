import { createClient } from '@supabase/supabase-js'
import readline from 'readline'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
dotenv.config({ path: join(__dirname, '..', '.env') })

const supabaseUrl = process.env.VITE_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
    process.exit(1)
}

const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
})

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function question(query) {
    return new Promise(resolve => rl.question(query, resolve))
}

async function createAdminUser() {
    try {
        const email = await question('📧 Email de l\'admin (format: {nom_ecole}@parcoursup.fr): ')
        if (!email || !email.includes('@')) {
            rl.close()
            return
        }

        const isAdminEmail = email.includes('@parcoursup.fr')
        if (!isAdminEmail) {
            const confirm = await question('   Continuer quand même? (o/n): ')
            if (confirm.toLowerCase() !== 'o' && confirm.toLowerCase() !== 'oui') {
                rl.close()
                return
            }
        }

        const schoolName = email.split('@')[0].toLowerCase().trim()

        const password = await question('🔒 Mot de passe (min 6 caractères): ')
        if (!password || password.length < 6) {
            rl.close()
            return
        }

        const confirmPassword = await question('🔒 Confirmer le mot de passe: ')
        if (password !== confirmPassword) {
            rl.close()
            return
        }

        const fullName = await question('👤 Nom complet (optionnel): ') || null

        const { data: userData, error: userError } = await supabaseAdmin.auth.admin.createUser({
            email: email,
            password: password,
            email_confirm: true,
            user_metadata: {
                full_name: fullName || email.split('@')[0],
                role: 'admin'
            }
        })

        if (userError) {
            rl.close()
            return
        }

        if (!userData.user) {
            rl.close()
            return
        }

        try {
            const { error: profileError } = await supabaseAdmin
                .from('user_profiles')
                .insert({
                    id: userData.user.id,
                    email: email,
                    full_name: fullName || email.split('@')[0]
                })
        } catch (err) {
        }

    } catch (error) {
    } finally {
        rl.close()
    }
}

createAdminUser().catch(() => {})
