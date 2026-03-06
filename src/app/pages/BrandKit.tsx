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
import {
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  Layout,
  FileText,
  Mail,
  Megaphone,
  Palette,
  Image as ImageIcon,
  Download,
  Globe,
  Instagram,
  Linkedin,
  Facebook,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
  ChevronDown,
  ChevronUp,
  Edit3,
  X,
} from "lucide-react";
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
  const [colorPaletteExpanded, setColorPaletteExpanded] = useState(false);
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [uploadedSecondaryLogo, setUploadedSecondaryLogo] = useState<string | null>(null);
  
  // New modal states
  const [isAddColorModalOpen, setIsAddColorModalOpen] = useState(false);
  const [isAddFontModalOpen, setIsAddFontModalOpen] = useState(false);
  const [isUploadLogoModalOpen, setIsUploadLogoModalOpen] = useState(false);
  const [newColor, setNewColor] = useState({ name: "", hex: "#000000", usage: "" });
  const [newFont, setNewFont] = useState({ name: "", usage: "", weight: "" });

  const [colors, setColors] = useState([
    { name: "Primary", hex: "#2563eb", usage: "Buttons, links, CTAs" },
    { name: "Secondary", hex: "#10b981", usage: "Success states, highlights" },
    { name: "Accent", hex: "#f59e0b", usage: "Warnings, notifications" },
    { name: "Text", hex: "#111827", usage: "Body text, headings" },
    { name: "Background", hex: "#f9fafb", usage: "Page backgrounds" },
  ]);

  const [fonts, setFonts] = useState([
    { name: "Inter", usage: "Headings & UI", weight: "600, 700", loaded: true },
    { name: "Open Sans", usage: "Body text", weight: "400, 600", loaded: true },
  ]);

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
      features: [
        "Artistic layouts",
        "Custom illustrations",
        "Unique compositions",
        "Experimental typography",
      ],
      bestFor: "Creative agencies, Artists, Innovation brands",
      samplePosts: [
        { type: "Instagram", bgColor: "bg-purple-500" },
        { type: "Email", bgColor: "bg-pink-500" },
        { type: "Blog", bgColor: "bg-fuchsia-500" },
      ],
    },
  ];

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    setIsThemeModalOpen(false);
  };

  const handleFetchBrandData = () => {
    setIsLoading(true);
    setTimeout(() => {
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
          tagline: "Innovation through technology",
          description: "Leading provider of digital solutions",
          keywords: ["technology", "innovation", "digital", "solutions"],
        },
        instagram: {
          logo: { url: "insta-profile.png", found: true },
          colors: [
            { name: "Primary", hex: "#e11d48", usage: "Brand accent" },
            { name: "Secondary", hex: "#7c3aed", usage: "Highlight" },
          ],
          fonts: [{ name: "Helvetica", usage: "All text", weight: "400, 700" }],
          tagline: "Share your story",
          description: "Creative content platform",
          keywords: ["social", "creative", "visual"],
        },
        linkedin: {
          logo: { url: "linkedin-logo.png", found: true },
          colors: [
            { name: "Primary", hex: "#0369a1", usage: "Professional blue" },
            { name: "Background", hex: "#f8fafc", usage: "Clean background" },
          ],
          fonts: [{ name: "Arial", usage: "Corporate", weight: "400, 600" }],
          tagline: "Professional networking",
          description: "B2B platform for professionals",
          keywords: ["business", "professional", "networking"],
        },
        facebook: {
          logo: { url: "fb-page-logo.png", found: true },
          colors: [
            { name: "Primary", hex: "#3b5998", usage: "Facebook blue" },
            { name: "Accent", hex: "#f97316", usage: "Call to action" },
          ],
          fonts: [{ name: "Tahoma", usage: "Standard", weight: "400, 700" }],
          tagline: "Connect with friends",
          description: "Social media platform",
          keywords: ["social", "community", "connection"],
        },
      };

      setImportedData(mockData[importSource as keyof typeof mockData]);
      setSelectedImports(["logo", "colors", "fonts", "texts"]);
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
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-xl">Import Brand Assets</DialogTitle>
                <DialogDescription>
                  Import your brand assets from your website or social media profiles
                </DialogDescription>
              </DialogHeader>

              {/* Step 1: Source Selection and URL Input */}
              {importStep === 1 && (
                <div className="space-y-6 mt-6">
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
                          We'll extract your logo, colors, fonts, and brand information from your website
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
                          We'll import your profile picture, bio, and brand colors from your posts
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
                          We'll import your company logo, tagline, and brand colors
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
                          We'll import your page logo, about section, and brand colors
                        </p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              )}

              {/* Step 2: Preview and Selection */}
              {importStep === 2 && importedData && (
                <div className="space-y-4 mt-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900">
                      We found the following brand assets. Select which ones you'd like to import:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Logo Tile */}
                    {importedData.logo && (
                      <div
                        onClick={() => toggleImportItem("logo")}
                        className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                          selectedImports.includes("logo")
                            ? "border-blue-600 bg-blue-50 shadow-md"
                            : "border-gray-200 hover:border-blue-400 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                              <ImageIcon className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Brand Logo</p>
                              <p className="text-xs text-gray-500">Primary logo detected</p>
                            </div>
                          </div>
                          <Checkbox
                            checked={selectedImports.includes("logo")}
                            onCheckedChange={() => toggleImportItem("logo")}
                          />
                        </div>
                        <div className="w-full h-32 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                            <p className="text-xs text-gray-500">Logo preview</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Colors Tile */}
                    {importedData.colors && importedData.colors.length > 0 && (
                      <div
                        onClick={() => toggleImportItem("colors")}
                        className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                          selectedImports.includes("colors")
                            ? "border-blue-600 bg-blue-50 shadow-md"
                            : "border-gray-200 hover:border-blue-400 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                              <Palette className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Color Palette</p>
                              <p className="text-xs text-gray-500">
                                {importedData.colors.length} colors detected
                              </p>
                            </div>
                          </div>
                          <Checkbox
                            checked={selectedImports.includes("colors")}
                            onCheckedChange={() => toggleImportItem("colors")}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {importedData.colors.map((color: any, idx: number) => (
                            <div key={idx} className="space-y-1">
                              <div
                                className="w-full h-16 rounded-lg border-2 border-white shadow-sm"
                                style={{ backgroundColor: color.hex }}
                              />
                              <div className="text-center">
                                <p className="text-xs font-medium text-gray-700">{color.name}</p>
                                <p className="text-xs text-gray-500">{color.hex}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Fonts Tile */}
                    {importedData.fonts && importedData.fonts.length > 0 && (
                      <div
                        onClick={() => toggleImportItem("fonts")}
                        className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                          selectedImports.includes("fonts")
                            ? "border-blue-600 bg-blue-50 shadow-md"
                            : "border-gray-200 hover:border-blue-400 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center">
                              <FileText className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Typography</p>
                              <p className="text-xs text-gray-500">
                                {importedData.fonts.length} fonts detected
                              </p>
                            </div>
                          </div>
                          <Checkbox
                            checked={selectedImports.includes("fonts")}
                            onCheckedChange={() => toggleImportItem("fonts")}
                          />
                        </div>
                        <div className="space-y-3">
                          {importedData.fonts.map((font: any, idx: number) => (
                            <div key={idx} className="bg-white rounded-lg p-3 border border-gray-200">
                              <p className="font-semibold text-gray-900 mb-1">{font.name}</p>
                              <div className="flex items-center gap-2 text-xs text-gray-600">
                                <span>{font.usage}</span>
                                <span>•</span>
                                <span>Weights: {font.weight}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Brand Texts Tile */}
                    {importedData.tagline && (
                      <div
                        onClick={() => toggleImportItem("texts")}
                        className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                          selectedImports.includes("texts")
                            ? "border-blue-600 bg-blue-50 shadow-md"
                            : "border-gray-200 hover:border-blue-400 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                              <FileText className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Brand Information</p>
                              <p className="text-xs text-gray-500">Tagline, description & keywords</p>
                            </div>
                          </div>
                          <Checkbox
                            checked={selectedImports.includes("texts")}
                            onCheckedChange={() => toggleImportItem("texts")}
                          />
                        </div>
                        <div className="space-y-3 bg-white rounded-lg p-4 border border-gray-200">
                          <div>
                            <p className="text-xs font-medium text-gray-500 mb-1">Tagline</p>
                            <p className="text-sm text-gray-900">{importedData.tagline}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-500 mb-1">Description</p>
                            <p className="text-sm text-gray-900">{importedData.description}</p>
                          </div>
                          {importedData.keywords && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 mb-1">Keywords</p>
                              <div className="flex flex-wrap gap-1">
                                {importedData.keywords.map((keyword: string, idx: number) => (
                                  <span
                                    key={idx}
                                    className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700"
                                  >
                                    {keyword}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: Success */}
              {importStep === 3 && (
                <div className="py-12">
                  <div className="text-center">
                    <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                      <Check className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      Import Successful!
                    </h3>
                    <p className="text-sm text-gray-600 max-w-md mx-auto">
                      Your brand assets have been imported successfully. You can now review and edit
                      them in your Brand Kit.
                    </p>
                  </div>
                </div>
              )}

              <DialogFooter className="mt-8 border-t pt-6">
                {importStep === 1 && (
                  <div className="flex justify-end gap-3 w-full">
                    <Button variant="outline" onClick={() => setIsImportModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleFetchBrandData} disabled={!importUrl || isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          Preview Assets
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
                          Import {selectedImports.length} Assets
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {importStep === 3 && (
                  <div className="flex justify-end w-full">
                    <Button onClick={resetImportModal}>Continue to Brand Kit</Button>
                  </div>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button>Save Changes</Button>
        </div>
      </div>

      {/* Logo Upload with Preview */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-5">Brand Logo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">Primary Logo</label>
            {uploadedLogo ? (
              <div className="relative border-2 border-gray-300 rounded-xl p-6 bg-gray-50">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => setUploadedLogo(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="flex items-center justify-center h-32">
                  <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <p className="text-sm text-gray-700 font-medium mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">SVG, PNG, JPG (max. 2MB)</p>
              </div>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">
              Secondary Logo <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            {uploadedSecondaryLogo ? (
              <div className="relative border-2 border-gray-300 rounded-xl p-6 bg-gray-50">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => setUploadedSecondaryLogo(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="flex items-center justify-center h-32">
                  <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <p className="text-sm text-gray-700 font-medium mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">SVG, PNG, JPG (max. 2MB)</p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Color Palette - Collapsible */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Color Palette</h3>
            <p className="text-sm text-gray-600">Define your brand colors</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setColorPaletteExpanded(!colorPaletteExpanded)}
            >
              {colorPaletteExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsAddColorModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Color
            </Button>
          </div>
        </div>

        {/* Collapsed View - Single Row */}
        {!colorPaletteExpanded && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {colors.map((color, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setColorPaletteExpanded(true)}
              >
                <div
                  className="w-20 h-20 rounded-xl border-2 border-white shadow-md"
                  style={{ backgroundColor: color.hex }}
                />
                <p className="text-xs font-medium text-gray-700 mt-2 text-center">
                  {color.name}
                </p>
                <p className="text-xs text-gray-500 text-center">{color.hex}</p>
              </div>
            ))}
          </div>
        )}

        {/* Expanded View - Full Details */}
        {colorPaletteExpanded && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {colors.map((color, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-14 h-14 rounded-lg border-2 border-white shadow-sm"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{color.name}</p>
                      <p className="text-sm text-gray-600">{color.hex}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" />
                  </Button>
                </div>
                <p className="text-xs text-gray-600 bg-gray-50 rounded-lg p-2">{color.usage}</p>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Typography */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Typography</h3>
            <p className="text-sm text-gray-600">Define your brand fonts</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setIsAddFontModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Font
          </Button>
        </div>
        <div className="space-y-3">
          {fonts.map((font, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-lg mb-2">{font.name}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-2">
                      <span className="text-gray-400">Usage:</span>
                      <span>{font.usage}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-gray-400">Weights:</span>
                      <span>{font.weight}</span>
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Brand Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-5">Brand Information</h3>
        <div className="space-y-5">
          <div>
            <Label htmlFor="tagline" className="text-sm font-medium text-gray-700 mb-2">
              Tagline
            </Label>
            <Input
              id="tagline"
              placeholder="e.g., Innovation through technology"
              defaultValue=""
              className="mt-2"
            />
            <p className="text-xs text-gray-500 mt-1">A short, memorable phrase that captures your brand essence</p>
          </div>

          <div>
            <Label htmlFor="brand-description" className="text-sm font-medium text-gray-700 mb-2">
              Brand Description
            </Label>
            <Textarea
              id="brand-description"
              placeholder="Describe what your brand represents, your mission, and what makes you unique..."
              rows={4}
              defaultValue=""
              className="mt-2"
            />
            <p className="text-xs text-gray-500 mt-1">This helps AI understand your brand personality for content creation</p>
          </div>

          <div>
            <Label htmlFor="keywords" className="text-sm font-medium text-gray-700 mb-2">
              Brand Keywords
            </Label>
            <Input
              id="keywords"
              placeholder="e.g., innovative, reliable, growth-focused, customer-centric"
              defaultValue=""
              className="mt-2"
            />
            <p className="text-xs text-gray-500 mt-1">Separate keywords with commas. These help define your brand voice.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="target-audience" className="text-sm font-medium text-gray-700 mb-2">
                Target Audience
              </Label>
              <Input
                id="target-audience"
                placeholder="e.g., Marketing professionals, 25-45"
                defaultValue=""
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="industry" className="text-sm font-medium text-gray-700 mb-2">
                Industry
              </Label>
              <Input
                id="industry"
                placeholder="e.g., B2B SaaS, Marketing Technology"
                defaultValue=""
                className="mt-2"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Theme Style */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <Palette className="w-5 h-5 text-gray-700" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Theme Style</h3>
              <p className="text-sm text-gray-600">Choose a visual style for your brand</p>
            </div>
          </div>
          <Dialog open={isThemeModalOpen} onOpenChange={setIsThemeModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Edit3 className="w-4 h-4 mr-2" />
                Change Theme
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Choose Your Theme Style</DialogTitle>
                <DialogDescription>
                  Select a theme that matches your brand personality. Each theme includes sample
                  templates and guidelines.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {themeOptions.map((theme) => (
                  <div
                    key={theme.id}
                    onClick={() => handleThemeSelect(theme.id)}
                    className={`cursor-pointer rounded-xl border-2 p-6 transition-all ${
                      selectedTheme === theme.id
                        ? "border-blue-600 bg-blue-50 shadow-lg"
                        : "border-gray-200 hover:border-blue-400 hover:shadow-md"
                    }`}
                  >
                    <div className="relative mb-4">
                      <div className={`w-full h-32 rounded-lg ${theme.preview}`} />
                      {selectedTheme === theme.id && (
                        <div className="absolute top-2 right-2">
                          <div className="bg-white rounded-full p-1 shadow-lg">
                            <CheckCircle2 className="w-6 h-6 text-blue-600" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-1">{theme.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{theme.description}</p>
                      <p className="text-xs text-gray-500 mb-2">
                        <span className="font-medium">Best for:</span> {theme.bestFor}
                      </p>
                    </div>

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

        <div className="border-2 border-gray-200 rounded-xl p-6 bg-gradient-to-br from-gray-50 to-white hover:shadow-md transition-shadow">
          <div className="flex items-center gap-6">
            <div className={`w-32 h-32 rounded-xl ${currentTheme.preview} flex-shrink-0 shadow-lg`} />
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{currentTheme.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{currentTheme.description}</p>
              <div className="flex flex-wrap gap-2">
                {currentTheme.features.slice(0, 4).map((feature, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Add Color Modal */}
      <Dialog open={isAddColorModalOpen} onOpenChange={setIsAddColorModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Color</DialogTitle>
            <DialogDescription>
              Add a new color to your brand palette
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-6">
            <div>
              <Label htmlFor="color-name">Color Name</Label>
              <Input
                id="color-name"
                placeholder="e.g., Primary"
                value={newColor.name}
                onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="color-hex">Hex Code</Label>
              <Input
                id="color-hex"
                placeholder="e.g., #2563eb"
                value={newColor.hex}
                onChange={(e) => setNewColor({ ...newColor, hex: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="color-usage">Usage</Label>
              <Input
                id="color-usage"
                placeholder="e.g., Buttons, links, CTAs"
                value={newColor.usage}
                onChange={(e) => setNewColor({ ...newColor, usage: e.target.value })}
                className="mt-2"
              />
            </div>
          </div>
          <DialogFooter className="mt-8 border-t pt-6">
            <div className="flex justify-end gap-3 w-full">
              <Button variant="outline" onClick={() => setIsAddColorModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setColors([...colors, newColor]);
                setIsAddColorModalOpen(false);
              }}>
                Add Color
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Font Modal */}
      <Dialog open={isAddFontModalOpen} onOpenChange={setIsAddFontModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Font</DialogTitle>
            <DialogDescription>
              Add a new font to your brand typography
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-6">
            <div>
              <Label htmlFor="font-name">Font Name</Label>
              <Input
                id="font-name"
                placeholder="e.g., Inter"
                value={newFont.name}
                onChange={(e) => setNewFont({ ...newFont, name: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="font-usage">Usage</Label>
              <Input
                id="font-usage"
                placeholder="e.g., Headings & UI"
                value={newFont.usage}
                onChange={(e) => setNewFont({ ...newFont, usage: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="font-weight">Weights</Label>
              <Input
                id="font-weight"
                placeholder="e.g., 600, 700"
                value={newFont.weight}
                onChange={(e) => setNewFont({ ...newFont, weight: e.target.value })}
                className="mt-2"
              />
            </div>
          </div>
          <DialogFooter className="mt-8 border-t pt-6">
            <div className="flex justify-end gap-3 w-full">
              <Button variant="outline" onClick={() => setIsAddFontModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setFonts([...fonts, newFont]);
                setIsAddFontModalOpen(false);
              }}>
                Add Font
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Logo Modal */}
      <Dialog open={isUploadLogoModalOpen} onOpenChange={setIsUploadLogoModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upload Brand Logo</DialogTitle>
            <DialogDescription>
              Upload your brand logo
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-6">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                <Upload className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <p className="text-sm text-gray-700 font-medium mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG (max. 2MB)</p>
            </div>
          </div>
          <DialogFooter className="mt-8 border-t pt-6">
            <div className="flex justify-end gap-3 w-full">
              <Button variant="outline" onClick={() => setIsUploadLogoModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // Add logic to handle logo upload
                setIsUploadLogoModalOpen(false);
              }}>
                Upload Logo
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}