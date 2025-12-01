import {
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Mail,
} from "lucide-react";

export function SettingsPage() {
  const settingsSections = [
    {
      icon: <User className="w-5 h-5" />,
      title: "Profil",
      description: "Gerez vos informations personnelles",
    },
    {
      icon: <Bell className="w-5 h-5" />,
      title: "Notifications",
      description: "Configurez vos preferences de notification",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Securite",
      description: "Mot de passe et authentification",
    },
    {
      icon: <Palette className="w-5 h-5" />,
      title: "Apparence",
      description: "Theme et personnalisation de l'interface",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Langue et region",
      description: "Preferences de langue et fuseau horaire",
    },
    {
      icon: <Database className="w-5 h-5" />,
      title: "Donnees",
      description: "Export et gestion des donnees",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: "Emails",
      description: "Configuration des emails automatiques",
    },
  ];

  return (
    <div className="space-y-6" data-testid="settings-page">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Parametres</h1>
        <p className="text-base-content/60 mt-1">Configurez votre application</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section, index) => (
          <div
            key={index}
            className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            data-testid={`card-settings-${section.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="card-body p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  {section.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-base-content">{section.title}</h3>
                  <p className="text-sm text-base-content/60 mt-0.5">{section.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-5">
          <h2 className="font-semibold text-lg text-base-content mb-4">Informations systeme</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-base-content/60">Version</p>
              <p className="font-medium text-base-content">2.0.0</p>
            </div>
            <div>
              <p className="text-sm text-base-content/60">Environnement</p>
              <p className="font-medium text-base-content">Production</p>
            </div>
            <div>
              <p className="text-sm text-base-content/60">Derniere mise a jour</p>
              <p className="font-medium text-base-content">15 janvier 2024</p>
            </div>
            <div>
              <p className="text-sm text-base-content/60">Support</p>
              <p className="font-medium text-primary">support@goandfun.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
