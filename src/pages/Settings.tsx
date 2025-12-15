import { Card } from '@/components/atoms/Card'

export const SettingsPage = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      
      <Card className="space-y-4">
        <h2 className="text-xl font-semibold">Application Settings</h2>
        <p className="opacity-70">
          This is a placeholder for settings. The theme preference is handled globally in the sidebar.
        </p>
      </Card>
    </div>
  )
}
