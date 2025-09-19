"use client"

import { useState } from "react"
import { Search, Menu, User, LogIn, UserPlus, LogOut, Settings, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/contexts/auth-context"
import { AdminSettingsButton, AdminEditButton } from "@/components/admin-edit-button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState("")
  const { isAdmin, userName: adminName, logout, login } = useAuth()
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false)
  const [adminUsername, setAdminUsername] = useState("")
  const [adminPassword, setAdminPassword] = useState("")

  const [isEditingLogo, setIsEditingLogo] = useState(false)
  const [logoText, setLogoText] = useState("MR")
  const [companyName, setCompanyName] = useState("MotoRepuestos")
  const [companySubtitle, setCompanySubtitle] = useState("Edward")
  const [isEditingNav, setIsEditingNav] = useState(false)
  const [navItems, setNavItems] = useState([
    { name: "Catálogo", href: "#catalogo" },
    { name: "Taller Mecánico", href: "#taller" },
    { name: "Marcas", href: "#marcas" },
    { name: "Soporte", href: "#soporte" },
    { name: "Contacto", href: "#contacto" },
  ])

  const handleLogin = () => {
    // Aquí iría la lógica de login
    window.location.href = "/login"
  }

  const handleRegister = () => {
    // Aquí iría la lógica de registro
    window.location.href = "/registro"
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserName("")
    localStorage.removeItem("user_session")
  }

  const handleAdminLogout = () => {
    logout()
    window.location.href = "/"
  }

  const handleAdminPanel = () => {
    window.location.href = "/admin/dashboard"
  }

  const handleAdminLogin = () => {
    if (login(adminUsername, adminPassword)) {
      setIsAdminLoginOpen(false)
      setAdminUsername("")
      setAdminPassword("")
      setTimeout(() => {
        alert(`¡Hola, ${adminName}! Bienvenido al panel de administración.`)
      }, 100)
    } else {
      alert("Credenciales incorrectas")
    }
  }

  const handleSaveLogo = () => {
    setIsEditingLogo(false)
    // Save to localStorage or database
    localStorage.setItem("header_logo", JSON.stringify({ logoText, companyName, companySubtitle }))
  }

  const handleSaveNav = () => {
    setIsEditingNav(false)
    localStorage.setItem("header_nav", JSON.stringify(navItems))
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 relative group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
              {logoText}
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary">{companyName}</h1>
              <p className="text-sm text-muted-foreground">{companySubtitle}</p>
            </div>
            {isAdmin && <AdminSettingsButton onClick={handleAdminPanel} />}

            {isAdmin && (
              <div className="absolute -top-2 -right-2">
                <AdminEditButton onClick={() => setIsEditingLogo(true)} label="Editar Logo" size="sm" />
              </div>
            )}
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Buscar repuestos..." className="pl-10 pr-4" />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-6 relative group">
            {navItems.map((item, index) => (
              <a key={index} href={item.href} className="text-sm font-medium hover:text-primary transition-colors">
                {item.name}
              </a>
            ))}

            {isAdmin && (
              <div className="absolute -top-8 right-0">
                <AdminEditButton onClick={() => setIsEditingNav(true)} label="Editar Menú" size="sm" />
              </div>
            )}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="h-4 w-4" />
            </Button>

            {!isAdmin && (
              <Dialog open={isAdminLoginOpen} onOpenChange={setIsAdminLoginOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                    <Shield className="h-4 w-4 mr-2" />
                    Admin
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Acceso Administrador</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="admin-username">Usuario</Label>
                      <Input
                        id="admin-username"
                        type="email"
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder="Ingresa tu email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="admin-password">Contraseña</Label>
                      <Input
                        id="admin-password"
                        type="password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsAdminLoginOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleAdminLogin}>Ingresar</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}

            {isAdmin ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem disabled>¡Hola, {adminName}!</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleAdminPanel}>
                    <Settings className="h-4 w-4 mr-2" />
                    Panel Admin
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleAdminLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem disabled>Hola, {userName || "Cliente"}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>Cerrar Sesión</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={handleLogin}>
                  <LogIn className="h-4 w-4 mr-2" />
                  Ingresar
                </Button>
                <Button variant="outline" size="sm" onClick={handleRegister}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Registro
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menú</SheetTitle>
                  <SheetDescription>Navega por nuestras secciones</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-6">
                  {navItems.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="text-sm font-medium hover:text-primary transition-colors"
                    >
                      {item.name}
                    </a>
                  ))}
                  {!isLoggedIn && (
                    <>
                      <Button variant="ghost" className="justify-start" onClick={handleLogin}>
                        <LogIn className="h-4 w-4 mr-2" />
                        Ingresar
                      </Button>
                      <Button variant="outline" className="justify-start bg-transparent" onClick={handleRegister}>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Registro
                      </Button>
                    </>
                  )}
                  {isLoggedIn && isAdmin && (
                    <>
                      <DropdownMenuItem onClick={handleAdminPanel}>
                        <Settings className="h-4 w-4 mr-2" />
                        Panel Admin
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={handleAdminLogout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Cerrar Sesión
                      </DropdownMenuItem>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <Dialog open={isEditingLogo} onOpenChange={setIsEditingLogo}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Logo y Nombre</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Logo (iniciales)</Label>
              <Input value={logoText} onChange={(e) => setLogoText(e.target.value)} />
            </div>
            <div>
              <Label>Nombre de la empresa</Label>
              <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>
            <div>
              <Label>Subtítulo</Label>
              <Input value={companySubtitle} onChange={(e) => setCompanySubtitle(e.target.value)} />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditingLogo(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveLogo}>Guardar</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditingNav} onOpenChange={setIsEditingNav}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Navegación</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {navItems.map((item, index) => (
              <div key={index} className="flex space-x-2">
                <Input
                  placeholder="Nombre"
                  value={item.name}
                  onChange={(e) => {
                    const newItems = [...navItems]
                    newItems[index].name = e.target.value
                    setNavItems(newItems)
                  }}
                />
                <Input
                  placeholder="Enlace"
                  value={item.href}
                  onChange={(e) => {
                    const newItems = [...navItems]
                    newItems[index].href = e.target.value
                    setNavItems(newItems)
                  }}
                />
              </div>
            ))}
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditingNav(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveNav}>Guardar</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  )
}
