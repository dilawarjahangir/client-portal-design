import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Upload, Plus, Trash2, CheckCircle2, Layout, FileText, Mail, Megaphone, Palette, Image as ImageIcon, Download, Globe, Instagram, Linkedin, Facebook, ArrowRight, ArrowLeft, Check, Loader2 } from "lucide-react";
import { useState } from "react";

export function BrandKit() {
  const [selectedTheme, setSelectedTheme] = useState("modern");
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importStep, setImportStep] = useState(1);
  const [importSource, setImportSource] = useState("website");
  const [importUrl, setImportUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [importedData, setImportedData] = useState<any>(null);
  const [selectedImports, setSelectedImports] = useState<string[]>([]);
  const [selectedTemplateTypes, setSelectedTemplateTypes] = useState<string[]>([
    "social-media",
    "email",
    "blog",
  ]);

  const colors = [
    { name: "Primary", hex: "#2563eb", usage: "Buttons, links, CTAs" },
    { name: "Secondary", hex: "#10b981", usage: "Success states, highlights" },
    { name: "Accent", hex: "#f59e0b", usage: "Warnings, notifications" },
    { name: "Text", hex: "#111827", usage: "Body text, headings" },
    { name: "Background", hex: "#f9fafb", usage: "Page backgrounds" },
  ];

  const fonts = [
    { name: "Inter", usage: "Headings & UI", weight: "600, 700", loaded: true },
    { name: "Open Sans", usage: "Body text", weight: "400, 600", loaded: true },
  ];

  const disclaimers = [
    { name: "Standard Disclosure", text: "Sponsored content. Individual results may vary." },
    { name: "Affiliate Link", text: "This post contains affiliate links. We may earn commission." },
    { name: "Medical Disclaimer", text: "This is not medical advice. Consult your physician." },
  ];

  const themeOptions = [
    {
      id: "modern",
      name: "Modern",
      description: "Clean lines, bold typography, contemporary feel",
      preview: "bg-gradient-to-br from-blue-500 to-purple-600",
      features: ["Sans-serif fonts", "Vibrant colors", "Minimalist layouts", "Bold CTAs"],
      bestFor: "Tech startups, SaaS products, Digital agencies",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-blue-500" },
        { type: "Email", bgColor: "bg-purple-600" },
        { type: "Blog", bgColor: "bg-indigo-500" },
      ],
    },
    {
      id: "classic",
      name: "Classic",
      description: "Timeless, elegant, traditional layouts",
      preview: "bg-gradient-to-br from-gray-700 to-gray-900",
      features: ["Serif fonts", "Neutral palette", "Structured grids", "Professional tone"],
      bestFor: "Law firms, Financial services, Corporate brands",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-gray-700" },
        { type: "Email", bgColor: "bg-gray-800" },
        { type: "Blog", bgColor: "bg-gray-900" },
      ],
    },
    {
      id: "minimalist",
      name: "Minimalist",
      description: "Simple, clean, lots of white space",
      preview: "bg-gradient-to-br from-gray-100 to-gray-300",
      features: ["Light backgrounds", "Subtle accents", "Generous spacing", "Clean typography"],
      bestFor: "Luxury brands, Design studios, Fashion",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-gray-200" },
        { type: "Email", bgColor: "bg-gray-100" },
        { type: "Blog", bgColor: "bg-white border-2 border-gray-300" },
      ],
    },
    {
      id: "bold",
      name: "Bold & Vibrant",
      description: "Eye-catching colors, dynamic layouts",
      preview: "bg-gradient-to-br from-pink-500 to-orange-500",
      features: ["Bright colors", "Dynamic compositions", "Playful elements", "High contrast"],
      bestFor: "Entertainment, Youth brands, Creative services",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-pink-500" },
        { type: "Email", bgColor: "bg-orange-500" },
        { type: "Blog", bgColor: "bg-rose-500" },
      ],
    },
    {
      id: "professional",
      name: "Professional",
      description: "Corporate, trustworthy, business-focused",
      preview: "bg-gradient-to-br from-blue-700 to-blue-900",
      features: ["Corporate colors", "Structured layouts", "Data visualization", "Trust signals"],
      bestFor: "B2B services, Consulting, Enterprise software",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-blue-700" },
        { type: "Email", bgColor: "bg-blue-800" },
        { type: "Blog", bgColor: "bg-blue-900" },
      ],
    },
    {
      id: "creative",
      name: "Creative",
      description: "Artistic, unique, unconventional",
      preview: "bg-gradient-to-br from-purple-500 to-pink-500",
      features: ["Artistic layouts", "Custom illustrations", "Unique compositions", "Experimental typography"],
      bestFor: "Creative agencies, Artists, Innovation brands",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-purple-500" },
        { type: "Email", bgColor: "bg-pink-500" },
        { type: "Blog", bgColor: "bg-fuchsia-500" },
      ],
    },
  ];

  const templateTypes = [
    {
      id: "social-media",
      name: "Social Media Posts",
      description: "Instagram, Facebook, Twitter, LinkedIn posts",
      icon: Megaphone,
      count: 24,
    },
    {
      id: "email",
      name: "Email Campaigns",
      description: "Newsletters, promotional emails, announcements",
      icon: Mail,
      count: 18,
    },
    {
      id: "blog",
      name: "Blog Graphics",
      description: "Featured images, article headers, infographics",
      icon: FileText,
      count: 16,
    },
    {
      id: "ads",
      name: "Display Ads",
      description: "Banner ads, sponsored content, PPC campaigns",
      icon: Layout,
      count: 12,
    },
    {
      id: "presentations",
      name: "Presentations",
      description: "Slide decks, pitch decks, reports",
      icon: Layout,
      count: 10,
    },
    {
      id: "print",
      name: "Print Materials",
      description: "Flyers, brochures, business cards",
      icon: FileText,
      count: 8,
    },
  ];

  const handleTemplateTypeToggle = (typeId: string) => {
    setSelectedTemplateTypes((prev) =>
      prev.includes(typeId)
        ? prev.filter((id) => id !== typeId)
        : [...prev, typeId]
    );
  };

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    setIsThemeModalOpen(false);
  };

  const handleFetchBrandData = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Mock imported data based on source
      const mockData = {
        website: {
          logo: { url: "logo-preview.png", found: true },
          colors: [
            { name: "Primary", hex: "#1e40af", usage: "Main brand color" },
            { name: "Secondary", hex: "#059669", usage: "Accent color" },
            { name: "Background", hex: "#ffffff", usage: "Page background" },
          ],
          fonts: [
            { name: "Roboto", usage: "Headings", weight: "500, 700" },
            { name: "Lato", usage: "Body text", weight: "400, 600" },
          ],
        },
        instagram: {
          logo: { url: "insta-profile.png", found: true },
          colors: [
            { name: "Primary", hex: "#e11d48", usage: "Brand accent" },
            { name: "Secondary", hex: "#7c3aed", usage: "Highlight" },
          ],
          fonts: [{ name: "Helvetica", usage: "All text", weight: "400, 700" }],
        },
        linkedin: {
          logo: { url: "linkedin-logo.png", found: true },
          colors: [
            { name: "Primary", hex: "#0369a1", usage: "Professional blue" },
            { name: "Background", hex: "#f8fafc", usage: "Clean background" },
          ],
          fonts: [{ name: "Arial", usage: "Corporate", weight: "400, 600" }],
        },
        facebook: {
          logo: { url: "fb-page-logo.png", found: true },
          colors: [
            { name: "Primary", hex: "#3b5998", usage: "Facebook blue" },
            { name: "Accent", hex: "#f97316", usage: "Call to action" },
          ],
          fonts: [{ name: "Tahoma", usage: "Standard", weight: "400, 700" }],
        },
      };

      setImportedData(mockData[importSource as keyof typeof mockData]);
      setSelectedImports(["logo", "colors", "fonts"]);
      setIsLoading(false);
      setImportStep(2);
    }, 1500);
  };

  const handleImportComplete = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setImportStep(3);
    }, 1000);
  };

  const resetImportModal = () => {
    setIsImportModalOpen(false);
    setTimeout(() => {
      setImportStep(1);
      setImportUrl("");
      setImportedData(null);
      setSelectedImports([]);
      setImportSource("website");
    }, 300);
  };

  const toggleImportItem = (item: string) => {
    setSelectedImports((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const currentTheme = themeOptions.find((t) => t.id === selectedTheme)!;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Brand Kit</h1>
          <p className="text-sm text-gray-600 mt-1">Define your brand identity and guidelines</p>
        </div>
        <div className="flex gap-3">
          <Dialog open={isImportModalOpen} onOpenChange={setIsImportModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Import
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Import Brand Assets</DialogTitle>
                <DialogDescription>
                  Import your brand assets from your website or social media profiles
                </DialogDescription>
              </DialogHeader>

              {/* Step 1: Source Selection and URL Input */}
              {importStep === 1 && (
                <div className="space-y-6 mt-4">
                  <Tabs value={importSource} onValueChange={setImportSource}>
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="website">
                        <Globe className="w-4 h-4 mr-2" />
                        <span className="hidden sm:inline">Website</span>
                      </TabsTrigger>
                      <TabsTrigger value="instagram">
                        <Instagram className="w-4 h-4 mr-2" />
                        <span className="hidden sm:inline">Instagram</span>
                      </TabsTrigger>
                      <TabsTrigger value="linkedin">
                        <Linkedin className="w-4 h-4 mr-2" />
                        <span className="hidden sm:inline">LinkedIn</span>
                      </TabsTrigger>
                      <TabsTrigger value="facebook">
                        <Facebook className="w-4 h-4 mr-2" />
                        <span className="hidden sm:inline">Facebook</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="website" className="space-y-4 mt-6">
                      <div>
                        <Label htmlFor="website-url">Website URL</Label>
                        <Input
                          id="website-url"
                          placeholder="https://example.com"
                          value={importUrl}
                          onChange={(e) => setImportUrl(e.target.value)}
                          className="mt-2"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          We'll extract your logo, colors, and fonts from your website
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="instagram" className="space-y-4 mt-6">
                      <div>
                        <Label htmlFor="instagram-url">Instagram Profile URL</Label>
                        <Input
                          id="instagram-url"
                          placeholder="https://instagram.com/yourprofile"
                          value={importUrl}
                          onChange={(e) => setImportUrl(e.target.value)}
                          className="mt-2"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          We'll import your profile picture and brand colors from your posts
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="linkedin" className="space-y-4 mt-6">
                      <div>
                        <Label htmlFor="linkedin-url">LinkedIn Company Page URL</Label>
                        <Input
                          id="linkedin-url"
                          placeholder="https://linkedin.com/company/yourcompany"
                          value={importUrl}
                          onChange={(e) => setImportUrl(e.target.value)}
                          className="mt-2"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          We'll import your company logo and brand colors
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="facebook" className="space-y-4 mt-6">
                      <div>
                        <Label htmlFor="facebook-url">Facebook Page URL</Label>
                        <Input
                          id="facebook-url"
                          placeholder="https://facebook.com/yourpage"
                          value={importUrl}
                          onChange={(e) => setImportUrl(e.target.value)}
                          className="mt-2"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          We'll import your page logo and brand colors from your page
                        </p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              )}

              {/* Step 2: Preview and Selection */}
              {importStep === 2 && importedData && (
                <div className="space-y-6 mt-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900">
                      We found the following brand assets. Select which ones you'd like to import:
                    </p>
                  </div>

                  {/* Logo Preview */}
                  {importedData.logo && (
                    <div
                      onClick={() => toggleImportItem("logo")}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedImports.includes("logo")
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-400"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-gray-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Brand Logo</p>
                            <p className="text-sm text-gray-600">Primary logo detected</p>
                          </div>
                        </div>
                        <Checkbox
                          checked={selectedImports.includes("logo")}
                          onCheckedChange={() => toggleImportItem("logo")}
                        />
                      </div>
                    </div>
                  )}

                  {/* Colors Preview */}
                  {importedData.colors && importedData.colors.length > 0 && (
                    <div
                      onClick={() => toggleImportItem("colors")}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedImports.includes("colors")
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-400"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-medium text-gray-900">Color Palette</p>
                              <p className="text-sm text-gray-600">
                                {importedData.colors.length} colors detected
                              </p>
                            </div>
                            <Checkbox
                              checked={selectedImports.includes("colors")}
                              onCheckedChange={() => toggleImportItem("colors")}
                            />
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            {importedData.colors.map((color: any, idx: number) => (
                              <div key={idx} className="flex items-center gap-2">
                                <div
                                  className="w-8 h-8 rounded border border-gray-300"
                                  style={{ backgroundColor: color.hex }}
                                />
                                <span className="text-xs text-gray-600">{color.hex}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Fonts Preview */}
                  {importedData.fonts && importedData.fonts.length > 0 && (
                    <div
                      onClick={() => toggleImportItem("fonts")}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedImports.includes("fonts")
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-400"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-medium text-gray-900">Typography</p>
                              <p className="text-sm text-gray-600">
                                {importedData.fonts.length} fonts detected
                              </p>
                            </div>
                            <Checkbox
                              checked={selectedImports.includes("fonts")}
                              onCheckedChange={() => toggleImportItem("fonts")}
                            />
                          </div>
                          <div className="space-y-2">
                            {importedData.fonts.map((font: any, idx: number) => (
                              <div key={idx} className="text-sm text-gray-700">
                                <span className="font-medium">{font.name}</span>
                                <span className="text-gray-500 ml-2">• {font.usage}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Success */}
              {importStep === 3 && (
                <div className="py-8">
                  <div className="text-center">
                    <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Import Successful!
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                      Your brand assets have been imported successfully. You can now review and edit them in your Brand Kit.
                    </p>
                  </div>
                </div>
              )}

              <DialogFooter className="mt-6">
                {importStep === 1 && (
                  <div className="flex justify-end gap-3 w-full">
                    <Button variant="outline" onClick={() => setIsImportModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={handleFetchBrandData}
                      disabled={!importUrl || isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Fetching...
                        </>
                      ) : (
                        <>
                          Preview Import
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {importStep === 2 && (
                  <div className="flex justify-between w-full">
                    <Button variant="outline" onClick={() => setImportStep(1)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      onClick={handleImportComplete}
                      disabled={selectedImports.length === 0 || isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Importing...
                        </>
                      ) : (
                        <>
                          Import Selected ({selectedImports.length})
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {importStep === 3 && (
                  <div className="flex justify-end w-full">
                    <Button onClick={resetImportModal}>
                      Done
                    </Button>
                  </div>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button>Save Changes</Button>
        </div>
      </div>

      {/* Logo Upload */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Brand Logo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Primary Logo
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG (max. 2MB)</p>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Secondary Logo (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG (max. 2MB)</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Color Palette */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Color Palette</h3>
            <p className="text-sm text-gray-600">Define your brand colors</p>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Color
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {colors.map((color, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-lg border border-gray-300"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <p className="font-medium text-gray-900">{color.name}</p>
                    <p className="text-sm text-gray-600">{color.hex}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </Button>
              </div>
              <p className="text-xs text-gray-600">{color.usage}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Typography */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Typography</h3>
            <p className="text-sm text-gray-600">Define your brand fonts</p>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Font
          </Button>
        </div>
        <div className="space-y-4">
          {fonts.map((font, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 mb-1">{font.name}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>Usage: {font.usage}</span>
                    <span>Weights: {font.weight}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Brand Voice & Persona */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Brand Voice & Persona</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Brand Voice Description
            </label>
            <Textarea
              placeholder="Describe your brand's tone and personality (e.g., professional yet approachable, witty and conversational)..."
              rows={4}
              defaultValue="Professional, informative, and approachable. We speak directly to our audience with clarity and confidence while maintaining a friendly tone."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Target Audience
              </label>
              <Input placeholder="e.g., Marketing professionals, 25-45" defaultValue="B2B Marketing Professionals" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Brand Keywords
              </label>
              <Input placeholder="e.g., innovative, reliable, growth-focused" defaultValue="Innovation, Growth, Partnership" />
            </div>
          </div>
        </div>
      </Card>

      {/* Disclaimer Presets */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Disclaimer Presets</h3>
            <p className="text-sm text-gray-600">Pre-written disclaimers for quick use</p>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Disclaimer
          </Button>
        </div>
        <div className="space-y-3">
          {disclaimers.map((disclaimer, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-gray-900">{disclaimer.name}</p>
                <Button variant="ghost" size="icon">
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </Button>
              </div>
              <p className="text-sm text-gray-600">{disclaimer.text}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Theme Style - Compact View */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Theme Style</h3>
          </div>
          <Dialog open={isThemeModalOpen} onOpenChange={setIsThemeModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Change Theme
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Choose Your Theme Style</DialogTitle>
                <DialogDescription>
                  Select a theme that matches your brand personality. Each theme includes sample templates and guidelines.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {themeOptions.map((theme) => (
                  <div
                    key={theme.id}
                    onClick={() => handleThemeSelect(theme.id)}
                    className={`cursor-pointer rounded-lg border-2 p-6 transition-all ${
                      selectedTheme === theme.id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-blue-400"
                    }`}
                  >
                    {/* Theme Preview */}
                    <div className="relative mb-4">
                      <div className={`w-full h-32 rounded-lg ${theme.preview}`} />
                      {selectedTheme === theme.id && (
                        <div className="absolute top-2 right-2">
                          <div className="bg-white rounded-full p-1">
                            <CheckCircle2 className="w-6 h-6 text-blue-600" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Theme Info */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-1">{theme.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{theme.description}</p>
                      <p className="text-xs text-gray-500 mb-2">
                        <span className="font-medium">Best for:</span> {theme.bestFor}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="mb-4">
                      <p className="text-xs font-medium text-gray-700 mb-2">Key Features:</p>
                      <div className="flex flex-wrap gap-2">
                        {theme.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Sample Posts */}
                    <div>
                      <p className="text-xs font-medium text-gray-700 mb-2">Sample Templates:</p>
                      <div className="grid grid-cols-3 gap-2">
                        {theme.samplePosts.map((sample, idx) => (
                          <div key={idx} className="text-center">
                            <div
                              className={`w-full h-20 rounded-lg ${sample.bgColor} flex items-center justify-center mb-1`}
                            >
                              <ImageIcon className="w-6 h-6 text-white/50" />
                            </div>
                            <p className="text-xs text-gray-600">{sample.type}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Current Theme Display */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-4">
            <div className={`w-24 h-24 rounded-lg ${currentTheme.preview} flex-shrink-0`} />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-1">{currentTheme.name}</h4>
              <p className="text-sm text-gray-600 mb-2">{currentTheme.description}</p>
              <div className="flex flex-wrap gap-2">
                {currentTheme.features.slice(0, 3).map((feature, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Template Types Preferences */}
      <Card className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Layout className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Preferred Template Types</h3>
          </div>
          <p className="text-sm text-gray-600">
            Select the types of templates you want to use for your brand
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templateTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedTemplateTypes.includes(type.id);
            return (
              <div
                key={type.id}
                onClick={() => handleTemplateTypeToggle(type.id)}
                className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all ${
                  isSelected
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-blue-400"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isSelected ? "bg-blue-600" : "bg-gray-100"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          isSelected ? "text-white" : "text-gray-600"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{type.name}</p>
                      <p className="text-xs text-gray-500">{type.count} templates</p>
                    </div>
                  </div>
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => handleTemplateTypeToggle(type.id)}
                    className="mt-1"
                  />
                </div>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}