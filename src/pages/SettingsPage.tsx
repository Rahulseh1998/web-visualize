import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Save, Eye, EyeOff, CheckCircle2, Key, Loader2, AlertCircle } from 'lucide-react'
import { verifyGeminiKey, verifyClaudeKey } from '@/lib/api/verify'

export default function SettingsPage() {
  const [geminiKey, setGeminiKey] = useState('')
  const [claudeKey, setClaudeKey] = useState('')
  const [imagenKey, setImagenKey] = useState('')
  const [showGeminiKey, setShowGeminiKey] = useState(false)
  const [showClaudeKey, setShowClaudeKey] = useState(false)
  const [showImagenKey, setShowImagenKey] = useState(false)
  const [saved, setSaved] = useState(false)

  const [verifyingGemini, setVerifyingGemini] = useState(false)
  const [verifyingClaude, setVerifyingClaude] = useState(false)
  const [geminiValid, setGeminiValid] = useState<boolean | null>(null)
  const [claudeValid, setClaudeValid] = useState<boolean | null>(null)
  const [verificationError, setVerificationError] = useState<string | null>(null)

  useEffect(() => {
    // Load saved API keys from localStorage
    const savedGemini = localStorage.getItem('gemini_api_key') || ''
    const savedClaude = localStorage.getItem('claude_api_key') || ''
    const savedImagen = localStorage.getItem('imagen_api_key') || ''

    setGeminiKey(savedGemini)
    setClaudeKey(savedClaude)
    setImagenKey(savedImagen)
  }, [])

  const handleVerifyGemini = async () => {
    if (!geminiKey.trim()) return

    setVerifyingGemini(true)
    setVerificationError(null)
    setGeminiValid(null)

    const result = await verifyGeminiKey(geminiKey)

    setVerifyingGemini(false)
    setGeminiValid(result.valid)

    if (!result.valid && result.error) {
      setVerificationError(result.error)
    }
  }

  const handleVerifyClaude = async () => {
    if (!claudeKey.trim()) return

    setVerifyingClaude(true)
    setVerificationError(null)
    setClaudeValid(null)

    const result = await verifyClaudeKey(claudeKey)

    setVerifyingClaude(false)
    setClaudeValid(result.valid)

    if (!result.valid && result.error) {
      setVerificationError(result.error)
    }
  }

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('gemini_api_key', geminiKey)
    localStorage.setItem('claude_api_key', claudeKey)
    localStorage.setItem('imagen_api_key', imagenKey)

    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const ApiKeyInput = ({
    label,
    value,
    onChange,
    show,
    onToggleShow,
    provider,
    docsUrl,
    onVerify,
    verifying,
    isValid,
  }: {
    label: string
    value: string
    onChange: (value: string) => void
    show: boolean
    onToggleShow: () => void
    provider: string
    docsUrl: string
    onVerify?: () => void
    verifying?: boolean
    isValid?: boolean | null
  }) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor={label.toLowerCase()}>{label}</Label>
        <a
          href={docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline"
        >
          Get API Key →
        </a>
      </div>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            id={label.toLowerCase()}
            type={show ? 'text' : 'password'}
            placeholder={`Enter your ${provider} API key`}
            value={value}
            onChange={(e) => {
              onChange(e.target.value)
              // Reset validation state when key changes
              if (onVerify && isValid !== null) {
                if (provider === 'Google Gemini') setGeminiValid(null)
                if (provider === 'Anthropic Claude') setClaudeValid(null)
              }
            }}
            className="pr-10"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3"
            onClick={onToggleShow}
          >
            {show ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
        </div>
        {onVerify && (
          <Button
            type="button"
            variant="outline"
            onClick={onVerify}
            disabled={!value.trim() || verifying}
            className="min-w-[100px]"
          >
            {verifying ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying
              </>
            ) : (
              'Verify'
            )}
          </Button>
        )}
      </div>
      {value && !verifying && (
        <div className="flex items-center gap-2 text-xs">
          {isValid === true && (
            <>
              <CheckCircle2 className="h-3 w-3 text-green-500" />
              <span className="text-green-600 dark:text-green-400 font-medium">
                API key verified successfully
              </span>
            </>
          )}
          {isValid === false && (
            <>
              <AlertCircle className="h-3 w-3 text-destructive" />
              <span className="text-destructive font-medium">
                Invalid API key
              </span>
            </>
          )}
          {isValid === null && (
            <>
              <CheckCircle2 className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">API key configured (not verified)</span>
            </>
          )}
        </div>
      )}
    </div>
  )

  return (
    <div className="container max-w-4xl mx-auto py-8 px-4">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-2">
            Configure your API keys to enable AI-powered visualizations
          </p>
        </div>

        {/* Save Success Message */}
        {saved && (
          <Card className="p-4 border-green-500/50 bg-green-500/5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="font-medium text-green-700 dark:text-green-400">
                Settings saved successfully!
              </span>
            </div>
          </Card>
        )}

        <Tabs defaultValue="api-keys" className="space-y-6">
          <TabsList>
            <TabsTrigger value="api-keys">
              <Key className="h-4 w-4 mr-2" />
              API Keys
            </TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          <TabsContent value="api-keys" className="space-y-6">
            {/* AI Text Analysis */}
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    AI Text Analysis
                    <Badge variant="secondary">Required</Badge>
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Choose either Gemini or Claude for text analysis and
                    visualization suggestions
                  </p>
                </div>

                <div className="space-y-4">
                  <ApiKeyInput
                    label="Google Gemini API Key"
                    value={geminiKey}
                    onChange={setGeminiKey}
                    show={showGeminiKey}
                    onToggleShow={() => setShowGeminiKey(!showGeminiKey)}
                    provider="Google Gemini"
                    docsUrl="https://ai.google.dev/tutorials/setup"
                    onVerify={handleVerifyGemini}
                    verifying={verifyingGemini}
                    isValid={geminiValid}
                  />

                  <div className="text-center text-sm text-muted-foreground py-2">
                    OR
                  </div>

                  <ApiKeyInput
                    label="Anthropic Claude API Key"
                    value={claudeKey}
                    onChange={setClaudeKey}
                    show={showClaudeKey}
                    onToggleShow={() => setShowClaudeKey(!showClaudeKey)}
                    provider="Anthropic Claude"
                    docsUrl="https://console.anthropic.com/settings/keys"
                    onVerify={handleVerifyClaude}
                    verifying={verifyingClaude}
                    isValid={claudeValid}
                  />

                  {verificationError && (
                    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                      <p className="text-sm text-destructive">{verificationError}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Image Generation */}
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    Image Generation
                    <Badge variant="outline">Optional</Badge>
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    For generating infographics and custom illustrations
                  </p>
                </div>

                <ApiKeyInput
                  label="Google Imagen API Key"
                  value={imagenKey}
                  onChange={setImagenKey}
                  show={showImagenKey}
                  onToggleShow={() => setShowImagenKey(!showImagenKey)}
                  provider="Google Imagen"
                  docsUrl="https://cloud.google.com/vertex-ai/docs/generative-ai/image/overview"
                />
              </div>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button onClick={handleSave} size="lg">
                <Save className="mr-2 h-4 w-4" />
                Save Settings
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="about">
            <Card className="p-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">
                  About VisualizeAI
                </h3>
                <p className="text-sm text-muted-foreground">
                  VisualizeAI is an AI-powered tool that transforms your text
                  into beautiful visualizations, diagrams, and infographics.
                </p>

                <div className="space-y-2">
                  <h4 className="font-medium">Supported Visualizations:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Flowcharts and Process Diagrams</li>
                    <li>Mind Maps</li>
                    <li>Timelines</li>
                    <li>Sequence Diagrams</li>
                    <li>Infographics (with Imagen API)</li>
                    <li>Charts and Graphs</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Privacy & Security:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>API keys are stored locally in your browser</li>
                    <li>No data is sent to our servers</li>
                    <li>All processing happens via your API keys</li>
                  </ul>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground">
                    Version 1.0.0 - Phase 1 (UI & Navigation)
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
