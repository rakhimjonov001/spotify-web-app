import { useState } from "react"
import { Input } from "./components/ui/input"
import { Button } from "./components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card"
import { Toaster, toast } from "sonner"
import "./App.css"

type Field = {
  value: string
  error: boolean
  validate: RegExp
}

type AuthFormData = {
  login: Field
  password: Field
  email: Field
  surname: Field
}

function App() {
  const [formData, setFormData] = useState<AuthFormData>({
    login: {
      value: "",
      error: false,
      validate: /^[A-Za-z\d]{4,20}$/,
    },
    password: {
      value: "",
      error: false,
      validate: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/,
    },
    email: {
      value: "",
      error: false,
      validate: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
    },
    surname: {
      value: "",
      error: false,
      validate: /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё'\- ]{1,48}$/,
    },
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChangerFormData<K extends keyof AuthFormData>(key: K, value: string) {
    setFormData(prev => ({
      ...prev,
      [key]: { ...prev[key], value, error: false },
    }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()

    const loginValid = formData.login.validate.test(formData.login.value)
    const passwordValid = formData.password.validate.test(formData.password.value)
    const emailValid = formData.email.validate.test(formData.email.value)
    const surnameValid = formData.surname.validate.test(formData.surname.value)

    setFormData({
      login: { ...formData.login, error: !loginValid },
      password: { ...formData.password, error: !passwordValid },
      email: { ...formData.email, error: !emailValid },
      surname: { ...formData.surname, error: !surnameValid },
    })

    const allValid = loginValid && passwordValid && emailValid && surnameValid
    setSubmitted(allValid)

    if (allValid) {
      toast.success("✅ Успех!", {
        description: "Форма успешно отправлена.",
        duration: 3000,
      })
    } else {
      toast.error("⚠️ Ошибка!", {
        description: "Проверьте корректность всех полей.",
        duration: 3000,
      })
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="shadow-2xl border border-gray-200 backdrop-blur-sm bg-white/80 rounded-2xl transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
          <CardHeader className="text-center border-b">
            <CardTitle className="text-2xl font-semibold text-gray-800 tracking-tight">
              Регистрация пользователя
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={submit} className="flex flex-col gap-5">
              {Object.entries(formData).map(([key, item]) => (
                <div key={key} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-700 capitalize">
                    {key}
                  </label>
                  <Input
                    type={key === "password" ? "password" : "text"}
                    placeholder={`Введите ${key}`}
                    value={item.value}
                    onChange={e =>
                      handleChangerFormData(key as keyof AuthFormData, e.target.value)
                    }
                    className={`h-11 rounded-xl ${
                      item.error ? "border-red-500 focus:ring-red-300" : ""
                    }`}
                  />
                  {item.error && (
                    <span className="text-red-500 text-xs">Некорректное значение</span>
                  )}
                </div>
              ))}

              <Button
                type="submit"
                className="w-full h-11 text-base font-medium bg-blue-600 hover:bg-blue-700 transition-all rounded-xl shadow-md"
              >
                Отправить
              </Button>
            </form>
          </CardContent>
        </Card>

        {submitted && (
          <Card className="shadow-lg border border-gray-200 rounded-2xl bg-white/90 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CardHeader className="border-b text-center">
              <CardTitle className="text-lg font-semibold text-gray-800">
                Данные пользователя
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 text-gray-700 space-y-1">
              <p><b>Имя:</b> {formData.login.value}</p>
              <p><b>Фамилия:</b> {formData.surname.value}</p>
              <p><b>Email:</b> {formData.email.value}</p>
              <p><b>Пароль:</b> {formData.password.value}</p>
            </CardContent>
          </Card>
        )}
      </div>
      <Toaster position="bottom-right" richColors closeButton />
    </main>
  )
}

export default App
