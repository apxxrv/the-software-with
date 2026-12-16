import Link from 'next/link'

export default function SignUpPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-2xl font-bold">Registration is closed</h1>
      <p className="mt-4">Already have an account? <Link href="/auth/signin" className="underline">Sign in</Link></p>
    </main>
  )
}
