import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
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
  Plus,
  Search,
  Filter,
  Upload,
  FileText,
  Image as ImageIcon,
  Package,
  Tag,
  Grid3x3,
  List,
  MoreVertical,
  Edit3,
  Trash2,
  X,
  Check,
  Folder,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function ContentLibrary() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<number>(0);
  const [uploadStep, setUploadStep] = useState(1);
  const [contentType, setContentType] = useState<"product" | "content">("content");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCreateCollectionOpen, setIsCreateCollectionOpen] = useState(false);
  const [selectedForCollection, setSelectedForCollection] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Combined content items - products and general content
  const contentItems = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      description: "High-quality noise-canceling headphones with 30-hour battery life",
      price: "$299.99",
      category: "Products",
      type: "product",
      image: "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["electronics", "audio", "premium"],
      date: "Mar 2, 2026",
    },
    {
      id: 2,
      name: "Organic Cotton T-Shirt",
      description: "Sustainable, eco-friendly cotton t-shirt available in 5 colors",
      price: "$34.99",
      category: "Products",
      type: "product",
      image: "https://images.unsplash.com/photo-1759572095329-1dcf9522762b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjB0c2hpcnQlMjBhcHBhcmVsJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzI2MzI2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["clothing", "sustainable", "casual"],
      date: "Mar 1, 2026",
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      description: "Track your fitness goals with advanced health monitoring features",
      price: "$199.99",
      category: "Products",
      type: "product",
      image: "https://images.unsplash.com/photo-1745256375848-1d599594635d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGZpdG5lc3MlMjB3YXRjaCUyMHdlYXJhYmxlfGVufDF8fHx8MTc3MjUzNzIxNHww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["fitness", "technology", "health"],
      date: "Feb 28, 2026",
    },
    {
      id: 4,
      name: "Artisan Coffee Beans",
      description: "Single-origin premium coffee beans, freshly roasted",
      price: "$18.99",
      category: "Products",
      type: "product",
      image: "https://images.unsplash.com/photo-1596253420615-f54837f5141f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMGFydGlzYW4lMjByb2FzdGVkfGVufDF8fHx8MTc3MjYzMjY5NHww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["coffee", "organic", "premium"],
      date: "Feb 27, 2026",
    },
    {
      id: 5,
      name: "Spring Campaign Hero",
      description: "Main hero image for spring marketing campaign showcasing new collection",
      category: "Marketing",
      type: "content",
      image: "https://images.unsplash.com/photo-1721481572331-be502b84ef1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGhlcm98ZW58MXx8fHwxNzcyNjMyNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["campaign", "spring", "hero"],
      date: "Mar 1, 2026",
    },
    {
      id: 6,
      name: "Team Photo 2026",
      description: "Company team photo for about page and press materials",
      category: "Company",
      type: "content",
      image: "https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwcGhvdG8lMjBvZmZpY2V8ZW58MXx8fHwxNzcyNjMyNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["team", "about", "company"],
      date: "Feb 25, 2026",
    },
    {
      id: 7,
      name: "Annual Conference 2026",
      description: "Photos from our annual company conference and networking event",
      category: "Events",
      type: "content",
      image: "https://images.unsplash.com/photo-1769667693219-4d8e44b6a3b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwZXZlbnQlMjBjb25mZXJlbmNlfGVufDF8fHx8MTc3MjYzMjY5NXww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["events", "conference", "networking"],
      date: "Feb 20, 2026",
    },
    {
      id: 8,
      name: "Office Workspace",
      description: "Modern office interior photos for career page and social media",
      category: "Company",
      type: "content",
      image: "https://images.unsplash.com/photo-1622131815452-cc00d8d89f02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3b3Jrc3BhY2UlMjBtb2Rlcm4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzI2MDgwNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["office", "workspace", "corporate"],
      date: "Feb 18, 2026",
    },
  ];

  const tagCollections = [
    {
      id: 1,
      name: "Office Images",
      description: "Photos of our office space, workstations, and meeting rooms",
      itemCount: 24,
      tags: ["office", "workspace", "corporate"],
      createdAt: "Feb 15, 2026",
    },
    {
      id: 2,
      name: "Event Photos",
      description: "Images from company events, conferences, and team activities",
      itemCount: 156,
      tags: ["events", "team", "conferences"],
      createdAt: "Feb 10, 2026",
    },
    {
      id: 3,
      name: "Customer Stories",
      description: "Testimonial photos and customer success story images",
      itemCount: 48,
      tags: ["customers", "testimonials", "success"],
      createdAt: "Feb 5, 2026",
    },
    {
      id: 4,
      name: "Product Photography",
      description: "High-resolution product shots on white background",
      itemCount: 92,
      tags: ["products", "photography", "ecommerce"],
      createdAt: "Jan 28, 2026",
    },
  ];

  const resetUploadModal = () => {
    setIsUploadModalOpen(false);
    setTimeout(() => {
      setUploadStep(1);
      setSelectedFiles(0);
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Content Library</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage products, media assets, and content collections
          </p>
        </div>
        <div className="flex gap-3">
          <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Content
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Content</DialogTitle>
                <DialogDescription>
                  Upload products, event photos, marketing materials, and more
                </DialogDescription>
              </DialogHeader>

              {/* Content Type Selection */}
              {uploadStep === 1 && (
                <div className="space-y-5 mt-4">
                  <div>
                    <Label>What type of content are you adding?</Label>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div
                        onClick={() => {
                          setContentType("product");
                          setUploadStep(2);
                        }}
                        className="cursor-pointer border-2 border-gray-200 hover:border-blue-500 rounded-xl p-6 text-center transition-all group"
                      >
                        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                          <Package className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">Product</h4>
                        <p className="text-xs text-gray-600">
                          Items you sell with pricing info
                        </p>
                      </div>
                      <div
                        onClick={() => {
                          setContentType("content");
                          setUploadStep(2);
                        }}
                        className="cursor-pointer border-2 border-gray-200 hover:border-blue-500 rounded-xl p-6 text-center transition-all group"
                      >
                        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                          <ImageIcon className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">Media Content</h4>
                        <p className="text-xs text-gray-600">
                          Event photos, marketing images, etc.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Product Upload Form */}
              {uploadStep === 2 && contentType === "product" && (
                <div className="space-y-5 mt-4">
                  <div>
                    <Label htmlFor="product-name">Product Name</Label>
                    <Input id="product-name" placeholder="e.g., Premium Wireless Headphones" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="product-description">Description</Label>
                    <Textarea
                      id="product-description"
                      placeholder="Describe the product features, benefits, and unique selling points..."
                      rows={3}
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="product-price">Price</Label>
                      <Input id="product-price" placeholder="$99.99" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="product-category">Category</Label>
                      <Input id="product-category" placeholder="e.g., Electronics" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="product-tags">Tags</Label>
                    <Input
                      id="product-tags"
                      placeholder="Separate tags with commas (e.g., electronics, premium, wireless)"
                      className="mt-2"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Tags help AI understand product context for content generation
                    </p>
                  </div>

                  <div>
                    <Label>Product Images</Label>
                    <div className="mt-2 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group">
                      <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                        <Upload className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <p className="text-sm text-gray-700 font-medium mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG (max. 5MB each)</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Media Upload Form */}
              {uploadStep === 2 && contentType === "content" && (
                <div className="space-y-5 mt-4">
                  <div>
                    <Label>Upload Files</Label>
                    <div
                      className="mt-2 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group"
                      onClick={() => {
                        setSelectedFiles(3);
                        setUploadStep(3);
                      }}
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                        <Upload className="w-8 h-8 text-gray-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <p className="text-base text-gray-700 font-medium mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-gray-500 mb-1">
                        PNG, JPG, MP4, GIF (max. 50MB per file)
                      </p>
                      <p className="text-xs text-blue-600 mt-3">
                        Tip: You can upload multiple files at once
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {uploadStep === 3 && contentType === "content" && (
                <div className="space-y-5 mt-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900">
                      {selectedFiles} files selected. Add details that apply to all files:
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="media-title">Title (Optional)</Label>
                    <Input
                      id="media-title"
                      placeholder="e.g., Spring Campaign Assets"
                      className="mt-2"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Leave empty to use individual filenames
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="media-description">Description</Label>
                    <Textarea
                      id="media-description"
                      placeholder="Describe what these media files show, their purpose, and context for AI content generation..."
                      rows={4}
                      className="mt-2"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      This description will be used for all uploaded files
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="media-tags">Tags</Label>
                    <Input
                      id="media-tags"
                      placeholder="Separate tags with commas (e.g., campaign, marketing, spring)"
                      className="mt-2"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Tags help categorize and find your media files later
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="media-usage">Usage Context</Label>
                    <Textarea
                      id="media-usage"
                      placeholder="When should these be used? (e.g., social media posts, email campaigns, website hero sections)"
                      rows={2}
                      className="mt-2"
                    />
                  </div>
                </div>
              )}

              <DialogFooter className="mt-6">
                {uploadStep > 1 && (
                  <Button variant="outline" onClick={() => setUploadStep(uploadStep - 1)}>
                    Back
                  </Button>
                )}
                <Button variant="outline" onClick={resetUploadModal}>
                  Cancel
                </Button>
                <Button onClick={() => resetUploadModal()}>
                  {contentType === "product"
                    ? "Add Product"
                    : contentType === "content" && uploadStep === 1
                    ? "Continue"
                    : contentType === "content" && uploadStep === 2
                    ? `Upload ${selectedFiles} Files`
                    : "Create Collection"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs and Filters */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full lg:w-auto">
            <TabsList>
              <TabsTrigger value="all" className="gap-2">
                <Folder className="w-4 h-4" />
                All
              </TabsTrigger>
              <TabsTrigger value="products" className="gap-2">
                <Package className="w-4 h-4" />
                Products
              </TabsTrigger>
              <TabsTrigger value="media" className="gap-2">
                <ImageIcon className="w-4 h-4" />
                Media
              </TabsTrigger>
              <TabsTrigger value="tags" className="gap-2">
                <Tag className="w-4 h-4" />
                Collections
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 lg:flex-initial">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search..."
                className="pl-10 lg:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="icon"
                className="rounded-none"
                onClick={() => setViewMode("grid")}
              >
                <Grid3x3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                className="rounded-none"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Products Grid */}
      {activeCategory === "products" && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {contentItems
            .filter((item) => item.type === "product")
            .map((product) => (
              <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="secondary" size="icon" className="h-8 w-8 shadow-lg">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-blue-600">{product.price}</span>
                    <StatusBadge status="published">
                      In Stock
                    </StatusBadge>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {product.tags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                    {product.tags.length > 2 && (
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                        +{product.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
        </div>
      )}

      {/* All Content Grid */}
      {activeCategory === "all" && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {contentItems
            .filter((item) =>
              searchQuery
                ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
                : true
            )
            .map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedItem(item);
                  setIsDetailModalOpen(true);
                }}
              >
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8 shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span
                      className={`text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full`}
                    >
                      {item.type === "product" ? "Product" : "Media"}
                    </span>
                  </div>
                  {item.category && (
                    <div className="absolute top-2 left-2">
                      <span className="text-xs px-2 py-1 bg-white/90 backdrop-blur rounded-full text-gray-700 font-medium shadow-sm">
                        {item.category}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    {item.price ? (
                      <>
                        <span className="text-lg font-bold text-blue-600">{item.price}</span>
                        <StatusBadge status="published">In Stock</StatusBadge>
                      </>
                    ) : (
                      <div className="flex items-center justify-between w-full text-xs text-gray-500">
                        <span>{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</span>
                        <span>{item.date}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-1 rounded-full ${
                          item.type === "product"
                            ? "bg-gray-100 text-gray-600"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                    {item.tags.length > 2 && (
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          item.type === "product"
                            ? "bg-gray-100 text-gray-600"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        +{item.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
        </div>
      )}

      {/* Media Grid */}
      {activeCategory === "media" && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {contentItems
            .filter((item) => item.type === "content")
            .filter((item) =>
              searchQuery
                ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
                : true
            )
            .map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedItem(item);
                  setIsDetailModalOpen(true);
                }}
              >
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8 shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                  {item.category && (
                    <div className="absolute top-2 left-2">
                      <span className="text-xs px-2 py-1 bg-blue-600 rounded-full text-white font-medium shadow-sm">
                        {item.category}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
                    <span>Media</span>
                    <span>{item.date}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.tags.length > 2 && (
                      <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full">
                        +{item.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
        </div>
      )}

      {/* Collections Grid */}
      {activeCategory === "tags" && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tagCollections.map((collection) => (
            <Card
              key={collection.id}
              className="group p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Tag className="w-6 h-6 text-white" />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{collection.name}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{collection.description}</p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-blue-600">
                  {collection.itemCount} items
                </span>
                <span className="text-xs text-gray-500">{collection.createdAt}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {collection.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-purple-50 text-purple-600 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* List View (all categories) */}
      {viewMode === "list" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    {activeCategory === "products"
                      ? "Price"
                      : activeCategory === "media"
                      ? "Type"
                      : "Items"}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tags</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {activeCategory === "products" &&
                  contentItems
                    .filter((item) => item.type === "product")
                    .map((product) => (
                      <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{product.name}</p>
                            <p className="text-sm text-gray-500 line-clamp-1">
                              {product.description}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-900 font-semibold">{product.price}</td>
                        <td className="py-4 px-4">
                          <div className="flex flex-wrap gap-1">
                            {product.tags.slice(0, 2).map((tag, idx) => (
                              <span
                                key={idx}
                                className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-600">{product.category}</td>
                        <td className="py-4 px-4 text-right">
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}

                {activeCategory === "media" &&
                  contentItems
                    .filter((item) => item.type === "content")
                    .map((item) => (
                      <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{item.name}</p>
                            <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                            {item.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-wrap gap-1">
                            {item.tags.slice(0, 2).map((tag, idx) => (
                              <span
                                key={idx}
                                className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-600">{item.date}</td>
                        <td className="py-4 px-4 text-right">
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}

                {activeCategory === "tags" &&
                  tagCollections.map((collection) => (
                    <tr key={collection.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{collection.name}</p>
                          <p className="text-sm text-gray-500 line-clamp-1">
                            {collection.description}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-900 font-medium">
                        {collection.itemCount} items
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {collection.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2 py-1 bg-purple-50 text-purple-600 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">{collection.createdAt}</td>
                      <td className="py-4 px-4 text-right">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Detail Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedItem.name}</DialogTitle>
                <DialogDescription>
                  {selectedItem.type === "product" ? "Product Details" : "Media Details"}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Image Preview */}
                <div className="w-full aspect-video bg-gray-100 rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-2 block">Name</Label>
                    <p className="text-gray-900">{selectedItem.name}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-2 block">Type</Label>
                    <span
                      className={`inline-block text-xs px-3 py-1.5 rounded-full font-medium ${
                        selectedItem.type === "product"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {selectedItem.type === "product" ? "Product" : "Media"}
                    </span>
                  </div>

                  {selectedItem.price && (
                    <div>
                      <Label className="text-sm font-semibold text-gray-700 mb-2 block">Price</Label>
                      <p className="text-2xl font-bold text-blue-600">{selectedItem.price}</p>
                    </div>
                  )}

                  {selectedItem.category && (
                    <div>
                      <Label className="text-sm font-semibold text-gray-700 mb-2 block">Category</Label>
                      <p className="text-gray-900">{selectedItem.category}</p>
                    </div>
                  )}

                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-2 block">Date</Label>
                    <p className="text-gray-900">{selectedItem.date}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-2 block">Tags</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.tags.map((tag: string, idx: number) => (
                        <span
                          key={idx}
                          className={`text-xs px-2 py-1 rounded-full ${
                            selectedItem.type === "product"
                              ? "bg-gray-100 text-gray-700"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-semibold text-gray-700 mb-2 block">Description</Label>
                  <p className="text-gray-700 leading-relaxed">{selectedItem.description}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  <Button variant="outline" size="sm">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    <Folder className="w-4 h-4 mr-2" />
                    Add to Collection
                  </Button>
                  <Button variant="outline" size="sm">
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}