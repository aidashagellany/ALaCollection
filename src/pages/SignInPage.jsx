import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showMessage, setShowMessage] = useState(false)

  const navigate = useNavigate()

  const loginHandler = (e) => {
    e.preventDefault()   

    if (email === 'aida@shagellany' && password === '123456') {
      navigate('/home')
    } else {
      setShowMessage(true)
      setTimeout(() => setShowMessage(false), 3000)
    }
  }
    return (
        <main className="h-screen w-full  h-[300vh] bg-gradient-to-br from-[#FFF2DF] via-[#ffE0B2] to-[#D3A376] flex flex-col justify-center items-center ">
               <h1 className="mb-10 text-4xl font-extrabold text-[#3E2522] tracking-wider drop-shadow-md">Welcome Back!</h1>

           <form 
        onSubmit={loginHandler} 
        className="w-[360px] p-8 bg-[#FFF2DF] rounded-3xl shadow-2xl flex flex-col gap-6 border border-[#D3A376] transition-transform transform hover:scale-105 duration-300"
      >
        <label htmlFor="email" className="text-[#3E2522] font-semibold">Email</label>
        <input 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          type="email" 
          id="email"
          className="w-full p-3 rounded-xl border border-[#D3A376] outline-none focus:ring-2 focus:ring-[#8C6E63] transition duration-300 shadow-inner"
          placeholder="Enter your email"
        />

        <label htmlFor="pass" className="text-[#3E2522] font-semibold">Password</label>
        <input 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          type="password" 
          id="pass"
          className="w-full p-3 rounded-xl border border-[#D3A376] outline-none focus:ring-2 focus:ring-[#8C6E63] transition duration-300 shadow-inner"
          placeholder="Enter your password"
        />

        <button 
          type="submit"
          className="w-full py-3 bg-[#8C6E63] hover:bg-[#3E2522] text-[#FFF2DF] font-bold rounded-2xl shadow-md transition-all"
        >
          Login
        </button>
      </form>

            <p className="absolute bottom-2 left-2 text-sm text-[#3E2522]/70">Email: aida@shagellany Password: 123456</p>

            <p className={`${showMessage ? 'block' : 'hidden'} bg-red-500 text-white p-2 rounded-full absolute top-2 left-2 text-sm`}>ایمیل یا رمز عبور اشتباه است</p>
            
        </main>
    )
}