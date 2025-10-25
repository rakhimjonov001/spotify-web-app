import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import "./App.css"

function App() {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const namePattern = /^[A-Za-zА-Яа-яЁё\s]{2,}$/
  const agePattern = /^(1[2-4]\d|150|1[2-9])$/
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const passwordPattern = /^.{8,}$/

  const submit = (e) => {
    e.preventDefault()
    if (namePattern.test(name) && agePattern.test(age) && emailPattern.test(email) && passwordPattern.test(password))
      console.log({ name, age, email, password })
  }

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-[100px] space-y-4 p-4 border rounded-2xl shadow">
      <div>
        <Label className="mb-[6px]">Имя</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={!name || namePattern.test(name) ? "" : "border-red-500"}
          placeholder="Введите имя"
        />
      </div>

      <div>
        <Label className="mb-[6px]">Возраст</Label>
        <Input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className={!age || agePattern.test(age) ? "" : "border-red-500"}
          placeholder="Введите возраст"
        />
      </div>

      <div>
        <Label className="mb-[6px]">Email</Label>
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={!email || emailPattern.test(email) ? "" : "border-red-500"}
          placeholder="Введите email"
        />
      </div>

      <div>
        <Label className="mb-[6px]">Пароль</Label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={!password || passwordPattern.test(password) ? "" : "border-red-500"}
          placeholder="Введите пароль"
        />
      </div>

      <Button type="submit" className="w-full">
       Отправить
      </Button>
    </form>
  )
}

export default App
