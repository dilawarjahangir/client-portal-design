import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Checkbox } from "../components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  Plus,
  Megaphone,
  Calendar,
  Package,
  Sparkles,
  CheckCircle2,
  Circle,
  Link as LinkIcon,
  X,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  MessageCircle,
  Check,
  Clock,
  Target,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { useState } from "react";
import { useSnackbar } from "notistack";
import { motion, AnimatePresence } from "motion/react";

interface Campaign {
  id: number;
  title: string;
  description: string;
  template: string;
  status: "active" | "draft" | "scheduled";
  createdAt: string;
}

interface CampaignLink {
  label: string;
  url: string;
  description: string;
}

interface PreviewItem {
  id: number;
  title: string;
  description: string;
  style: string;
  preview: string;
  image: string;
}

interface Platform {
  id: string;
  name: string;
  icon: any;
  integrated: boolean;
  color: string;
}

export function Campaigns() {
  const { enqueueSnackbar } = useSnackbar();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  // Form data
  const [campaignData, setCampaignData] = useState("");
  const [socialMediaPosts, setSocialMediaPosts] = useState(true);
  const [botKnowledge, setBotKnowledge] = useState(false);
  const [links, setLinks] = useState<CampaignLink[]>([]);
  const [newLink, setNewLink] = useState({ label: "", url: "", description: "" });
  const [selectedMedia, setSelectedMedia] = useState<number[]>([]);

  // Preview selection
  const [isLoadingPreviews, setIsLoadingPreviews] = useState(false);
  const [previews, setPreviews] = useState<PreviewItem[]>([]);
  const [selectedPreview, setSelectedPreview] = useState<number | null>(null);
  const [enrichCount, setEnrichCount] = useState(0);

  // Schedule details
  const [frequency, setFrequency] = useState("2");
  const [frequencyUnit, setFrequencyUnit] = useState("week");
  const [startDate, setStartDate] = useState("2026-03-10");
  const [endDate, setEndDate] = useState("2026-04-10");
  const [targetBased, setTargetBased] = useState(false);
  const [targetGoal, setTargetGoal] = useState("10,000 views");

  // Platform selection
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  // Sample media from content library
  const availableMedia = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      image:
        "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "product",
    },
    {
      id: 2,
      name: "Organic Cotton T-Shirt",
      image:
        "https://images.unsplash.com/photo-1759572095329-1dcf9522762b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjB0c2hpcnQlMjBhcHBhcmVsJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzI2MzI2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "product",
    },
    {
      id: 3,
      name: "Spring Campaign Hero",
      image:
        "https://images.unsplash.com/photo-1721481572331-be502b84ef1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGhlcm98ZW58MXx8fHwxNzcyNjMyNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "media",
    },
    {
      id: 4,
      name: "Team Photo 2026",
      image:
        "https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwcGhvdG8lMjBvZmZpY2V8ZW58MXx8fHwxNzcyNjMyNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "media",
    },
    {
      id: 5,
      name: "Office Workspace",
      image:
        "https://images.unsplash.com/photo-1622131815452-cc00d8d89f02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3b3Jrc3BhY2UlMjBtb2Rlcm4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzI2MDgwNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "media",
    },
    {
      id: 6,
      name: "Annual Conference 2026",
      image:
        "https://images.unsplash.com/photo-1769667693219-4d8e44b6a3b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwZXZlbnQlMjBjb25mZXJlbmNlfGVufDF8fHx8MTc3MjYzMjY5NXww&ixlib=rb-4.1.0&q=80&w=1080",
      type: "media",
    },
  ];

  const templates = [
    {
      id: "product-marketing",
      name: "Product Marketing",
      description: "Launch a new product or promote an existing one",
      icon: Package,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "upcoming-event",
      name: "Upcoming Event",
      description: "Promote an event, conference, or webinar",
      icon: Calendar,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "brand-awareness",
      name: "Brand Awareness",
      description: "Build brand recognition and reach new audiences",
      icon: Megaphone,
      color: "from-pink-500 to-pink-600",
    },
    {
      id: "custom",
      name: "Custom Campaign",
      description: "Create a campaign from scratch with your own settings",
      icon: Sparkles,
      color: "from-gray-700 to-gray-800",
    },
  ];

  const platforms: Platform[] = [
    { id: "instagram", name: "Instagram", icon: Instagram, integrated: true, color: "bg-pink-500" },
    { id: "facebook", name: "Facebook", icon: Facebook, integrated: true, color: "bg-blue-600" },
    { id: "twitter", name: "Twitter", icon: Twitter, integrated: false, color: "bg-blue-400" },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, integrated: true, color: "bg-blue-700" },
    { id: "youtube", name: "YouTube", icon: Youtube, integrated: false, color: "bg-red-600" },
    { id: "email", name: "Email", icon: Mail, integrated: true, color: "bg-gray-700" },
  ];

  const getTemplateRequirements = (templateId: string) => {
    switch (templateId) {
      case "product-marketing":
        return {
          required: ["Product Name", "Target Audience", "Key Benefits"],
          optional: ["Launch Date", "Pricing", "Special Offers"],
        };
      case "upcoming-event":
        return {
          required: ["Event Title", "Event Date", "Event Location/Link"],
          optional: ["Publishing Frequency", "Registration Details", "Speakers"],
        };
      case "brand-awareness":
        return {
          required: ["Campaign Goal", "Target Audience", "Brand Message"],
          optional: ["Duration", "Key Hashtags", "Content Themes"],
        };
      case "custom":
        return {
          required: ["Campaign Title", "Campaign Objective"],
          optional: ["Target Channels", "Timeline", "Success Metrics"],
        };
      default:
        return { required: [], optional: [] };
    }
  };

  const checkRequirements = (text: string, requirements: string[]) => {
    const words = text.trim().split(/\s+/);
    const completedItems: { [key: string]: boolean } = {};

    requirements.forEach((req, index) => {
      const minWords = (index + 1) * 5;
      completedItems[req] = words.length >= minWords;
    });

    return completedItems;
  };

  const requirements = getTemplateRequirements(selectedTemplate);
  const checkedRequirements = checkRequirements(campaignData, requirements.required);

  const generatePreviews = (isEnrich: boolean = false) => {
    setIsLoadingPreviews(true);

    setTimeout(() => {
      const newPreviews: PreviewItem[] = [
        {
          id: previews.length + 1,
          title: "Energetic & Bold",
          description: "High-energy content with bold statements and strong CTAs",
          style: "bold",
          preview:
            "🚀 AMAZING NEWS! Our new product is here and it's GAME-CHANGING! Don't miss out on this incredible opportunity. Limited time offer - ACT NOW! 💥",
          image:
            "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        },
        {
          id: previews.length + 2,
          title: "Professional & Informative",
          description: "Clear, professional tone focusing on value and benefits",
          style: "professional",
          preview:
            "We're excited to announce the launch of our latest innovation. Designed with your needs in mind, this solution delivers exceptional value and performance. Learn more about how it can benefit you.",
          image:
            "https://images.unsplash.com/photo-1759572095329-1dcf9522762b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjB0c2hpcnQlMjBhcHBhcmVsJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzI2MzI2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
        },
        {
          id: previews.length + 3,
          title: "Conversational & Friendly",
          description: "Warm, approachable content that builds connection",
          style: "friendly",
          preview:
            "Hey there! 👋 We've been working on something special and can't wait to share it with you. It's designed to make your life easier and more enjoyable. Want to know more? Let's chat!",
          image:
            "https://images.unsplash.com/photo-1721481572331-be502b84ef1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGhlcm98ZW58MXx8fHwxNzcyNjMyNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        },
      ];

      if (isEnrich) {
        setPreviews([...previews, ...newPreviews]);
      } else {
        setPreviews(newPreviews);
      }
      setIsLoadingPreviews(false);
      setEnrichCount(enrichCount + 1);
    }, 1500);
  };

  const validateStep2 = () => {
    const allRequiredMet = requirements.required.every((req) => checkedRequirements[req]);

    if (!allRequiredMet) {
      enqueueSnackbar("Please complete all required fields", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return false;
    }

    if (campaignData.trim().length < 20) {
      enqueueSnackbar("Campaign details must be at least 20 characters", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return false;
    }

    return true;
  };

  const handleNext = () => {
    if (step === 2 && !validateStep2()) {
      return;
    }

    if (step === 2) {
      // Generate previews when moving from step 2 to step 3
      generatePreviews();
    }

    setStep(step + 1);
  };

  const handleBack = () => {
    if (step === 3) {
      setPreviews([]);
      setSelectedPreview(null);
      setEnrichCount(0);
    }
    setStep(step - 1);
  };

  const handleSelectPreview = (id: number) => {
    setSelectedPreview(id);
    setTimeout(() => {
      setStep(4);
    }, 300);
  };

  const handleFinish = (enableNow: boolean) => {
    const newCampaign: Campaign = {
      id: campaigns.length + 1,
      title:
        selectedTemplate === "custom"
          ? campaignData.split("\n")[0].slice(0, 50)
          : templates.find((t) => t.id === selectedTemplate)?.name || "New Campaign",
      description: campaignData,
      template: selectedTemplate,
      status: enableNow ? "active" : "draft",
      createdAt: "Mar 4, 2026",
    };

    setCampaigns([...campaigns, newCampaign]);
    enqueueSnackbar(
      `Campaign ${enableNow ? "created and enabled" : "saved as draft"} successfully!`,
      {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      }
    );
    resetModal();
  };

  const handleSubmitForApproval = () => {
    const newCampaign: Campaign = {
      id: campaigns.length + 1,
      title:
        selectedTemplate === "custom"
          ? campaignData.split("\n")[0].slice(0, 50)
          : templates.find((t) => t.id === selectedTemplate)?.name || "New Campaign",
      description: campaignData,
      template: selectedTemplate,
      status: "draft",
      createdAt: "Mar 4, 2026",
    };

    setCampaigns([...campaigns, newCampaign]);
    enqueueSnackbar(
      `Campaign submitted for approval successfully!`,
      {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      }
    );
    resetModal();
  };

  const togglePlatform = (platformId: string) => {
    if (selectedPlatforms.includes(platformId)) {
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platformId));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platformId]);
    }
  };

  const resetModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setStep(1);
      setSelectedTemplate("");
      setCampaignData("");
      setSocialMediaPosts(true);
      setBotKnowledge(false);
      setLinks([]);
      setNewLink({ label: "", url: "", description: "" });
      setPreviews([]);
      setSelectedPreview(null);
      setEnrichCount(0);
      setSelectedPlatforms([]);
      setFrequency("2");
      setFrequencyUnit("week");
      setStartDate("2026-03-10");
      setEndDate("2026-04-10");
      setTargetBased(false);
      setTargetGoal("10,000 views");
    }, 300);
  };

  const addLink = () => {
    if (newLink.label && newLink.url) {
      setLinks([...links, newLink]);
      setNewLink({ label: "", url: "", description: "" });
      enqueueSnackbar("Link added successfully", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } else {
      enqueueSnackbar("Please fill in label and URL", {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  };

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index));
  };

  // Loading shimmer component
  const LoadingShimmer = () => (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="border-2 border-gray-200 rounded-xl p-6 animate-pulse"
        >
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
          <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-5/6 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-4/6"></div>
          <div className="h-20 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-lg mt-4 animate-shimmer"></div>
        </div>
      ))}
    </div>
  );

  const getStepTitle = () => {
    switch (step) {
      case 1:
        return "Choose a Campaign Template";
      case 2:
        return "Configure Your Campaign";
      case 3:
        return "Select Content Style";
      case 4:
        return "Campaign Schedule";
      case 5:
        return "Select Platforms";
      case 6:
        return "Review & Launch";
      default:
        return "";
    }
  };

  const getStepDescription = () => {
    switch (step) {
      case 1:
        return "Select a template that best fits your campaign goals";
      case 2:
        return "Fill in the details for your campaign";
      case 3:
        return "Choose the content style that resonates with your brand";
      case 4:
        return "Set up your campaign schedule and posting frequency";
      case 5:
        return "Choose where you want to publish your campaign";
      case 6:
        return "Review your campaign details and launch";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your marketing campaigns</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Campaign
        </Button>
      </div>

      {/* Empty State */}
      {campaigns.length === 0 && (
        <Card className="p-12">
          <div className="text-center max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <Megaphone className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No campaigns yet</h3>
            <p className="text-sm text-gray-600 mb-6">
              Get started by creating your first marketing campaign. Choose from templates or
              create a custom campaign.
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Campaign
            </Button>
          </div>
        </Card>
      )}

      {/* Campaigns Grid */}
      {campaigns.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                    templates.find((t) => t.id === campaign.template)?.color ||
                    "from-gray-500 to-gray-600"
                  } flex items-center justify-center`}
                >
                  {templates.find((t) => t.id === campaign.template)?.icon ? (
                    (() => {
                      const Icon = templates.find((t) => t.id === campaign.template)!.icon;
                      return <Icon className="w-6 h-6 text-white" />;
                    })()
                  ) : (
                    <Megaphone className="w-6 h-6 text-white" />
                  )}
                </div>
                <StatusBadge status={campaign.status}>
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </StatusBadge>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                {campaign.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span>Created {campaign.createdAt}</span>
                <span className="capitalize">{campaign.template.replace("-", " ")}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  View
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Campaign Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="w-[80vw] max-w-[1400px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            {/* Step Indicators */}
            <div className="flex items-center justify-between mb-6">
              {[
                { num: 1, label: "Template" },
                { num: 2, label: "Configure" },
                { num: 3, label: "Style" },
                { num: 4, label: "Schedule" },
                { num: 5, label: "Platforms" },
                { num: 6, label: "Review" },
              ].map((s, idx) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                        s.num < step
                          ? "bg-green-600 text-white"
                          : s.num === step
                          ? "bg-blue-600 text-white ring-4 ring-blue-100"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {s.num < step ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                    </div>
                    <span
                      className={`text-xs mt-2 font-medium ${
                        s.num === step ? "text-blue-600" : "text-gray-500"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {idx < 5 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 transition-all ${
                        s.num < step ? "bg-green-600" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>{getStepTitle()}</DialogTitle>
                <DialogDescription>{getStepDescription()}</DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {/* Step 1: Template Selection */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4"
              >
                {templates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <div
                      key={template.id}
                      onClick={() => {
                        setSelectedTemplate(template.id);
                        setStep(2);
                      }}
                      className="cursor-pointer border-2 border-gray-200 hover:border-blue-500 rounded-xl p-6 transition-all group"
                    >
                      <div
                        className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
                      <p className="text-sm text-gray-600">{template.description}</p>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* Step 2: Campaign Configuration */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 mt-4"
              >
                <div>
                  <Label htmlFor="campaign-data">
                    Campaign Details *
                    <span className="text-xs text-gray-500 ml-2 font-normal">
                      (Describe your campaign in detail)
                    </span>
                  </Label>
                  <Textarea
                    id="campaign-data"
                    value={campaignData}
                    onChange={(e) => setCampaignData(e.target.value)}
                    placeholder={
                      selectedTemplate === "upcoming-event"
                        ? "Example: Our annual tech conference is happening on May 15th, 2026. We want to create weekly social media posts leading up to the event. The event will feature 20+ speakers covering AI, cloud computing, and cybersecurity..."
                        : selectedTemplate === "product-marketing"
                        ? "Example: We're launching our new Premium Wireless Headphones. Target audience is tech professionals aged 25-45. Key benefits include 30-hour battery life, active noise cancellation, and premium sound quality..."
                        : "Describe your campaign goals, target audience, key messages, timeline, and any other important details..."
                    }
                    rows={8}
                    className="mt-2"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {campaignData.length} characters • Keep typing to complete all requirements
                  </p>
                </div>

                {/* Live Requirements Checklist */}
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">
                    Requirements Checklist
                  </h4>
                  <div className="space-y-2">
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-600 mb-2">Required:</p>
                      {requirements.required.map((req) => (
                        <div key={req} className="flex items-center gap-2 mb-1">
                          {checkedRequirements[req] ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <Circle className="w-4 h-4 text-gray-400" />
                          )}
                          <span
                            className={`text-sm ${
                              checkedRequirements[req] ? "text-green-700" : "text-gray-600"
                            }`}
                          >
                            {req}
                          </span>
                        </div>
                      ))}
                    </div>
                    {requirements.optional.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-gray-600 mb-2">Optional:</p>
                        {requirements.optional.map((req) => (
                          <div key={req} className="flex items-center gap-2 mb-1">
                            <Circle className="w-4 h-4 text-gray-300" />
                            <span className="text-sm text-gray-500">{req}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Options */}
                {selectedTemplate !== "custom" && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-gray-900">Additional Options</h4>

                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="social-posts"
                        checked={socialMediaPosts}
                        onCheckedChange={(checked) => setSocialMediaPosts(checked as boolean)}
                      />
                      <div className="flex-1">
                        <Label htmlFor="social-posts" className="cursor-pointer">
                          Generate Social Media Posts
                        </Label>
                        <p className="text-xs text-gray-500 mt-1">
                          Create posts for Facebook, Instagram, Twitter, and LinkedIn
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="bot-knowledge"
                        checked={botKnowledge}
                        onCheckedChange={(checked) => setBotKnowledge(checked as boolean)}
                      />
                      <div className="flex-1">
                        <Label htmlFor="bot-knowledge" className="cursor-pointer">
                          Add to Bot Knowledge Base
                        </Label>
                        <p className="text-xs text-gray-500 mt-1">
                          Allow your chatbot to answer questions about this campaign
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Links Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-900">Campaign Links</h4>
                    <p className="text-xs text-gray-500">Optional</p>
                  </div>

                  {links.length > 0 && (
                    <div className="space-y-2">
                      {links.map((link, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-3 bg-white">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <LinkIcon className="w-4 h-4 text-blue-600" />
                                <span className="font-medium text-sm text-gray-900">
                                  {link.label}
                                </span>
                              </div>
                              <p className="text-xs text-blue-600 mb-1 break-all">{link.url}</p>
                              {link.description && (
                                <p className="text-xs text-gray-500">{link.description}</p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => removeLink(index)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border border-dashed border-gray-300 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="link-label" className="text-xs">
                          Link Label
                        </Label>
                        <Input
                          id="link-label"
                          placeholder="e.g., Registration Page"
                          value={newLink.label}
                          onChange={(e) => setNewLink({ ...newLink, label: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="link-url" className="text-xs">
                          URL
                        </Label>
                        <Input
                          id="link-url"
                          placeholder="https://..."
                          value={newLink.url}
                          onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="link-description" className="text-xs">
                        Usage Description (Optional)
                      </Label>
                      <Input
                        id="link-description"
                        placeholder="How should this link be used in the campaign?"
                        value={newLink.description}
                        onChange={(e) =>
                          setNewLink({ ...newLink, description: e.target.value })
                        }
                        className="mt-1"
                      />
                    </div>
                    <Button variant="outline" size="sm" onClick={addLink} className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Link
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Preview Selection */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-4 space-y-4"
              >
                {isLoadingPreviews ? (
                  <LoadingShimmer />
                ) : (
                  <>
                    {previews.map((preview) => (
                      <motion.div
                        key={preview.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className={`border-2 rounded-xl overflow-hidden cursor-pointer transition-all ${
                          selectedPreview === preview.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => setSelectedPreview(preview.id)}
                      >
                        {/* Preview Image */}
                        <div className="relative h-48 bg-gray-100 overflow-hidden">
                          <img
                            src={preview.image}
                            alt={preview.title}
                            className="w-full h-full object-cover"
                          />
                          {selectedPreview === preview.id && (
                            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                              <Check className="w-5 h-5 text-white" />
                            </div>
                          )}
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">{preview.title}</h4>
                              <p className="text-xs text-gray-600">{preview.description}</p>
                            </div>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-lg p-4 text-sm text-gray-700">
                            {preview.preview}
                          </div>
                          {selectedPreview === preview.id && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="mt-3"
                            >
                              <Button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectPreview(preview.id);
                                }}
                                className="w-full"
                              >
                                Select This Style
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Button>
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    ))}

                    {enrichCount < 3 && (
                      <Button
                        variant="outline"
                        onClick={() => generatePreviews(true)}
                        className="w-full"
                        disabled={isLoadingPreviews}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Further Enrich - Show 3 More Options
                      </Button>
                    )}
                  </>
                )}
              </motion.div>
            )}

            {/* Step 4: Campaign Schedule */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-4 space-y-6"
              >
                {/* AI Summary */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Campaign Summary</h4>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        This campaign will run for approximately{" "}
                        <strong>{frequency} posts per {frequencyUnit}</strong>, starting from{" "}
                        <strong>{new Date(startDate).toLocaleDateString()}</strong> until{" "}
                        <strong>{new Date(endDate).toLocaleDateString()}</strong>. The content
                        will be published across your selected social media platforms with a{" "}
                        {previews.find((p) => p.id === selectedPreview)?.title.toLowerCase() || "professional"} tone.
                        {targetBased && ` The campaign will automatically stop when ${targetGoal}.`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Schedule Details Table */}
                <Card className="overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                    <h4 className="font-semibold text-gray-900">Schedule Configuration</h4>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="frequency">Posting Frequency</Label>
                        <div className="flex gap-2 mt-2">
                          <Input
                            id="frequency"
                            type="number"
                            value={frequency}
                            onChange={(e) => setFrequency(e.target.value)}
                            className="w-20"
                            min="1"
                          />
                          <select
                            value={frequencyUnit}
                            onChange={(e) => setFrequencyUnit(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                          >
                            <option value="day">per Day</option>
                            <option value="week">per Week</option>
                            <option value="month">per Month</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="start-date">Start Date</Label>
                        <div className="flex items-center gap-2 mt-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <Input
                            id="start-date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="end-date">End Date</Label>
                        <div className="flex items-center gap-2 mt-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <Input
                            id="end-date"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Checkbox
                            id="target-based"
                            checked={targetBased}
                            onCheckedChange={(checked) => setTargetBased(checked as boolean)}
                          />
                          <Label htmlFor="target-based" className="cursor-pointer">
                            Target-Based Stop
                          </Label>
                        </div>
                        {targetBased && (
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-gray-500" />
                            <Input
                              placeholder="e.g., 10,000 views"
                              value={targetGoal}
                              onChange={(e) => setTargetGoal(e.target.value)}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Stats Preview */}
                <div className="grid grid-cols-3 gap-4">
                  <Card className="p-4 text-center">
                    <p className="text-xs text-gray-600 mb-1">Total Posts</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {Math.ceil(
                        (new Date(endDate).getTime() - new Date(startDate).getTime()) /
                          (1000 * 60 * 60 * 24 *
                            (frequencyUnit === "day"
                              ? 1
                              : frequencyUnit === "week"
                              ? 7
                              : 30)) *
                          parseInt(frequency)
                      )}
                    </p>
                  </Card>
                  <Card className="p-4 text-center">
                    <p className="text-xs text-gray-600 mb-1">Duration</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {Math.ceil(
                        (new Date(endDate).getTime() - new Date(startDate).getTime()) /
                          (1000 * 60 * 60 * 24)
                      )}{" "}
                      days
                    </p>
                  </Card>
                  <Card className="p-4 text-center">
                    <p className="text-xs text-gray-600 mb-1">Style</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {previews.find((p) => p.id === selectedPreview)?.title || "Selected"}
                    </p>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Step 5: Platform Selection */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-4"
              >
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {platforms.map((platform) => {
                    const Icon = platform.icon;
                    const isSelected = selectedPlatforms.includes(platform.id);
                    const isDisabled = !platform.integrated;

                    return (
                      <motion.div
                        key={platform.id}
                        whileHover={!isDisabled ? { scale: 1.02 } : {}}
                        whileTap={!isDisabled ? { scale: 0.98 } : {}}
                        onClick={() => !isDisabled && togglePlatform(platform.id)}
                        className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                          isDisabled
                            ? "border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed"
                            : isSelected
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div
                            className={`w-10 h-10 rounded-lg ${platform.color} flex items-center justify-center`}
                          >
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          {!isDisabled && isSelected && (
                            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">{platform.name}</h4>
                        <p className="text-xs text-gray-600">
                          {isDisabled ? "Not integrated" : "Ready to publish"}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                {selectedPlatforms.length === 0 && (
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      Please select at least one platform to continue.
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 6: Review & Launch */}
            {step === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-4 space-y-6"
              >
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Your campaign is ready!
                  </h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Review your campaign settings and choose whether to enable it immediately or
                    save it as a draft for later.
                  </p>
                </div>

                <Card className="p-6 bg-gray-50">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Template:</span>
                      <span className="text-sm text-gray-900">
                        {templates.find((t) => t.id === selectedTemplate)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Content Style:</span>
                      <span className="text-sm text-gray-900">
                        {previews.find((p) => p.id === selectedPreview)?.title}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Frequency:</span>
                      <span className="text-sm text-gray-900">
                        {frequency} per {frequencyUnit}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Duration:</span>
                      <span className="text-sm text-gray-900">
                        {new Date(startDate).toLocaleDateString()} -{" "}
                        {new Date(endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Platforms:</span>
                      <span className="text-sm text-gray-900">
                        {selectedPlatforms.length} selected
                      </span>
                    </div>
                  </div>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => handleFinish(false)}
                    className="w-full"
                  >
                    Save as Draft
                  </Button>
                  <Button 
                    variant="outline"
                    size="lg" 
                    onClick={() => handleSubmitForApproval()} 
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    Submit for Approval
                  </Button>
                </div>
                <Button size="lg" onClick={() => handleFinish(true)} className="w-full">
                  Enable Campaign Now
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <DialogFooter className="mt-6">
            {step > 1 && step < 6 && (
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <Button variant="outline" onClick={resetModal}>
              Cancel
            </Button>
            {step > 1 && step < 6 && step !== 3 && (
              <Button
                onClick={handleNext}
                disabled={
                  (step === 5 && selectedPlatforms.length === 0) || isLoadingPreviews
                }
              >
                {step === 5 ? "Review" : "Continue"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
          background-size: 1000px 100%;
        }
      `}</style>
    </div>
  );
}