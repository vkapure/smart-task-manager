import PageHeader from "@/component/PageHeader";
import SelectField from "@/component/SelectField";
import PasswordForm from "@/component/settings/PasswordForm";
import ProfileForm from "@/component/settings/ProfileForm";
import SettingsCard from "@/component/settings/SettingsCard";
import { useTheme } from "@/hooks/useTheme";

const THEME_LABELS = {
  light: "Light",
  dark: "Dark",
  system: "Same as my device",
};

function Settings() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="grid gap-5">
      <PageHeader title="Settings" description="Manage your account." />

      <SettingsCard title="Profile" description="Your name and login email">
        <ProfileForm />
      </SettingsCard>

      <SettingsCard title="Password" description="Change your login password">
        <PasswordForm />
      </SettingsCard>

      <SettingsCard
        title="Appearance"
        description="Saved in this browser only"
      >
        <div className="max-w-sm">
          <SelectField
            label="Theme"
            options={THEME_LABELS}
            value={theme}
            onValueChange={setTheme}
          />
        </div>
      </SettingsCard>
    </div>
  );
}

export default Settings;
